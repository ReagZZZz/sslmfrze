/**
 * API du site — MFR de Saint-Sauveur-Villages
 * Implémentation unique des endpoints /api/* : exécutée par Cloudflare Workers en production
 * et par server.js (Express) en développement ou sur Cloud Run.
 */

const MAX_BODY_BYTES = 16 * 1024;
const MFR_LOCATION = { latitude: 49.129508, longitude: -1.419496 };
const DEFAULT_MAIL_TO = 'mfr.st-sauveur-lendelin@mfr.asso.fr';
const BREVO_SMTP_URL = 'https://api.brevo.com/v3/smtp/email';
const REQUEST_TYPES = new Set(['portes-ouvertes', 'pre-inscription', 'question']);
const REQUEST_TYPE_LABELS = {
  'portes-ouvertes': 'Inscription Portes Ouvertes',
  'pre-inscription': 'Pré-inscription / RDV individuel',
  question: 'Demande de renseignements',
};

// Le point est exclu de chaque segment : aucun retour arrière exponentiel ou quadratique (ReDoS).
const EMAIL_RE = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/;
// Caractères de contrôle et marques de direction, jamais légitimes dans un formulaire.
const INVISIBLE_RE =
  /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F\u200B\u200E\u200F\u202A-\u202E\u2066-\u2069]/g;

/** Erreur dont le message peut être montré au visiteur. */
class HttpError extends Error {
  constructor(status, message, headers) {
    super(message);
    this.status = status;
    this.headers = headers;
  }
}

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'",
      'X-Content-Type-Options': 'nosniff',
      ...headers,
    },
  });
}

function reference(prefix) {
  const bytes = crypto.getRandomValues(new Uint8Array(3));
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  return `${prefix}-${new Date().getFullYear()}-${hex.toUpperCase()}`;
}

/* ---------- Validation (mêmes longueurs maximales que les maxLength des formulaires) ---------- */

/** Texte ramené à une seule ligne, sans caractère invisible. Toute autre valeur devient ''. */
function cleanLine(value) {
  return typeof value === 'string' ? value.replace(INVISIBLE_RE, '').replace(/\s+/g, ' ').trim() : '';
}

/** Texte multiligne nettoyé (sans caractères de contrôle/bidi, retours à la ligne normalisés). */
function cleanMultiline(value) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/\r\n?/g, '\n')
    .replace(INVISIBLE_RE, '')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/** Champ facultatif : absent → '', type non-chaîne ou trop long → null (rejeté en 400). */
function optionalField(value, max, multiline = false) {
  if (value === undefined || value === null) return '';
  if (typeof value !== 'string') return null;
  const text = multiline ? cleanMultiline(value) : cleanLine(value);
  return text.length <= max ? text : null;
}

function hasLength(text, min, max) {
  return text.length >= min && text.length <= max;
}

function isEmail(text) {
  return text.length <= 254 && EMAIL_RE.test(text);
}

/** 8 à 15 chiffres, 30 caractères max, séparateurs usuels admis : « 02 33 … », « +33 (0)2-33-… ». */
function isPhone(text) {
  return text.length <= 30 && /^\+?\d{8,15}$/.test(text.replace(/[\s.()/-]/g, ''));
}

function escapeHtml(text) {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/* ---------- Protections communes à tous les envois ---------- */

/**
 * Refuse les envois déclenchés par un autre site. Un navigateur ne peut émettre ce Content-Type
 * vers un autre domaine sans accord CORS, et renseigne lui-même Sec-Fetch-Site.
 */
function assertSameOriginJson(headers) {
  const site = headers.get('sec-fetch-site');
  if (site && site !== 'same-origin') throw new HttpError(403, 'Requête refusée.');

  const type = (headers.get('content-type') ?? '').split(';')[0].trim().toLowerCase();
  if (type !== 'application/json') throw new HttpError(415, 'Format de requête non pris en charge.');
}

/** Un abonné IPv6 dispose d'un réseau /64 entier : on compte par réseau, pas par adresse. */
function clientNetwork(ip) {
  if (!ip.includes(':') || ip.includes('.')) return ip; // IPv4, éventuellement notée ::ffff:a.b.c.d
  const [start, end = []] = ip.split('::').map((part) => part.split(':').filter(Boolean));
  const zeros = Array(Math.max(0, 8 - start.length - end.length)).fill('0');
  return [...start, ...zeros, ...end].slice(0, 4).join(':');
}

async function assertNotRateLimited(request, env, pathname) {
  const ip = request.headers.get('cf-connecting-ip') ?? '';
  const result = await env.API_RATE_LIMITER?.limit({ key: `${pathname}:${clientNetwork(ip)}` });
  if (result?.success === false) {
    throw new HttpError(
      429,
      'Trop de demandes en peu de temps. Merci de patienter une minute avant de réessayer.',
      { 'Retry-After': '60' }
    );
  }
}

/** Lit le corps sans jamais dépasser MAX_BODY_BYTES en mémoire. */
async function readJson(request) {
  const decoder = new TextDecoder();
  let text = '';
  let size = 0;
  for await (const chunk of request.body ?? []) {
    size += chunk.byteLength;
    if (size > MAX_BODY_BYTES) throw new HttpError(413, 'Votre message est trop volumineux.');
    text += decoder.decode(chunk, { stream: true });
  }

  let data;
  try {
    data = JSON.parse(text + decoder.decode());
  } catch {
    data = null;
  }
  if (typeof data !== 'object' || data === null || Array.isArray(data)) {
    throw new HttpError(400, 'Corps de requête JSON invalide.');
  }
  return data;
}

/* ---------- Envoi d'emails via Brevo (API HTTP v3, hébergée en UE) ---------- */

function formatEmailBodies(title, rows, noteLabel, noteText) {
  const presentRows = rows.filter(([, value]) => value);
  const textLines = [title, '', ...presentRows.map(([label, value]) => `${label} : ${value}`)];
  if (noteText) textLines.push('', `${noteLabel} :`, noteText);

  const htmlRows = presentRows
    .map(
      ([label, value]) =>
        `<tr><th align="left" style="padding:6px 12px 6px 0;color:#4A5562;vertical-align:top;">${escapeHtml(
          label
        )}</th><td style="padding:6px 0;color:#101820;">${escapeHtml(value)}</td></tr>`
    )
    .join('');

  const htmlNote = noteText
    ? `<div style="margin-top:16px;padding:12px 14px;background:#F7F4EF;border-left:4px solid #CEAB5D;white-space:pre-line;"><strong>${escapeHtml(
        noteLabel
      )}</strong><br>${escapeHtml(noteText)}</div>`
    : '';

  const htmlContent = `<!doctype html><html lang="fr"><body style="font-family:Arial,Helvetica,sans-serif;color:#101820;line-height:1.5;"><h2 style="margin:0 0 12px;color:#6E4F14;">${escapeHtml(
    title
  )}</h2><table cellspacing="0" cellpadding="0" border="0">${htmlRows}</table>${htmlNote}</body></html>`;

  return { textContent: textLines.join('\n'), htmlContent };
}

async function sendBrevoEmail(env, { subject, replyTo, textContent, htmlContent }) {
  const from = cleanLine(env.MAIL_FROM);
  const to = cleanLine(env.MAIL_TO) || DEFAULT_MAIL_TO;

  // Service soumis à quota : jamais sans clé Brevo, expéditeur vérifié ni limiteur de débit.
  if (!env.BREVO_API_KEY || !isEmail(from) || !isEmail(to) || !env.API_RATE_LIMITER) {
    throw new HttpError(
      503,
      `L’envoi en ligne n’est pas encore activé. Merci de nous contacter au 02 33 07 72 61 ou par email à ${DEFAULT_MAIL_TO}.`
    );
  }

  try {
    const response = await fetch(BREVO_SMTP_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'api-key': env.BREVO_API_KEY,
      },
      body: JSON.stringify({
        sender: { name: 'Site Web MFR Saint-Sauveur-Villages', email: from },
        to: [{ email: to, name: 'MFR de Saint-Sauveur-Villages' }],
        replyTo,
        subject,
        textContent,
        htmlContent,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`Brevo HTTP ${response.status}`);
  } catch (err) {
    console.error('Envoi email Brevo impossible :', err?.message);
    throw new HttpError(
      502,
      `Impossible de transmettre votre demande pour le moment. Merci de réessayer ou de nous appeler au 02 33 07 72 61.`
    );
  }
}

/* ---------- Endpoints ---------- */

async function fetchGoogleRoute(address, apiKey) {
  const response = await fetch('https://routes.googleapis.com/directions/v2:computeRoutes', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Goog-Api-Key': apiKey,
      'X-Goog-FieldMask': 'routes.distanceMeters,routes.duration,routes.polyline.encodedPolyline',
    },
    // Destination et mode imposés : la clé facturée ne sert qu'à venir à la MFR.
    body: JSON.stringify({
      origin: { address },
      destination: { location: { latLng: MFR_LOCATION } },
      travelMode: 'DRIVE',
    }),
    signal: AbortSignal.timeout(8000),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(`Google Routes ${response.status} ${data?.error?.status ?? ''}`);
  return data;
}

async function handleRoutes(body, env) {
  // Appel facturé : jamais sans clé, ni sans limiteur de débit.
  if (!env.GOOGLE_MAPS_API_KEY || !env.API_RATE_LIMITER) {
    throw new HttpError(
      503,
      'Le calcul d’itinéraire n’est pas disponible pour le moment. Vous pouvez ouvrir l’itinéraire directement dans Google Maps.'
    );
  }

  const origin = cleanLine(body.origin);
  if (!hasLength(origin, 1, 200)) {
    throw new HttpError(
      400,
      'Veuillez saisir une adresse de départ valide pour calculer votre itinéraire.'
    );
  }

  try {
    return json(await fetchGoogleRoute(origin, env.GOOGLE_MAPS_API_KEY));
  } catch (err) {
    // Le détail reste dans les journaux : il peut révéler le projet Google Cloud.
    console.error('Calcul d’itinéraire impossible :', err?.message);
    throw new HttpError(
      502,
      'Itinéraire introuvable pour cette adresse. Vérifiez-la, ou ouvrez l’itinéraire directement dans Google Maps.'
    );
  }
}

async function handleInscriptions(body, env) {
  const { requestType } = body;
  const firstName = cleanLine(body.firstName);
  const lastName = cleanLine(body.lastName);
  const email = cleanLine(body.email);
  const phone = cleanLine(body.phone);
  const formation = optionalField(body.formation, 200);
  const profile = optionalField(body.profile, 100);
  const boarding = optionalField(body.boarding, 100);
  const jpoDate = optionalField(body.jpoDate, 150);
  const message = optionalField(body.message, 2000, true);

  if (
    !hasLength(firstName, 1, 100) ||
    !hasLength(lastName, 1, 100) ||
    !isEmail(email) ||
    !isPhone(phone) ||
    formation === null ||
    profile === null ||
    boarding === null ||
    jpoDate === null ||
    message === null ||
    !REQUEST_TYPES.has(requestType)
  ) {
    throw new HttpError(400, 'Merci de vérifier vos nom, prénom, email et numéro de téléphone.');
  }

  const ref = reference('MFR');
  const fullName = `${firstName} ${lastName}`;
  const typeLabel = REQUEST_TYPE_LABELS[requestType];
  const { textContent, htmlContent } = formatEmailBodies(
    `Nouvelle demande — ${typeLabel} (${ref})`,
    [
      ['Référence', ref],
      ['Motif', typeLabel],
      ['Date JPO souhaitée', requestType === 'portes-ouvertes' ? jpoDate : ''],
      ['Profil', profile],
      ['Formation concernée', formation],
      ['Régime envisagé', boarding],
      ['Nom et prénom', fullName],
      ['Email', email],
      ['Téléphone', phone],
    ],
    'Message',
    message
  );

  await sendBrevoEmail(env, {
    subject: `[${ref}] ${typeLabel} — ${fullName}`.slice(0, 200),
    replyTo: { email, name: fullName },
    textContent,
    htmlContent,
  });

  console.log(JSON.stringify({ event: 'inscription_received', reference: ref, requestType, formation }));
  return json(
    {
      ok: true,
      reference: ref,
      receivedAt: new Date().toISOString(),
      summary: { requestType, formation },
    },
    201
  );
}

async function handleOffres(body, env) {
  const companyName = cleanLine(body.companyName);
  const contactName = cleanLine(body.contactName);
  const email = cleanLine(body.email);
  const phone = cleanLine(body.phone);
  const city = cleanLine(body.city);
  const description = cleanMultiline(body.description);
  const contractType = optionalField(body.contractType, 100);
  const formationTarget = optionalField(body.formationTarget, 150);

  if (
    !hasLength(companyName, 2, 150) ||
    !hasLength(contactName, 2, 100) ||
    !isEmail(email) ||
    !isPhone(phone) ||
    !hasLength(city, 2, 100) ||
    !hasLength(description, 10, 3000) ||
    contractType === null ||
    formationTarget === null
  ) {
    throw new HttpError(
      400,
      'Merci de renseigner tous les champs obligatoires (dont une brève description des missions).'
    );
  }

  const ref = reference('OFFRE');
  const { textContent, htmlContent } = formatEmailBodies(
    `Nouvelle offre entreprise — ${companyName} (${ref})`,
    [
      ['Référence', ref],
      ['Structure / entreprise', companyName],
      ['Commune', city],
      ['Type d’accueil', contractType],
      ['Formation ciblée', formationTarget],
      ['Référent', contactName],
      ['Email', email],
      ['Téléphone', phone],
    ],
    'Missions proposées & période souhaitée',
    description
  );

  await sendBrevoEmail(env, {
    subject: `[${ref}] Offre ${contractType || 'alternance'} — ${companyName} (${city})`.slice(0, 200),
    replyTo: { email, name: contactName },
    textContent,
    htmlContent,
  });

  console.log(JSON.stringify({ event: 'entreprise_offer_received', reference: ref, city }));
  return json({ ok: true, reference: ref, receivedAt: new Date().toISOString() }, 201);
}

const POST_HANDLERS = new Map([
  ['/api/routes', handleRoutes],
  ['/api/inscriptions', handleInscriptions],
  ['/api/offres', handleOffres],
]);

async function route(request, env) {
  const { method } = request;
  const { pathname } = new URL(request.url);

  if (pathname === '/api/health' && (method === 'GET' || method === 'HEAD')) {
    return json({ status: 'ok', service: 'mfr-saint-sauveur-villages' });
  }

  const handler = method === 'POST' ? POST_HANDLERS.get(pathname) : undefined;
  if (!handler) throw new HttpError(404, 'Endpoint introuvable.');

  assertSameOriginJson(request.headers);
  await assertNotRateLimited(request, env, pathname);
  return handler(await readJson(request), env);
}

export default {
  async fetch(request, env) {
    try {
      return await route(request, env);
    } catch (err) {
      if (err instanceof HttpError) return json({ error: err.message }, err.status, err.headers);
      console.error(err);
      return json({ error: 'Une erreur interne est survenue. Merci de réessayer.' }, 500);
    }
  },
};

/**
 * API du site — MFR de Saint-Sauveur-Villages
 * Implémentation unique des endpoints /api/* : exécutée par Cloudflare Workers en production
 * et par server.js (Express) en développement ou sur Cloud Run.
 */

const MAX_BODY_BYTES = 16 * 1024;
const MFR_LOCATION = { latitude: 49.129508, longitude: -1.419496 };
const REQUEST_TYPES = new Set(['portes-ouvertes', 'pre-inscription', 'question']);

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

function hasLength(text, min, max) {
  return text.length >= min && text.length <= max;
}

function isEmail(text) {
  return text.length <= 254 && EMAIL_RE.test(text);
}

/** 8 à 15 chiffres, séparateurs usuels admis : « 02 33 … », « +33 (0)2-33-… ». */
function isPhone(text) {
  return /^\+?\d{8,15}$/.test(text.replace(/[\s.()/-]/g, ''));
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
  if (typeof data !== 'object' || data === null) {
    throw new HttpError(400, 'Corps de requête JSON invalide.');
  }
  return data;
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

function handleInscriptions(body) {
  const { requestType } = body;
  const formation = cleanLine(body.formation);
  if (
    !hasLength(cleanLine(body.firstName), 1, 100) ||
    !hasLength(cleanLine(body.lastName), 1, 100) ||
    !isEmail(cleanLine(body.email)) ||
    !isPhone(cleanLine(body.phone)) ||
    !hasLength(formation, 0, 200) ||
    !REQUEST_TYPES.has(requestType)
  ) {
    throw new HttpError(400, 'Merci de vérifier vos nom, prénom, email et numéro de téléphone.');
  }

  const ref = reference('MFR');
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

function handleOffres(body) {
  const city = cleanLine(body.city);
  if (
    !hasLength(cleanLine(body.companyName), 2, 150) ||
    !hasLength(cleanLine(body.contactName), 2, 100) ||
    !isEmail(cleanLine(body.email)) ||
    !isPhone(cleanLine(body.phone)) ||
    !hasLength(city, 2, 100) ||
    !hasLength(cleanLine(body.description), 10, 3000)
  ) {
    throw new HttpError(
      400,
      'Merci de renseigner tous les champs obligatoires (dont une brève description des missions).'
    );
  }

  const ref = reference('OFFRE');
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

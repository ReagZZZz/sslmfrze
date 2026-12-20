/**
 * Cloudflare Worker — MFR de Saint-Sauveur-Villages
 * Gère les endpoints API (/api/*) devant Workers Static Assets (SPA React).
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TRAVEL_MODES = new Set(['DRIVE', 'WALK', 'BICYCLE', 'TRANSIT', 'TWO_WHEELER']);
const MODE_ALIAS = { DRIVING: 'DRIVE', WALKING: 'WALK', BICYCLING: 'BICYCLE' };
const PLACE_ID_RE = /^[A-Za-z0-9_-]{1,256}$/;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function randomHex(bytes = 3) {
  const arr = new Uint8Array(bytes);
  crypto.getRandomValues(arr);
  return Array.from(arr, (b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
}

function toLatLng(c) {
  const latitude = c?.latitude ?? c?.lat;
  const longitude = c?.longitude ?? c?.lng;
  return Number.isFinite(latitude) &&
    Math.abs(latitude) <= 90 &&
    Number.isFinite(longitude) &&
    Math.abs(longitude) <= 180
    ? { latitude, longitude }
    : null;
}

function toWaypoint(w) {
  if (typeof w === 'string' && w.trim() && w.length <= 300) {
    return { address: w.trim() };
  }
  const placeId = typeof w?.placeId === 'string' ? w.placeId.replace(/^places\//, '') : '';
  if (PLACE_ID_RE.test(placeId)) return { placeId };
  const latLng = toLatLng(w);
  return latLng ? { location: { latLng } } : null;
}

async function handleRoutes(request, env) {
  const apiKey = env?.GOOGLE_MAPS_API_KEY;
  if (!apiKey) {
    return json(
      {
        error:
          'Le calcul d’itinéraire en direct nécessite la configuration du secret GOOGLE_MAPS_API_KEY côté serveur. Vous pouvez toutefois ouvrir l’itinéraire directement dans Google Maps.',
      },
      503
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Corps de requête JSON invalide.' }, 400);
  }

  const origin = toWaypoint(body?.origin);
  const destination = toWaypoint(body?.destination);
  const rawMode =
    body?.travelMode === undefined
      ? 'DRIVE'
      : typeof body.travelMode === 'string'
      ? body.travelMode.toUpperCase()
      : '';
  const travelMode = MODE_ALIAS[rawMode] ?? rawMode;

  if (!origin || !destination || !TRAVEL_MODES.has(travelMode)) {
    return json(
      { error: 'Veuillez saisir une adresse de départ valide pour calculer votre itinéraire.' },
      400
    );
  }

  try {
    const upstream = await fetch('https://routes.googleapis.com/directions/v2:computeRoutes', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask': 'routes.distanceMeters,routes.duration,routes.polyline.encodedPolyline',
      },
      body: JSON.stringify({ origin, destination, travelMode }),
    });
    const data = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      return json(
        { error: data?.error?.message ?? 'Erreur lors du calcul d’itinéraire Google Maps.' },
        upstream.status
      );
    }
    return json(data, 200);
  } catch {
    return json({ error: 'Impossible de joindre le service d’itinéraire pour le moment.' }, 502);
  }
}

async function handleInscriptions(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Corps de requête JSON invalide.' }, 400);
  }

  const { firstName, lastName, email, phone, formation, requestType } = body ?? {};
  if (
    typeof firstName !== 'string' ||
    firstName.trim().length < 1 ||
    typeof lastName !== 'string' ||
    lastName.trim().length < 1 ||
    typeof email !== 'string' ||
    !EMAIL_RE.test(email.trim()) ||
    typeof phone !== 'string' ||
    phone.trim().length < 8
  ) {
    return json(
      { error: 'Merci de vérifier vos nom, prénom, email et numéro de téléphone.' },
      400
    );
  }

  const reference = `MFR-${new Date().getFullYear()}-${randomHex(3)}`;
  console.log(
    JSON.stringify({
      event: 'inscription_received',
      reference,
      requestType: String(requestType || 'contact').slice(0, 60),
      formation: String(formation || '').slice(0, 140),
    })
  );

  return json(
    {
      ok: true,
      reference,
      receivedAt: new Date().toISOString(),
      summary: {
        requestType: String(requestType || 'contact').slice(0, 60),
        formation: String(formation || '').slice(0, 140),
      },
    },
    201
  );
}

async function handleOffres(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Corps de requête JSON invalide.' }, 400);
  }

  const { companyName, contactName, email, phone, city, description } = body ?? {};
  if (
    typeof companyName !== 'string' ||
    companyName.trim().length < 2 ||
    typeof contactName !== 'string' ||
    contactName.trim().length < 2 ||
    typeof email !== 'string' ||
    !EMAIL_RE.test(email.trim()) ||
    typeof phone !== 'string' ||
    phone.trim().length < 8 ||
    typeof city !== 'string' ||
    city.trim().length < 2 ||
    typeof description !== 'string' ||
    description.trim().length < 10
  ) {
    return json(
      {
        error:
          'Merci de renseigner tous les champs obligatoires (dont une brève description des missions).',
      },
      400
    );
  }

  const reference = `OFFRE-${new Date().getFullYear()}-${randomHex(3)}`;
  console.log(
    JSON.stringify({
      event: 'entreprise_offer_received',
      reference,
      city: city.trim().slice(0, 80),
    })
  );

  return json(
    {
      ok: true,
      reference,
      receivedAt: new Date().toISOString(),
    },
    201
  );
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/health' && request.method === 'GET') {
      return json({ status: 'ok', service: 'mfr-saint-sauveur-villages' });
    }

    if (url.pathname === '/api/routes' && request.method === 'POST') {
      return handleRoutes(request, env);
    }

    if (url.pathname === '/api/inscriptions' && request.method === 'POST') {
      return handleInscriptions(request);
    }

    if (url.pathname === '/api/offres' && request.method === 'POST') {
      return handleOffres(request);
    }

    if (url.pathname.startsWith('/api/')) {
      return json({ error: 'Endpoint introuvable.' }, 404);
    }

    return new Response(null, { status: 404 });
  },
};

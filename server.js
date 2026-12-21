import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
try {
  process.loadEnvFile?.(path.join(__dirname, '.env'));
} catch (err) {
  if (err?.code !== 'ENOENT') throw err;
}

const app = express();
app.use(express.json({ limit: '16kb' }));

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TRAVEL_MODES = new Set(['DRIVE', 'WALK', 'BICYCLE', 'TRANSIT', 'TWO_WHEELER']);
const MODE_ALIAS = { DRIVING: 'DRIVE', WALKING: 'WALK', BICYCLING: 'BICYCLE' };
const PLACE_ID_RE = /^[A-Za-z0-9_-]{1,256}$/;

const toLatLng = (c) => {
  const latitude = c?.latitude ?? c?.lat;
  const longitude = c?.longitude ?? c?.lng;
  return Number.isFinite(latitude) &&
    Math.abs(latitude) <= 90 &&
    Number.isFinite(longitude) &&
    Math.abs(longitude) <= 180
    ? { latitude, longitude }
    : null;
};

const toWaypoint = (w) => {
  if (typeof w === 'string' && w.trim() && w.length <= 300) {
    return { address: w.trim() };
  }
  const placeId = typeof w?.placeId === 'string' ? w.placeId.replace(/^places\//, '') : '';
  if (PLACE_ID_RE.test(placeId)) return { placeId };
  const latLng = toLatLng(w);
  return latLng ? { location: { latLng } } : null;
};

// Endpoint de santé
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'mfr-saint-sauveur-villages' });
});

// Proxy sécurisé Google Maps Routes API (clé serveur GOOGLE_MAPS_API_KEY uniquement)
app.post('/api/routes', async (req, res) => {
  const apiKey = process.env.GOOGLE_MAPS_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      error:
        'Le calcul d’itinéraire en direct nécessite la configuration de GOOGLE_MAPS_API_KEY côté serveur. Vous pouvez toutefois ouvrir l’itinéraire directement dans Google Maps.',
    });
  }

  const origin = toWaypoint(req.body?.origin);
  const destination = toWaypoint(req.body?.destination);
  const rawMode =
    req.body?.travelMode === undefined
      ? 'DRIVE'
      : typeof req.body.travelMode === 'string'
      ? req.body.travelMode.toUpperCase()
      : '';
  const travelMode = MODE_ALIAS[rawMode] ?? rawMode;

  if (!origin || !destination || !TRAVEL_MODES.has(travelMode)) {
    return res.status(400).json({
      error: 'Veuillez saisir une adresse de départ valide pour calculer votre itinéraire.',
    });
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
      return res.status(upstream.status).json({
        error: data?.error?.message ?? 'Erreur lors du calcul d’itinéraire Google Maps.',
      });
    }
    return res.status(200).json(data);
  } catch {
    return res.status(502).json({
      error: 'Impossible de joindre le service d’itinéraire pour le moment.',
    });
  }
});

// Réception validée des demandes de pré-inscription / Portes Ouvertes / contact
app.post('/api/inscriptions', (req, res) => {
  const { firstName, lastName, email, phone, formation, requestType } = req.body ?? {};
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
    return res.status(400).json({
      error: 'Merci de vérifier vos nom, prénom, email et numéro de téléphone.',
    });
  }

  const reference = `MFR-${new Date().getFullYear()}-${crypto
    .randomBytes(3)
    .toString('hex')
    .toUpperCase()}`;

  return res.status(201).json({
    ok: true,
    reference,
    receivedAt: new Date().toISOString(),
    summary: {
      requestType: String(requestType || 'contact').slice(0, 60),
      formation: String(formation || '').slice(0, 140),
    },
  });
});

// Réception validée des offres de stage / apprentissage déposées par les entreprises
app.post('/api/offres', (req, res) => {
  const { companyName, contactName, email, phone, city, description } = req.body ?? {};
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
    return res.status(400).json({
      error:
        'Merci de renseigner tous les champs obligatoires (dont une brève description des missions).',
    });
  }

  const reference = `OFFRE-${new Date().getFullYear()}-${crypto
    .randomBytes(3)
    .toString('hex')
    .toUpperCase()}`;

  return res.status(201).json({
    ok: true,
    reference,
    receivedAt: new Date().toISOString(),
  });
});

// Service des fichiers statiques Vite build (dist/)
const distDir = path.join(__dirname, 'dist');
app.use(express.static(distDir));
app.use((req, res, next) => {
  if (req.method !== 'GET' || req.path.startsWith('/api/')) return next();
  res.sendFile(path.join(distDir, 'index.html'), (err) => {
    if (err) next();
  });
});

const portArg = process.argv.find((a) => a.startsWith('--port='))?.split('=')[1];
// --port (CLI, utilisé par `npm run server` en dev) prime sur PORT (.env / Cloud Run).
const port = Number(portArg || process.env.PORT) || 8080;
const host = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';

app.listen(port, host, () => {
  console.log(`MFR Saint-Sauveur-Villages server listening on http://localhost:${port}`);
});

import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import api from './worker/index.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(__dirname, 'dist');
try {
  process.loadEnvFile?.(path.join(__dirname, '.env'));
} catch (err) {
  if (err?.code !== 'ENOENT') throw err;
}

// En-têtes de sécurité générés au build, communs à Cloudflare et à Express (voir vite.config.ts).
function readPageHeaders() {
  try {
    const file = readFileSync(path.join(distDir, '_headers'), 'utf8');
    return Object.fromEntries(
      Array.from(file.matchAll(/^ {2}([\w-]+): (.+)$/gm), ([, name, value]) => [name, value])
    );
  } catch (err) {
    if (err?.code !== 'ENOENT') throw err;
    console.warn('dist/_headers est absent : lancez le build avant de servir les pages.');
    return {};
  }
}

// Équivalent en mémoire du limiteur de débit Cloudflare (voir « ratelimits » dans wrangler.jsonc).
const RATE_LIMIT = 20;
const RATE_PERIOD_MS = 60_000;
const hits = new Map();
let periodEnd = 0;
const rateLimiter = {
  async limit({ key }) {
    const now = Date.now();
    if (now >= periodEnd) {
      hits.clear();
      periodEnd = now + RATE_PERIOD_MS;
    }
    const count = (hits.get(key) ?? 0) + 1;
    hits.set(key, count);
    return { success: count <= RATE_LIMIT };
  },
};

const app = express();
app.disable('x-powered-by');
// Cloud Run inscrit l'IP réelle du visiteur en dernier dans X-Forwarded-For.
if (process.env.K_SERVICE) app.set('trust proxy', 1);

const pageHeaders = readPageHeaders();
app.use((_req, res, next) => {
  res.set(pageHeaders);
  next();
});

// API : même code que le Worker Cloudflare.
const env = {
  GOOGLE_MAPS_API_KEY: process.env.GOOGLE_MAPS_API_KEY,
  BREVO_API_KEY: process.env.BREVO_API_KEY,
  MAIL_FROM: process.env.MAIL_FROM,
  MAIL_TO: process.env.MAIL_TO,
  API_RATE_LIMITER: rateLimiter,
};
app.use(
  '/api',
  express.raw({ type: () => true, limit: '16kb', inflate: false }),
  async (req, res, next) => {
    try {
      const headers = new Headers(req.headers);
      headers.set('CF-Connecting-IP', req.ip ?? ''); // écrase toute valeur fournie par le client
      const response = await api.fetch(
        new Request(new URL(req.originalUrl, 'http://localhost'), {
          method: req.method,
          headers,
          body: req.method === 'POST' && Buffer.isBuffer(req.body) ? req.body : undefined,
        }),
        env
      );
      res.status(response.status).set(Object.fromEntries(response.headers));
      res.send(Buffer.from(await response.arrayBuffer()));
    } catch (err) {
      next(err);
    }
  }
);

// Service des fichiers statiques Vite build (dist/)
app.use(express.static(distDir));
app.use((req, res, next) => {
  if (req.method !== 'GET') return next();
  res.sendFile(path.join(distDir, 'index.html'), (err) => {
    if (err) next();
  });
});

// Dernier recours : jamais de trace de pile vers le client.
app.use((err, _req, res, next) => {
  if (res.headersSent) return next(err);
  const status = err?.status >= 400 && err.status < 500 ? err.status : 500;
  if (status === 500) console.error(err);
  const error =
    status === 413
      ? 'Votre message est trop volumineux.'
      : status === 500
      ? 'Une erreur interne est survenue. Merci de réessayer.'
      : 'Requête invalide.';
  res.status(status).json({ error });
});

const portArg = process.argv.find((a) => a.startsWith('--port='))?.split('=')[1];
// --port (CLI, utilisé par `npm run server` en dev) prime sur PORT (.env / Cloud Run).
const port = Number(portArg || process.env.PORT) || 8080;
const host = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';

app.listen(port, host, () => {
  console.log(`MFR Saint-Sauveur-Villages server listening on http://localhost:${port}`);
});

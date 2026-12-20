/**
 * Configuration Cloudflare Workers (cf CLI) — MFR de Saint-Sauveur-Villages
 * Sert la SPA React buildée dans ./dist via Workers Static Assets + Worker API (/api/*).
 */
export default {
  worker: {
    name: 'mfr-saint-sauveur-villages',
    main: './worker/index.js',
    compatibilityDate: '2026-12-20',
    assets: {
      directory: './dist',
      notFoundHandling: 'single-page-application',
      runWorkerFirst: ['/api/*'],
    },
    observability: {
      enabled: true,
      logs: { enabled: true },
      traces: { enabled: true, headSamplingRate: 0.05 },
      issues: { enabled: true },
    },
  },
};

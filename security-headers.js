/**
 * En-têtes de sécurité des pages, écrits dans dist/_headers au build (voir vite.config.ts).
 * Cloudflare Static Assets applique ce fichier tel quel ; server.js le relit.
 */

/**
 * Sources exigées par l'API Google Maps JavaScript sur un hébergement statique (sans nonce) :
 * https://developers.google.com/maps/documentation/javascript/content-security-policy
 * 'unsafe-inline' et 'unsafe-eval' neutralisent la protection de la CSP contre le XSS : elles ne
 * sont ajoutées que si une clé Google Maps est configurée au moment du build.
 */
const GOOGLE_MAPS_SOURCES = {
  'script-src':
    "'unsafe-inline' 'unsafe-eval' blob: https://*.googleapis.com https://*.gstatic.com *.google.com https://*.ggpht.com *.googleusercontent.com",
  'style-src': "'unsafe-inline' https://fonts.googleapis.com",
  'img-src': 'data: https://*.googleapis.com https://*.gstatic.com *.google.com *.googleusercontent.com',
  'font-src': 'https://fonts.gstatic.com',
  'connect-src': 'data: blob: https://*.googleapis.com https://*.gstatic.com *.google.com',
  'frame-src': '*.google.com',
  'worker-src': 'blob:',
};

/** @param {{ googleMaps: boolean }} options */
export function pageHeaders({ googleMaps }) {
  const directives = {
    'default-src': "'none'",
    'script-src': "'self'",
    'style-src': "'self'",
    'img-src': "'self'",
    'font-src': "'self'",
    'connect-src': "'self'",
    'form-action': "'self'",
    'base-uri': "'none'",
    'frame-ancestors': "'none'",
  };
  if (googleMaps) {
    for (const [name, sources] of Object.entries(GOOGLE_MAPS_SOURCES)) {
      directives[name] = [directives[name], sources].filter(Boolean).join(' ');
    }
  }

  return {
    'Content-Security-Policy': Object.entries(directives)
      .map(([name, sources]) => `${name} ${sources}`)
      .join('; '),
    'Strict-Transport-Security': 'max-age=31536000',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    // Valeur attendue par les clés Google Maps restreintes par référent HTTP.
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), geolocation=(), microphone=(), payment=(), usb=()',
    'Cross-Origin-Opener-Policy': 'same-origin',
  };
}

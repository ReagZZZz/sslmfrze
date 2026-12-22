import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { pageHeaders } from './security-headers.js';

// Site pas encore officiel : les moteurs de recherche ne l'indexent pas.
// Passer à true le jour de l'ouverture, une fois les formulaires reliés à un email.
const SITE_OFFICIEL = false;

// Écrit dist/_headers : la politique suit exactement ce que contient le build.
function securityHeaders(): Plugin {
  let googleMaps = false;
  return {
    name: 'security-headers',
    apply: 'build',
    configResolved(config) {
      googleMaps = Boolean(config.env.VITE_GOOGLE_MAPS_API_KEY);
    },
    generateBundle() {
      const headers = {
        ...pageHeaders({ googleMaps }),
        ...(SITE_OFFICIEL ? {} : { 'X-Robots-Tag': 'noindex' }),
      };
      const lines = Object.entries(headers).map(
        ([name, value]) => `  ${name}: ${value}\n`
      );
      this.emitFile({ type: 'asset', fileName: '_headers', source: `/*\n${lines.join('')}` });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), securityHeaders()],
  build: {
    // Aucun fichier converti en URL data:, que la CSP bloquerait.
    assetsInlineLimit: 0,
  },
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://127.0.0.1:3001',
    },
  },
});

/**
 * Contrat de sécurité du site : API (/api/*), serveur Express et en-têtes des pages.
 * Lancer avec `npm test` (Node ≥ 22.18 ; le build est nécessaire : Express sert dist/).
 */
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { after, before, describe, mock, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import api from '../worker/index.js';
import { pageHeaders } from '../security-headers.js';
import { MFR_INFO } from '../src/data/mfrData.ts';

// Corps identiques à ceux envoyés par ContactPage.tsx et EntreprisesPage.tsx.
const INSCRIPTION = {
  requestType: 'pre-inscription',
  profile: 'Parent',
  formation: 'Bac Pro SAPAT — Services aux Personnes et Animation dans les Territoires',
  boarding: 'Internat',
  firstName: 'Anne-Lise',
  lastName: 'D’Hérouville',
  email: 'anne-lise@exemple.fr',
  phone: '02 33 07 72 61',
  message: '',
};
const OFFRE = {
  companyName: 'Crèche Les P’tits Normands',
  contactName: 'Paul Lemoine',
  email: 'contact@creche.exemple.fr',
  phone: '02 33 07 72 61',
  city: 'Coutances',
  contractType: 'Apprentissage',
  formationTarget: 'CAP AEPE Petite Enfance',
  description: 'Accueil des enfants de 0 à 3 ans, dès septembre.',
};

mock.method(console, 'log', () => {}); // journal des demandes reçues

const allowAll = { limit: async () => ({ success: true }) };
const mailEnv = {
  API_RATE_LIMITER: allowAll,
  BREVO_API_KEY: 'cle-brevo-de-test',
  MAIL_FROM: 'ne-pas-repondre@mfr-stsauveur.fr',
};

const post = (path, body, { headers, env = mailEnv } = {}) =>
  api.fetch(
    new Request(`https://mfr.exemple${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...headers },
      body: typeof body === 'string' ? body : JSON.stringify(body),
    }),
    env
  );

describe('Formulaires', () => {
  test('les demandes telles que le site les envoie sont acceptées et transmises à Brevo', async (t) => {
    const brevo = t.mock.method(globalThis, 'fetch', async () =>
      Response.json({ messageId: '<msg-1@brevo>' }, { status: 201 })
    );

    const inscription = await post('/api/inscriptions', {
      ...INSCRIPTION,
      message: 'Ligne 1\r\nLigne 2\u202e',
    });
    assert.equal(inscription.status, 201);
    const insBody = await inscription.json();
    assert.match(insBody.reference, /^MFR-\d{4}-[0-9A-F]{6}$/);

    const offre = await post('/api/offres', OFFRE);
    assert.equal(offre.status, 201);
    const offreBody = await offre.json();
    assert.match(offreBody.reference, /^OFFRE-\d{4}-[0-9A-F]{6}$/);

    assert.equal(brevo.mock.callCount(), 2);
    const [url, init] = brevo.mock.calls[0].arguments;
    assert.equal(url, 'https://api.brevo.com/v3/smtp/email');
    assert.equal(init.headers['api-key'], 'cle-brevo-de-test');
    const payload = JSON.parse(init.body);
    assert.equal(payload.sender.email, 'ne-pas-repondre@mfr-stsauveur.fr');
    assert.equal(payload.to[0].email, MFR_INFO.email);
    assert.equal(payload.replyTo.email, INSCRIPTION.email);
    assert.match(payload.subject, new RegExp(`^\\[${insBody.reference}\\]`));
    assert.match(payload.textContent, /Ligne 1\nLigne 2/);
  });

  test('le HTML envoyé par email échappe toujours les saisies utilisateur', async (t) => {
    const brevo = t.mock.method(globalThis, 'fetch', async () =>
      Response.json({ messageId: '<msg-xss@brevo>' }, { status: 201 })
    );

    const response = await post('/api/inscriptions', {
      ...INSCRIPTION,
      firstName: '<b>Alice</b>',
      message: '<script>alert(1)</script>\n"Test" & suite',
    });
    assert.equal(response.status, 201);
    const payload = JSON.parse(brevo.mock.calls[0].arguments[1].body);
    assert.doesNotMatch(payload.htmlContent, /<script>|<b>/);
    assert.match(payload.htmlContent, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
    assert.match(payload.htmlContent, /&quot;Test&quot; &amp; suite/);
  });

  test('sans configuration Brevo ou sans limiteur de débit, les formulaires restent fermés (503)', async (t) => {
    const brevo = t.mock.method(globalThis, 'fetch', async () => Response.json({}, { status: 201 }));
    for (const incomplete of [
      { API_RATE_LIMITER: allowAll, MAIL_FROM: 'ne-pas-repondre@mfr-stsauveur.fr' },
      { API_RATE_LIMITER: allowAll, BREVO_API_KEY: 'cle-brevo-de-test' },
      { BREVO_API_KEY: 'cle-brevo-de-test', MAIL_FROM: 'ne-pas-repondre@mfr-stsauveur.fr' },
      { API_RATE_LIMITER: allowAll, BREVO_API_KEY: 'cle-brevo-de-test', MAIL_FROM: 'pas-un-email' },
    ]) {
      const response = await post('/api/inscriptions', INSCRIPTION, { env: incomplete });
      assert.equal(response.status, 503);
      assert.doesNotMatch(await response.text(), /BREVO_API_KEY|MAIL_FROM|LIMITER/);
    }
    assert.equal(brevo.mock.callCount(), 0);
  });

  test('une erreur Brevo reste côté serveur et ne révèle aucun secret', async (t) => {
    t.mock.method(console, 'error', () => {});
    const brevo = t.mock.method(globalThis, 'fetch', async () =>
      Response.json({ code: 'unauthorized', message: 'Key xkeysib-secret invalid' }, { status: 401 })
    );

    const refused = await post('/api/offres', OFFRE);
    assert.equal(refused.status, 502);
    assert.doesNotMatch(await refused.text(), /xkeysib|unauthorized|Brevo/i);

    brevo.mock.mockImplementation(async () => {
      throw new TypeError('fetch failed');
    });
    assert.equal((await post('/api/inscriptions', INSCRIPTION)).status, 502);
  });

  test('un email piégé ne monopolise pas le processeur (ReDoS)', async () => {
    const email = `a@${'.'.repeat(15_000)}@`;
    const start = performance.now();
    for (let i = 0; i < 20; i++) {
      assert.equal((await post('/api/inscriptions', { ...INSCRIPTION, email })).status, 400);
    }
    assert.ok(performance.now() - start < 1000, `${Math.round(performance.now() - start)} ms`);
  });

  test('les écritures usuelles d’un numéro de téléphone sont acceptées', async (t) => {
    t.mock.method(globalThis, 'fetch', async () => Response.json({ messageId: '<ok>' }, { status: 201 }));
    for (const phone of [
      '0233077261',
      '02.33.07.72.61',
      '+33 2 33 07 72 61',
      '+33 (0)2-33-07-72-61',
      '02\u00a033\u00a007\u00a072\u00a061',
      '\u202a+33 2 33 07 72 61\u202c', // copié depuis Contacts (iOS / Windows)
    ]) {
      assert.equal((await post('/api/inscriptions', { ...INSCRIPTION, phone })).status, 201, phone);
    }
  });

  test('un téléphone qui n’en est pas un ou trop long est refusé', async () => {
    for (const phone of [
      'pas un numero',
      '=HYPERLINK("x")',
      '1234567',
      '1'.repeat(16),
      `${'.'.repeat(30)}0233077261`,
    ]) {
      assert.equal((await post('/api/inscriptions', { ...INSCRIPTION, phone })).status, 400, phone);
    }
  });

  test('un champ manquant, vide, trop long ou du mauvais type est refusé', async () => {
    const cases = [
      [
        '/api/inscriptions',
        INSCRIPTION,
        {
          firstName: 100,
          lastName: 100,
          email: 254,
          formation: 200,
          profile: 100,
          boarding: 100,
          jpoDate: 150,
          message: 2000,
        },
        new Set(['formation', 'profile', 'boarding', 'jpoDate', 'message']),
      ],
      [
        '/api/offres',
        OFFRE,
        {
          companyName: 150,
          contactName: 100,
          email: 254,
          city: 100,
          description: 3000,
          contractType: 100,
          formationTarget: 150,
        },
        new Set(['contractType', 'formationTarget']),
      ],
    ];
    for (const [path, valid, limits, optional] of cases) {
      for (const [field, max] of Object.entries(limits)) {
        const tooLong = field === 'email' ? `${'a'.repeat(max)}@b.fr` : 'a'.repeat(max + 1);
        assert.equal((await post(path, { ...valid, [field]: tooLong })).status, 400, `${field} trop long`);
        assert.equal((await post(path, { ...valid, [field]: { a: 1 } })).status, 400, `${field} objet`);
        if (optional.has(field)) continue;
        assert.equal((await post(path, { ...valid, [field]: '   ' })).status, 400, `${field} vide`);
      }
    }
  });

  test('un motif de demande inconnu est refusé', async () => {
    for (const requestType of ['autre', { a: 1 }]) {
      assert.equal((await post('/api/inscriptions', { ...INSCRIPTION, requestType })).status, 400);
    }
  });

  test('retours à la ligne et caractères invisibles sont neutralisés', async (t) => {
    t.mock.method(globalThis, 'fetch', async () => Response.json({ messageId: '<ok>' }, { status: 201 }));
    const response = await post('/api/inscriptions', {
      ...INSCRIPTION,
      formation: 'Bac Pro\r\nBcc: pirate@exemple.fr\u0000\u202e',
    });
    assert.equal((await response.json()).summary.formation, 'Bac Pro Bcc: pirate@exemple.fr');
  });
});

describe('Frontière de l’API', () => {
  test('un corps de plus de 16 Ko est refusé, taille annoncée ou non', async () => {
    const huge = JSON.stringify({ ...INSCRIPTION, message: 'x'.repeat(17 * 1024) });
    assert.equal((await post('/api/inscriptions', huge)).status, 413);

    let chunksSent = 0;
    const fourMegabytes = new ReadableStream({
      pull(controller) {
        if (++chunksSent > 1000) return controller.close();
        controller.enqueue(new Uint8Array(4096));
      },
    });
    const response = await api.fetch(
      new Request('https://mfr.exemple/api/inscriptions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: fourMegabytes,
        duplex: 'half',
      }),
      {}
    );
    assert.equal(response.status, 413);
    assert.ok(chunksSent < 10, 'la lecture doit s’arrêter dès la limite franchie');
  });

  test('un site tiers ne peut pas envoyer de formulaire via le navigateur d’un visiteur', async (t) => {
    t.mock.method(globalThis, 'fetch', async () => Response.json({ messageId: '<ok>' }, { status: 201 }));

    const simpleRequest = await post('/api/inscriptions', INSCRIPTION, {
      headers: { 'Content-Type': 'text/plain' },
    });
    assert.equal(simpleRequest.status, 415);

    const from = (site) => post('/api/inscriptions', INSCRIPTION, { headers: { 'Sec-Fetch-Site': site } });
    assert.equal((await from('cross-site')).status, 403);
    assert.equal((await from('same-site')).status, 403);
    assert.equal((await from('same-origin')).status, 201);
  });

  test('un JSON invalide ou inattendu est refusé proprement', async () => {
    for (const body of ['{oups', '', 'null', '[]', '"texte"', '42']) {
      const response = await post('/api/inscriptions', body);
      assert.equal(response.status, 400, body);
      assert.equal((await response.json()).error, 'Corps de requête JSON invalide.', body);
    }
  });

  test('toutes les réponses interdisent interprétation, mise en cache et affichage en cadre', async (t) => {
    t.mock.method(globalThis, 'fetch', async () => Response.json({ messageId: '<ok>' }, { status: 201 }));
    const responses = [
      await api.fetch(new Request('https://mfr.exemple/api/health'), {}),
      await post('/api/inscriptions', INSCRIPTION),
      await post('/api/inscriptions', '{oups'),
      await post('/api/inconnu', {}),
    ];
    assert.deepEqual(responses.map((r) => r.status), [200, 201, 400, 404]);
    for (const { headers } of responses) {
      assert.equal(headers.get('x-content-type-options'), 'nosniff');
      assert.equal(headers.get('cache-control'), 'no-store');
      assert.equal(headers.get('content-security-policy'), "default-src 'none'; frame-ancestors 'none'");
      assert.match(headers.get('content-type'), /^application\/json/);
    }
  });

  test('une panne interne ne révèle aucun détail', async (t) => {
    t.mock.method(console, 'error', () => {});
    const response = await post('/api/inscriptions', INSCRIPTION, {
      env: { API_RATE_LIMITER: { limit: async () => { throw new Error('détail interne'); } } },
    });
    assert.equal(response.status, 500);
    assert.doesNotMatch(await response.text(), /détail interne/);
  });
});

describe('Limitation de débit', () => {
  test('au-delà de la limite, la demande est refusée avec un délai d’attente', async () => {
    const response = await post('/api/inscriptions', INSCRIPTION, {
      env: { API_RATE_LIMITER: { limit: async () => ({ success: false }) } },
    });
    assert.equal(response.status, 429);
    assert.equal(response.headers.get('retry-after'), '60');
  });

  test('chaque IPv4 et chaque réseau IPv6 /64 a son propre compteur', async () => {
    const keyFor = async (ip) => {
      let key;
      await post('/api/offres', OFFRE, {
        headers: { 'CF-Connecting-IP': ip },
        env: { API_RATE_LIMITER: { limit: async (options) => ((key = options.key), { success: true }) } },
      });
      return key;
    };
    assert.notEqual(await keyFor('203.0.113.7'), await keyFor('203.0.113.8'));
    // Un abonné IPv6 peut changer d'adresse à volonté dans son /64.
    assert.equal(await keyFor('2001:db8:1:2:aaaa::1'), await keyFor('2001:db8:1:2:ffff:0:0:9'));
    assert.equal(await keyFor('2001:db8::1'), await keyFor('2001:db8:0:0:5::'));
    assert.notEqual(await keyFor('2001:db8:1:2::1'), await keyFor('2001:db8:1:3::1'));
  });
});

describe('Itinéraire (API Google facturée)', () => {
  const env = { GOOGLE_MAPS_API_KEY: 'cle-de-test', API_RATE_LIMITER: allowAll };
  const ROUTE = { routes: [{ distanceMeters: 14200, duration: '960s', polyline: { encodedPolyline: 'abc' } }] };

  test('l’itinéraire mène toujours à la MFR en voiture, quoi que demande le client', async (t) => {
    const google = t.mock.method(globalThis, 'fetch', async () => Response.json(ROUTE));
    const response = await post(
      '/api/routes',
      { origin: 'Coutances, France', destination: 'Osaka', travelMode: 'TWO_WHEELER' },
      { env }
    );
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), ROUTE);
    assert.deepEqual(JSON.parse(google.mock.calls[0].arguments[1].body), {
      origin: { address: 'Coutances, France' },
      destination: {
        location: {
          latLng: { latitude: MFR_INFO.coordinates.lat, longitude: MFR_INFO.coordinates.lng },
        },
      },
      travelMode: 'DRIVE',
    });
  });

  test('une adresse de départ invalide n’est jamais transmise à Google', async (t) => {
    const google = t.mock.method(globalThis, 'fetch', async () => Response.json(ROUTE));
    for (const origin of [undefined, '', '   ', 'x'.repeat(201), { placeId: 'abc' }]) {
      assert.equal((await post('/api/routes', { origin }, { env })).status, 400);
    }
    assert.equal(google.mock.callCount(), 0);
  });

  test('sans clé ou sans limiteur de débit, Google n’est pas appelé', async (t) => {
    const google = t.mock.method(globalThis, 'fetch', async () => Response.json(ROUTE));
    for (const incomplete of [{ API_RATE_LIMITER: allowAll }, { GOOGLE_MAPS_API_KEY: 'cle-de-test' }]) {
      const response = await post('/api/routes', { origin: 'Coutances' }, { env: incomplete });
      assert.equal(response.status, 503);
      assert.doesNotMatch(await response.text(), /API_KEY|LIMITER/);
    }
    assert.equal(google.mock.callCount(), 0);
  });

  test('les erreurs de Google restent côté serveur', async (t) => {
    t.mock.method(console, 'error', () => {});
    const message = 'Routes API has not been used in project 123456789012 before or it is disabled.';
    const google = t.mock.method(globalThis, 'fetch', async () =>
      Response.json({ error: { code: 403, message, status: 'PERMISSION_DENIED' } }, { status: 403 })
    );
    const refused = await post('/api/routes', { origin: 'Coutances' }, { env });
    assert.equal(refused.status, 502);
    assert.doesNotMatch(await refused.text(), /123456789012|Routes API/);

    google.mock.mockImplementation(async () => { throw new TypeError('fetch failed'); });
    assert.equal((await post('/api/routes', { origin: 'Coutances' }, { env })).status, 502);
  });
});

describe('En-têtes des pages', () => {
  const csp = (options) => pageHeaders(options)['Content-Security-Policy'];

  test('sans clé Google Maps, seul le site lui-même est autorisé', () => {
    assert.doesNotMatch(csp({ googleMaps: false }), /unsafe|https?:|\*|data:|blob:/);
    for (const directive of ["default-src 'none'", "script-src 'self'", "frame-ancestors 'none'", "base-uri 'none'"]) {
      assert.ok(csp({ googleMaps: false }).split('; ').includes(directive), directive);
    }
  });

  test('avec une clé Google Maps, la carte est autorisée sans relâcher le reste', () => {
    const policy = csp({ googleMaps: true });
    assert.match(policy, /script-src 'self' [^;]*googleapis\.com/);
    assert.match(policy, /connect-src 'self' [^;]*googleapis\.com/);
    assert.match(policy, /default-src 'none'/);
    assert.match(policy, /frame-ancestors 'none'/);
  });

  test('chaque ligne tient dans la limite de _headers (2 000 caractères)', () => {
    for (const [name, value] of Object.entries(pageHeaders({ googleMaps: true }))) {
      assert.ok(`  ${name}: ${value}`.length < 2000, name);
    }
  });
});

describe('Serveur Express', () => {
  const start = async (env = {}) => {
    const probe = createServer().listen(0, '127.0.0.1');
    await once(probe, 'listening');
    const { port } = probe.address();
    probe.close();
    await once(probe, 'close');

    const child = spawn(process.execPath, ['server.js', `--port=${port}`], {
      cwd: fileURLToPath(new URL('..', import.meta.url)),
      env: {
        ...process.env,
        NODE_ENV: '',
        K_SERVICE: '',
        BREVO_API_KEY: '',
        MAIL_FROM: '',
        ...env,
      },
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    await once(child.stdout, 'data');
    return { url: `http://127.0.0.1:${port}`, stop: () => child.kill() };
  };
  const send = (url, body, headers) =>
    fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...headers },
      body: typeof body === 'string' ? body : JSON.stringify(body),
    });

  let server;
  before(async () => { server = await start(); });
  after(() => server.stop());

  test('sert la même API que Cloudflare (et ferme les formulaires sans clé Brevo)', async () => {
    assert.equal((await fetch(`${server.url}/api/health`)).status, 200);
    assert.equal((await send(`${server.url}/api/inscriptions`, INSCRIPTION)).status, 503);
    assert.equal((await send(`${server.url}/api/offres`, OFFRE)).status, 503);
    assert.equal((await fetch(`${server.url}/api/inconnu`)).status, 404);
  });

  test('les erreurs ne révèlent ni trace de pile ni chemin du serveur', async () => {
    const responses = [
      [400, await send(`${server.url}/api/inscriptions`, '{oups')],
      [413, await send(`${server.url}/api/inscriptions`, 'x'.repeat(17 * 1024))],
      [415, await send(`${server.url}/api/inscriptions`, INSCRIPTION, { 'Content-Encoding': 'gzip' })],
    ];
    for (const [status, response] of responses) {
      assert.equal(response.status, status);
      assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
      assert.doesNotMatch(await response.text(), /node_modules|\.js:|<pre>/);
    }
  });

  test('les pages portent les en-têtes de sécurité générés au build', async () => {
    const { headers } = await fetch(server.url);
    assert.match(headers.get('content-security-policy'), /default-src 'none'.*frame-ancestors 'none'/);
    assert.equal(headers.get('x-content-type-options'), 'nosniff');
    assert.match(headers.get('strict-transport-security'), /max-age=\d{8}/);
    assert.equal(headers.get('x-powered-by'), null);
  });

  test('tant que le site n’est pas officiel, les moteurs de recherche ne l’indexent pas', async () => {
    for (const path of ['/', '/formations', '/images/mfr-hero-students.jpg']) {
      const { headers } = await fetch(server.url + path);
      assert.equal(headers.get('x-robots-tag'), 'noindex', path);
    }
  });

  test('la limite de débit ne se contourne pas en falsifiant son adresse IP', async () => {
    const statuses = await Promise.all(
      Array.from({ length: 25 }, (_, i) =>
        send(`${server.url}/api/routes`, { origin: '' }, {
          'CF-Connecting-IP': `198.51.100.${i}`,
          'X-Forwarded-For': `198.51.100.${i}`,
        }).then((r) => r.status)
      )
    );
    assert.equal(statuses.filter((s) => s === 429).length, 5);
  });

  test('derrière Cloud Run, chaque visiteur est limité selon son IP réelle', async () => {
    const cloudRun = await start({ K_SERVICE: 'mfr' });
    try {
      // Cloud Run ajoute l'IP réelle en dernier ; ce qui précède vient du client.
      const from = (forwarded) =>
        send(`${cloudRun.url}/api/routes`, { origin: '' }, { 'X-Forwarded-For': forwarded }).then((r) => r.status);
      const flood = await Promise.all(Array.from({ length: 25 }, (_, i) => from(`10.0.0.${i}, 203.0.113.7`)));
      assert.equal(flood.filter((s) => s === 429).length, 5);
      assert.notEqual(await from('203.0.113.7, 203.0.113.8'), 429);
    } finally {
      cloudRun.stop();
    }
  });
});

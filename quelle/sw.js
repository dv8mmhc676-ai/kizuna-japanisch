// Offline-Speicher für Kizuna. VERSION wird beim Bauen ersetzt.
const VERSION = 'kizuna-__VERSION__';
const SHELL = ['./', './index.html', './manifest.json', './icon-180.png', './icon-192.png', './icon-512.png'];
const OPT = {ignoreSearch: true, ignoreVary: true};
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION && k !== 'kizuna-fonts').map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request, u = new URL(req.url);
  if (req.method !== 'GET') return;
  if (/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) {
    // Schriften: aus dem Speicher, sonst laden und merken; offline ohne Schrift weiter
    e.respondWith(caches.open('kizuna-fonts').then(c => c.match(req, OPT).then(r => r || fetch(req).then(n => { c.put(req, n.clone()); return n; })))
      .catch(() => new Response('', {status: 503})));
    return;
  }
  if (u.origin !== location.origin) return;
  // App: sofort aus dem Speicher, im Hintergrund aktualisieren. Seitenaufrufe fallen immer auf die App zurück.
  e.respondWith(caches.open(VERSION).then(async c => {
    let r = await c.match(req, OPT);
    if (!r && req.mode === 'navigate') r = (await c.match('./', OPT)) || (await c.match('./index.html', OPT));
    const net = fetch(req).then(n => { if (n.ok && !n.redirected) c.put(req, n.clone()); return n; }).catch(() => r || Response.error());
    if (r) { e.waitUntil(net.catch(() => {})); return r; }
    return net;
  }));
});

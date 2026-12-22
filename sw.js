/* Le Fil d'Ariane – service worker : pages toujours à jour (réseau d'abord), hors ligne en secours */
const V = 'fa-v3', CORE = ['/', '/offline.html', '/favicon-192.png', '/pro-logo.png', '/site.webmanifest', '/praticien.html', '/praticien.webmanifest'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return; // API, formulaires, chatbot : jamais en cache
  if (r.mode === 'navigate' || (r.headers.get('accept') || '').includes('text/html')) {
    e.respondWith(fetch(r, { cache: 'no-cache' }).then(res => { const c = res.clone(); caches.open(V).then(x => x.put(r, c)); return res; })
      .catch(() => caches.match(r).then(m => m || caches.match('/offline.html'))));
    return;
  }
  if (/\.(json|webmanifest)$/.test(u.pathname)) { e.respondWith(fetch(r, { cache: 'no-store' }).catch(() => caches.match(r))); return; }
  e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { if (res.ok) { const c = res.clone(); caches.open(V).then(x => x.put(r, c)); } return res; })));
});

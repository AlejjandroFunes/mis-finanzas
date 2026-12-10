// Mis finanzas — service worker v2
// Con internet: siempre carga la versión más reciente de la app.
// Sin internet: usa la copia guardada.
const C = 'finanzas-v2';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'firebase-config.js', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png'];
const CDN = ['www.gstatic.com', 'fonts.googleapis.com', 'fonts.gstatic.com', 'cdnjs.cloudflare.com'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(C).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (u.origin === location.origin) {
    e.respondWith((async () => {
      const c = await caches.open(C);
      try {
        const n = await fetch(e.request, { cache: 'no-cache' });
        if (n.ok) c.put(e.request, n.clone());
        return n;
      } catch (err) {
        return (await c.match(e.request, { ignoreSearch: true })) || (await c.match('index.html')) || Response.error();
      }
    })());
  } else if (CDN.includes(u.hostname)) {
    e.respondWith(caches.open(C).then(async c => {
      const hit = await c.match(e.request);
      if (hit) return hit;
      const n = await fetch(e.request);
      if (n.ok || n.type === 'opaque') c.put(e.request, n.clone());
      return n;
    }));
  }
});

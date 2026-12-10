// Mis finanzas — service worker: funciona sin internet y se actualiza sola.
const C = 'finanzas-v1';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'firebase-config.js', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png'];
const CDN = ['www.gstatic.com', 'fonts.googleapis.com', 'fonts.gstatic.com', 'cdnjs.cloudflare.com'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (u.origin === location.origin) {
    // Usa la copia guardada y busca una versión nueva en segundo plano.
    e.respondWith(caches.open(C).then(async c => {
      const hit = await c.match(e.request, { ignoreSearch: true });
      const net = fetch(e.request).then(n => { if (n.ok) c.put(e.request, n.clone()); return n; }).catch(() => hit);
      return hit || net;
    }));
  } else if (CDN.includes(u.hostname)) {
    // Librerías y fuentes: se guardan la primera vez.
    e.respondWith(caches.open(C).then(async c => {
      const hit = await c.match(e.request);
      if (hit) return hit;
      const n = await fetch(e.request);
      if (n.ok || n.type === 'opaque') c.put(e.request, n.clone());
      return n;
    }));
  }
  // Firebase (datos e inicio de sesión) va directo a internet.
});

// Service worker de Zoocarta: guarda la app para usarla sin conexión.
const CACHE = 'vetapet-e9e431e0b0';
const FILES = ["/zoocarta/", "/zoocarta/_expo/static/js/web/index-3b5610ec86295376c73fd7257f26cc5f.js", "/zoocarta/apple-touch-icon.png", "/zoocarta/assets/assets/symbol-white.91def6ef7f6c44b99ac43caad8a425ae.png", "/zoocarta/favicon.ico", "/zoocarta/favicon.png", "/zoocarta/icon-1024.png", "/zoocarta/icon-192.png", "/zoocarta/icon-512.png", "/zoocarta/icon-maskable-512.png", "/zoocarta/manifest.webmanifest"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return; // mapas, etc.: siempre a la red
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).catch(() => caches.match('/zoocarta/')));
    return;
  }
  e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request)));
});

// Service worker de Zoocarta: guarda la app para usarla sin conexión.
const CACHE = 'vetapet-1154d40e3e';
const FILES = ["/vetapet/", "/vetapet/_expo/static/js/web/index-08fdbf2cf743a629488cf14bff95f961.js", "/vetapet/apple-touch-icon.png", "/vetapet/assets/assets/symbol-white.91def6ef7f6c44b99ac43caad8a425ae.png", "/vetapet/favicon.ico", "/vetapet/favicon.png", "/vetapet/icon-1024.png", "/vetapet/icon-192.png", "/vetapet/icon-512.png", "/vetapet/icon-maskable-512.png", "/vetapet/manifest.webmanifest"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return; // mapas, etc.: siempre a la red
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).catch(() => caches.match('/vetapet/')));
    return;
  }
  e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request)));
});

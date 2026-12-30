/* FinanTrack Service Worker: cachea todo para funcionar sin internet */
const CACHE = "finantrack-v1";
const ARCHIVOS = [
  "./finanzas.html",
  "./finanzas.css",
  "./finanzas.js",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)));
  self.skipWaiting();
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", e => {
  // Estrategia: cache primero, luego red (offline total una vez instalada)
  e.respondWith(
    caches.match(e.request).then(resp => resp || fetch(e.request))
  );
});

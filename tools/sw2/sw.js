onst CACHE_NAME = 'diesel-tool-v2';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

// Cache files on install
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

// Serve from cache when offline
// mmz self.addEventListener('fetch', (event) => {
// mmz   event.respondWith(
// mmz    caches.match(event.request).then((response) => response || fetch(event.request))
// mmz  );
// mmz });
// mmz
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cached) => {
      return cached || fetch(event.request).catch(() => {
        if (event.request.mode === 'navigate') {
          return caches.match('./diesel-mechanic-quote-estimator_API__20261222_v2.0.html');
        }
      });
    })
  );
});

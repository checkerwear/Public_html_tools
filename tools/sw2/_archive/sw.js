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
 self.addEventListener('fetch', (event) => {
   event.respondWith(
    caches.match(event.request).then((response) => response || fetch(event.request))
  );
 });
// mmz
// mmz self.addEventListener('fetch', (event) => {
// mmz   if (event.request.method !== 'GET') return;
// mmz  event.respondWith(
// mmz   caches.match(event.request, { ignoreSearch: true }).then((cached) => {
// mmz    return cached || fetch(event.request).catch(() => {
// mmz      if (event.request.mode === 'navigate') {
// mmz        return caches.match('./diesel-mechanic-quote-estimator_API__20261222_v2.0.html');
// mmz      }
// mmz    });
// mmz })
// mmz );
// mmz});

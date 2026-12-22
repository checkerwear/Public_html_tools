const CACHE_NAME = 'auto-detail-v2';
const ASSETS = [
  './',
  './index.html',
  './AutoDetail-quote-estimator_20261221_v1.2-DEMO.html',
  './manifest.json'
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

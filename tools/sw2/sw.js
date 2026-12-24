const CACHE_NAME = 'diesel-estimator-v2.0-1';

// Every file in tools/sw2/ needed to run offline
const ASSETS = [
  './',
  './index.html',
  './diesel-mechanic-quote-estimator_API__20261222_v2.0.html',
  './diesel-mechanic-quote-estimator_Field-Manual_20261222_v1.2.pdf',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

// 1. Install: pre-cache all app files immediately
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

// 2. Activate: remove old cache versions and take control right away
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.map((key) => (key !== CACHE_NAME ? caches.delete(key) : null))
      )
    )
  );
  self.clients.claim();
});

// 3. Fetch: cache-first with ignoreSearch & iOS offline navigation fallback
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  // Let live Gumroad API checks go straight to the network
  if (event.request.url.includes('https://api.gumroad.com')) return;

  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;

      return fetch(event.request)
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => {
          // Fallback when iOS reopens the PWA cold in Airplane Mode
          if (event.request.mode === 'navigate') {
            return caches.match('./index.html');
          }
        });
    })
  );
});

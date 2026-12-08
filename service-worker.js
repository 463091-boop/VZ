// Service worker: cachea la app para que funcione sin internet una vez
// que se abrió por lo menos una vez con conexión.
const CACHE_NAME = 'cotizador-cache-v1.3.14';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png',
];


self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});


self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});


// Cache-first con actualización en segundo plano (funciona offline;
// cuando hay internet, va renovando lo que cambió para la próxima vez).
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;


  event.respondWith(
    caches.match(req).then((cached) => {// Service worker: cachea la app para que funcione sin internet una vez
// que se abrió por lo menos una vez con conexión.
const CACHE_NAME = 'cotizador-cache-v1.3.1';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Cache-first con actualización en segundo plano (funciona offline;
// cuando hay internet, va renovando lo que cambió para la próxima vez).
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  event.respondWith(
    caches.match(req).then((cached) => {
      const fetchAndUpdate = fetch(req)
        .then((networkResp) => {
          if (networkResp && networkResp.status === 200) {
            const copy = networkResp.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return networkResp;
        })
        .catch(() => cached);
      return cached || fetchAndUpdate;
    })
  );
});

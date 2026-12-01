const CACHE_NAME = 'fie-simula-v1';

const ARCHIVOS = [
  './',
  './index.html',
  './logo-fie.png',
  './logo-universidad.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ARCHIVOS))
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((respuesta) => respuesta || fetch(e.request))
  );
});

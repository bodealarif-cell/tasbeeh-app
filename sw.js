const CACHE_NAME = 'tasbeeh-cache-v1';
const urlsToCache = [
  './',
  './index.html',
  './manifest.json'
  // أضف هنا أى ملفات CSS/JS/صور أخرى لو عندك
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});

const CACHE_NAME = 'ruview-zh-v1';
const urlsToCache = [
  './',
  './index.html',
  './manifest.json',
  './observatory/css/observatory.css',
  // JS files can be added but for demo skip full cache to keep simple
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache)));
});
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});

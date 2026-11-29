self.addEventListener('install', e => {
  e.waitUntil(caches.open('haluka-v1').then(c => c.addAll(['./haluka.html','./manifest.json','./logo.jpg'])));
});
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});

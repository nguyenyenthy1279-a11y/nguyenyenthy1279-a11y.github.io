const C = 'math-english-web-76153';
const FILES = ["./", "./index.html", "./app.js", "./data.js", "./data1.json", "./data2.json", "./dict1.txt", "./dict2.txt", "./dict3.txt", "./dict4.txt", "./dict5.txt", "./dict6.txt", "./ex1.json", "./ex2.json", "./manifest.webmanifest", "./icon.svg"];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok && new URL(e.request.url).origin === location.origin) {
        const copy = r.clone(); caches.open(C).then(c => c.put(e.request, copy));
      }
      return r;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});

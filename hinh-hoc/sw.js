/* Giúp app mở nhanh và mở được khi mạng yếu. Bài học và điểm luôn lấy mới từ máy chủ, không lưu ở đây. */
var KHO='hinh-hoc-d4e1092b',FILE=['./','cau-hinh.js','manifest.webmanifest','icon-192.png'];
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(KHO).then(function(c){return c.addAll(FILE)}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.map(function(x){if(x.indexOf('hinh-hoc-')===0&&x!==KHO)return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  var u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(function(r){if(r.ok){var b=r.clone();caches.open(KHO).then(function(c){c.put(e.request,b)})}return r}).catch(function(){return caches.match(e.request,{ignoreSearch:true}).then(function(r){return r||caches.match('./')})}));
});

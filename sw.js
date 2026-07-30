const CACHE = 'chenxiangyan-v1';
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./','manifest.json']))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x))))); self.clients.claim(); });
self.addEventListener('fetch', e => { e.respondWith(caches.match(e.request).then(c => fetch(e.request).then(r => { if(r.ok){const x=r.clone();caches.open(CACHE).then(cc=>cc.put(e.request,x));} return r; }).catch(() => c))); });

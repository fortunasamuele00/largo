const C='largo-1',F=['./','manifest.webmanifest','icona-180.png','icona-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('largo-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;const nav=e.request.mode==='navigate',k=nav?'./':e.request;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const q=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(k,q)))}return r}).catch(()=>caches.match(k)))});

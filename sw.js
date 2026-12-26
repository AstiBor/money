// Сначала сеть (чтобы приходили обновления), без интернета берём из памяти телефона
const C='dengi-v1', F=['./','index.html','icon.png','manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}
    return r;
  }).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});

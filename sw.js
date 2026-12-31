// Simpan game di HP supaya bisa dimainkan tanpa internet
const C='penjinak-bom-1', FILES=['./','manifest.webmanifest','baloo2.woff2','ikon-180.png','ikon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin) return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}
    return r;
  }).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});

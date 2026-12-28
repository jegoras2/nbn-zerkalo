// Offline: laikome puslapį ir atpažinimo modelį talpykloje, kad planšetė veiktų be interneto.
const V="tabellarius-v1";
const FILES=["/nbn-zerkalo/pastas/","/nbn-zerkalo/pastas/index.html","/nbn-zerkalo/pastas/manifest.webmanifest","/nbn-zerkalo/pastas/vendor/tesseract.min.js","/nbn-zerkalo/pastas/vendor/worker.min.js","/nbn-zerkalo/pastas/vendor/lit.traineddata.gz","/nbn-zerkalo/pastas/vendor/tesseract-core-simd-lstm.wasm.js","/nbn-zerkalo/pastas/vendor/tesseract-core-lstm.wasm.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>Promise.allSettled(FILES.map(f=>c.add(f)))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin||!u.pathname.startsWith("/nbn-zerkalo/pastas/"))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request)));
});

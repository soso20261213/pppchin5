const VERSION="20261221-569-standalone61";
// 同網域的 App 共用快取空間：只清自己前綴的舊快取，不動其他 App
const PREFIX="yilan-restaurants-";
const CACHE="yilan-restaurants-"+VERSION;
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(["./","./index.html","./manifest.webmanifest","./icons/icon-v7-192.svg","./icons/icon-v7-512.svg","./icons/icon-v7-maskable-512.svg"])));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
  const url=new URL(e.request.url);
  if(e.request.method!=="GET"||url.origin!==self.location.origin) return;
  // Network-first for page so weekly updates appear on open; cache fallback offline.
  e.respondWith(fetch(e.request).then(res=>{const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return res;}).catch(()=>caches.match(e.request).then(r=>r||caches.match("./index.html"))));
});

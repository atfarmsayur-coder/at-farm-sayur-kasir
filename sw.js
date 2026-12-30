const CACHE='atfarm-kasir-pwa-v97';
const CORE=['./cashier.html','./manifest-kasir.webmanifest','./config.js','./api.js','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(CORE);await self.skipWaiting();})());
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  for(const key of await caches.keys()) if(key.startsWith('atfarm-kasir-pwa-')&&key!==CACHE) await caches.delete(key);
  await self.clients.claim();
 })());
});
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const url=new URL(event.request.url);
 if(url.origin!==self.location.origin)return;
 if(event.request.mode==='navigate'){
  event.respondWith(fetch(event.request).then(response=>{
   if(response.ok){const copy=response.clone();caches.open(CACHE).then(c=>c.put(event.request,copy));}
   return response;
  }).catch(async()=> (await caches.match(event.request)) || (await caches.match('./cashier.html'))));
  return;
 }
 event.respondWith((async()=>{
  const cached=await caches.match(event.request);
  const network=fetch(event.request).then(response=>{
   if(response.ok){const copy=response.clone();caches.open(CACHE).then(c=>c.put(event.request,copy));}
   return response;
  });
  return cached || network;
 })());
});

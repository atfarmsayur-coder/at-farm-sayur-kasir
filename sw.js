const CACHE = 'atfarm-kasir-v81-pwa-print-stability';
const OWN_PREFIX = 'atfarm-kasir-';
const FILES = ['./','./index.html','./cashier.html','./admin.html','./operational.html','./config.js','./api.js','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/logo-at-farm.png','./logo-at-farm-asli.jpeg'];
self.addEventListener('install', event => {
  event.waitUntil((async () => { const cache = await caches.open(CACHE); await cache.addAll(FILES); await self.skipWaiting(); })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(OWN_PREFIX) && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok) { const cache = await caches.open(CACHE); cache.put(request, response.clone()).catch(() => {}); }
        return response;
      } catch (error) {
        return (await caches.match(request)) || (await caches.match('./index.html')) || new Response('Aplikasi belum tersedia saat offline.', {status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
      }
    })());
    return;
  }
  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response && response.ok) { const cache = await caches.open(CACHE); cache.put(request, response.clone()).catch(() => {}); }
      return response;
    } catch (error) { return new Response('', {status:504,statusText:'Offline'}); }
  })());
});

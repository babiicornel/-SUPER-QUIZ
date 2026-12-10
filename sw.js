const CACHE='super-quiz-v22-super-quiz-610';
const FILES=[
 './',
 './index.html',
 './style.css',
 './app.js',
 './manifest.webmanifest',
 './icon-192.png',
 './icon-512.png'
];

self.addEventListener('install',event=>{
 event.waitUntil(
  caches.open(CACHE)
   .then(cache=>cache.addAll(FILES))
   .then(()=>self.skipWaiting())
 );
});

self.addEventListener('message',event=>{
 if(event.data&&event.data.type==='SKIP_WAITING'){
  self.skipWaiting();
 }
});

self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(
   keys
    .filter(key=>key.startsWith('super-quiz-')&&key!==CACHE)
    .map(key=>caches.delete(key))
  );
  await self.clients.claim();
 })());
});

self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 event.respondWith(
  caches.match(event.request).then(cached=>{
   if(cached)return cached;
   return fetch(event.request).then(response=>{
    if(response&&response.ok){
     const copy=response.clone();
     caches.open(CACHE).then(cache=>cache.put(event.request,copy));
    }
    return response;
   }).catch(()=>caches.match('./index.html'));
  })
 );
});

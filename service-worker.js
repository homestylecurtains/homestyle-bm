const CACHE='homestyle-bm-shell-v2.0.0';
const FILES=['./offline.html','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png','./manifest.json','./theme.css','./app-shell.js'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('homestyle-bm-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url);
 if(request.method!=='GET'||url.origin!==self.location.origin)return;
 if(request.mode==='navigate'){
   // Do not cache login pages, database responses or records.
   event.respondWith(fetch(request).catch(()=>caches.match(new URL('./offline.html',self.registration.scope).href)));
   return;
 }
 const allowed=FILES.some(path=>new URL(path,self.registration.scope).href===url.href);
 if(allowed)event.respondWith(fetch(request).catch(()=>caches.match(request)));
});

'use strict';
const PREFIX='nexus-sales-shell:'+new URL(self.registration.scope).pathname+':';
const CACHE=PREFIX+'241-mac1';
const FILES=['./','./index.html','./mobile.css?v=b3e57656-mac1','./mobile-platform.js?v=b3e57656-mac1','./onboard.js?v=b3e57656-mac1','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png','./logo-big.webp','./boot-mask.webp'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('activate',e=>e.waitUntil(Promise.all([caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))),self.clients.claim()])));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin||!FILES.some(p=>new URL(p,self.registration.scope).href===u.href))return;e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(CACHE).then(c=>c.put(e.request,k));}return r;}).catch(()=>caches.open(CACHE).then(c=>c.match(e.request))));});

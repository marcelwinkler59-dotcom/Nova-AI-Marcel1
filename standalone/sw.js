'use strict';
const prefix='nova-standalone-v1-', key=prefix+'20261205-2';
const shell=['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(key).then(cache=>cache.addAll(shell))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==key).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  const q=event.request,u=new URL(q.url),base=new URL(self.registration.scope);
  if(q.method!=='GET'||u.origin!==base.origin||!u.href.startsWith(base.href))return;
  if(q.mode==='navigate'){
    const index=new URL('./index.html',base);
    if(u.pathname!==base.pathname&&u.pathname!==index.pathname)return;
    event.respondWith(fetch(q).catch(()=>caches.open(key).then(c=>c.match('./index.html'))));
  }else if(shell.some(x=>new URL(x,base).href===u.href)){
    event.respondWith(caches.open(key).then(c=>c.match(q)).then(r=>r||fetch(q)));
  }
});

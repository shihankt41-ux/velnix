/* velnix service worker: opens instantly and works offline.
   Shell is cached on install; pages are served from cache and refreshed in the background. */
const VER='velnix-44e9a80f4e';
const SHELL=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png','icons/favicon-32.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VER).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('velnix-')&&k!==VER&&k!=='velnix-fonts').map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
async function swr(req,name){
  const c=await caches.open(name),hit=await c.match(req,{ignoreSearch:false});
  const net=fetch(req).then(r=>{if(r&&(r.ok||r.type==='opaque'))c.put(req,r.clone());return r}).catch(()=>null);
  return hit||net||Response.error();
}
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){e.respondWith(swr(r,'velnix-fonts'));return}
  if(u.origin!==location.origin)return;
  if(r.mode==='navigate'){
    e.respondWith((async()=>{
      const c=await caches.open(VER),hit=await c.match('index.html');
      const net=fetch(r).then(x=>{if(x&&x.ok)c.put('index.html',x.clone());return x}).catch(()=>null);
      return hit||(await net)||Response.error();
    })());return;
  }
  e.respondWith(swr(r,VER));
});

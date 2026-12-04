/* Draaitafel service worker: snel opstarten en blijven werken bij slechte wifi.
   De pagina komt meteen uit de cache; op de achtergrond wordt de nieuwste versie opgehaald.
   Is er een nieuwe versie, dan krijgt de pagina een seintje om te herladen. */
const CACHE='draaitafel-v1';
const STATIC=/^https:\/\/(unpkg\.com|cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)\//;
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==CACHE)await caches.delete(k);await self.clients.claim()})())});
async function fresh(req,c,old){try{const r=await fetch(req,{cache:'no-store'});if(r&&r.ok){const txt=await r.clone().text();await c.put('page',new Response(txt,{headers:{'content-type':'text/html; charset=utf-8'}}));
  if(old&&old!==txt){const cl=await self.clients.matchAll({type:'window'});cl.forEach(x=>x.postMessage({t:'dt-update'}))}}return r}catch(e){return null}}
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;const url=new URL(req.url);
  if(req.mode==='navigate'&&url.origin===self.location.origin){e.respondWith((async()=>{const c=await caches.open(CACHE);const hit=await c.match('page');
    if(hit){const old=await hit.clone().text();e.waitUntil(fresh(req,c,old));return hit}
    const r=await fresh(req,c,null);return r||new Response('Offline',{status:503})})());return}
  if(STATIC.test(req.url)){e.respondWith((async()=>{const c=await caches.open(CACHE);const hit=await c.match(req);if(hit)return hit;
    try{const r=await fetch(req);if(r&&(r.ok||r.type==='opaque'))c.put(req,r.clone());return r}catch(err){return hit||Response.error()}})())}});

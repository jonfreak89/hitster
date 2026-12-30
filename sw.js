/* Draaitafel service worker: snel opstarten en blijven werken bij slechte wifi.
   De pagina komt eerst van het net (altijd de nieuwste versie) en alleen bij slechte wifi uit de cache.
   De liedjes (songs.js) komen meteen uit de cache; op de achtergrond wordt de nieuwste versie opgehaald. */
const CACHE='draaitafel-v1';
const STATIC=/^https:\/\/(unpkg\.com|cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)\//;
const LOCAL=['songs.js','festivals.js','jonb.js','muziek.js','zalen.js','gezichten.js','fotos.js','podium.js'];
const isLocal=url=>url.origin===self.location.origin&&LOCAL.some(f=>url.pathname.endsWith('/'+f));
const tell=async()=>{const cl=await self.clients.matchAll({type:'window'});cl.forEach(x=>x.postMessage({t:'dt-update'}))};
self.addEventListener('install',e=>{self.skipWaiting();
  e.waitUntil((async()=>{try{const c=await caches.open(CACHE);await Promise.all(LOCAL.map(async f=>{const u=new URL(f,self.registration.scope).href;const r=await fetch(u,{cache:'no-store'});if(r&&r.ok)await c.put(u,r)}))}catch(err){}})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==CACHE)await caches.delete(k);await self.clients.claim()})())});
async function fresh(req,c,old){try{const r=await fetch(req,{cache:'no-store'});if(r&&r.ok){const txt=await r.clone().text();await c.put('page',new Response(txt,{headers:{'content-type':'text/html; charset=utf-8'}}));
  if(old&&old!==txt)await tell()}return r}catch(e){return null}}
async function freshLocal(url,c,old){try{const r=await fetch(url.href,{cache:'no-store'});if(r&&r.ok){const txt=await r.clone().text();await c.put(url.href,new Response(txt,{headers:{'content-type':'text/javascript; charset=utf-8'}}));
  if(old&&old!==txt)await tell()}return r}catch(e){return null}}
/* De pagina, jonb.js, muziek.js en zalen.js: eerst het net (altijd de nieuwste versie, zodat tv en telefoons dezelfde draaien); antwoordt het net niet binnen 3 s, dan de bewaarde versie. */
async function netFirst(e,key,req,type){const c=await caches.open(CACHE);const hit=await c.match(key);
  const net=(async()=>{try{const r=await fetch(req,{cache:'no-store'});if(r&&r.ok){const txt=await r.clone().text();await c.put(key,new Response(txt,{headers:{'content-type':type}}));return r}}catch(err){}return null})();
  e.waitUntil(net);
  if(!hit)return (await net)||new Response('Offline',{status:503});
  return (await Promise.race([net,new Promise(res=>setTimeout(()=>res(null),3000))]))||hit}
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;const url=new URL(req.url);
  if(req.mode==='navigate'&&url.origin===self.location.origin){e.respondWith(netFirst(e,'page',req,'text/html; charset=utf-8'));return}
  if(url.origin===self.location.origin&&/\/(jonb|muziek|podium|zalen|gezichten|fotos)\.js$/.test(url.pathname)){e.respondWith(netFirst(e,url.href,url.href,'text/javascript; charset=utf-8'));return}
  if(isLocal(url)){e.respondWith((async()=>{const c=await caches.open(CACHE);const hit=await c.match(url.href);
    if(hit){const old=await hit.clone().text();e.waitUntil(freshLocal(url,c,old));return hit}
    const r=await freshLocal(url,c,null);return r||Response.error()})());return}
  if(STATIC.test(req.url)){e.respondWith((async()=>{const c=await caches.open(CACHE);const hit=await c.match(req);if(hit)return hit;
    try{const r=await fetch(req);if(r&&(r.ok||r.type==='opaque'))c.put(req,r.clone());return r}catch(err){return hit||Response.error()}})())}});

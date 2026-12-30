// Pagina: eerst het netwerk (wijzigingen meteen zichtbaar), anders de bewaarde versie.
const C='dominion-kaarten';
const CORE=['./','index.html','style.css','app.js','cards.js','uitleg.js','regels.js','sets.js','links.js','thema.js','bonus.js','my-sets.js','uitbreidingen.js','aanbevolen.js','spelregels.js','hout.svg','kasteel.svg','manifest.json','icon.png','icon-192.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const keep=(e,r)=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r};
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>keep(e,r)).catch(()=>caches.match(e.request,{ignoreSearch:true})))});

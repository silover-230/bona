// Réseau d'abord pour la page (donc toujours la dernière version), copie locale si le Wi-Fi tombe.
// Les photos déjà vues sont gardées, pour aller plus vite.
const C='bona-1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','bona.png','icon-180.png','manifest.webmanifest'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const lire=()=>caches.open(C).then(c=>c.match(e.request)),net=()=>fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r});
  e.respondWith(u.pathname.includes('/photos/')?lire().then(r=>r||net()):net().catch(()=>lire().then(r=>r||Response.error())))});

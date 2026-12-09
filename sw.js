// Endereço antigo: desliga o app antigo e manda para o novo
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil((async()=>{const ks=await caches.keys();await Promise.all(ks.map(k=>caches.delete(k)));await self.registration.unregister();const cs=await self.clients.matchAll({type:"window"});cs.forEach(c=>c.navigate("https://noticiariooeirense.github.io/"))})()));

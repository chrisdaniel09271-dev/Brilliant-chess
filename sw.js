const C='chess-v3',F=['./','index.html','stockfish.js','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))));});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const fresh=fetch(e.request,{cache:'no-cache'}).then(async r=>{if(r.ok)await (await caches.open(C)).put(e.request,r.clone());return r;});
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fresh));
  e.waitUntil(fresh.catch(()=>{}));
});

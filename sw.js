/* keeps the whole app on the phone, so it opens without internet. The version changes with every build. */
const V='future-self-d8274cabbc84',FILES=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','icon-maskable-512.png','favicon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('future-self-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('/clock.txt'))return;      // the clock always asks the server
 if(e.request.mode==='navigate')return e.respondWith((async()=>{const c=await caches.open(V);
  try{const r=await Promise.race([fetch(e.request),new Promise((_,no)=>setTimeout(no,2500))]);if(r.ok){c.put('index.html',r.clone());return r}throw 0}catch(x){return(await c.match('index.html'))||fetch(e.request)}})());
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});

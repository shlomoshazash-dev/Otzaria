/* אוצריא שלי - שומר את האפליקציה במכשיר כדי שתיפתח גם בלי רשת. קוד פתוח, MIT */
const C='otz-v16';
const F=['./','./index.html','./import.html','./manifest.webmanifest','./icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim();});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(u.origin!==location.origin||e.request.method!=='GET')return;
 /* נפתח מיד מהעותק השמור; עדכון נטען ברקע ומופיע בפתיחה הבאה */
 const net=fetch(e.request,{cache:'no-cache'}).then(async n=>{if(n.ok){const c=await caches.open(C);await c.put(e.request,n.clone());}return n;});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||net.catch(()=>caches.match('./index.html'))));});

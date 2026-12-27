/* אוצריא שלי - שומר את האפליקציה במכשיר כדי שתיפתח גם בלי רשת. קוד פתוח, MIT */
const C='otz-v4';
const F=['./','./index.html'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim();});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(u.origin!==location.origin||e.request.method!=='GET')return;
 /* קודם מהרשת (כדי לקבל עדכונים), ואם אין רשת - מהעותק השמור */
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(n=>{const cp=n.clone();caches.open(C).then(c=>c.put(e.request,cp));return n;})
  .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))));});

const V='madrasa-v29';
const CORE=['./','./index.html','./logo.png','./manifest.json'];
const CACHE_HOSTS=['www.gstatic.com','fonts.googleapis.com','fonts.gstatic.com'];
let SCHED={role:'',list:[],day:''};
const fired=new Set();
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('message',e=>{
  const d=e.data||{};
  if(d.type==='sched'){SCHED=d;armNext();}
});
// Periodic checks: fire anything due within the last 10 minutes that has not fired
async function fireDue(){
  const now=Date.now();
  for(const n of (SCHED.list||[])){
    const k=SCHED.day+'|'+SCHED.role+'|'+n.id;
    if(now>=n.when&&now-n.when<10*60*1000&&!fired.has(k)){
      fired.add(k);
      try{await self.registration.showNotification(n.title,{body:n.body,icon:'logo.png',badge:'logo.png',tag:n.id,lang:'bn',vibrate:[120,60,120]})}catch(e){}
    }
  }
}
let timer=null;
function armNext(){
  clearTimeout(timer);
  const now=Date.now();
  const next=(SCHED.list||[]).map(n=>n.when).filter(t=>t>now).sort((a,b)=>a-b)[0];
  fireDue();
  if(next){timer=setTimeout(()=>{fireDue().then(armNext)},Math.min(Math.max(next-now,1000),2147000000));}
}
self.addEventListener('periodicsync',e=>{if(e.tag==='madrasa-notes')e.waitUntil(fireDue())});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{
    for(const c of cs){if('focus' in c)return c.focus()}
    if(self.clients.openWindow)return self.clients.openWindow('./index.html');
  }));
});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  const mine=u.origin===self.location.origin;
  if(!mine&&!CACHE_HOSTS.includes(u.hostname))return;
  e.respondWith(caches.open(V).then(async c=>{
    const hit=await c.match(e.request);
    const net=fetch(e.request).then(r=>{if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r}).catch(()=>null);
    if(hit){net.catch(()=>{});return hit;}
    return (await net)||new Response('',{status:504});
  }));
});

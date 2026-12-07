/* Ghestyar 5.1.1: notification click handler. No background scheduling, no caching financial data. */
self.addEventListener('notificationclick',event=>{
  event.notification.close();
  event.waitUntil((async()=>{
    const url=new URL('./#reminders',self.registration.scope).href;
    const all=await clients.matchAll({type:'window',includeUncontrolled:true});
    for(const client of all){
      if(client.url.startsWith(self.registration.scope)){
        await client.focus();client.postMessage({type:'ghestyar-reminder-open'});return;
      }
    }
    if(clients.openWindow)await clients.openWindow(url);
  })());
});

/* Ghestyar 5.1.1: genuine background Push — generic text only, no financial identifiers. */
self.addEventListener('push',event=>{
  let payload={};try{payload=event.data?.json()||{};}catch{}
  if(payload.type!=='ghestyar-reminder')return;
  const count=Math.min(99,Math.max(0,Number(payload.count)||0));
  const overdue=Math.min(count,Math.max(0,Number(payload.overdue)||0));
  if(!count)return;
  event.waitUntil(self.registration.showNotification('قسط‌یار | یادآوری اقساط',{
    body:`${count} قسط نیازمند پیگیری${overdue?' · '+overdue+' معوق':''}. برای جزئیات وارد حساب خود شو.`,
    tag:'ghestyar-server-due',renotify:false,dir:'rtl',lang:'fa',
    data:{url:new URL('./#reminders',self.registration.scope).href}
  }));
});

/* Ghestyar 5.1.1: offline app shell — caches ONLY static files of this origin.
   Financial data never passes through here: it lives in localStorage and the
   Supabase API is cross-origin, so it is never intercepted or cached. */
const SHELL_CACHE='ghestyar-shell-v5.1.1';
const SHELL_FILES=['./','./index.html','./assets/app.css','./assets/app.js','./assets/install.js','./assets/vendor/supabase.min.js','./ghestyar-config.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./logo.svg'];
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(SHELL_CACHE);
    await Promise.allSettled(SHELL_FILES.map(path=>cache.add(new URL(path,self.registration.scope).href)));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(k=>k.startsWith('ghestyar-shell-')&&k!==SHELL_CACHE).map(k=>caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  const url=new URL(request.url);
  if(url.origin!==self.location.origin)return;
  /* Network-first for everything same-origin: online always gets the latest
     deploy, offline falls back to the cached shell. */
  event.respondWith((async()=>{
    const cache=await caches.open(SHELL_CACHE);
    try{
      const fresh=await fetch(request);
      if(fresh&&fresh.ok)cache.put(request,fresh.clone());
      return fresh;
    }catch(_e){
      const cached=await cache.match(request,{ignoreSearch:true});
      if(cached)return cached;
      if(request.mode==='navigate')return (await cache.match(new URL('./index.html',self.registration.scope).href))||Response.error();
      return Response.error();
    }
  })());
});

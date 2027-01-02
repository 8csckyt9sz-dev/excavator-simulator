// Stable vendor files and art are shared by releases. Version changed files in their URLs.
const SHELL='machikei-github-v8.77', SHARED='machikei-art-v1', LEGACY='machikei-github-v5.22';
const scope=new URL(self.registration.scope),root=new URL('index.html',scope);
const core=['auto-basement875.js?v=877','city-save871.js?v=876','power871.js?v=874','irregular-lot868.js?v=868','building-directory865.js?v=865','district-cache864.js?v=864','resident-response860.js?v=860','traffic-yield857.js?v=857','street-fixtures857.js?v=857','city-life856.js?v=873','height-envelope856.js?v=856','theme-park.js?v=784','game.js?v=877','street-fleet877.js?v=877','parking-visual877.js?v=877','traffic-space855.js?v=873','roadside-land853.js?v=859','civic-development852.js?v=859','civic-plans850.js?v=851','municipal-finance851.js?v=851','traffic-signals842.js?v=858','architecture840.js?v=877','startup-view831.js?v=831','spline-roads.js?v=830','highway-network.js?v=830','highway-visual.js?v=830','land-subdivision810.js?v=864','land-market830.js?v=860','contractor-auto.js?v=859','city-companies.js?v=790','parcel-development.js?v=860','block-development.js?v=859','resident-voices.js?v=785','road-grid.js?v=830','storefront-walk.js?v=783','parcel-resize.js?v=782','road-turn.js?v=781','building-basement.js?v=870','work-fleet.js?v=861','garage-fit.js?v=775','park-play.js?v=776','park-plan.js?v=776','legacy-road-actions.js?v=773','public-coverage.js?v=779','city-time.js?v=861','style.css?v=871','resident-needs.js?v=873','layout.js?v=877','lot-fit.js?v=762','lot-activity.js?v=877','town-trips.js?v=868','parking-fit.js?v=868','parking-fit-worker868.js?v=868','underground-parking.js?v=869','walkways.js?v=780','road-metre.js?v=830','garage-routes.js?v=754','site-growth.js?v=857','housing-types.js?v=759','parking-use.js?v=875','vendor/three.module.js','vendor/three.core.js'];
const url=(p)=>new URL(p,scope).href;
const shared=(u)=>u.pathname.startsWith(scope.pathname+'assets/')||u.pathname.startsWith(scope.pathname+'vendor/');
const openShell=()=>caches.open(SHELL),openShared=()=>caches.open(SHARED);
const safePut=(cache,key,res)=>cache.put(key,res).catch(()=>{});
self.addEventListener('install',event=>{
 event.waitUntil(self.skipWaiting());
});
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await self.clients.claim();
 // Keep the last deployed cache available while unchanged art is promoted lazily.
 const keys=await caches.keys();
 await Promise.all(keys.filter(k=>k.startsWith('machikei-github-')&&k!==SHELL&&k!==LEGACY).map(k=>caches.delete(k)));
 // Warm the lightweight playable shell after navigation, never before displaying the game.
 await Promise.allSettled([url('index.html'),...core.map(url)].map(async href=>{
  const request=new Request(href),where=shared(new URL(href))?await openShared():await openShell();
  if(await where.match(request))return;
  const previous=shared(new URL(href))?await caches.match(request,{cacheName:LEGACY}):null;
  if(previous)return safePut(where,request,previous);
  const response=await fetch(request);if(response.ok)return safePut(where,request,response);
 }));
})()));
self.addEventListener('fetch',event=>{
 const u=new URL(event.request.url);if(event.request.method!=='GET'||u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname)||u.pathname.endsWith('/sw.js'))return;
 if(event.request.mode==='navigate'){
  const current=openShell().then(c=>c.match(root));
  const fetchNew=fetch(new Request(event.request,{cache:'no-cache'})).then(async response=>{
   if(!response.ok)throw Error('HTML is unavailable');
   const c=await openShell();event.waitUntil(safePut(c,root,response.clone()));return response;
  }).catch(()=>null);
  // An explicit update goes to the network immediately. For startup, a slow line
  // can reuse the last good page while the same network request refreshes it.
  event.waitUntil(fetchNew.then(()=>{}));
  event.respondWith((async()=>{
   const hit=await current;
   const fresh=hit&&!u.searchParams.has('_update')?await Promise.race([fetchNew,new Promise(ok=>setTimeout(()=>ok(null),1100))]):await fetchNew;
   return fresh||hit||await caches.match(root,{cacheName:LEGACY})||Response.error();
  })());
  return;
 }
 event.respondWith((async()=>{
  const staticFile=shared(u), cache=staticFile?await openShared():await openShell();
  const hit=await cache.match(event.request);if(hit)return hit;
  const previous=staticFile||u.searchParams.has('v')?await caches.match(event.request,{cacheName:LEGACY}):null;
  if(previous){event.waitUntil(safePut(cache,event.request,previous.clone()));return previous;}
  try{const response=await fetch(event.request);if(response.ok)event.waitUntil(safePut(cache,event.request,response.clone()));return response;}catch{return Response.error();}
 })());
});

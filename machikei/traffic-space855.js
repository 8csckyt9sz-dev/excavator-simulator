// Shared road-space reservation for ambient cars, residents and work vehicles.
// Coordinates are metres; grade-separated traffic never blocks a different deck.
const CELL=12,HEIGHT=1.8,EPS=.0001;
const angleDelta=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a));
function body(p,d){
 const h=p.heading||0,l=(d.length||4.1)/2+.30,w=(d.width||1.85)/2+.12;
 const f={x:Math.sin(h),z:Math.cos(h)},r={x:Math.cos(h),z:-Math.sin(h)};
 return {x:p.x,y:p.y||0,z:p.z,heading:h,l,w,f,r,rx:Math.abs(f.x)*l+Math.abs(r.x)*w,rz:Math.abs(f.z)*l+Math.abs(r.z)*w};
}
function overlap(a,b){
 if(Math.abs(a.y-b.y)>HEIGHT)return false;
 const x=b.x-a.x,z=b.z-a.z;
 for(const v of [a.f,a.r,b.f,b.r]){
  const ar=Math.abs(v.x*a.f.x+v.z*a.f.z)*a.l+Math.abs(v.x*a.r.x+v.z*a.r.z)*a.w;
  const br=Math.abs(v.x*b.f.x+v.z*b.f.z)*b.l+Math.abs(v.x*b.r.x+v.z*b.r.z)*b.w;
  if(Math.abs(x*v.x+z*v.z)>=ar+br-EPS)return false;
 }
 return true;
}
const dist=(a,b)=>Math.hypot(a.x-b.x,(a.y||0)-(b.y||0),a.z-b.z);
const zoneHit=(b,z)=>Math.abs(b.y-(z.y||0))<=HEIGHT&&Math.abs(b.x-z.x)<b.rx+z.w/2-EPS&&Math.abs(b.z-z.z)<b.rz+z.d/2-EPS;
function swept(a,p,dimensions,spawn=false){
 const d=a?dist(a,p):0,t=a?angleDelta(a.heading||0,p.heading||0):0;
 const n=spawn||!a?1:Math.max(1,Math.ceil(d/.65),Math.ceil(Math.abs(t)/.18));
 return Array.from({length:n},(_,i)=>{const k=(i+1)/n,q=spawn||!a?p:{x:a.x+(p.x-a.x)*k,y:(a.y||0)+((p.y||0)-(a.y||0))*k,z:a.z+(p.z-a.z)*k,heading:(a.heading||0)+t*k};return body(q,dimensions);});
}
export function trafficSpace855(){
 const bins=new Map(),owners=new Map(),waits=new Map(),zoneBins=new Map(),leases=new Map(),requests=new Map(),blocked=new Map(),reversing=new Map(),cooldown=new Map();
 let zoneSignature='',serial=0,now=0,lastCycle=-1;
 function cells(b){const o=[];for(let x=Math.floor((b.x-b.rx)/CELL);x<=Math.floor((b.x+b.rx)/CELL);x++)for(let z=Math.floor((b.z-b.rz)/CELL);z<=Math.floor((b.z+b.rz)/CELL);z++)o.push(x+','+z);return o;}
 function setZones(zones){
  const sig=zones.map(a=>[a.x,a.z,a.w,a.d,a.y||0].join(':')).sort().join('|');if(sig===zoneSignature)return;
  zoneSignature=sig;zoneBins.clear();
  for(const z of zones)for(const k of cells({...z,rx:z.w/2,rz:z.d/2})){if(!zoneBins.has(k))zoneBins.set(k,[]);zoneBins.get(k).push(z);}
 }
 function hitZones(b){const out=new Set();for(const k of cells(b))for(const z of zoneBins.get(k)||[])if(zoneHit(b,z))out.add(z);return out;}
 function unindex(id){const old=owners.get(id);if(!old)return;for(const k of old.keys){const a=bins.get(k);a?.delete(id);if(a?.size===0)bins.delete(k);}owners.delete(id);}
 function drop(id){unindex(id);waits.delete(id);leases.delete(id);requests.delete(id);blocked.delete(id);reversing.delete(id);cooldown.delete(id);}
 function blocker(id,b){const seen=new Set();for(const k of cells(b))for(const [i,o] of bins.get(k)||[]){if(i===id||seen.has(i))continue;seen.add(i);if(overlap(b,o))return i;}return null;}
 const collision=(id,b)=>blocker(id,b)!=null;
 function corridor(points,dimensions){let last=null,along=0;const bodies=[];for(const p of points){if(!p||!Number.isFinite(p.x)||!Number.isFinite(p.z))continue;const travel=last?dist(last,p):0,parts=swept(last,p,dimensions,!last);parts.forEach((b,i)=>{b.along861=along+travel*(i+1)/parts.length;bodies.push(b);});along+=travel;last=p;}const index=new Map();for(const b of bodies)for(const k of cells(b)){if(!index.has(k))index.set(k,[]);index.get(k).push(b);}return {bodies,last,index};}
 function touches(b,c){const seen=new Set();for(const k of cells(b))for(const v of c.index.get(k)||[]){if(seen.has(v)||v.along861<(c.trimBefore861||0))continue;seen.add(v);if(overlap(b,v))return true;}return false;}
 function put(id,p,dimensions,b,cursor=null,record=true){
  const old=owners.get(id),history=cursor&&old?.cursor?.mode===cursor.mode&&old.cursor.stage===cursor.stage?old.history:[];
  if(record&&old?.cursor&&cursor&&old.cursor.mode===cursor.mode&&old.cursor.stage===cursor.stage&&dist(old.p,p)>.001){
   if(!history.length||dist(history.at(-1).p,old.p)>=.28)history.push({p:old.p,cursor:old.cursor});
   if(history.length>48)history.shift();
  }
  unindex(id);const keys=cells(b);owners.set(id,{p:{...p},dimensions,b,keys,cursor,history});
  for(const k of keys){if(!bins.has(k))bins.set(k,new Map());bins.get(k).set(id,b);}
 }
 function blockedByLease(id,b){for(const [other,l] of leases)if(other!==id&&touches(b,l))return true;return false;}
 function requestClear861(id,r){return !r.bodies.some(b=>collision(id,b)||blockedByLease(id,b));}
 function reserve(id,a,p,dimensions,preview,zone,dt){
  if(leases.has(id))return true;
  if((cooldown.get(id)||0)>now)return false;
  let points=preview?.points||[];if(points.length<2)return true;
  if(zone&&!preview.maneuver){
   // Reserve only this intersection and a vehicle-length clear exit. If two
   // adjacent junctions overlap, include the connected swept portion.
   let active=new Set(zone),last=p,distanceOutside=0,used=[p];
   for(const q of points.slice(1)){
    const next=hitZones(body(q,dimensions));for(const z of next)active.add(z);
    const inside=[...active].some(z=>zoneHit(body(q,dimensions),z));
    distanceOutside=inside?0:distanceOutside+dist(last,q);used.push(q);last=q;
    if(distanceOutside>=3.5)break;
   }
   points=used;
  }
  const c=corridor(points,dimensions);if(c.bodies.length<2)return true;
  const own=owners.get(id),oldReq=requests.get(id),r={...c,order:oldReq?.order??++serial,age:(oldReq?.age||0)+dt,lastSeen:now};
  requests.set(id,r);
  // Check both occupancy and all existing maneuver reservations before
  // entering. A currently occupied exit is not a permitted entrance.
  if(!requestClear861(id,c))return false;
  for(const [other,q] of requests)if(other!==id&&q.order<r.order&&q.age>.35&&c.bodies.some(b=>touches(b,q))&&requestClear861(other,q)){
   // Occupants already in the older path must be able to leave it.
   if(!own||!touches(own.b,q))return false;
  }
  let length=0,last=a||points[0];for(const q of points){length+=dist(last,q);last=q;}
  leases.set(id,{...c,length:Math.max(.5,length),traveled:0,lastSeen:now,lastProgress861:now,originDistance861:a?dist(a,points[0]):0,trimBefore861:0});requests.delete(id);return true;
 }
 function move(id,p,dimensions={},dt=0,spawn=false,preview=null,cursor=null){
  if(!Number.isFinite(p.x)||!Number.isFinite(p.z))return false;
  const old=owners.get(id),a=old?.p,b=body(p,dimensions),distance=a?dist(a,p):0;
  // Do not generate ambient cars already inside an intersection or a reserved
  // turning/driveway corridor. New legitimate trips may start in parking.
  if(spawn&&(hitZones(b).size||blockedByLease(id,b)))return false;
  const sweep=swept(a,p,dimensions,spawn);
  const deny=()=>{if(a)waits.set(id,(waits.get(id)||0)+dt);return false;};
  blocked.delete(id);
  // Existing traffic already in a waiting maneuver corridor can clear; new
  // arrivals yield to the oldest waiting driver instead of starving them.
  for(const q of sweep){
   const other=blocker(id,q);if(other!=null){blocked.set(id,{other,at:now});return deny();}
   if(!leases.has(id))for(const [other,r] of requests)if(other!==id&&r.age>.75&&(!requests.has(id)||r.order<requests.get(id).order)&&touches(q,r)&&(!old||!touches(old.b,r))&&requestClear861(other,r))return deny();
  }
  const zones=new Set();if(!spawn&&preview)for(const q of sweep)for(const z of hitZones(q))zones.add(z);
  const heldBefore=leases.has(id);
  if(!spawn&&preview&&(preview.maneuver||zones.size)&&!reserve(id,a,p,dimensions,preview,zones.size?zones:null,dt))return deny();
  if(sweep.some(q=>blockedByLease(id,q))){if(!heldBefore)leases.delete(id);return deny();}
  put(id,p,dimensions,b,cursor);
  const held=leases.get(id);if(held){held.lastSeen=now;held.traveled+=distance;if(distance>.015)held.lastProgress861=now;held.trimBefore861=Math.max(0,held.traveled-held.originDistance861-5);
   if(held.traveled>=held.length-.12||dist(p,held.last)<.48&&held.traveled>=held.length*.75)leases.delete(id);
  }
  // A 5cm creep is still slow queueing. Clear the wait only after meaningful
  // progress, not when the trailing car inches forward for a single frame.
  if(!a||distance>Math.max(.02,dt*1.0))waits.set(id,Math.max(0,(waits.get(id)||0)-dt*2));
  return true;
 }
 // If a reservation's driver stops for a whole maneuver, release the
 // *reservation*, never remove or teleport the vehicle. It yields before
 // requesting again. Actual physical collision checks remain active.
 function retain(active,dt=0){
  now+=Math.max(0,dt);for(const id of owners.keys())if(!active.has(id))drop(id);
  for(const [id,r] of requests)if(!active.has(id)||now-r.lastSeen>3)requests.delete(id);
  for(const [id,l] of leases)if(!active.has(id)||now-l.lastProgress861>7){leases.delete(id);if(active.has(id)){requests.delete(id);cooldown.set(id,now+1.2);}}
  for(const [id,r] of blocked)if(!active.has(id)||now-r.at>1.8)blocked.delete(id);
  for(const [id,t] of cooldown)if(!active.has(id)||now>=t)cooldown.delete(id);
  if(now-lastCycle>.65){lastCycle=now;resolveCycle861();}
 }
 // Physically backed-up vehicles are not allowed to disappear mid-trip.
 // Detect real wait-for cycles, choose a car with room BEHIND it, and reverse
 // through its own captured trajectory/cursor at low speed. Never cross a
 // vehicle body. Signals or speculative reservation waits don't trigger it.
 function resolveCycle861(){
  const seen=new Set();
  for(const id of blocked.keys()){
   if(seen.has(id)||(waits.get(id)||0)<3)continue;
   const path=[],at=new Map();let x=id;
   while(x!=null&&blocked.has(x)&&(waits.get(x)||0)>=3&&!reversing.has(x)){
    if(at.has(x)){
     const loop=path.slice(at.get(x));let choice=null;
     for(const v of loop){const o=owners.get(v);if(!o?.cursor||!o.history.length)continue;
      let prev=o.p,space=0,steps=[];
      for(const h of [...o.history].reverse()){
       const length=dist(prev,h.p);if(length<.015)continue;if(space+length>6.5||swept(prev,h.p,o.dimensions).some(b=>collision(v,b)))break;
       steps.push(h);space+=length;prev=h.p;
      }
      if(space>=.8&&(!choice||space>choice.space))choice={id:v,steps,space};
     }
     if(choice){const v=choice.id;leases.delete(v);requests.delete(v);blocked.delete(v);reversing.set(v,{steps:choice.steps,budget:0,until:0});return;}
     break;
    }
    if(seen.has(x))break;at.set(x,path.length);path.push(x);x=blocked.get(x)?.other;
   }
   for(const v of path)seen.add(v);
  }
 }
 function stepBack(id,dt){
  const b=reversing.get(id),o=owners.get(id);if(!b||!o)return null;
  if(!b.steps.length){
   if(!b.until)b.until=now+1.45;
   if(now>=b.until){reversing.delete(id);waits.set(id,0);return null;}
   return {p:o.p,cursor:o.cursor,reversing:false};
  }
  b.budget+=Math.max(0,dt)*1.8;
  let current=o;
  while(b.steps.length){const q=b.steps[0],d=dist(current.p,q.p);
   if(d>b.budget)break;
   if(swept(current.p,q.p,current.dimensions).some(v=>collision(id,v))){b.steps=[];break;}
   b.steps.shift();b.budget-=d;
   // Discard traversed history, not the logical trip. Cursor returns to the
   // earlier segment/position as the mesh actually moves backwards.
   while(current.history.length&&dist(current.history.at(-1).p,q.p)>.001)current.history.pop();
   current.history.pop();put(id,q.p,current.dimensions,body(q.p,current.dimensions),q.cursor,false);current=owners.get(id);
  }
  return {p:current.p,cursor:current.cursor,reversing:true};
 }
 function pose(id){return owners.get(id)?.p||null;}
 function markWait(id,dt){blocked.delete(id);if(owners.has(id))waits.set(id,(waits.get(id)||0)+dt);}
 function needsPreview(id,p,d){return !leases.has(id)&&swept(owners.get(id)?.p,p,d).some(q=>hitZones(q).size>0);}
 function nearby(x,z,radius=16,y=0,grace=8){
  let vehicles=0,queued=0,congested=0,excessDelay=0;
  for(const [id,o] of owners){
   if(Math.abs((o.p.y||0)-y)>HEIGHT||Math.hypot(o.p.x-x,o.p.z-z)>radius)continue;
   vehicles++;const wait=waits.get(id)||0;
   if(wait>.8)queued++;
   const excess=Math.max(0,wait-grace);
   if(excess>0){congested++;excessDelay+=Math.min(1,excess/25);}
  }
  return {vehicles,queued,congested,delayScore:vehicles?excessDelay/vehicles:0};
 }
 return {move,drop,retain,pose,markWait,nearby,setZones,needsPreview,stepBack,holds:id=>leases.has(id)};
}

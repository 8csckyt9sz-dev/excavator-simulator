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
 const bins=new Map(),owners=new Map(),waits=new Map(),zoneBins=new Map(),leases=new Map(),requests=new Map();
 let zoneSignature='',serial=0,now=0;
 function cells(b){const o=[];for(let x=Math.floor((b.x-b.rx)/CELL);x<=Math.floor((b.x+b.rx)/CELL);x++)for(let z=Math.floor((b.z-b.rz)/CELL);z<=Math.floor((b.z+b.rz)/CELL);z++)o.push(x+','+z);return o;}
 function setZones(zones){
  const sig=zones.map(a=>[a.x,a.z,a.w,a.d,a.y||0].join(':')).sort().join('|');if(sig===zoneSignature)return;
  zoneSignature=sig;zoneBins.clear();
  for(const z of zones)for(const k of cells({...z,rx:z.w/2,rz:z.d/2})){if(!zoneBins.has(k))zoneBins.set(k,[]);zoneBins.get(k).push(z);}
 }
 function hitZones(b){const out=new Set();for(const k of cells(b))for(const z of zoneBins.get(k)||[])if(zoneHit(b,z))out.add(z);return out;}
 function unindex(id){const old=owners.get(id);if(!old)return;for(const k of old.keys){const a=bins.get(k);a?.delete(id);if(a?.size===0)bins.delete(k);}owners.delete(id);}
 function drop(id){unindex(id);waits.delete(id);leases.delete(id);requests.delete(id);}
 function collision(id,b){const seen=new Set();for(const k of cells(b))for(const [i,o] of bins.get(k)||[]){if(i===id||seen.has(i))continue;seen.add(i);if(overlap(b,o))return true;}return false;}
 function corridor(points,dimensions){let last=null;const bodies=[];for(const p of points){if(!p||!Number.isFinite(p.x)||!Number.isFinite(p.z))continue;bodies.push(...swept(last,p,dimensions,!last));last=p;}const index=new Map();for(const b of bodies)for(const k of cells(b)){if(!index.has(k))index.set(k,[]);index.get(k).push(b);}return {bodies,last,index};}
 function touches(b,c){const seen=new Set();for(const k of cells(b))for(const v of c.index.get(k)||[]){if(seen.has(v))continue;seen.add(v);if(overlap(b,v))return true;}return false;}
 function put(id,p,dimensions,b){unindex(id);const keys=cells(b);owners.set(id,{p:{...p},dimensions,b,keys});for(const k of keys){if(!bins.has(k))bins.set(k,new Map());bins.get(k).set(id,b);}}
 function blockedByLease(id,b){for(const [other,l] of leases)if(other!==id&&touches(b,l))return true;return false;}
 function reserve(id,a,p,dimensions,preview,zone,dt){
  if(leases.has(id))return true;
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
  if(c.bodies.some(b=>collision(id,b)||blockedByLease(id,b)))return false;
  for(const [other,q] of requests)if(other!==id&&q.order<r.order&&q.age>.35&&c.bodies.some(b=>touches(b,q))){
   // Occupants already in the older path must be able to leave it.
   if(!own||!touches(own.b,q))return false;
  }
  let length=0,last=a||points[0];for(const q of points){length+=dist(last,q);last=q;}
  leases.set(id,{...c,length:Math.max(.5,length),traveled:0,lastSeen:now});requests.delete(id);return true;
 }
 function move(id,p,dimensions={},dt=0,spawn=false,preview=null){
  if(!Number.isFinite(p.x)||!Number.isFinite(p.z))return false;
  const old=owners.get(id),a=old?.p,b=body(p,dimensions),distance=a?dist(a,p):0;
  // Do not generate ambient cars already inside an intersection or a reserved
  // turning/driveway corridor. New legitimate trips may start in parking.
  if(spawn&&(hitZones(b).size||blockedByLease(id,b)))return false;
  const sweep=swept(a,p,dimensions,spawn);
  const deny=()=>{if(a)waits.set(id,(waits.get(id)||0)+dt);return false;};
  // Existing traffic already in a waiting maneuver corridor can clear; new
  // arrivals yield to the oldest waiting driver instead of starving them.
  for(const q of sweep){
   if(collision(id,q))return deny();
   if(!leases.has(id))for(const [other,r] of requests)if(other!==id&&r.age>.75&&(!requests.has(id)||r.order<requests.get(id).order)&&touches(q,r)&&(!old||!touches(old.b,r)))return deny();
  }
  const zones=new Set();if(!spawn&&preview)for(const q of sweep)for(const z of hitZones(q))zones.add(z);
  const heldBefore=leases.has(id);
  if(!spawn&&preview&&(preview.maneuver||zones.size)&&!reserve(id,a,p,dimensions,preview,zones.size?zones:null,dt))return deny();
  if(sweep.some(q=>blockedByLease(id,q))){if(!heldBefore)leases.delete(id);return deny();}
  put(id,p,dimensions,b);
  const held=leases.get(id);if(held){held.lastSeen=now;held.traveled+=distance;
   if(held.traveled>=held.length-.12||dist(p,held.last)<.48&&held.traveled>=held.length*.75)leases.delete(id);
  }
  // A 5cm creep is still slow queueing. Clear the wait only after meaningful
  // progress, not when the trailing car inches forward for a single frame.
  if(!a||distance>Math.max(.02,dt*1.0))waits.set(id,Math.max(0,(waits.get(id)||0)-dt*2));
  return true;
 }
 function retain(active,dt=0){now+=Math.max(0,dt);for(const id of owners.keys())if(!active.has(id))drop(id);for(const [id,r] of requests)if(!active.has(id)||now-r.lastSeen>3)requests.delete(id);for(const [id,l] of leases)if(!active.has(id))leases.delete(id);}
 function pose(id){return owners.get(id)?.p||null;}
 function markWait(id,dt){if(owners.has(id))waits.set(id,(waits.get(id)||0)+dt);}
 function needsPreview(id,p,d){return !leases.has(id)&&swept(owners.get(id)?.p,p,d).some(q=>hitZones(q).size>0);}
 function nearby(x,z,radius=16,y=0){
  let vehicles=0,queued=0;for(const [id,o] of owners){if(Math.abs((o.p.y||0)-y)>HEIGHT||Math.hypot(o.p.x-x,o.p.z-z)>radius)continue;vehicles++;if((waits.get(id)||0)>.8)queued++;}
  return {vehicles,queued};
 }
 return {move,drop,retain,pose,markWait,nearby,setZones,needsPreview,holds:id=>leases.has(id)};
}

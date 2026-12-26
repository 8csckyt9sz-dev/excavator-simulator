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
export function trafficSpace855(){
 const bins=new Map(),owners=new Map(),waits=new Map();
 function cells(b){const o=[];for(let x=Math.floor((b.x-b.rx)/CELL);x<=Math.floor((b.x+b.rx)/CELL);x++)for(let z=Math.floor((b.z-b.rz)/CELL);z<=Math.floor((b.z+b.rz)/CELL);z++)o.push(x+','+z);return o;}
 function unindex(id){const old=owners.get(id);if(!old)return;for(const k of old.keys){const a=bins.get(k);a?.delete(id);if(a?.size===0)bins.delete(k);}owners.delete(id);}
 function drop(id){unindex(id);waits.delete(id);}
 function collision(id,b){const seen=new Set();for(const k of cells(b))for(const [i,o] of bins.get(k)||[]){if(i===id||seen.has(i))continue;seen.add(i);if(overlap(b,o))return true;}return false;}
 function put(id,p,dimensions,b){unindex(id);const keys=cells(b);owners.set(id,{p:{...p},dimensions,b,keys});for(const k of keys){if(!bins.has(k))bins.set(k,new Map());bins.get(k).set(id,b);}}
 function move(id,p,dimensions={},dt=0,spawn=false){
  if(!Number.isFinite(p.x)||!Number.isFinite(p.z))return false;
  const old=owners.get(id),a=old?.p;
  // Check the whole short motion, not just its endpoint, even at fast-forward.
  const distance=a?Math.hypot(p.x-a.x,(p.y||0)-(a.y||0),p.z-a.z):0,turn=a?angleDelta(a.heading||0,p.heading||0):0;
  const count=spawn||!a?1:Math.max(1,Math.ceil(distance/.65),Math.ceil(Math.abs(turn)/.18));
  for(let i=1;i<=count;i++){
   const t=i/count,q=spawn||!a?p:{x:a.x+(p.x-a.x)*t,y:(a.y||0)+((p.y||0)-(a.y||0))*t,z:a.z+(p.z-a.z)*t,heading:(a.heading||0)+turn*t};
   if(collision(id,body(q,dimensions))){if(a)waits.set(id,(waits.get(id)||0)+dt);return false;}
  }
  put(id,p,dimensions,body(p,dimensions));
  if(!a||distance>.02)waits.set(id,0);
  return true;
 }
 function retain(active){for(const id of owners.keys())if(!active.has(id))drop(id);}
 function pose(id){return owners.get(id)?.p||null;}
 function markWait(id,dt){if(owners.has(id))waits.set(id,(waits.get(id)||0)+dt);}
 function nearby(x,z,radius=16,y=0){
  let vehicles=0,queued=0;for(const [id,o] of owners){if(Math.abs((o.p.y||0)-y)>HEIGHT||Math.hypot(o.p.x-x,o.p.z-z)>radius)continue;vehicles++;if((waits.get(id)||0)>.8)queued++;}
  return {vehicles,queued};
 }
 return {move,drop,retain,pose,markWait,nearby};
}

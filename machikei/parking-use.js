const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const idOrder=(a,b)=>a.o.id-b.o.id;
export const BAY_MAX_WALK=175;
export const SHARED_BASEMENT_MIN866=5;
const apartments866=new Set(['apartment','danchi','mansion','highMansion','superMansion']);
export const sharedBasement866=a=>apartments866.has(a.o.type)?(a.basementBays||[]).filter(b=>b.underground):[];
// Count assigned vehicles even while they are away: those spaces are not vacant.
export function basementSharing866(a,residents,blocked=new Set()){
 const bays=sharedBasement866(a);
 let own=0,nearby=0,other=0;
 for(const b of bays){
  const car=residents.get(b.id);
  if(car){if(car.home===a.o.id)own++;else nearby++;}
  else if(blocked.has(b.id))other++;
 }
 const free=Math.max(0,bays.length-own-nearby-other);
 const surplus=free+nearby;
 return {total:bays.length,own,nearby,other,free,surplus,open:surplus>=SHARED_BASEMENT_MIN866};
}

export function publicParking(a) {
 return a.o.type==='parkingLot'||a.o.type==='parkingGarage'||a.o.type==='parkingUnderground';
}

// All occupants have a real residential address and a legal connected bay.
// Keep some shared capacity for arrivals instead of claiming every public
// slot with long-term residents. This is a game balance rule, not a quota.
export function assignResidentParking(access,occupancy,walkDistance,locked=new Map(),blocked=new Set(),allHomes=[]) {
 const byAddress=new Map(access.filter(a=>occupancy(a.o.id)>0).map(a=>[a.o.id,a]));
 for(const o of allHomes)if(occupancy(o.id)>0&&!byAddress.has(o.id))byAddress.set(o.id,{o,component:null,walk:null,bays:[]});
 const homes=[...byAddress.values()].sort(idOrder);
 const publics=access.filter(a=>publicParking(a)&&a.bays.length);
 const residents=new Map(locked),byHome=new Map(),unserved=new Map(),usedPublic=new Map();
 for(const [id] of locked){const lotId=Number(id.split(':')[0]);usedPublic.set(lotId,(usedPublic.get(lotId)||0)+1);}
 let remainder=0;
 const needs=new Map();
 // First allocate every home its own legal spaces, before any neighbour can
 // claim a basement space. Prefer existing surface parking as before.
 for(const a of homes){
  remainder+=occupancy(a.o.id)*32;
  let demand=Math.floor(remainder/100);remainder%=100;
  const output=[...locked.values()].filter(v=>v.home===a.o.id);byHome.set(a.o.id,output);demand=Math.max(0,demand-output.length);
  const claim=b=>{
   if(!demand||residents.has(b.id)||blocked.has(b.id))return false;
   const car={home:a.o.id,bay:b};output.push(car);residents.set(b.id,car);demand--;return true;
  };
  if(a.walk)for(const b of a.bays)claim(b);
  needs.set(a.o.id,{claim,remaining:()=>demand});
 }
 // Eligibility is measured after host residents have received their spaces.
 // Existing external assignments while a car is away count toward the same
 // surplus, so a trip crossing midnight cannot invalidate its reserved bay.
 const shared=access.map(p=>({p,bays:sharedBasement866(p),status:basementSharing866(p,residents,blocked)}))
  .filter(v=>v.status.open&&v.status.free>0&&!(needs.get(v.p.o.id)?.remaining()>0));
 const sharedRoom=new Map(shared.map(v=>[v.p.o.id,v.status.free]));
 const pools=[...publics.map(p=>({p,bays:p.bays,shared:false})),...shared.map(v=>({...v,shared:true}))];
 for(const a of homes){
  const {claim,remaining}=needs.get(a.o.id);
  if(a.walk&&remaining()){
   const choices=[];
   for(const candidate of pools){
    const {p,bays}=candidate;
    if(p.o.id===a.o.id||dist(a.o,p.o)>240||p.component!==a.component)continue;
    const room=candidate.shared?(sharedRoom.get(p.o.id)||0):Math.max(1,Math.ceil(bays.length*.68))-(usedPublic.get(p.o.id)||0);
    if(room<=0)continue;
    const accessible=bays.filter(b=>!residents.has(b.id)&&!blocked.has(b.id));
    const lengths=new Map();
    const near=accessible.map(b=>{
     const gate={road:b.road,curb:b.curb,local:b.walkGate?.local||b.local};
     const anchor=JSON.stringify([[b.road.x,b.road.z],gate.curb,gate.local]);
     if(!lengths.has(anchor))lengths.set(anchor,walkDistance(a.walk,gate));
     return {b,d:lengths.get(anchor)};
    }).filter(q=>q.d<=BAY_MAX_WALK).sort((a,b)=>a.d-b.d);
    if(near.length)choices.push({p,room,near,score:near[0].d,shared:candidate.shared});
   }
   choices.sort((x,y)=>x.score-y.score||idOrder(x.p,y.p));
   for(const v of choices){
    let n=0;
    for(const q of v.near){if(!remaining()||n>=v.room)break;if(claim(q.b))n++;}
    if(n){
     if(v.shared)sharedRoom.set(v.p.o.id,(sharedRoom.get(v.p.o.id)||0)-n);
     else usedPublic.set(v.p.o.id,(usedPublic.get(v.p.o.id)||0)+n);
    }
    if(!remaining())break;
   }
  }
  if(remaining())unserved.set(a.o.id,remaining());
 }
 return {residents,byHome,unserved};
}

export function parkingCandidates(access,dest,reserved,residents){
 return access.filter(a=>(a===dest||publicParking(a))&&a.component===dest.component&&dist(a.o,dest.o)<=240)
  .sort((a,b)=>(a===dest?-1:b===dest?1:dist(a.o,dest.o)-dist(b.o,dest.o)||idOrder(a,b)))
  .flatMap(a=>a.bays.filter(b=>!reserved.has(b.id)&&!residents.has(b.id)).slice(0,6));
}

const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const idOrder=(a,b)=>a.o.id-b.o.id;
export const BAY_MAX_WALK=175;

export function publicParking(a) {
 return a.o.type==='parkingLot'||a.o.type==='parkingGarage'||a.o.type==='parkingUnderground';
}

// All occupants have a real residential address and a legal connected bay.
// Keep some shared capacity for arrivals instead of claiming every public
// slot with long-term residents. This is a game balance rule, not a quota.
export function assignResidentParking(access,occupancy,walkDistance,locked=new Map(),blocked=new Set()) {
 const homes=access.filter(a=>a.walk&&occupancy(a.o.id)>0).sort(idOrder);
 const publics=access.filter(a=>publicParking(a)&&a.bays.length);
 const residents=new Map(locked),byHome=new Map(),unserved=new Map(),usedPublic=new Map();
 for(const [id] of locked){const lotId=Number(id.split(':')[0]);usedPublic.set(lotId,(usedPublic.get(lotId)||0)+1);}
 let remainder=0;
 for(const a of homes){
  remainder+=occupancy(a.o.id)*32;
  let demand=Math.floor(remainder/100);remainder%=100;
  const output=[...locked.values()].filter(v=>v.home===a.o.id);byHome.set(a.o.id,output);demand=Math.max(0,demand-output.length);
  const claim=b=>{
   if(!demand||residents.has(b.id)||blocked.has(b.id))return false;
   const car={home:a.o.id,bay:b};output.push(car);residents.set(b.id,car);demand--;return true;
  };
  for(const b of a.bays)claim(b);
  if(demand){
   const choices=[];
   for(const p of publics){
    if(dist(a.o,p.o)>240||p.component!==a.component)continue;
    const room=Math.max(1,Math.ceil(p.bays.length*.68))-(usedPublic.get(p.o.id)||0);
    if(room<=0)continue;
    const accessible=p.bays.filter(b=>!residents.has(b.id)&&!blocked.has(b.id));
    const lengths=new Map();
    const near=accessible.map(b=>{
     const anchor=b.road;
     if(!lengths.has(anchor))lengths.set(anchor,walkDistance(a.walk,{road:b.road,curb:b.curb,local:b.walkGate?.local||b.local}));
     return {b,d:lengths.get(anchor)};
    }).filter(q=>q.d<=BAY_MAX_WALK).sort((a,b)=>a.d-b.d);
    if(near.length)choices.push({p,room,near,score:near[0].d});
   }
   choices.sort((x,y)=>x.score-y.score||idOrder(x.p,y.p));
   for(const v of choices){
    let n=0;
    for(const q of v.near){if(!demand||n>=v.room)break;if(claim(q.b))n++;}
    if(n)usedPublic.set(v.p.o.id,(usedPublic.get(v.p.o.id)||0)+n);
    if(!demand)break;
   }
  }
  if(demand)unserved.set(a.o.id,demand);
 }
 return {residents,byHome,unserved};
}

export function parkingCandidates(access,dest,reserved,residents){
 return access.filter(a=>(a===dest||publicParking(a))&&a.component===dest.component&&dist(a.o,dest.o)<=240)
  .sort((a,b)=>(a===dest?-1:b===dest?1:dist(a.o,dest.o)-dist(b.o,dest.o)||idOrder(a,b)))
  .flatMap(a=>a.bays.filter(b=>!reserved.has(b.id)&&!residents.has(b.id)).slice(0,6));
}

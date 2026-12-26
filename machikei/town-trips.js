import {sampleSignalRoad842,compactSignalPath842} from './traffic-signals842.js?v=858';
import {autoParkingRoutes} from './parking-fit.js?v=868';
const DELTAS=[[1,0],[-1,0],[0,1],[0,-1]];
const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const point=(x,z,y=.19)=>({x,z,y});
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const compact=compactSignalPath842;
export function roadPath(start,end,neighbors,allowed=()=>true){
 if(!start||!end)return null;
 const q=[start],parent=new Map([[start,null]]);
 for(let i=0;i<q.length;i++){
  const cur=q[i];if(cur===end){const out=[];for(let u=cur;u;u=parent.get(u))out.push(u);return out.reverse();}
  for(const next of neighbors(cur))if(!parent.has(next)&&allowed(cur,next)){parent.set(next,cur);q.push(next);}
 }
 return null;
}
export function lotAccess(lot,layout,roads,spots,parkingSite={}){
 const {w,d}=layout,ox=lot.x-w/2,oz=lot.z-d/2,{cells}=layout;
 const world=i=>point(ox+i%w+.5,oz+Math.floor(i/w)+.5);
 const around=i=>{const x=i%w,z=Math.floor(i/w);return DELTAS.map(([a,b])=>[x+a,z+b]).filter(([a,b])=>a>=0&&b>=0&&a<w&&b<d).map(([a,b])=>b*w+a);};
 const edges=[],masked=cells.includes('X');for(let i=0;i<cells.length;i++)if(cells[i]!=='X'&&(i%w===0||i%w===w-1||i<w||i>=w*(d-1)||masked&&around(i).some(j=>cells[j]==='X')))edges.push(i);
 const nearby=roads.filter(r=>Math.hypot(Math.max(0,Math.abs(r.x-lot.x)-w/2),Math.max(0,Math.abs(r.z-lot.z)-d/2))<=31)
 .sort((a,b)=>distance(a,lot)-distance(b,lot));
 const choices=(cell,roadList)=>{
  const p=world(cell);
  return roadList.map(r=>{const dx=p.x-r.x,dz=p.z-r.z,side=Math.abs(dx)>Math.abs(dz)?point(Math.sign(dx),0):point(0,Math.sign(dz)),radius=r.edge/2-.45,run=r.walkOnly?r.edge/2-.22:5.5;
   // Project onto the fronting road's sidewalk, rather than drawing directly from the nearest intersection.
   const curb=point(r.x+(side.x?side.x*radius:clamp(dx,-run,run)),r.z+(side.z?side.z*radius:clamp(dz,-run,run)),.24);
   const gap=distance(p,curb);
   return {r,curb,gap,score:gap+Math.abs(dx+dz)*.01};
  }).filter(c=>c.gap<=(c.r.walkOnly?2.15:16)).sort((a,b)=>a.score-b.score);
 };
 const lead=(walk)=>{
  const pass=walk?i=>cells[i]!=='B'&&cells[i]!=='F'&&cells[i]!=='X':i=>cells[i]==='S';
  const from=[],paths=new Map(),roots=new Map();
  const candidates=walk?nearby:nearby.filter(r=>!r.walkOnly);
  for(const i of edges){if(!pass(i))continue;const c=choices(i,candidates)[0];if(c)from.push({...c,i});}
  from.sort((a,b)=>a.score-b.score);
  // A connected entry: don't tunnel through buildings or through painted fields.
  if(!from.length)return null;
  const origin=from[0],queue=[];
  // Pedestrians keep the chosen building entrance. Parking can be served
  // by more than one driveway, including separately paved areas.
  for(const start of (walk?[origin]:from))if(!paths.has(start.i)){
   paths.set(start.i,null);roots.set(start.i,start);queue.push(start.i);
  }
  for(let j=0;j<queue.length;j++)for(const n of around(queue[j]))if(pass(n)&&!paths.has(n)){paths.set(n,queue[j]);roots.set(n,roots.get(queue[j]));queue.push(n);}
  const pathTo=i=>{const out=[];for(let n=i;n!=null;n=paths.get(n))out.push(world(n));return out.reverse();};
  return {queue,origin,paths,roots,pathTo};
 };
 const walking=lead(true),driving=spots.length?lead(false):null;
 let walk=null;
 if(walking){
  const i=walking.queue.find(i=>around(i).some(n=>cells[n]==='B'))??walking.origin.i;
  const origin=walking.origin, local=walking.pathTo(i);
  walk={road:origin.r,curb:origin.curb,local};
 }else if(cells.includes('B')){
  // A facade placed directly on the boundary can have a street-facing entrance.
  const facade=edges.filter(i=>cells[i]==='B').flatMap(i=>choices(i,nearby).slice(0,1).map(c=>({...c,i}))).sort((a,b)=>a.score-b.score)[0];
  if(facade)walk={road:facade.r,curb:facade.curb,local:[world(facade.i)]};
 }
 const drivewayTo=i=>{
  if(!driving?.paths.has(i))return null;
  const {r,curb}=driving.roots.get(i);
  return {road:r,curb,local:driving.pathTo(i)};
 };
 const bays=[],autoRoutes=autoParkingRoutes(layout,{x:lot.x,z:lot.z,roads,...parkingSite});
 for(let i=0;i<spots.length;i++){
  const s=spots[i],pos=point(ox+s.x,oz+s.z,.16),xHalf=(s.w??(s.angle?5:2.5))/2,zHalf=(s.d??(s.angle?2.5:5))/2;
  const fitted=Number.isInteger(s.entry760);
  let choice=fitted?autoRoutes.get(s.x+','+s.z+','+s.angle):null;
  // Any side bordering connected pavement or the street is an entrance.
  // Prefer a short side when there is a choice; no parking stall becomes a driveway.
  const sides=s.angle?[[1,0],[-1,0],[0,1],[0,-1]]:[[0,1],[0,-1],[1,0],[-1,0]];
  for(const [dx,dz] of fitted?[]:sides){
   const half=dx?xHalf:zHalf,wide=dx?zHalf:xHalf;
   for(const offset of [0,...Array.from({length:Math.ceil(wide)},(_,j)=>[j+.5,-j-.5]).flat()]){
    if(Math.abs(offset)>=wide-.015)continue;
    const gate=point(pos.x+dx*half+Math.abs(dz)*offset,pos.z+dz*half+Math.abs(dx)*offset,.17);
    const z=Math.floor(gate.z-oz+dz*.05),x=Math.floor(gate.x-ox+dx*.05);
    if(x>=0&&x<w&&z>=0&&z<d){
     const entry=drivewayTo(z*w+x);
     if(entry&&!choice)choice={...entry,gate};
     if(entry)break;
     continue;
    }
    const boundary=dx?ox+(dx>0?w:0):oz+(dz>0?d:0);
    if(Math.abs((dx?gate.x:gate.z)-boundary)>.015)continue;
    let direct=null;
    for(const r of nearby){
     if(r.walkOnly)continue;
     const span=dx?r.parkingRoadW:r.parkingRoadD,crossSpan=dx?r.parkingRoadD:r.parkingRoadW;
     if(!(span>0&&crossSpan>0))continue;
     const rx=r.parkingRoadXP760??r.x,rz=r.parkingRoadZP760??r.z;
     if(Math.abs((dx?gate.z-rz:gate.x-rx))>crossSpan/2)continue;
     const edge=(dx?rx:rz)-(dx||dz)*span/2,gap=(dx||dz)*(edge-boundary);
     if(gap<-.01||gap>.51||direct&&gap>=direct.gap)continue;
     direct={road:r,gap,curb:point(gate.x+dx*(gap+.45),gate.z+dz*(gap+.45),.24),gate,local:[]};
    }
    if(direct){if(!choice)choice=direct;break;}
   }
   if(choice)break;
  }
  if(!choice)continue;
  const local=compact([...choice.local,choice.gate,pos]);
  bays.push({id:lot.id+':'+i,road:choice.road,curb:choice.curb,pos,local,pedestrian:local.slice().reverse().map(p=>({...p,y:.22})),angle:s.angle||0});
 }
 return {walk,bays,drivewayTo};
}
function onRoad(path,walk,drivePose=null,signalFor=null){
 if(!walk&&drivePose&&path.length>1)return sampleSignalRoad842(path,drivePose,signalFor||(()=>null));
 return path.flatMap((r,i)=>{let a=path[Math.max(0,i-1)],b=path[Math.min(path.length-1,i+1)],dx=b.x-a.x,dz=b.z-a.z;
  const n=Math.hypot(dx,dz)||1,k=walk?(r.walkOnly?0:r.edge/2-.48):Math.min(2.2,r.edge/4);
  const now=point(r.x+dz/n*k,r.z-dx/n*k,walk?.24:.14),p=path[i-1];
  const entry=walk&&p?r.pedJoints759?.get(p.x+','+p.z):null;
  return entry?[...entry,now]:[walk?now:{...now,road857:true}];
 });
}
const reverse=a=>a.slice().reverse();
export function tripPaths(from,to,bay,neighbors,allowed){
 if(!from||!to)return null;
 const path=(a,b,drive=false)=>roadPath(a,b,neighbors,drive?allowed:undefined);
 const walk=(a,b)=>{const r=path(a.road,b.road);return r?compact([...reverse(a.local),a.curb,...onRoad(r,true),b.curb,...b.local]):null;};
 if(!bay){const out=walk(from,to),back=walk(to,from);return out&&back?{out,back,distance:path(from.road,to.road).length}:null;}
 const there=path(from.road,bay.road,true),back=path(bay.road,from.road,true);
 const parkingWalk={road:bay.road,curb:bay.curb,local:reverse(bay.pedestrian)},out=walk(parkingWalk,to),returnToCar=walk(to,parkingWalk);
 if(!there||!back||!out||!returnToCar)return null;
 return {out,back:returnToCar,drive:compact([from.curb,...onRoad(there,false),bay.curb,...bay.local]),driveBack:compact([...reverse(bay.local),bay.curb,...onRoad(back,false),from.curb]),home:compact([...reverse(from.local),from.curb]),distance:there.length};
}


// Explicitly connect a resident's occupied bay to their destination bay.
// No new car appears at the building's entrance or on the sidewalk.
const bayGate=b=>({road:b.road,curb:b.curb,local:reverse(b.pedestrian)});
export function routeLength(points){
 if(!points||!points.length)return Infinity;
 return points.reduce((n,p,i)=>n+(i?distance(p,points[i-1]):0),0);
}
export function walkingRoute(from,to,neighbors){
 if(!from||!to)return null;
 const road=roadPath(from.road,to.road,neighbors);
 return road?compact([...reverse(from.local),from.curb,...onRoad(road,true),to.curb,...to.local]):null;
}
export function parkedCommute(from,to,origin,dest,neighbors,allowed,maxWalk,drivePose=null,signalFor=null){
 if(!origin||!dest||origin.id===dest.id)return null;
 const start=bayGate(origin),finish=bayGate(dest), toCar=walkingRoute(from,start,neighbors),toDoor=walkingRoute(finish,to,neighbors);
 // A driver can choose this garage based on the walk outside it. The
 // internal trip is still walked, but ramps do not disqualify upper decks.
 const outsideCar=origin.walkGate?walkingRoute(from,origin.walkGate,neighbors):toCar;
 const outsideDoor=dest.walkGate?walkingRoute(dest.walkGate,to,neighbors):toDoor;
 if(!toCar||!toDoor||routeLength(outsideDoor)>maxWalk||routeLength(outsideCar)>maxWalk)return null;
 const there=roadPath(origin.road,dest.road,neighbors,allowed),back=roadPath(dest.road,origin.road,neighbors,allowed);
 if(!there||!back)return null;
 return {home:toCar,drive:compact([...reverse(origin.local),origin.curb,...onRoad(there,false,drivePose,signalFor),dest.curb,...dest.local]),out:toDoor,
  back:reverse(toDoor),driveBack:compact([...reverse(dest.local),dest.curb,...onRoad(back,false,drivePose,signalFor),origin.curb,...origin.local])};
}

// Preserve genuine trips only while the entrance and route geometry remain valid.
// IDs alone are insufficient when the player moves or redesigns a lot.
export function sameTripGate856(a,b){
 if(!a||!b)return a===b;
 const same=(p,q)=>!!p&&!!q&&Math.abs(p.x-q.x)<.001&&Math.abs(p.z-q.z)<.001&&Math.abs((p.y||0)-(q.y||0))<.001;
 const paths=(a=[],b=[])=>a.length===b.length&&a.every((p,i)=>same(p,b[i]));
 return same(a.road,b.road)&&same(a.curb,b.curb)&&paths(a.local,b.local)&&
  ((!a.pos&&!b.pos)||same(a.pos,b.pos)&&Math.abs((a.angle||0)-(b.angle||0))<.001);
}
export function reconcileTrips856(trips,previous,next,networkSame,remove){
 const lots=new Map(next.map(a=>[a.o.id,a])),old=new Map(previous.map(a=>[a.o.id,a]));
 const bays=new Map(next.flatMap(a=>a.bays.map(b=>[b.id,b])));
 for(const t of trips){
  if(!t.active)continue;
  const source=lots.get(t.home856),dest=lots.get(t.destination),oldSource=old.get(t.home856),oldDest=old.get(t.destination);
  const origin=t.origin&&bays.get(t.origin.id),bay=t.bay&&bays.get(t.bay.id);
  if(!networkSame||!source||!dest||!oldSource||!oldDest||
    !sameTripGate856(source.walk,oldSource.walk)||!sameTripGate856(dest.walk,oldDest.walk)||
    t.origin&&!sameTripGate856(t.origin,origin)||t.bay&&!sameTripGate856(t.bay,bay)){remove(t);continue;}
  if(origin)t.origin=origin;if(bay)t.bay=bay;
 }
}
export function tripCapacity856(trips,limit){
 const active=trips.filter(t=>t.active);
 return {active:active.length,allowLong:active.filter(t=>t.purpose==='work'||t.purpose==='student').length<Math.max(1,Math.floor(limit*.58)),
  preferMotor:active.filter(t=>t.origin&&t.stages[t.stage]?.part!=='inside').length<Math.max(1,Math.floor(limit*.28))};
}
// Refresh destinations after new buildings complete without reissuing spent
// tickets to all existing destinations during the same in-game day.
export function mergeTripTickets856(previous,quota){
 if(!previous)return {...quota,quotaVisit:quota.visit,quotaWork:quota.work,quotaStudents:new Map(quota.students)};
 const remaining=(next,old,prior)=>Math.max(0,next-Math.max(0,(old??prior)-prior));
 const students=new Map();
 for(const [id,n] of quota.students){
  const old=previous.quotaStudents?.get(id)||0,left=previous.students.get(id)||0,v=remaining(n,old,left);
  if(v)students.set(id,v);
 }
 return {visit:remaining(quota.visit,previous.quotaVisit,previous.visit),work:remaining(quota.work,previous.quotaWork,previous.work),
  students,quotaVisit:quota.visit,quotaWork:quota.work,quotaStudents:new Map(quota.students)};
}

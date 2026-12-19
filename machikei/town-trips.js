const DELTAS=[[1,0],[-1,0],[0,1],[0,-1]];
const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const point=(x,z,y=.19)=>({x,z,y});
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const compact=path=>path.filter((p,i)=>!i||distance(p,path[i-1])>.02||Math.abs(p.y-path[i-1].y)>.02);
export function roadPath(start,end,neighbors,allowed=()=>true){
 if(!start||!end)return null;
 const q=[start],parent=new Map([[start,null]]);
 for(let i=0;i<q.length;i++){
  const cur=q[i];if(cur===end){const out=[];for(let u=cur;u;u=parent.get(u))out.push(u);return out.reverse();}
  for(const next of neighbors(cur))if(!parent.has(next)&&allowed(cur,next)){parent.set(next,cur);q.push(next);}
 }
 return null;
}
export function lotAccess(lot,layout,roads,spots){
 const {w,d}=layout,ox=lot.x-w/2,oz=lot.z-d/2,{cells}=layout;
 const world=i=>point(ox+i%w+.5,oz+Math.floor(i/w)+.5);
 const around=i=>{const x=i%w,z=Math.floor(i/w);return DELTAS.map(([a,b])=>[x+a,z+b]).filter(([a,b])=>a>=0&&b>=0&&a<w&&b<d).map(([a,b])=>b*w+a);};
 const edges=[];for(let i=0;i<cells.length;i++)if(i%w===0||i%w===w-1||i<w||i>=w*(d-1))edges.push(i);
 const nearby=roads.filter(r=>Math.hypot(Math.max(0,Math.abs(r.x-lot.x)-w/2),Math.max(0,Math.abs(r.z-lot.z)-d/2))<=31)
 .sort((a,b)=>distance(a,lot)-distance(b,lot));
 const choices=(cell,roadList)=>{
  const p=world(cell);
  return roadList.map(r=>{const dx=p.x-r.x,dz=p.z-r.z,side=Math.abs(dx)>Math.abs(dz)?point(Math.sign(dx),0):point(0,Math.sign(dz)),radius=r.edge/2-.45;
   // Project onto the fronting road's sidewalk, rather than drawing directly from the nearest intersection.
   const curb=point(r.x+(side.x?side.x*radius:clamp(dx,-5.5,5.5)),r.z+(side.z?side.z*radius:clamp(dz,-5.5,5.5)),.24);
   const gap=distance(p,curb);
   return {r,curb,gap,score:gap+Math.abs(dx+dz)*.01};
  }).filter(c=>c.gap<=16).sort((a,b)=>a.score-b.score);
 };
 const lead=(walk)=>{
  const pass=walk?i=>cells[i]!=='B'&&cells[i]!=='F':i=>cells[i]==='S';
  const from=[],paths=new Map(),roots=new Map();
  for(const i of edges){if(!pass(i))continue;const c=choices(i,nearby)[0];if(c)from.push({...c,i});}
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
 const bays=[];
 for(let i=0;i<spots.length;i++){
  const s=spots[i],pos=point(ox+s.x,oz+s.z,.16),axis=s.angle?{x:1,z:0}:{x:0,z:1};
  const ends=[-1,1].flatMap(dir=>{
   const near={x:s.x+axis.x*dir*3,z:s.z+axis.z*dir*3},x=Math.floor(near.x),z=Math.floor(near.z),n=z*w+x;
   return x>=0&&z>=0&&x<w&&z<d&&driving?.paths.has(n)?[{n,dir}]:[];
  });
  // Direct entry must face the actual road footprint at the short end of the bay.
  // A road alongside the bay, or across a gap, cannot serve that opening.
  const half=(axis.x?(s.w??5):(s.d??5))/2;
  let direct=null;
  for(const dir of [-1,1]){
   const gate=point(pos.x+axis.x*dir*half,pos.z+axis.z*dir*half,.17);
   const boundary=axis.x?ox+(dir>0?w:0):oz+(dir>0?d:0);
   if(Math.abs((axis.x?gate.x:gate.z)-boundary)>.01)continue;
   for(const r of nearby){
    const span=axis.x?r.parkingRoadW:r.parkingRoadD,crossSpan=axis.x?r.parkingRoadD:r.parkingRoadW;
    if(!(span>0&&crossSpan>0))continue;
    const cross=axis.x?gate.z:gate.x,crossCenter=axis.x?r.z:r.x;
    if(Math.abs(cross-crossCenter)>crossSpan/2)continue;
    const edge=(axis.x?r.x:r.z)-dir*span/2;
    const gap=dir*(edge-boundary);
    if(gap<-.01||gap>.51||direct&&gap>=direct.gap)continue;
    direct={r,gap,curb:point(gate.x+axis.x*dir*(gap+.45),gate.z+axis.z*dir*(gap+.45),.24),local:[gate,pos]};
   }
  }
  const chosen=ends[0];if(!direct&&!chosen)continue;
  const {r,curb}=direct||driving.roots.get(chosen.n),local=direct?.local||compact([...driving.pathTo(chosen.n),point(pos.x+axis.x*chosen.dir*2.5,pos.z+axis.z*chosen.dir*2.5,.17),pos]);
  const pedestrian=local.slice().reverse().map(p=>({...p,y:.22}));
  bays.push({id:lot.id+':'+i,road:r,curb,pos,local,pedestrian,angle:s.angle||0});
 }
 return {walk,bays};
}
function onRoad(path,walk){
 return path.map((r,i)=>{let a=path[Math.max(0,i-1)],b=path[Math.min(path.length-1,i+1)],dx=b.x-a.x,dz=b.z-a.z;
  const n=Math.hypot(dx,dz)||1,k=walk?r.edge/2-.48:Math.min(2.2,r.edge/4);
  return point(r.x+dz/n*k,r.z-dx/n*k,walk?.24:.14);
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
export function parkedCommute(from,to,origin,dest,neighbors,allowed,maxWalk){
 if(!origin||!dest||origin.id===dest.id)return null;
 const start=bayGate(origin),finish=bayGate(dest), toCar=walkingRoute(from,start,neighbors),toDoor=walkingRoute(finish,to,neighbors);
 if(routeLength(toDoor)>maxWalk||routeLength(toCar)>maxWalk)return null;
 const there=roadPath(origin.road,dest.road,neighbors,allowed),back=roadPath(dest.road,origin.road,neighbors,allowed);
 if(!there||!back)return null;
 return {home:toCar,drive:compact([...reverse(origin.local),origin.curb,...onRoad(there,false),dest.curb,...dest.local]),out:toDoor,
  back:reverse(toDoor),driveBack:compact([...reverse(dest.local),dest.curb,...onRoad(back,false),origin.curb,...origin.local])};
}

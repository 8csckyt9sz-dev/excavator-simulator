import {sampleSignalRoad842,compactSignalPath842} from './traffic-signals842.js?v=858';
import {roadPath,sameTripGate856} from './town-trips.js?v=858';
import {paintRect,withBayMarks} from './layout.js?v=760';
export const workTypes={
 contractor:['dump',2],warehouse:['delivery',2],factory:['delivery',1],
 fire:['fire',2],police:['police',2],koban:['police',1],
 hospital:['ambulance',2],water:['utility',1],sewage:['utility',1],power:['utility',1]
};
export function defaultFleetYard(type,p){
 const config=workTypes[type];if(!config||p.w<9||p.d<14)return p;
 const row=p.d-9,w=Math.min(config[1]+1,Math.max(2,Math.floor((p.w-2)/3))),left=Math.floor((p.w-w*3)/2);
 const q=paintRect(p,{x:0,z:row},{x:p.w-1,z:p.d-1},'S');
 return withBayMarks(q,Array.from({length:w},(_,i)=>({x:left+i*3+1.5,z:row+2.5,w:3,d:5,angle:0})));
}
const range=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const rev=a=>a.slice().reverse();
const compact=a=>compactSignalPath842(a,.025);
function buildRoadMotion(nodes,out,pose,signalFor){
 out.push(...sampleSignalRoad842(nodes,pose,signalFor||(()=>null),[0,.35,.72,1]));
}
export function fleetTrip(from,to,neighbors,allowed,pose,signalFor=null){
 if(!to||from.id===to.id&&to.id!=null)return null;
 const there=roadPath(from.road,to.road,neighbors,allowed),back=roadPath(to.road,from.road,neighbors,allowed);
 if(!there||!back||there.length<2||back.length<2)return null;
 const out=[...rev(from.local),from.curb],ret=[...rev(to.local||[]),to.curb];
 buildRoadMotion(there,out,pose,signalFor);buildRoadMotion(back,ret,pose,signalFor);
 out.push(to.curb,...(to.local||[]));ret.push(from.curb,...from.local);
 return {out:compact(out),back:compact(ret)};
}
const colors={dump:0xd4a350,delivery:0xe3e3d8,fire:0xbf3930,police:0xe7e9e6,ambulance:0xf2f0e3,utility:0x5d9ba3};
export function fleetVisual(kind,{T,mat,bx,mesh,cylGeo,batch}){
 const g=new T.Group();g.name='work-vehicle:'+kind;g.visible=false;
 const paint=mat(colors[kind],.56,.19),dark=mat(0x22272b,.82),rubber=mat(0x272a2b,.92),glass=mat(0x45575f,.35,.30),
  silver=mat(0xb3bebb,.62,.35),white=mat(0xf4e7bd,.43),red=mat(0xc52e2e,.53),marker=mat(0xe29e36,.56);
 const put=(...args)=>bx(g,...args,false);
 const van=['ambulance','delivery','utility'].includes(kind),police=kind==='police',body=police?1.72:1.94;
 put(dark,0,.52,0,body,.48,4.43);
 if(police){
  put(dark,0,.72,0,body,.43,4.49);put(paint,0,.99,0,body*.98,.28,4.17);
  put(glass,0,1.20,.05,1.57,.47,2.14);put(paint,0,1.46,.05,1.51,.12,1.65);
  put(red,0,1.55,.20,.90,.09,.22);
 } else {
  const longCab=kind==='ambulance'||kind==='utility';
  put(paint,0,1.15,1.10,body,1.02,2.15);
  put(glass,0,1.59,1.66,body*.85,.38,.043);
  for(const t of [-1,1])put(glass,t*body/2,1.56,1.26,.037,.42,.75);
  put(paint,0,1.95,1.18,body,.18,1.90);
  if(kind==='dump'){
   put(silver,0,.88,-1.12,body,.18,2.38);
   for(const t of [-1,1]){put(paint,t*(body/2-.07),1.21,-1.13,.15,.6,2.34);for(let i=0;i<4;i++)put(silver,t*body/2,1.19,-2.06+i*.58,.047,.54,.061);}
   put(paint,0,1.20,-2.26,body,.61,.15);
  }else{
   put(paint,0,1.34,-1.06,body*.99,kind==='delivery'?1.72:1.32,2.39);
   if(kind==='fire'){
    for(const side of [-1,1]){
     put(silver,side*body/2,1.25,-1.16,.07,.91,1.55);
     for(let i=0;i<6;i++)put(dark,side*(body/2+.04),.88+i*.138,-1.16,.017,.022,1.51);
    }
    for(const x of [-.32,.32])put(silver,x,2.12,-.92,.049,.064,2.16);
    for(let i=0;i<7;i++)put(silver,0,2.12,-1.89+i*.30,.68,.056,.048);
   }
   if(kind==='ambulance')for(const x of [-body/2,body/2]){
    put(red,x,1.19,-.71,.045,.115,3.10);put(glass,x,1.63,-1.11,.043,.31,1.11);
   }
   if(kind==='delivery')for(const x of [-body/2,body/2])put(marker,x,1.52,-1.06,.032,.19,1.79);
   if(kind==='utility')for(const x of [-body/2,body/2])put(white,x,1.58,-1.06,.032,.15,1.35);
  }
  if(kind==='fire'||kind==='ambulance'||kind==='utility')put(kind==='utility'?marker:red,0,2.10,1.01,kind==='utility'?.34:1.33,.13,.21);
 }
 for(const x of [-.69,.69]){
  put(white,x,.72,2.23,.31,.22,.075);put(red,x,.67,-2.30,.29,.22,.078);
  for(const z of [-1.38,1.38]){
   const wheel=mesh(cylGeo,rubber,g,x*(police?1.12:1.28),.33,z,.67,.25,.67,false);wheel.rotation.z=Math.PI/2;
   const hub=mesh(cylGeo,silver,g,x*(police?1.31:1.47),.33,z,.31,.035,.31,false);hub.rotation.z=Math.PI/2;
  }
 }
 batch(g);return g;
}

export function fleetSystem({visual,scene,pose,neighbors,allowed,key,signalFor=()=>null,signalRed=()=>false,canMove=()=>true,backoff=()=>null,release:releaseMotion=()=>{}}){
 let roster=[],draws=new Map(),claimed=new Set(),hosts=new Map(),access=[],serial=0,tick=0;
 const pool=new Map(),release=releaseMotion;
 const recycle=g=>{g.removeFromParent();g.visible=false;const q=pool.get(g.name)??[];q.push(g);pool.set(g.name,q);};
 function rebuild(next,busy,preserve=false){
  const previous=roster;
  for(const id of claimed)busy.delete(id);
  for(const v of previous)if(v.dest?.id)busy.delete(v.dest.id);
  access=next;claimed=new Set();hosts=new Map();roster=[];tick=0;
  const byHost=new Map(next.map(h=>[h.o.id,h])),byBay=new Map(next.flatMap(h=>h.bays.map(b=>[b.id,b])));
  // Building completions must not send every ambulance, delivery or dump
  // truck back to its garage. Keep existing assignments if endpoints and
  // the network are unchanged; cleanly release any invalid road owner.
  for(const v of previous){
   const h=byHost.get(v.home.o.id),b=byBay.get(v.b.id),d=v.dest?.id?byBay.get(v.dest.id):v.dest,cfg=h&&workTypes[h.o.type],own=hosts.get(h?.o.id)||[];
   if(!preserve||!cfg||cfg[0]!==v.kind||own.length>=cfg[1]||!sameTripGate856(v.b,b)||busy.has(b?.id)||v.dest?.id&&(!sameTripGate856(v.dest,d)||busy.has(d?.id))){
    releaseMotion(v);continue;
   }
   v.home=h;v.b=b;if(d)v.dest=d;
   claimed.add(b.id);busy.add(b.id);if(d?.id)busy.add(d.id);
   own.push(v);hosts.set(h.o.id,own);roster.push(v);
  }
  for(const h of next){
   const cfg=workTypes[h.o.type];if(!cfg)continue;
   const own=hosts.get(h.o.id)||[];
   const slots=h.bays.filter(b=>!b.underground&&!busy.has(b.id)).slice(0,Math.max(0,cfg[1]-own.length));
   for(const b of slots){
    claimed.add(b.id);busy.add(b.id);
    const used=new Set(own.map(v=>v.id));let i=0;while(used.has(h.o.id+':'+i))i++;
    const v={home:h,b,kind:cfg[0],stage:0,pos:b.pos,angle:b.angle,at:13+(h.o.id*3+i*17)%36,id:h.o.id+':'+i};
    own.push(v);roster.push(v);
   }
   hosts.set(h.o.id,own);
  }
 }
 function started(v,minute,busy,residents){
  const {o,component}=v.home,many=v.kind==='delivery'||v.kind==='dump'||v.kind==='utility';
  const contractor=v.kind==='dump'||v.kind==='utility'&&(/790$/.test(o.type)||o.type==='contractor');
  if(contractor&&(minute<480||minute>=1020))return false;
  if(many&&!contractor&&(minute<420||minute>=1140))return false;
  const kind=v.kind;
  const preferred=h=>kind==='delivery'?h.workRetail:kind==='dump'?h.workActive:kind==='utility'&&workTypes[h.o.type]?.[0]==='utility';
  const pool=access.filter(h=>h.o.id!==o.id&&h.component===component&&range(h.o,o)<460&&(many?preferred(h):h.workHome))
   .sort((a,b)=>range(a.o,o)-range(b.o,o)).slice(0,14);
  const n=pool.length?serial++%Math.min(pool.length,4):0;
  for(const h of pool.slice(n).concat(pool.slice(0,n))){
   const free=b=>!b.underground&&!busy.has(b.id)&&!residents.has(b.id);
   const dock=kind==='delivery'?h.bays.find(b=>b.loading780):null;
   const b=dock?(free(dock)?dock:null):h.bays.find(free)||(many?access.filter(a=>a.workPublic&&a.component===component&&range(a.o,h.o)<70).flatMap(a=>a.bays).find(free):null);
   let dest=b;
   if(!dest&&!many&&h.walk?.road&&!h.walk.road.walkOnly){
    const r=h.walk.road;dest={road:r,curb:h.walk.curb,local:[]};
   }
   if(!dest)continue;
   const route=fleetTrip(v.b,dest,neighbors,allowed,pose,signalFor);if(!route||route.out.length<3)continue;
   if(dest.id)busy.add(dest.id);
   Object.assign(v,{dest,route,stage:1,seg:0,travel:0,at:0});return true;
  }
  // Police rounds and public-safety training only; don't invent emergencies.
  if(!many){
   const a=v.b.road,far=access.filter(h=>h.component===component&&h.walk?.road&&!h.walk.road.walkOnly&&range(h.o,o)>35&&range(h.o,o)<360)
    .sort((h,j)=>range(h.o,o)-range(j.o,o)).slice(0,9);
   for(const h of far){
    const r=h.walk.road;if(key(a.x,a.z)===key(r.x,r.z))continue;
    // Turn on a connected road; no stopping in a drive lane.
    const d={road:r,curb:{x:r.x,z:r.z,y:.16},local:[]},route=fleetTrip(v.b,d,neighbors,allowed,pose,signalFor);
    if(route){Object.assign(v,{dest:d,route,stage:1,seg:0,travel:0,at:0});return true;}
   }
  }
  return false;
 }
 function move(v,dt,busy){
  if(v.stage===1||v.stage===3){const b=backoff(v,dt);if(b?.cursor?.mode==='fleet'&&b.cursor.stage===v.stage){v.seg=b.cursor.seg;v.travel=b.cursor.travel;v.pos=b.p;v.angle=b.p.heading;return;}}
  if(v.stage===2){
   v.at-=dt;if(v.at<=0){v.stage=3;v.seg=0;v.travel=0;}return;
  }
  const path=v.stage===1?v.route.out:v.route.back;
  let step=dt*(v.kind==='dump'?5.1:6.1);
  while(step>=0){
   const a=path[v.seg],b=path[v.seg+1];
   if(!b){
    if(v.stage===1){
     v.pos=v.dest.pos??a;v.angle=v.dest.angle??v.angle;
     v.stage=v.dest.id?2:3;if(v.stage===2)release(v);v.at=13+serial%9;v.seg=0;v.travel=0;
    }else{
     if(v.dest?.id)busy.delete(v.dest.id);
     v.pos=v.b.pos;v.angle=v.b.angle;v.stage=0;release(v);v.at=58+serial%28;v.dest=null;v.route=null;
    }
    return;
   }
   const heading=Math.atan2(b.x-a.x,b.z-a.z);
   if(a.signal842&&v.travel<.00001&&signalRed(a.signal842)){if(canMove(v,a,heading,dt,path,v.seg,0,false)){v.pos=a;v.angle=heading;}return;}
   const len=Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z);
   if(step+v.travel>=len){
    if(!canMove(v,b,heading,dt,path,v.seg,len))return;
    v.pos=b;v.angle=heading;step-=len-v.travel;v.seg++;v.travel=0;continue;
   }
   const distance=v.travel+step,t=distance/len,p={x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,z:a.z+(b.z-a.z)*t};
   if(!canMove(v,p,heading,dt,path,v.seg,distance))return;
   v.travel=distance;v.pos=p;v.angle=heading;return;
  }
 }
 function update(dt,minute,focus,visible,busy,residents,limit){
  let moving=roster.filter(v=>v.stage).length,tries=0;
  for(const v of roster){
   if(v.stage){if(dt)move(v,dt,busy);continue;}
   if(!dt||range(v.b.pos,focus)>450)continue;
   v.at-=dt;
   if(v.at<=0&&moving<10&&tries<2){
    tries++;if(started(v,minute,busy,residents))moving++;else v.at=20+(v.home.o.id%17);
   }
  }
  tick-=dt||.019;
  if(tick<=0){
   tick=.25;
   const nearby=roster.filter(v=>visible(v.pos.x,v.pos.z,300,v.stage===1||v.stage===3)).sort((a,b)=>Number(b.stage===1||b.stage===3)-Number(a.stage===1||a.stage===3)||range(a.pos,focus)-range(b.pos,focus)).slice(0,limit);
   const next=new Map(),wanted=new Map(nearby.map(v=>[v.id,'work-vehicle:'+v.kind]));
   for(const [id,g] of draws)if(wanted.get(id)!==g.name){recycle(g);draws.delete(id);}
   for(const v of nearby){
    const name=wanted.get(v.id),old=draws.get(v.id);
    const g=old?.name===name?old:pool.get(name)?.pop()??visual(v.kind);
    if(g.parent!==scene)scene.add(g);next.set(v.id,g);
   }
   draws=next;
  }
  for(const v of roster){const g=draws.get(v.id);if(!g)continue;g.visible=true;g.position.set(v.pos.x,v.pos.y,v.pos.z);g.rotation.y=v.angle;}
 }
 function parked(id,out){
  const prefix=id+':';
  for(const v of roster){
   const b=v.stage===0?v.b:v.stage===2?v.dest:null;
   if(b?.id?.startsWith(prefix))out.set(b.id,b);
  }
 }
 function counts(id){const a=hosts.get(id)??[];return {parked:a.filter(v=>v.stage===0).length,total:a.length};}
 return {rebuild,update,parked,counts,moving:()=>roster.filter(v=>v.stage===1||v.stage===3)};
}

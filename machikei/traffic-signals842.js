// Real incoming approach directions, Japanese left-side driving, and a
// shared phase plan. Signal lenses face the driver, never the outgoing lane.
import {curvePose830,edgeLength830} from './spline-roads.js?v=830';
const key=p=>p.x+','+p.z;
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const dot=(a,b)=>a.x*b.x+a.z*b.z;
function approachVector(node,q,e){
 const pose=curvePose830(q,node,e,1,0);
 return {x:-Math.sin(pose.heading),z:-Math.cos(pose.heading)};
}
function widthInfo(node,q,e,roadWidth,laneWidth,laneCount,canDrive){
 const width=e[3]||roadWidth(node),lw=Math.max(1,laneWidth(q)||3),oneWay=canDrive(q,node)!==canDrive(node,q);
 const suggested=Math.max(1,Math.floor(width/lw));
 const lanes=Math.max(oneWay?1:2,Math.round(Math.min(suggested,laneCount(q)||q.lanes||node.lanes||suggested)));
 const asphalt=Math.min(width-.12,lanes*lw);
 return {width,asphalt,lw,oneWay};
}
function phaseGroups(approaches){
 let queue=approaches.slice().sort((a,b)=>a.axis===b.axis?a.angle-b.angle:a.axis==='x'?-1:1),groups=[];
 while(queue.length){
  const first=queue.shift();let paired=-1,score=-.89;
  for(let i=0;i<queue.length;i++){const d=dot(first.outward,queue[i].outward);if(d<score){score=d;paired=i;}}
  const pair=paired>=0?[first,queue.splice(paired,1)[0]]:[first];
  for(const a of pair)a.group=groups.length;
  groups.push(pair.map(a=>a.fromKey));
 }
 return groups;
}
function mountFor(road,outward,crossHalf,half,asphalt,arms){
 // Right direction on the signal face (local +X). Incoming left lane
 // corresponds to negative local X when seen from the approaching driver.
 const right={x:outward.z,z:-outward.x};
 const candidates=[];
 for(const far of [-1,1])for(const side of [-1,1]){
  const p={x:outward.x*crossHalf*far+right.x*half*side,z:outward.z*crossHalf*far+right.z*half*side};
  let collision=0,shoulder=false;
  for(const arm of arms){
   const projection=dot(p,arm.outward),lat=Math.abs(p.x*arm.outward.z-p.z*arm.outward.x);
   if(projection>=-.08&&lat<arm.asphalt/2+.16)collision++;
   if(projection>=-.08&&lat>=arm.asphalt/2+.08&&lat<=arm.width/2+.10)shoulder=true;
  }
  candidates.push({p,side,score:collision*20+(shoulder?0:4)+(far===-1?0:2)+(side===-1?0:.5)});
 }
 candidates.sort((a,b)=>a.score-b.score);
 const best=candidates[0], target=road.oneWay?0:-asphalt*.25,reach=target-best.side*half;
 return {...best.p,reach:Math.abs(reach)<.35?-best.side*.40:reach};
}
export function buildSignalPlan842(node,links,{roadWidth=()=>10,laneWidth=()=>3,laneCount=r=>r.lanes||2,canDrive=()=>true}={}){
 const arms=links.map(([q,e])=>{
  const outward=approachVector(node,q,e),info=widthInfo(node,q,e,roadWidth,laneWidth,laneCount,canDrive);
  return {q,e,outward,...info};
 });
 if(arms.length<3)return null;
 const approaches=[];
 for(const a of arms){
  if(!canDrive(a.q,node))continue; // no head pointing at an outbound-only road
  const d=a.outward,axis=Math.abs(d.x)>=Math.abs(d.z)?'x':'z';
  const crossing=arms.filter(b=>b!==a&&Math.abs(dot(d,b.outward))<.89);
  const crossWidth=Math.max(a.width,...crossing.map(b=>b.width)),crossHalf=Math.max(.6,crossWidth/2-.40);
  const half=Math.max(.5,a.width/2-.40),length=edgeLength830(a.q,node,a.e)||1;
  const lineDist=Math.min(length*.82,crossWidth/2+1.4);
  const lineT=clamp(1-lineDist/length,0,1);
  const stopT=clamp(lineT-2.2/length,0,.97);
  const line=curvePose830(a.q,node,a.e,lineT,a.oneWay?0:a.asphalt*.25);
  const m=mountFor(a,d,crossHalf,half,a.asphalt,arms);
  // Lens orientation follows the tangent looking OUT of the junction,
  // not the endpoint chord or a snapped cardinal direction.
  const angle=Math.atan2(d.x,d.z);
  approaches.push({fromKey:key(a.q),toKey:key(node),outward:d,axis,angle,group:0,stopT,
   pole:{x:m.x,z:m.z},reach:m.reach,line:{x:line.x-node.x,z:line.z-node.z,heading:line.heading,width:Math.max(.3,a.asphalt*(a.oneWay?1:.5)-.18)},width:a.width
  });
 }
 if(!approaches.length)return null;
 const groups=phaseGroups(approaches);
 return {approaches,groups};
}
export function signalColor842(plan,group,time,offset=0){
 if(!plan||group<0)return 2;
 if(plan.groups.length===1)return 0;
 const slot=16.5,cycle=slot*plan.groups.length,t=((time+offset)%cycle+cycle)%cycle;
 const active=Math.floor(t/slot),part=t-active*slot;
 return active!==group?2:part<13?0:part<15?1:2;
}
export function signalStopMarker842(registry,from,to){
 if(!from||!to)return null;
 const item=registry.get(key(to)),a=item?.byFrom?.get(key(from));
 return a?{t:a.stopT,fromKey:a.fromKey,toKey:a.toKey}:null;
}

// Exact stop markers on routed surface trips. No marker is generated for a
// high-deck road or for a route edge with no installed traffic signal.
export function sampleSignalRoad842(nodes,pose,markerFor=()=>null,samples=[0,.2,.4,.6,.8,1],speed=null){
 const out=[];
 for(let i=0;i<nodes.length-1;i++){
  const a=nodes[i],b=nodes[i+1],marker=markerFor(a,b);
  const times=samples.slice();if(marker&&!times.some(t=>Math.abs(t-marker.t)<1e-7))times.push(marker.t);
  times.sort((x,y)=>x-y);
  for(const t of times){
   const p=pose(nodes[i-1],a,b,t,0),v={x:p.x,z:p.z,y:.16};
   if(speed!=null)v.speed=speed;
   if(marker&&Math.abs(t-marker.t)<1e-7)v.signal842=marker;
   out.push(v);
  }
 }
 return out;
}
export function compactSignalPath842(points,eps=.02){
 const out=[];
 for(const p of points){
  const prev=out.at(-1);
  if(prev&&Math.hypot(p.x-prev.x,p.z-prev.z,(p.y||0)-(prev.y||0))<=eps){
   if(p.signal842)out[out.length-1]={...prev,signal842:p.signal842};
   continue;
  }
  out.push(p);
 }
 return out;
}

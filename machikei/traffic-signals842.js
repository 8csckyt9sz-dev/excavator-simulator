// Real incoming approach directions, Japanese left-side driving, and a
// shared phase plan. Signal lenses face the driver, never the outgoing lane.
import {curvePose830,edgeLength830} from './spline-roads.js?v=830';
import {edgeSurface857,signalMount857} from './street-fixtures857.js?v=857';
const key=p=>p.x+','+p.z;
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const dot=(a,b)=>a.x*b.x+a.z*b.z;
// Physical markings share one metre-based definition. The white stop line
// is on the approach side of the farthest zebra stripe, not through it.
export function roadMarkingDistances858(crossHalf){
 const stripe=1.32,zebra=crossHalf+.72+stripe/2,outer=zebra+stripe/2;
 const line=outer+.58,stop=line+2.75;
 return {stripe,zebra,outer,line,stop,trim:outer+.34};
}
function runParts858(node,q,e,approachRun){
 const first={from:q,to:node,e,length:edgeLength830(q,node,e)||1};
 const rest=approachRun?.(node,q,e)||[];
 return [first,...rest].filter(a=>a?.from&&a?.to&&a.length>0);
}
function atDistance858(parts,distance,offset=0){
 let remaining=Math.max(0,distance);
 for(let i=0;i<parts.length;i++){
  const a=parts[i];if(remaining<=a.length+.0001||i===parts.length-1){
   const portion=Math.min(1,remaining/a.length);
   // Real arc length along a curved edge, not the Bézier parameter.
   let t=1-portion;
   if(a.e?.[4]?.spline830){
    const samples=[];let total=0,prev=curvePose830(a.from,a.to,a.e,1,0);samples.push([1,0]);
    for(let j=1;j<=48;j++){const u=1-j/48,p=curvePose830(a.from,a.to,a.e,u,0);total+=Math.hypot(p.x-prev.x,p.z-prev.z);samples.push([u,total]);prev=p;}
    const wanted=total*portion,k=samples.findIndex(v=>v[1]>=wanted);
    if(k>0){const [ta,da]=samples[k-1],[tb,db]=samples[k];t=ta+(tb-ta)*(wanted-da)/Math.max(.000001,db-da);}else t=k===0?1:0;
   }
   return {...curvePose830(a.from,a.to,a.e,t,offset),t,edgeFrom:key(a.from),edgeTo:key(a.to)};
  }
  remaining-=a.length;
 }
 return null;
}

function approachVector(node,q,e){
 const pose=curvePose830(q,node,e,1,0);
 return {x:-Math.sin(pose.heading),z:-Math.cos(pose.heading)};
}
function widthInfo(node,q,e,roadWidth,laneWidth,laneCount,canDrive,asphaltWidth){
 const width=e[3]||roadWidth(node),lw=Math.max(1,laneWidth(q)||3),oneWay=canDrive(q,node)!==canDrive(node,q);
 const suggested=Math.max(1,Math.floor(width/lw));
 const lanes=Math.max(oneWay?1:2,Math.round(Math.min(suggested,laneCount(q)||q.lanes||node.lanes||suggested)));
 const asphalt=Math.max(.3,Math.min(width-.12,asphaltWidth?.(q,node,e)??lanes*lw));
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
export function buildSignalPlan842(node,links,{roadWidth=()=>10,laneWidth=()=>3,laneCount=r=>r.lanes||2,canDrive=()=>true,surface=null,approachRun=null,crosswalkFor=null,asphaltWidth=null}={}){
 const arms=links.map(([q,e])=>{
  const outward=approachVector(node,q,e),info=widthInfo(node,q,e,roadWidth,laneWidth,laneCount,canDrive,asphaltWidth);
  return {q,e,outward,...info};
 });
 if(arms.length<3)return null;
 const approaches=[],used=[];
 const surfaceIndex=surface||edgeSurface857(arms.map(a=>[node,a.q,a.e[2],a.width,a.e[0]===key(node)||!a.e[4]?.spline830?a.e[4]:{...a.e[4],c1:a.e[4].c2,c2:a.e[4].c1}]),(a,b,w)=>arms.find(v=>v.q===b)?.asphalt||w-4);
 for(const a of arms){
  if(!canDrive(a.q,node))continue; // no head pointing at an outbound-only road
  const d=a.outward,axis=Math.abs(d.x)>=Math.abs(d.z)?'x':'z';
  const crossing=arms.filter(b=>b!==a&&Math.abs(dot(d,b.outward))<.89);
  const crossWidth=Math.max(...(crossing.length?crossing.map(b=>b.width):[a.width])),crossHalf=Math.max(.6,crossWidth/2-.40);
  const half=Math.max(.5,a.width/2-.40),parts=runParts858(node,a.q,a.e,approachRun),length=parts.reduce((n,v)=>n+v.length,0);
  const marks=roadMarkingDistances858(crossWidth/2);
  // When called by the renderer, use the exact crosswalk it actually painted.
  // On a tight approach, omit the stripe/line rather than paint over a junction.
  const cross=crosswalkFor?crosswalkFor(node,a.q,a.e):(length>=marks.stop+.18?{at:marks.zebra,stripe:marks.stripe}:null);
  const lineDist=cross?Math.abs(cross.at)+(cross.stripe||marks.stripe)/2+.58:crossWidth/2+.75;
  const line=length>=lineDist+.12?atDistance858(parts,lineDist,a.oneWay?0:a.asphalt*.25):null;
  const stop=atDistance858(parts,Math.min(length,Math.max(lineDist+2.75,crossWidth/2+2.75)),a.oneWay?0:a.asphalt*.25);
  const stopT=stop?.t??0;
  const m=signalMount857(node,d,crossHalf,half,a.asphalt,a.oneWay,surfaceIndex,used);if(m&&!m.shared)used.push(m.world);
  // Lens orientation follows the tangent looking OUT of the junction,
  // not the endpoint chord or a snapped cardinal direction.
  const angle=Math.atan2(d.x,d.z);
  approaches.push({fromKey:key(a.q),toKey:key(node),outward:d,axis,angle,group:0,stopT,stopEdgeFrom:stop?.edgeFrom||key(a.q),stopEdgeTo:stop?.edgeTo||key(node),
   pole:m?{x:m.x,z:m.z}:null,sharedMast857:!!m?.shared,reach:m?.reach??0,line:line?{x:line.x-node.x,z:line.z-node.z,heading:line.heading,width:Math.max(.3,a.asphalt*(a.oneWay?1:.5)-.18)}:null,width:a.width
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
export const stopEdgeKey858=(from,to)=>key(from)+'>'+key(to);
export function signalMarkerFor858(a){return {t:a.stopT,fromKey:a.fromKey,toKey:a.toKey};}
export function signalStopMarker842(registry,from,to,index=null){
 if(!from||!to)return null;const fk=key(from),tk=key(to);
 const match=a=>(a.stopEdgeFrom||a.fromKey)===fk&&(a.stopEdgeTo||a.toKey)===tk;
 if(index){const ref=index.get(stopEdgeKey858(from,to));if(!ref)return null;
  const a=registry.get(ref.toKey)?.byFrom?.get(ref.fromKey);return a&&match(a)?signalMarkerFor858(a):null;}
 const item=registry.get(tk),a=item?.byFrom?.get(fk);
 if(a&&match(a))return signalMarkerFor858(a);
 for(const v of registry.values())for(const a of v.byFrom?.values()||[])if(match(a))return signalMarkerFor858(a);
 return null;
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
   const p=pose(nodes[i-1],a,b,t,0),v={x:p.x,z:p.z,y:.16,road857:true};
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
   if(p.signal842||p.road857)out[out.length-1]={...prev,...(p.signal842?{signal842:p.signal842}:{}),...(p.road857?{road857:true}:{})};
   continue;
  }
  out.push(p);
 }
 return out;
}

// Coherent orthogonal urban development, independent of rendering and save storage.
// Road input: [[nodeA,nodeB,flow,width,metadata?], ...], finished surface roads only.
import {planRoadMetres,roadKey} from './road-metre.js?v=830';
import {createObstacleIndex,CONTRACTOR_RADIUS} from './contractor-auto.js?v=790';

const W=10, EPS=.001, MIN_LOT=10, MAX_BLOCK=350;
const near=(a,b)=>Math.abs(a-b)<=EPS;
const axis=(a,b)=>near(a.z,b.z)&&!near(a.x,b.x)?'x':near(a.x,b.x)&&!near(a.z,b.z)?'z':null;
const cross=a=>a==='x'?'z':'x';
const sorted=(a,b)=>a<b?[a,b]:[b,a];
const pos=(axis,n,c)=>axis==='x'?{x:n,z:c}:{x:c,z:n};
const key=p=>roadKey(p.x,p.z);
const rect=(a,b,width=W)=>({x:(a.x+b.x)/2,z:(a.z+b.z)/2,w:Math.abs(b.x-a.x)||(width),d:Math.abs(b.z-a.z)||(width)});
const minX=r=>r.x-r.w/2,maxX=r=>r.x+r.w/2,minZ=r=>r.z-r.d/2,maxZ=r=>r.z+r.d/2;
const overlap=(a,b)=>Math.abs(a.x-b.x)<(a.w+b.w)/2-EPS&&Math.abs(a.z-b.z)<(a.d+b.d)/2-EPS;
const mkRect=(x0,x1,z0,z1)=>({x:(x0+x1)/2,z:(z0+z1)/2,w:x1-x0,d:z1-z0});
const edgeId=(a,b)=>key(a)<key(b)?key(a)+'|'+key(b):key(b)+'|'+key(a);
const hash=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;};
const inRange=(p,c,b)=>Math.abs(p.x)<=b-W/2&&Math.abs(p.z)<=b-W/2&&Math.hypot(p.x-c.x,p.z-c.z)<=CONTRACTOR_RADIUS-W;
export const FRONT_TURN=Object.freeze({north:0,east:1,south:2,west:3});
export function isClassicalEdge(a,b,meta){
 return !!axis(a,b)&&!a.walkOnly&&!b.walkOnly&&!a.highway&&!b.highway&&!a.expressway&&!b.expressway&&
 !a.highway810&&!b.highway810&&!a.curve810&&!b.curve810&&
 !meta?.curve&&!meta?.spline&&!meta?.spline830&&!meta?.curve810&&!meta?.highway&&!meta?.highway810&&!meta?.expressway;
}
export function classicalEdges(edges){return edges.filter(([a,b,,w,m])=>w>0&&isClassicalEdge(a,b,m));}
export function alignedFrontages(edges){
 const groups=new Map();
 for(const [a,b,,w] of classicalEdges(edges)){
  const ax=axis(a,b),c=a[cross(ax)],k=ax+','+c;
  const g=groups.get(k)||{axis:ax,c,ranges:[]};const [lo,hi]=sorted(a[ax],b[ax]);g.ranges.push({lo,hi,w});groups.set(k,g);
 }
 const out=[];
 for(const {axis,c,ranges} of groups.values()){
  ranges.sort((a,b)=>a.lo-b.lo||a.hi-b.hi);
  let current=null;
  for(const r of ranges){
   if(!current||r.lo>current.hi+EPS){if(current)out.push(current);current={axis,c,lo:r.lo,hi:r.hi,width:r.w};}
   else {current.hi=Math.max(current.hi,r.hi);current.width=Math.max(current.width,r.w);}
  }if(current)out.push(current);
 }return out;
}
const pairs=(lines,ax,c)=>lines.filter(l=>l.axis===ax&&near(l.c,c));
function covered(lines,a,b){
 const ax=axis(a,b);if(!ax)return false;const [lo,hi]=sorted(a[ax],b[ax]);
 return pairs(lines,ax,a[cross(ax)]).some(l=>l.lo<=lo+EPS&&l.hi>=hi-EPS);
}
function mergeRoadParts(parts){
 const g=new Map();
 for(const r of parts){const ax=r.w>=r.d?'x':'z'; // parts shorter than road width need edge orientation from compiler; avoid ambiguity by merging only explicit axis.
  const k=(r.axis||ax)+':'+(r.axis==='z'||(!r.axis&&ax==='z')?r.x:r.z)+':'+(r.axis==='z'||(!r.axis&&ax==='z')?r.w:r.d);
  const a=g.get(k)||[];a.push(r);g.set(k,a);
 }
 const out=[];for(const a of g.values()){
  const ax=a[0].axis|| (a[0].w>=a[0].d?'x':'z');
  const horizontal=ax==='x';
  const lo=horizontal?minX:minZ,hi=horizontal?maxX:maxZ;
  a.sort((x,y)=>lo(x)-lo(y));let r={...a[0]};
  for(let i=1;i<a.length;i++){const q=a[i];if(lo(q)<=hi(r)+EPS){const f=lo(r),t=Math.max(hi(r),hi(q));r[horizontal?'x':'z']=(f+t)/2;r[horizontal?'w':'d']=t-f;}else{out.push(r);r={...q};}}out.push(r);
 }return out;
}
// A new leg connects at the old centerline, but its worksite starts outside existing asphalt.
// Remove the portions of the preview crossing completed perpendicular roads. The live old road
// remains driveable throughout construction; exact centerline graph attachment is unchanged.
function clipCompletedAsphalt(parts,lines){
 const out=[];
 for(const r of parts){
  const ax=r.axis,c=ax==='x'?r.z:r.x,off=cross(ax),lo=ax==='x'?minX(r):minZ(r),hi=ax==='x'?maxX(r):maxZ(r);
  const cuts=lines.filter(l=>l.axis===off&&l.lo<=c+EPS&&l.hi>=c-EPS&&l.c+l.width/2>lo&&l.c-l.width/2<hi)
   .map(l=>[Math.max(lo,l.c-l.width/2),Math.min(hi,l.c+l.width/2)]).sort((a,b)=>a[0]-b[0]);
  let at=lo;
  const push=(a,b)=>{if(b-a<=EPS)return;out.push({...r,[ax]:(a+b)/2,[ax==='x'?'w':'d']:b-a});};
  for(const [a,b] of cuts){if(a>at)push(at,a);at=Math.max(at,b);}
  if(hi>at)push(at,hi);
 }return out;
}
// V8.0 planner is used per straight arm, but existing sides are retained completely.
// Unhandled curved/elevated links are preserved, never silently dropped by the orthogonal compiler.
export function compileAlignedBlock(job, roadMap, existing, settings={lanes:2,laneW:3,side:2}){
 const edgeObjects=existing.flatMap(e=>{const a=roadMap.get(e[0]),b=roadMap.get(e[1]);return a&&b?[[a,b,e[2],e[3]||W,e[4]]]:[];});
 const lines=alignedFrontages(edgeObjects), p=job?.points;
 if(!p||p.length!==4||!covered(lines,p[0],p[3]))return null;
 const regular=[],protectedEdges=[];
 for(const e of existing){
  const a=roadMap.get(e[0]),b=roadMap.get(e[1]);
  (a&&b&&isClassicalEdge(a,b,e[4])?regular:protectedEdges).push(e);
 }
 const regularKeys=new Set(regular.flatMap(e=>[e[0],e[1]]));
 const roads=new Map([...roadMap].filter(([k])=>regularKeys.has(k))),nodes=new Map(),changed=new Set(),parts=[],added=[];
 let links=regular,metres=0;
 for(let i=1;i<4;i++){
  const a=p[i-1],b=p[i],ax=axis(a,b);
  if(!ax)return null;
  if(covered(lines,a,b))continue;
  const r=planRoadMetres(a,b,roads,links,W,0,false);
  if(r.blocked||!r.metres)return null;
  for(const n of r.nodes){
   const k=key(n),old=roadMap.get(k);
   // Never attach a conventional surface street to a protected-only endpoint.
   if(old&&!regularKeys.has(k)&&!roads.has(k))return null;
   if(!roads.has(k))roads.set(k,{...settings,...n,type:'road'});
   if(!old)nodes.set(k,n);
  }
  for(const k of r.changed)changed.add(k);
  metres+=r.metres;added.push(...r.added);parts.push(...r.parts.map(q=>({...q,axis:ax})));links=r.edges;
 }
 if(metres<=EPS)return null;
 // Node-to-node pieces are merged to continuous roadbed corridors for display.
 const roadParts810=clipCompletedAsphalt(mergeRoadParts(parts),lines);
 if(!roadParts810.length)return null;
 return {nodes:[...nodes.values()],changed:[...changed],added,parts,roadParts810,metres,edges:[...links,...protectedEdges],settings};
}
function lineDistance(l,c){return Math.hypot(Math.max(0,l.lo-c[l.axis],c[l.axis]-l.hi),l.c-c[cross(l.axis)]);}
function overlapLength(_,b,lo,hi){return Math.max(0,Math.min(b.hi,hi)-Math.max(b.lo,lo));}
const PROFILE_DEPTH=[64,72,90,110,56];
function makeJob(line,lo,hi,far,serial){
 const ax=line.axis,c=line.c;
 return {axis:ax,baseWidth:line.width,name:'連続街区',aligned810:true,points:[pos(ax,lo,c),pos(ax,lo,far),pos(ax,hi,far),pos(ax,hi,c)]};
}
// An aligned block extends existing crossing streets and reuses adjoining sides; only the missing
// surface-road segments are built. Candidate corners use actual network axes before fallback grid.
export function findAlignedBlock({company,edges,roadMap,existing,settings,lotBoxes=[],pendingBoxes=[],protectedRoadBoxes=[],bound=10000,serial=0,maxTries=260}){
 const lines=alignedFrontages(edges),land=createObstacleIndex([...lotBoxes,...pendingBoxes,...protectedRoadBoxes]);
 if(!lines.length)return null;
 const candidates=[],seen=new Set(),depthTarget=PROFILE_DEPTH[hash(Math.round(company.x/200)+','+Math.round(company.z/200))%PROFILE_DEPTH.length];
 // Existing closed blocks are completed urban land, not targets to subdivide again with
 // arbitrary extra roads. Expand along the boundary instead of inserting narrow parallel slivers.
 const occupiedBlocks=closedBlocks(edges);
 const occupiedIndex=createObstacleIndex(occupiedBlocks.map(b=>mkRect(b.minX,b.maxX,b.minZ,b.maxZ)));
 for(const line of lines.sort((a,b)=>lineDistance(a,company)-lineDistance(b,company)).slice(0,36)){
  const ax=line.axis,off=cross(ax),c=line.c;
  if(line.hi-line.lo<42||lineDistance(line,company)>CONTRACTOR_RADIUS-W)continue;
  const across=lines.filter(l=>l.axis===off&&l.c>=line.lo-EPS&&l.c<=line.hi+EPS&&l.lo<=c+EPS&&l.hi>=c-EPS);
  const anchors=[...new Set(across.map(l=>l.c))].filter(Number.isInteger);
  const actual=new Set(anchors),centers=[...new Set([line.lo,line.hi,...anchors])].filter(Number.isInteger);
  // Make the first district spacing stable on the local road grid rather than centering on the company every time.
  const widthTarget=depthTarget===110?110:64;
  for(let n=Math.ceil(line.lo/widthTarget)*widthTarget;n<=line.hi;n+=widthTarget)centers.push(n);
  const nearest=Math.round(company[ax]/widthTarget)*widthTarget;centers.push(nearest);
  for(const n of [...centers]){centers.push(n+widthTarget,n-widthTarget);}
  const candidatesAxis=[...new Set(centers)].filter(n=>n>=line.lo-EPS&&n<=line.hi+EPS&&Number.isInteger(n)).sort((a,b)=>a-b);
  for(let j=0;j<candidatesAxis.length;j++)for(let k=j+1;k<candidatesAxis.length;k++){
   const lo=candidatesAxis[j],hi=candidatesAxis[k],span=hi-lo;if(span>138)break;if(span<42)continue;
   // Existing unaligned crossings *within* the proposed frontage will produce a narrower face;
   // prefer one contiguous city block over skipping existing perpendicular streets.
   const internal=anchors.filter(n=>n>lo+EPS&&n<hi-EPS).length;
   for(const side of [-1,1]){
    const existingFar=lines.filter(l=>l.axis===ax&&side*(l.c-c)>=42&&side*(l.c-c)<=138&&l.hi>=lo&&l.lo<=hi).sort((a,b)=>Math.abs(a.c-c)-Math.abs(b.c-c));
    const fars=[...new Set([...existingFar.map(l=>l.c),c+side*depthTarget,c+side*72,c+side*56])].filter(Number.isInteger);
    for(const far of fars){
     const depth=Math.abs(far-c),sig=[ax,c,lo,hi,far].join(':');if(seen.has(sig))continue;seen.add(sig);
     const job=makeJob(line,lo,hi,far,serial);if(!job.points.every(p=>inRange(p,company,bound)))continue;
     const [d0,d1]=sorted(c,far);
     const district=ax==='x'?mkRect(lo,hi,d0,d1):mkRect(d0,d1,lo,hi);
     if(occupiedIndex.blocked(district))continue;
     // A parallel finished street within the proposed block (not its boundary) must be used
     // as the enclosing side, rather than cutting a new redundant avenue across its lots.
     if(lines.some(l=>l.axis===ax&&l.c>d0+EPS&&l.c<d1-EPS&&Math.min(hi,l.hi)-Math.max(lo,l.lo)>span*.35))continue;
     const existingSide=(n)=>pairs(lines,off,n).reduce((t,l)=>t+overlapLength(null,l,d0,d1),0);
     const shared=existingSide(lo)+existingSide(hi)+pairs(lines,ax,far).reduce((t,l)=>t+overlapLength(null,l,lo,hi),0);
     if(shared>=2*depth+span-EPS)continue;
     const joint=Number(actual.has(lo))+Number(actual.has(hi));
     const dist=Math.hypot((lo+hi)/2-company[ax],(c+far)/2-company[off]);
     // Nearby coherent rows win; existing junctions and shared roads are worth more than slight distance differences.
     const score=joint*160+shared*2.2-internal*130-Math.abs(span-widthTarget)*1.1-Math.abs(depth-depthTarget)*.8-dist*.65;
     candidates.push({job,score});
    }
   }
  }
 }
 candidates.sort((a,b)=>b.score-a.score);
 let tries=0;
 for(const {job} of candidates){
  if(++tries>maxTries)break;
  const plan=compileAlignedBlock(job,roadMap,existing,settings);if(!plan)continue;
  // Only new ground occupation is tested; previously built shared streets are kept as-is.
  if(plan.parts.some(r=>land.blocked(r)))continue;
  // Genuine perpendicular crossing is legal, but new bend corners may not intrude on lots.
  const cornerBoxes=job.points.slice(1,3).filter(p=>!roadMap.has(key(p))).map(p=>({x:p.x,z:p.z,w:W,d:W}));
  if(cornerBoxes.some(r=>land.blocked(r)))continue;
  return {...job,roadParts810:plan.roadParts810,cornerBoxes810:cornerBoxes,plannedMetres810:plan.metres};
 }
 return null;
}
export function validateAlignedBlock(job,company,{roadMap,existing,settings,lotBoxes=[],pendingBoxes=[],protectedRoadBoxes=[],bound=10000}){
 if(!job?.points?.every(p=>inRange(p,company,bound)))return false;
 const plan=compileAlignedBlock(job,roadMap,existing,settings);
 if(!plan||Math.abs(plan.metres-job.plannedMetres810)>EPS)return false;
 const sig=parts=>parts.map(p=>[p.x,p.z,p.w,p.d].join(',')).sort().join('|');
 if(sig(plan.roadParts810)!==sig(job.roadParts810||[]))return false;
 const footprint=createObstacleIndex([...lotBoxes,...pendingBoxes,...protectedRoadBoxes]);
 return plan.parts.every(r=>!footprint.blocked(r))&&(job.cornerBoxes810||[]).every(r=>!footprint.blocked(r));
}

const area=p=>p.reduce((s,q,i)=>{const n=p[(i+1)%p.length];return s+q.x*n.z-n.x*q.z;},0)/2;
function insidePolygon(x,z,p){
 let inside=false;
 for(let i=0,j=p.length-1;i<p.length;j=i++){
  const a=p[i],b=p[j];if((a.z>z)!==(b.z>z)&&x<(b.x-a.x)*(z-a.z)/(b.z-a.z)+a.x)inside=!inside;
 }return inside;
}
function segmentDistance(x,z,a,b){
 const dx=x-Math.max(Math.min(a.x,b.x),Math.min(Math.max(a.x,b.x),x));
 const dz=z-Math.max(Math.min(a.z,b.z),Math.min(Math.max(a.z,b.z),z));return Math.hypot(dx,dz);
}
function simplifyPolygon(poly){
 // Remove dead-end excursions and redundant collinear points; preserve actual street vertices.
 let changed=true,p=[...poly];
 while(changed&&p.length>=4){changed=false;
  for(let i=0;i<p.length;i++){
   const a=p[(i+p.length-1)%p.length],b=p[i],c=p[(i+1)%p.length];
   if(key(a)===key(c)){p.splice(i,1);const j=i%p.length;if(key(p[j])===key(p[(j+p.length-1)%p.length]))p.splice(j,1);changed=true;break;}
   if((near(a.x,b.x)&&near(b.x,c.x))||(near(a.z,b.z)&&near(b.z,c.z))){p.splice(i,1);changed=true;break;}
  }
 }return p;
}
function canonical(poly){const a=poly.map(key),out=a.map((_,i)=>a.slice(i).concat(a.slice(0,i)).join('|'));return out.sort()[0];}
export function closedBlocks(edges){
 const source=classicalEdges(edges),protectedSegments=edges.filter(([a,b,,w,m])=>!isClassicalEdge(a,b,m)),nodes=new Map(),links=new Map(),used=new Set(),blocks=[];
 for(const [a,b,flow,w] of source){
  const ka=key(a),kb=key(b);nodes.set(ka,a);nodes.set(kb,b);
  for(const [from,to] of [[a,b],[b,a]]){const k=key(from),m=links.get(k)||new Map();m.set(key(to),{to:key(to),w,angle:Math.atan2(to.z-from.z,to.x-from.x)});links.set(k,m);}
 }
 const sortedLinks=new Map([...links].map(([k,m])=>[k,[...m.values()].sort((a,b)=>a.angle-b.angle)]));
 for(const [ka,list] of sortedLinks)for(const e of list){
  const start=ka+'>'+e.to;if(used.has(start))continue;
  let u=ka,v=e.to,trail=[],raw=[],ok=false;
  for(let i=0;i<=source.length*2+4;i++){
   const id=u+'>'+v;if(used.has(id)){ok=id===start;break;}
   used.add(id);const a=nodes.get(u),b=nodes.get(v);
   trail.push({x:a.x,z:a.z});raw.push({a,b,width:links.get(u).get(v).w});
   const around=sortedLinks.get(v),incoming=around.findIndex(t=>t.to===u);if(incoming<0)break;
   const next=around[(incoming+around.length-1)%around.length].to;u=v;v=next;
  }
  const poly=simplifyPolygon(trail);
  if(!ok||poly.length<4||area(poly)<=EPS||new Set(poly.map(key)).size!==poly.length)continue;
  const minx=Math.min(...poly.map(p=>p.x)),maxx=Math.max(...poly.map(p=>p.x)),minz=Math.min(...poly.map(p=>p.z)),maxz=Math.max(...poly.map(p=>p.z));
  if(maxx-minx>MAX_BLOCK||maxz-minz>MAX_BLOCK||area(poly)<160)continue;
  // Any non-orthogonal / protected geometry crossing the face interior invalidates automatic lots there.
  const nearby=([a,b,,w,m])=>{
   const pts=[a,b,...[m?.c1,m?.c2].filter(q=>q&&Number.isFinite(q.x)&&Number.isFinite(q.z))];
   return Math.min(...pts.map(p=>p.x))<=maxx&&Math.max(...pts.map(p=>p.x))>=minx&&Math.min(...pts.map(p=>p.z))<=maxz&&Math.max(...pts.map(p=>p.z))>=minz;
  };
  if(protectedSegments.some(e=>nearby(e)&&segmentTouchesInterior(e[0],e[1],poly,e[4])))continue;
  const walls=poly.map((a,i)=>{
   const b=poly[(i+1)%poly.length],ax=axis(a,b),[lo,hi]=sorted(a[ax],b[ax]),off=cross(ax);
   const widths=raw.filter(r=>axis(r.a,r.b)===ax&&near(r.a[off],a[off])&&Math.min(r.a[ax],r.b[ax])<hi-EPS&&Math.max(r.a[ax],r.b[ax])>lo+EPS).map(r=>r.width);
   const width=widths.length?Math.max(...widths):W,dx=b.x-a.x,dz=b.z-a.z;
   // Positive-area face: inward normal is (-dz,dx).
   const side=ax==='x'?Math.sign(dx): -Math.sign(dz),front=ax==='x'?(side>0?'north':'south'):(side>0?'west':'east');
   const c=side>0?Math.ceil(a[off]+width/2-EPS):Math.floor(a[off]-width/2+EPS);
   return {a,b,axis:ax,width,lo,hi,side,front,c};
  });
  const id='block:'+canonical(poly),rectangular=poly.length===4&&Math.abs(area(poly)-(maxx-minx)*(maxz-minz))<EPS;
  const coord=front=>walls.find(w=>w.front===front)?.c;
  const interior=rectangular?mkRect(coord('west'),coord('east'),coord('north'),coord('south')):null;
  if(rectangular&&(interior.w<12||interior.d<12))continue;
  // A dangling street or disconnected network inside a bounded face is not buildable ground.
  const internalRoadBoxes=source.filter(e=>nearby(e)).filter(([a,b])=>
   segmentTouchesInterior(a,b,poly)&&!walls.some(w=>w.axis===axis(a,b)&&near(a[cross(w.axis)],w.a[cross(w.axis)])&&Math.min(a[w.axis],b[w.axis])>=w.lo-EPS&&Math.max(a[w.axis],b[w.axis])<=w.hi+EPS)
  ).map(([a,b,,w])=>rect(a,b,w));
  blocks.push({id,minX:minx,minZ:minz,maxX:maxx,maxZ:maxz,walls,interior,polygon:poly,rectangular,area:area(poly),internalRoadBoxes});
 }
 // A disconnected island inside another face creates an annulus, not two overlapping
 // ordinary blocks. Develop the island first; the enclosing hole needs a richer polygon model.
 return blocks.filter(b=>!blocks.some(q=>q!==b&&q.area<b.area&&q.minX>b.minX&&q.maxX<b.maxX&&q.minZ>b.minZ&&q.maxZ<b.maxZ&&q.polygon.every(p=>insidePolygon(p.x,p.z,b.polygon)&&b.walls.every(w=>segmentDistance(p.x,p.z,w.a,w.b)>EPS)))).sort((a,b)=>a.id.localeCompare(b.id));
}
function segmentTouchesInterior(a,b,poly,meta){
 const c1=meta?.c1,c2=meta?.c2,curve=c1&&c2&&Number.isFinite(c1.x)&&Number.isFinite(c2.x)&&Number.isFinite(c1.z)&&Number.isFinite(c2.z);
 const length=curve?Math.hypot(c1.x-a.x,c1.z-a.z)+Math.hypot(c2.x-c1.x,c2.z-c1.z)+Math.hypot(b.x-c2.x,b.z-c2.z):Math.hypot(a.x-b.x,a.z-b.z);
 const steps=Math.max(2,Math.min(4000,Math.ceil(length/2)));
 for(let i=1;i<steps;i++){const t=i/steps,u=1-t,x=curve?u*u*u*a.x+3*u*u*t*c1.x+3*u*t*t*c2.x+t*t*t*b.x:a.x+(b.x-a.x)*t,z=curve?u*u*u*a.z+3*u*u*t*c1.z+3*u*t*t*c2.z+t*t*t*b.z:a.z+(b.z-a.z)*t;
  if(insidePolygon(x,z,poly))return true;
 }return false;
}
// Split complete frontage into contiguous integer-width parcels; no tiny leftover sliver.
function splitSpan(length,target,min=MIN_LOT){
 if(length<min)return [];
 const count=Math.max(1,Math.min(Math.floor(length/min),Math.round(length/target))),base=Math.floor(length/count),extra=length%count;
 const widths=Array.from({length:count},(_,i)=>base+(i<extra?1:0));
 // Larger corner properties and naturally narrower inner-frontage lots, with integer conservation.
 if(count>=3&&base>=min+4){
  const cut=Math.min(4,base-min-1),a=Math.floor(count/2);
  widths[a]-=cut;widths[0]+=Math.ceil(cut/2);widths[count-1]+=Math.floor(cut/2);
 }
 return widths;
}
function frontOptions(block,q){
 const opts=[];
 for(const w of block.walls){
  const ax=w.axis,off=cross(ax),touch=w.side>0?(off==='x'?minX(q):minZ(q)):(off==='x'?maxX(q):maxZ(q));
  const lo=ax==='x'?minX(q):minZ(q),hi=ax==='x'?maxX(q):maxZ(q);
  if(near(touch,w.c)&&Math.min(hi,w.hi)-Math.max(lo,w.lo)>=Math.min(6,hi-lo)-EPS)opts.push(w.front);
 }
 return [...new Set(opts)];
}
function parcel(block,q,front,index){
 const opts=frontOptions(block,q);if(!opts.includes(front))return null;
 const frontWidths=Object.fromEntries(opts.map(f=>[f,Math.max(...block.walls.filter(w=>w.front===f).map(w=>w.width))]));
 return {...q,frontWidths,id:block.id+':'+[minX(q),minZ(q),q.w,q.d].join(','),blockId:block.id,front,frontOptions:opts,turn:FRONT_TURN[front],index};
}
function freeIntervals(lo,hi,blocked){
 let out=[],at=lo;
 for(const [a,b] of blocked.sort((a,b)=>a[0]-b[0])){
  if(b<=at)continue;if(a>at)out.push([at,Math.min(hi,a)]);at=Math.max(at,b);if(at>=hi)break;
 }if(at<hi)out.push([at,hi]);return out.filter(([a,b])=>b-a>=MIN_LOT);
}
function rectangularLots(block,obstacles,target,minDepth){
 const I=block.interior,x0=minX(I),x1=maxX(I),z0=minZ(I),z1=maxZ(I);
 const alongX=I.w>=I.d,lo=alongX?x0:z0,hi=alongX?x1:z1,offLo=alongX?z0:x0,offHi=alongX?z1:x1;
 const depth=offHi-offLo;
 const sep=depth>=minDepth*2?offLo+Math.floor(depth/2):null;
 const rows=sep===null?[{a:offLo,b:offHi,front:alongX?'north':'west'}]:[{a:offLo,b:sep,front:alongX?'north':'west'},{a:sep,b:offHi,front:alongX?'south':'east'}];
 const result=[];
 for(const row of rows){
  const blockRow=alongX?mkRect(lo,hi,row.a,row.b):mkRect(row.a,row.b,lo,hi);
  const occupied=obstacles.filter(b=>overlap(blockRow,b)).map(b=>[Math.max(lo,Math.floor(alongX?minX(b):minZ(b))),Math.min(hi,Math.ceil(alongX?maxX(b):maxZ(b)))]);
  for(const [s,e] of freeIntervals(lo,hi,occupied)){
   let at=s;
   for(const width of splitSpan(e-s,target)){
    const q=alongX?mkRect(at,at+width,row.a,row.b):mkRect(row.a,row.b,at,at+width);
    const lot=parcel(block,q,row.front,result.length);if(lot)result.push(lot);at+=width;
   }
  }
 }
 return result;
}
// For an orthogonal nonrectangular face, exact 1m cell availability, frontage-first.
// No parcel crosses a concave corner, road corridor, existing lot, or internal subdivision line.
function orthogonalLots(block,obstacles,target,minDepth){
 const X=Math.floor(block.minX),Z=Math.floor(block.minZ),W0=Math.ceil(block.maxX)-X,D=Math.ceil(block.maxZ)-Z;
 const cells=new Uint8Array(W0*D),oi=createObstacleIndex(obstacles);
 const at=(x,z)=>(z-Z)*W0+x-X;
 for(let z=Z;z<Z+D;z++)for(let x=X;x<X+W0;x++){
  if(!insidePolygon(x+.5,z+.5,block.polygon)||oi.blocked({x:x+.5,z:z+.5,w:1,d:1}))continue;
  if(block.walls.some(w=>segmentDistance(x+.5,z+.5,w.a,w.b)<w.width/2+.49))continue;
  cells[at(x,z)]=1;
 }
 const get=(x,z)=>x>=X&&x<X+W0&&z>=Z&&z<Z+D&&cells[at(x,z)]===1;
 const out=[];
 for(const wall of [...block.walls].sort((a,b)=>(b.hi-b.lo)-(a.hi-a.lo))){
  const horizontal=wall.axis==='x',side=wall.side,inward=side>0?wall.c:wall.c-1;
  const depthAt=n=>{let depth=0;while(depth<130){const off=inward+side*depth;if(!(horizontal?get(n,off):get(off,n)))break;depth++;}return depth;};
  const depths=[];for(let n=Math.ceil(wall.lo);n<Math.floor(wall.hi);n++)depths.push({n,depth:depthAt(n)});
  for(let i=0;i<depths.length;){
   if(depths[i].depth<minDepth){i++;continue;}
   let j=i+1;while(j<depths.length&&depths[j].depth>=minDepth)j++;
   const widths=splitSpan(j-i,target);let cur=i;
   for(const w of widths){
    const usable=Math.min(...depths.slice(cur,cur+w).map(r=>r.depth));
    // Preserve an opposing frontage row if the free span has enough room.
    const d=usable>=minDepth*2?Math.floor(usable/2):usable;
    const lo=depths[cur].n,hi=lo+w,off0=side>0?wall.c:wall.c-d,off1=off0+d;
    const q=horizontal?mkRect(lo,hi,off0,off1):mkRect(off0,off1,lo,hi);
    const lot=parcel(block,q,wall.front,out.length);
    if(lot){
     out.push(lot);
     for(let z=Math.round(minZ(q));z<maxZ(q);z++)for(let x=Math.round(minX(q));x<maxX(q);x++)cells[at(x,z)]=2;
    }cur+=w;
   }i=j;
  }
 }
 return out;
}
export function subdivideBlock(block,obstacles=[],options={}){
 const box=mkRect(block.minX,block.maxX,block.minZ,block.maxZ);
 obstacles=[...obstacles,...(block.internalRoadBoxes||[])].filter(b=>overlap(box,b));
 const target=Math.max(12,Math.min(32,options.targetFrontage||[15,18,21,24][hash(block.id)%4])),minDepth=options.minDepth||14;
 const plots=block.rectangular?rectangularLots(block,obstacles,target,minDepth):orthogonalLots(block,obstacles,target,minDepth);
 // Final invariant catches both subtle geometry bugs and off-grid prior lots.
 const checked=[],index=createObstacleIndex(obstacles);
 for(const p of plots){if(p.w<7||p.d<7||index.blocked(p))continue;index.add(p);checked.push(p);}
 return checked;
}

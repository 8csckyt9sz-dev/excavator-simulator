// Inspired by Kyoto's street grid, Manhattan's long blocks, and Barcelona's
// square blocks (not a copy of those real-world street maps).
import {planRoadMetres,roadKey} from './road-metre.js?v=830';
import {createObstacleIndex,CONTRACTOR_RADIUS} from './contractor-auto.js?v=790';
export const BLOCK_PROFILES=Object.freeze([
 {name:'田の字街区',width:64,depth:70},
 {name:'長方形街区',width:92,depth:58},
 {name:'大きな正方形街区',width:112,depth:112},
 {name:'住宅街区',width:58,depth:52},
 {name:'複合街区',width:78,depth:94}
]);
const W=10;
const inRange=(p,c,b)=>Math.abs(p.x)<=b-W/2&&Math.abs(p.z)<=b-W/2&&Math.hypot(p.x-c.x,p.z-c.z)<=CONTRACTOR_RADIUS-W;
const pos=(axis,n,cross)=>axis==='x'?{x:n,z:cross}:{x:cross,z:n};
const rectangle=(a,b,width=W)=>({x:(a.x+b.x)/2,z:(a.z+b.z)/2,w:a.x===b.x?width:Math.abs(a.x-b.x),d:a.z===b.z?width:Math.abs(a.z-b.z)});
export function mergeFrontages(edges){
 const groups=new Map();
 for(const [a,b,,width] of edges){
  const axis=a.z===b.z?'x':a.x===b.x?'z':null;if(!axis)continue;
  const c=axis==='x'?a.z:a.x,key=[axis,c,width].join(',');
  const group=groups.get(key)||{axis,c,width,ranges:[]};group.ranges.push([Math.min(a[axis],b[axis]),Math.max(a[axis],b[axis])]);groups.set(key,group);
 }
 const out=[];
 for(const {axis,c,width,ranges} of groups.values()){
  ranges.sort((a,b)=>a[0]-b[0]);let lo=null,hi=null;
  for(const [l,h] of ranges){if(lo===null){lo=l;hi=h;}else if(l<=hi+.001){hi=Math.max(hi,h);}else{out.push({axis,c,width,lo,hi});lo=l;hi=h;}}
  if(lo!==null)out.push({axis,c,width,lo,hi});
 }
 return out;
}
export function blockCorridors(job){
 const [a,b,c,d]=job.points,baseWidth=job.baseWidth,dir=job.axis==='x'?'z':'x',sign=Math.sign(b[dir]-a[dir]);
 const p={...a,[dir]:a[dir]+sign*baseWidth/2},q={...d,[dir]:d[dir]+sign*baseWidth/2};
 // Outside the intentional attachment to the existing base road.
 return [rectangle(p,b),rectangle(b,c),rectangle(c,q),
   {x:b.x,z:b.z,w:W,d:W},{x:c.x,z:c.z,w:W,d:W}];
}
export function validateBlock(job,company,bounds,landIndex,roadIndex){
 if(!job?.points?.every(p=>inRange(p,company,bounds)))return false;
 const all=[rectangle(job.points[0],job.points[1]),rectangle(job.points[1],job.points[2]),rectangle(job.points[2],job.points[3]),...blockCorridors(job).slice(-2)];
 return all.every(r=>!landIndex.blocked(r))&&blockCorridors(job).every(r=>!roadIndex.blocked(r));
}
export function findBlock({company,edges,lotBoxes,roadBoxes,bound=10000,serial=0,maxTries=1000}){
 const land=createObstacleIndex(lotBoxes),roads=createObstacleIndex(roadBoxes),lines=mergeFrontages(edges);
 const distance=l=>Math.hypot(Math.max(0,l.lo-company[l.axis],company[l.axis]-l.hi),l.c-company[l.axis==='x'?'z':'x']);
 lines.sort((a,b)=>distance(a)-distance(b));let tries=0;
 for(const line of lines){
  const {axis,c,width,lo,hi}=line;
  for(let i=0;i<BLOCK_PROFILES.length;i++){
   const profile=BLOCK_PROFILES[(serial+i)%BLOCK_PROFILES.length];
   const span=profile.width,depth=profile.depth;if(hi-lo<span+2)continue;
   let center=Math.max(lo+span/2+1,Math.min(hi-span/2-1,company[axis])),min=Math.ceil(lo+1),max=Math.floor(hi-span-1);
   const start=Math.max(min,Math.min(max,Math.round(center-span/2)));
   const preferred=(serial+Math.floor(c))%2===0?1:-1;
   const offsets=[0];for(let d=10;d<=Math.max(start-min,max-start);d+=10)offsets.push(d,-d);
   offsets.push(min-start,max-start);
   for(const offset of offsets){
    const p=start+offset;if(p<min||p>max)continue;
    for(const side of [preferred,-preferred]){
     if(++tries>maxTries)return null;
     const job={axis,baseWidth:width,name:profile.name,points:[pos(axis,p,c),pos(axis,p,c+depth*side),pos(axis,p+span,c+depth*side),pos(axis,p+span,c)]};
     if(validateBlock(job,company,bound,land,roads))return job;
    }
   }
  }
 }
 return null;
}
export function baseRoadExists(job,edges){
 const a=job.points[0],b=job.points[3],axis=job.axis,cross=axis==='x'?'z':'x';
 return mergeFrontages(edges).some(l=>l.axis===axis&&l.c===a[cross]&&l.lo<=Math.min(a[axis],b[axis])&&l.hi>=Math.max(a[axis],b[axis]));
}
export function compileBlock(job,roadMap,existing,settings){
 const segments=existing.flatMap(e=>{const a=roadMap.get(e[0]),b=roadMap.get(e[1]);return a&&b?[[a,b,e[2],e[3]||W]]:[];});
 if(!baseRoadExists(job,segments))return null;
 const roads=new Map(roadMap),nodes=new Map(),changed=new Set(),added=[],parts=[];let edges=existing,metres=0;
 for(let i=1;i<job.points.length;i++){
  const r=planRoadMetres(job.points[i-1],job.points[i],roads,edges,W,0,false);
  if(r.blocked||!r.metres)return null;
  for(const p of r.nodes){const k=roadKey(p.x,p.z);if(!roads.has(k))roads.set(k,{...settings,...p,type:'road'});if(!roadMap.has(k))nodes.set(k,p);}
  for(const k of r.changed)changed.add(k);
  metres+=r.metres;added.push(...r.added);parts.push(...r.parts);edges=r.edges;
 }
 return {nodes:[...nodes.values()],changed:[...changed],added,parts,metres,edges,settings};
}

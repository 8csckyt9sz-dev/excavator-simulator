import {splineEdge830,splineConflict830,edgeParts830,edgeLength830} from './spline-roads.js?v=830';
// Metric position is independent of the decorative segment length and legacy lattice.
export const roadMetre=n=>Math.round(n);
export const roadKey=(x,z)=>x+','+z;
const pos=k=>{const [x,z]=k.split(',').map(Number);return {x,z};};
const same=(a,b)=>a.x===b.x&&a.z===b.z;
const axis=(a,b)=>a.z===b.z?'x':a.x===b.x?'z':null;
const cross=a=>a==='x'?'z':'x';
const between=(n,a,b)=>n>=Math.min(a,b)&&n<=Math.max(a,b);
const inside=(p,a,b)=>axis(a,b)==='x'?a.z===p.z&&between(p.x,a.x,b.x):a.x===p.x&&between(p.z,a.z,b.z);
const ek=(a,b)=>a<b?a+'|'+b:b+'|'+a;
const point=(a,m,c)=>a==='x'?{x:m,z:c}:{x:c,z:m};
const geometry=(a,b,width)=>{
 const horizontal=a.z===b.z;
 return {x:(a.x+b.x)*.5,z:(a.z+b.z)*.5,w:horizontal?Math.abs(b.x-a.x):width,d:horizontal?width:Math.abs(b.z-a.z)};
};
export function legacyRoadEdges(roads,step,width){
 const out=[];
 for(const [k,r] of roads)for(const [dx,dz] of [[step,0],[0,step]]){
  const p=roadKey(r.x+dx,r.z+dz),other=roads.get(p);
  if(other)out.push([k,p,null,Math.max(width(r),width(other))]);
 }
 return out;
}
export function indexRoadEdges(edges,roads){
 const links=new Map(),pairs=new Map();
 for(const e of edges){const [a,b]=e;if(!roads.has(a)||!roads.has(b)||a===b)continue;
  if(!links.has(a))links.set(a,[]);
  if(!links.has(b))links.set(b,[]);
  links.get(a).push([roads.get(b),e]);links.get(b).push([roads.get(a),e]);pairs.set(ek(a,b),e);
 }
 return {links,pairs};
}
export function driveRoadEdge(ix,a,b,legacyRule){
 if(!a||!b||a.walkOnly||b.walkOnly)return false;
 const k=roadKey(a.x,a.z),l=roadKey(b.x,b.z),e=ix.pairs.get(ek(k,l));
 if(!e)return false;
 return e[2]==null?legacyRule(a,b):e[2]===0||(e[2]>0?e[0]:e[1])===k;
}
export function currentRoadArms(node,neighbors,width){
 if(!neighbors.length)return [];
 return neighbors.map(([q,e])=>{
  if(splineEdge830(node,q,e)){
   const f=e[0]===roadKey(node.x,node.z),a=f?node:q,b=f?q:node;
   const p=edgeParts830(a,b,e,f?0:.5,f?.5:1),r=roadCollisionBox(p,node,width);
   return {...r,axis:'curve',sign:1,len:edgeLength830(a,b,e)/2,width:e[3]||width};
  }
  const axis0=axis(node,q),len=Math.abs(q[axis0]-node[axis0])*.5,w=e[3]||width,dir=Math.sign(q[axis0]-node[axis0]);
  return {axis:axis0,sign:dir,len,width:w,x:node.x+(axis0==='x'?dir*len*.5:0),z:node.z+(axis0==='z'?dir*len*.5:0),
   w:axis0==='x'?len:w,d:axis0==='z'?len:w};
 });
}
export function roadCollisionBox(arms,node,width){
 if(!arms.length)return {x:node.x,z:node.z,w:width,d:width};
 let l=Infinity,r=-Infinity,t=Infinity,b=-Infinity;
 for(const a of arms){l=Math.min(l,a.x-a.w/2);r=Math.max(r,a.x+a.w/2);t=Math.min(t,a.z-a.d/2);b=Math.max(b,a.z+a.d/2);}
 return {x:(l+r)*.5,z:(t+b)*.5,w:r-l,d:b-t};
}
export function planRoadMetres(a,b,roads,existing,width,flow=0,extendEndpoints=true){
 const w=width;
 let arms=same(a,b)?[]:a.x===b.x||a.z===b.z?[[a,b]]:[[a,{x:b.x,z:a.z}],[{x:b.x,z:a.z},b]];
 if(!arms.length)return {parts:[],nodes:[],edges:existing,metres:0,blocked:false,changed:[]};
 if(arms.some(([p,q])=>splineConflict830(p,q,roads,existing,width)))return {parts:[],nodes:[],edges:existing,metres:0,blocked:true,changed:[]};
 const edges=existing.flatMap(e=>{
  const pa=roads.get(e[0]),pb=roads.get(e[1]);
  return pa&&pb&&axis(pa,pb)&&!splineEdge830(pa,pb,e)?[{a:pa,b:pb,e,cut:new Map()}]:[];
 });
 // If the tap is on the asphalt but short of its centreline, finish the short connector inside the old road.
 const extend=(p,other)=>{
  const run=axis(p,other),along=cross(run), candidates=[];
  for(const e of edges){
   if(axis(e.a,e.b)!==along||!between(p[along],e.a[along],e.b[along]))continue;
   const delta=e.a[run]-p[run];
   if(delta===0||delta*(p[run]-other[run])<=0||Math.abs(delta)>(e.e[3]||w)/2+.11)continue;
   candidates.push({gap:Math.abs(delta),p:{...p,[run]:e.a[run]}});
  }
  candidates.sort((a,b)=>a.gap-b.gap);return candidates[0]?.p||p;
 };
 if(extendEndpoints)arms=arms.map(([p,q],i)=>[i===0?extend(p,q):p,i===arms.length-1?extend(q,p):q]);
 const nodeRefs=new Map(),added=[],parts=[],byPair=new Set(),changed=new Set();let blocked=false,metres=0;
 const use=(p,base=null)=>{const k=roadKey(p.x,p.z);if(!roads.has(k)&&!nodeRefs.has(k))nodeRefs.set(k,{x:p.x,z:p.z,base});return k;};
 for(const [p,q] of arms){
  const dir=axis(p,q),off=cross(dir),line=p[off],lo=Math.min(p[dir],q[dir]),hi=Math.max(p[dir],q[dir]),cuts=new Set([lo,hi]),covers=[];
  for(const r of roads.values())if(r[off]===line&&between(r[dir],lo,hi))cuts.add(r[dir]);
  for(const o of edges){
   const oa=axis(o.a,o.b);
   if(oa===dir){
    const x0=Math.max(lo,Math.min(o.a[dir],o.b[dir])),x1=Math.min(hi,Math.max(o.a[dir],o.b[dir]));
    if(o.a[off]!==line){
     if(x1-x0>.01&&Math.abs(o.a[off]-line)<(w+(o.e[3]||w))*.5-.10)blocked=true;
     continue;
    }
    if(x1<x0)continue;
    for(const c of [x0,x1]){const v=point(dir,c,line);cuts.add(c);o.cut.set(roadKey(v.x,v.z),v);use(v,o.a);}
    if(x1>x0)covers.push([x0,x1]);
   }else if(between(o.a[dir],lo,hi)&&between(line,o.a[off],o.b[off])){
    const v=point(dir,o.a[dir],line);
    cuts.add(v[dir]);o.cut.set(roadKey(v.x,v.z),v);use(v,o.a);
   }
  }
  let marks=[...cuts].sort((a,b)=>a-b);
  const order=Math.sign(q[dir]-p[dir]);
  for(let i=1;i<marks.length;i++){
   const l=marks[i-1],h=marks[i];
   if(covers.some(([a,b])=>a<=l&&h<=b))continue;
   for(let u=l;u<h;){
    const v=Math.min(h,u+10),x=point(dir,u,line),y=point(dir,v,line);
    const ka=use(order<0?y:x),kb=use(order<0?x:y),sig=ek(ka,kb);
    if(!byPair.has(sig)){
     byPair.add(sig);added.push([ka,kb,flow,w]);changed.add(ka);changed.add(kb);parts.push(geometry(x,y,w));metres+=v-u;
    }
    u=v;
   }
  }
 }
 if(!metres)return {parts:[],nodes:[],edges:existing,metres:0,blocked,changed:[]};
 const merged=existing.filter(e=>{const a=roads.get(e[0]),b=roads.get(e[1]);return a&&b&&splineEdge830(a,b,e)});
 for(const o of edges){
  if(!o.cut.size){merged.push(o.e);continue;}
  const dir=axis(o.a,o.b),sign=Math.sign(o.b[dir]-o.a[dir]),pa=o.e[0],pb=o.e[1];
  const points=[o.a,...o.cut.values(),o.b].sort((a,b)=>(a[dir]-b[dir])*sign);
  let k=pa;
  for(const p of points){
   const l=roadKey(p.x,p.z);if(l===k)continue;
   use(p,o.a);merged.push([k,l,o.e[2],o.e[3],...o.e.slice(4)]);changed.add(k);changed.add(l);k=l;
  }
  if(k!==pb)throw Error('Road link split did not reach its saved end');
 }
 const unique=new Map([...merged,...added].map(e=>[ek(e[0],e[1]),e]));
 return {parts,nodes:[...nodeRefs.values()],edges:[...unique.values()],added,metres,blocked,changed:[...changed]};
}

// Spline roads v8.3. Geometry and graph share the same cubic centreline.
const EPS=1e-7,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>({x:a.x+(b.x-a.x)*t,z:a.z+(b.z-a.z)*t}),sub=(a,b)=>({x:a.x-b.x,z:a.z-b.z}),dot=(a,b)=>a.x*b.x+a.z*b.z,cross=(a,b)=>a.x*b.z-a.z*b.x,L=v=>Math.hypot(v.x,v.z),dist=(a,b)=>L(sub(a,b));
const q=n=>Math.round(n*1e4)/1e4;
const qp=p=>({x:q(p.x),z:q(p.z)});
const k=p=>q(p.x)+','+q(p.z);
const pair=(a,b)=>a<b?a+'|'+b:b+'|'+a;
export const splineEdge830=(a,b,e)=>!!e?.[4]?.spline830||a?.x!==b?.x&&a?.z!==b?.z;
export function roadCubic830(a,b,e=null){
 const m=e&&e[4],p=[a,m?.c1||mix(a,b,1/3),m?.c2||mix(a,b,2/3),b];
 return p.map(({x,z})=>({x,z}));
}
export const cubicPoint830=(p,t)=>{
 const u=1-t;
 return {x:u*u*u*p[0].x+3*u*u*t*p[1].x+3*u*t*t*p[2].x+t*t*t*p[3].x,z:u*u*u*p[0].z+3*u*u*t*p[1].z+3*u*t*t*p[2].z+t*t*t*p[3].z};
};
const cubicDerivative=(p,t)=>{
 const u=1-t,a=sub(p[1],p[0]),b=sub(p[2],p[1]),c=sub(p[3],p[2]);
 return {x:3*(u*u*a.x+2*u*t*b.x+t*t*c.x),z:3*(u*u*a.z+2*u*t*b.z+t*t*c.z)};
};
export function cubicTangent830(p,t){
 let d=cubicDerivative(p,t);if(L(d)<EPS)d=sub(cubicPoint830(p,Math.min(1,t+.01)),cubicPoint830(p,Math.max(0,t-.01)));
 let n=L(d)||1;return {x:d.x/n,z:d.z/n};
}
function split(p,t){const a=mix(p[0],p[1],t),b=mix(p[1],p[2],t),c=mix(p[2],p[3],t),d=mix(a,b,t),e=mix(b,c,t),f=mix(d,e,t);return [[p[0],a,d,f],[f,e,c,p[3]]];}
function portion(p,a,b){if(a<=EPS&&b>=1-EPS)return p;return split(split(p,b)[0],b>EPS?a/b:0)[1];}
function controlLength(p){return dist(p[0],p[1])+dist(p[1],p[2])+dist(p[2],p[3]);}
// Recursive subdivision controls both chord length and geometric error.
// Straight links get regular spacing, wide curves add extra geometry.
export function cubicSamples830(p,from=0,to=1,maxStep=2){
 if(to<from)return cubicSamples830(p,to,from,maxStep).reverse().map(s=>({...s,dx:-s.dx,dz:-s.dz}));
 const result=[{...cubicPoint830(p,from),t:from}];
 function step(a,b,r,depth){const chord=dist(r[0],r[3]);
  if(depth>=20||(chord<=maxStep&&controlLength(r)-chord<=.006)){
   result.push({...r[3],t:b});return;
  }
  const m=(a+b)/2,[l,h]=split(r,.5);step(a,m,l,depth+1);step(m,b,h,depth+1);
 }
 step(from,to,portion(p,from,to),0);
 let length=0;
 for(let i=0;i<result.length;i++){const s=result[i],t=cubicTangent830(p,s.t);s.dx=t.x;s.dz=t.z;if(i)length+=dist(result[i-1],s);s.length=length;}
 return result;
}
export const cubicLength830=(p)=>cubicSamples830(p,0,1,2).at(-1).length;
const arcCache830=new WeakMap();
function edgeArc830(a,b,e){
 const forward=e?.[0]===k(a)||!e,p=forward?roadCubic830(a,b,e):roadCubic830(b,a,e);
 let arc=e&&arcCache830.get(e);
 if(!arc){const samples=cubicSamples830(p,0,1,.8);arc={p,samples,length:samples.at(-1).length};if(e)arcCache830.set(e,arc);}
 return {...arc,forward};
}
export const edgeLength830=(a,b,e)=>splineEdge830(a,b,e)?edgeArc830(a,b,e).length:dist(a,b);
export function curvePose830(a,b,e,t,offset=0){
 // Convert distance fraction to Bezier parameter using the shared arc table.
 const {p,samples,length,forward}=edgeArc830(a,b,e);
 const target=clamp(forward?t:1-t,0,1)*length;
 let l=0,r=samples.length-1;
 while(r-l>1){const m=(l+r)>>1;if(samples[m].length<target)l=m;else r=m;}
 const a0=samples[l],a1=samples[r],ratio=(target-a0.length)/(a1.length-a0.length||1),u=a0.t+(a1.t-a0.t)*ratio;
 const pos=cubicPoint830(p,u),t0=cubicTangent830(p,u),sg=forward?1:-1,dx=t0.x*sg,dz=t0.z*sg;
 return {x:pos.x+dz*offset,z:pos.z-dx*offset,heading:Math.atan2(dx,dz)};
}
function closestOnSegment(p,a,b){const d=sub(b,a),t=clamp(dot(sub(p,a),d)/(dot(d,d)||1),0,1),point=mix(a,b,t);return {t,point,d:dist(p,point)};}
export function projectCurve830(p,c){
 const samples=cubicSamples830(c,0,1,3);
 let best={d:Infinity,t:0};
 for(let i=1;i<samples.length;i++){
  const a=samples[i-1],b=samples[i],r=closestOnSegment(p,a,b);
  if(r.d<best.d)best={d:r.d,t:a.t+(b.t-a.t)*r.t};
 }
 // Golden-section refinement local to the candidate.
 const eps=Math.min(.1,6/(controlLength(c)||1));let l=Math.max(0,best.t-eps),h=Math.min(1,best.t+eps);
 for(let i=0;i<28;i++){const a=l+(h-l)*.381966,b=l+(h-l)*.618034;if(dist(p,cubicPoint830(c,a))<dist(p,cubicPoint830(c,b)))h=b;else l=a;}
 const t=(l+h)/2;const ends=[0,t,1].map(t=>({t,point:cubicPoint830(c,t)})).map(r=>({...r,d:dist(r.point,p)})).sort((a,b)=>a.d-b.d);return ends[0];
}
export function snapRoad830(p,edges,tol=0){
 let best=null;
 for(const [a,b,flow,w,meta] of edges){
  const x0=Math.min(a.x,b.x,meta?.c1?.x??a.x,meta?.c2?.x??b.x),x1=Math.max(a.x,b.x,meta?.c1?.x??a.x,meta?.c2?.x??b.x);
  const z0=Math.min(a.z,b.z,meta?.c1?.z??a.z,meta?.c2?.z??b.z),z1=Math.max(a.z,b.z,meta?.c1?.z??a.z,meta?.c2?.z??b.z),r=(w||10)/2+.45+tol;
  if(p.x<x0-r||p.x>x1+r||p.z<z0-r||p.z>z1+r)continue;
  const e=[k(a),k(b),flow,w,meta],res=projectCurve830(p,roadCubic830(a,b,e));
  if(res.d>r||best&&best.d<=res.d)continue;
  let pt,t=res.t;
  // Orthogonal streets retain the existing one-metre centreline anchor.
  if(!splineEdge830(a,b,e)){const axis=a.x===b.x?'z':'x';pt={...a};pt[axis]=clamp(Math.round(res.point[axis]),Math.min(a[axis],b[axis]),Math.max(a[axis],b[axis]));t=dist(a,pt)/(dist(a,b)||1);}
  else pt=qp(res.point);
  // Merge with a real graph vertex if it would otherwise create a tiny stub.
  if(dist(pt,a)<.45){pt={x:a.x,z:a.z};t=0;}else if(dist(pt,b)<.45){pt={x:b.x,z:b.z};t=1;}
  best={...pt,snap830:{pair:pair(k(a),k(b)),t},d:res.d};
 }
 if(best){delete best.d;return best;}
 return {x:Math.round(p.x),z:Math.round(p.z)};
}
export function segmentBox830(a,b,width){
 const span=dist(a,b),dx=(b.x-a.x)/(span||1),dz=(b.z-a.z)/(span||1);
 return {x:(a.x+b.x)/2,z:(a.z+b.z)/2,w:Math.abs(dx)*span+Math.abs(dz)*width,d:Math.abs(dz)*span+Math.abs(dx)*width,
  obb:{heading:Math.atan2(dx,dz),span,width}};
}
export function edgeParts830(a,b,e,from=0,to=1,maxStep=2){
 const p=roadCubic830(a,b,e),s=cubicSamples830(p,from,to,maxStep),out=[];
 for(let i=1;i<s.length;i++)if(dist(s[i-1],s[i])>.00001)out.push(segmentBox830(s[i-1],s[i],e?.[3]||10));
 return out;
}
// Exact rectangle-vs-oriented rectangle SAT; the broadphase box never reserves
// fictional triangular land alongside a diagonal carriageway.
export function intersectsBox830(x,z,w,d,b,tol=.08){
 if(Math.abs(x-b.x)>=(w+b.w)/2-tol||Math.abs(z-b.z)>=(d+b.d)/2-tol)return false;
 if(!b.obb)return true;
 const {heading,span,width}=b.obb,dx=Math.sin(heading),dz=Math.cos(heading),px=x-b.x,pz=z-b.z;
 return Math.abs(px*dx+pz*dz)<span/2+(Math.abs(dx)*w+Math.abs(dz)*d)/2-tol&&
  Math.abs(px*dz-pz*dx)<width/2+(Math.abs(dz)*w+Math.abs(dx)*d)/2-tol;
}
function lineHit(a,b,c,d){
 const v=sub(b,a),w=sub(d,c),det=cross(v,w),u=sub(c,a);
 if(Math.abs(det)<1e-8)return null;
 const t=cross(u,w)/det,s=cross(u,v)/det;
 return t>=-1e-6&&t<=1+1e-6&&s>=-1e-6&&s<=1+1e-6?{t:clamp(t,0,1),s:clamp(s,0,1)}:null;
}
function refineHit(p,r,t,s){
 for(let i=0;i<8;i++){
  const v=cubicDerivative(p,t),w=cubicDerivative(r,s),err=sub(cubicPoint830(r,s),cubicPoint830(p,t)),det=cross(v,w);
  if(L(err)<.00001||Math.abs(det)<EPS)break;
  t=clamp(t+cross(err,w)/det,0,1);s=clamp(s+cross(err,v)/det,0,1);
 }
 return {t,s,a:cubicPoint830(p,t),b:cubicPoint830(r,s)};
}
const crossingDistance=(a,b,c,d)=>{
 const hit=lineHit(a,b,c,d);if(hit)return 0;
 return Math.min(closestOnSegment(a,c,d).d,closestOnSegment(b,c,d).d,closestOnSegment(c,a,b).d,closestOnSegment(d,a,b).d);
};
function boundsOverlap(a,b,pad=0){return Math.abs(a.x-b.x)<=(a.w+b.w)/2+pad&&Math.abs(a.z-b.z)<=(a.d+b.d)/2+pad;}
const box=p=>{const xs=p.map(v=>v.x),zs=p.map(v=>v.z),l=Math.min(...xs),r=Math.max(...xs),t=Math.min(...zs),b=Math.max(...zs);return {x:(l+r)/2,z:(t+b)/2,w:r-l,d:b-t};};
const roadCurve=(a,b,control)=>control?[a,mix(a,control,2/3),mix(b,control,2/3),b]:roadCubic830(a,b);
function invalidCurve(p,width){
 if(dist(p[0],p[3])<Math.max(3,width*.25)||controlLength(p)>4500)return true;
 // Impossible inner shoulder on a tight bend: no cusps, loops or
 // self-intersecting pavement. The curvature radius must exceed half width.
 for(let i=0;i<=80;i++){
  const t=i/80,v=cubicDerivative(p,t),speed=L(v);
  if(speed<.001)return true;
  const dt=.001,deriv=sub(cubicDerivative(p,Math.min(1,t+dt)),cubicDerivative(p,Math.max(0,t-dt))),span=Math.min(1,t+dt)-Math.max(0,t-dt);
  const cur=Math.abs(cross(v,{x:deriv.x/span,z:deriv.z/span}))/speed**3;
  if(cur>1/Math.max(3,width*.68))return true;
 }
 return false;
}
function oldCurveMeta(e,p){
 const m=e?.[4];
 if(m?.spline830||p[0].x!==p[3].x&&p[0].z!==p[3].z)return {...m,spline830:true,c1:qp(p[1]),c2:qp(p[2])};
 return m;
}
function resultEmpty(existing,blocked=false,reason=''){return {parts:[],nodes:[],edges:existing,added:[],metres:0,blocked,changed:[],reason,spline830:true};}
export function planSpline830(start,end,roads,existing,width,flow=0,control=null,settings=null){
 const a=qp(start),b=qp(end),p=roadCurve(a,b,control&&qp(control));
 if(k(a)===k(b))return resultEmpty(existing);
 if(invalidCurve(p,width))return resultEmpty(existing,true,'曲線が急すぎるか、区間が長すぎます');
 const news=cubicSamples830(p,0,1,2),total=news.at(-1).length,pBox=box(p),old=[],cuts=[{t:0,p:a},{t:1,p:b}],crossings=[];
 const pushCut=(arr,t,v)=>{if(arr.some(r=>Math.abs(r.t-t)<1e-6||dist(r.p,v)<.002))return;arr.push({t,p:v});};
 // Clip a coarse set of old roads first, then check the same cubic used by rendering.
 for(const e of existing){
  const x=roads.get(e[0]),y=roads.get(e[1]);if(!x||!y)continue;
  const c=roadCubic830(x,y,e),bw=e[3]||width;
  if(!boundsOverlap(pBox,box(c),(width+bw)/2+.3))continue;
  const item={e,a:x,b:y,c,samples:cubicSamples830(c,0,1,2),cuts:[{t:0,p:{x:x.x,z:x.z}},{t:1,p:{x:y.x,z:y.z}}],hits:[]};
  old.push(item);
  const sig=pair(e[0],e[1]);
  function record(t,s,point){
   let pt=qp(point);
   if(t<.000015&&dist(pt,a)<.04){t=0;pt=a;}else if(t>1-.000015&&dist(pt,b)<.04){t=1;pt=b;}
   if(s<.000015&&dist(pt,x)<.04){s=0;pt={x:x.x,z:x.z};}else if(s>1-.000015&&dist(pt,y)<.04){s=1;pt={x:y.x,z:y.z};}
   if(item.hits.some(r=>dist(r.p,pt)<.03))return;
   pushCut(cuts,t,pt);pushCut(item.cuts,s,pt);item.hits.push({t,s,p:pt});crossings.push({p:pt});
  }
  for(const [t,v,original] of [[0,a,start],[1,b,end]]){
   if(original.snap830?.pair===sig)record(t,original.snap830.t,v);
   else{
    const check=projectCurve830(v,c);
    if(check.d<.025)record(t,check.t,v);
   }
  }
  for(let i=1;i<news.length;i++){
   const n=news[i-1],n1=news[i],nb=box([n,n1]);if(!boundsOverlap(nb,box(c),.05))continue;
   for(let j=1;j<item.samples.length;j++){
    const s0=item.samples[j-1],s1=item.samples[j],sb=box([s0,s1]);if(!boundsOverlap(nb,sb,.0001))continue;
    const h=lineHit(n,n1,s0,s1);if(!h)continue;
    const m=refineHit(p,c,n.t+(n1.t-n.t)*h.t,s0.t+(s1.t-s0.t)*h.s);
    if(dist(m.a,m.b)<.04)record(m.t,m.s,mix(m.a,m.b,.5));
   }
  }
 }
 // Reject roads whose full paved widths overlap without a real connection.
 // A near miss and parallel overlap are not silently treated as an intersection.
 for(const item of old){
  const threshold=(width+(item.e[3]||width))/2-.12;
  for(let i=1;i<news.length;i++){
   const a0=news[i-1],a1=news[i],ab=box([a0,a1]);if(!boundsOverlap(ab,box(item.c),threshold))continue;
   for(let j=1;j<item.samples.length;j++){
    const b0=item.samples[j-1],b1=item.samples[j],bb=box([b0,b1]);if(!boundsOverlap(ab,bb,threshold))continue;
    if(crossingDistance(a0,a1,b0,b1)>=threshold)continue;
    const ma=mix(a0,a1,.5),mb=mix(b0,b1,.5);
    const junction=crossings.some(h=>dist(h.p,ma)<=threshold*2.55&&dist(h.p,mb)<=threshold*2.55);
    if(!junction)return resultEmpty(existing,true,'既設道路との幅が重なっています');
   }
  }
  for(const h of item.hits){
   const u=cubicTangent830(p,h.t),v=cubicTangent830(item.c,h.s),sine=Math.abs(cross(u,v));
   // Near-parallel crossing inside a link leaves a very long junction.
   if(h.t>.002&&h.t<.998&&h.s>.002&&h.s<.998&&sine<.34)return resultEmpty(existing,true,'交差角度が小さすぎます');
  }
 }
 // Avoid duplicate overlapping construction: even a short retrace of an old
 // centreline is rejected rather than replacing existing edge metadata.
 for(const item of old){
  const mid=cubicPoint830(p,.5),cp=projectCurve830(mid,item.c);
  if(cp.d<.025&&item.hits.length>=2)return resultEmpty(existing,true,'既設道路と同じ区間です');
 }
 const nodes=new Map(),changed=new Set(),added=[],parts=[],merged=[],seen=new Set();
 const register=(p,base=null)=>{
  const id=k(p);if(!roads.has(id)&&!nodes.has(id))nodes.set(id,{...qp(p),base});
  return id;
 };
 const insert=(collection,a,b,flow,w,meta)=>{
  if(a===b)return;
  const tag=pair(a,b);if(seen.has(tag))return;seen.add(tag);
  collection.push(meta?[a,b,flow,w,meta]:[a,b,flow,w]);changed.add(a);changed.add(b);
 };
 const oldMap=new Map(old.map(x=>[x.e,x]));
 for(const e of existing){
  const item=oldMap.get(e);
  if(!item||item.cuts.length===2){merged.push(e);seen.add(pair(e[0],e[1]));continue;}
  item.cuts.sort((a,b)=>a.t-b.t);
  for(let i=1;i<item.cuts.length;i++){
   const v=item.cuts[i-1],w=item.cuts[i],cut=portion(item.c,v.t,w.t);
   insert(merged,register(v.p,item.a),register(w.p,item.a),e[2],e[3],oldCurveMeta(e,cut));
  }
 }
 cuts.sort((a,b)=>a.t-b.t);
 // Additional vertices every ~10m allow routing, parking entrances and
 // service access while each small edge still contains its exact cubic.
 const all=[];
 for(let i=1;i<cuts.length;i++){
  const v=cuts[i-1],w=cuts[i],curve=portion(p,v.t,w.t),len=cubicLength830(curve),N=Math.max(1,Math.ceil(len/10));
  for(let j=0;j<N;j++){
   const t=v.t+(w.t-v.t)*j/N,pt=j===0?v.p:qp(cubicPoint830(p,t));
   all.push({t,p:pt});
  }
 }
 all.push(cuts.at(-1));
 let metres=0;
 for(let i=1;i<all.length;i++){
  const v=all[i-1],w=all[i];if(dist(v.p,w.p)<.003)continue;
  const c=portion(p,v.t,w.t),meta={spline830:true,c1:qp(c[1]),c2:qp(c[2])};
  const ia=register(v.p),ib=register(w.p);
  if(seen.has(pair(ia,ib)))return resultEmpty(existing,true,'既設道路と同じ区間です');
  const edge=[ia,ib,flow,width,meta];insert(added,ia,ib,flow,width,meta);metres+=cubicLength830(c);
  parts.push(...edgeParts830(v.p,w.p,edge,0,1,1.55));
 }
 if(!added.length)return resultEmpty(existing);
 return {parts,nodes:[...nodes.values()],edges:[...merged,...added],added,metres:Math.round(metres*100)/100,blocked:false,changed:[...changed],spline830:true,settings};
}
// Axis-only developer paths must not silently cross a curved road. Refuse the
// affected automatic plan rather than create disconnected visual crossings.
export function splineConflict830(a,b,roads,existing,width){
 const segments=a.x===b.x||a.z===b.z?[[a,b]]:[[a,{x:b.x,z:a.z}],[{x:b.x,z:a.z},b]];
 for(const e of existing){
  const x=roads.get(e[0]),y=roads.get(e[1]);if(!x||!y||!splineEdge830(x,y,e))continue;
  const c=roadCubic830(x,y,e),limit=(width+(e[3]||width))/2-.08;
  for(const [s,t] of segments){
   if(!boundsOverlap(box([s,t]),box(c),limit))continue;
   const ss=cubicSamples830(c,0,1,2);
   for(let i=1;i<ss.length;i++)if(crossingDistance(s,t,ss[i-1],ss[i])<limit)return true;
  }
 }
 return false;
}

// Shared physical road clearance for signal masts, streetlights and utility poles.
// Each strip uses the actual rendered carriageway and verge, not a node's square.
import {roadCubic830,cubicSamples830,splineEdge830} from './spline-roads.js?v=830';
const clamp=(v,a,b)=>Math.max(a,Math.min(v,b));
const d=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
export function streetSurface857(parts){
 const bin=24,bins=new Map(),key=(x,z)=>x+','+z;
 function insert(p){
  const pad=p.width/2+1, x0=Math.min(p.a.x,p.b.x)-pad,x1=Math.max(p.a.x,p.b.x)+pad,z0=Math.min(p.a.z,p.b.z)-pad,z1=Math.max(p.a.z,p.b.z)+pad;
  for(let x=Math.floor(x0/bin);x<=Math.floor(x1/bin);x++)for(let z=Math.floor(z0/bin);z<=Math.floor(z1/bin);z++){const k=key(x,z);if(!bins.has(k))bins.set(k,[]);bins.get(k).push(p);}
 }
 for(const p of parts)if(p.width>0)insert(p);
 function profile(p,part){
  const {a,b}=part,dx=b.x-a.x,dz=b.z-a.z,len=Math.hypot(dx,dz);
  if(len<1e-7)return {side:d(p,a),along:0,len:0};
  const x=p.x-a.x,z=p.z-a.z,along=(x*dx+z*dz)/len;
  return {side:Math.abs((x*dz-z*dx)/len),along,len};
 }
 function near(p){return bins.get(key(Math.floor(p.x/bin),Math.floor(p.z/bin)))||[];}
 // Rectangle/arc polygon with a margin at ends, to protect the physical base.
 function blocked(p,margin=.24){
  return near(p).some(part=>{const {side,along,len}=profile(p,part),w=(part.asphalt??part.width)/2;return len<1e-7?side<w+margin:side<w+margin&&along>=-margin&&along<=len+margin;});
 }
 function supported(p,margin=.14){
  return near(p).some(part=>{const {side,along,len}=profile(p,part);return len<1e-7?side<=part.width/2-margin:side<=part.width/2-margin&&along>=-.03&&along<=len+.03;});
 }
 return {blocked,supported,safe:(p,margin=.24)=>!blocked(p,margin)&&supported(p,margin/2)};
}
export function curveStrips857(a,b,e,width,asphalt,from=0,to=1){
 const p=cubicSamples830(roadCubic830(a,b,e),from,to,.75);
 return p.slice(1).map((b,i)=>({a:p[i],b,width,asphalt}));
}
export function arcStrips857(r,bend,asphalt){
 const points=Array.from({length:25},(_,i)=>{const t=i*Math.PI/48;return {x:r.x+bend.x*(bend.h-bend.h*Math.sin(t)),z:r.z+bend.z*(bend.h-bend.h*Math.cos(t))};});
 return points.slice(1).map((b,i)=>({a:points[i],b,width:bend.h*2,asphalt}));
}
export function edgeSurface857(edges,asphaltFor=(a,b,w)=>Math.max(1,w-4),junctionDisks=true){
 const parts=[],nodes=new Map();
 for(const [a,b,flow,w0,m] of edges){
  const w=w0||10,e=[a.x+','+a.z,b.x+','+b.z,flow,w,m],asphalt=asphaltFor(a,b,w,flow);
  if(splineEdge830(a,b,e))parts.push(...curveStrips857(a,b,e,w,asphalt));
  else parts.push({a,b,width:w,asphalt});
  for(const p of [a,b]){const k=p.x+','+p.z,n=nodes.get(k)||{p,degree:0,w:0};n.degree++;n.w=Math.max(n.w,w);nodes.set(k,n);}
 }
 if(junctionDisks)for(const {p,degree,w} of nodes.values())if(degree>=3)parts.push({a:p,b:p,width:w,asphalt:w});
 return streetSurface857(parts);
}
// Prefer the requested side of the road; test both sides of the actual shoulder,
// and move the mast along the road if a side street/crossing occupies that spot.
export function roadsidePoint857(surface,pose,width,target,lo,hi,preferred=1,avoid=()=>false){
 lo=Math.max(0,lo);if(hi<lo)return null;
 const offsets=[0,1,-1,2,-2,3,-3,5,-5,7,-7,10,-10,14,-14];
 for(const offset of offsets){const s=clamp(target+offset,lo,hi);
  for(const sign of [preferred,-preferred])for(const inset of [.52,.35,.75,1.05,1.35]){
   const lateral=width/2-inset;if(lateral<.2)continue;
   const p=pose(s,sign*lateral);
   if(surface.safe(p)&&!avoid(p))return {...p,s,side:sign};
  }
 }
 return null;
}
// Robust near/far-side mast selection. Candidate is rejected when ANY road's
// drivable surface intersects the mast base, including oblique/curved arms.
export function signalMount857(node,outward,crossHalf,half,asphalt,oneWay,surface,used=[]){
 const right={x:outward.z,z:-outward.x},target=oneWay?0:-asphalt*.25;let best=null;
 for(const far of [-1,1])for(const side of [-1,1])
  for(const dl of [0,.5,1,2,3,4,5,7,9,12])
   for(const ds of [0,.35,-.35,.75,-.75,1.2,-1.2,2,3]){
    const longitudinal=far*(crossHalf+dl),lateral=side*Math.max(.5,half+ds);
    const p={x:node.x+outward.x*longitudinal+right.x*lateral,z:node.z+outward.z*longitudinal+right.z*lateral};
    let score=dl+Math.abs(ds)*.85+(far===-1?0:2.4)+(side===-1?0:.4)+(Math.abs(target-lateral)>9?6:0);
    if(best&&score>=best.score)continue;
    if(surface.blocked(p,.24)||used.some(q=>d(q,p)<.8))continue;
    if(!surface.supported(p,.12)){if(!surface.supported(p,-.36))continue;score+=4;}
    if(!best||score<best.score)best={x:p.x-node.x,z:p.z-node.z,reach:target-lateral,world:p,score};
    if(best.score===0)return best;
   }
 // If only one physical corner is usable, reuse the same mast for another
 // signal face instead of creating a pole in the middle of traffic.
 if(!best&&used.length){for(const p of used){const x=p.x-node.x,z=p.z-node.z,lateral=x*right.x+z*right.z,score=Math.hypot(x,z)+Math.abs(target-lateral);
  if(!surface.blocked(p,.24)&&(!best||score<best.score))best={x,z,reach:target-lateral,world:p,score,shared:true};
 }}
 return best;
}

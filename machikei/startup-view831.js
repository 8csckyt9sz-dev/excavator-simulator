// Existing saves without a camera should open on the actual built-up area.
// Count nearby lots, not their area: a remote farm must not pull the city into empty land.
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const validPoint=(p,b)=>p&&Number.isFinite(p.x)&&Number.isFinite(p.z)&&Math.abs(p.x)<=b&&Math.abs(p.z)<=b;
export function townView831(lots=[],roads=[],bound=10000){
 const points=(lots||[]).filter(p=>validPoint(p,bound)&&!['field','tree','park'].includes(p.type));
 const usable=points.length?points:(lots||[]).filter(p=>validPoint(p,bound));
 const list=usable.length?usable:(roads||[]).filter(p=>validPoint(p,bound));
 if(!list.length)return {x:0,z:0,dist:240,az:0};
 const cells=new Map(),step=256;
 for(const p of list){const x=Math.floor(p.x/step),z=Math.floor(p.z/step),k=x+','+z;let v=cells.get(k);if(!v){v={x,z,p:[]};cells.set(k,v)}v.p.push(p);}
 let best=null,score=-1;
 for(const c of cells.values()){
  let s=0;for(let dx=-1;dx<=1;dx++)for(let dz=-1;dz<=1;dz++)s+=cells.get((c.x+dx)+','+(c.z+dz))?.p.length||0;
  if(s>score){score=s;best=c;}
 }
 const near=[];for(let dx=-1;dx<=1;dx++)for(let dz=-1;dz<=1;dz++)near.push(...(cells.get((best.x+dx)+','+(best.z+dz))?.p||[]));
 let minX=Infinity,maxX=-Infinity,minZ=Infinity,maxZ=-Infinity;
 for(const p of near){const w=Number.isFinite(p.w)?p.w/2:0,d=Number.isFinite(p.d)?p.d/2:0;minX=Math.min(minX,p.x-w);maxX=Math.max(maxX,p.x+w);minZ=Math.min(minZ,p.z-d);maxZ=Math.max(maxZ,p.z+d);}
 return {x:clamp((minX+maxX)/2,-bound,bound),z:clamp((minZ+maxZ)/2,-bound,bound),dist:clamp(Math.max(maxX-minX,maxZ-minZ)*1.6,240,1600),az:0};
}
export function validView831(p,bound=10000){
 if(!validPoint(p,bound)||!Number.isFinite(p.dist)||p.dist<18||p.dist>22000||!Number.isFinite(p.az))return null;
 return {x:p.x,z:p.z,dist:p.dist,az:p.az%(2*Math.PI)};
}
export function startView831(saved,view,lots,roads,bound=10000){
 return saved?(validView831(view,bound)||townView831(lots,roads,bound)):{x:0,z:0,dist:240,az:0};
}

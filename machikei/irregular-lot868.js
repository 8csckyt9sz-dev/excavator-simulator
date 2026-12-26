// One-metre connected parcel mask. X is outside the property (road, building,
// disconnected pocket, or unselected ground), not a land-use category.
const memo=new WeakMap();
export const irregular868=p=>typeof p?.cells==='string'&&p.cells.includes('X');
const areaMemo=new WeakMap();
export function area868(p,w=p?.w,d=p?.d){
 if(!irregular868(p))return w*d;
 const cached=areaMemo.get(p);if(cached?.cells===p.cells)return cached.count;
 let count=0;for(const c of p.cells)if(c!=='X')count++;
 areaMemo.set(p,{cells:p.cells,count});return count;
}
export function occupiedRects868(p){
 if(!p)return [];
 if(!irregular868(p))return [{x:0,z:0,w:p.w,d:p.d}];
 if(memo.has(p))return memo.get(p);
 const out=[];let active=new Map();
 for(let z=0;z<p.d;z++){
  const next=new Map();
  for(let x=0;x<p.w;){
   if(p.cells[z*p.w+x]==='X'){x++;continue;}
   const l=x;while(x<p.w&&p.cells[z*p.w+x]!=='X')x++;
   const key=l+':'+(x-l),r=active.get(key)||{x:l,z,w:x-l,d:0};
   if(!active.has(key))out.push(r);r.d++;next.set(key,r);
  }
  active=next;
 }
 memo.set(p,out);return out;
}
export function footprint868(o){
 return irregular868(o.layout)?occupiedRects868(o.layout).map(r=>({x:o.x-o.w/2+r.x+r.w/2,z:o.z-o.d/2+r.z+r.d/2,w:r.w,d:r.d})):[o];
}
export function containsLot868(o,x,z){
 if(Math.abs(x-o.x)>o.w/2||Math.abs(z-o.z)>o.d/2)return false;
 if(!irregular868(o.layout))return true;
 const u=Math.floor(x-o.x+o.w/2),v=Math.floor(z-o.z+o.d/2);
 return u>=0&&v>=0&&u<o.w&&v<o.d&&o.layout.cells[v*o.w+u]!=='X';
}
// A surveyed neighbourhood has finite bounds; flood only 4-connected cells.
// Preserve previously painted cells and all occupied cells of an existing lot.
export function connectedParcel868(p,obstacles,city,fill,{limit=400,intersects}={}){
 const ox=p.originX,oz=p.originZ,marginX=Math.max(0,Math.floor((limit-p.w)/2)),marginZ=Math.max(0,Math.floor((limit-p.d)/2));
 const left=Math.max(Math.ceil(city.west),ox-marginX),top=Math.max(Math.ceil(city.north),oz-marginZ);
 const right=Math.min(Math.floor(city.east),ox+p.w+marginX),bottom=Math.min(Math.floor(city.south),oz+p.d+marginZ);
 const w=Math.round(right-left),d=Math.round(bottom-top);if(w<1||d<1||w*d>200000)return null;
 const blocked=new Uint8Array(w*d);
 for(const b of obstacles){
  const x0=Math.max(0,Math.floor(b.x-b.w/2-left)),x1=Math.min(w,Math.ceil(b.x+b.w/2-left));
  const z0=Math.max(0,Math.floor(b.z-b.d/2-top)),z1=Math.min(d,Math.ceil(b.z+b.d/2-top));
  for(let z=z0;z<z1;z++)for(let x=x0;x<x1;x++){
   if(!b.obb||intersects(left+x+.5,top+z+.5,1,1,b))blocked[z*w+x]=1;
  }
 }
 let seed=-1,nearest=Infinity;
 const sx=Math.round(ox-left),sz=Math.round(oz-top);
 for(let z=0;z<p.d;z++)for(let x=0;x<p.w;x++){
  const u=x+sx,v=z+sz;if(u<0||v<0||u>=w||v>=d||blocked[v*w+u]||p.cells[z*p.w+x]==='X')continue;
  const score=(x-p.w/2+.5)**2+(z-p.d/2+.5)**2;
  if(score<nearest){nearest=score;seed=v*w+u;}
 }
 if(seed<0)return null;
 const q=new Int32Array(w*d),seen=new Uint8Array(w*d);let end=0;
 const add=(x,z)=>{if(x<0||z<0||x>=w||z>=d)return;const i=z*w+x;if(blocked[i]||seen[i])return;seen[i]=1;q[end++]=i;};
 add(seed%w,Math.floor(seed/w));let l=w,r=-1,t=d,b=-1,limited=false;
 for(let i=0;i<end;i++){
  const x=q[i]%w,z=Math.floor(q[i]/w);l=Math.min(x,l);r=Math.max(x,r);t=Math.min(z,t);b=Math.max(z,b);
  if((x===0&&left>city.west)||(z===0&&top>city.north)||(x===w-1&&right<city.east)||(z===d-1&&bottom<city.south))limited=true;
  add(x-1,z);add(x+1,z);add(x,z-1);add(x,z+1);
 }
 const nw=r-l+1,nd=b-t+1,c=Array(nw*nd).fill('X');
 for(let i=0;i<end;i++){
  const x=q[i]%w,z=Math.floor(q[i]/w),u=x-sx,v=z-sz,old=u>=0&&v>=0&&u<p.w&&v<p.d?p.cells[v*p.w+u]:null;
  c[(z-t)*nw+x-l]=old&&old!=='X'?old:fill;
 }
 return {w:nw,d:nd,cells:c.join(''),originX:left+l,originZ:top+t,limited868:limited};
}

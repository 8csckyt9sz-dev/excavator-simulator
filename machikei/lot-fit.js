import {withBayMarks} from './layout.js?v=760';
// Boundaries are parcel edges on a 1 m grid relative to the current footprint.
export const lotBounds=(x,z,w,d)=>({left:x-w/2,right:x+w/2,top:z-d/2,bottom:z+d/2});
const EPS=.1, spans=(a,b,c,d)=>a<d-EPS&&b>c+EPS;
export function maxFreeLot(seed,obstacles,maxW,maxD,worldLimit){
 const {left,right,top,bottom}=seed,sw=right-left,sd=bottom-top;
 const xRoom=Math.max(0,Math.floor(maxW-sw)),zRoom=Math.max(0,Math.floor(maxD-sd));
 const nearby=obstacles.filter(o=>spans(left-xRoom,right+xRoom,o.left,o.right)&&spans(top-zRoom,bottom+zRoom,o.top,o.bottom));
 if(nearby.some(o=>spans(left,right,o.left,o.right)&&spans(top,bottom,o.top,o.bottom)))return null;
 let best=null,area=-1,bias=Infinity;
 const maxL=Math.min(xRoom,Math.floor(left+worldLimit)),maxR=Math.min(xRoom,Math.floor(worldLimit-right));
 const maxN=Math.min(zRoom,Math.floor(top+worldLimit)),maxS=Math.min(zRoom,Math.floor(worldLimit-bottom));
 if(Math.min(maxL,maxR,maxN,maxS)<0)return null;
 for(let l=0;l<=maxL;l++)for(let r=0;r<=Math.min(maxR,xRoom-l);r++){
  let n=maxN,s=maxS,valid=true;
  for(const o of nearby){
   if(!spans(left-l,right+r,o.left,o.right))continue;
   if(o.bottom<=top+EPS)n=Math.min(n,Math.floor(top-o.bottom+EPS+1e-8));
   else if(o.top>=bottom-EPS)s=Math.min(s,Math.floor(o.top-bottom+EPS+1e-8));
   else{valid=false;break}
  }
  if(!valid||n<0||s<0)continue;
  const depthAdded=Math.min(zRoom,n+s);
  const north=Math.max(depthAdded-s,Math.min(n,Math.floor(depthAdded/2)));
  const south=depthAdded-north;
  const size=(sw+l+r)*(sd+north+south),shift=(l-r)**2+(north-south)**2;
  if(size>area||(size===area&&shift<bias)){area=size;bias=shift;best={left:left-l,right:right+r,top:top-north,bottom:bottom+south};}
 }
 return best;
}
export function reframeLot(layout,oldLeft,oldTop,newLeft,newTop,w,d,fill){
 const cells=Array(w*d).fill(fill),dx=Math.round(oldLeft-newLeft),dz=Math.round(oldTop-newTop);
 for(let z=0;z<layout.d;z++)for(let x=0;x<layout.w;x++){
  const xx=x+dx,zz=z+dz;
  if(xx>=0&&xx<w&&zz>=0&&zz<d)cells[zz*w+xx]=layout.cells[z*layout.w+x];
 }
 const next={...layout,w,d,cells:cells.join('')};return Array.isArray(layout.bayMarks)?withBayMarks(next,layout.bayMarks.map(b=>({...b,x:b.x+dx,z:b.z+dz}))):next;
}

export function constrainedFreeLot(seed,obstacles,worldLimit,cellBudget,originStep=1) {
 const keys=['left','right','top','bottom'],bounds=[-worldLimit,worldLimit,-worldLimit,worldLimit];
 const valid=r=>r.left>=-worldLimit&&r.top>=-worldLimit&&r.right<=worldLimit&&r.bottom<=worldLimit&&
  (r.right-r.left)*(r.bottom-r.top)<=cellBudget&&
  !obstacles.some(o=>spans(r.left,r.right,o.left,o.right)&&spans(r.top,r.bottom,o.top,o.bottom));
 if(!valid(seed))return null;
 const orders=k=>k.length?k.flatMap((n,i)=>orders(k.filter((_,j)=>i!==j)).map(r=>[n,...r])):[[]];
 let best={...seed},area=(seed.right-seed.left)*(seed.bottom-seed.top),drift=0;
 for(const order of orders([0,1,2,3])){
  const r={...seed};
  for(const i of order){
   const key=keys[i],origin=r[key],sign=i%2?1:-1;
   const stride=sign<0?originStep:1;
   let lo=0,hi=Math.floor(Math.abs(bounds[i]-origin)/stride);
   while(lo<hi){
    const j=Math.ceil((lo+hi)/2);r[key]=origin+sign*j*stride;
    if(valid(r))lo=j;else hi=j-1;
   }
   r[key]=origin+sign*lo*stride;
  }
  const a=(r.right-r.left)*(r.bottom-r.top);
  const shift=(r.right+r.left-seed.right-seed.left)**2+(r.top+r.bottom-seed.top-seed.bottom)**2;
  // Nearly equal areas: prefer a practical shape close to the base ratio,
  // not a kilometre-long strip caused by using the last few data cells.
  const sw=seed.right-seed.left,sd=seed.bottom-seed.top,aspect=(w,d)=>Math.abs(Math.log((w/d)/(sw/sd)));
  const ar=aspect(r.right-r.left,r.bottom-r.top),old=aspect(best.right-best.left,best.bottom-best.top);
  if(a>area*1.012||a>=area*.988&&(ar<old-.025||Math.abs(ar-old)<.025&&(a>area||a===area&&shift<drift))){best=r;area=a;drift=shift;}
 }
 return best;
}

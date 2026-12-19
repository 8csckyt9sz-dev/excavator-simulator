import {withBayMarks} from './layout.js?v=750';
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

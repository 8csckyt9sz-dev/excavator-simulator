import {boundsOf} from './layout.js?v=760';

const clamp=(n,l,h)=>Math.max(l,Math.min(h,n));
// The shop's public door belongs to its pedestrian frontage, not to the
// driveway that happens to be closest to a road.
export function storefrontWalk783(lot,p,streets,angle,step){
 const {w,d}=p,ox=lot.x-w/2,oz=lot.z-d/2,b=boundsOf(p);
 if(!b)return null;
 const nx=Math.round(Math.sin(angle)),nz=Math.round(Math.cos(angle)),side=nx?'z':'x',normal=nx?'x':'z';
 const normalSign=nx||nz,nEdge=nx?(nx>0?ox+w:ox):(nz>0?oz+d:oz);
 const lo=nx?oz:ox,len=nx?d:w,aim=lo+(nx?b.z+b.d/2:b.x+b.w/2);
 const half=step/2,candidates=[];
 for(const r of streets){
  if(!r.walkOnly)continue;
  const gap=(r[normal]-nEdge)*normalSign-half;
  const a=Math.max(lo,r[side]-half),h=Math.min(lo+len,r[side]+half);
  if(gap<-.12||gap>1.10||h-a<1.01)continue;
  for(let i=Math.max(0,Math.ceil(a-lo-.5));i<Math.min(len,h-lo-.49);i++){
   const cross=lo+i+.5, x=nx?(nx>0?w-1:0):i,z=nz?(nz>0?d-1:0):i;
   if(p.cells[z*w+x]==='F')continue;
   candidates.push({r,x,z,cross,gap,score:Math.abs(cross-aim)+Math.abs(gap)*.4});
  }
 }
 candidates.sort((a,b)=>a.score-b.score);
 const point=(cross,y,edge)=>nx?{x:edge,y,z:cross}:{x:cross,y,z:edge};
 const center=i=>({x:ox+i%w+.5,y:.23,z:oz+Math.floor(i/w)+.5});
 const dirs=[[1,0],[-1,0],[0,1],[0,-1]];
 // Choose an existing frontage and walk only through open cells to the
 // first building edge. A fully built frontage uses its edge as the door.
 const seen=new Uint8Array(w*d);
 for(const c of candidates){
  const start=c.z*w+c.x;if(seen[start])continue;
  const at=point(c.cross,.23,nEdge),curb=point(c.cross,.23,nEdge+normalSign*c.gap);
  if(p.cells[start]==='B')return {road:c.r,curb,local:[at]};
  const roots=new Map([[start,-1]]),q=[start];
  seen[start]=1;
  for(let k=0;k<q.length;k++){
   const i=q[k],x=i%w,z=Math.floor(i/w);
   for(const [dx,dz] of dirs){
    const xx=x+dx,zz=z+dz;
    if(xx<0||xx>=w||zz<0||zz>=d)continue;
    const j=zz*w+xx,v=p.cells[j];
    if(v==='B'){
     const path=[];
     for(let n=i;n>=0;n=roots.get(n))path.unshift(center(n));
     const last=path.at(-1);
     path.push({x:last.x+dx*.45,y:.23,z:last.z+dz*.45});
     return {road:c.r,curb,local:[at,...path]};
    }
    if(v==='F'||roots.has(j))continue;
    roots.set(j,i);seen[j]=1;q.push(j);
   }
  }
 }
 return null;
}

export const UNDERGROUND_WIDTH=16,UNDERGROUND_LENGTH=24,UNDERGROUND_STOREY=3.2;
export const MIN_PARKING_DEPTH=3.2,MAX_PARKING_DEPTH=64,DEFAULT_PARKING_DEPTH=9.6;
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
const pt=(x,y,z)=>({x,y,z});
export const parkingDepth=value=>Math.round(clamp(Number.isFinite(Number(value))&&Number(value)>0?Number(value):DEFAULT_PARKING_DEPTH,MIN_PARKING_DEPTH,MAX_PARKING_DEPTH)*10)/10;
export const parkingBasements=value=>Math.floor(parkingDepth(value)/UNDERGROUND_STOREY+1e-6);
export const undergroundSpaces=o=>parkingBasements(o.layout?.undergroundDepth760)*12;
export function undergroundGate(o,roads,clear=()=>true){
 const cx=o.x,cz=o.z;
 let best=null;
 for(const [nx,nz,yaw] of [[0,1,0],[1,0,Math.PI/2],[0,-1,Math.PI],[-1,0,-Math.PI/2]]){
  if(Number.isFinite(o.facing769)&&Math.cos(yaw-o.facing769)<.99)continue;
  const half=nx?o.w/2:o.d/2,edge=nx?cx+nx*half:cz+nz*half;
  const cross=nx?cz:cx;
  for(const r of roads){
   if(r.walkOnly)continue;
   const w=r.w??r.parkingRoadW,d=r.d??r.parkingRoadD;
   if(!(w>0&&d>0))continue;
   const rx=r.parkingRoadXP760??r.x,rz=r.parkingRoadZP760??r.z;
   const span=nx?d:w,along=nx?rz:rx,toward=nx?rx:rz;
   if(Math.abs(cross-along)>span/2+.08)continue;
   const start=toward-(nx||nz)*(nx?w:d)/2,gap=(start-edge)*(nx||nz);
   if(gap<-.11||gap>2.05)continue;
   const gx=cx+nx*half,gz=cz+nz*half;
   if(gap>.05&&!clear({x:gx+nx*gap/2,z:gz+nz*gap/2,w:nx?gap:4.2,d:nz?gap:4.2}))continue;
   const score=gap+Math.abs(cross-along)*.05;
   if(!best||score<best.score){
    const curb=pt(gx+nx*(gap+.38),.24,gz+nz*(gap+.38));
    const front=pt(gx,.16,gz);
    best={r,nx,nz,yaw,half,score,curb,front};
   }
  }
 }
 return best;
}
export function undergroundAccess(o,gate){
 if(!gate)return {walk:null,bays:[]};
 const {r,nx,nz,yaw,half,curb,front}=gate;
 const local=(along,y,cross=0)=>pt(o.x+nx*along+nz*cross,y,o.z+nz*along-nx*cross);
 const exit=local(half-.32,.22,2.1);
 const rampStart=local(half-.34,.17),mouth=local(half-2.5,.26),rampEnd=local(half-9.3,-1.98);
 const streetWalk={road:r,curb,local:[exit]},bays=[];
 const levels=parkingBasements(o.layout?.undergroundDepth760);
 for(let f=1;f<=levels;f++)for(let i=0;i<12;i++){
  const row=i<6?-1:1,y=-f*UNDERGROUND_STOREY+.16,along=half-2.8-(i%6)*2.8;
  const pos=local(along,y,row*4.7);
  const path=()=>{const p=[front,rampStart,mouth,rampEnd];for(let floor=1;floor<=f;floor++){
   const y=-floor*UNDERGROUND_STOREY+.16,edge=floor%2===1?half-11.7:-half+2.4;
   p.push(local(edge,y,floor%2===1?-.8:.8));
  }return [...p,local(along,y,0),pos];};
  const walkGate={road:r,curb,local:[exit]};
  bays.push({id:o.id+':B'+f+':'+i,underground:true,floor:f,road:r,curb,pos,angle:yaw+Math.PI/2,walkGate,
   get local(){return path();},get pedestrian(){return [pos,local(half-5,y,2.1),local(half-5,.22,2.1),exit];}});
 }
 return {walk:streetWalk,bays};
}

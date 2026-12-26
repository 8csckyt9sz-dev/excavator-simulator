export const UNDERGROUND_WIDTH=16,UNDERGROUND_LENGTH=24,UNDERGROUND_STOREY=3.2;
export const MIN_PARKING_DEPTH=3.2,MAX_PARKING_DEPTH=64,DEFAULT_PARKING_DEPTH=9.6;
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
const pt=(x,y,z)=>({x,y,z});
export const parkingDepth=value=>Math.round(clamp(Number.isFinite(Number(value))&&Number(value)>0?Number(value):DEFAULT_PARKING_DEPTH,MIN_PARKING_DEPTH,MAX_PARKING_DEPTH)*10)/10;
export const parkingBasements=value=>Math.floor(parkingDepth(value)/UNDERGROUND_STOREY+1e-6);
export const undergroundSpaces=o=>parkingBasements(o.layout?.undergroundDepth760)*12;
// The saved yaw is a direction of the entrance, independent of the parcel's
// width, depth and position. A new road does not rotate a placed entrance.
export const UNDERGROUND_DIRECTIONS869=[
 {name:'南',arrow:'↓',yaw:0},{name:'東',arrow:'→',yaw:Math.PI/2},
 {name:'北',arrow:'↑',yaw:Math.PI},{name:'西',arrow:'←',yaw:-Math.PI/2}
];
export const undergroundSide869=yaw=>((Math.round(yaw/(Math.PI/2))%4)+4)%4;
export const undergroundYaw869=side=>UNDERGROUND_DIRECTIONS869[side]?.yaw??0;
// Ray/rectangle slab intersection in the real road surface's local axes.
// Curve segment AABBs alone would falsely connect an entrance through a verge.
function entranceGap869(face,gx,gz,nx,nz){
 if(!(face.w>0&&face.d>0))return null;
 const h=face.obb?.heading,axes=face.obb?
  [[Math.cos(h),-Math.sin(h),face.obb.width/2],[Math.sin(h),Math.cos(h),face.obb.span/2]]:
  [[1,0,face.w/2],[0,1,face.d/2]];
 let lo=-Infinity,hi=Infinity;
 for(const [x,z,half] of axes){
  const origin=(gx-face.x)*x+(gz-face.z)*z,dir=nx*x+nz*z;
  if(Math.abs(dir)<1e-8){if(Math.abs(origin)>half+.08)return null;continue;}
  const t0=(-half-origin)/dir,t1=(half-origin)/dir;
  lo=Math.max(lo,Math.min(t0,t1));hi=Math.min(hi,Math.max(t0,t1));
  if(lo>hi)return null;
 }
 return hi>=0&&lo>=-.11&&lo<=2.05?lo:null;
}
export function undergroundGate(o,roads,clear=()=>true,legacy=false){
 const cx=o.x,cz=o.z;
 let best=null;
 for(const [nx,nz,yaw] of [[0,1,0],[1,0,Math.PI/2],[0,-1,Math.PI],[-1,0,-Math.PI/2]]){
  if(Number.isFinite(o.facing769)&&Math.cos(yaw-o.facing769)<.99)continue;
  const half=nx?o.w/2:o.d/2,gx=cx+nx*half,gz=cz+nz*half,cross=nx?cz:cx;
  for(const r of roads){
   if(r.walkOnly)continue;
   const broad={x:r.parkingRoadXP760??r.x,z:r.parkingRoadZP760??r.z,w:r.parkingRoadW??r.w,d:r.parkingRoadD??r.d};
   if(!(broad.w>0&&broad.d>0))continue;
   // Existing saves without a stored facing use their old auto-facing once,
   // then keep that orientation. Availability uses exact current road faces.
   const faces=!legacy&&r.parkingFaces767?.length?r.parkingFaces767:[broad];
   for(const face of faces){
    const gap=entranceGap869(face,gx,gz,nx,nz);
    if(gap==null)continue;
    if(gap>.05&&!clear({x:gx+nx*gap/2,z:gz+nz*gap/2,w:nx?gap:4.2,d:nz?gap:4.2}))continue;
    const score=gap+Math.abs(cross-(nx?broad.z:broad.x))*.05;
    if(!best||score<best.score){
     const curb=pt(gx+nx*(Math.max(0,gap)+.38),.24,gz+nz*(Math.max(0,gap)+.38));
     const front=pt(gx,.16,gz);
     best={r,nx,nz,yaw,half,score,curb,front};
    }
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
 const levels=parkingBasements(o.layout?.undergroundDepth760),turned=half<10;
 for(let f=1;f<=levels;f++)for(let i=0;i<12;i++){
  const row=i<6?-1:1,y=-f*UNDERGROUND_STOREY+.16;
  // Rows remain on the physically longer side of the fixed footprint,
  // independently of which side the ramp points toward.
  const along=turned?row*4.7:half-2.8-(i%6)*2.8,cross=turned?((i%6)-2.5)*2.8:row*4.7;
  const pos=local(along,y,cross),aisle=turned?local(0,y,cross):local(along,y,0);
  const path=()=>{const p=[front,rampStart,mouth,rampEnd];for(let floor=1;floor<=f;floor++){
   const y=-floor*UNDERGROUND_STOREY+.16,edge=floor%2===1?half-11.7:-half+2.4;
   p.push(local(edge,y,floor%2===1?-.8:.8));
  }return [...p,aisle,pos];};
  const walkGate={road:r,curb,local:[exit]};
  bays.push({id:o.id+':B'+f+':'+i,underground:true,floor:f,road:r,curb,pos,angle:yaw+(turned?0:Math.PI/2),walkGate,
   get local(){return path();},get pedestrian(){return [pos,aisle,local(half-5,y,2.1),local(half-5,.22,2.1),exit];}});
 }
 return {walk:streetWalk,bays};
}

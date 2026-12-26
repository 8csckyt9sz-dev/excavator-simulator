import {boundsOf,paintRect,useCounts} from './layout.js?v=760';
import {parkingDepth,parkingBasements,UNDERGROUND_STOREY,DEFAULT_PARKING_DEPTH,undergroundGate} from './underground-parking.js?v=869';
const SIDE=[[0,-1,Math.PI],[1,0,Math.PI/2],[0,1,0],[-1,0,-Math.PI/2]];
export const ENTRY778=5;
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export const hostCanPark=(t,category)=>['home','business','service','education'].includes(category)&&t!=='cityHall';
export function edgeEntrance(p,cell,preferred=null){
 if(p.w<ENTRY778||p.d<ENTRY778)return null;
 const distances=[cell.z,p.w-1-cell.x,p.d-1-cell.z,cell.x];
 const side=preferred??distances.indexOf(Math.min(...distances));
 if(distances[side]>=ENTRY778)return null;
 const half=Math.floor(ENTRY778/2);
 return {x:side===3?0:side===1?p.w-ENTRY778:clamp(cell.x-half,0,p.w-ENTRY778),
  z:side===0?0:side===2?p.d-ENTRY778:clamp(cell.z-half,0,p.d-ENTRY778),side,
  depth:parkingDepth(p.basement778?.depth??DEFAULT_PARKING_DEPTH)};
}
// Placement is centred on the tapped grid cell, independently of the facing.
export function freeEntrance870(p,cell,side=2){
 if(p.w<ENTRY778||p.d<ENTRY778||!SIDE[side])return null;
 const half=Math.floor(ENTRY778/2);
 return {x:clamp(cell.x-half,0,p.w-ENTRY778),z:clamp(cell.z-half,0,p.d-ENTRY778),side,
  depth:parkingDepth(p.basement778?.depth??DEFAULT_PARKING_DEPTH)};
}
function areaFor(p,q,carve){
 if(!q||!Number.isInteger(q.x)||!Number.isInteger(q.z)||!SIDE[q.side]||q.x<0||q.z<0||
 q.x+ENTRY778>p.w||q.z+ENTRY778>p.d)return '入口は敷地内に置いてください。';
 for(let z=q.z;z<q.z+ENTRY778;z++)for(let x=q.x;x<q.x+ENTRY778;x++){
  const v=p.cells[z*p.w+x];
  if(v==='B'&&!carve)return '入口には5×5mの空きが必要です。「入口分だけ舗装」を選べば建物の一部を空けられます。';
  if(v==='P'||v==='F')return '既存の駐車枠や農地とは重ねられません。';
  if(v!=='B'&&v!=='G'&&v!=='S')return '入口に使えないマスがあります。';
 }
 return '';
}
export function setHostEntrance(p,q,carve=false){
 const err=areaFor(p,q,carve);if(err)return {err};
 // Non-building tiles already clear don't change land use unless the player asked
 // to pave; the 3D portal supplies the visible concrete only inside the footprint.
 const next=carve?paintRect(p,q,{x:q.x+ENTRY778-1,z:q.z+ENTRY778-1},'S'):p;
 if(!basementPlan(next).length)return {err:'地下に駐車枠を作れる建物面積がありません。'};
 return {p:{...next,basement778:q}};
}
export const invalidHostEntry=p=>!!p.basement778&&(!!areaFor(p,p.basement778,false)||!basementPlan(p).length);
export function entryProxy(o,p=o.layout){
 const q=p?.basement778;if(!q||invalidHostEntry(p))return null;
 return {id:o.id,w:ENTRY778,d:ENTRY778,x:o.x-p.w/2+q.x+ENTRY778/2,z:o.z-p.d/2+q.z+ENTRY778/2,facing769:SIDE[q.side][2]};
}
// Follow a real three-metre-wide paved driveway from the front of the
// portal to a road-facing edge. Buildings, fields and parking stalls are
// obstacles; other edges of the ramp are not drive-through pavement.
export function hostEntranceGate870(o,p,roads,clear=()=>true){
 const e=entryProxy(o,p);if(!e)return null;
 const q=p.basement778,[nx,nz,yaw]=SIDE[q.side],w=p.w,d=p.d,ox=o.x-w/2,oz=o.z-d/2;
 const nearby=roads.filter(r=>!r.walkOnly&&Math.abs((r.parkingRoadXP760??r.x)-o.x)<=(w+(r.parkingRoadW??r.w??0))/2+3&&Math.abs((r.parkingRoadZP760??r.z)-o.z)<=(d+(r.parkingRoadD??r.d??0))/2+3);
 if(!nearby.length)return null;
 const onEdge=[q.z,w-q.x-ENTRY778,d-q.z-ENTRY778,q.x][q.side]===0;
 const direct=onEdge?undergroundGate(e,nearby,clear):null;
 if(direct)return {...direct,local:[]};
 const sx=q.x+2+nx*3,sz=q.z+2+nz*3;
 const inside=(x,z)=>x>=0&&z>=0&&x<w&&z<d;
 const portal=(x,z)=>x>=q.x&&x<q.x+ENTRY778&&z>=q.z&&z<q.z+ENTRY778;
 const paved=(x,z)=>inside(x,z)&&p.cells[z*w+x]==='S'&&!portal(x,z);
 const world=(x,z)=>({x:ox+x+.5,z:oz+z+.5,y:.17});
 if(!paved(sx,sz))return null;
 // Permit the vehicle's rear to straddle the mouth on the first cell,
 // and let its front cross the parcel boundary only at an actual road gate.
 function usable(x,z){
  if(!paved(x,z))return false;
  for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++){
   const a=x+dx,b=z+dz;
   if(!inside(a,b))continue;
   if(portal(a,b)&&x===sx&&z===sz)continue;
   if(!paved(a,b))return false;
  }
  return true;
 }
 if(!usable(sx,sz))return null;
 const first=sz*w+sx,queue=[first],parent=new Map([[first,null]]);
 for(let i=0;i<queue.length;i++){
  const idx=queue[i],x=idx%w,z=Math.floor(idx/w),at=world(x,z);
  const exits=SIDE.filter(([dx,dz])=>!inside(x+dx,z+dz));
  for(const [dx,dz,angle] of exits){
   // Enough lateral clearance at the curb, including at corners.
   if(!paved(x+dz,z+dx)||!paved(x-dz,z-dx))continue;
   const gate=undergroundGate({id:o.id,x:at.x-dx*2,z:at.z-dz*2,w:5,d:5,facing769:angle},nearby,clear);
   if(!gate)continue;
   const local=[gate.front];
   for(let j=idx;j!=null;j=parent.get(j))local.push(world(j%w,Math.floor(j/w)));
   return {...gate,local};
  }
  // No driving along outside edges to bypass a wall.
  if(exits.length&&idx!==first)continue;
  for(const [dx,dz] of SIDE){
   const a=x+dx,b=z+dz,j=b*w+a;
   if(!inside(a,b)||parent.has(j)||!usable(a,b))continue;
   parent.set(j,idx);queue.push(j);
  }
 }
 return null;
}
export function rotateHostEntry(before,after){
 const q=before?.basement778;if(!q)return after;
 return {...after,basement778:{...q,x:before.d-q.z-ENTRY778,z:q.x,side:(q.side+1)%4}};
}
export function reframeHostEntry(before,after,dx=0,dz=0){
 const q=before?.basement778;if(!q||!dx&&!dz)return after;
 return {...after,basement778:{...q,x:q.x-dx,z:q.z-dz}};
}
const cache=new WeakMap();
export function basementPlan(p){
 if(cache.has(p))return cache.get(p);
 const b=boundsOf(p),limit=Math.floor(useCounts(p).B/26);
 if(!b||limit<1){cache.set(p,[]);return [];}
 const arrange=turned=>{
  const w=turned?b.d:b.w,d=turned?b.w:b.d,cols=Math.floor((w-1.1)/2.6);
  const rows=Math.floor((d-1)/16), left=(w-cols*2.6)/2;
  const a=[];
  for(let i=0;i<=rows;i++){
   const z=.5+i*16;
   for(const s of [-1,1]){
    if(z+11+(s===1?5:0)>d-.5)continue;
    for(let j=0;j<cols;j++){
     const x=left+(j+.5)*2.6,depth=z+(s===1?13.5:2.5),aisle=z+8;
     a.push(turned?{x:b.x+depth,z:b.z+x,ax:b.x+aisle,az:b.z+x,angle:Math.PI/2}
      :{x:b.x+x,z:b.z+depth,ax:b.x+x,az:b.z+aisle,angle:0});
    }
   }
  }
  return a;
 };
 const a=arrange(false),c=arrange(true),out=(a.length>=c.length?a:c).slice(0,Math.min(80,limit));
 cache.set(p,out);return out;
}
export const hostSpaces=p=>p?.basement778?basementPlan(p).length*parkingBasements(p.basement778.depth):0;
export function hostBays(o,p,gate){
 if(!gate||invalidHostEntry(p))return [];
 const levels=parkingBasements(p.basement778.depth),spots=basementPlan(p),out=[];
 const world=(x,z,y)=>({x:o.x-p.w/2+x,y,z:o.z-p.d/2+z});
 const q=p.basement778,[nx,nz]=SIDE[q.side],cx=q.x+ENTRY778/2,cz=q.z+ENTRY778/2;
 const inside=(k,y)=>world(cx-nx*k,cz-nz*k,y);
 for(let f=1;f<=levels;f++)for(const [i,s] of spots.entries()){
  const y=.16-f*UNDERGROUND_STOREY,pos=world(s.x,s.z,y),ax=world(s.ax,s.az,y);
  const groundDoor=inside(.35,.20),front=inside(-ENTRY778/2,.17);
  const approach=gate.local||[];
  const walkGate={road:gate.r,curb:gate.curb,local:[...approach,front,groundDoor]};
  const route=()=>[...approach,front,inside(-.30,.18),inside(1.6,-.82),inside(1.95,y),ax,pos];
  out.push({id:o.id+':hostB'+f+':'+i,road:gate.r,curb:gate.curb,pos,angle:s.angle,underground:true,floor:f,walkGate,
   get local(){return route();},get pedestrian(){return [pos,ax,inside(1.95,y),groundDoor,front,...approach.slice().reverse()];}});
 }
 return out;
}

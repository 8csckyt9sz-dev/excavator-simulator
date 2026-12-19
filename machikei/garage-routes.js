// Keep the physical structure and the driving coordinates on the same ramp geometry.
export const RAMP_LANE=3.02,DECK_LANE=2.94,RAMP_LANDING=4;
export const garageActiveFloors=(floors,spots)=>Math.min(floors,128,Math.max(12,Math.floor(12000/Math.max(1,spots))));
const point=(x,z,y)=>({x,z,y});
const compact=path=>path.filter((p,i)=>!i||Math.hypot(p.x-path[i-1].x,p.z-path[i-1].z,p.y-path[i-1].y)>.015);
export function garageFrame(lot,p){
 const t=(p.garageTurn||0)%4,w=t%2?p.d:p.w,d=t%2?p.w:p.d;
 const [c,s]=[[1,0],[0,1],[-1,0],[0,-1]][t];
 const world=(x,z,y=.16)=>point(lot.x+c*x-s*z,lot.z+s*x+c*z,y);
 const local=(x,z)=>point(c*(x-lot.x)+s*(z-lot.z),-s*(x-lot.x)+c*(z-lot.z),0);
 const cell=(x,z)=>{const q=world(x,z);return Math.floor(q.z-lot.z+p.d/2)*p.w+Math.floor(q.x-lot.x+p.w/2);};
 return {w,d,world,local,cell,inner:w/2-4.5,outer:w/2-1.5,lo:-d/2+RAMP_LANDING,hi:d/2-RAMP_LANDING};
}
export function garageGroundPlan(lot,p){
 const f=garageFrame(lot,p),cells=p.cells.split('');
 // The far side of the ramp is elevated above 1F. Only its low landing
 // connects to 1F, while the separate flat aisle reaches the whole floor.
 for(let z=f.lo+.5;z<f.d/2;z++)for(let x=f.w/2-2.5;x<f.w/2;x++)cells[f.cell(x,z)]='B';
 return {...p,cells:cells.join('')};
}
export function garageParking(lot,p,spots,ground,floors,h){
 const f=garageFrame(lot,p),{inner,outer,lo,hi,world,local,cell}=f;
 const bottomZ=lo-1.5;
 // Prefer an entry reaching the 1F aisle, not merely a street adjacent to a wall.
 const entry=ground.drivewayTo(cell(inner,bottomZ))||ground.drivewayTo(cell(outer,bottomZ));
 if(!entry)return ground.bays;
 const levels=garageActiveFloors(floors,spots.length),bays=ground.bays.map(b=>({...b,floor:1}));
 for(let floor=1;floor<levels;floor++)for(let i=0;i<spots.length;i++){
  const s=spots[i],px=lot.x-p.w/2+s.x,pz=lot.z-p.d/2+s.z,q=local(px,pz);
  const row=q.z+f.d/2,aisle=Math.floor((row-3)/16)*16+11-f.d/2;
  const end=q.z+(aisle>q.z?1:-1)*2.5;
  const y=floor*h+.16,pos=point(px,pz,y),angle=s.angle||0;
  const path=()=>{
   const out=[...entry.local,world(inner,bottomZ)];
   for(let k=0;k<floor;k++){
    const y1=k*h+.16,y2=y1+h,from=k%2?hi:lo,to=k%2?lo:hi;
    const pad=from+(k%2?1.5:-1.5),arrive=to+(k%2?-1.5:1.5);
    out.push(world(inner,pad,y1),world(outer,pad,y1),world(outer,from,y1),
     world(outer,to,y2),world(outer,arrive,y2),world(inner,arrive,y2));
   }
   return compact([...out,world(inner,aisle,y),world(q.x,aisle,y),world(q.x,end,y),pos]);
  };
  bays.push({id:lot.id+':'+i+':'+(floor+1),floor:floor+1,road:entry.road,curb:entry.curb,pos,angle,
   walkGate:{road:entry.road,curb:entry.curb,local:[entry.local[0]]},
   get local(){return path();},
   get pedestrian(){return path().reverse().map(p=>({...p,y:p.y+.06}));}});
 }
 return bays;
}

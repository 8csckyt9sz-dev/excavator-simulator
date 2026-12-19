import {createLayout,paintRect,rotateLayout,parkingSpots} from './layout.js?v=51';

// Leave a drive aisle and an open entry strip in the standard independent parking lot.
export function parkingLayout(w,d){
 let p=createLayout(w,d,'S'); if(w<5||d<11)return p;
 p=paintRect(p,{x:0,z:0},{x:w-5,z:4},'P');
 if(d>=16)p=paintRect(p,{x:0,z:11},{x:w-5,z:15},'P');
 return p;
}
const serviceJobs={koban:3,police:20,fire:12,water:8,sewage:8,power:5};
const visitRates={shop:4,petshop:1,restaurant:2,office:.26,tower:.26,koban:.32,police:.3,park:1,parkingLot:1.5,parkingGarage:1.5};
export function lotPeople(o,category,area,parkingCapacity){
 const residents=area<=0?0:o.type==='house'?3:o.type==='apartment'?Math.max(8,Math.round(area/45)*3):o.type==='mansion'?Math.max(20,Math.round(area/20)*6):0;
 const jobs=area<=0?0:category==='business'?Math.max(2,Math.round(area/45)*(o.type==='tower'?12:o.type==='office'?4:1)):serviceJobs[o.type]||0;
 const units=['parkingLot','parkingGarage'].includes(o.type)?parkingCapacity:o.type==='park'?Math.max(1,Math.floor(o.w*o.d/20)):jobs;
 return {residents,jobs,visitCapacity:Math.max(0,Math.round(units*(visitRates[o.type]||0)))};
}
export function simulateLots(lots,describe,connect,day){
 const rows=new Map(), groups=new Map();
 for(const lot of lots){
  const {residents,jobs,visitCapacity}=describe(lot);
  const row={residents,jobs,visitCapacity,workers:0,visits:0};
  rows.set(lot.id,row);
  const net=connect(lot); if(net==null)continue;
  if(!groups.has(net))groups.set(net,{population:0,sites:[]});
  const g=groups.get(net); g.population+=residents; g.sites.push({id:lot.id,row});
 }
 for(const g of groups.values()){
  g.sites.sort((a,b)=>a.id-b.id);
  const positions=g.sites.reduce((sum,s)=>sum+s.row.jobs,0);
  const assigned=Math.min(Math.floor(g.population*.62),positions);
  let used=0;
  for(const {row} of g.sites){
   if(!row.jobs)continue;
   row.workers=Math.round(assigned*(used+row.jobs)/positions)-Math.round(assigned*used/positions);
   used+=row.jobs;
  }
  let trips=Math.floor(g.population*(.65+(day%5)*.06));
  const candidates=g.sites.filter(x=>x.row.visitCapacity>0);
  if(candidates.length){
   const start=day%candidates.length;
   let remaining=candidates.reduce((sum,s)=>sum+s.row.visitCapacity,0);
   for(let i=0;i<candidates.length;i++){
    const {row}=candidates[(start+i)%candidates.length];
    row.visits=Math.min(row.visitCapacity,Math.round(trips*row.visitCapacity/remaining));
    trips-=row.visits;remaining-=row.visitCapacity;
   }
  }
 }
 return rows;
}

export const GARAGE_MIN_SIZE=22, GARAGE_MIN_FLOORS=2, GARAGE_MAX_FLOORS=8, GARAGE_RAMP_W=6, GARAGE_FLOOR_H=3.2;
export const garageFloors=value=>Math.max(GARAGE_MIN_FLOORS,Math.min(GARAGE_MAX_FLOORS,Math.round(Number(value)||GARAGE_MIN_FLOORS)));
export function garageLayout(w,d,turn=0){
 turn=((turn%4)+4)%4;
 const sideways=turn%2===1, width=sideways?d:w, depth=sideways?w:d;
 let p=createLayout(width,depth,'S');
 for(const start of [3,14])p=paintRect(p,{x:0,z:start},{x:width-GARAGE_RAMP_W-1,z:start+4},'P');
 for(let i=0;i<turn;i++)p=rotateLayout(p);
 return {...p,garageTurn:turn};
}
export function rotateGarage(p){return garageLayout(p.d,p.w,(p.garageTurn||0)+1)}
export function garageRampCell(p,x,z){
 switch(p.garageTurn||0){
  case 1:return z>=p.d-GARAGE_RAMP_W;
  case 2:return x<GARAGE_RAMP_W;
  case 3:return z<GARAGE_RAMP_W;
  default:return x>=p.w-GARAGE_RAMP_W;
 }
}
export const garageCapacity=(p,floors)=>parkingSpots(p).length*garageFloors(floors);

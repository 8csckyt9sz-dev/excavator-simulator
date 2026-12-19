import {createLayout,paintRect,rotateLayout,parkingSpots} from './layout.js?v=51';

// Leave a drive aisle and an open entry strip in the standard independent parking lot.
export function parkingLayout(w,d){
 return fitSurfaceParking(createLayout(w,d,'S'),0);
}
// Lay out two rows facing a six-metre aisle, keeping a side lane open.
export function fitSurfaceParking(p,turn=p.parkingTurn||0){
 turn=((turn%4)+4)%4;
 let base=p;
 for(let i=0;i<(4-turn)%4;i++)base=rotateLayout(base);
 base={...base,cells:base.cells.replaceAll('P','S')};
 const c=base.cells.split(''), w=base.w,d=base.d;
 for(let aisle=5;aisle+5<d;aisle+=16){
  // The side access strip and aisle must be connected pavement.
  const side=Math.max(0,w-5);
  if(w<7||Array.from({length:6},(_,j)=>c[(aisle+j)*w+side]).some(v=>v!=='S'))continue;
  for(const z of [aisle-5,aisle+6])if(z+5<=d){
   let x=0;
   while(x+3<=side){
    const left=x;
    while(x<side&&Array.from({length:5},(_,j)=>c[(z+j)*w+x]).every(v=>v==='S')&&Array.from({length:6},(_,j)=>c[(aisle+j)*w+x]).every(v=>v==='S'))x++;
    const width=x-left;
    // Keep the aisle itself clear.
    if(width>=3)for(let j=0;j<5;j++)for(let k=left;k<x;k++)c[(z+j)*w+k]='P';
    if(x===left||x<side)x++;
   }
  }
 }
 base={...base,cells:c.join('')};for(let i=0;i<turn;i++)base=rotateLayout(base);
 return {...base,parkingTurn:turn,parkingAuto:true};
}
export function rotateSurfaceParking(p){
 return {...rotateLayout(p),parkingAuto:p.parkingAuto,parkingTurn:((p.parkingTurn||0)+1)%4};

}
const serviceJobs={koban:3,police:20,fire:12,water:8,sewage:8,power:5};
const visitRates={shop:4,petshop:1,restaurant:2,office:.26,tower:.26,koban:.32,police:.3,park:1,parkingLot:1.5,parkingGarage:1.5};
// Game balancing values in square metres of floor area per resident or job.
const homeArea={house:42,apartment:53,mansion:32};
const jobArea={shop:40,petshop:45,restaurant:36,contractor:48,factory:50,office:75,tower:95,koban:48,police:155,fire:75,water:110,sewage:140,power:145};
const count=(n)=>Math.max(0,Math.floor(Number(n)||0));
function withVisits(o,jobs,parkingCapacity){
 const units=['parkingLot','parkingGarage'].includes(o.type)?parkingCapacity:o.type==='park'?Math.max(1,Math.floor(o.w*o.d/20)):jobs;
 return Math.max(0,Math.round(units*(visitRates[o.type]||0)));
}
export function lotPeople(o,category,area,parkingCapacity){
 const floorArea=area*Math.max(1,count(o.floors));
 const residentCapacity=floorArea>0&&category==='home'?Math.max(1,Math.round(floorArea/homeArea[o.type])):0;
 const jobs=floorArea>0&&jobArea[o.type]?Math.max(1,Math.round(floorArea/jobArea[o.type])):0;
 return {floorArea,residentCapacity,jobs,visitCapacity:withVisits(o,jobs,parkingCapacity)};
}
function legacyPeople(o,category,area){
 const residents=area<=0?0:o.type==='house'?3:o.type==='apartment'?Math.max(8,Math.round(area/45)*3):o.type==='mansion'?Math.max(20,Math.round(area/20)*6):0;
 const jobs=area<=0?0:category==='business'?Math.max(2,Math.round(area/45)*(o.type==='tower'?12:o.type==='office'?4:1)):serviceJobs[o.type]||0;
 return {residents,jobs};
}
function allocate(sites,total,weight,apply){
 let remainingWeight=sites.reduce((sum,s)=>sum+weight(s),0);
 total=Math.min(total,remainingWeight);
 for(const s of sites){
  const w=weight(s);
  if(w>0){const n=Math.min(w,Math.round(total*w/remainingWeight));apply(s,n);remainingWeight-=w;total-=n;}
 }
}
// Actual occupancy is a saved daily snapshot, not a direct function of floors.
export function readActivity(lots,describe,snapshot){
 return new Map(lots.map(lot=>{
  const cap=describe(lot),prev=snapshot?.[lot.id];
  return [lot.id,{...cap,residents:Math.min(count(prev?.residents),cap.residentCapacity),workers:Math.min(count(prev?.workers),cap.jobs)}];
 }));
}
function groupsOf(lots,rows,connect){
 const groups=new Map();
 for(const lot of lots){const key=connect(lot);if(key==null)continue;if(!groups.has(key))groups.set(key,[]);groups.get(key).push(rows.get(lot.id));}
 return groups;
}
export function migrateActivity(lots,describe,connect,getLegacyArea){
 const rows=readActivity(lots,describe), legacy=new Map();
 for(const lot of lots){
  const {category,area}=getLegacyArea(lot),prev=legacyPeople(lot,category,area),row=rows.get(lot.id);
  row.residents=Math.min(prev.residents,row.residentCapacity);legacy.set(row,prev);
 }
 for(const sites of groupsOf(lots,rows,connect).values()){
  const total=Math.floor(sites.reduce((n,s)=>n+legacy.get(s).residents,0)*.62);
  allocate(sites,total,s=>legacy.get(s).jobs,(s,n)=>s.workers=Math.min(n,s.jobs));
 }
 return saveActivity(rows);
}
export const saveActivity=rows=>Object.fromEntries([...rows].map(([id,s])=>[id,{residents:s.residents,workers:s.workers}]));
export function nextActivity(lots,describe,connect,snapshot){
 const rows=readActivity(lots,describe,snapshot);
 for(const lot of lots){if(connect(lot)==null){const row=rows.get(lot.id);row.residents-=Math.ceil(row.residents*.05);row.workers=0;}}
 for(const sites of groupsOf(lots,rows,connect).values()){
  const sum=k=>sites.reduce((n,s)=>n+s[k],0);
  const capacity=sum('residentCapacity'),jobs=sum('jobs'),people=sum('residents');
  // Starter demand lets a residential street grow; connected jobs support further growth.
  const target=Math.min(capacity,12+Math.floor(jobs/.58));
  if(target>people)allocate(sites,Math.ceil((target-people)*.22),s=>s.residentCapacity-s.residents,(s,n)=>s.residents+=n);
  if(people>target)allocate(sites,Math.ceil((people-target)*.10),s=>s.residents,(s,n)=>s.residents-=n);
  const workers=Math.min(jobs,Math.floor(sum('residents')*.62)),staffed=sum('workers');
  if(staffed<workers)allocate(sites,workers-staffed,s=>s.jobs-s.workers,(s,n)=>s.workers+=n);
  if(staffed>workers)allocate(sites,staffed-workers,s=>s.workers,(s,n)=>s.workers-=n);
 }
 return saveActivity(rows);
}
export function visitsForDay(lots,rows,connect,day){
 const visits=Object.fromEntries(lots.map(lot=>[lot.id,0])), ids=new Map(lots.map(lot=>[rows.get(lot.id),lot.id]));
 for(const sites of groupsOf(lots,rows,connect).values()){
  const trips=Math.floor(sites.reduce((n,s)=>n+s.residents,0)*(.65+(day%5)*.06));
  const candidates=sites.filter(s=>s.visitCapacity>0);
  const start=day%Math.max(1,candidates.length);
  allocate(candidates.slice(start).concat(candidates.slice(0,start)),trips,s=>s.visitCapacity,(s,n)=>visits[ids.get(s)]=n);
 }
 return visits;
}

export const GARAGE_MIN_SIZE=22, GARAGE_MIN_FLOORS=2, GARAGE_MAX_FLOORS=8, GARAGE_RAMP_W=6, GARAGE_FLOOR_H=3.2;
export const garageFloors=value=>Math.max(GARAGE_MIN_FLOORS,Math.min(GARAGE_MAX_FLOORS,Math.round(Number(value)||GARAGE_MIN_FLOORS)));
export function garageLayout(w,d,turn=0){
 turn=((turn%4)+4)%4;
 const sideways=turn%2===1, width=sideways?d:w, depth=sideways?w:d;
 let p=createLayout(width,depth,'S');
 for(let aisle=8;aisle+5<depth;aisle+=16)for(const start of [aisle-5,aisle+6])if(start+5<=depth)p=paintRect(p,{x:0,z:start},{x:width-GARAGE_RAMP_W-1,z:start+4},'P');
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

// Sample more journeys as population grows without requiring one 3D model per citizen.
export function streetBudget(population){
 const scale=Math.sqrt(count(population));
 return {cars:Math.min(28,Math.ceil(scale*.58)),trips:Math.min(26,Math.ceil(scale*1.07)),interval:Math.max(.62,4.1-scale*.28)};
}

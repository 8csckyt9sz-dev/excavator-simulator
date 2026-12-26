import {createLayout,paintRect,rotateLayout,parkingSpots} from './layout.js?v=868';

// Leave a drive aisle and an open entry strip in the standard independent parking lot.
export function parkingLayout(w,d){
 return fitSurfaceParking(createLayout(w,d,'S'),0);
}
// Lay out two rows facing a six-metre aisle, keeping a side lane open.
export function fitSurfaceParking(p,preferTurn=p.parkingTurn||0){
 const {bayMarks,...old}=p;
 const clear={...old,cells:p.cells.replaceAll('P','S')};
 let winner=null;
 // Match the actual bay rectangles that the renderer and the simulator use.
 // Try aisle orientation and phase instead of leaving an entire unusable strip.
 for(let offset=0;offset<4;offset++){
  const turn=(preferTurn+offset+4)%4;
  let b=clear;for(let i=0;i<(4-turn)%4;i++)b=rotateLayout(b);
  const w=b.w,d=b.d, paved=b.cells;
  if(w<7||d<11)continue;
  for(const side of [1,-1]){
   const x0=side===1?0:4,x1=side===1?w-4:w,access=side===1?w-4:0;
   // A driveway from the perimeter is required; a strip trapped behind a building does not count.
   const laneFree=Array.from({length:d},(_,z)=>Array.from({length:4},(_,x)=>paved[z*w+access+x]==='S').every(Boolean));
   let north=-1,south=d;
   while(north+1<d&&laneFree[north+1])north++;
   while(south-1>=0&&laneFree[south-1])south--;
   for(let phase=0;phase<16;phase++){
    const c=paved.split(''),used=new Set();
    const mark=(l,r,t,b)=>{for(let z=t;z<b;z++)for(let x=l;x<r;x++)if(paved[z*w+x]==='S')used.add(z*w+x);};
    for(let aisle=phase;aisle+6<=d;aisle+=16){
     const end=aisle+5;
     if(end>north&&aisle<south)continue;
     let limit=side===1?x1:x0;
     const freeColumn=(x)=>{for(let z=aisle;z<=end;z++)if(paved[z*w+x]!=='S')return false;return true;};
     if(side===1)while(limit>x0&&freeColumn(limit-1))limit--;else while(limit<x1&&freeColumn(limit))limit++;
     const l=side===1?limit:x0,r=side===1?x1:limit;
     if(r-l<3)continue;
     let hasBays=false;
     for(const z of [aisle-5,aisle+6])if(z>=0&&z+5<=d){
      const stallColumn=x=>{for(let k=z;k<z+5;k++)if(paved[k*w+x]!=='S')return false;return true;};
      for(let x=l;x<r;){
       if(!stallColumn(x)){x++;continue;}
       const first=x;while(x<r&&stallColumn(x))x++;
       if(x-first>=3){hasBays=true;for(let j=z;j<z+5;j++)for(let k=first;k<x;k++)c[j*w+k]='P';}
      }
     }
     if(hasBays){mark(l,r,aisle,aisle+6);if(end<=north)mark(access,access+4,0,aisle+6);else mark(access,access+4,aisle,d);}
    }
    if(!used.size)continue;
    const plan={...b,cells:c.join('')}, count=parkingSpots(plan).length;
    if(!winner||count>winner.count||count===winner.count&&used.size<winner.access){
     let out=plan;for(let i=0;i<turn;i++)out=rotateLayout(out);
     winner={count,access:used.size,layout:{...out,parkingTurn:turn,parkingAuto:true,parkingLaneArea:used.size}};
    }
   }
  }
 }
 return winner?.layout??{...clear,parkingTurn:preferTurn,parkingAuto:true,parkingLaneArea:0};
}
export function rotateSurfaceParking(p){
 return {...rotateLayout(p),parkingAuto:p.parkingAuto,parkingLaneArea:p.parkingLaneArea,parkingTurn:((p.parkingTurn||0)+1)%4};
}
export function parkingAreaBreakdown(p,levels=1,ramp=0){
 const cells={S:0,P:0};for(const c of p.cells)if(c==='S'||c==='P')cells[c]++;
 const bayArea=parkingSpots(p).reduce((sum,b)=>sum+b.w*b.d,0)*levels;
 const rampArea=ramp*levels;
 const hasPlan=p.parkingAuto===true&&Number.isFinite(p.parkingLaneArea)&&!ramp;
 const laneArea=hasPlan?Math.min(cells.S,p.parkingLaneArea)*levels:null;
 return {bayArea,rampArea,laneArea,extraArea:Math.max(0,(cells.S+cells.P)*levels-bayArea-rampArea-(laneArea||0))};
}
const serviceJobs={koban:3,police:20,fire:12,water:8,sewage:8,power:5};
const visitRates={hospital:3.1,produceShop:7.5,butcherShop:6.5,fishShop:6.5,bakeryShop:8,cityHall:4.1,cramSchool:4.8,musicSchool:3.2,sportsSchool:5.3,pharmacy:6.2,postOffice:4.4,bank:3.8,gameShop:3.7,arcade:7.2,shop:4,petshop:1,restaurant:2,office:.26,tower:.26,koban:.32,police:.3,park:1,parkingLot:1.5,parkingGarage:1.5};
// Game balancing values in square metres of floor area per resident or job.
const homeArea={house:42,apartment:53,mansion:32};
const jobArea={hospital:68,produceShop:37,butcherShop:39,fishShop:37,bakeryShop:35,cityHall:64,middleSchool:138,highSchool:124,university:104,cramSchool:47,musicSchool:54,sportsSchool:72,pharmacy:37,postOffice:52,bank:55,gameShop:43,arcade:61,school:154,warehouse:62,shop:40,petshop:45,restaurant:36,contractor:48,factory:50,office:75,tower:95,koban:48,police:155,fire:75,water:110,sewage:140,power:145};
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
export function nextActivity(lots,describe,connect,snapshot,wellbeing=null){
 const rows=readActivity(lots,describe,snapshot);
 for(const lot of lots){if(connect(lot)==null){const row=rows.get(lot.id);row.residents-=Math.ceil(row.residents*.05);row.workers=0;}}
 for(const [component,sites] of groupsOf(lots,rows,connect)){
  const sum=k=>sites.reduce((n,s)=>n+s[k],0);
  const capacity=sum('residentCapacity'),jobs=sum('jobs'),people=sum('residents');
  // Starter demand lets a residential street grow; connected jobs support further growth.
  const score=wellbeing?.get(component);
  const attraction=score==null?1:.80+Math.max(0,Math.min(100,score))*.0035;
  const target=Math.min(capacity,12+Math.floor(jobs/.58*attraction));
  const speed=score==null?.22:.09+Math.max(0,Math.min(100,score))*.0018;
  if(target>people)allocate(sites,Math.ceil((target-people)*speed),s=>s.residentCapacity-s.residents,(s,n)=>s.residents+=n);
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
export const garageFloors=value=>Math.max(GARAGE_MIN_FLOORS,Math.min(Number.MAX_SAFE_INTEGER,Math.round(Number(value)||GARAGE_MIN_FLOORS)));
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
 return {cars:Math.min(100,Math.ceil(scale*.60)),trips:Math.min(72,Math.ceil(scale*.75)),interval:Math.max(.40,4.1-scale*.28)};
}

// Local development must exhaust usable opportunities before annexation.
// Development density is measured against the entire municipal boundary.
import {cityArea850,cityContains850,expandMunicipality850,civicActive850} from './civic-plans850.js?v=851';
import {planRoadMetres,roadKey} from './road-metre.js?v=830';
import {createObstacleIndex,CONTRACTOR_RADIUS} from './contractor-auto.js?v=790';
const CELL=500,URBAN_FILL=.10,CITY_FILL=.35,BORDER_CELLS=4;
const directions=['east','west','north','south'];
export function urbanPressure852(city,lots=[]){
 const cols=Math.ceil((city.east-city.west)/CELL),rows=Math.ceil((city.south-city.north)/CELL),cells=new Map();
 for(const o of lots){
  if(!o||['field','tree'].includes(o.type)||!Number.isFinite(o.w)||!Number.isFinite(o.d)||o.w<=0||o.d<=0||o.demolition790||o.job758?.from===0)continue;
  const l=Math.max(city.west,o.x-o.w/2),r=Math.min(city.east,o.x+o.w/2),t=Math.max(city.north,o.z-o.d/2),b=Math.min(city.south,o.z+o.d/2);
  if(r<=l||b<=t)continue;
  for(let x=Math.floor((l-city.west)/CELL);x<Math.ceil((r-city.west)/CELL);x++){
   for(let z=Math.floor((t-city.north)/CELL);z<Math.ceil((b-city.north)/CELL);z++){
    if(x<0||z<0||x>=cols||z>=rows)continue;
    const a=Math.max(0,Math.min(r,city.west+(x+1)*CELL)-Math.max(l,city.west+x*CELL))*Math.max(0,Math.min(b,city.north+(z+1)*CELL)-Math.max(t,city.north+z*CELL));
    const k=x+','+z;cells.set(k,(cells.get(k)||0)+a);
   }
  }
 }
 let urban=0;const border={east:0,west:0,north:0,south:0};
 for(const [k,a] of cells){
  const [x,z]=k.split(',').map(Number);
  if(a<CELL*CELL*URBAN_FILL)continue;
  urban++;
  if(x>=cols-2)border.east++;
  if(x<=1)border.west++;
  if(z<=1)border.north++;
  if(z>=rows-2)border.south++;
 }
 const ratio=urban/Math.max(1,rows*cols),eligible=directions.filter(d=>ratio>=CITY_FILL&&border[d]>=BORDER_CELLS&&!!expandMunicipality850(city,d));
 return {urban,ratio,border,eligible,area:cityArea850(city)};
}
export function mergerAllowed852(state,direction){
 if((state.parcels830||[]).filter(p=>['available','sold'].includes(p.status)).length>=8)return false;
 if((state.roadJobs790||[]).length||(state.civicPlans850||[]).some(p=>p.kind==='block'&&civicActive850(p)))return false;
 return urbanPressure852(state.city850,state.lots).eligible.includes(direction);
}
export function withdrawPremature852(state){
 const pending=(state.civicPlans850||[]).filter(p=>p.kind==='merge'&&civicActive850(p));
 if(!pending.length)return false;
 let changed=false;
 for(const p of pending)if(!mergerAllowed852(state,p.option?.direction)){
  p.status='invalid';p.reviewedDay=state.date;p.withdrawReason852='現市域の開発余地があるため、合併案を撤回しました。';
  const civil=(state.lots||[]).find(o=>o.id===p.civilId&&o.type==='civil790');if(civil?.company790)civil.company790.next=0;changed=true;
 }
 return changed;
}
const span=(a,b)=>({x:(a.x+b.x)/2,z:(a.z+b.z)/2,w:Math.abs(a.x-b.x)||10,d:Math.abs(a.z-b.z)||10});
const sig=parts=>parts.map(p=>[p.x,p.z,p.w,p.d].join(',')).sort().join('|');
export function extensionArea852(job){
 const parts=[...(job.roadParts810||[]),...(job.cornerBoxes810||[])];
 if(!parts.length)return null;
 const l=Math.min(...parts.map(p=>p.x-p.w/2)),r=Math.max(...parts.map(p=>p.x+p.w/2)),t=Math.min(...parts.map(p=>p.z-p.d/2)),b=Math.max(...parts.map(p=>p.z+p.d/2));
 return {x:(l+r)/2,z:(t+b)/2,w:r-l,d:b-t};
}
export function compileExtension852(job,roadMap,existing,settings){
 const [a,b]=job?.points||[];
 if(!a||!b||!roadMap.has(roadKey(a.x,a.z)))return null;
 const plan=planRoadMetres(a,b,roadMap,existing,10,0,false);
 if(plan.blocked||plan.metres<=0)return null;
 return {...plan,settings,roadParts810:plan.parts.map(p=>({...p,axis:a.z===b.z?'x':'z'}))};
}
export function validateExtension852(job,c,{roadMap,existing,settings,lotBoxes=[],pendingBoxes=[],protectedRoadBoxes=[],bound=10000,city}){
 const plan=compileExtension852(job,roadMap,existing,settings);if(!plan||Math.abs(plan.metres-job.plannedMetres810)>.001||sig(plan.roadParts810)!==sig(job.roadParts810))return false;
 if(!job.points.every(p=>Math.abs(p.x)<=bound-5&&Math.abs(p.z)<=bound-5&&Math.hypot(p.x-c.x,p.z-c.z)<=CONTRACTOR_RADIUS-5))return false;
 const idx=createObstacleIndex([...lotBoxes,...pendingBoxes,...protectedRoadBoxes]);
 return [...plan.parts,...job.cornerBoxes810].every(p=>(!city||cityContains850(city,p.x,p.z,p.w,p.d))&&!idx.blocked(p));
}
export function findRoadExtension852({company,edges,roadMap,existing,settings,lotBoxes=[],pendingBoxes=[],protectedRoadBoxes=[],bound=10000,city}){
 const idx=createObstacleIndex([...lotBoxes,...pendingBoxes,...protectedRoadBoxes]),nodes=new Map();
 for(const [a,b] of edges)for(const [p,q] of [[a,b],[b,a]]){
  const k=roadKey(p.x,p.z),v=nodes.get(k)||{p,neighbors:[]};v.neighbors.push(q);nodes.set(k,v);
 }
 // Start with the actual ends, then branch off straight sections when no ends are usable.
 const anchors=[...nodes.values()].filter(v=>Number.isInteger(v.p.x)&&Number.isInteger(v.p.z)&&v.neighbors.length<3)
  .sort((a,b)=>(a.neighbors.length-b.neighbors.length)*100+Math.hypot(a.p.x-company.x,a.p.z-company.z)-Math.hypot(b.p.x-company.x,b.p.z-company.z)).slice(0,64);
 const candidates=[];
 for(const {p,neighbors} of anchors){
  const occupied=new Set(neighbors.map(q=>Math.abs(q.x-p.x)>Math.abs(q.z-p.z)?(q.x>p.x?'E':'W'):(q.z>p.z?'S':'N')));
  for(const [dx,dz,dir] of [[1,0,'E'],[-1,0,'W'],[0,1,'S'],[0,-1,'N']]){
   if(occupied.has(dir))continue;
   for(const len of [90,60,40]){
    const b={x:p.x+dx*len,z:p.z+dz*len},a={x:p.x,z:p.z};
    const end={x:b.x,z:b.z,w:10,d:10},r=span(a,b);
    if(Math.abs(b.x)>bound-5||Math.abs(b.z)>bound-5||Math.hypot(b.x-company.x,b.z-company.z)>CONTRACTOR_RADIUS-5||idx.blocked(r)||idx.blocked(end)||city&&!cityContains850(city,b.x,b.z,10,10))continue;
    // Don't build a road into a corridor with no useful frontage.
    let sideSpace=0;
    for(const side of [-1,1])for(const fraction of [.45,.78]){
     const q={x:p.x+dx*len*fraction-dz*side*18,z:p.z+dz*len*fraction+dx*side*18,w:dx?22:24,d:dx?24:22};
     if((!city||cityContains850(city,q.x,q.z,q.w,q.d))&&!idx.blocked(q))sideSpace++;
    }
    if(!sideSpace)continue;
    const score=sideSpace*55+(neighbors.length===1?40:0)+len*.5-Math.hypot(p.x-company.x,p.z-company.z)*.3;
    candidates.push({a,b,score,end,dir});
   }
  }
 }
 candidates.sort((a,b)=>b.score-a.score);
 for(const {a,b,end} of candidates.slice(0,80)){
  const job={extension852:true,aligned810:true,name:'道路延伸',points:[a,b],axis:a.z===b.z?'x':'z'};
  const plan=compileExtension852(job,roadMap,existing,settings);
  if(!plan||plan.metres<30||plan.parts.some(p=>idx.blocked(p)||city&&!cityContains850(city,p.x,p.z,p.w,p.d)))continue;
  return {...job,roadParts810:plan.roadParts810,cornerBoxes810:roadMap.has(roadKey(b.x,b.z))?[]:[end],plannedMetres810:plan.metres};
 }
 return null;
}

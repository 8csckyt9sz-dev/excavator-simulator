// Municipal review is separate from the physical construction queue because a
// proposal is not a road, a land sale or an authorized earthwork.
export const CITY_START850=10000,CITY_MAX850=14000,MERGE_STEP850=2000;
export const cityDefault850=()=>({west:-CITY_START850,east:CITY_START850,north:-CITY_START850,south:CITY_START850});
export function normalizeCity850(value){
 const d=cityDefault850(),v=value||{};
 for(const k of Object.keys(d)){
  const n=Number(v[k]),positive=k==='east'||k==='south';
  if(Number.isFinite(n)){
   const m=Math.round(Math.abs(n)/MERGE_STEP850)*MERGE_STEP850;
   d[k]=(positive?1:-1)*Math.min(CITY_MAX850,Math.max(CITY_START850,m));
  }
 }
 return d;
}
export const cityRadius850=c=>Math.max(-c.west,c.east,-c.north,c.south);
export const cityArea850=c=>(c.east-c.west)*(c.south-c.north)/1e6;
export function cityContains850(c,x,z,w=0,d=0){return x-w/2>=c.west-.001&&x+w/2<=c.east+.001&&z-d/2>=c.north-.001&&z+d/2<=c.south+.001;}
export const citySizeLabel850=c=>((c.east-c.west)/1000)+' × '+((c.south-c.north)/1000)+' km';
export function cityBarrierBoxes850(c){
 const b=cityRadius850(c),out=[];
 const add=(x,z,w,d)=>{if(w>.001&&d>.001)out.push({x,z,w,d})};
 add((-b+c.west)/2,0,c.west+b,2*b);add((b+c.east)/2,0,b-c.east,2*b);
 add(0,(-b+c.north)/2,2*b,c.north+b);add(0,(b+c.south)/2,2*b,b-c.south);
 return out;
}
export function expandMunicipality850(city,direction){
 const prior=normalizeCity850(city),after={...prior};
 if(!Object.hasOwn(after,direction))return null;
 const negative=direction==='west'||direction==='north',key=direction;
 if(Math.abs(prior[key])>=CITY_MAX850)return null;
 after[key]+=negative?-MERGE_STEP850:MERGE_STEP850;
 const x=direction==='east'?(prior.east+after.east)/2:direction==='west'?(prior.west+after.west)/2:(prior.west+prior.east)/2;
 const z=direction==='north'?(prior.north+after.north)/2:direction==='south'?(prior.south+after.south)/2:(prior.north+prior.south)/2;
 const area=cityArea850(after)-cityArea850(prior),strip={x,z,w:['east','west'].includes(direction)?MERGE_STEP850:prior.east-prior.west,d:['north','south'].includes(direction)?MERGE_STEP850:prior.south-prior.north};
 return {direction,prior,after,strip,area,maintenance:Math.round(area*2500)};
}
export const municipalMaintenance850=city=>Math.round(Math.max(0,cityArea850(city)-400)*2500);
export function mergeOption850(city,anchor){
 let choices=['east','west','north','south'].map(d=>expandMunicipality850(city,d)).filter(Boolean);
 const p=anchor||{x:0,z:0};
 return choices.sort((a,b)=>Math.hypot(a.strip.x-p.x,a.strip.z-p.z)-Math.hypot(b.strip.x-p.x,b.strip.z-p.z))[0]||null;
}
export function normalizeCivicPlans850(list){
 return (Array.isArray(list)?list:[]).filter(p=>p&&typeof p.id==='string'&&['block','merge'].includes(p.kind)&&['pending','approved','started','rejected','invalid','merged'].includes(p.status));
}
export const civicActive850=p=>p.status==='pending'||p.status==='approved';
export const civicPending850=list=>list.filter(civicActive850);
export function changeReview850(p,decision,now,day){
 if(!p||!civicActive850(p)||!['approved','rejected','invalid','started','merged'].includes(decision))return false;
 if(['started','merged'].includes(decision)&&p.status!=='approved')return false;
 if(decision==='approved'&&p.status!=='pending')return false;
 p.status=decision;p.reviewedAt=now;p.reviewedDay=day;return true;
}
export function blockArea850(points){
 if(!points?.length)return null;
 const xs=points.map(p=>p.x),zs=points.map(p=>p.z),left=Math.min(...xs),right=Math.max(...xs),top=Math.min(...zs),bottom=Math.max(...zs);
 if(![left,right,top,bottom].every(Number.isFinite)||right<=left||bottom<=top)return null;
 return {x:(left+right)/2,z:(top+bottom)/2,w:right-left,d:bottom-top};
}
export function districtNeeds850({population=0,homes=0,housingCapacity=0,schoolGap=0,jobs=0,voices=[]}={}){
 const pop=Math.max(0,Math.floor(population)),freeHomes=Math.max(0,housingCapacity-pop),housing=Math.max(0,Math.ceil(pop*.12)-freeHomes),
 jobGap=Math.max(0,Math.ceil(pop*.62)-jobs),voice=key=>Math.max(0,voices.find(v=>v.key===key)?.count||0);
 const need=[
  {id:'homes',label:'住宅',group:'housing',n:housing,unit:'人',type:'house'},
  {id:'jobs',label:'就業',group:'office',n:jobGap,unit:'人',type:'office'},
  {id:'school',label:'通学',group:'public',n:schoolGap,unit:'人',type:'school'},
  {id:'shops',label:'買い物',group:'retail',n:voice('shops'),unit:'人',type:'shop'},
  {id:'parks',label:'公園',group:'public',n:voice('parks'),unit:'人',type:'park'},
  {id:'health',label:'通院',group:'public',n:voice('health'),unit:'人',type:'hospital'},
  {id:'parking',label:'駐車',group:'public',n:voice('parking'),unit:'台',type:'parkingLot'},
  {id:'utilities',label:'ライフライン',group:'utilities',n:voice('utilities'),unit:'人'}
 ];
 // Use relative local shortages rather than fixed random "votes". These
 // are projections, not individual simulated ballots.
 const active=need.filter(v=>v.n>0),ranking=active.slice().sort((a,b)=>b.n-a.n);
 const focus=ranking.find(v=>v.group!=='utilities')||ranking[0]||null;
 const unmet=need.reduce((n,v)=>n+Math.min(pop,v.n),0),pressure=pop?Math.min(1,unmet/Math.max(1,pop*2)):0;
 const support=Math.round(pop*(.28+.45*pressure)),opposed=Math.round(pop*(.22-.08*pressure));
 return {pop,homes,freeHomes,needs:need,focus,pressure,support,opposed,undecided:Math.max(0,pop-support-opposed)};
}

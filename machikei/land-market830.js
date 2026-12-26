// Private land sales and construction reservations; no change to city treasury.
import {developParcel} from './parcel-development.js?v=860';
import {footprintEnvelope856} from './height-envelope856.js?v=856';
import {paintRect,boundsOf,rotateLayout,parkingSpots,useCounts} from './layout.js?v=760';
export const WORK_HOURS830=[480,1020];
export const autoWorking830=minute=>minute>=WORK_HOURS830[0]&&minute<WORK_HOURS830[1];
export const LAND_SALE_DELAY830=36;
export const LAND_BUY_INTERVAL830=60;
const FRONT_TURN={north:0,east:1,south:2,west:3};
export const facingFor830=turn=>[Math.PI,Math.PI/2,0,-Math.PI/2][((turn%4)+4)%4];
const normalTurn=(v,fallback=0)=>Number.isInteger(v)?((v%4)+4)%4:FRONT_TURN[v]??fallback;
const typeClass=(type,defs)=>defs[type]?.[6]==='home'?'housing':['office','tower','factory','warehouse','hotel790','repair790'].includes(type)?'office':'retail';
const idHash=id=>[...String(id)].reduce((n,c)=>Math.imul(n,31)+c.charCodeAt(0)|0,0)>>>0;
export function plotDimensions830(plot,turn=plot.turn??0){
 turn=normalTurn(turn);
 return {w:turn%2?plot.d:plot.w,d:turn%2?plot.w:plot.d,turn};
}
function fitType(type,def,plot,turn){
 const {w,d}=plotDimensions830(plot,turn);
 if(type==='house')return w>=9&&d>=13;
 // Compact urban offices can occupy a modest frontage, with a lower height
 // envelope and frontage access instead of an impossible large parking apron.
 if(type==='office')return w>=12&&d>=15;
 if(type==='apartment')return w>=13&&d>=17;
 const mw=Math.ceil(def[4]*(type==='apartment'?.62:.73)),md=Math.ceil(def[5]*(type==='apartment'?.65:.70));
 return w>=Math.max(9,mw)&&d>=Math.max(13,md);
}
export function plotFront830(plot,type,defs){
 const primary=normalTurn(plot.turn,normalTurn(plot.front,0)),options=[primary];
 for(const f of plot.frontOptions||[]){const t=normalTurn(typeof f==='object'?(f.turn??f.front??f.side):f,primary);if(!options.includes(t))options.push(t);}
 const def=defs[type];if(!def)return null;
 const home=typeClass(type,defs)==='housing';
 // Preserve the planned front wherever possible. At a corner favor the
 // southern yard for homes, and the wide visible street for businesses.
 const valid=options.filter(t=>fitType(type,def,plot,t));
 if(!valid.length)return null;
 valid.sort((a,b)=>{
  if(home){const sun=t=>t===0?3:t===2?2:1;return sun(b)-sun(a)||(a===primary?-1:1);}
  const width=t=>plotDimensions830(plot,t).w;
  const road=t=>Number(plot.frontWidths?.[['north','east','south','west'][t]])||0;
  return road(b)-road(a)||width(b)-width(a)||(a===primary?-1:1);
 });
 return valid[0];
}
export function quoteLand830(plot,group){
 const rate=group==='housing'?13500:group==='retail'?24000:19000;
 return Math.round((plot.w*plot.d)*rate/1000)*1000;
}
// Nearby competition uses all completed structures and all already purchased
// sites, not the last 24 citywide buildings. Spatial buckets keep this local.
const competitionFamily841=type=>({
 shop:'food-market',supermarket790:'food-market',produceShop:'fresh-food',fishShop:'fresh-food',butcherShop:'fresh-food',tofuShop776:'fresh-food',
 deliShop776:'fresh-food',bakeryShop:'snacks',sweetsShop776:'snacks',teaShop776:'snacks',
 restaurant:'dining',familyRestaurant790:'dining',coffeeShop776:'dining',gameShop:'games',arcade:'games',
 clinic790:'health',pharmacy:'health',office:'offices',tower:'offices',hotel790:'lodging',warehouse:'industry',factory:'industry',repair790:'industry'
})[type]||type;
function localCompetition841(plots,neighbors){
 const size=240,bins=new Map();
 for(const n of neighbors){
  const type=n.type||n.buildingType;
  if(!type||n.demolition790||!Number.isFinite(n.x)||!Number.isFinite(n.z))continue;
  const key=Math.floor(n.x/size)+','+Math.floor(n.z/size);
  if(!bins.has(key))bins.set(key,[]);bins.get(key).push({...n,type});
 }
 const byPlot=new Map();
 for(const p of plots){
  const exact=new Map(),family=new Map(),wideExact=new Map();
  const x=Math.floor(p.x/size),z=Math.floor(p.z/size);
  for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)for(const n of bins.get((x+i)+','+(z+j))||[]){
   // Use edge-to-edge distance, so adjacent large lots count as neighbors.
   const d=Math.hypot(Math.max(0,Math.abs(p.x-n.x)-(p.w+(n.w||0))/2),Math.max(0,Math.abs(p.z-n.z)-(p.d+(n.d||0))/2));
   if(d>560)continue;
   const narrow=Math.max(0,1-d/250),wide=Math.max(0,1-d/560),f=competitionFamily841(n.type);
   exact.set(n.type,(exact.get(n.type)||0)+narrow+(d<60?.7:0));
   wideExact.set(n.type,(wideExact.get(n.type)||0)+wide);
   family.set(f,(family.get(f)||0)+narrow);
  }
  byPlot.set(p.id,{exact,family,wideExact});
 }
 return byPlot;
}
const clampPriority856=n=>Math.max(0,Math.min(3,Number(n)||0));
export function chooseBuyer830(plots,choices,defs,recent=[],now=0,neighbors=[],localPriority=()=>0,eligible=()=>true){
 const distinct=new Map();for(const c of choices)if(!distinct.has(c.type))distinct.set(c.type,c);
 const candidate=[],groupRanks=new Map(),typeRanks=new Map(),competition=localCompetition841(plots.filter(p=>p.status==='available'),neighbors);
 for(const {type,group:rawGroup} of distinct.values()){
  const def=defs[type];if(!def)continue;
  const group=rawGroup||typeClass(type,defs);
  if(!groupRanks.has(group))groupRanks.set(group,groupRanks.size);
  const rank=typeRanks.get(group)||0;typeRanks.set(group,rank+1);
  const repeats=recent.filter(t=>t===type).length;
  for(const p of plots){
   if(p.status!=='available'||!eligible(p,type,group))continue;
   const turn=plotFront830(p,type,defs);if(turn===null)continue;
   const size=plotDimensions830(p,turn),area=size.w*size.d,reference=def[4]*def[5],ratio=area/reference;
   const local=competition.get(p.id),same=local?.exact.get(type)||0,family=local?.family.get(competitionFamily841(type))||0,
    wide=local?.wideExact.get(type)||0;
   // Detached housing naturally clusters, as do offices and industrial
   // districts. Retail duplicates, on the other hand, cannibalize the local
   // catchment. Prefer complementary shops without hard-blocking lawful fits.
   let competitionCost=group==='housing'?(type==='house'?.07:.20)*Math.min(5,same):
     group==='retail'?same*1.85+family*.23+(['supermarket790','homeCenter790'].includes(type)?wide*.55:0):
       same*.55+family*.12;
   const score=Math.abs(Math.log(Math.max(.1,ratio)))+groupRanks.get(group)*.43+rank*.022+
    repeats*(group==='housing'?.035:.11)+competitionCost-(p.preferredGroup850===group?.55:0)+(idHash(p.id+type)%100)*.0003-clampPriority856(localPriority(p,type));
   candidate.push({p,type,group,turn,score});
  }
 }
 candidate.sort((a,b)=>a.score-b.score||String(a.p.id).localeCompare(String(b.p.id)));
 const c=candidate[0];if(!c)return null;
 return {...c.p,status:'sold',buyerGroup:c.group,buildingType:c.type,turn:c.turn,price:c.p.listPrice||quoteLand830(c.p,c.group),soldAt:now,readyAt:now+LAND_SALE_DELAY830};
}
export function makePurchasedLayout830(plot,defs){
 const type=plot.buildingType,def=defs[type];if(!def)return null;
 const {w,d,turn}=plotDimensions830(plot,plot.turn);
 if(!fitType(type,def,plot,turn))return null;
 let p=developParcel(type,w,d,0,idHash(plot.id),def,plot.id);
 // A big parcel is not a reason to enlarge a detached home or tiny store
 // to its entire depth. Keep the lot boundary and give it functional yard space.
 const b=boundsOf(p);
 if(b&&b.rectangular){
  const {w:capW,d:capD}=footprintEnvelope856(type,def,w,d,plot.id);
  const bw=Math.min(b.w,capW),bd=Math.min(b.d,capD);
  if(bw!==b.w||bd!==b.d){
   const x=b.x+Math.floor((b.w-bw)/2),z=b.z;
   p=paintRect(p,{x:b.x,z:b.z},{x:b.x+b.w-1,z:b.z+b.d-1},'G');
   p=paintRect(p,{x,z},{x:x+bw-1,z:z+bd-1},'B');
  }
 }
 for(let i=0;i<turn;i++)p=rotateLayout(p);
 if(p.w!==plot.w||p.d!==plot.d||!useCounts(p).B)return null;
 return p;
}
export function nextMoveIn830(lot,info,occupancy,group){
 if(group!=='housing'||!info.residentCapacity)return occupancy||{residents:0,workers:0};
 const arrived=lot.type==='house'?Math.min(3,info.residentCapacity):Math.min(info.residentCapacity,Math.max(2,Math.ceil(info.residentCapacity*.12)));
 return {residents:Math.max(occupancy?.residents||0,arrived),workers:occupancy?.workers||0};
}

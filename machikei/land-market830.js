// Private land sales and construction reservations; no change to city treasury.
import {developParcel} from './parcel-development.js?v=790';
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
export function chooseBuyer830(plots,choices,defs,recent=[],now=0){
 const distinct=new Map();for(const c of choices)if(!distinct.has(c.type))distinct.set(c.type,c);
 const candidate=[];
 let rank=0;
 for(const {type,group} of distinct.values()){
  const def=defs[type];if(!def)continue;
  const repeats=recent.filter(t=>t===type).length;
  for(const p of plots){
   if(p.status!=='available')continue;
   const turn=plotFront830(p,type,defs);if(turn===null)continue;
   const size=plotDimensions830(p,turn),area=size.w*size.d,reference=def[4]*def[5];
   const ratio=area/reference;
   // Prefer the correct scale of parcel, never cram a major building onto a tiny lot.
   const score=Math.abs(Math.log(Math.max(.1,ratio)))+rank*.11+repeats*.19+(idHash(p.id+type)%100)*.0003;
   candidate.push({p,type,group:group||typeClass(type,defs),turn,score});
  }
  rank++;
 }
 candidate.sort((a,b)=>a.score-b.score||String(a.p.id).localeCompare(String(b.p.id)));
 const c=candidate[0];if(!c)return null;
 return {...c.p,status:'sold',buyerGroup:c.group,buildingType:c.type,turn:c.turn,price:c.p.listPrice||quoteLand830(c.p,c.group),soldAt:now,readyAt:now+LAND_SALE_DELAY830};
}
export function makePurchasedLayout830(plot,defs){
 const type=plot.buildingType,def=defs[type];if(!def)return null;
 const {w,d,turn}=plotDimensions830(plot,plot.turn);
 if(!fitType(type,def,plot,turn))return null;
 let p=developParcel(type,w,d,0,idHash(plot.id));
 // A big parcel is not a reason to enlarge a detached home or tiny store
 // to its entire depth. Keep the lot boundary and give it functional yard space.
 const b=boundsOf(p);
 if(b&&b.rectangular){
  const capW=type==='house'?11:Math.max(9,Math.round(def[4]*.92));
  const capD=type==='house'?12:Math.max(9,Math.round(def[5]*.82));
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

// Gameplay height envelope, not an actual structural or legal zoning calculation.
// A building needs both a suitable site and a real footprint; long narrow sites
// and tiny building cores cannot produce implausibly tall structures.
import {boundsOf} from './layout.js?v=760';
import {HOME_FLOORS} from './housing-types.js?v=759';
export const OFFICE_FLOORS856=Object.freeze({office:40,tower:150});
const PROFILES=Object.freeze({
 house:[3,.40,.37,.70,.62],apartment:[2,.35,.32,.55,.50],
 danchi:[6,.50,.47,.65,.60],mansion:[20,.85,.80,1.10,1.02],
 highMansion:[50,1.05,1.00,1.40,1.25],superMansion:[150,1.40,1.30,2.25,1.95],
 office:[40,.85,.80,1.15,1.04],tower:[150,1.40,1.30,2.25,1.95]
});
export const hasHeightEnvelope856=type=>Object.hasOwn(PROFILES,type);
const num=(n,alt=0)=>Number.isFinite(+n)&&+n>0?+n:alt;
const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
export function siteFloorCap856(type,lot,footprint){
 const p=PROFILES[type];if(!p)return null;
 const w=num(lot?.w,1),d=num(lot?.d,1);
 // Actual painted building cells take precedence over the lot's bounding box.
 // Existing unpainted legacy buildings use their recorded building dimensions.
 const layout=lot?.layout??(typeof lot?.cells==='string'?lot:null);
 const b=footprint??(layout&&typeof layout.cells==='string'?boundsOf(layout):null);
 let bw,bdepth,area;
 if(b){bw=Math.min(w,num(b.w,1));bdepth=Math.min(d,num(b.d,1));area=clamp(num(b.count,bw*bdepth),1,bw*bdepth);}
 else if(layout&&typeof layout.cells==='string'){bw=bdepth=area=1;}
 else {bw=Math.min(w,num(lot?.bw,w*.70));bdepth=Math.min(d,num(lot?.bd,d*.69));area=bw*bdepth;}
 // Footprint slenderness also discounts sparse/disconnected painted area.
 // Site area, shortest plot edge, shortest supporting footprint edge, actual area.
 const solid=Math.sqrt(area/Math.max(1,bw*bdepth)),short=Math.min(bw,bdepth)*solid;
 const typeMax=HOME_FLOORS[type]??OFFICE_FLOORS856[type]??p[0];
 return Math.max(1,Math.min(typeMax,Math.floor(Math.min(Math.min(w,d)*p[1],Math.sqrt(w*d)*p[2],short*p[3],Math.sqrt(area)*p[4])+1e-9)));
}
// An existing tall building remains in place. Preserve even an ongoing approved
// construction job; only FUTURE growth is clamped to the current envelope.
export function preservedFloorCap856(type,lot,footprint){
 const cap=siteFloorCap856(type,lot,footprint);
 return cap==null?null:Math.max(cap,Math.floor(num(lot?.floors)),Math.floor(num(lot?.job758?.to)));
}
export function siteGrowthTarget856(type,lot,requested,footprint){
 const cap=preservedFloorCap856(type,lot,footprint);
 return cap==null?requested:Math.max(Math.floor(num(lot?.floors)),Math.min(cap,Math.max(1,Math.floor(num(requested,1)))));
}
// Stable pseudo-randomness: proposals reproduce when reopening a saved map.
const hash=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;};
const unit=s=>hash(s)/4294967295;
// Survey varied dimensions for the demand type. Keep all dimensions bounded,
// integer 1 m grid. Smaller candidates are retained for infill.
export function siteSizeCandidates856(type,def,seed=''){
 const w=num(def?.[4],20),d=num(def?.[5],20),big=hasHeightEnvelope856(type)&&!['house','apartment'].includes(type);
 const max=big?120:Math.max(18,Math.min(70,Math.ceil(Math.max(w,d)*1.65)));
 const scale=big?1.10+unit(seed+type)*.75:.85+unit(seed+type)*.55;
 const shape=.85+unit(type+seed+'aspect')*.35;
 const minW=type==='house'?9:Math.max(9,Math.ceil(w*(type==='apartment'?.62:.73)));
 const minD=type==='house'?13:Math.max(13,Math.ceil(d*(type==='apartment'?.65:.70)));
 const dimensions=(s,a=1)=>({w:clamp(Math.round(w*s*a),minW,Math.max(max,minW)),d:clamp(Math.round(d*s/a),minD,Math.max(max,minD))});
 const choices=[dimensions(scale,shape),dimensions(1.0,1),dimensions(.76,1),dimensions(big?1.65:1.25,1.08)];
 return choices.filter((q,i)=>choices.findIndex(v=>v.w===q.w&&v.d===q.d)===i);
}
// Split usable frontage into unequal, contiguous integer plots, conserving
// its entire span and not leaving tiny slivers. No single site grows arbitrarily.
export function frontageWidths856(length,target,seed='',minimum=10,maximum=80){
 length=Math.floor(length);if(length<minimum)return [];
 minimum=Math.max(1,Math.round(minimum));maximum=Math.max(minimum,Math.round(maximum));target=clamp(Math.round(target),minimum,maximum);
 const count=Math.max(Math.ceil(length/maximum),Math.min(Math.floor(length/minimum),Math.max(1,Math.round(length/target))));
 const base=Math.floor(length/count),extra=length%count,out=Array.from({length:count},(_,i)=>base+(i<extra?1:0));
 // Transfer frontage between neighbours. This keeps exact integer total/coverage.
 for(let i=0;i<count-1;i++){
  const direction=unit(seed+'direction'+i)>.5?1:-1,from=direction>0?i:i+1,to=direction>0?i+1:i;
  const amount=Math.min(Math.max(1,Math.round(base*(.15+unit(seed+'width'+i)*.25))),out[from]-minimum,maximum-out[to]);
  if(amount>0){out[from]-=amount;out[to]+=amount;}
 }
 return out;
}
// Roadside profile varies by road and side, including wider development plots,
// and retains fallback smaller depths when neighbouring land is occupied.
export function roadsideDimensions856(line,side){
 const key=[line.axis,line.c,line.lo,side].join(':');
 const wide=15+Math.floor(unit(key+'width')*22);
 const depth=18+Math.floor(unit(key+'depth')*30);
 return {wide,depths:[...new Set([depth,Math.max(18,Math.round(depth*.74)),18,14])]};
}
// The chosen building footprint should itself grow with the site instead of
// being clipped to one catalog reference for every office and condominium.
export function footprintEnvelope856(type,def,w,d,seed=''){
 if(type==='house')return {w:Math.min(w,11),d:Math.min(d,12)};
 const variable=hasHeightEnvelope856(type)&&!['house','apartment'].includes(type);
 const scale=variable?1.5+.40*unit(seed+type):1.03+.32*unit(seed+type);
 const maxW=variable?100:70,maxD=variable?100:70;
 return {w:Math.max(1,Math.min(w,maxW,Math.max(9,Math.round(num(def?.[4],w)*scale)))),d:Math.max(1,Math.min(d,maxD,Math.max(9,Math.round(num(def?.[5],d)*scale))))};
}

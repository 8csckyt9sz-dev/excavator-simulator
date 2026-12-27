// Game-world household service satisfaction and estimated commercial demand.
// Rates are balancing values, not observed real-world revenue or individual votes.
export const FOOD856=new Set(['shop','supermarket790','produceShop','butcherShop','fishShop','bakeryShop','dryShop776','tofuShop776','deliShop776']);
export const SHOP_FLOORS856=Object.freeze(Object.fromEntries([
 ...['shop','produceShop','butcherShop','fishShop','bakeryShop','bookShop776','teaShop776','sweetsShop776','dryShop776','tofuShop776','deliShop776','clothesShop776','coffeeShop776','pharmacy','salon790','laundry790','restaurant','familyRestaurant790','gameShop','petshop'].map(t=>[t,3]),
 ...['supermarket790','homeCenter790','arcade','bank'].map(t=>[t,5])
]));
export const isShop856=t=>Object.hasOwn(SHOP_FLOORS856,t);
const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n));
const ratio=(n,d)=>d>0?clamp(n/d):1;
const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const finite=n=>Number.isFinite(n)?Math.max(0,n):0;
export const satisfactionLabels856={shops:'買い物',parks:'公園',health:'医療',parking:'駐車場',utilities:'ライフライン',safety:'治安・消防',education:'教育',jobs:'仕事',traffic:'交通'};
const WEIGHT={shops:12,parks:7,health:12,parking:8,utilities:20,safety:13,education:12,jobs:12,traffic:4};
export function scoreHouse856(h){
 const n=Math.max(1,h.residents||0);
 return {shops:(h.shops??Infinity)<=450?1:0,parks:(h.parks??Infinity)<=350?1:0,
  health:h.health?1:0,parking:h.parkingDemand!=null?ratio(h.parkingDemand-finite(h.parking),h.parkingDemand):clamp(1-finite(h.parking)/Math.max(1,n*.45)),utilities:finite(h.utilityRatio??(h.utilities?1:0)),
  safety:clamp(h.safety??0),education:h.educationDemand!=null?ratio(finite(h.educationServed),h.educationDemand):clamp(h.education??1),jobs:clamp(h.jobs??1),traffic:clamp(h.traffic??1)};
}
export function satisfaction856(homes){
 const rows=homes.filter(h=>h.residents>0),n=rows.reduce((a,h)=>a+h.residents,0),parts=Object.fromEntries(Object.keys(WEIGHT).map(k=>[k,0])),components=new Map();
 for(const h of rows){
  const values=scoreHouse856(h),score=Object.keys(WEIGHT).reduce((s,k)=>s+WEIGHT[k]*values[k],0);
  for(const k of Object.keys(parts))parts[k]+=values[k]*h.residents;
  const c=components.get(h.component)||{n:0,sum:0};c.n+=h.residents;c.sum+=score*h.residents;components.set(h.component,c);
 }
 const percent=(served,need)=>need<=0?100:served>=need?100:Math.min(99.9,Math.round(served/need*1000)/10);
 for(const k of Object.keys(parts))parts[k]=n?percent(parts[k],n):null;
 // These two measures have real numerator/denominator counts, unlike opinion
 // scores. Count the actual children and cars rather than weighting by adults.
 if(n&&rows.every(h=>h.educationDemand!=null))parts.education=percent(rows.reduce((a,h)=>a+finite(h.educationServed),0),rows.reduce((a,h)=>a+finite(h.educationDemand),0));
 if(n&&rows.every(h=>h.parkingDemand!=null))parts.parking=percent(rows.reduce((a,h)=>a+Math.max(0,finite(h.parkingDemand)-finite(h.parking)),0),rows.reduce((a,h)=>a+finite(h.parkingDemand),0));
 const score=n?Math.round(Object.keys(WEIGHT).reduce((s,k)=>s+WEIGHT[k]*parts[k]/100,0)):null;
 return {n,score,parts,components:new Map([...components].map(([k,v])=>[k,Math.round(v.sum/v.n)]))};
}
// Nearby household demand is divided among actual connected stores. More shops
// split customers; large stores do not magically suppress distant shopping needs.
export function shopEconomy856(homes,stores){
 const out=new Map(stores.map(s=>[s.id,{visits:0,capacity:Math.max(0,s.visitCapacity||0),workers:s.workers||0,jobs:s.jobs||0,floorArea:s.floorArea||0}]));
 const bins=new Map(),size=450;
 for(const s of stores){if(s.component==null||!s.visitCapacity)continue;const k=Math.floor(s.x/size)+','+Math.floor(s.z/size);if(!bins.has(k))bins.set(k,[]);bins.get(k).push(s);}
 for(const h of homes){
  if(h.component==null||!h.residents)continue;
  const candidates=[],x=Math.floor(h.x/size),z=Math.floor(h.z/size);
  for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)for(const s of bins.get((x+i)+','+(z+j))||[]){
   if(s.component!==h.component)continue;
   const d=distance(h,s);if(d>900)continue;
   candidates.push({s,w:Math.sqrt(s.visitCapacity)*Math.max(.16,1-d/1050)});
  }
  const total=candidates.reduce((a,v)=>a+v.w,0);if(!total)continue;
  for(const {s,w} of candidates)out.get(s.id).visits+=h.residents*.65*w/total;
 }
 for(const a of out.values()){
  a.visits=Math.round(a.visits);a.served=Math.min(a.visits,a.capacity);
  a.sales=a.served*1400; // illustrative basket
  a.operating=Math.round(a.capacity*1400*(.52+.16*ratio(a.workers,a.jobs))); // fixed scale and staffed operating cost
  a.profit=a.sales-a.operating;
 }
 return out;
}
export function localFoodPressure856(homes,component,plot){
 return homes.reduce((n,h)=>n+(h.component===component&&h.shops>450&&(!plot||distance(h,plot)<=450)?h.residents:0),0);
}
export function growthEconomy856(e){
 const jobs=e?.jobs||0,workers=e?.workers||0,cap=e?.capacity||0,visits=e?.visits||0;
 return {jobs,workers,visits,cap,staffRequired:Math.ceil(jobs*.75),visitsRequired:Math.ceil(cap*.80),profitable:(e?.profit||0)>0,
  ready:!!jobs&&!!cap&&workers>=Math.ceil(jobs*.75)&&visits>=Math.ceil(cap*.80)&&(e?.profit||0)>0};
}
export function developmentStock856(plots,demand,usable){
 const total=Math.max(0,(demand.housing||0)+(demand.retail||0)+(demand.office||0));
 const needed=Math.min(28,Math.max(3,Math.ceil(total/4)+3));
 const suitable=plots.filter(p=>p.status==='sold'||usable(p)).length;
 // Approved roadside and block lots are both inventory. No speculative road
 // expansion in a network with no buyers; genuine unmet need can override.
 return {needed,suitable,wait:total<=.10||suitable>=needed};
}

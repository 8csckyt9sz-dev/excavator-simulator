// Annual municipal budget benchmarks, divided across 365 simulated days.
// Game approximations, not statutory national/prefectural payment rates.
// Kumamoto city R8 road upkeep budget 652,547,000 yen; about 1,780 km city roads.
// Kumamoto city R7 sewer daily upkeep 700,000,000 yen/year for 2,800 km.
// Kikuchi FY2024 budget 80,167,000 yen prefectural project contributions.
// https://www.city.kumamoto.jp/kiji00369192/3_69192_489154_up_pshvk7a5.pdf
// https://www.city.kumamoto.jp/sicho/kiji00362228/index.html
// https://www.city.kikuchi.lg.jp/dl/40ed0e471857553bf2bf5d6227fe84b2.pdf
import {edgeLength830} from './spline-roads.js?v=830';
import {measurePath830,highwayWidth830} from './highway-network.js?v=830';
const positive=n=>Number.isFinite(n)?Math.max(0,n):0;
const lengthCache=new WeakMap(),pathCache=new WeakMap();
function length(edge){
 if(!lengthCache.has(edge)){
  const [a,b,flow,w,m]=edge;
  lengthCache.set(edge,edgeLength830(a,b,[a.x+','+a.z,b.x+','+b.z,flow,w,m]));
 }
 return lengthCache.get(edge);
}
function pathLength(path){
 if(!Array.isArray(path))return 0;
 if(!pathCache.has(path))pathCache.set(path,measurePath830(path).length);
 return pathCache.get(path);
}
const prefectural=new Set(['police','koban','highSchool']);
const commercial=new Set(['postOffice','power']);
export function facilityExpense851({type,category,area=0,floorArea=0,workers=0,unfinished=false}={}){
 if(unfinished)return {facility:0,operations:0,nature:0,prefecture:0};
 const f={facility:0,operations:0,nature:0,prefecture:0};
 if(category==='nature'){
  if(type==='park')f.nature=positive(area)*.25;
  if(type==='tree')f.nature=55;
  // Farms are maintained by farmers, not the municipality.
 }else if(category==='service'&&!commercial.has(type)){
  const building=positive(floorArea)*12; // about 4,380 yen/m²/year upkeep and utilities
  const salaries=positive(workers)*16000; // 5.84 million yen per worker/year
  if(prefectural.has(type))f.prefecture=(building+salaries)*.1;
  else {f.facility=building;f.operations=salaries;}
 }
 return f;
}
export function infrastructureExpense851({edges=[],nodes=[],walkArea=0,highway={},pop=0,annexMaintenance=0,isolatedLength=10}={}){
 let road=0,water=0,sewer=0,highwayContribution=0,roadMetres=0,highwayMetres=0;
 const served=new Set(),seen=new Set();
 function add(a,b,w,l){
  if(!Number.isFinite(l)||l<=0)return;
  roadMetres+=l;road+=l*1.1*Math.max(.35,positive(w)/10);
  if(a.waterPipe790&&b.waterPipe790)water+=l*.55;
  if(a.sewerPipe790&&b.sewerPipe790)sewer+=l*.685;
 }
 for(const edge of edges){const [a,b,,w]=edge;if(!a||!b)continue;
  const ka=a.x+','+a.z,kb=b.x+','+b.z,id=ka<kb?ka+'|'+kb:kb+'|'+ka;
  if(seen.has(id))continue;seen.add(id);served.add(ka);served.add(kb);add(a,b,w,length(edge));
 }
 for(const a of nodes)if(!served.has(a.x+','+a.z))add(a,a,a.width||isolatedLength,isolatedLength);
 for(const s of highway.segments||[]){
  const l=pathLength(s.path);highwayMetres+=l;highwayContribution+=l*1.8*(highwayWidth830(s.lanes)/20);
 }
 for(const r of highway.ramps||[])highwayContribution+=(pathLength(r.entry)+pathLength(r.exit))*1.0;
 // Prefectural infrastructure cooperation uses estimated population scale;
 // national cooperation applies only to the highway/IC network actually built.
 return {road:road+positive(walkArea)*.055,water,sewer,roadMetres,highwayMetres,
  prefecture:positive(pop)*4.7, national:highwayContribution,annex:positive(annexMaintenance)};
}
export function financeTotals851(facilities,infra){
 const sums={facility:0,operations:0,nature:0,prefecture:0};
 for(const f of facilities)for(const k of Object.keys(sums))sums[k]+=positive(f[k]);
 const result={facility:Math.round(sums.facility),operations:Math.round(sums.operations),nature:Math.round(sums.nature),
  road:Math.round(infra.road),water:Math.round(infra.water),sewer:Math.round(infra.sewer),
  prefecture:Math.round(sums.prefecture+infra.prefecture),national:Math.round(infra.national),annex:Math.round(infra.annex)};
 return {...result,total:Object.values(result).reduce((a,b)=>a+b,0),roadMetres:infra.roadMetres,highwayMetres:infra.highwayMetres};
}

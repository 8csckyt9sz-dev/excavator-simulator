// Keep a road's centreline on the integer metre grid. For a one-way road
// with an odd total width, take half a metre from each shoulder, not from
// the running lanes. Never widen a road or move adjacent lots on migration.
const oddMetres=n=>Number.isFinite(n)&&Math.abs(n-Math.round(n))<.00001&&Math.abs(Math.round(n)%2)===1;
const gridNode=r=>r&&Number.isInteger(r.x)&&Number.isInteger(r.z);
export function gridShoulder783(lanes,laneWidth,base,oneWay){
 return oneWay&&base>=.5&&oddMetres(lanes*laneWidth+2*base)?base-.5:base;
}
export function fixStoredRoadGrid783(nodes,edges,lw,side){
 const keys=new Map(nodes.map(r=>[r.x+','+r.z,r])),oldOdd=new Set();
 for(const r of nodes){
  if(!r.oneWay||!gridNode(r))continue;
  const shoulder=r.side??side,n=r.lanes||(r.type==='avenue'?4:2);
  const v=gridShoulder783(n,r.laneW||lw,shoulder,true);
  if(v!==shoulder){oldOdd.add(r.x+','+r.z);r.side=v;}
 }
 if(!Array.isArray(edges))return edges;
 return edges.map(e=>{
  const [a,b,d,width]=e;
  const directed=d===1||d===-1||d==null&&oldOdd.has(a)&&oldOdd.has(b);
  return directed&&oddMetres(width)&&gridNode(keys.get(a))&&gridNode(keys.get(b))?[a,b,d,width-1,...e.slice(4)]:e;
 });
}
export function metricShoulder783(width,laneWidth,base,oneWay){
 if(!oneWay)return Math.min(width*.21,base);
 const lanes=Math.max(1,Math.round((width-2*base)/laneWidth)),side=(width-lanes*laneWidth)/2;
 return side>=.15?side:Math.min(width*.21,base);
}

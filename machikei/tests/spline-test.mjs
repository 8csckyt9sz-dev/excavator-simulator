import assert from 'node:assert/strict';
import {planSpline830,curvePose830,edgeLength830,snapRoad830,splineEdge830,edgeParts830,intersectsBox830} from '../spline-roads.js';
import {planRoadMetres,indexRoadEdges,driveRoadEdge,currentRoadArms} from '../road-metre.js';
function network(){const roads=new Map();let edges=[];return {roads,get edges(){return edges},apply(p){assert(!p.blocked,p.reason);assert(p.metres>0);for(let n of p.nodes)roads.set(n.x+','+n.z,n);edges=p.edges;return p;}}}
const n=network();
n.apply(planRoadMetres({x:-50,z:40},{x:150,z:40},n.roads,n.edges,10,0,false));
const p=n.apply(planSpline830({x:0,z:0},{x:100,z:100},n.roads,n.edges,10,1,{x:100,z:0}));
const ix=indexRoadEdges(n.edges,n.roads);
const joins=[...n.roads.values()].filter(r=>ix.links.get(r.x+','+r.z)?.length>=4);assert.equal(joins.length,1);
assert(Math.abs(joins[0].z-40)<.001);
for(const e of p.added){
 const a=n.roads.get(e[0]),b=n.roads.get(e[1]),x=curvePose830(a,b,e,.3),y=curvePose830(b,a,e,.7);
 assert(Math.hypot(x.x-y.x,x.z-y.z)<1e-5);assert(driveRoadEdge(ix,a,b,()=>false));assert(!driveRoadEdge(ix,b,a,()=>true));assert(edgeLength830(a,b,e)>0);
 assert(currentRoadArms(a,[[b,e]],10).every(b=>Number.isFinite(b.w)&&Number.isFinite(b.d)));
}
assert(n.edges.some(e=>e[4]?.spline830));
const prev=n.edges.filter(e=>e[4]?.spline830).length;
n.apply(planRoadMetres({x:-100,z:-100},{x:-60,z:-100},n.roads,n.edges,10,0,false));
assert.equal(n.edges.filter(e=>e[4]?.spline830).length,prev);
const e=p.added[4],a=n.roads.get(e[0]),b=n.roads.get(e[1]),pos=curvePose830(a,b,e,.5);
const snap=snapRoad830(pos,n.edges.map(e=>[n.roads.get(e[0]),n.roads.get(e[1]),...e.slice(2)]));assert(snap.snap830);
const n2=network();const diag=n2.apply(planSpline830({x:0,z:0},{x:50,z:50},n2.roads,n2.edges,10));
const part=diag.parts[Math.floor(diag.parts.length/2)];assert(!intersectsBox830(part.x+8,part.z-8,1,1,part));
assert(planSpline830({x:0,z:0},{x:50,z:50},n2.roads,n2.edges,10).blocked);
console.log('PASS spline crossing topology; one-way; reverse pose; saved metadata; metric auto compatibility; oriented footprint; duplicate blocked');

import assert from 'node:assert/strict';
import {closedBlocks,subdivideBlock,findAlignedBlock,compileAlignedBlock,validateAlignedBlock,isClassicalEdge} from '../land-subdivision810.js';
import {roadKey,indexRoadEdges,planRoadMetres} from '../road-metre.js';
const W=10, settings={lanes:2,laneW:3,side:2};
function network(segments){
 let roads=new Map(),edges=[];
 for(const [a,b] of segments){
  const r=planRoadMetres(a,b,roads,edges,W,0,false);
  if(!r.metres)continue;
  assert.ok(!r.blocked);
  for(const n of r.nodes)roads.set(roadKey(n.x,n.z),n);edges=r.edges;
 }
 return {roads,edges,objects:edges.map(e=>[roads.get(e[0]),roads.get(e[1]),e[2],e[3],e[4]])};
}
const p=(x,z)=>({x,z}),seg=(a,b,c,d)=>[p(a,b),p(c,d)];
const n=network([seg(0,0,128,0),seg(0,64,128,64),seg(0,0,0,64),seg(64,0,64,64),seg(128,0,128,64)]);
const blocks=closedBlocks(n.objects);
assert.equal(blocks.length,2);
for(const b of blocks){
 assert.equal(b.rectangular,true);assert.equal(b.interior.w,54);assert.equal(b.interior.d,54);
 const plots=subdivideBlock(b,[],{targetFrontage:16});
 assert.ok(plots.length>=6);assert.equal(plots.reduce((s,q)=>s+q.w*q.d,0),54*54);
 const boxes=[];
 for(const q of plots){assert.ok(q.frontOptions.includes(q.front));assert.ok(Number.isInteger(q.x-q.w/2)&&Number.isInteger(q.z-q.d/2));assert.ok(!boxes.some(a=>Math.abs(q.x-a.x)<(q.w+a.w)/2-.001&&Math.abs(q.z-a.z)<(q.d+a.d)/2-.001));boxes.push(q);}
 const existing=plots[0],vacant=subdivideBlock(b,[existing],{targetFrontage:16});
 assert.ok(vacant.every(q=>!(Math.abs(q.x-existing.x)<(q.w+existing.w)/2-.001&&Math.abs(q.z-existing.z)<(q.d+existing.d)/2-.001)));
 assert.ok(vacant.length>0);
}
// L-shaped bounded face, not the rectangular outer envelope.
const l=network([seg(0,0,100,0),seg(100,0,100,40),seg(100,40,50,40),seg(50,40,50,100),seg(50,100,0,100),seg(0,100,0,0)]);
const lb=closedBlocks(l.objects);assert.equal(lb.length,1);assert.equal(lb[0].rectangular,false);assert.equal(lb[0].area,7000);
const lp=subdivideBlock(lb[0]);assert.ok(lp.length);assert.ok(lp.every(q=>q.x+q.w/2<=45||q.z+q.d/2<=35));
const job=findAlignedBlock({company:p(125,40),edges:n.objects,roadMap:n.roads,existing:n.edges,settings,lotBoxes:[],serial:1});
assert.ok(job, 'an adjacent block can be planned');const r=compileAlignedBlock(job,n.roads,n.edges,settings);assert.ok(r);assert.ok(r.metres>0);assert.ok(validateAlignedBlock(job,p(125,40),{roadMap:n.roads,existing:n.edges,settings}));
for(const q of r.nodes)n.roads.set(roadKey(q.x,q.z),q);
n.edges=r.edges;n.objects=n.edges.map(e=>[n.roads.get(e[0]),n.roads.get(e[1]),e[2],e[3],e[4]]);
assert.ok(closedBlocks(n.objects).length>=3,'actual closed blocks from resulting road graph');
assert.ok(!validateAlignedBlock(job,p(125,40),{roadMap:n.roads,existing:n.edges,settings}),'changed road plan must not duplicate');
const fresh=network([seg(0,0,192,0),seg(0,0,0,64),seg(64,0,64,64),seg(0,64,64,64),seg(64,64,128,64)]);
const adjacent=findAlignedBlock({company:p(100,35),edges:fresh.objects,roadMap:fresh.roads,existing:fresh.edges,settings,lotBoxes:[]});
assert.ok(adjacent);const pr=compileAlignedBlock(adjacent,fresh.roads,fresh.edges,settings);assert.ok(pr);assert.ok(pr.metres<=160, 'shared sides reduce additional pavement');
assert.equal(isClassicalEdge(p(0,0),p(40,0),{spline830:true}),false);
const blocksBefore=closedBlocks(fresh.objects).length;
assert.equal(closedBlocks([...fresh.objects,[p(10,20),p(30,20),0,10,{spline830:true}]]).length,blocksBefore-1);
console.log('PASS',blocks.length,'rectangular faces',lp.length,'L plots',r.metres,'adjacent road metres',pr.metres,'shared-side road metres');
// Build a courtyard spur: it may split a frontage strip but never receive a lot atop the road.
const spur=network([seg(0,0,80,0),seg(80,0,80,80),seg(80,80,0,80),seg(0,80,0,0),seg(40,0,40,40)]);
const sp=closedBlocks(spur.objects);assert.equal(sp.length,1);assert.ok(sp[0].internalRoadBoxes.length);
const spLots=subdivideBlock(sp[0]);assert.ok(spLots.every(q=>sp[0].internalRoadBoxes.every(r=>Math.abs(r.x-q.x)>=(r.w+q.w)/2-.001||Math.abs(r.z-q.z)>=(r.d+q.d)/2-.001)));
assert.equal(closedBlocks([...fresh.objects,[p(10,-5),p(30,-5),0,10,{spline830:true,c1:p(10,40),c2:p(30,40)}]]).length,blocksBefore-1);
// Repeated extensions acquire shared-road frontage; no isolated closed disconnected loops.
let grid=network([seg(-160,0,160,0),seg(0,-64,0,0)]);
for(let i=0;i<5;i++){
 const j=findAlignedBlock({company:p(2,0),edges:grid.objects,roadMap:grid.roads,existing:grid.edges,settings,lotBoxes:[],serial:i});
 assert.ok(j);const plan=compileAlignedBlock(j,grid.roads,grid.edges,settings);assert.ok(plan);
 for(const q of plan.nodes)grid.roads.set(roadKey(q.x,q.z),q);grid.edges=plan.edges;grid.objects=grid.edges.map(e=>[grid.roads.get(e[0]),grid.roads.get(e[1]),e[2],e[3],e[4]]);
 assert.ok(closedBlocks(grid.objects).length>=i+1);
}
console.log('PASS spur, curved chord outside block, repeated coherent road build, immutable existing roads');

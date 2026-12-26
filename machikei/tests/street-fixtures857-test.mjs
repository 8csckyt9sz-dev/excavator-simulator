import assert from 'node:assert/strict';
import fs from 'node:fs';
import {streetSurface857,edgeSurface857,curveStrips857,arcStrips857,roadsidePoint857} from '../street-fixtures857.js';
import {buildSignalPlan842} from '../traffic-signals842.js';
import {curvePose830,splineEdge830,edgeLength830} from '../spline-roads.js';
import {mergeFrontages} from '../block-development.js';
const at=(x,z)=>({x,z,lanes:2,side:2}),key=(x,z)=>x+','+z,k=p=>key(p.x,p.z);
const a=at(-50,0),j=at(0,0),b=at(50,0),n=at(0,-50),s=at(0,50);
const edges=[[a,j,0,10],[j,b,0,10],[n,j,0,16],[j,s,0,16]];
const asphalt=(a,b,w)=>w-4;
const surface=edgeSurface857(edges,asphalt);
assert.equal(surface.safe({x:.7,z:4.48}),false,'original electric endpoint would sit in perpendicular carriageway');
const pole=roadsidePoint857(surface,(s,off)=>({x:s,z:off,heading:Math.PI/2}),10,.7,.4,50-.4);
assert.ok(pole&&surface.safe(pole));
assert.ok(Math.abs(pole.x)>6,'pole moved outside crossing');
const config={roadWidth:r=>r===n||r===s?16:10,laneWidth:()=>3,laneCount:r=>r===n||r===s?4:2,canDrive:()=>true,surface};
const links=edges.map(([a,b,f,w])=>[a===j?b:a,[k(a),k(b),f,w]]);
const plan=buildSignalPlan842(j,links,config);
assert.equal(plan.approaches.length,4);
for(const h of plan.approaches){
 assert.ok(h.pole,'mast exists for ordinary crossing');assert.ok(!surface.blocked(h.pole,.24),'no mast in any carriageway');
 const q=links.find(([u])=>k(u)===h.fromKey)[0];assert.ok(q.x*Math.sin(h.angle)+q.z*Math.cos(h.angle)>0,'signal faces inbound driver');
}
const q=at(36,67),curve=[k(j),k(q),0,10,{spline830:true,c1:{x:12,z:30},c2:{x:27,z:49}}];
const curvedEdges=[[j,q,0,10,curve[4]],[a,j,0,10],[n,j,0,16]];
const curved=edgeSurface857(curvedEdges,asphalt);
const cPlan=buildSignalPlan842(j,[[q,curve],links[0],links[2]],{...config,surface:curved});
assert.ok(cPlan.approaches.every(h=>h.pole&&!curved.blocked(h.pole,.24)),'curved junction must not place a mast inside its circular asphalt or curve');
const len=edgeLength830(j,q,curve);
for(let t=0;t<=len;t+=5){
 const p=roadsidePoint857(curved,(s,off)=>curvePose830(j,q,curve,s/len,off),10,t,.4,len-.4);
 if(p)assert.ok(curved.safe(p),'curve verge pole is safe');
}
const bend=streetSurface857(arcStrips857(j,{x:1,z:1,h:5},6));
assert.ok(bend.blocked({x:5-5/Math.sqrt(2),z:5-5/Math.sqrt(2)},.24)); // real bend centre, not chord
// Exercise actual electrical regeneration controller: an unrelated,
// un-electrified crossing added later must move already installed poles.
const src=fs.readFileSync('game.js','utf8'),code=src.slice(src.indexOf('let fixtureGraph857='),src.indexOf('function buildingStatus758('));
const left={...at(-50,0),electric790:true},right={...at(50,0),electric790:true};
let activeEdges=[[left,right,0,10]],graph={},roads=new Map([[k(left),left],[k(right),right]]),placed=[];
const roadEdges766=()=>activeEdges,roadGraph760=()=>graph,roadNeighbours760=r=>activeEdges.filter(e=>e[0]===r||e[1]===r).map(([a,b,f,w,m])=>[a===r?b:a,[k(a),k(b),f,w,m]]);
const roadArms760=r=>roadNeighbours760(r).map(([q,e])=>{const axis=q.x===r.x?'z':'x',sign=Math.sign(q[axis]-r[axis]),len=Math.abs(q[axis]-r[axis])/2;return {axis,sign,width:e[3],len,x:r.x+(axis==='x'?sign*len/2:0),z:r.z+(axis==='z'?sign*len/2:0)}});
const curveArms768=(r,a)=>a,streetCurves768=()=>({turns:new Map()}),splineNode830=()=>false,
 metricShoulder783=()=>2,laneCount=r=>r.lanes,laneWidth=()=>3,roadWidth=()=>10,edgeDirection781=()=>0,ROAD_SIDE=2,STEP=10;
const electricNetwork790={clear(){placed=[];}},mat=()=>({}),localBoxGroup=(g,x,z,angle)=>({x,z,angle}),utility=(g)=>{placed.push(g);},beam=()=>{},batch=()=>{};
const {refreshElectricNetwork790,fixtureRoadSurface857}=eval(code+'\n({refreshElectricNetwork790,fixtureRoadSurface857})');
refreshElectricNetwork790();assert.ok(placed.length>=3);
const old=placed.find(p=>p.x<-45);
assert.ok(old,'old near-road-end pole exists');
const up=at(-50,-30),down=at(-50,30);
roads.set(k(up),up);roads.set(k(down),down);
activeEdges=[...activeEdges,[up,left,0,16],[left,down,0,16]];graph={};
refreshElectricNetwork790();
assert.ok(fixtureRoadSurface857().blocked(old,.24),'old pole now in new crossing');
assert.ok(placed.every(p=>fixtureRoadSurface857().safe(p)),'actual network rebuild relocates every pole outside lanes');
assert.ok(!placed.some(p=>p.x===old.x&&p.z===old.z),'previous position not left behind');
console.log('PASS electric poles at crossings, widening, bends, signal masts and real un-electrified crossing regeneration');

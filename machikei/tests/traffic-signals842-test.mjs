import assert from 'node:assert/strict';
import fs from 'node:fs';
import {buildSignalPlan842,signalColor842,signalStopMarker842,sampleSignalRoad842,compactSignalPath842} from '../traffic-signals842.js';
import {curvePose830,edgeLength830} from '../spline-roads.js';
import {fleetTrip} from '../work-fleet.js';
const r={x:0,z:0,lanes:2};
const n=[{x:0,z:-100,lanes:2},{x:0,z:100,lanes:2},{x:100,z:0,lanes:2},{x:-100,z:0,lanes:2}];
const key=p=>p.x+','+p.z;
const links=n.map(q=>[q,[key(r),key(q),0,10]]);
const cfg={roadWidth:()=>10,laneWidth:()=>3,laneCount:()=>2,canDrive:()=>true};
const plan=buildSignalPlan842(r,links,cfg);
assert.equal(plan.approaches.length,4);assert.equal(plan.groups.length,2);
for(const a of plan.approaches){
 const q=n.find(x=>key(x)===a.fromKey),d=Math.hypot(q.x,q.z),front={x:Math.sin(a.angle),z:Math.cos(a.angle)},right={x:Math.cos(a.angle),z:-Math.sin(a.angle)};
 assert.ok(front.x*q.x/d+front.z*q.z/d>.99999,'head points toward incoming car '+a.fromKey);
 const pole=a.pole,head={x:pole.x+right.x*a.reach,z:pole.z+right.z*a.reach};
 assert.ok(pole.x*front.x+pole.z*front.z<0,'far-side pole');
 assert.ok(head.x*right.x+head.z*right.z<0,'light over inbound left lane, not outgoing');
 assert.ok(Math.abs(head.x*right.x+head.z*right.z+1.5)<.0001,'over center of inbound lane');
 assert.ok(a.stopT>.85&&a.stopT<.95,'stop metres before intersection rather than at .23 of a long road');
 assert.ok(Math.abs(a.line.width-2.82)<.01,'stop line spans one direction only');
}
const east=plan.approaches.find(a=>a.fromKey==='100,0'),west=plan.approaches.find(a=>a.fromKey==='-100,0'),north=plan.approaches.find(a=>a.fromKey==='0,-100');
assert.equal(east.group,west.group);assert.notEqual(east.group,north.group);
for(let t=0;t<100;t+=.11){assert.ok(!(signalColor842(plan,east.group,t)===0&&signalColor842(plan,north.group,t)===0));}
const tPlan=buildSignalPlan842(r,links.slice(0,3),cfg);assert.equal(tPlan.approaches.length,3);
const oneWay=buildSignalPlan842(r,links,{...cfg,canDrive:(from,to)=>!(from===n[2]&&to===r)});
assert.equal(oneWay.approaches.length,3);assert.ok(!oneWay.approaches.some(a=>a.fromKey===key(n[2])));
// Curved link from origin to a diagonal endpoint, first tangent is not the
// chord or a cardinal quantization. For incoming, reverse actual end tangent.
const q={x:95,z:100,lanes:2},e=[key(r),key(q),0,10,{spline830:true,c1:{x:30,z:60},c2:{x:70,z:90}}];
const cplan=buildSignalPlan842(r,[[q,e],links[0],links[3]],cfg),curve=cplan.approaches.find(a=>a.fromKey===key(q));
assert.ok(Math.abs(curve.angle-Math.atan2(30,60))<1e-5);
assert.notEqual(curve.angle,0);
const registry=new Map([[key(r),{plan,byFrom:new Map(plan.approaches.map(a=>[a.fromKey,a]))}]]);
const marker=(a,b)=>signalStopMarker842(registry,a,b);
const pose=(prev,a,b,t)=>({x:a.x+(b.x-a.x)*t,z:a.z+(b.z-a.z)*t});
const pts=sampleSignalRoad842([n[0],r,n[2]],pose,marker);
assert.equal(pts.filter(p=>p.signal842).length,1);
const stopped=pts.find(p=>p.signal842);
assert.ok(stopped.z<0&&stopped.z>-15);
assert.ok(compactSignalPath842([{x:0,z:0,y:.16},{x:0,z:0,y:.16,signal842:marker(n[0],r)}])[0].signal842,'coincident route points retain stop marker');
const bay=(road,id)=>({road,id,curb:{...road,y:.16},local:[{...road,y:.16}]});
const neighbors=p=>p===r?[n[0],n[2]]:[r];
const trip=fleetTrip(bay(n[0],'a'),bay(n[2],'b'),neighbors,()=>true,pose,marker);
assert.ok(trip.out.some(p=>p.signal842));assert.ok(trip.back.some(p=>p.signal842));
const s=fs.readFileSync('game.js','utf8');
assert.match(s,/signalColor842\(item.plan,h.group,roadClock670/);
assert.match(s,/stop=routeSignal842\(a.from,a.to\)\?\.t\?\?1/);
assert.match(s,/if\(step.part==='drive'&&a.signal842&&t.travel<.00001&&markerRed842/);
assert.match(s,/pole=localBoxGroup\(g,a.pole.x,a.pole.z,a.angle\)/);
console.log('PASS four approaches, lane-correct far-side mast, T, one-way, spline tangent, safe phase groups, long-edge stop and actual resident/fleet route markers');

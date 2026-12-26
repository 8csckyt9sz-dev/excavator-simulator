import assert from 'node:assert/strict';import fs from 'node:fs';
import {buildSignalPlan842,roadMarkingDistances858,signalStopMarker842,signalMarkerFor858,sampleSignalRoad842} from '../traffic-signals842.js';
import {curvePose830,edgeLength830} from '../spline-roads.js';
const key=(p,z)=>typeof p==='object'?p.x+','+p.z:p+','+z;
const r={x:0,z:0},north={x:0,z:-6},far={x:0,z:-25},west={x:-30,z:0},east={x:30,z:0},south={x:0,z:30};
const edge=(a,b,w=10)=>[key(a),key(b),0,w];
const links=[north,west,east,south].map(q=>[q,edge(r,q)]);
const marks=roadMarkingDistances858(5),cfg={roadWidth:()=>10,laneWidth:()=>3,laneCount:()=>2,canDrive:()=>true,
 approachRun:(node,q)=>q===north?[{from:far,to:north,e:edge(far,north),length:19}]:[],
 crosswalkFor:()=>({at:marks.zebra,stripe:marks.stripe})};
const plan=buildSignalPlan842(r,links,cfg);
for(const a of plan.approaches){
 assert.ok(a.line);
 const outward=a.outward,d=a.line.x*outward.x+a.line.z*outward.z;
 assert.ok(d>marks.outer+.50,'stop line is beyond the far zebra stripe');
 assert.ok(Math.abs(d-marks.line)<.001);
 assert.ok(Math.abs(a.line.width-2.82)<.001,'one incoming lane only');
}
const n=plan.approaches.find(a=>a.fromKey===key(north));
assert.equal(n.stopEdgeFrom,key(far));assert.equal(n.stopEdgeTo,key(north));
assert.ok(Math.abs((n.stopT*19)-(25-marks.stop))<.001);
const registry=new Map([[key(r),{plan,byFrom:new Map(plan.approaches.map(a=>[a.fromKey,a]))}]]);
const index=new Map(plan.approaches.map(a=>[a.stopEdgeFrom+'>'+a.stopEdgeTo,signalMarkerFor858(a)]));
assert.equal(signalStopMarker842(registry,north,r,index),null,'do not stop twice on adjacent segment');
const marker=signalStopMarker842(registry,far,north,index);
assert.equal(marker.fromKey,key(north));assert.equal(marker.toKey,key(r));
assert.deepEqual(signalStopMarker842(registry,far,north),marker);
const pts=sampleSignalRoad842([far,north,r,east],(prev,a,b,t)=>curvePose830(a,b,edge(a,b),t,1.5),(a,b)=>signalStopMarker842(registry,a,b,index));
assert.equal(pts.filter(p=>p.signal842).length,1);
assert.ok(Math.abs(pts.find(p=>p.signal842).z+marks.stop)<.001,'vehicle center stops before the white line');
const tiny={x:0,z:-3};
const short=buildSignalPlan842(r,[[tiny,edge(r,tiny)],links[1],links[2],links[3]],{...cfg,approachRun:()=>[],crosswalkFor:()=>null});
const a=short.approaches.find(a=>a.fromKey===key(tiny));
assert.equal(a.line,null,'no misleading paint inside the junction when no approach space');assert.equal(a.stopT,0);
const one=buildSignalPlan842(r,links,{...cfg,canDrive:(a,b)=>!(a===r&&b===north)});
const on=one.approaches.find(a=>a.fromKey===key(north));assert.ok(on.line.width>2.82);assert.ok(Math.abs(on.line.x)<.001,'one-way stop line centered across incoming carriageway');
// Actual approach traversal follows multiple short, continuous grid segments.
const source=fs.readFileSync('game.js','utf8');
const roadWidth=()=>10,canDrive=()=>true;
const middle={x:0,z:-10},adj=new Map([[key(north),[[r,edge(r,north)],[middle,edge(north,middle)]]],[key(middle),[[north,edge(north,middle)],[far,edge(middle,far)]]],[key(far),[[middle,edge(middle,far)]]]]);
const roadNeighbours760=q=>adj.get(key(q))||[];
const actual=eval(source.slice(source.indexOf('function signalApproachRun858('),source.indexOf('function actualCrosswalk858('))+'\nsignalApproachRun858');
const run=actual(r,north,edge(r,north));assert.equal(run.length,2);assert.equal(run[0].from,middle);assert.equal(run[1].from,far);
assert.match(source,/const paint=run.reach>=marks.stop\+\.18/);
assert.match(source,/stopAtSignal670\(a\)\{return !!a.from&&!!a.to&&markerRed842\(routeSignal842\(a.from,a.to\)\)/);
console.log('Stop line: outside actual crosswalk, incoming lane, short-link upstream marker, one-way, and actual route geometry PASS');

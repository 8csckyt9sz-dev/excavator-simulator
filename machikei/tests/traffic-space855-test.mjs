import assert from 'node:assert/strict';
import fs from 'node:fs';
import {trafficSpace855} from '../traffic-space855.js';
import {routePreview857,maneuverPreview857} from '../traffic-yield857.js';
import {streetBudget} from '../lot-activity.js';
const p=(x,z=0,heading=Math.PI/2,y=.13)=>({x,y,z,heading});
const dims={length:4.1,width:1.85};
let roadSpace855=trafficSpace855(),a={},b={},c={};
assert.ok(roadSpace855.move(a,p(0),dims,0,true));
assert.equal(roadSpace855.move(b,p(2),dims,0,true),false,'no overlapping spawn');
assert.ok(roadSpace855.move(b,p(8),dims,0,true));
assert.equal(roadSpace855.move(a,p(16),dims,1),false,'sweep cannot skip the leader');
assert.equal(roadSpace855.pose(a).x,0);
assert.equal(roadSpace855.nearby(0,0,16).queued,1);
assert.ok(roadSpace855.move(c,p(0,3,-Math.PI/2),dims,0,true),'adjacent opposing lane can travel');
assert.ok(roadSpace855.move({},p(0,0,Math.PI/2,7.5),dims,0,true),'grade-separated road not blocked');
roadSpace855.drop(b);assert.ok(roadSpace855.move(a,p(16),dims,1));
roadSpace855=trafficSpace855();assert.ok(roadSpace855.move(a,p(0),dims,0,true));
assert.ok(roadSpace855.move(b,p(0,-9,0),dims,0,true));
assert.equal(roadSpace855.move(b,p(0,9,0),dims,1),false,'perpendicular crossing waits');
roadSpace855.drop(a);assert.ok(roadSpace855.move(b,p(0,9,0),dims,1));
roadSpace855.retain(new Set());assert.equal(roadSpace855.nearby(0,0).vehicles,0);
assert.ok(streetBudget(10000).cars>streetBudget(3000).cars);
assert.ok(streetBudget(10000).trips>streetBudget(3000).trips);
assert.equal(streetBudget(0).cars,0);
const src=fs.readFileSync('game.js','utf8');
function group(){
 const position={x:0,y:.13,z:0,set(x,y,z){this.x=x;this.y=y;this.z=z;}};
 return {position,rotation:{y:Math.PI/2,set(x,y){this.y=y;}},userData:{},visible:true};
}
const onRoad855=(id,g,q,dt=0,spawn=false,preview=null)=>roadSpace855.move(id,{...q,y:q.y??.13},dims,dt,spawn,preview);
const dims855=()=>dims,pathIntent857=eval(src.slice(src.indexOf('function pathIntent857('),src.indexOf('function refreshYieldZones857('))+'\npathIntent857');
const trafficVisible660=()=>true,stepFigure712=()=>{},markerRed842=()=>false,removeTrip=()=>{},residentOut749=new Set();
let nextParkingDraw749=0;
const state={date:1,minute:600,highway830:{ramps:[]}},expressGraph830=null;
const advanceTrip=eval(src.slice(src.indexOf('function advanceTrip('),src.indexOf('let garageHudTime754='))+'\nadvanceTrip');
roadSpace855=trafficSpace855();let leader={};
roadSpace855.move(leader,p(10),dims,0,true);
const trip={active:true,stages:[{part:'drive',path:[p(0),p(20)],speed:8}],stage:0,segment:0,travel:0,vehicle:{g:group()},guy:{g:group()}};
roadSpace855.move(trip,p(0),dims,0,true);advanceTrip(trip,1);
assert.equal(trip.travel,0,'actual resident drive controller stops behind another vehicle');assert.equal(trip.vehicle.g.position.x,0);
roadSpace855.drop(leader);advanceTrip(trip,1);assert.equal(trip.travel,8);
assert.equal(trip.vehicle.g.position.x,8);
const work=fs.readFileSync('work-fleet.js','utf8'),serial=1,signalRed=()=>false,backoff=(v,dt)=>roadSpace855.stepBack(v,dt),release=v=>roadSpace855.drop(v);
const canMove=(v,q,heading,dt,path,seg,travel,enabled=true)=>roadSpace855.move(v,{...q,heading},dims,dt,false,pathIntent857(v,{...q,heading},dims,path,seg,travel,enabled));
const moveWork=eval(work.slice(work.indexOf(' function move(v,dt,busy)'),work.indexOf(' function update(dt,minute'))+'\nmove');
roadSpace855=trafficSpace855();leader={};roadSpace855.move(leader,p(10),dims,0,true);
const truck={stage:1,kind:'delivery',route:{out:[p(0),p(20)]},seg:0,travel:0,pos:p(0),angle:Math.PI/2,dest:{}};
roadSpace855.move(truck,p(0),dims,0,true);moveWork(truck,1,new Set());
assert.equal(truck.travel,0,'actual work fleet stops behind a resident/ambient car');
roadSpace855.drop(leader);moveWork(truck,1,new Set());assert.ok(truck.travel>0);
// Actual ambient controller applies the same motion gate even when its
// same-lane-only predecessor list cannot see another kind of vehicle.
const r0={x:0,z:0},r1={x:30,z:0},roads=new Map([['0,0',r0],['30,0',r1]]),key=(x,z)=>x+','+z;
const leaders692=new Map(),edgeLength830=()=>30,edgePair830=()=>null,routeSignal842=()=>null,stopAtSignal670=()=>false,canDrive=()=>true,STEP=10,roadPose660={};
const T={MathUtils:{clamp:(n,a,b)=>Math.max(a,Math.min(b,n))}},brakeOn692={},brake690={};
const flowingPose660=(prev,a,b,t)=>p(a.x+(b.x-a.x)*t,a.z+(b.z-a.z)*t);
const length692=o=>4.1,vehicleGap692=()=>Infinity;
const pickNext=()=>null;
const actualMove=eval(src.slice(src.indexOf('function intent692('),src.indexOf('const roadPose660='))+src.slice(src.indexOf('function ambientPreview857('),src.indexOf('function updateStreetTraffic('))+'\nmoveTraffic');
roadSpace855=trafficSpace855();leader={};roadSpace855.move(leader,p(9),dims,0,true);
const car={from:r0,to:r1,t:0,idx:0,speed:8,v692:8,g:group()};roadSpace855.move(car,p(0),dims,0,true);
actualMove(car,1);assert.equal(car.t,0);assert.equal(car.v692,0);
roadSpace855.drop(leader);actualMove(car,1);assert.ok(car.t>0);
console.log('Shared road space: spawn, following, crossing, swept movement, separate decks, wait count, real resident/work/ambient controllers and growing traffic budgets PASS');

// Integrate all three real controllers through an unsigned intersection.
// Actual car/commute/fleet route progress clears the queue; no synthetic removal.
roadSpace855=trafficSpace855();roadSpace855.setZones([{x:15,z:0,w:10,d:10}]);
const ambient={from:r0,to:r1,t:0,idx:0,speed:6,v692:6,g:group(),future857:[]};
const resident={active:true,stages:[{part:'drive',path:[{...p(15,-18,0),road857:true},{...p(15,18,0),road857:true}],speed:5}],stage:0,segment:0,travel:0,vehicle:{g:group()},guy:{g:group()}};
const fleet={stage:1,kind:'delivery',route:{out:[{...p(15,18,Math.PI),road857:true},{...p(15,-18,Math.PI),road857:true}]},seg:0,travel:0,pos:p(15,18,Math.PI),angle:Math.PI,dest:{id:'parked'}};
// opposing north/south traffic uses separated lane centers
fleet.route.out=fleet.route.out.map(q=>({...q,x:12}));fleet.pos={...fleet.pos,x:12};
assert.ok(roadSpace855.move(ambient,p(0),dims,0,true));assert.ok(roadSpace855.move(resident,p(15,-18,0),dims,0,true));assert.ok(roadSpace855.move(fleet,p(12,18,Math.PI),dims,0,true));
for(let i=0;i<600;i++){
 if(ambient.from)actualMove(ambient,.1);
 if(resident.stage===0)advanceTrip(resident,.1);
 if(fleet.stage===1)moveWork(fleet,.1,new Set());
 if(!ambient.from&&resident.stage>0&&fleet.stage===2)break;
}
assert.equal(ambient.from,null,'actual ambient route exited');
assert.ok(resident.stage>0,'actual resident drove through');
assert.equal(fleet.stage,2,'actual work vehicle reached destination');
console.log('All three real motion controllers clear one mixed queue without forced removal PASS');

import assert from 'node:assert/strict';
import fs from 'node:fs';
import {trafficSpace855} from '../traffic-space855.js';
import {signalColor842,buildSignalPlan842} from '../traffic-signals842.js';
const D={length:4.1,width:1.85},P=(x,z=0,h=Math.PI/2)=>({x,z,y:.13,heading:h});
let s=trafficSpace855(),a={},b={};
// Two conflicting vehicle paths physically block each other. Capture real
// positions as they approach; a selected driver must back along the recorded
// points, not disappear or jump to the other side.
const cur=(p,n)=>({mode:'test',stage:0,x:p.x,z:p.z,n});
let n=0;
for(let x=-10;x<=-2.5+.001;x+=.25)assert.ok(s.move(a,P(x),D,.1,false,null,cur(P(x),n++)));
for(let x=10;x>=2.5-.001;x-=.25)assert.ok(s.move(b,P(x,0,-Math.PI/2),D,.1,false,null,cur(P(x,0,-Math.PI/2),n++)));
const active=new Set([a,b]);let reversed=null,previous=s.pose(a).x,previousB=s.pose(b).x;
for(let i=0;i<140;i++){
 s.retain(active,.1);
 for(const id of [a,b]){
  const before=s.pose(id),step=s.stepBack(id,.1);
  if(step){
   assert.ok(Math.hypot(step.p.x-before.x,step.p.z-before.z)<=.51,'bounded slow reverse, not teleport');
   assert.equal(step.p.x,step.cursor.x,'route cursor returns to actual recorded pose');
   if(step.reversing&&Math.abs(step.p.x) > 2.8)reversed=id;
  }else if(!reversed){const f=id===a?.5:-.5,p=P(before.x+f,before.z,before.heading);s.move(id,p,D,.1,false,null,cur(p,n++));}
 }
 if(reversed&&Math.abs(s.pose(reversed).x)>6)break;
}
assert.ok(reversed,'physical circular wait resolved by backing a vehicle out');
const other=reversed===a?b:a;assert.equal(s.nearby(0,0,18).vehicles,2,'neither driver removed');
assert.ok(Math.abs(s.pose(reversed).x)>6,'driver made real room behind conflict');
// The oncoming car then turns into a clear side lane, allowing both to proceed.
let q=s.pose(other),sg=other===a?1:-1;
for(let i=0;i<4;i++){q=P(q.x+sg*.3,q.z,q.heading);assert.ok(s.move(other,q,D,.2,false,null,cur(q,n++)));}
for(let i=0;i<7;i++){q=P(q.x,q.z+.6,0);assert.ok(s.move(other,q,D,.2,false,null,cur(q,n++)));}
assert.ok(s.nearby(0,0,20).vehicles===2);
console.log('Physical wait cycle: one car safely reverses through its own cursor history, neither disappears PASS');
// An abandoned manoeuvre lease must clear while its physically stationary
// owner remains. A different driver may then enter an unoccupied crossing.
s=trafficSpace855();const holding={},crossing={};
s.setZones([{x:0,z:0,w:10,d:10}]);
assert.ok(s.move(holding,P(-12),D,0,true));
const p=P(-8);assert.ok(s.move(holding,p,D,1,false,{maneuver:true,points:[p,P(0),P(12)]},cur(p,1)));
assert.ok(s.holds(holding));
assert.ok(s.move(crossing,P(0,-15,0),D,0,true));
for(let i=0;i<80;i++)s.retain(new Set([holding,crossing]),.1);
assert.equal(s.holds(holding),false);assert.equal(s.pose(holding).x,-8,'stale lease released without removing vehicle');
assert.ok(s.move(crossing,P(0,-6,0),D,1,false,{points:[P(0,-6,0),P(0,0,0),P(0,12,0)]}));
console.log('Stale reservation frees crossing without moving the halted driver PASS');
// Test the actual zone builder includes the unsignalized zebra approach.
const source=fs.readFileSync('game.js','utf8');
const r={x:0,z:0},roads=new Map([['0,0',r]]),key=(x,z)=>x+','+z;
const junctionDecor771=()=>({zebras:new Map([['0,0',[{along:true,at:6.38,stripe:1.32},{along:false,at:-6.38,stripe:1.32}]]])});
const roadNeighbours760=()=>[[{},[null,null,null,10]],[{},[null,null,null,10]],[{},[null,null,null,10]]],roadWidth=()=>10;
const junctionSignals670=new Map();let zones=[];const roadSpace855={setZones:v=>zones=v};
const refresh=eval(source.slice(source.indexOf('function refreshYieldZones857('),source.indexOf('function beginTraffic855('))+'\nrefreshYieldZones857');
refresh();assert.ok(zones[0].w>=15.2&&zones[0].d>=15.2,'zebra protected even without signal');
let roadClock670=0;const signalOffset842=()=>0;
const status=eval(source.slice(source.indexOf('function signalStatus861('),source.indexOf('function inspectRoad('))+'\nsignalStatus861');
assert.match(status(r),/未設置/);
const arms=[{x:0,z:-20},{x:0,z:20},{x:-20,z:0},{x:20,z:0}],links=arms.map(q=>[q,['0,0',key(q.x,q.z),0,10]]);
const plan=buildSignalPlan842(r,links);junctionSignals670.set('0,0',{plan,r});
const first=status(r);roadClock670=17;const second=status(r);assert.notEqual(first,second);
assert.match(first,/青/);assert.match(second,/青/);
console.log('Actual zebra safety extents and current signal phase display PASS');

import assert from 'node:assert/strict';
import {trafficSpace855} from '../traffic-space855.js';
import {routePreview857,maneuverPreview857} from '../traffic-yield857.js';
const D={length:4.1,width:1.85},P=(x,z,road857=true,y=.13)=>({x,z,y,road857});
function actor(name,path,speed=5,delay=0){return {name,path,speed,delay,seg:0,t:0,done:false,distance:0};}
const pose=(a,b,t)=>({x:a.x+(b.x-a.x)*t,z:a.z+(b.z-a.z)*t,y:a.y+(b.y-a.y)*t,heading:Math.atan2(b.x-a.x,b.z-a.z)});
function drive(space,car,time,dt){
 if(car.done||time<car.delay)return false;
 let advance=dt*car.speed;
 while(advance>0){
  const a=car.path[car.seg],b=car.path[car.seg+1];if(!b){car.done=true;space.drop(car);return true;} // actual completed trip exits
  const len=Math.hypot(b.x-a.x,b.z-a.z,b.y-a.y);
  const ds=Math.min(advance,len-car.t),n=car.t+ds,q=pose(a,b,n/len);
  const man=!space.holds(car)&&maneuverPreview857(car.path,car.seg,n,q);
  const preview=man?{points:man,maneuver:true}:space.needsPreview(car,q,D)?{points:routePreview857(car.path,car.seg,n,q),maneuver:false}:null;
  if(!space.move(car,q,D,dt,false,preview))return false;
  car.t=n;car.distance+=ds;advance-=ds;
  if(n>=len-.0001){car.seg++;car.t=0;}
 }
 return true;
}
let s=trafficSpace855();s.setZones([{x:0,z:0,w:10,d:10}]);
assert.equal(s.move({}, {...P(0,0),heading:0},D,0,true),false,'ambient spawn must not occupy the junction');
const lead=actor('downstream',[P(10,-1.5),P(40,-1.5)],5,3),
 a=actor('resident',[P(-18,-1.5),P(28,-1.5)]),b=actor('work',[P(1.5,-17),P(1.5,28)]),
 c=actor('ambient follower',[P(-26,-1.5),P(29,-1.5)]);
for(const v of [lead,a,b,c])assert.ok(s.move(v,pose(v.path[0],v.path[1],0),D,0,true));
let stoppedOutside=false,queued=false;
for(let i=0;i<600;i++){
 const time=i*.1;s.retain(new Set([lead,a,b,c].filter(v=>!v.done)),.1);
 // deliberately keep the downstream street blocked for three seconds,
 // while the perpendicular route can still clear under the reservation.
 if(!a.done&&time<3&&s.pose(a)?.x<=-7.3&&a.distance>5)stoppedOutside=true;
 for(const v of [a,b,c,lead])drive(s,v,time,.1);
 if(s.nearby(0,0,25).queued>0)queued=true;
 if([a,b,c,lead].every(v=>v.done))break;
}
assert.ok(stoppedOutside,'approach stops before entering while its exit is blocked');
assert.ok(queued,'queue forms under blocked exit');
assert.ok([a,b,c,lead].every(v=>v.done),'mixed queue clears without removing a physical blocker');
console.log('Intersection: downstream clearance, queue forms and clears, mixed approaches all finish PASS');
// Two cars using a single parking access from opposite directions. Both reserve
// the same crossing corridor before their front enters it, so no nose-to-nose.
s=trafficSpace855();const exit=actor('resident out',[P(6,-12,false),P(6,-8,false),P(0,-8,false),P(0,-4,false),P(1.5,0),P(1.5,20)]),
 entry=actor('delivery in',[P(-22,-1.5),P(-5,-1.5),P(0,-4),P(0,-8,false),P(-6,-8,false),P(-6,-14,false)]);
const through=actor('ambient main',[P(1.5,-25),P(1.5,25)]);
for(const v of [exit,entry,through])assert.ok(s.move(v,pose(v.path[0],v.path[1],0),D,0,false));
for(let i=0;i<800;i++){
 s.retain(new Set([exit,entry,through].filter(v=>!v.done)),.1);
 for(const v of [entry,through,exit])drive(s,v,i*.1,.1);
 if([entry,through,exit].every(v=>v.done))break;
}
assert.ok([exit,entry,through].every(v=>v.done),'entry, exit, and through traffic resolve shared driveway without disappearing');
console.log('Parking: entry, exit, and main road traffic all finish without forced vehicle removal PASS');
// A waiting car that creeps slowly remains queued rather than showing zero.
s=trafficSpace855();const x={};s.move(x,{...P(0,0),heading:0},D,0);s.markWait(x,1);
s.move(x,{...P(.05,0),heading:0},D,.1);
assert.equal(s.nearby(0,0).queued,1);
console.log('Queue inspector retains creeping waits PASS');

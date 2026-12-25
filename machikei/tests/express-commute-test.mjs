import fs from 'node:fs';import assert from 'node:assert/strict';
import {normalizeHighway830,planHighway830,planRamp830,addHighwayPlan830,highwayGraph830,highwayRoute830} from '../highway-network.js';
import {roadPath as expressStreetPath830} from '../town-trips.js';
const s=fs.readFileSync('game.js','utf8'),code=s.slice(s.indexOf('const expressCommuteCache830='),s.indexOf('function launchTrip('));
const state={highway830:normalizeHighway830()},n=state.highway830;
const h=planHighway830(n,{x:0,z:0},{x:3000,z:0},4);assert.ok(h.ok);addHighwayPlan830(n,h);
const tripRoads=new Map(),key=(x,z)=>x+','+z;const start={x:2500,z:250},end={x:200,z:250};
tripRoads.set(key(start.x,start.z),start);tripRoads.set(key(end.x,end.z),end);
for(const p of [start,end]){const r=planRamp830(n,p,{x:p.x,z:0,high:true},[p]);assert.ok(r.ok,r.message);addHighwayPlan830(n,r);}
const expressGraph830=highwayGraph830(n),expressRevision830=1;
const tripNeighbors=()=>[],canDrive=()=>true,flowingPose660=(prev,a,b,t)=>({x:a.x+(b.x-a.x)*t,z:a.z+(b.z-a.z)*t});
const expressCommute830=eval(code+'\nexpressCommute830');
const bay=(road,id)=>({road,local:[],curb:{...road,y:.16},id});
const ordinary=[{...start,y:.16},{...end,y:.16}],base={drive:ordinary,driveBack:[...ordinary].reverse()};
const r=expressCommute830(base,bay(start,'a'),bay(end,'b'));
assert.ok(r.drive.some(p=>p.y>7&&p.speed===25),'commuting chooses faster highway and retains elevation');
assert.equal(r.driveBack.length,2,'wrong direction requires its own ramp');
assert.equal(expressCommute830(base,bay(start,'a'),bay(end,'b')).drive,r.drive,'cache');
console.log('resident highway commuting route comparison, one-way access, deck elevation and cache PASS');

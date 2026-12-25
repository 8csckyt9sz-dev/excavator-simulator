import assert from 'node:assert/strict';
import * as H from '../highway-network.js';
const n=H.normalizeHighway830();
function build(a,b){const p=H.planHighway830(n,a,b,4);assert.equal(p.ok,true,p.message);return H.addHighwayPlan830(n,p)}
build({x:0,z:0},{x:900,z:0});
assert(!H.planHighway830(n,{x:400,z:-150},{x:400,z:150},4).ok);
assert(!H.planHighway830(n,{x:0,z:300},{x:400,z:300},4,{blocked:()=>true}).ok);
const south=[];
for(const x of [200,650]){const p=H.planRamp830(n,{x,z:250},{x,z:0,high:true},[{x,z:250}]);assert(p.ok,p.message);for(const path of [p.entry,p.exit])for(let i=1;i<path.length;i++){const a=path[i-1],b=path[i];assert(Math.abs(a.y-b.y)/Math.hypot(a.x-b.x,a.z-b.z)<.065);}assert(Math.min(...p.entry.flatMap(a=>p.exit.map(b=>Math.hypot(a.x-b.x,a.z-b.z))))>4.8);south.push(H.addHighwayPlan830(n,p).id);}
const g=H.highwayGraph830(n),r=H.highwayRoute830(g,south[1],south[0]);
assert(r?.path.some(p=>p.speed===25));assert(!H.highwayRoute830(g,south[0],south[1]));assert.equal(H.highwayJourneyPose830(r,r.length/2).y,7.5);
assert.equal(H.normalizeHighway830(JSON.parse(JSON.stringify(n))).ramps.length,2);
assert(H.removeHighway830(n,n.segments[0].id));assert.equal(n.ramps.length,0);
console.log('expressway tests passed: controlled access, grade, noncrossing IC lanes, speed, persistence, cascading explicit deletion');

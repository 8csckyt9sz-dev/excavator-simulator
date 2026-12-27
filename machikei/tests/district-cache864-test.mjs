import {surfaceLayout875} from '../auto-basement875.js';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {performance} from 'node:perf_hooks';
import {districtCache864} from '../district-cache864.js';
import {lotAccess,roadPath,walkingRoute,routeLength} from '../town-trips.js';
import {createLayout,paintRect,parkingSpots} from '../layout.js';
const key=(x,z)=>x+','+z,layout=paintRect(createLayout(14,18,'S'),{x:3,z:6},{x:10,z:14},'B');
const lots=[],roads=[];
for(let z=0;z<12;z++)for(let x=0;x<50;x++){
 const rx=x*20,rz=z*40;
 lots.push({id:lots.length+1,type:'house',x:rx,z:rz+13,w:14,d:18,floors:1,layout});
 roads.push({x:rx,z:rz,edge:10,parkingRoadW:20,parkingRoadD:10});
}
const cache=districtCache864();let count=0;
const calc=o=>{count++;return lotAccess(o,o.layout,roads,parkingSpots(o.layout));};
const comparable=a=>JSON.stringify(a);
let t=performance.now();cache.update(lots,'roads1');
const first=lots.map(o=>cache.get(o.id,()=>calc(o)));
const initial=performance.now()-t;assert.equal(count,600);
const unchanged=lots[599];const moved={...lots[0],x:lots[0].x+1};lots[0]=moved;
count=0;t=performance.now();const diff=cache.update(lots,'roads1');
const second=lots.map(o=>cache.get(o.id,()=>calc(o)));
const duration=performance.now()-t;assert.ok(count<=8,'only changed district recalculates');assert.strictEqual(second[599],first[599]);assert.ok(diff.dirty.has(1));assert.ok(!diff.dirty.has(unchanged.id));
const actualCount=count;
for(let i=0;i<lots.length;i++)assert.equal(comparable(second[i]),comparable(calc(lots[i])),'cached geometry matches full recalculation');
lots[2].layout=paintRect(lots[2].layout,{x:0,z:0},{x:0,z:0},'G');
assert.ok(cache.update(lots,'roads1').dirty.has(lots[2].id));
const removed=lots.splice(2,1)[0];assert.ok(cache.update(lots,'roads1').dirty.has(removed.id));
assert.ok(cache.update(lots,'roads2').networkChanged);count=0;for(const o of lots)cache.get(o.id,()=>calc(o));assert.equal(count,599);
console.log('District cache: 600 real lot-access calculations; single edit recomputes '+actualCount+'/'+600+' ('+initial.toFixed(0)+'ms cold vs '+duration.toFixed(0)+'ms incremental), matches full geometry; road changes fully invalidate');
// Exercise the exact production coverage update function with mocked graph/coverage
// entry points: road-only graph is retained, new distant houses don't recompute
// unchanged service paths, nearby construction does, and a road edit invalidates all.
const src=fs.readFileSync('game.js','utf8');
const state={roads:[{x:0,z:0}],walkways:[],lots:[{id:1,type:'park',x:0,z:13,w:14,d:18},{id:2,type:'house',x:200,z:13,w:14,d:18}]};
const walkMap759=new Map(),walkNetwork759={links:new Map(),connectors:[]},roadsMap=new Map([['0,0',state.roads[0]]]);
const assignments=new Map(),coverageNear770=new Map(),coverageDistrict864=districtCache864(),coverageSources864=new Map(),services={park:true};
let zoneGraphInput864=null,zoneGraphOutput864=null,roadConnectionCache864=new WeakMap(),coverageNodes770,coverageStreets770,networkCount=0,reachCount=0;
const roadStamp773=r=>JSON.stringify(r),roadEdges760=()=>[],computeNetwork=()=>networkCount++,roadBounds=r=>({...r,w:10,d:10}),roadWidth=()=>10,WALK_STEP=5,walkBounds=roadBounds;
const coverageSites770=svc=>state.lots.filter(o=>o.type===svc),reach770=()=>{reachCount++;return new Map();};
const update=eval(src.slice(src.indexOf('function computeZones(){'),src.indexOf('function coverageFor(')).replace('...roads]','...roadsMap]')+'\ncomputeZones');
update();assert.equal(networkCount,1);assert.equal(reachCount,1);
coverageNear770.set('walk1',true);coverageNear770.set('walk2',true);
state.lots.push({id:3,type:'house',x:190,z:13,w:14,d:18});update();
assert.equal(networkCount,1);assert.equal(reachCount,1);assert.equal(coverageNear770.get('walk1'),true);assert.ok(!coverageNear770.has('walk2'));
state.lots.push({id:4,type:'house',x:15,z:13,w:14,d:18});update();assert.equal(reachCount,2);assert.ok(!coverageNear770.has('walk1'));
state.roads.push({x:10,z:0});update();assert.equal(networkCount,2);assert.equal(reachCount,3);
assert.match(src,/townAccess=state.lots.flatMap\(o=>tripDistrict864.get/);assert.match(src,/cachedParkingDistance864,stillOut,reservedBays/);
assert.match(src,/if\(!networkSame\)\{refreshYieldZones857\(\);parkingDistance864.clear/);
console.log('Actual computeZones scheduler: unchanged city coverage, local invalidation, road change; geometry cache integrated PASS');
// Run actual refreshTripWorld with real lotAccess and BFS road objects,
// verifying that cached routes still point at the live road graph.
{
 const state={roads:[{x:0,z:0},{x:20,z:0}],walkways:[],lots:[{id:1,type:'house',x:0,z:13,w:14,d:18,layout},{id:2,type:'house',x:20,z:13,w:14,d:18,layout},{id:3,type:'house',x:200,z:13,w:14,d:18,layout}]};
 state.roads.push({x:200,z:0});
 const roads=new Map(state.roads.map(r=>[key(r.x,r.z),r])),walkNetwork759={links:new Map(),connectors:[],joints:new Map()},walkMap759=new Map();
 const tripDistrict864=districtCache864(),workDistrict864=districtCache864(),parkingDistance864=new Map(),expressCommuteCache830=new Map(),expressRevision830=0,townTrips=[],reservedBays=new Set(),workFleet777={rebuild(){}};
 let tripWorldDirty=true,tripNetworkStamp856='',townAccess=[],tripRoads=new Map(),routeDay660=-1,tripTicketsDirty856=false,parkingDay749=0,nextParkingDraw749=0;
 const refreshYieldZones857=()=>{},drawLoadingMarks780=()=>{},refreshAccessVisual732=()=>{},refreshPrivacyFences759=()=>{},removeTrip=()=>{},reconcileTrips856=()=>{};
 const roadStamp773=r=>JSON.stringify(r),roadEdges760=()=>[],roadBounds=r=>({...r,w:20,d:10}),roadWidth=()=>10,parkingFaces767=()=>[],arcadeBays=()=>[],arcadeShop759=()=>false;
 const unfinished758=o=>o.job758?.from===0,roadConnection=()=>1,validLayout=(p,w,d)=>!!p&&p.w===w&&p.d===d,entryProxy=()=>null,hostBays=()=>[],rearLoadingBay780=()=>null,walkwayFacing759=()=>null,defs={house:[0,0,0,0,0,0,'home']};
 const f=eval(src.slice(src.indexOf('function refreshTripWorld(){'),src.indexOf('const tripNeighbors='))+'\nrefreshTripWorld');
 f();const first=townAccess[2],road=first.walk.road;
 assert.strictEqual(road,tripRoads.get(key(road.x,road.z)));
 state.lots[0]={...state.lots[0],x:1};f();assert.strictEqual(townAccess[2],first);assert.strictEqual(townAccess[2].walk.road,tripRoads.get(key(road.x,road.z)));
 const newRoad={x:220,z:0};state.roads.push(newRoad);roads.set(key(220,0),newRoad);f();
 assert.notStrictEqual(townAccess[2],first);assert.strictEqual(townAccess[2].walk.road,tripRoads.get(key(road.x,road.z)));
 console.log('Actual refreshTripWorld: retained lot gates share road identity; road edit rebuilds valid gates PASS');
}

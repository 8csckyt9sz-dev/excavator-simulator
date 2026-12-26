import assert from 'node:assert/strict';
import {connectedParcel868,area868,footprint868,containsLot868,irregular868} from '../irregular-lot868.js';
import {createLayout,validLayout,paintRect,paintLine,rotateLayout,addParkingBay,parkingSpots,useCounts} from '../layout.js';
import {fitParkingLayout,autoParkingRoutes} from '../parking-fit.js';
import {lotAccess} from '../town-trips.js';
import {intersectsBox830} from '../spline-roads.js';
const city={west:0,east:30,north:0,south:30},p={...createLayout(5,5,'G'),originX:2,originZ:2};
const road={x:15,z:10,w:10,d:20,edge:10},building={x:25,z:25,w:4,d:4};
const q=connectedParcel868(p,[road,building],city,'G',{intersects:intersectsBox830});
assert.equal(q.w,30);assert.equal(q.d,30);assert.equal(area868(q),900-200-16);
assert.ok(irregular868(q)&&validLayout(q));
const o={x:15,z:15,w:30,d:30,layout:q};
assert.ok(containsLot868(o,5,5)&&containsLot868(o,28,28));
assert.ok(!containsLot868(o,15,5)&&!containsLot868(o,25,25));
assert.ok(footprint868(o).every(b=>!intersectsBox830(b.x,b.z,b.w,b.d,road)&&!intersectsBox830(b.x,b.z,b.w,b.d,building)));
assert.equal(footprint868(o).reduce((n,b)=>n+b.w*b.d,0),area868(q));
const painted=paintRect(q,{x:0,z:0},{x:29,z:29},'S');assert.equal(painted.cells[15],'X');assert.equal(area868(painted),area868(q));
assert.equal(paintLine(q,{x:0,z:2},{x:29,z:2},'S').cells[2*30+15],'X');
assert.equal(area868(rotateLayout(q)),area868(q));assert.equal(useCounts(q).G,area868(q));
assert.equal(addParkingBay(painted,{x:15,z:5,w:3,d:5,angle:0}),null);
const divided=connectedParcel868(p,[{x:15,z:15,w:2,d:30}],city,'G',{intersects:intersectsBox830});
assert.equal(area868(divided),14*30,'disconnected parcel beyond road is not selected');
const alley=connectedParcel868(p,[{x:15,z:7,w:2,d:14},{x:15,z:23,w:2,d:14}],city,'G',{intersects:intersectsBox830});
assert.equal(area868(alley),900-56,'small connected alley opens up both parts');
const m=connectedParcel868({...createLayout(5,5,'G'),originX:100,originZ:100},[],{west:0,east:5000,north:0,south:5000},'G',{limit:40,intersects:intersectsBox830});
assert.ok(m.limited868&&m.w<=40&&m.d<=40);
const site={x:15,z:15,roads:[{...road,parkingFaces767:[road]}],blockers:[building]};
const fitted=fitParkingLayout(painted,site);assert.ok(fitted.count>0,'parking accessible through internal U-shaped road frontage');
assert.equal(area868(fitted.layout),area868(q));
assert.equal(fitted.layout.cells[15],'X');
const routes=autoParkingRoutes(fitted.layout,site);assert.equal(routes.size,fitted.count);
for(const {local} of routes.values())for(const v of local){
 const x=Math.floor(v.x),z=Math.floor(v.z);
 // An exact boundary point needn't be inside, but no route travels through
 // the interior of the notch/building.
 if(x>=0&&x<30&&z>=0&&z<30&&fitted.layout.cells[z*30+x]==='X'){
  assert.ok(Number.isInteger(v.x)||Number.isInteger(v.z),'outside boundary only');
 }
}
const access=lotAccess(o,fitted.layout,site.roads,parkingSpots(fitted.layout),{blockers:site.blockers});
assert.equal(access.bays.length,fitted.count,'real lot-access simulation reaches every allotted stall');
assert.ok(access.walk,'park/lot walkable through real frontage');
console.log('Irregular parcels: connected alley, enclosed holes, road/building exclusion, editing/rotation, inner road entrance and actual usable parking PASS',fitted.count);
// Production placement validates each owned rectangle instead of the envelope;
// a road through the notch remains selectable and can be extended.
import fs from 'node:fs';
const src=fs.readFileSync('game.js','utf8');
const state={city850:city,lots:[{...building}],roadJobs790:[],parcels830:[],civicPlans850:[]};
const highwayObstacleBoxes830=()=>[],blockCorridors=()=>[],walkMap759=new Map(),walkBounds=x=>x,roads=new Map([[0,road]]),roadFootprints762=r=>[r],cityContains850=(c,x,z,w,d)=>x-w/2>=c.west&&z-d/2>=c.north&&x+w/2<=c.east&&z+d/2<=c.south;
const {free,intersects}=eval(src.slice(src.indexOf('function intersects(x,z,w,d,o)'),src.indexOf('function roadGraphPoint762'))+'\n({free,intersects})');
assert.ok(!free(15,15,30,30,false),'rectangle blocked');
assert.ok(free(15,15,30,30,false,null,q),'production mask placement does not touch road/building');
state.lots.push(o);
assert.ok(free(15,5,5,5,true),'road not blocked by empty notch of placed park');
assert.ok(!free(5,5,4,4,true),'occupied lot still blocks road');
console.log('Production collision and placement validation PASS');

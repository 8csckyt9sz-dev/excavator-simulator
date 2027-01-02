import assert from 'node:assert/strict';
import {createLayout,parkingSpots,paintRect,withBayMarks,rotateLayout} from '../layout.js';
import {parkingLayout} from '../lot-activity.js';
import {bayFacing877,bayPaint877,lanePaint877} from '../parking-visual877.js';
import {fitParkingLayout} from '../parking-fit.js';
import {lod877} from '../street-fleet877.js';
const p=parkingLayout(38,29),bays=parkingSpots(p);
assert.equal(bays.length,40);
assert.ok(bays.every(b=>b.angle===Math.PI/2),'old rectangle stalls now face six-metre aisles');
assert.equal(new Set(bays.map(b=>[b.x,b.z].join(','))).size,40);
for(const b of bays){const q=bayPaint877(p,b);assert.equal(q.lines.length,3);const back=q.lines[2];assert.ok((back.x-b.x)*q.dx+(back.z-b.z)*q.dz<0,'back line must not close the entry');}
const lane=lanePaint877(p,bays);assert.ok(lane.length>=4);for(let i=0;i<lane.length;i+=2){const a=lane[i],b=lane[i+1];assert.ok(Math.abs(a.angle-b.angle-Math.PI)<.001||Math.abs(a.angle-b.angle+Math.PI)<.001);if(a.x<b.x&&a.z===b.z)assert.equal(a.angle,Math.PI,'left-side northbound lane');}
for(let k=0;k<4;k++){
 const b={x:8.5,z:8.5,w:k<2?3:5,d:k<2?5:3,angle:k<2?0:Math.PI/2,entry760:k};
 const q=withBayMarks(createLayout(17,17,'S'),[b]);assert.equal(bayFacing877(q,b),k);
 const r=bayPaint877(q,b);assert.equal(r.k,k);assert.ok((r.stop.x-b.x)*r.dx+(r.stop.z-b.z)*r.dz<0);
}
for(let i=0,q=p;i<4;i++,q=rotateLayout(q))assert.equal(parkingSpots(q).length,40);
const masked=paintRect(createLayout(20,20,'S'),{x:0,z:6},{x:7,z:19},'G'),f=fitParkingLayout(masked);
assert.ok(f.count>0);for(const a of parkingSpots(f.layout))assert.equal(bayFacing877(f.layout,a),a.entry760);
assert.equal(lod877(40,'far',true),'near');assert.equal(lod877(30,'near',true),'near');assert.equal(lod877(30,'near',false),'mid');assert.equal(lod877(14,'mid',false),'far');assert.equal(lod877(3,'far',false),'proxy');
console.log('Parking visual: original capacity, all four manual entry sides, safe opposing arrows, irregular layout, and vehicle LOD thresholds passed.');

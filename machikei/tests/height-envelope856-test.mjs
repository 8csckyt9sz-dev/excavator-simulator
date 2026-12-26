import assert from 'node:assert/strict';
import {HOME_FLOORS} from '../housing-types.js';
import {growthReadiness784,considerGrowth,firstFloors} from '../site-growth.js';
import {createLayout,paintRect,rotateLayout} from '../layout.js';
import {siteFloorCap856,preservedFloorCap856,siteGrowthTarget856,siteSizeCandidates856,frontageWidths856,roadsideDimensions856,footprintEnvelope856,OFFICE_FLOORS856} from '../height-envelope856.js';
const lot=(w,d,bw,bd)=>({w,d,bw,bd});
for(const type of [...Object.keys(HOME_FLOORS),...Object.keys(OFFICE_FLOORS856)]){
 const small=siteFloorCap856(type,lot(8,12,4,6)),medium=siteFloorCap856(type,lot(40,43,26,24)),large=siteFloorCap856(type,lot(160,150,112,120));
 assert.ok(small>=1&&small<=medium&&medium<=large,type);
 assert.equal(large,(HOME_FLOORS[type]??OFFICE_FLOORS856[type]),type+' keeps type maximum attainable');
 assert.equal(siteFloorCap856(type,lot(43,40,24,26)),medium,type+' rotation invariant');
}
assert.ok(siteFloorCap856('tower',lot(12,90,8,70))<siteFloorCap856('tower',lot(50,50,34,34)));
const l=lot(60,60,8,8);assert.ok(siteFloorCap856('superMansion',l)<siteFloorCap856('superMansion',lot(60,60,42,42)));
const old={...lot(15,20,10,13),floors:75};
assert.equal(preservedFloorCap856('superMansion',old),75);assert.equal(siteGrowthTarget856('superMansion',old,150),75);
assert.equal(preservedFloorCap856('superMansion',{...old,job758:{to:82}}),82);
const p=createLayout(40,40,'G'),wide=paintRect(p,{x:2,z:2},{x:31,z:31},'B');
const thin=paintRect(p,{x:2,z:2},{x:4,z:31},'B');
assert.ok(siteFloorCap856('tower',wide)>siteFloorCap856('tower',thin));
assert.equal(siteFloorCap856('tower',wide),siteFloorCap856('tower',rotateLayout(wide)));
assert.equal(siteFloorCap856('tower',p),1);
assert.equal(siteFloorCap856('park',p),null);
const def=['オフィス','',3,7e6,25,30,'business'];
const dims=siteSizeCandidates856('office',def,'north');
assert.ok(dims.length>=3&&new Set(dims.map(q=>q.w*q.d)).size>=3);
assert.deepEqual(dims,siteSizeCandidates856('office',def,'north'));
assert.notDeepEqual(dims,siteSizeCandidates856('office',def,'south'));
for(let len=10;len<=350;len++){
 const widths=frontageWidths856(len,23,'road-'+len);
 assert.equal(widths.reduce((a,b)=>a+b,0),len);
 assert.ok(widths.every(x=>Number.isInteger(x)&&x>=10&&x<=80));
}
assert.ok(new Set(frontageWidths856(160,22,'mixed')).size>2);
assert.notDeepEqual(roadsideDimensions856({axis:'x',c:0,lo:0},1),roadsideDimensions856({axis:'x',c:0,lo:0},-1));
const a=footprintEnvelope856('office',def,19,18,'a'),b=footprintEnvelope856('office',def,70,65,'a');
assert.ok(b.w>a.w&&b.d>a.d);assert.ok(b.w<=70&&b.d<=65);
// Real automatic evolution clamps legacy requested targets to the actual footprint.
const live={type:'superMansion',w:30,d:32,bw:18,bd:18,floors:4,growth758:{goal:150,ready:0}};
const limit=siteFloorCap856(live.type,live);
for(let day=1;day<300;day++){
 const more=considerGrowth(live,{residents:120},{residentCapacity:120},true,day);
 if(more)live.floors=more;
 assert.ok(live.floors<=limit);
}
assert.equal(live.floors,limit);
assert.equal(growthReadiness784(live,{residents:120},{residentCapacity:120},true).status,'goal');
live.floors=limit+10;
assert.equal(considerGrowth(live,{residents:120},{residentCapacity:120},true,400),0);
assert.equal(live.floors,limit+10);
assert.equal(firstFloors('tower',75,true),3);
console.log('height/site envelope: footprint and lot geometry, rotation, grandfathered floors, variable integer frontage and survey sizes PASS');

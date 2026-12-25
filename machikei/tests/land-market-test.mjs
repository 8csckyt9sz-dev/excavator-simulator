import assert from 'node:assert/strict';
import {autoWorking830,plotFront830,chooseBuyer830,makePurchasedLayout830,nextMoveIn830,plotDimensions830} from '../land-market830.js';
import {useCounts,parkingSpots} from '../layout.js';
const defs={house:['戸建て','',1,0,12,16,'home'],apartment:['アパート','',2,0,24,28,'home'],supermarket790:['スーパー','',2,0,34,38,'business'],office:['オフィス','',3,0,25,30,'business']};
const p={id:'one',x:0,z:0,w:14,d:25,turn:0,frontOptions:['north','east'],status:'available'};
assert.equal(autoWorking830(479),false);assert.equal(autoWorking830(480),true);assert.equal(autoWorking830(1019),true);assert.equal(autoWorking830(1020),false);
assert.equal(plotFront830(p,'house',defs),0);
assert.equal(plotFront830(p,'supermarket790',defs),null);
assert.equal(chooseBuyer830([p],[],defs),null);
const sale=chooseBuyer830([p],[{type:'house',group:'housing'}],defs,[],100);
assert.equal(sale.status,'sold');assert.equal(sale.readyAt,136);assert.ok(sale.price>0);assert.equal(p.status,'available');
const layout=makePurchasedLayout830(sale,defs);assert.equal(layout.w,p.w);assert.equal(layout.d,p.d);assert.ok(useCounts(layout).B<=132);assert.ok(parkingSpots(layout).length);
assert.equal(nextMoveIn830({type:'house'},{residentCapacity:6},null,'housing').residents,3);
for(let turn=0;turn<4;turn++){const plot={...p,w:turn%2?34:30,d:turn%2?30:34,turn,buildingType:'supermarket790'};const l=makePurchasedLayout830(plot,defs);assert.ok(l);assert.equal(l.w,plot.w);assert.equal(l.d,plot.d)}
console.log('land market: business hours, corner fit, private purchase before construction, parcel orientation, yard setback and move-in pass');

import assert from 'node:assert/strict';import {developParcel} from '../parcel-development.js';import {parkingSpots} from '../layout.js';import {lotAccess} from '../town-trips.js';
for(let serial=0;serial<3;serial++)for(let turn=0;turn<4;turn++){
 const p=developParcel('supermarket790',32,35,turn,serial),o={x:0,z:0,w:p.w,d:p.d};
 const roads=[];
 for(let t=-45;t<=45;t+=5){const h=turn%2===0;const c=h?(turn===0?-p.d/2-5:p.d/2+5):(turn===1?p.w/2+5:-p.w/2-5);
 roads.push({x:h?t:c,z:h?c:t,edge:10,parkingRoadW:h?10:10,parkingRoadD:h?10:10});}
 const result=lotAccess(o,p,roads,parkingSpots(p));
 console.log(serial,turn,'planned',parkingSpots(p).length,'accessible',result.bays.length);assert.equal(result.bays.length,parkingSpots(p).length);assert.ok(result.walk);
}

import assert from 'node:assert/strict';
import {makePurchasedLayout830} from '../land-market830.js';
import {developParcel} from '../parcel-development.js';
import {validLayout,parkingSpots,boundsOf,rotateLayout} from '../layout.js';
import {footprintEnvelope856} from '../height-envelope856.js';
import {lotAccess} from '../town-trips.js';
const catalog={house:[12,16],apartment:[24,28],office:[25,30],supermarket790:[34,38],warehouse:[42,35],mansion:[35,40]};
const defs=Object.fromEntries(Object.entries(catalog).map(([k,[w,d]])=>[k,[k,'',1,0,w,d,['house','apartment','mansion'].includes(k)?'home':'business']]));
const dimensions={house:[[9,13],[14,25],[24,32]],apartment:[[13,17],[24,28],[40,48]],office:[[12,15],[25,30],[55,64]],supermarket790:[[26,27],[34,38],[56,64]],warehouse:[[31,25],[42,35],[65,67]],mansion:[[26,28],[35,40],[58,60]]};
let cases=0,bayCount=0,nonrect=0;
for(const [type,shapes] of Object.entries(dimensions)){
 const unique=new Set(),placements=new Set();
 for(const [w,d] of shapes)for(let seed=0;seed<12;seed++){
  const id=type+'-'+w+'-'+seed;
  let canonical=null;
  for(let turn=0;turn<4;turn++){
   const plot={id,w:turn%2?d:w,d:turn%2?w:d,x:0,z:0,turn,status:'sold',buildingType:type};
   const old=JSON.stringify(plot);const l=makePurchasedLayout830(plot,defs);
   assert.ok(validLayout(l,plot.w,plot.d),id);assert.equal(JSON.stringify(plot),old);
   if(turn===0){canonical=l;if(w===shapes[1][0]){unique.add(l.cells);const b=boundsOf(l);placements.add([b.x,b.z,b.w,b.d].join(','));}}
   else {let rotated=canonical;for(let i=0;i<turn;i++)rotated=rotateLayout(rotated);assert.deepEqual(l,rotated);}
   const b=boundsOf(l),env=footprintEnvelope856(type,defs[type],w,d,id);
   assert.ok(b?.count>0);
   if(!b.rectangular){
    nonrect++;
    const first=l.cells.indexOf('B'),seen=new Set([first]),queue=[first];
    for(let i=0;i<queue.length;i++){const n=queue[i],x=n%l.w,z=Math.floor(n/l.w);
     for(const [xx,zz] of [[x+1,z],[x-1,z],[x,z+1],[x,z-1]]){if(xx<0||zz<0||xx>=l.w||zz>=l.d)continue;const p=zz*l.w+xx;if(l.cells[p]==='B'&&!seen.has(p)){seen.add(p);queue.push(p);}}
    }
    assert.equal(seen.size,b.count);
   }
   assert.ok(b.w<=(turn%2?env.d:env.w)&&b.d<=(turn%2?env.w:env.d));
   const roads=[];
   for(let t=-80;t<=80;t+=5){
    const h=turn%2===0,c=h?(turn===0?-l.d/2-5:l.d/2+5):(turn===1?l.w/2+5:-l.w/2-5);
    roads.push({id:'r'+t,x:h?t:c,z:h?c:t,edge:10,parkingRoadW:10,parkingRoadD:10});
   }
   const spots=parkingSpots(l);
   const a=lotAccess(plot,l,roads,spots);
   assert.ok(a.walk,id);assert.equal(a.bays.length,spots.length,id+' turn='+turn);
   bayCount+=spots.length;cases++;
  }
 }
 assert.ok(unique.size>=10&&placements.size>=8,type+' variety '+unique.size+' '+placements.size);
 console.log(type,'layout variants',unique.size,'footprint variants',placements.size);
}
const big=developParcel('warehouse',70,75,0,1,defs.warehouse,'one');
assert.deepEqual(big,developParcel('warehouse',70,75,0,1,defs.warehouse,'one'));
assert.ok(nonrect>20, 'connected irregular footprints exercised');
console.log('parcel designs:',nonrect,'nonrectangular footprints;',cases,'purchased geometry/access cases,',bayCount,'accessible bay instances; stable seed and turns PASS');

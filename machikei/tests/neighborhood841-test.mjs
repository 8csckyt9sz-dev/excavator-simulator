import assert from 'node:assert/strict';
import fs from 'node:fs';
import {architectureProfile840,chooseArchitecture841} from '../architecture840.js';
import {chooseBuyer830} from '../land-market830.js';
const defs={
 shop:['コンビニ','',2,0,20,24,'business'],
 produceShop:['八百屋','',1,0,10,15,'business'],
 bakeryShop:['パン屋','',1,0,12,16,'business'],
 house:['戸建て','',1,0,12,16,'home'],
 apartment:['アパート','',2,0,24,28,'home'],
 office:['事務所','',3,0,25,30,'business']
};
const p={x:0,z:0,w:20,d:24,turn:0,status:'available',id:'A'};
const choices=[{type:'shop',group:'retail'},{type:'bakeryShop',group:'retail'},{type:'produceShop',group:'retail'}];
assert.equal(chooseBuyer830([p],choices,defs,[],0).buildingType,'shop','fit wins if no neighbors');
const oldStores=[{type:'shop',x:26,z:0,w:20,d:24},{type:'shop',x:-25,z:0,w:20,d:24}];
assert.notEqual(chooseBuyer830([p],choices,defs,[],0,oldStores).buildingType,'shop','no duplicate local store');
assert.notEqual(chooseBuyer830([p],choices,defs,[],0,[{buildingType:'shop',status:'sold',x:26,z:0,w:20,d:24}]).buildingType,'shop','pending sale counts');
const distant={...p,id:'B',x:1000};
assert.equal(chooseBuyer830([p,distant],[choices[0]],defs,[],0,oldStores).id,'B','same store further away');
assert.equal(chooseBuyer830([p],[choices[0]],defs,[],0,oldStores).buildingType,'shop','specialty builder / no fit alternative can still develop');
const housing=[{type:'house',group:'housing'},{type:'apartment',group:'housing'}],small={...p,w:12,d:16};
assert.equal(chooseBuyer830([small],housing,defs,[],0,[{type:'house',x:13,z:0,w:12,d:16}]).buildingType,'house','normal residential cluster allowed');
const existing=[{type:'house',id:12,x:0,z:0,w:12,d:16,architectureVersion:840}];
const original=architectureProfile840(existing[0]);
const set=new Set(),variants=new Set();
for(let i=0;i<9;i++){const o={type:'house',id:30+i,x:(i%3)*15,z:Math.floor(i/3)*18,w:12,d:16,architectureVersion:840};
 o.architectureChoice841=chooseArchitecture841(o,existing);
 const s=architectureProfile840(o);
 set.add(s.style+':'+s.variant);variants.add(s.variant);
 assert.deepEqual(architectureProfile840(JSON.parse(JSON.stringify(o))),s);
 existing.push(o);
}
assert.equal(set.size,9,'exact model + color cannot repeat across adjacent test addresses');
assert.equal(variants.size,4,'all four silhouettes used');
assert.deepEqual(architectureProfile840(existing[0]),original,'old saved v8.4 unchanged');
const manual={type:'office',id:91,x:0,z:0,architectureVersion:840,exterior757:'terrace'};
manual.architectureChoice841=chooseArchitecture841(manual,existing);
assert.equal(architectureProfile840(manual).variant,2);
manual.exterior757='glass';assert.equal(architectureProfile840(manual).variant,0,'user redesign is not ignored');
const source=fs.readFileSync('game.js','utf8');
assert.match(source,/now,\[\.\.\.state\.lots,\.\.\.reserved\][,)]/);
assert.match(source,/o\.architectureChoice841=chooseArchitecture841\(o,state\.lots\)/);
console.log('PASS existing and purchased sites, local business types, realistic housing clusters, distinct close silhouettes, saved variants and manual design');

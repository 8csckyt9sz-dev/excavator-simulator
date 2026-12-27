import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createCityStore871,packCity871,unpackCity871} from '../city-save871.js';
const key='machikei-real-v1';
function storage(quota,init={}){
 const m=new Map(Object.entries(init));
 return {m,getItem:k=>m.get(k)??null,removeItem:k=>m.delete(k),setItem(k,v){if([...m].filter(([x])=>x!==k).reduce((n,[x,a])=>n+x.length+a.length,k.length+v.length)>quota)throw Error('QuotaExceededError');m.set(k,v)}};
}
// Minimal asynchronous IDB contract with transaction commit and abort; the
// same record map is reused across independent game startups.
function mockDB(){
 const records=new Map();let fail=false;
 return {records,set fail(v){fail=v},open:async()=>({
 close(){},transaction(_,mode){
  const edits=[];let pending=0,scheduled=false,ended=false;const t={error:null};
  function finish(){if(scheduled||ended||pending)return;scheduled=true;queueMicrotask(()=>{scheduled=false;if(ended||pending)return;ended=true;if(fail&&mode==='readwrite'){t.error=Error('QuotaExceededError');t.onabort?.();return;}for(const f of edits)f();t.oncomplete?.();});}
  t.objectStore=()=>({
   get(k){const r={};pending++;queueMicrotask(()=>{r.result=records.get(k);r.onsuccess?.();pending--;finish();});return r;},
   put(v,k){edits.push(()=>records.set(k,v));finish();},clear(){edits.push(()=>records.clear());finish();}
  });return t;
 }
 })};
}
let ms=100;
const old={version:1,money:100,lots:[{id:1,layout:{w:100,d:100,cells:'B'.repeat(10000)}}],roads:[],date:4};
const big={...old,money:200,date:5,lots:Array.from({length:16},(_,i)=>({id:i+1,layout:{w:1000,d:400,cells:('B'.repeat(700)+'S'.repeat(300)).repeat(400)}}))};
const raw=JSON.stringify(big),packed=packCity871(big);
assert.ok(raw.length>5_000_000);assert.ok(packed.length<raw.length/100);assert.deepEqual(unpackCity871(packed),big);
const ls=storage(30000,{[key]:JSON.stringify(old)}),db=mockDB(),make=()=>createCityStore871({storage:ls,key,now:()=>++ms,open:db.open});
let store=make();assert.deepEqual((await store.load()).state,old);const result=await store.write(big);assert.ok(result.ok&&result.db,'save larger than local quota into IDB');assert.equal(JSON.parse(ls.m.get(key)).date,4,'old data not removed');
const saved=structuredClone(big);store=make();assert.deepEqual((await store.load()).state,saved);
big.date=6;await store.write(big);assert.equal(unpackCity871(db.records.get('previous').packed).date,5);
assert.equal((await make().load()).state.date,6);
db.fail=true;const small={...old,date:7};assert.ok((await store.write(small)).local);assert.equal((await make().load()).state.date,7,'compact fallback newer than DB takes precedence');
const full=storage(10),failed=mockDB();failed.fail=true;const bad=createCityStore871({storage:full,key,open:failed.open});await bad.load();assert.equal((await bad.write(big)).ok,false,'no success claim when both backends fail');
const fileless=createCityStore871({storage:storage(200000),key,open:async()=>{throw Error('blocked')}});
await fileless.load();assert.ok((await fileless.write(old)).local);
await assert.rejects(createCityStore871({storage:storage(20,{[key]:'{bad json'}),key,open:async()=>{throw Error('blocked')}}).load(),/could not be read/);
db.fail=false;await store.clear();assert.equal((await make().load()).state,null);
const game=fs.readFileSync('game.js','utf8'),html=fs.readFileSync('index.html','utf8');
assert.match(game,/await cityStore871.load\(\)/);assert.match(game,/window.machiSaveBeforeUpdate871=\(\)=>commitCity871\(false\)/);
assert.match(html,/!await window.machiSaveBeforeUpdate871\(\)/);assert.match(game,/b\.textContent=r\.ok\?'保存':'保存失敗'/);
assert.match(game,/cityStore871\.clear\(\)/);assert.match(game,/id="export871"/);
console.log('Save 871: legacy load, >6MB city, transaction, prior snapshot, reload, quota fallback, both failures, reset, update guard PASS');
// Repeated pack calls retain exact cells, including an in-place edit to
// a previously cached layout and changed non-layout fields.
const editable={version:1,money:10,roads:[],lots:[{layout:{w:100,d:100,cells:'B'.repeat(10000)}}]};
assert.deepEqual(unpackCity871(packCity871(editable)),editable);
editable.money=11;assert.deepEqual(unpackCity871(packCity871(editable)),editable);
editable.lots[0].layout.cells='G'.repeat(5000)+'P'.repeat(5000);
assert.deepEqual(unpackCity871(packCity871(editable)),editable);
editable.lots[0].layout.cells='BGPFSX'.repeat(1666)+'BGPS';
assert.deepEqual(unpackCity871(packCity871(editable)),editable);
console.log('Cached unchanged parcel encoding preserves all edits and raw fallback PASS');

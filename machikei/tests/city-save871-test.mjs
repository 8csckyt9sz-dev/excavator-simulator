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
assert.equal((await fileless.load()).readOnly,true);assert.equal((await fileless.write(old)).ok,false,'no write before authoritative read');
assert.equal((await createCityStore871({storage:storage(20,{[key]:'{bad json'}),key,open:async()=>{throw Error('blocked')}}).load()).readOnly,true);
await assert.rejects(createCityStore871({storage:storage(20,{[key]:'{bad json'}),key,open:mockDB().open}).load(),/could not be read/);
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

// A storage-open failure cannot cause a new starter city to overwrite an
// IndexedDB-only save. The same store can read safely when access recovers.
const recovery=mockDB(),idbOnly=storage(30000);
const city={...old,date:40,saveStamp871:1000};
recovery.records.set('latest',{stamp:1000,packed:packCity871(city)});
let openFails=true;
const retry=createCityStore871({storage:idbOnly,key,now:()=>2000,open:async()=>{if(openFails)throw Error('timeout');return recovery.open();}});
assert.equal((await retry.load()).readOnly,true);
assert.equal((await retry.write({...old,date:1})).reason,'unread');
assert.equal(recovery.records.get('latest').stamp,1000);assert.equal(idbOnly.m.size,0);
const staleLocal=storage(30000,{[key]:JSON.stringify({...old,date:2})});
const provisional=createCityStore871({storage:staleLocal,key,open:async()=>{throw Error('timeout')}});
assert.equal((await provisional.load()).state.date,2);assert.equal((await provisional.write({...old,date:3})).ok,false);
openFails=false;assert.equal((await retry.load()).state.date,40);
assert.ok((await retry.write({...city,date:41})).ok);
// Concurrent tabs: older-authority save must fail even with a LATER wall clock.
// A synchronous emergency copy from the losing branch cannot revive it.
const competing=mockDB(),sharedLocal=storage(500000);
const makeTab=n=>createCityStore871({storage:sharedLocal,key,now:()=>n,open:competing.open});
const origin={...old,date:11,saveStamp871:100};competing.records.set('latest',{stamp:100,packed:packCity871(origin)});
const a=makeTab(600),b=makeTab(200);
await a.load();await b.load();
assert.equal((await b.write({...origin,date:12},{syncLocal:false})).ok,true);
const loser=await a.write({...origin,date:13});
assert.equal(loser.ok,false);assert.equal(loser.db,false);assert.equal(loser.reason,'superseded');
assert.equal((await a.write({...origin,date:14})).ok,false);
assert.equal((await makeTab(800).load()).state.date,12,'ignore stale branch local emergency with later wall-clock');
await assert.rejects(a.clear(),/superseded/);
assert.equal((await makeTab(900).load()).state.date,12);
assert.match(game,/if\(loaded876.readOnly\)\{showSaveReadGuard876/);
assert.match(game,/id="retrySave876"/);assert.match(game,/id="exportLocal876"/);
console.log('Authoritative read-before-write, provisional backup only, database retry, stale writer rejection, no false success or reset PASS');

const damaged=mockDB();
damaged.records.set('latest',{stamp:500,packed:'{broken'});
const damagedStore=createCityStore871({storage:storage(30000,{[key]:JSON.stringify(old)}),key,open:damaged.open});
const damagedResult=await damagedStore.load();
assert.equal(damagedResult.readOnly,true);assert.equal(damagedResult.state.date,old.date);
assert.equal((await damagedStore.write(old)).ok,false);
assert.equal(damaged.records.get('latest').packed,'{broken');
console.log('Corrupt authoritative record cannot be silently overwritten with a legacy fallback PASS');

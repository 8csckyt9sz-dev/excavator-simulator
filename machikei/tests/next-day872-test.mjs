import assert from 'node:assert/strict';
import fs from 'node:fs';
import {atNight,advanceClock} from '../city-time.js';
const src=fs.readFileSync('game.js','utf8');
const html=fs.readFileSync('index.html','utf8');
const state={date:3,minute:480,night:false,clockRate:1,money:1000,lots:[],occupancy:{}};
let saves=0,refreshes=0,growth=0,residents=0,visits=0,voice=0;
let life856Cache=null;const cityLife856=()=>({score:{components:new Map()}});
const metrics=()=>({net:100,costs:{total:20}}),snapshotVisits=()=>visits++,nextActivity=()=>{residents++;return{}},describeLot=()=>({}),roadConnection=()=>null,updateBuildingGrowth758=()=>growth++,updateUI=()=>{},placingLot=()=>false,toast=()=>{},moneyFmt=String,updateVoiceDigest860=()=>voice++;
const refreshClock751=force=>{assert.equal(force,true);state.night=atNight(state.minute);refreshes++};
const save=(silent,immediate)=>{assert.equal(silent,true);assert.equal(immediate,true);saves++};
const nextDay872=eval(src.slice(src.indexOf('function nextDay872(){'),src.indexOf("$('#claim').onclick"))+'\nnextDay872');
for(const [n,minute] of [0,120,480,719,1109,1110,1200,1439.9].entries()){
 state.minute=minute;state.night=atNight(minute);state.clockRate=n===0?0:1;
 const before=state.date;
 nextDay872();
 assert.equal(state.date,before+1);
 assert.equal(state.minute,480);assert.equal(state.night,false);
 assert.equal(state.finance851.day,before);assert.equal(state.money,1000+100*(n+1));
 assert.equal(state.clockRate,n===0?0:1);
 assert.equal(advanceClock(state.minute,.01,state.clockRate).days,0,'no second midnight settlement');
}
assert.equal(saves,8);assert.equal(refreshes,8);assert.equal(growth,8);assert.equal(residents,8);assert.equal(visits,8);assert.equal(voice,8);
assert.match(src,/\$\('#collect'\)\.onclick=\(\)=>\{nextDay872\(\);renderFinance\(\)\}/);
assert.match(src,/\$\('#sun'\)\.onclick=\(\)=>\{nextDay872\(\);\}/);
assert.match(html,/id="sun"[^>]*>翌日<\/button>/);
console.log('Next-day control: every time of day, paused state, one settlement, one save, immediate 08:00, both buttons PASS');

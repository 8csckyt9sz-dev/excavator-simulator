import assert from 'node:assert/strict';
import fs from 'node:fs';
import {cityDefault850,expandMunicipality850,cityArea850,civicActive850} from '../civic-plans850.js';
import {urbanPressure852,mergerAllowed852,withdrawPremature852,findRoadExtension852,compileExtension852,validateExtension852,extensionArea852} from '../civic-development852.js';
import {roadKey} from '../road-metre.js';
const city=cityDefault850(),state={city850:city,date:60,lots:[],parcels830:[],roadJobs790:[],civicPlans850:[]};
for(let i=0;i<200;i++)state.lots.push({x:(i%20)*21,z:Math.floor(i/20)*21,w:20,d:20,type:'house'});
assert.equal(urbanPressure852(city,state.lots).eligible.length,0);
const old={id:'old',kind:'merge',status:'pending',date:59,option:expandMunicipality850(city,'east')};state.civicPlans850.push(old);
const merged={id:'past',kind:'merge',status:'merged',option:expandMunicipality850(city,'east')};state.civicPlans850.push(merged);
assert.equal(withdrawPremature852(state),true);assert.equal(old.status,'invalid');assert.equal(merged.status,'merged');assert.equal(cityArea850(state.city850),400);
// 640 urbanized half-kilometre mesh cells, with established settlement at the east border.
const mature=[];
for(let x=24;x<40;x++)for(let z=0;z<40;z++)mature.push({x:-10000+x*500+250,z:-10000+z*500+250,w:200,d:200,type:'mansion'});
state.lots=mature;
assert.equal(urbanPressure852(city,mature).ratio,.4);
assert.equal(mergerAllowed852(state,'east'),true);assert.equal(mergerAllowed852(state,'west'),false);
state.parcels830=Array.from({length:8},()=>({status:'available'}));assert.equal(mergerAllowed852(state,'east'),false);state.parcels830=[];
state.civicPlans850.push({kind:'block',status:'pending'});assert.equal(mergerAllowed852(state,'east'),false);state.civicPlans850.pop();
state.roadJobs790.push({id:'work'});assert.equal(mergerAllowed852(state,'east'),false);state.roadJobs790=[];
// Exercise actual proposal controller; population alone cannot generate annexation.
const src=fs.readFileSync('game.js','utf8');
const metrics=()=>({pop:15000,resident:50000,asset:5000,business:4000}),districtSnapshot850=()=>({needs:[{group:'housing',n:20}]}),syncCivicBadge850=()=>{},save=()=>{},toast=()=>{};
const maybe=eval(src.slice(src.indexOf('function maybeMergeProposal850'),src.indexOf('const civicDirection850'))+'\nmaybeMergeProposal850');
state.taxRate=1;state.civicPlans850=[];state.lots=[{x:0,z:0,w:20,d:20,type:'house'}];maybe({x:0,z:0,id:1},600);assert.equal(state.civicPlans850.length,0);
state.lots=mature;maybe({x:9000,z:0,id:1},600);assert.equal(state.civicPlans850.length,1);assert.equal(state.civicPlans850[0].option.direction,'east');
// Extend a short existing road where a closed block cannot be planned.
const a={x:0,z:0},b={x:20,z:0},roadMap=new Map([[roadKey(a.x,a.z),a],[roadKey(b.x,b.z),b]]),existing=[[roadKey(a.x,a.z),roadKey(b.x,b.z),0,10]],edges=[[a,b,0,10]];
const company={x:0,z:-25,w:20,d:20};
const args={roadMap,existing,city,settings:{lanes:2,laneW:3,side:2},lotBoxes:[company]};
const ext=findRoadExtension852({company,edges,...args});
assert.ok(ext?.extension852);assert.ok(ext.plannedMetres810>=40);assert.ok(extensionArea852(ext).d>0);assert.ok(extensionArea852(ext).w>0);
assert.ok(validateExtension852(JSON.parse(JSON.stringify(ext)),company,args));
const plan=compileExtension852(ext,roadMap,existing,args.settings);assert.ok(plan.edges.length>existing.length);assert.ok(plan.edges.some(e=>e[0]===existing[0][0]&&e[1]===existing[0][1]));assert.equal(roadMap.size,2,'preview never changes live graph');
assert.equal(validateExtension852(ext,company,{...args,lotBoxes:[...args.lotBoxes,ext.roadParts810[1]]}),false);
assert.match(src,/if\(!localProposed852&&!localWaiting852&&failedLocal852.length\)maybeMergeProposal850/);
assert.match(src,/if\(!job&&!state\.roadJobs790\.some\(j=>j\.civilId===c\.id\)\)job=findRoadExtension852/);
console.log('Local development priority: checks premature and mature cities, inventory, active plans, actual merge controller, road-extension geometry and immutable preview PASS');

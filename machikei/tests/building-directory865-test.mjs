import assert from 'node:assert/strict';
import fs from 'node:fs';
import {isDirectoryLot865,registerBuilding865,migrateBuildingNumbers865,buildingName865,directoryRows865,filterDirectory865} from '../building-directory865.js';
const defs={mansion:['マンション',0,0,0,0,0,'home'],house:['戸建て',0,0,0,0,0,'home'],shop:['コンビニ',0,0,0,0,0,'business'],park:['公園',0,0,0,0,0,'nature'],tree:['街路樹',0,0,0,0,0,'nature']};
const make=(id,type)=>({id,type,x:id*30,z:14,w:34,d:38,floors:4});
let state={lots:[make(8,'mansion'),make(1,'house'),make(5,'mansion'),make(7,'tree'),make(6,'park')]};
assert.ok(migrateBuildingNumbers865(state,defs));
assert.equal(buildingName865(state.lots[2],defs),'マンション1');
assert.equal(buildingName865(state.lots[0],defs),'マンション2');
assert.equal(buildingName865(state.lots[1],defs),'戸建て1');
state.lots.splice(2,1);state.lots[0].x=77;state.lots[0].floors=9;
state=JSON.parse(JSON.stringify(state));const added=make(9,'mansion');registerBuilding865(state,added,defs);state.lots.push(added);
assert.equal(buildingName865(added,defs),'マンション3','number not reused after demolition, relocation or save');
assert.equal(migrateBuildingNumbers865(state,defs),false);
assert.equal(buildingName865(state.lots[0],defs),'マンション2');
assert.ok(!isDirectoryLot865(state.lots.find(o=>o.type==='tree'),defs));
for(let i=10;i<75;i++){const o=make(i,'mansion');registerBuilding865(state,o,defs);state.lots.push(o);}
const activity=new Map([[8,{residents:28,residentCapacity:40,jobs:0}]]);
let rows=directoryRows865(state.lots,defs,o=>defs[o.type][6],activity);
assert.equal(filterDirectory865(rows,{category:'home',type:'mansion',query:'マンション２'}).rows[0].id,8);
assert.equal(filterDirectory865(rows,{category:'nature'}).rows.length,1);
assert.equal(filterDirectory865(rows,{category:'home',type:'mansion'}).rows.length,24);
assert.ok(filterDirectory865(rows,{category:'home',type:'mansion',page:2}).rows.length>0);
// Actual UI controller on a minimal DOM surface: renders finite rows, enables
// category/type search and map/inspect button, preserves the assigned name.
const source=fs.readFileSync('game.js','utf8');
class El{constructor(){this.children=[];this.value='';this.hidden=false;this.textContent='';}append(...v){this.children.push(...v);}replaceChildren(){this.children=[];}setAttribute(k,v){this[k]=v;}}
const elements=new Map(),$=q=>elements.get(q.slice(1)),document={createElement:()=>new El()};
const modalSec={set innerHTML(v){elements.clear();for(const m of v.matchAll(/id="([^"]+)"/g))elements.set(m[1],new El());}},modal={hidden:true};
const lotActivity=activity,companyRoles790={},education759={},CONTRACTOR_KINDS={},fmt=n=>String(n),closeCivicPreview850=()=>{},bindModal=()=>{},renderResidents747=()=>{},renderFinance=()=>{},renderCivicPlans850=()=>{},cancelPlacement=()=>{},setMode=()=>{},persistView831=()=>{},clamp=(n,l,h)=>Math.min(h,Math.max(l,n));
let inspected=null,dist=0;const target={set(x,y,z){this.x=x;this.z=z;}},inspect=o=>inspected=o;
const render=eval(source.slice(source.indexOf('const directoryCategoryLabels865='),source.indexOf('function renderFinance(){'))+'\nrenderBuildingDirectory865');
render();assert.equal(modal.hidden,false);assert.equal($('#directoryRows865').children.length,24);
const cat=$('#directoryCategory865');cat.value='home';cat.onchange();const type=$('#directoryType865');type.value='mansion';type.onchange();
const q=$('#directoryQuery865');q.value='マンション２';q.oninput();const cards=$('#directoryRows865').children;
assert.ok(cards.length>0);const card=cards.find(c=>c.children[0].children[0].textContent==='マンション2');assert.ok(card);
card.children[1].onclick();assert.equal(inspected.id,8);assert.equal(target.x,77);assert.equal(modal.hidden,true);
assert.match(source,/inspectname'\)\.textContent=buildingName865\(o,defs\)/);
assert.equal((source.match(/id="openBuildings865"/g)||[]).length,3);
console.log('Building directory: existing saves, stable numbers/new builds, 24-row paging, filters/fullwidth search, live actual map/inspect action PASS');

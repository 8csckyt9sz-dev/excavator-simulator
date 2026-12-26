import {footprint868} from "../irregular-lot868.js";
import {needFocuses860,publicReserved860,sameParcel860,boundedReach860} from '../resident-response860.js';
import {edgeSurface857,roadsidePoint857,streetSurface857,curveStrips857,arcStrips857} from '../street-fixtures857.js';
import {siteSizeCandidates856} from '../height-envelope856.js';
import {planInventory853,plotArea854,roadsideLines853,roadsideFrontageValid853,surveyRoadside853 as realSurvey853} from '../roadside-land853.js';
import {developmentStock856} from '../city-life856.js';
import {plotFront830} from '../land-market830.js';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {companyRoles790,newPlaces790,ROAD_PHASE790,roadJobStep790} from '../city-companies.js';
import {findBlock,compileBlock,blockCorridors as legacyBlockCorridors,validateBlock,mergeFrontages,baseRoadExists} from '../block-development.js';
import {collectVoices785} from '../resident-voices.js';
import {createObstacleIndex,CONTRACTOR_RADIUS,findRoadParcel as actualFindRoadParcel} from '../contractor-auto.js';
import {roadKey} from '../road-metre.js';
import {findAlignedBlock as actualFindAlignedBlock,compileAlignedBlock,validateAlignedBlock,closedBlocks,subdivideBlock} from '../land-subdivision810.js';
import {cityDefault850,cityBarrierBoxes850,civicActive850,changeReview850,blockArea850,districtNeeds850} from '../civic-plans850.js';
import {splineEdge830,edgeParts830,edgeLength830,curvePose830} from '../spline-roads.js';
import {findRoadExtension852 as actualFindRoadExtension852,compileExtension852,validateExtension852,withdrawPremature852,extensionArea852} from '../civic-development852.js';
const src=fs.readFileSync('game.js','utf8');
const code=src.slice(src.indexOf('const blockCorridors=j=>'),src.indexOf('function buildingStatus758('));
let clock=100,nextid=10,roads=new Map(),edges=[],B=10000;
const key=roadKey,buildNow758=()=>clock,walkMap759=new Map(),roadComponents=new Map();
for(let x=0;x<=150;x+=10){const r={x,z:0,w:10,d:10,lanes:2,laneW:3,side:2};roads.set(key(x,0),r);roadComponents.set(key(x,0),1);if(x)edges.push([key(x-10,0),key(x,0),0,10]);}
const state={clockRate:1,lots:[],roadJobs790:[],parcels830:[],plannedBlocks830:[],minute:540,money:1000,date:1,city850:cityDefault850(),civicPlans850:[]};
let blockRoadSurvey864=false;const findAlignedBlock=a=>blockRoadSurvey864?null:actualFindAlignedBlock(a),findRoadExtension852=a=>blockRoadSurvey864?null:actualFindRoadExtension852(a);
let allowSurvey854=false;const surveyRoadside853=a=>allowSurvey854?realSurvey853(a):[];
const redrawParcels830=()=>{},quoteLand830=()=>1000;
let matchingHomes=[],allowPublic856=false;const cityLife856=()=>({homes:matchingHomes,schools:{levels:{}}}),findRoadParcel=a=>allowPublic856?actualFindRoadParcel(a):null;
const autoCompany788=o=>o.type==='contractor',cost=()=>500,defaultFloors={park:1},BAY_MAX_WALK=175;
const publicReservation860=(p,except=null)=>publicReserved860(state.civicPlans850,p.id,except);
const contractorDemand788=()=>({housing:15,office:2,retail:4}),choicesFor=()=>[{type:'house'}],defs={house:['戸建て','',1,1,12,16,'home']};
const privateNow830=()=>clock,companyHours830=()=>state.minute>=480&&state.minute<1020,landAvailable830=p=>p.status==='available'||p.status==='sold',plotComponent830=()=>1,highwayObstacleBoxes830=()=>[],localBoxGroup=()=>({});
const selected=null,planner={hidden:true},modal={hidden:true};let inspectedLot=null;const $=()=>({hidden:true}),document={activeElement:null};
const roadConnection=o=>o.connected===false?null:1,closeRoad=o=>roadConnection(o)!==null,walkBounds=v=>v;
const roadFootprints762=r=>[{x:r.x,z:r.z,w:10,d:10}],roadEdges766=()=>edges.map(e=>[roads.get(e[0]),roads.get(e[1]),e[2],e[3]]);
const roadEdges760=()=>edges;
const roadGraph760=()=>edges,streetCurves768=()=>({turns:new Map()}),splineNode830=()=>false,curveArms768=(r,arms)=>arms.map(a=>({...a,x:r.x+(a.axis==='x'?a.sign*2.5:0),z:r.z+(a.axis==='z'?a.sign*2.5:0),len:5,width:10})),metricShoulder783=()=>2,laneWidth=()=>3,laneCount=()=>2,roadWidth=()=>10,edgeDirection781=()=>0,ROAD_SIDE=2,STEP=10;
const roadNeighbours760=r=>edges.filter(e=>e[0]===key(r.x,r.z)||e[1]===key(r.x,r.z)).map(e=>[roads.get(e[0]===key(r.x,r.z)?e[1]:e[0]),e]);
const roadArms760=r=>edges.filter(e=>e[0]===key(r.x,r.z)||e[1]===key(r.x,r.z)).map(e=>{const o=roads.get(e[0]===key(r.x,r.z)?e[1]:e[0]);return {axis:o.x===r.x?'z':'x',sign:Math.sign(o.x-r.x||o.z-r.z)};});
const junctionArms762=a=>a.some(p=>p.axis==='x')&&a.some(p=>p.axis==='z');
const riverBend=z=>500;
const mat=()=>({}),bx=()=>{},batch=()=>{},beam=()=>{},utility=()=>{},siteOrange758={},renderer={shadowMap:{}};
const T={Group:class{position={set(){}};rotation={};add(){}}},siteCrew788=()=>({}),mesh=()=>({rotation:{}}),siteSteel758={},cylGeo={};
const roadWorkGroup790={clear(){},add(){}},electricNetwork790={clear(){}};
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const save=()=>{},toast=()=>{},refreshZones=()=>{},updateUI=()=>{},inspect=()=>{},roadVisual=r=>{};
const lotMeshes=new Map(),forgetLotVisual717=()=>{},free=()=>true;
function connectRoadPlan760(plan){for(const n of plan.nodes){roads.set(key(n.x,n.z),n);roadComponents.set(key(n.x,n.z),1);}edges=plan.edges;}
function create(type,x,z){const c={id:nextid++,type,x,z,w:20,d:20};state.lots.push(c);return c;}
const districtSnapshot850=()=>districtNeeds850({population:100,housingCapacity:101,jobs:40});
const blockCorridors=j=>j?.parcelOnly854?[]:j.aligned810?[...(j.roadParts810||[]),...(j.cornerBoxes810||[])]:legacyBlockCorridors(j);
const plannedParcels850=eval(src.slice(src.indexOf('function plannedParcels850'),src.indexOf('function queueBlockProposal850'))+'\nplannedParcels850');
const syncCivicBadge850=()=>{};
const maybeMergeProposal850=()=>{};
const queueBlockProposal850=eval(src.slice(src.indexOf('function queueBlockProposal850'),src.indexOf('function maybeMergeProposal850'))+'\nqueueBlockProposal850');
const roadBlockObstacles790=()=>({land:state.lots,street:[...roads.values()].flatMap(roadFootprints762)});
const releaseApprovedPlots854=eval(src.slice(src.indexOf('function releaseApprovedPlots854'),src.indexOf('function syncParcels830'))+'\nreleaseApprovedPlots854');
const {updateSpecialCompanies790:update,refreshElectricNetwork790:wire,futureStreetBoxes864}=eval(code+'\n({updateSpecialCompanies790,refreshElectricNetwork790,futureStreetBoxes864})');
const paver=create('paving790',90,-18);update();assert.equal(state.roadJobs790.length,0,'paver cannot create roadbed');
const civil=create('civil790',30,-18);clock+=20;update();
assert.equal(state.roadJobs790.length,0,'civil proposal cannot start without approval');
assert.equal(state.civicPlans850.length,1);assert.equal(state.civicPlans850[0].status,'pending');
const pending=JSON.parse(JSON.stringify(state.civicPlans850));state.civicPlans850=pending;clock+=20;update();assert.equal(state.roadJobs790.length,0,'still waiting after reload');
changeReview850(state.civicPlans850[0],'approved',clock,state.date);
clock+=20;state.minute=22*60;update();assert.equal(state.roadJobs790.length,0,'authorized private road rests at night');
state.minute=540;clock+=20;update();assert.equal(state.roadJobs790.length,1);let job=state.roadJobs790[0];assert.equal(job.phase,'earth');assert.equal(job.aligned810,true);
const baseSize=roads.size;assert.equal(baseSize,16,'not a completed road');
state.lots=state.lots.filter(o=>o!==paver);clock=job.due+20;state.minute=22*60;update();assert.equal(job.phase,'earth','private road construction rests at night');state.minute=540;update();assert.equal(job.phase,'base');assert.equal(roads.size,baseSize);
clock+=60;update();assert.equal(job.phase,'base','wait for paver');
job.pipesDone=false;state.lots.push(paver);create('waterworks790',40,-18);create('sewerworks790',50,-18);create('paint790',60,-18);clock+=20;update();assert.equal(job.phase,'pipes');assert.equal(roads.size,baseSize);
clock=job.due+20;update();assert.equal(job.phase,'base');clock+=20;update();assert.equal(job.phase,'pave');assert.equal(roads.size,baseSize);
const saved=JSON.parse(JSON.stringify(state.roadJobs790));state.roadJobs790=saved;job=state.roadJobs790[0];clock=job.due+20;update();assert.equal(job.phase,'paint');assert.equal(roads.size,baseSize);clock=job.due+20;update();assert.ok(roads.size>baseSize,'only after painting');assert.ok(!state.roadJobs790.some(j=>j.id===job.id));assert.ok([...roads.values()].some(r=>r.waterPipe790&&r.sewerPipe790));
const elec=create('electric790',20,-15);clock+=60;update();assert.ok([...roads.values()].some(r=>r.electric790),'electric network installed on accepted roads');for(let i=0;i<20;i++){clock+=60;update();}assert.ok([...roads.values()].some(r=>r.signal790),'electric company installs real junction signals');
assert.equal(Object.keys(companyRoles790).length,8);assert.equal(Object.keys(newPlaces790).length,8);
console.log('Actual scheduler: paver alone cannot create roads; civil earthwork, wait, paving, mid-job save/reload, and electrical installation passed');
// Short dead-end road: the block planner cannot close a usable 42m frontage,
// so the same real scheduler submits a distinct road extension for approval.
state.lots=[];state.roadJobs790=[];state.parcels830=[];state.civicPlans850=[];
roads.clear();roadComponents.clear();edges=[];
for(let x=0;x<=20;x+=10){const r={x,z:0,w:10,d:10,lanes:2,laneW:3,side:2};roads.set(key(x,0),r);roadComponents.set(key(x,0),1);if(x)edges.push([key(x-10,0),key(x,0),0,10]);}
const shortCivil=create('civil790',10,-25),shortPaver=create('paving790',10,25);
clock+=400;update();assert.equal(state.civicPlans850.length,1);
const extension=state.civicPlans850[0];assert.ok(extension.job.extension852);assert.equal(extension.status,'pending');assert.equal(state.roadJobs790.length,0);assert.equal(roads.size,3);
changeReview850(extension,'approved',clock,state.date);
clock+=20;update();assert.equal(state.roadJobs790[0]?.phase,'earth');assert.ok(state.roadJobs790[0].extension852);
clock=state.roadJobs790[0].due+20;update();assert.equal(state.roadJobs790[0]?.phase,'base');
clock+=60;update();assert.equal(state.roadJobs790[0]?.phase,'pave');
clock=state.roadJobs790[0].due+20;update();assert.equal(extension.completedDay,state.date);assert.ok(roads.size>3,'approved extension enters actual road graph after pavement');
console.log('Short road extension: actual approval, earthwork and paving controller PASS');

// Eight roadside or unusable plot reservations no longer suppress district proposals.
state.roadJobs790=[];state.civicPlans850=[];state.parcels830=Array.from({length:8},(_,i)=>({status:'available',roadside853:true,x:1000+i*25,z:1000,w:20,d:20}));
shortCivil.company790.next=0;clock+=400;update();
assert.ok(state.civicPlans850.some(p=>p.status==='pending'),'roadside stock must not prevent a civil proposal');
console.log('Civil proposal with eight unrelated roadside lots PASS');

// With actual roadside surveying enabled, an existing road produces a parcel
// approval instead of a new road. Sale inventory remains unchanged until approval.
state.civicPlans850=[];state.roadJobs790=[];state.parcels830=[];state.plannedBlocks830=[];shortCivil.company790.next=0;allowSurvey854=true;blockRoadSurvey864=true;
clock+=400;update();const parcelPlan=state.civicPlans850.find(p=>p.status==='pending');
assert.ok(parcelPlan?.job.parcelOnly854);assert.ok(parcelPlan.plots.length);assert.equal(state.parcels830.length,0);
clock+=40;update();assert.equal(state.parcels830.length,0);
changeReview850(parcelPlan,'approved',clock,state.date);clock+=20;update();assert.ok(parcelPlan.prepareDue854);assert.equal(state.parcels830.length,0);
clock=parcelPlan.prepareDue854+20;update();assert.equal(parcelPlan.status,'started');assert.ok(state.parcels830.length>0);assert.equal(state.roadJobs790.length,0,'no fake road construction for an existing frontage');
console.log('Approval controller: existing roadside proposal, pending no sales, authorized preparation, completed approved plots PASS');
blockRoadSurvey864=false;

// A genuine unmet park need receives a specific public project, not a generic
// sale listing. It is impossible to release the lot before mayoral approval.
state.civicPlans850=[];state.roadJobs790=[];state.parcels830=[];state.plannedBlocks830=[];
state.lots=[shortCivil,{id:800,type:'contractor',x:0,z:-45,w:15,d:16}];
state.money=3000;state.level=6;defs.park=['公園','',1,500,24,24,'nature'];
const a=[...roads.values()][0];matchingHomes=[{id:801,x:a.x,z:a.z+30,component:1,residents:40,shops:100,parks:Infinity,health:true,utilities:true,parking:0,missingServices:[]}];
allowPublic856=true;shortCivil.company790.next=0;
clock+=400;update();const publicPlan=state.civicPlans850.find(p=>p.status==='pending');
assert.equal(publicPlan?.job.publicType856,'park');assert.equal(publicPlan.plots[0].publicCost856,500);
assert.equal(state.parcels830.length,0);assert.equal(state.money,3000);
changeReview850(publicPlan,'approved',clock,state.date);clock+=20;update();
clock=publicPlan.prepareDue854+20;update();assert.equal(publicPlan.status,'started');
assert.equal(state.parcels830[0].publicType856,'park');assert.equal(state.parcels830[0].status,'available');
assert.equal(state.money,3000,'no expense until approved public work starts');
console.log('Public project follows real unmet need, preview, approval, preparation and reserved public plot PASS');

// One civil company can hold a normal plan plus several distinct citizen
// requests at once, reusing vacant approved parcels rather than resurveying.
state.roadJobs790=[];state.civicPlans850=[{id:'existing-normal',kind:'block',civilId:shortCivil.id,status:'pending',job:{parcelOnly854:true,plots854:[]},plots:[],area:{x:1000,z:1000,w:20,d:20}}];
state.parcels830=[];state.plannedBlocks830=[];state.lots=[shortCivil]; // proposing does not require a general builder yet
state.money=5000;state.level=6;defs.parkingLot=['駐車場','',1,500,20,18,'parking'];defaultFloors.parkingLot=1;
const parkSite={id:'reuse-park',x:matchingHomes[0].x+10,z:matchingHomes[0].z,w:24,d:24,turn:0,status:'available',approved854:true,listPrice:400};
const parkBay={id:'reuse-parking',x:matchingHomes[0].x+40,z:matchingHomes[0].z,w:20,d:18,turn:0,status:'available',approved854:true,listPrice:300};
state.parcels830=[parkSite,parkBay];matchingHomes[0].parking=8;allowPublic856=false;
shortCivil.company790.next=0;shortCivil.company790.publicScanCursor860=0;clock+=400;update();
const reuse=state.civicPlans850.find(p=>p.job?.reuseParcel860===parkSite.id);
assert.ok(reuse&&reuse.status==='pending','public need proposed using approved empty land while normal proposal pending');
assert.equal(reuse.plots[0].publicCost856,900);assert.equal(parkSite.publicType856,undefined,'no conversion before approval');
assert.ok(publicReservation860(parkSite),'hold for public review');
clock+=50;update();
const parkingRequest=state.civicPlans850.find(p=>p.job?.reuseParcel860===parkBay.id);
assert.ok(parkingRequest&&parkingRequest.status==='pending','same company simultaneously submits different public facility');
assert.equal(state.civicPlans850.filter(p=>p.status==='pending').length,3);
changeReview850(reuse,'approved',clock,state.date);clock+=30;update();
assert.equal(reuse.status,'started');assert.equal(parkSite.publicType856,'park');assert.equal(state.parcels830.length,2,'not duplicated or recreated');
assert.equal(state.money,5000,'public budget waits until actual build starts');
changeReview850(parkingRequest,'rejected',clock,state.date);
assert.equal(publicReservation860(parkBay),false,'rejection releases the private site');
assert.equal(parkBay.status,'available');assert.equal(parkBay.publicType856,undefined);
console.log('Multiple concurrent civic requests, reused approved land, no forced public expense, and rejection rollback PASS');

// Real road+parcel planning wins over a potential road-side lot. Preserve the
// existing endpoint's continuation even if an otherwise usable lot fits there.
state.lots=[];state.civicPlans850=[];state.roadJobs790=[];state.parcels830=[];state.plannedBlocks830=[];matchingHomes=[];
roads.clear();roadComponents.clear();edges=[];
for(let x=0;x<=150;x+=10){const r={x,z:0,w:10,d:10,lanes:2,laneW:3,side:2};roads.set(key(x,0),r);roadComponents.set(key(x,0),1);if(x)edges.push([key(x-10,0),key(x,0),0,10]);}
const newCivil=create('civil790',30,-18);create('paving790',80,-18);const reservations=futureStreetBoxes864(roadEdges766());
assert.ok(reservations.some(q=>q.x>150&&q.w===56), 'east road outlet remains open');
assert.ok(!reservations.some(q=>q.x>5&&q.x<145&&q.d===56),'do not reserve arbitrary intersections along a straight road');
const ix=createObstacleIndex(reservations);assert.ok(ix.blocked({x:165,z:0,w:12,d:16}));assert.ok(!ix.blocked({x:165,z:18,w:12,d:16}));
allowSurvey854=true;allowPublic856=false;blockRoadSurvey864=false;
// A pending ordinary frontage request must not silence a new street block.
state.civicPlans850=[{id:'already-roadside',kind:'block',civilId:newCivil.id,status:'pending',job:{parcelOnly854:true,aligned810:true,plots854:[]},plots:[],area:{x:200,z:100,w:12,d:18}}];
// Enough connected roadside stock to trigger the ordinary stock gate,
// but no closed-block capacity: submit one coherent street plan instead.
state.parcels830=Array.from({length:12},(_,i)=>({id:'old-'+i,x:i*12+6,z:-65,w:12,d:18,roadside853:true,front:'s',status:'sold'}));
clock+=400;update();const streetPlan=state.civicPlans850.find(p=>p.id!=='already-roadside'&&p.status==='pending');
assert.ok(streetPlan&&!streetPlan.job.parcelOnly854&&!streetPlan.job.extension852,'road-enclosed block is preferred even while a frontage request exists');
assert.ok(streetPlan.plots.length>=2,'actual subdivision contains several useful lots');
assert.ok(streetPlan.plots.some(p=>plotFront830(p,'house',defs)!==null));assert.equal(state.roadJobs790.length,0);assert.equal(state.parcels830.length,12);state.parcels830=[];
const preRoads=roads.size;changeReview850(streetPlan,'approved',clock,state.date);clock+=20;update();assert.ok(state.roadJobs790.some(j=>j.civicPlan850===streetPlan.id));assert.equal(roads.size,preRoads);
const construction=state.roadJobs790.find(j=>j.civicPlan850===streetPlan.id);clock=construction.due+20;update();clock+=20;update();clock=construction.due+20;update();assert.ok(roads.size>preRoads,'paved approved street geometry enters real road graph');
releaseApprovedPlots854(streetPlan);assert.ok(state.parcels830.length>0&&state.parcels830.every(p=>p.approved854));
console.log('Actual block planning and subdivision beat roadside; protect existing future street outlet; approval and paving required before usable plots PASS');

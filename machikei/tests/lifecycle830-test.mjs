import {publicReserved860} from '../resident-response860.js';
import {roadsideLines853,roadsideFrontageValid853,surveyRoadside853,crewCapacity854} from '../roadside-land853.js';
import {FOOD856,localFoodPressure856} from '../city-life856.js';
import {growthCap856} from '../site-growth.js';
import {plotFront830} from '../land-market830.js';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {closedBlocks,subdivideBlock} from '../land-subdivision810.js';
import {chooseBuyer830,makePurchasedLayout830,quoteLand830,facingFor830,LAND_BUY_INTERVAL830,nextMoveIn830} from '../land-market830.js';
import {autoDemand,choicesFor,CONTRACTOR_RADIUS,CONTRACTOR_INTERVAL,CONTRACTOR_KINDS,createObstacleIndex} from '../contractor-auto.js';
import {developParcel} from '../parcel-development.js';
import {boundsOf,useCounts} from '../layout.js';
const src=fs.readFileSync('game.js','utf8'),code=src.slice(src.indexOf('const autoCompany788='),src.indexOf('function contractorInspect788('));
const defs={house:['戸建て','',1,1,12,16,'home'],apartment:['アパート','',2,1,24,28,'home'],contractor:['建設会社','',2,3,30,36,'business']};
const cityLife856=()=>({homes:[]});
const newRetail790=new Set(),arcadeType786=()=>false,HOME_FLOORS={house:3,apartment:2},defaultFloors={house:2,apartment:2},canGrow=t=>t==='house'||t==='apartment';
const c={id:1,type:'contractor',x:30,z:-20,w:30,d:30,contractor788:{enabled:false,kind:'housing',next:0}},state={clockRate:1,lots:[c],parcels830:[],plannedBlocks830:[],privateLandSales830:0,civicPlans850:[{id:'approved',kind:'block',status:'started',completedDay:0,preferredGroup:'housing',area:{x:35,z:35,w:70,d:70}}],occupancy:{},level:3,money:999};
let clock=100,minute=540,id=2;
const selected=null,planner={hidden:true},modal={hidden:true},inspectedLot=null,$=()=>({hidden:true});
const companyHours830=()=>minute>=480&&minute<1020,privateNow830=()=>clock;
const roadConnection=()=>1,companyRoles790={},roadEdges766=()=>edges;
function describeLot(o){if(o.type==='contractor')return {residentCapacity:0,jobs:28,visitCapacity:0};return {residentCapacity:6,jobs:0,visitCapacity:0};}
const edges=[];const street=[];const roadComponents=new Map([['0,0',1],['0,70',1],['70,0',1],['70,70',1]]);const key=(x,z)=>x+','+z;
function edge(a,b){edges.push([a,b,0,10]);street.push({x:(a.x+b.x)/2,z:(a.z+b.z)/2,w:Math.abs(a.x-b.x)||10,d:Math.abs(a.z-b.z)||10})}
edge({x:0,z:0},{x:70,z:0});edge({x:70,z:0},{x:70,z:70});edge({x:70,z:70},{x:0,z:70});edge({x:0,z:70},{x:0,z:0});
function roadBlockObstacles790(){return {land:state.lots,street};}
function free(x,z,w,d){return !createObstacleIndex([...state.lots,...street]).blocked({x,z,w,d});}
const landGroup830={clear(){},add(){}},T={MeshBasicMaterial:class{},Mesh:class{position={set(){}};layers={set(){}}},PlaneGeometry:class{}},makeLabel=()=>({}),localBoxGroup=()=>({layers:{set(){}},add(){}}),bx=()=>({layers:{set(){}}}),sitePost={},batch=()=>{},save=()=>{},toast=()=>{},inspect=()=>{},refreshZones=()=>{},updateUI=()=>{};
const addLot=(type,x,z,w,d,_seed,_z,_bw,_bd,floors,layout,_style,_staging,_auto,facing,priv)=>{
 const o={id:id++,type,x,z,w,d,layout,floors,facing769:facing,job758:{private830:priv}};state.lots.push(o);return o;
};
state.civicPlans850[0].plots=subdivideBlock(closedBlocks(edges)[0],[...state.lots,...street]);
const {updateLandMarket830,updateContractors788,syncParcels830}=eval(code+'\n({updateLandMarket830,updateContractors788,syncParcels830})');
updateLandMarket830();assert.ok(state.parcels830.length>=4,'contiguous planned plots');assert.ok(state.parcels830.filter(p=>!p.roadside853).every(p=>p.preferredGroup850==='housing'&&p.civicPlan850==='approved'),'approved neighborhood demand affects the actual surveyed parcels');const sold=state.parcels830.find(p=>p.status==='sold');assert.ok(sold);assert.ok(state.privateLandSales830>0);
assert.equal(sold.readyAt,clock,'purchase immediately ready');
minute=22*60;updateContractors788();assert.equal(state.lots.length,1,'no private works at night');
minute=9*60;updateContractors788();assert.equal(state.lots.length,2);assert.equal(c.contractor788.enabled,undefined);assert.equal(state.lots[1].parcel830,sold.id);assert.equal(state.lots[1].w,sold.w);assert.equal(state.lots[1].d,sold.d);assert.ok(state.lots[1].job758.private830);assert.equal(state.money,999);assert.equal(sold.status,'building');
clock+=1000;updateContractors788();assert.equal(state.lots.length,2,'one active contract');
console.log('end-to-end through actual game controllers: contiguous prior subdivision, purchase, private sale, no night starts, exact plot and orientation, no money debit, one crew with no recorded staff PASS');

// A saved open street may only be surveyed into a proposal.
// Only the approved and completed plan releases sale listings.
state.lots=[c];state.parcels830=[];state.plannedBlocks830=[];state.civicPlans850=[];state.nextSale830=0;c.contractor788.next=0;
edges.length=0;street.length=0;edge({x:0,z:0},{x:70,z:0});
clock+=3000;
const fresh=eval(code+'\n({updateLandMarket830,updateContractors788,syncParcels830,releaseApprovedPlots854})');
fresh.updateLandMarket830();assert.equal(state.parcels830.length,0,'unapproved land must not sell');
const plots=surveyRoadside853({lines:roadsideLines853(edges),company:c,obstacles:[...state.lots,...street],max:4});
assert.ok(plots.length>1);
const proposal={id:'roadside-plan',kind:'block',status:'pending',plots};
state.civicPlans850.push(proposal);fresh.releaseApprovedPlots854(proposal);assert.equal(state.parcels830.length,0,'pending plan cannot release plots');
proposal.status='started';proposal.completedDay=2;fresh.releaseApprovedPlots854(proposal);
assert.ok(state.parcels830.every(p=>p.approved854&&p.roadside853));
state.occupancy[c.id]={workers:24};state.nextSale830=0;
clock+=25;fresh.updateLandMarket830();
const openSale=state.parcels830.find(p=>p.status==='sold');assert.ok(openSale,'approved open street sale');
fresh.updateContractors788();
assert.equal(state.lots.length,2);assert.equal(state.lots[1].parcel830,openSale.id);
clock+=7;fresh.updateLandMarket830();fresh.updateContractors788();assert.equal(state.lots.length,3,'second staffed crew starts immediately after another purchase');
console.log('Open street: unapproved lots not listed, approved lots released, purchase immediately starts work, staffed parallel crews PASS');

// Public construction buys only a specifically approved public site, charges
// the displayed project cost once, and starts through the same contractor.
state.lots=[c];c.contractor788={kind:'general',next:0};state.occupancy[c.id]={workers:12};
state.civicPlans850=[];state.parcels830=[];state.plannedBlocks830=[];state.nextSale830=0;
defs.school=['学校','',1,500,36,32,'service'];defaultFloors.school=2;
const publicPlot={id:'approved-public',x:30,z:30,w:36,d:32,turn:0,frontOptions:['north'],publicType856:'school',publicCost856:500};
const publicPlan={id:'municipal',kind:'block',status:'pending',plots:[publicPlot]};
fresh.releaseApprovedPlots854(publicPlan);assert.equal(state.parcels830.length,0);
publicPlan.status='started';publicPlan.completedDay=1;fresh.releaseApprovedPlots854(publicPlan);
assert.equal(state.parcels830[0].status,'available');
clock+=100;fresh.updateLandMarket830();assert.equal(state.parcels830[0].status,'sold');
assert.equal(state.money,999);fresh.updateContractors788();assert.equal(state.lots[1].type,'school');assert.equal(state.money,499);
clock+=100;fresh.updateContractors788();assert.equal(state.money,499);
console.log('Authorized public facility reservation, construction, one municipal expense PASS');

// Regression: an office's already purchased site must not consume the
// residential company's queue when no office contractor can reach that site.
state.lots=[c];c.contractor788={kind:'housing',next:0};state.occupancy[c.id]={workers:0};
state.civicPlans850=[];state.plannedBlocks830=[];state.nextSale830=0;
const soldOffice={id:'orphan-office',x:95,z:20,w:25,d:30,turn:0,status:'sold',buyerGroup:'office',buildingType:'office',soldAt:clock-100,readyAt:clock-100,approved854:true};
const houseSite={id:'ready-house',x:35,z:16,w:16,d:20,turn:0,status:'available',approved854:true};
state.parcels830=[soldOffice,houseSite];
clock+=100;fresh.updateLandMarket830();
assert.equal(houseSite.status,'sold','other specialty sold site cannot stop local residential purchase');
fresh.updateContractors788();assert.equal(houseSite.status,'building');assert.equal(soldOffice.status,'sold','do not erase earlier purchases');
console.log('Actual market: orphan purchased office cannot block a matching residential crew PASS');

// Regression: even when an office company exists but is fully occupied,
// the housing company must use its independent free crew.
const officeCompany={id:980,type:'contractor',x:95,z:-25,w:20,d:20,contractor788:{kind:'office',next:0}};
const officeWork={id:981,type:'office',x:100,z:-70,w:25,d:30,builtBy788:980,job758:{private830:true}};
state.lots=[c,officeCompany,officeWork];state.occupancy={1:{workers:0},980:{workers:0}};c.contractor788.next=0;
state.nextSale830=0;state.civicPlans850=[];state.plannedBlocks830=[];
const secondHouse={...houseSite,id:'another-residential',status:'available',x:40,z:17};
state.parcels830=[soldOffice,secondHouse];
clock+=100;fresh.updateLandMarket830();assert.equal(secondHouse.status,'sold','busy office crew must not reserve the housing crew');
fresh.updateContractors788();assert.equal(secondHouse.status,'building');assert.equal(soldOffice.status,'sold');
console.log('Separate specialty crews use compatible sites independently PASS');

// The existing approved sale site is held only while the public plan awaits
// review. Private purchases may proceed on other plots, and a rejection
// returns the exact original site to the market.
state.lots=[c];state.occupancy={1:{workers:0}};c.contractor788={kind:'housing',next:0};
state.plannedBlocks830=[];state.nextSale830=0;
const reservedForPark={id:'reserved-for-park',status:'available',x:25,z:15,w:16,d:20,turn:0,approved854:true};
state.parcels830=[reservedForPark];state.civicPlans850=[{id:'pending-public',kind:'block',status:'pending',job:{reuseParcel860:reservedForPark.id},plots:[{...reservedForPark,publicType856:'park'}]}];
clock+=100;fresh.updateLandMarket830();assert.equal(reservedForPark.status,'available');
state.civicPlans850[0].status='rejected';clock+=100;fresh.updateLandMarket830();assert.equal(reservedForPark.status,'sold');
console.log('A public review reserves an unsold site; rejection restores private purchase PASS');

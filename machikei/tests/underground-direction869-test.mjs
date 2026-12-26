import assert from 'node:assert/strict';
import fs from 'node:fs';
import {UNDERGROUND_WIDTH,UNDERGROUND_LENGTH,UNDERGROUND_DIRECTIONS869,undergroundYaw869,undergroundSide869,undergroundGate,undergroundAccess,undergroundSpaces} from '../underground-parking.js';
import {createLayout,paintRect} from '../layout.js';
import {entryProxy,edgeEntrance,setHostEntrance,hostBays} from '../building-basement.js';
const o={id:7,type:'parkingUnderground',x:0,z:0,w:UNDERGROUND_WIDTH,d:UNDERGROUND_LENGTH,layout:{...createLayout(UNDERGROUND_WIDTH,UNDERGROUND_LENGTH,'G'),undergroundDepth760:9.6}};
const rect=(x,z,w,d)=>({x,z,w,d});
const roads=[rect(0,17,40,10),rect(13,0,10,40),rect(0,-17,40,10),rect(-13,0,10,40)];
assert.equal(undergroundAccess(o,undergroundGate(o,[])).bays.length,0);
for(let side=0;side<4;side++){
 const portal={...o,facing769:undergroundYaw869(side)},dock=undergroundGate(portal,roads);
 assert.ok(dock);assert.equal(undergroundSide869(dock.yaw),side);assert.strictEqual(dock.r,roads[side]);assert.equal(undergroundAccess(portal,null).bays.length,0);
 assert.equal(undergroundGate(portal,roads.filter((_,i)=>i!==side)),null,'no other road side substituted');
 assert.equal(undergroundGate(portal,[{...roads[side],walkOnly:true}]),null,'pedestrian-only road is not vehicle access');
 const route=undergroundAccess(portal,dock);assert.equal(route.bays.length,undergroundSpaces(portal));assert.strictEqual(route.bays[0].road,roads[side]);
 for(const b of route.bays){
  assert.ok(Math.abs(b.pos.x)<=o.w/2-1.2&&Math.abs(b.pos.z)<=o.d/2-1.2,'rotated entrance can serve bays entirely within lot');
  for(const p of b.local)assert.ok(Math.abs(p.x)<=o.w/2+.001&&Math.abs(p.z)<=o.d/2+.001,'ramp stays inside parcel');
 }
}
const south={...o,facing769:0};
// A short clear approach may connect a curb but never a driveway blocked by a lot.
assert.equal(undergroundGate(south,[rect(0,18,40,10)],()=>false),null);
// Curved road's broad bounding rectangle is not enough; only real faces count.
const fake={...rect(0,17,40,10),parkingFaces767:[rect(14,17,3,10)]};
assert.equal(undergroundGate(south,[fake]),null);
assert.ok(undergroundGate(south,[fake],()=>true,true),'old auto-facing can be preserved once using original broad geometry');
// The broad extent is closer / wider than real diagonal; candidate should not connect if ray misses the actual face.
const diagonalMiss={...rect(0,17,20,10),parkingFaces767:[{x:4,z:12,w:9,d:9,obb:{heading:Math.PI/4,width:1,span:10}}]};
assert.equal(undergroundGate(south,[diagonalMiss]),null);
// Building-attached entrances can already be placed on unpaved green where
// no external road exists. Their direction is selected by tapping an edge.
let layout=paintRect(createLayout(34,38,'G'),{x:5,z:6},{x:28,z:31},'B'),host={id:8,x:0,z:0};
const q=edgeEntrance(layout,{x:16,z:0});const r=setHostEntrance(layout,q,false);
assert.ok(r.p);assert.equal(r.p.cells[0],'G');const proxy=entryProxy(host,r.p);assert.equal(undergroundSide869(proxy.facing769),2);assert.equal(hostBays(host,r.p,undergroundGate(proxy,[])).length,0);
const real=undergroundGate(proxy,[rect(0,-24,40,10)]);assert.ok(real);assert.ok(hostBays(host,r.p,real).length>0);
// Test actual direction controller and inspector binding, without a WebGL renderer.
const game=fs.readFileSync('game.js','utf8'),html=fs.readFileSync('index.html','utf8');
const events=[],state={lots:[{...o,facing769:0}]},lotMeshes=new Map([[7,{removeFromParent(){events.push('removed')}}]]);
const undergroundRoadFacing760=o=>o.facing769??0,forgetLotVisual717=()=>events.push('forget'),buildLot=()=>events.push('rebuild'),refreshZones=()=>events.push('zones'),updateUI=()=>events.push('ui'),inspect=()=>events.push('inspect'),save=()=>events.push('save'),toast=()=>events.push('toast'),firstFrameReady=true,refreshTripWorld=()=>events.push('routes'),syncResidentParking749=()=>events.push('parking');
const row={},buttons=Array.from({length:4},(_,i)=>({dataset:{entrance869:String(i)},attrs:{},classList:{toggle(){}},setAttribute(k,v){this.attrs[k]=v;}}));
const $=()=>row,$$=()=>buttons;
const {set,bind}=eval(game.slice(game.indexOf('function setUndergroundFacing869('),game.indexOf('function inspect(o){'))+'\n({set:setUndergroundFacing869,bind:bindUndergroundFacing869})');
const lot=state.lots[0];bind(lot);assert.equal(row.hidden,false);assert.equal(buttons[0].attrs['aria-pressed'],'true');
buttons[1].onclick();assert.equal(lot.facing769,Math.PI/2);assert.deepEqual([lot.x,lot.z,lot.w,lot.d],[o.x,o.z,o.w,o.d]);assert.strictEqual(lot.layout,o.layout);
assert.deepEqual(events,['forget','removed','rebuild','zones','routes','parking','ui','inspect','save','toast']);
bind(lot);assert.equal(buttons[1].attrs['aria-pressed'],'true');assert.equal(set(lot,1),false);assert.equal(set(lot,-1),false);
bind({type:'house'});assert.equal(row.hidden,true);
assert.match(html,/id="undergroundFacing869"/);assert.equal([...html.matchAll(/data-entrance869="/g)].length,4);
assert.match(game,/if\(!Number\.isFinite\(o\.facing769\)\)o\.facing769=undergroundRoadFacing760\(o,true\)/);
assert.match(game,/currentAuto758,facing\);state\.money-=c/);
console.log('Underground: free placement, four manually saved orientations, true roadway gate, contained bays, attached unpaved entrance, exact inspector action PASS');

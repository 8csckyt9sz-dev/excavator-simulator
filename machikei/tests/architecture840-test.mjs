import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as T from '../vendor/three.module.js';
import {ARCH_ROLES840,ARCHITECTURE_VERSION,freshArchitecture840,NON_BUILDING840,createArchitecture840,architectureProfile840} from '../architecture840.js';
const render=createArchitecture840(T);
assert.ok(freshArchitecture840({architectureVersion:840}));assert.ok(!freshArchitecture840({id:40}));assert.ok(!freshArchitecture840({architectureVersion:839}));
const allTypes=Object.keys(ARCH_ROLES840),variantSet=new Set();
let cases=0,large=0;
for(const [type,role] of Object.entries(ARCH_ROLES840)){
 for(let id=1;id<10;id++)for(const [w,d,f] of [[2,3,1],[5,5,1],[10,12,2],[25,32,5],[40,45,type==='superMansion'?150:role==='office'?35:6]]){
  const root=new T.Group(),o={id,type,architectureVersion:840},g=render(root,o,w,d,0,0,0,f);
  assert.ok(g.children.length>0);
  const b=new T.Box3().setFromObject(g);
  assert.ok(Number.isFinite(b.min.x+b.min.y+b.min.z+b.max.x+b.max.y+b.max.z),type);
  assert.ok(b.min.x>=-w/2-.001&&b.max.x<=w/2+.001&&b.min.z>=-d/2-.001&&b.max.z<=d/2+.001,'footprint overflow '+type);
  assert.ok(b.max.y>=Math.min(f*2.7, f>=4&&role==='water'?4:3),'height '+type);
  let meshes=0;
  g.traverse(m=>{if(m.isInstancedMesh){meshes++;assert.ok(m.count>0);assert.ok(Number.isFinite(m.boundingSphere.radius));}});
  assert.ok(meshes>0);
  const LOD=g.children.find(x=>x.isLOD);
  if(LOD){
   const pts=[0,0];LOD.levels.forEach(({object},i)=>object.traverse(c=>{if(c.isInstancedMesh)pts[i]+=c.count}));
   if(type==='superMansion'&&f===150){
    assert.ok(pts[1]<pts[0]*.35,'far tower has fewer instanced elements');large++;
   }
  }
  if(type==='house')variantSet.add(architectureProfile840(o).variant);
  cases++;
 }
}
assert.equal(variantSet.size,4);
assert.ok(large>=1);
// Rotation and repeated construction of an identical id must preserve its appearance.
const src=fs.readFileSync(new URL('../game.js',import.meta.url),'utf8');
assert.equal((src.match(/architectureVersion:ARCHITECTURE_VERSION/g)||[]).length,1);
assert.match(src,/if\(freshArchitecture840\(o\)&&!NON_BUILDING840\.has\(o\.type\)\)drawFreshLot840/);
assert.match(src,/else if\(facilityProfiles759\[o.type\]/);
assert.match(src,/if\(freshArchitecture840\(o\)\)garageFresh840\(o,g,p\);else garageVisual\(o,g\)/);
assert.match(src,/state\.lots\.push\(o\);nextid=Math\.max\(nextid,o\.id\+1\);buildLot\(o\)/);
function model(o){const a=new T.Group();return render(a,o,10,12,15,22,Math.PI/2,2);}
const o={id:43,type:'house',architectureVersion:840};const a=model(o),b=model(JSON.parse(JSON.stringify(o)));
assert.deepEqual(new T.Box3().setFromObject(a).min.toArray(),new T.Box3().setFromObject(b).min.toArray());
assert.deepEqual(new T.Box3().setFromObject(a).max.toArray(),new T.Box3().setFromObject(b).max.toArray());
const garage=new T.Group();render.garage(garage,{id:1,type:'parkingGarage',architectureVersion:840},{w:26,d:30,turn:1,floors:5,deckWidth:22.94,rampWidth:3.02,landing:4,step:3.2,marks:[{x:3,z:5,w:3,d:5,angle:0}]});
const gb=new T.Box3().setFromObject(garage);assert.ok(gb.max.y>13&&gb.max.y<15);assert.ok(gb.max.x<15.1&&gb.max.z<13.1);
console.log('New model checks:',allTypes.length,'building types;',cases,'geometry configurations; all bounds, stable restoration, tower LOD, garage deck and legacy routing passed');

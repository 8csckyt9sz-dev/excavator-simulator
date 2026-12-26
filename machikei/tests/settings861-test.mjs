import assert from 'node:assert/strict';import fs from 'node:fs';
const game=fs.readFileSync('game.js','utf8'),html=fs.readFileSync('index.html','utf8'),css=fs.readFileSync('style.css','utf8');
const state={shadows861:true},renderer={shadowMap:{enabled:true,needsUpdate:true}},shadowDecal={},groundOcclusion={},floorContact736={},foliageContact708={},trafficShade={count:5},trafficCast693={count:3};let shadowDirty=true;
const m={},scene={traverse:fn=>fn({isMesh:true,receiveShadow:true,material:m})},shadowsButton861={classList:{toggle(){}},setAttribute(){},textContent:'影'};
const apply=eval(game.slice(game.indexOf('function applyShadows861('),game.indexOf('shadowsButton861.onclick='))+'\napplyShadows861');
state.shadows861=false;apply(true);assert.equal(renderer.shadowMap.enabled,false);assert.equal(renderer.shadowMap.needsUpdate,false);assert.equal(shadowDirty,false);assert.equal(trafficShade.count,0);assert.equal(trafficCast693.count,0);assert.equal(shadowDecal.visible,false);assert.equal(groundOcclusion.visible,false);assert.equal(floorContact736.visible,false);assert.equal(foliageContact708.visible,false);assert.equal(m.needsUpdate,true);assert.equal(shadowsButton861.textContent,'影なし');
state.shadows861=true;apply(true);assert.equal(renderer.shadowMap.enabled,true);assert.equal(shadowDirty,true);assert.equal(groundOcclusion.visible,true);assert.equal(shadowsButton861.textContent,'影');
assert.match(game,/shadowsButton861.onclick=\(\)=>\{state.shadows861=!state.shadows861;applyShadows861\(true\);save\(\);\}/);
assert.match(game,/p.gather.uniforms.shadowEnabled861.value=state.shadows861\?1:0/);
assert.match(game,/if\(!state.shadows861\)\{trafficShade.count=0;trafficCast693.count=0;return;\}/);
const panel=html.slice(html.indexOf('id="settingsPanel861"'),html.indexOf('</section>',html.indexOf('id="settingsPanel861"')));
for(const id of ['orbit','street','pan','home','plus','minus','rain'])assert.ok(panel.includes('id="'+id+'"'));
assert.match(game,/settingsGrid861'\)\.append\(qualityButton\)/);assert.match(game,/settingsGrid861'\)\.append\(shadowsButton861\)/);
assert.ok(!panel.includes('id="sun"'));assert.match(html,/<div class="clockday868"[^>]*><button id="clock"[^>]*>[^<]+<\/button><button id="sun"/);
const sun={},buttonRain={},timeState={night:false,minute:500};let clocks=0,saves=0;
const hook=game.match(/\$\('#sun'\)\.onclick=\(\)=>\{[^}]+\};/)[0];
new Function('$','state','refreshClock751','save',hook)(()=>sun,timeState,()=>clocks++,()=>saves++);
sun.onclick();assert.equal(timeState.minute,1200);timeState.night=true;sun.onclick();assert.equal(timeState.minute,480);assert.equal(clocks,2);assert.equal(saves,2);
assert.ok(game.includes("$('#sun').textContent=night?'☾ 夜':'☀ 昼'"));
assert.match(html,/aria-controls="settingsPanel861"/);assert.match(css,/#settingsGrid861\{display:grid/);
assert.ok(!game.slice(game.indexOf('settingsToggle861.onclick'),game.indexOf('let pendingResize')).includes('modal.'));
console.log('Settings panel preserves controls, independent persistent shadow disable for standard/premium and decals PASS');

// Actual menu/controller functions, no WebGL required. Verify direct navigation,
 // shared header flyout state, preservation of active construction and pending first.
const nodes=new Map();
const node=id=>{if(!nodes.has(id))nodes.set(id,{id,hidden:true,textContent:'',attrs:{},classes:new Set(),classList:{toggle(k,v){if(v)nodes.get(id).classes.add(k);else nodes.get(id).classes.delete(k)}},setAttribute(k,v){this.attrs[k]=v},contains(t){return t===this},focus(){this.focused=true}});return nodes.get(id);};
const $=q=>node(q.slice(1)),listeners={},document={addEventListener(k,fn){listeners[k]=fn}},planner={hidden:true};
const actions=[];let selected=null,relocatingLot752=null,legacyPreview773=null;const showCatalog=()=>actions.push('catalog'),toast=m=>actions.push(m),closeCivicPreview850=()=>{},renderResidents747=()=>actions.push('residents'),renderFinance=()=>actions.push('finance'),renderCivicPlans850=()=>actions.push('plans'),renderBuildingDirectory865=()=>actions.push('buildings');
eval(game.slice(game.indexOf('let constructionOpen868=false;'),game.indexOf('function showCatalog(){'))+game.slice(game.indexOf('const settingsToggle861='),game.indexOf('let pendingResize')));
assert.ok(!html.includes('id="civicToggle868"'));
assert.match(css,/#cityHud\{padding-top:calc\(3px \+ var\(--safe-t\) \+ var\(--hud-clearance870\)\);background:#172b32;backdrop-filter:none/);
assert.ok(html.indexOf('id="constructionToggle868"')<html.indexOf('</header>'));
assert.ok(html.indexOf('id="settingsToggle861"')<html.indexOf('</header>'));
assert.match(html,/<footer id="constructionFooter868" hidden>/);
assert.match(html,/<div id="headerStrip869"/);
assert.match(html,/<section id="civicPanel868" aria-label="市政メニュー">/);
assert.match(css,/#headerStrip869 #civicGrid868,#headerStrip869 #settingsGrid861\{display:flex/);
node('civicResidents868').onclick();assert.equal(actions.at(-1),'residents');assert.equal(node('civicPanel868').hidden,false);assert.equal(node('settingsPanel861').hidden,true);
node('settingsToggle861').onclick();assert.equal(node('settingsPanel861').hidden,false);assert.equal(node('civicPanel868').hidden,false);
listeners.keydown({key:'Escape'});assert.equal(node('settingsPanel861').hidden,true);
for(const [id,expected] of [['civicResidents868','residents'],['civicFinance868','finance'],['civicPlans868','plans'],['civicBuildings868','buildings']]){
 node(id).onclick();assert.equal(actions.at(-1),expected);assert.equal(node('civicPanel868').hidden,false);
}
node('constructionToggle868').onclick();assert.equal(node('constructionFooter868').hidden,false);
selected='road';node('constructionToggle868').onclick();assert.equal(node('constructionFooter868').hidden,false);assert.match(actions.at(-1),/操作中/);
selected=null;node('constructionToggle868').onclick();assert.equal(node('constructionFooter868').hidden,true);
const civicActive850=p=>p.status==='pending'||p.status==='approved';
const order=eval(game.slice(game.indexOf('function orderedReviews868'),game.indexOf('function renderCivicPlans850'))+'\norderedReviews868');
assert.deepEqual(order([{id:1,status:'approved'},{id:2,status:'pending'},{id:3,status:'merged'},{id:4,status:'pending'},{id:5,status:'approved'}]).map(p=>p.id),[2,4,1,5]);
console.log('Header menu/clock layout IDs, menu selection, construction folding guard and stable unapproved-first ordering PASS');

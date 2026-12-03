import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = fileURLToPath(new URL('../', import.meta.url));
const source = await fs.readFile(path.join(root, 'world.js'), 'utf8');
// Read actual rendered geometry / fractional ledgers from the developer-only
// inspection API, without adding test instrumentation to the published game.
const world = source.replace('function inspect(s){', `function inspect(s){
 if (verify && fillSpec) {
  const frame = carried.geometry.attributes.position;
  let peak = -Infinity,crestOut=-Infinity,crestAlong=0,crestAcross=0;
  const [rearZ,rearY]=fillSpec.rim[0],dy=fillSpec.lip[1]-rearY,dz=fillSpec.lip[0]-rearZ,span2=dy*dy+dz*dz;
  if (carried.visible && frame) for(let i=0;i<frame.count;i++){
   const x=frame.getX(i),y=frame.getY(i),z=frame.getZ(i);
   peak = Math.max(peak, tool.localToWorld(v(x,y,z)).y);
   const out=(y-rearY)*fillSpec.normalY+(z-rearZ)*fillSpec.normalZ;
   if(out>crestOut){crestOut=out;crestAlong=((y-rearY)*dy+(z-rearZ)*dz)/span2;crestAcross=x/fillSpec.W;}

  }
  const rim = Math.max(...fillSpec.rim.map(([z,y])=>toolPoint(s,0,y,z).y));
  window.payloadVerification = {soil, crestOut, crestAlong, crestAcross, crestAboveRim: peak-rim, airborne: drops.length, loaded:course?.loadedKg, spill:course?.spillKg};
 }
`);
assert.notEqual(world,source,'payload diagnostics could not attach');
const server=http.createServer(async(req,res)=>{
 try {
  const u = new URL(req.url,'http://localhost');
  const file = path.resolve(root,'.'+(u.pathname==='/'?'/index.html':u.pathname));
  if(!file.startsWith(root))throw Error('invalid path');
  res.setHeader('Content-Type', file.endsWith('.html')?'text/html; charset=utf-8':'application/javascript');
  res.end(file===path.join(root,'world.js')?world:await fs.readFile(file));
 }catch{res.writeHead(404).end()}
});
let browser;
try {
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,
  args:['--no-sandbox','--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:844,height:390}});
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.route('**/three@0.160.1/build/three.min.js',r=>r.fulfill({path:path.join(root,'node_modules/three/build/three.min.js'),contentType:'application/javascript'}));
 await page.goto('http://127.0.0.1:'+server.address().port+'/?verify=1');
 await page.waitForFunction(()=>window.earthVerify?.ready);
 const check=await page.evaluate(()=>{
  const pose={machine:5,attachment:0,groundType:1,cab:true,b:.64,a:-1.83,k:-1.79};
  const show=options=>{earthVerify.show({...pose,...options});return payloadVerification};
  const step=(velocity,time)=>{earthVerify.step(velocity,time);return payloadVerification};
  const nominal=show({fill:1}),heap=show({fill:1.28}),parked=step({},100);
  const swing=step({swing:.85},22),stopped=step({},22);
  show({fill:1.28});const tilted=step({k:1.7},85);
  const offTruckStart=show({fill:1.28,b:1.15,a:-.65,k:-1.79,swing:0});
  earthVerify.course(6);step({k:1.7},110);const offTruck=step({},210);
  const onTruckStart=show({fill:1.28,b:1.05,a:-1.25,k:-.70,swing:1.02});
  earthVerify.course(6);const onTruck=step({},320);
  const rimFixtures=[0,1,2,5].flatMap(attachment=>[-1.79,-1.4,-1.0].map(k=>({attachment,k,...show({attachment,k,fill:1.28})})));
  return {nominal,heap,parked,swing,stopped,tilted,offTruckStart,offTruck,onTruckStart,onTruck,rimFixtures};
 });
 const {nominal,heap,parked,swing,stopped,tilted,offTruckStart,offTruck,onTruckStart,onTruck}=check;
 for(const c of check.rimFixtures){
  const state=JSON.stringify(c);
  assert.ok(c.crestOut>.04&&c.crestAlong>.30&&c.crestAlong<.70&&Math.abs(c.crestAcross)<.15,state);
 }
 assert.equal(nominal.soil,.80);
 assert.ok(Math.abs(heap.soil-1.024)<1e-8);
 assert.ok(heap.crestAboveRim>.02&&nominal.crestAboveRim<heap.crestAboveRim);
 assert.ok(parked.crestAboveRim>.02&&Math.abs(parked.soil-heap.soil)<1e-8);
 assert.ok(swing.airborne>0&&stopped.soil<parked.soil&&stopped.soil>=nominal.soil);
 assert.ok(tilted.soil<nominal.soil);
 assert.equal(offTruck.loaded,0);
 assert.ok(offTruck.spill>0&&offTruck.airborne===0);
 assert.ok(onTruck.loaded>100&&onTruck.spill===0&&onTruck.airborne===0);
 const kg = (before,after)=>(before.soil-after.soil)*18/9.81*1000;
 assert.ok(Math.abs(kg(offTruckStart,offTruck)-offTruck.spill)<1e-6);
 assert.ok(Math.abs(kg(onTruckStart,onTruck)-onTruck.loaded)<1e-6);
 assert.deepEqual(errors,[]);
 console.log(JSON.stringify({heapM3:heap.soil,crestM:heap.crestAboveRim,afterSwingM3:stopped.soil,afterTiltM3:tilted.soil,loadedKg:onTruck.loaded,missedKg:offTruck.spill}));
} finally {
 await browser?.close();server.close();
}

import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
const root=fileURLToPath(new URL('../',import.meta.url));
const source=await fs.readFile(path.join(root,'world.js'),'utf8');
const world=source.replace('function inspect(s){',`function inspect(s){
 if(verify&&window.requestLinkAudit){
  if(!window.linkAuditGrid){
   window.linkAuditGrid=MACHINE_PROFILES.map(p=>{
    const profile={att:0,capacity:p.nominal,scale:p.bucket/.77,b:.5,a:-1.2};
    let first=0,last=Infinity,minBack=Infinity,closureError=0,monotone=true,valid=true;
    for(let i=0;i<=980;i++){
     const ram=ramEnds(profile,.5,-1.2,-1.8+.0025*i),{P,C,Q,L1,L2}=ram.link;
     const stroke=Math.hypot(ram.bucketB[1]-ram.bucketA[1],ram.bucketB[2]-ram.bucketA[2])*profile.scale;
     if(!i)first=stroke;
     monotone&&=stroke<=last+1e-8;last=stroke;valid&&=ram.link.valid;
     minBack=Math.min(minBack,C.y*profile.scale);
     closureError=Math.max(closureError,Math.abs(L1-Math.hypot(C.y-P.y,C.z-P.z)),Math.abs(L2-Math.hypot(C.y-Q.y,C.z-Q.z)));
    }
    return {id:p.id,travel:first-last,minBack,closureError,monotone,valid};
   });
  }
  const d=(a,b)=>a.distanceTo(b)*s.scale;
  const e=ramEnds(s), joint=linkPins[1].getWorldPosition(v(0,0,0)), secondary=linkPins[2].getWorldPosition(v(0,0,0)), main=linkPins[0].getWorldPosition(v(0,0,0)), mount=toolMount(s);
  const get=(obj,p)=>obj.localToWorld(v(...p));
  const ends=[
   d(bucketCylinder.baseEye.getWorldPosition(v(0,0,0)),get(arm,e.bucketA)),
   d(bucketCylinder.rodEye.getWorldPosition(v(0,0,0)),joint),
   d(stickCylinder.baseEye.getWorldPosition(v(0,0,0)),get(boom,e.stickA)),
   d(stickCylinder.rodEye.getWorldPosition(v(0,0,0)),get(boom,e.stickB)),
   d(lift.baseEye.getWorldPosition(v(0,0,0)),get(upper,e.liftA.map((x,i)=>i===0&&s.capacity>=.45?x-.30*rig(s).p.width/2.8/s.scale:x))),
   d(lift.rodEye.getWorldPosition(v(0,0,0)),get(upper,e.liftB.map((x,i)=>i===0&&s.capacity>=.45?x-.24*rig(s).p.width/2.8/s.scale:x))),
   d(rockerGroup.getWorldPosition(v(0,0,0)),main),
   d(get(rockerGroup,[0,0,e.link.L1]),joint),
   d(dogGroup.getWorldPosition(v(0,0,0)),joint),
   d(get(dogGroup,[0,0,e.link.L2]),secondary),
   d(get(tool,[0,mount.y,mount.z]),secondary)
  ];
  let cadPin=0;
  if(s.att===0||s.att===2){
    const g=tools[s.att],bb=new T.Box3().setFromBufferAttribute(g.children[2].geometry.attributes.position),mid=bb.getCenter(v(0,0,0));
    cadPin=d(get(g,mid.toArray()),secondary);
  }
  window.linkAudit={ends,cadPin,armBack:e.link.C.y*s.scale,stroke:Math.hypot(e.bucketA[1]-e.bucketB[1],e.bucketA[2]-e.bucketB[2])*s.scale};
  if(window.requestLinkCloseup){
   const focus=tool.localToWorld(v(0,0,-.45/s.scale)); camera.position.copy(arm.localToWorld(v(4/s.scale,1.8/s.scale,rig(s).A+1.1/s.scale)));
   camera.lookAt(focus);renderer.render(scene,camera);
  }
 }
 `);
assert.notEqual(world,source);
const server=http.createServer(async(req,res)=>{try{
 const u=new URL(req.url,'http://localhost'); let f=path.resolve(root,'.'+(u.pathname==='/'?'/index.html':u.pathname));
 if(!f.startsWith(root))throw Error('path');
 res.setHeader('Content-Type',f.endsWith('.html')?'text/html; charset=utf-8':'application/javascript');
 res.end(u.pathname==='/world.js'?world:await fs.readFile(f));
}catch(e){res.writeHead(404).end()}});
let browser;
try{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH || undefined,args:['--no-sandbox','--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:900,height:500}});
 const errors=[];
 page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
 await page.route('**/three@0.160.1/build/three.min.js',route=>route.fulfill({path:path.join(root,'node_modules/three/build/three.min.js'),contentType:'application/javascript'}));
 await page.goto('http://127.0.0.1:'+server.address().port+'/?verify=1',{waitUntil:'domcontentloaded',timeout:90000});
 await page.waitForFunction(()=>window.earthVerify?.ready);
 await page.evaluate(()=>{window.requestLinkAudit=true});
 const verifyPose=async(machine,attachment,k)=>{
  const data=await page.evaluate(({machine,attachment,k})=>{
   const out=earthVerify.show({machine,attachment,b:1.18,a:-.6,k});
   return {...linkAudit,closed:out.linkValid,errors:out.webglErrors};
  },{machine,attachment,k});
  assert.equal(data.closed,true);
  assert.deepEqual(data.errors,[]);
  assert.ok(Math.max(...data.ends)<.00001,JSON.stringify({machine,attachment,k,data}));
  assert.ok(data.cadPin<.002,JSON.stringify({machine,attachment,k,data}));
  assert.ok(data.armBack>.04,JSON.stringify({machine,attachment,k,data}));
 };
 for(let m=0;m<7;m++)for(let a=0;a<8;a++)await verifyPose(m,a,-.5);
 for(const machine of [3,5])for(const k of [-1.8,.65])for(const attachment of [0,2,3])await verifyPose(machine,attachment,k);
 const grid=await page.evaluate(()=>window.linkAuditGrid);
 for(const data of grid){
  assert.ok(data.monotone&&data.valid&&data.minBack>.04&&data.closureError<1e-8,JSON.stringify(data));
 }
 // SK75SR-7/SK85CS-7 brochure quotes 0.762 m; not all models publish stroke.
 assert.ok(Math.abs(grid[3].travel-.762)<.004);
 const screenshots=process.env.LINKAGE_SCREENSHOTS_DIR;
 if(screenshots){
  await fs.mkdir(screenshots,{recursive:true});
  for(const machine of [3,5])for(const k of [-1.79,-.55,.64]){
   const png=await page.evaluate(({machine,k})=>{window.requestLinkCloseup=true;earthVerify.show({machine,attachment:0,b:1.03,a:-1.55,k});return earthVerify.screenshot()}, {machine,k});
   await fs.writeFile(path.join(screenshots,'linkage-'+machine+'-'+k+'.png'),Buffer.from(png.split(',')[1],'base64'));
  }
 }
 assert.deepEqual(errors,[]);
 console.log('68 rendered poses and seven 981-sample ram travel curves checked');
}finally{await browser?.close();server.close()}

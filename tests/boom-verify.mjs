import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    const file = path.resolve(root, '.' + (url.pathname === '/' ? '/index.html' : url.pathname));
    if (!file.startsWith(root)) throw Error('invalid path');
    res.setHeader('Content-Type', file.endsWith('.html') ? 'text/html; charset=utf-8' : 'application/javascript');
    res.end(await fs.readFile(file));
  } catch {
    res.writeHead(404).end();
  }
});
let browser;
try {
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  browser = await chromium.launch({
    headless: true,
    executablePath: process.env.CHROMIUM_PATH || undefined,
    args: ['--no-sandbox','--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'],
  });
  const page = await browser.newPage({ viewport: {width: 844, height: 390}, isMobile: true, hasTouch: true });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.route('**/three@0.160.1/build/three.min.js', route => route.fulfill({
    path: path.join(root, 'node_modules/three/build/three.min.js'), contentType: 'application/javascript',
  }));
  const base = 'http://127.0.0.1:' + server.address().port + '/';
  await page.goto(base + '?verify=1');
  await page.waitForFunction(() => window.earthVerify?.ready);
  const behavior = await page.evaluate(() => {
    const sim=earthVerify;
    const initial={machine:5,attachment:0,b:.75,a:-1.35,k:-.45,cab:true};
    const dump=(d)=>({depth:-d.contact.edgeGap,backDepth:-d.contact.backGap,terrain:d.terrainMin,soil:d.soil,boom:d.angles[0],steel:d.steelDepth});
    const press=(groundType)=>{
      const start=sim.show({...initial,groundType});sim.throttle(50);sim.leverAngles(0,0);
      const first=sim.lever([0,0],[0,-1],200);
      const long=sim.lever([0,0],[0,-1],145);
      const released=sim.lever([0,0],[0,0],35);
      return {start:dump(start),first:dump(first),long:dump(long),released:dump(released)};
    };
    const soft=press(0),normal=press(1),rock=press(4);
    const lift=sim.lever([0,0],[0,1],60);
    sim.show({machine:3,attachment:0,b:.75,a:-1.35,k:-.45,groundType:1,cab:true});
    const contact=sim.step({b:-.375},150);
    const dig=sim.step({a:-.44,k:-.75,b:-.094},110);
    const offAxis=[];
    for(const [machine,attachment] of [[3,0],[3,1],[3,2],[5,0]]){
      const a=machine===3?-1.5:-1.35,k=machine===3?.10:-.45;
      for(const angle of (attachment===0?[12,22,28]:[22])){
       const start=sim.show({machine,attachment,b:.51,a,k,groundType:0,cab:true});sim.throttle(60);sim.leverAngles(0,angle);
       const end=sim.lever([0,0],[0,-1],175);
       offAxis.push({machine,attachment,angle,terrainChange:end.terrainMin-start.terrainMin,...dump(end)});
      }
    }
    return {soft,normal,rock,lift:dump(lift),combination:{contact:dump(contact),dig:dump(dig)},offAxis};
  });
  console.log(JSON.stringify(behavior));
  for (const p of [behavior.soft,behavior.normal,behavior.rock]) {
    assert.equal(p.long.soil,0,'lowering alone must not load soil');
    assert.equal(p.long.terrain,p.start.terrain,'lowering alone must not remove terrain');
    assert.ok(p.long.steel<=.013,'steel must stay above ground');
    assert.ok(p.start.boom-p.first.boom>.08,'boom approaches ground normally');
    assert.ok(Math.abs(p.long.depth-p.first.depth)<.008,'no continued sinking or ratcheting under held input');
  }
  assert.ok(behavior.soft.long.depth<=.061 && behavior.normal.long.depth<=.05);
  assert.ok(behavior.rock.long.depth<=.006);
  assert.ok(behavior.rock.long.backDepth<=.006);
  assert.ok(behavior.lift.boom>behavior.rock.released.boom+.07,'boom can lift away');
  assert.ok(behavior.combination.dig.soil>.025,'arm pull/curl still loads soil');
  for(const x of behavior.offAxis){
    assert.equal(x.terrainChange,0,'small diagonal must not cut the ground '+JSON.stringify(x));
    assert.equal(x.soil,0,'small diagonal must not load soil '+JSON.stringify(x));
    assert.ok(x.depth<=.046&&x.backDepth<=.007,'only the teeth may enter slightly '+JSON.stringify(x));
    assert.ok(x.boom<.50,'small diagonal still lowers the boom');
  }
  assert.deepEqual(errors, []);
  console.log('Straight and diagonal boom contact and combined digging passed');
} finally {
  await browser?.close();
  server.close();
}

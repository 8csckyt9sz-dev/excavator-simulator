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
  const compare = await page.evaluate(() => {
    const verify = earthVerify;
    const curve = (fill, extended) => {
      const b = extended ? .64 : 1.10;
      const a = extended ? -1.83 : -2.29;
      const k = -2.98-b-a; // keep the same bucket orientation
      let initial = verify.show({machine:5, attachment:0, groundType:1, cab:true, b, a, k, fill});
      verify.throttle(50);
      verify.leverAngles(0, 0);
      let first = verify.lever([0,-1], [0,0], 12);
      let steady = verify.lever([0,-1], [0,0], 100);
      let last = verify.lever([0,0], [0,0], 75);
      return {
        startup: first.angles[3] - initial.angles[3],
        coast: last.angles[3] - steady.angles[3],
        massRetained: last.soil,
        angles: last.angles.slice(0,3),
        relief: last.hydraulicRelief,
        errors: last.webglErrors,
      };
    };
    return {
      empty: curve(0, true),
      half: curve(.5, true),
      full: curve(1, true),
      tucked: curve(1, false),
    };
  });
  console.log(JSON.stringify(compare));
  assert.ok(compare.empty.startup > compare.half.startup && compare.half.startup > compare.full.startup);
  assert.ok(compare.empty.coast < compare.half.coast && compare.half.coast < compare.full.coast);
  assert.ok(compare.tucked.startup > compare.full.startup);
  assert.ok(compare.tucked.coast < compare.full.coast);
  assert.equal(compare.full.massRetained, .80);
  assert.equal(compare.tucked.massRetained, .80);
  assert.deepEqual(compare.empty.angles, compare.full.angles);
  for (const run of Object.values(compare)) {
    assert.ok(!run.relief);
    assert.deepEqual(run.errors, []);
  }
  assert.deepEqual(errors, []);
  const ground = await page.evaluate(() => {
    const verify = earthVerify;
    verify.show({machine:3, attachment:0, groundType:4, b:.62, a:-1.45, k:.1, cab:true});
    const pressed = verify.step({b:-.32,a:-.16},155);
    const turned = verify.step({b:-.16,a:-.14,swing:.42},100);
    const freed = verify.step({b:.42,swing:.22},100);
    const forced = verify.show({machine:3, attachment:0, groundType:4, b:-.05,a:-1.50,k:.40, cab:true});
    const blocked = verify.step({swing:.42},55);
    const released = verify.step({b:.42,swing:.22},135);
    return {
      pressed:pressed.steelDepth,turned:turned.steelDepth,freed:freed.angles[3]-turned.angles[3],
      terrain:turned.terrainMin-pressed.terrainMin,forced:forced.steelDepth,blockedDepth:blocked.steelDepth,
      blockedSwing:blocked.angles[3]-forced.angles[3],releasedDepth:released.steelDepth,releasedSwing:released.angles[3]-blocked.angles[3]
    };
  });
  console.log(JSON.stringify(ground));
  assert.ok(ground.pressed <= .013 && ground.turned <= .013);
  assert.ok(ground.freed > .12);
  assert.ok(ground.terrain >= -.001);
  assert.ok(ground.forced > .1 && ground.blockedDepth <= ground.forced+.001);
  assert.ok(Math.abs(ground.blockedSwing) < .002);
  assert.ok(ground.releasedDepth <= .013 && ground.releasedSwing > .12);
  await page.goto(base,{waitUntil:'domcontentloaded',timeout:90000});
  await page.locator('#machine').selectOption('0.7');
  await page.locator('#start').tap();
  await page.locator('#engine').tap();
  await page.locator('#lock').tap();
  const cdp = await page.context().newCDPSession(page);
  const box = await page.locator('#left').boundingBox();
  const right = await page.locator('#right').boundingBox();
  const leftTouch = {x:box.x+box.width/2,y:box.y+box.height/2,id:1};
  const rightTouch = {x:right.x+right.width/2,y:right.y+right.height/2,id:2};
  const touch = (type,touchPoints) => cdp.send('Input.dispatchTouchEvent',{type,touchPoints});
  const moved = side => page.locator('#'+side+' .knob').evaluate(el => getComputedStyle(el).transform !== 'none');
  await touch('touchStart',[leftTouch,rightTouch]);
  await touch('touchMove',[{...leftTouch,x:leftTouch.x+38},{...rightTouch,y:rightTouch.y-38}]);
  assert.ok(await moved('left') && await moved('right'));
  await touch('touchCancel',[]);
  assert.ok(!await moved('left') && !await moved('right'));
  await touch('touchStart',[leftTouch]);
  await touch('touchMove',[{...leftTouch,y:leftTouch.y-38}]);
  assert.ok(await moved('left'));
  await page.evaluate(() => window.dispatchEvent(new Event('blur')));
  assert.ok(!await moved('left'));
  await touch('touchEnd',[]);
  await touch('touchStart',[leftTouch]);
  await touch('touchMove',[{...leftTouch,y:leftTouch.y-34}]);
  assert.ok(await moved('left'));
  await touch('touchEnd',[]);
  assert.ok(!await moved('left'));
  await page.locator('#lock').tap();
  await page.locator('#leverAngle').tap();
  assert.ok(await page.locator('#leverSettings').isVisible());
  await page.locator('#leverLeftRange').evaluate(el => {el.value='25';el.dispatchEvent(new Event('input',{bubbles:true}));});
  await page.locator('#leverDone').tap();
  await page.reload({waitUntil:'domcontentloaded',timeout:90000});
  await page.locator('#start').tap();
  await page.locator('#leverAngle').tap();
  assert.equal(await page.locator('#leverLeftRange').inputValue(),'25');
  assert.equal(await page.locator('#leverRightRange').inputValue(),'0');
  assert.deepEqual(errors, []);
  console.log('Slew checks and mobile-menu smoke test passed');
} finally {
  await browser?.close();
  server.close();
}

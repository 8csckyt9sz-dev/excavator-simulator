import assert from 'node:assert/strict';
import fs from 'node:fs';
import {frameRate871,pixelRatio871,framePacer871,simulationSteps871} from '../power871.js';
for(const hz of [60,120])for(const fps of [12,20,30,60]){
 const pacer=framePacer871();let count=0,time=0;
 for(let i=0;i<=hz*10;i++){const dt=pacer.take(i*1000/hz,fps);if(dt!==null){count++;time+=dt;assert.ok(simulationSteps871(dt).every(n=>n<=.050001));}}
 assert.ok(Math.abs(count-(10*fps+1))<=1,[hz,fps,count]);assert.ok(Math.abs(time-10)<.1,[hz,fps,time]);
 pacer.reset();assert.equal(pacer.take(3600000,fps),0,'resume does not catch up background time');
}
assert.equal(frameRate871({mobile:true,economy:true}),20);
assert.equal(frameRate871({mobile:true,economy:true,moving:true}),30);
assert.equal(frameRate871({mobile:true,economy:false}),30);
assert.equal(pixelRatio871(3,true,true),1);
const source=fs.readFileSync('game.js','utf8');
assert.match(source,/if\(!animation871&&!document.hidden\)/);
assert.match(source,/cancelAnimationFrame\(animation871\)/);
assert.match(source,/advanceClock\(state.minute,dt,state.clockRate\)/);
assert.match(source,/for\(const step of simulationSteps871\(dt\)\)/);
console.log('Power: 60/120 Hz caps, same clock time, no hidden catch-up, bounded simulation steps PASS');

import assert from 'node:assert/strict';
import {daylightProfile861 as p,atNight} from '../city-time.js';
const s=t=>p(t);
const near=(a,b,e=0.005)=>assert.ok(Math.abs(a-b)<e,`${a} != ${b}`);
for(let minute=0;minute<1440;minute++){
 let a=p(minute),b=p(minute,true);assert.ok(a.daylight>=0&&a.daylight<=1);
 assert.ok(a.sun>=b.sun);assert.ok(a.hemi>0&&a.environment>0);
 if(minute>0)assert.ok(Math.abs(s(minute).sun-s(minute-1).sun)<.1,'sunrise/sunset smooth');
}
for(const m of [420,480,540,720,1020]){assert.equal(s(m).daylight,1);assert.ok(s(m).sun>3.4&&s(m).hemi>=.79&&s(m).environment>=.46);}
assert.ok(s(420).sun>s(360).sun&&s(360).sun>s(330).sun);
assert.ok(s(720).altitude>s(420).altitude&&s(720).altitude>s(1080).altitude);
for(const m of [0,240,330,1170,1320,1439]){assert.equal(s(m).daylight,0);near(s(m).sun,.18);near(s(m).hemi,.49);}
near(p(480,true).sun,.69);near(p(480,true).hemi,.88);near(p(480,true).environment,.59);near(p(0,true).sun,.18);
assert.ok(atNight(359)&&!atNight(360)&&!atNight(1109)&&atNight(1110));
for(const t of [330,360,390,420,480,540,720,1080,1140,1170])console.log(t,s(t));
console.log('daylight profile assertions PASS');

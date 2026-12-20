// All coordinates here are local to the lot; the save and land-use grid are untouched.
const fits=(r,w,d)=>r.w>=w&&r.d>=d;
const intersects=(a,b,pad=0)=>Math.abs(a.x-b.x)<(a.w+b.w)/2+pad&&Math.abs(a.z-b.z)<(a.d+b.d)/2+pad;
export function playZones(w,d,grass){
 const result=[];
 const ground=grass??[-1,1].flatMap(x=>[-1,1].map(z=>({
  x:x>0?w*.58:0,z:z>0?d*.563:0,w:w*.42,d:d*.437
 })));
 for(const [kind,W,D] of [['slide',5,8],['swings',7,8]]){
  let best=null,score=Infinity;
  for(const r of ground){
   if(!fits(r,W+.4,D+.4))continue;
   for(const u of [.5,0,1])for(const v of [.5,0,1]){
    const x=r.x+.2+W/2+(r.w-W-.4)*u-w/2,z=r.z+.2+D/2+(r.d-D-.4)*v-d/2;
    const box={kind,x,z,w:W,d:D};
    if(result.some(b=>intersects(box,b,.65)))continue;
    const aimX=w*(kind==='slide'?-.19:.19),aimZ=grass?0:d*(kind==='slide'?-.20:.20);
    const s=(x-aimX)**2+(z-aimZ)**2;
    if(s<score){best=box;score=s;}
   }
  }
  if(best)result.push(best);
 }
 return result;
}
export const insidePlay=(zones,x,z,pad=0)=>zones.some(q=>Math.abs(x-q.x)<q.w/2+pad&&Math.abs(z-q.z)<q.d/2+pad);
export const parkOpen=(minute,rain)=>!rain&&minute>=9*60&&minute<18*60;
const mix=(a,b,t)=>a+(b-a)*t, smooth=t=>t*t*(3-2*t);
const slideDeck=2.18, slideTop=-.67, slideEnd=1.81;
export const slideHeight=z=>{
 const t=Math.min(1,Math.max(0,(z-slideTop)/(slideEnd-slideTop)));
 return slideDeck-(slideDeck-.38)*smooth(t);
};
export function slidePose(t){
 t=((t%15)+15)%15;
 if(t<1.6){const q=t/1.6;return {x:0,y:.01,z:mix(-3.4,-2.42,q),walk:q,dir:0};}
 if(t<5.1){const q=(t-1.6)/3.5;return {x:0,y:q*slideDeck,z:mix(-2.42,-1.23,q),climb:q,dir:0};}
 if(t<6.1){const q=(t-5.1);return {x:0,y:slideDeck,z:mix(-1.23,slideTop,q),walk:q,dir:0,sit:smooth(q)};}
 if(t<7.55){const q=(t-6.1)/1.45,z=mix(slideTop,slideEnd,q*q*(2-q));return {x:0,y:slideHeight(z),z,sit:1,dir:0};}
 if(t<8.3){const q=smooth((t-7.55)/.75);return {x:0,y:mix(.38,.01,q),z:mix(slideEnd,2.42,q),sit:1-q,dir:0};}
 // Walk around the side of the equipment back to the ladder.
 if(t<9.8){const q=(t-8.3)/1.5;return {x:1.84*smooth(q),y:.01,z:mix(2.42,3.16,Math.sin(q*Math.PI/2)),walk:q,dir:mix(.36,Math.PI/2,q)};}
 if(t<13.8){const q=(t-9.8)/4;return {x:1.84+.16*Math.sin(q*Math.PI),y:.01,z:mix(3.16,-3.4,smooth(q)),walk:q*2.25,dir:Math.PI};}
 const q=(t-13.8)/1.2;
 return {x:mix(1.84,0,q),y:.01,z:-3.4,walk:q,dir:mix(-Math.PI/2,0,Math.max(0,(q-.73)/.27))};
}

export function createParkPlay({T,mat,bx,mesh,ballGeo,cylGeo,beam,batch}){
 const steel=mat(0x356477,.55,.36),metal=mat(0xc4c9c4,.41,.58),red=mat(0xbf634a,.69,.16),
  cream=mat(0xdbab54,.68,.15),rubber=mat(0x4a6660,.96,.06),edge=mat(0x8c9b87,.90,.10),
  seat=mat(0x2c3a3d,.86,.17),skin=mat(0xd4a27f,.83,.05),dark=mat(0x41333a,.85,.05),
  sand=mat(0xd2b787,.96,.02),wood=mat(0x8f6e4e,.86,.03),mint=mat(0x5b9c8f,.67,.22),purple=mat(0x806eb1,.66,.22),
  shoes=mat(0xd9d3bf,.91,.08),pants=mat(0x415464,.89,.06),
  shirts=[mat(0xcb7052,.8,.06),mat(0x63a1ae,.83,.08),mat(0xd6a956,.86,.08)];
 const registry=new Map();
 let active=[],scan=0,purge=0,time=0;
 const group=(parent,name,x=0,y=0,z=0)=>{
  const g=new T.Group();g.name=name;g.position.set(x,y,z);parent.add(g);return g;
 };
 const bar=(g,m,a,b,w)=>beam(g,m,a,b,w);
 function child(parent,i){
  const g=group(parent,'park-kid'),pelvis=group(g,'hips'),torso=group(pelvis,'torso');
  const shirt=shirts[i%shirts.length];
  bx(torso,shirt,0,.16,0,.24,.31,.16,false);
  mesh(ballGeo,skin,torso,0,.414,.017,.103,.122,.100,false);
  mesh(ballGeo,dark,torso,0,.467,-.007,.108,.080,.109,false);
  mesh(ballGeo,skin,torso,0,.406,.084,.033,.034,.024,false);
  const arms=[],legs=[];
  for(const s of [-1,1]){
   const arm=group(torso,'shoulder',s*.155,.283,0);
   bx(arm,shirt,0,-.083,0,.075,.18,.074,false);
   const fore=group(arm,'elbow',0,-.17,0);
   bx(fore,skin,0,-.070,0,.051,.15,.053,false);
   arms.push({arm,fore,s});
   const leg=group(pelvis,'hip',s*.066,0,0);
   bx(leg,pants,0,-.108,0,.098,.223,.093,false);
   const shin=group(leg,'knee',0,-.222,0);
   bx(shin,pants,0,-.097,0,.077,.191,.076,false);
   bx(shin,shoes,0,-.202,.035,.082,.067,.151,false);
   legs.push({leg,shin,s});
  }
  return {g,pelvis,torso,arms,legs};
 }
 function pose(k,p){
  k.g.visible=!p.hide;k.g.position.set(p.x,p.y,p.z);k.g.rotation.y=p.dir;
  const seat=p.sit??0,climb=p.climb!==undefined,cycle=climb?p.climb*8*Math.PI:(p.walk??0)*4*Math.PI;
  const stride=p.walk===undefined&&!climb?0:Math.sin(cycle)*(1-seat);
  k.pelvis.position.y=mix(.457+(climb?.01:.016*Math.abs(stride)),.115,seat);
  k.torso.rotation.x=climb?.23:mix(.05,-.19,seat)+(p.lean??0);
  for(const {leg,shin,s} of k.legs){
   leg.rotation.x=mix(stride*s*(climb?.71:.51),-1.48,seat);
   shin.rotation.x=mix(Math.max(0,-stride*s)*.52,.34+(p.kick??0),seat);
  }
  for(const {arm,fore,s} of k.arms){
   arm.rotation.z=s*.11;
   arm.rotation.x=p.reach??(climb?-2.28+stride*s*.57:mix(-stride*s*.43,p.swing?-1.24:-.81,seat));
   fore.rotation.x=climb?-.52:p.swing?-.50:-.24;
  }
 }
 function add(lot,zones,id){
  if(!zones.length)return;
  const stage=group(lot,'park-play'),acts=[];
  for(const q of zones){
   const g=group(stage,'park-'+q.kind,q.x,.17,q.z);g.rotation.y=-(q.turn||0)*Math.PI/2;
   const staticG=group(g,'equipment');
   const padW=(q.baseW||q.w)-.30,padD=(q.baseD||q.d)-.30;
   bx(staticG,edge,0,.018,0,padW,.058,padD,false);
   bx(staticG,rubber,0,.053,0,padW-.15,.025,padD-.15,false);
   if(q.kind==='slide'){
    const z=-1.29;
    for(const x of [-.55,.55])for(const zz of [-1.74,-.86]){
     bx(staticG,steel,x,1.48,zz,.11,2.83,.11);
     bx(staticG,metal,x,.095,zz,.23,.071,.23,false);
    }
    bx(staticG,steel,0,slideDeck-.05,z,1.19,.10,1.04);
    for(const x of [-.55,.55]){
     bx(staticG,cream,x,2.51,z,.06,.58,.75);
     bar(staticG,red,[x,.12,-2.55],[x,2.71,-1.68],.073);
    }
    for(let n=0;n<7;n++)bx(staticG,metal,0,.24+n*.286,-2.46+n*.115,.99,.063,.126);
    for(let n=0;n<17;n++){
     const a=mix(slideTop-.055,slideEnd,n/17),b=mix(slideTop-.055,slideEnd,(n+1)/17);
     const y=slideHeight(a),Y=slideHeight(b),z=(a+b)/2;
     const len=Math.hypot(Y-y,b-a)+.027,angle=Math.atan2(y-Y,b-a);
     const strip=bx(staticG,red,0,(y+Y)*.5-.035,z,.79,.080,len);
     strip.rotation.x=angle;
     for(const x of [-.397,.397]){
      const rim=bx(staticG,cream,x,(y+Y)*.5+.092,z,.08,.215,len);rim.rotation.x=angle;
     }
    }
    bx(staticG,red,0,.218,1.69,.66,.35,.13);
    const moving=group(g,'park-slide-kid-group');moving.userData.noLotBatch=true;moving.visible=false;
    acts.push({kind:q.kind,moving,kid:child(moving,id)});
   }else if(q.kind==='swings'){
    const H=2.66;
    for(const x of [-2.31,2.31]){
     for(const z of [-1.53,1.53]){
      bar(staticG,steel,[x,.07,z],[x,H,0],.112);
      bx(staticG,metal,x,.097,z,.25,.07,.25,false);
     }
     bar(staticG,steel,[x,1.25,-.84],[x,1.25,.84],.084);
    }
    bx(staticG,red,0,H,0,4.89,.138,.155);
    for(const x of [-1.10,1.10]){
     const swing=group(g,'park-swing-seat',x,H-.11,0);
     swing.userData.noLotBatch=true;
     for(const s of [-1,1]){
      bx(swing,metal,s*.26,-.98,0,.030,1.94,.032,false);
      bx(staticG,metal,x+s*.26,H-.065,0,.085,.11,.121,false);
     }
     bx(swing,seat,0,-1.97,0,.61,.090,.35,false);
     if(x<0){const kid=child(swing,id+1);kid.g.visible=false;acts.push({kind:q.kind,swing,kid});}
    }
   }
   else if(q.kind==='sand'){
    bx(staticG,sand,0,.115,0,2.87,.12,2.87,false);
    for(const t of [-1,1]){
     bx(staticG,wood,t*1.47,.20,0,.19,.29,3.15);
     bx(staticG,wood,0,.20,t*1.47,2.78,.29,.19);
     if(t<0)bx(staticG,cream,t*1.39,.37,.83,.34,.073,.68);
    }
    mesh(cylGeo,red,staticG,-.48,.23,.54,.245,.16,.25,false);
    mesh(cylGeo,sand,staticG,.23,.185,-.24,.38,.11,.38,false);
    const moving=group(g,'sand-digger');moving.userData.noLotBatch=true;moving.visible=false;
    acts.push({kind:q.kind,moving,kid:child(moving,id+2)});
   }else if(q.kind==='spinner'){
    mesh(cylGeo,steel,staticG,0,.24,0,.29,.40,.29);
    const moving=group(g,'spinner-platform',0,.36,0);moving.userData.noLotBatch=true;
    mesh(cylGeo,purple,moving,0,0,0,2.50,.14,2.50);
    for(let j=0;j<3;j++){
     const rail=group(moving,'spinner-handles');rail.rotation.y=j*2*Math.PI/3;
     bx(rail,metal,0,.37,.78,.064,.75,.064);bx(rail,metal,0,.73,.78,.69,.063,.077);
     bx(rail,cream,0,.23,1.04,.60,.12,.33);
    }
    const kid=child(moving,id+3);kid.g.visible=false;
    acts.push({kind:q.kind,moving,kid});
   }else if(q.kind==='seesaw'){
    bx(staticG,steel,0,.41,0,.3,.72,.60);mesh(cylGeo,metal,staticG,0,.79,0,.26,.65,.26).rotation.x=Math.PI/2;
    const moving=group(g,'seesaw-beam',0,.81,0);moving.userData.noLotBatch=true;
    bx(moving,red,0,0,0,4.54,.18,.21);
    const kids=[];
    for(const sign of [-1,1]){
     bx(staticG,seat,sign*1.93,.145,0,.40,.16,.43,false);
     bx(moving,cream,sign*1.92,.105,0,.63,.13,.40);
     bx(moving,metal,sign*1.51,.34,0,.07,.58,.07);bx(moving,steel,sign*1.51,.62,0,.088,.072,.51);
     const kid=child(moving,id+(sign<0?2:1));kid.g.visible=false;kids.push({sign,kid});
    }
    acts.push({kind:q.kind,moving,kids});
   }else if(q.kind==='climber'){
    const pos=[-1.10,-.365,.365,1.10];
    const height=[.10,.79,1.48,2.17];
    for(const x of pos)for(const z of pos){
     if(Math.abs(x)===1.1||Math.abs(z)===1.1)bx(staticG,steel,x,1.14,z,.065,2.18,.065);
    }
    for(const y of height)for(const n of pos){
     bx(staticG,y>1.7?cream:mint,n,y,0,.063,.063,2.27);
     bx(staticG,y>1.7?cream:mint,0,y,n,2.27,.063,.063);
    }
    const moving=group(g,'climber-kid');moving.userData.noLotBatch=true;moving.visible=false;
    acts.push({kind:q.kind,moving,kid:child(moving,id+4)});
   }else if(q.kind==='spring'){
    const foot=mesh(cylGeo,steel,staticG,0,.13,0,.50,.15,.52);
    const moving=group(g,'spring-seat',0,.18,0);moving.userData.noLotBatch=true;
    for(let j=0;j<20;j++){
     const a=j*Math.PI/3,b=(j+1)*Math.PI/3;
     bar(moving,metal,[.12*Math.cos(a),j*.023,.12*Math.sin(a)],[.12*Math.cos(b),(j+1)*.023,.12*Math.sin(b)],.041);
    }
    bx(moving,red,0,.48,-.03,.34,.14,.60);bx(moving,cream,0,.59,0,.35,.19,.66);
    mesh(ballGeo,cream,moving,0,.77,.25,.135,.192,.16);
    bx(moving,steel,0,.75,.24,.47,.056,.055);bx(moving,steel,0,.44,-.03,.53,.058,.088);
    const kid=child(moving,id+5);kid.g.visible=false;
    acts.push({kind:q.kind,moving,kid});
   }else if(q.kind==='balance'){
    for(const x of [-1.77,1.77])bx(staticG,steel,x,.24,0,.19,.39,.30);
    bx(staticG,wood,0,.47,0,4.45,.17,.24);bx(staticG,cream,0,.563,0,4.45,.028,.239,false);
    const moving=group(g,'balance-kid');moving.userData.noLotBatch=true;moving.visible=false;
    acts.push({kind:q.kind,moving,kid:child(moving,id+6)});
   }
   batch(staticG);
  }
  registry.set(lot,{lot,acts,id});
  scan=0;
 }
 function hide(entry){
  for(const a of entry.acts){
   if(a.kind==='spinner'||a.kind==='seesaw'||a.kind==='spring'){
    if(a.kid)a.kid.g.visible=false;
    for(const k of a.kids??[])k.kid.g.visible=false;
    if(a.kind==='seesaw')a.moving.rotation.z=0;
    if(a.kind==='spring')a.moving.rotation.x=0;
   }else if(a.moving)a.moving.visible=false;
   else{a.kid.g.visible=false;a.swing.rotation.x=0;}
  }
 }
 function update(dt,minute,rain,focus,max,parent){
  time+=dt;
  const step=dt||.016;
  scan-=step;purge-=step;
  if(purge<=0){
   purge=1.2;
   for(const [lot,e] of registry)if(lot.parent!==parent){hide(e);registry.delete(lot);}
  }
  if(!parkOpen(minute,rain)||!max){
   if(active.length){for(const e of active)hide(e);active=[];}
   scan=0;return;
  }
  if(scan<=0){
   scan=.42;const candidates=[];
   for(const [lot,e] of registry){
    if(lot.parent!==parent)continue;
    const d=Math.hypot(lot.position.x-focus.x,lot.position.z-focus.z);
    if(d<145)candidates.push({e,d});
   }
   const next=candidates.sort((a,b)=>a.d-b.d).slice(0,max).map(x=>x.e);
   for(const e of active)if(!next.includes(e))hide(e);
   active=next;
  }
  for(const [idx,e] of active.entries())for(const [ai,a] of e.acts.entries()){
   if(ai>=(idx===0?10:5)){hide({acts:[a]});continue;}
   const t=time+e.id*.87+ai*.36;
   if(a.kind==='slide'){
    a.moving.visible=true;pose(a.kid,slidePose(time+e.id*.87),time);
   }else if(a.kind==='swings'){
    const angle=Math.sin(time*2.75+e.id*.61),pump=Math.cos(time*2.75+e.id*.61);
    a.swing.rotation.x=.41*angle;
    pose(a.kid,{x:0,y:-1.92,z:0,dir:0,sit:1,swing:true,kick:.42*pump,lean:.22*angle});
   }
   else if(a.kind==='sand'){
    a.moving.visible=true;pose(a.kid,{x:-.47,y:.14,z:.12,dir:.28,sit:1,lean:.8+.18*Math.sin(t*3.6),reach:-.89+.27*Math.sin(t*3.6)});
   }else if(a.kind==='spinner'){
    a.moving.rotation.y=.88*t+.20*Math.sin(t*.88);
    pose(a.kid,{x:0,y:.31,z:1.02,dir:Math.PI,sit:1,swing:true,lean:.11});
   }else if(a.kind==='seesaw'){
    const wave=Math.sin(t*2.6);
    a.moving.rotation.z=.24*wave;
    for(const {sign,kid} of a.kids)pose(kid,{x:sign*1.9,y:.17,z:0,dir:-sign*Math.PI/2,sit:1,swing:true,lean:sign*wave*.11});
   }else if(a.kind==='climber'){
    a.moving.visible=true;
    const phase=(t%9)/9,b=Math.sin(phase*Math.PI);
    pose(a.kid,{x:-1.09,y:.06+1.45*b,z:1.37,dir:Math.PI,climb:phase*2});
   }else if(a.kind==='spring'){
    a.moving.rotation.x=.23*Math.sin(t*4.1);
    pose(a.kid,{x:0,y:.64,z:-.08,dir:0,sit:1,swing:true,lean:.20*Math.cos(t*4.1)});
   }else if(a.kind==='balance'){
    a.moving.visible=true;
    const phase=(t%8)/4,back=phase>1,u=back?2-phase:phase;
    pose(a.kid,{x:mix(-1.9,1.9,smooth(u)),y:.57,z:0,dir:back?-Math.PI/2:Math.PI/2,walk:phase*2});
    for(const o of a.kid.arms){o.arm.rotation.z=o.s*.93;o.arm.rotation.x=-.28;}
   }
  }
 }
 return {add,update};
}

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

export function createParkPlay({T,mat,bx,mesh,ballGeo,beam,batch}){
 const steel=mat(0x356477,.55,.36),metal=mat(0xc4c9c4,.41,.58),red=mat(0xbf634a,.69,.16),
  cream=mat(0xdbab54,.68,.15),rubber=mat(0x4a6660,.96,.06),edge=mat(0x8c9b87,.90,.10),
  seat=mat(0x2c3a3d,.86,.17),skin=mat(0xd4a27f,.83,.05),dark=mat(0x41333a,.85,.05),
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
   arm.rotation.x=climb?-2.28+stride*s*.57:mix(-stride*s*.43,p.swing?-1.24:-.81,seat);
   fore.rotation.x=climb?-.52:p.swing?-.50:-.24;
  }
 }
 function add(lot,zones,id){
  if(!zones.length)return;
  const stage=group(lot,'park-play'),acts=[];
  for(const q of zones){
   const g=group(stage,'park-'+q.kind,q.x,.17,q.z);
   const staticG=group(g,'equipment');
   const padW=q.w-.30,padD=q.d-.30;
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
   }else{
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
   batch(staticG);
  }
  registry.set(lot,{lot,acts,id});
  scan=0;
 }
 function hide(entry){
  for(const a of entry.acts){
   if(a.moving)a.moving.visible=false;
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
  for(const e of active)for(const a of e.acts){
   if(a.kind==='slide'){
    a.moving.visible=true;pose(a.kid,slidePose(time+e.id*.87),time);
   }else{
    const angle=Math.sin(time*2.75+e.id*.61),pump=Math.cos(time*2.75+e.id*.61);
    a.swing.rotation.x=.41*angle;
    pose(a.kid,{x:0,y:-1.92,z:0,dir:0,sit:1,swing:true,kick:.42*pump,lean:.22*angle});
   }
  }
 }
 return {add,update};
}

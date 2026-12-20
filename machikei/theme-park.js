export const THEME_W=64, THEME_D=58;
export const themeHours=[600,1140];
export function themeCapacity(o){
 const area=(o.w||THEME_W)*(o.d||THEME_D);
 return {floorArea:144,residentCapacity:0,jobs:Math.max(1,Math.round(area/145)),visitCapacity:Math.max(1,Math.round(area/11))};
}
export function createThemePark({T,mat,bx,mesh,cylGeo,ballGeo,beam,batch,makeLabel}){
 const warm=mat(0xf4dfb8),red=mat(0xb74f3d),metal=mat(0x344d52,.53,.22),roof=mat(0x235a61,.56),pave=mat(0xa9977f),light=mat(0xd3c09a),turf=mat(0x65784a);
 const blueglass=mat(0x45616b,.32,.18),leaf=mat(0x445c38),trim=mat(0xd1a44f),lamp=mat(0xe9c77d,.5),gondola=[red,roof,trim,mat(0x6d6787)];
 lamp.emissive.setHex(0xffb75d);lamp.emissiveIntensity=.28;
 const ring=new T.TorusGeometry(1,.025,5,48),cone=new T.ConeGeometry(.5,1,16);
 const sign=makeLabel('桜川ランド','#215b61','#fff0c9',384), signShape=new T.PlaneGeometry(1,1);
 const registry=new Map();
 function group(parent,x=0,y=0,z=0,live=false){const g=new T.Group();g.position.set(x,y,z);if(live)g.userData.noLotBatch=true;parent.add(g);return g;}
 function cyl(g,m,x,y,z,r,h){return mesh(cylGeo,m,g,x,y,z,r*2,h,r*2,false);}
 function add(root,o,angle){
  const g=group(root);g.name='theme-park-ground';g.rotation.y=angle;
  const swap=Math.abs(Math.sin(angle))>.5,W=swap?o.d:o.w,D=swap?o.w:o.d;
  g.scale.set(W/64,1,D/58);
  const box=(p,m,x,y,z,w,h,d)=>bx(p,m,x,y,z,w,h,d,false);
  box(g,pave,0,.11,0,63.9,.15,57.9);
  box(g,light,0,.20,5,7,.05,46);
  box(g,light,0,.20,-1,59,.05,6);
  box(g,light,0,.20,-23,52,.05,4);
  for(const side of [-1,1])for(const z of [-25,25]){
   box(g,turf,side*20,.24,z,17,.13,4);
   for(let i=0;i<6;i++)mesh(ballGeo,leaf,g,side*(13+i*2.8),.76,z,1.4,1.05,1.5,false);
  }
  for(const x of [-30,30])for(const z of [-19,-13,-7,7,13,19])box(g,turf,x,.24,z,2.6,.13,4.8);
  for(const x of [-5.6,5.6]){
   box(g,red,x,2.28,25,1.05,4.2,1.3);box(g,warm,x,.55,25,1.4,.76,1.65);cyl(g,lamp,x,4.66,25,.31,.5);
   box(g,warm,x*1.7,1.34,23,4.7,2.4,3.7);box(g,roof,x*1.7,2.67,23,5,.25,4);box(g,blueglass,x*1.7,1.67,24.88,2.7,.85,.05);
  }
  box(g,roof,0,4.04,25,12.3,1.1,1.25);box(g,trim,0,4.68,25,12.6,.19,1.23);
  for(const s of [-1,1]){
   const label=new T.Mesh(signShape,sign);label.position.set(0,4.06,25+s*.64);label.rotation.y=s===1?0:Math.PI;label.scale.set(8.8,.73,1);g.add(label);
  }
  for(const x of [-2.75,2.75])for(const z of [15,7,-9,-18]){cyl(g,metal,x,1.31,z,.095,2.2);mesh(ballGeo,lamp,g,x,2.56,z,.48,.48,.48,false);}
  for(const x of [-3.8,3.8])for(const z of [11,-12]){
   box(g,red,x,.70,z,.48,.12,1.85);for(const s of [-1,1])box(g,metal,x,.40,z+s*.6,.25,.50,.11);
  }
  cyl(g,warm,0,.28,-18,3,.19);cyl(g,blueglass,0,.40,-18,2.65,.13);cyl(g,trim,0,.90,-18,.40,.9);
  // Ferris wheel: dual rings, four independent legs, counter-rotating passenger cabins.
  const ax=-16,az=-12,H=16,R=11;
  box(g,warm,ax,.38,az,25,.41,13);box(g,roof,ax,.75,az+5,13,.36,3.2);
  for(const x of [-7,7])for(const z of [-4,4])beam(g,metal,[ax+x,.5,az+z],[ax,H,az+z*.43],.69);
  const hub=cyl(g,trim,ax,H,az,.7,4.3);hub.rotation.x=Math.PI/2;
  const wheel=group(g,ax,H,az,true);wheel.name='theme-ferris-wheel';
  for(const s of [-1,1])mesh(ring,red,wheel,0,0,s*.72,R,R,R,false);
  const cabins=[];
  for(let i=0;i<12;i++){
   const a=i*Math.PI/6,x=Math.cos(a)*R,y=Math.sin(a)*R;
   for(const z of [-.72,.72])beam(wheel,warm,[0,0,z],[x,y,z],.19);
   const pod=group(wheel,x,y,0);cabins.push(pod);
   beam(pod,metal,[0,0,-.72],[0,0,.72],.19);box(pod,metal,0,-.35,0,.15,.6,.15);
   box(pod,gondola[i%4],0,-1.36,0,1.98,.79,1.43);box(pod,blueglass,0,-.85,0,1.91,.51,1.38);box(pod,warm,0,-.54,0,2.08,.15,1.54);
   batch(pod);
  }
  batch(wheel);
  // A striped round carousel has a turning platform and individually bobbing steeds.
  const cx=17,cz=5,carousel=group(g,cx,0,cz);
  cyl(carousel,warm,0,.29,0,8.1,.20);cyl(carousel,red,0,.47,0,7.58,.19);
  for(let i=0;i<16;i++){
   const a=i*Math.PI/8,x=Math.sin(a)*7.1,z=Math.cos(a)*7.1;
   cyl(carousel,i%2?red:warm,x,3,z,.15,5.1);mesh(ballGeo,lamp,carousel,x,5.6,z,.38,.38,.38,false);
  }
  cyl(carousel,trim,0,5.64,0,7.42,.22);
  for(let i=0;i<16;i++){
   const a=i*Math.PI/8,b=(i+1)*Math.PI/8,r=7.43,points=[0,8.5,0,Math.cos(a)*r,5.74,Math.sin(a)*r,Math.cos(b)*r,5.74,Math.sin(b)*r];
   const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(points,3));geo.setIndex([0,2,1]);geo.computeVertexNormals();mesh(geo,i%2?red:warm,carousel,0,0,0,1,1,1,false);
  }
  mesh(cone,trim,carousel,0,8.52,0,.95,.90,.95,false);
  const platform=group(carousel,0,.61,0,true);platform.name='theme-carousel-platform';cyl(platform,roof,0,0,0,6.95,.18);
  cyl(platform,trim,0,2.45,0,.67,4.9);
  const horses=[];
  for(let i=0;i<8;i++){
   const a=i*Math.PI/4,r=i%2?5.25:4.05,x=Math.sin(a)*r,z=Math.cos(a)*r;
   cyl(platform,trim,x,2.5,z,.042,4.9);
   const horse=group(platform,x,1.1,z);horse.rotation.y=a;
   const coat=i%2?warm:mat(0xa06345);
   mesh(ballGeo,coat,horse,0,0,0,1.22,.67,.53,false);mesh(ballGeo,coat,horse,.53,.32,0,.51,.59,.37,false);
   box(horse,gondola[i%4],-.04,.28,0,.45,.12,.56);
   for(const s of [-1,1])for(const k of [-1,1])beam(horse,coat,[s*.38,-.16,k*.18],[s*.52,-.57,k*.19],.11);
   batch(horse);horses.push(horse);
  }
  batch(platform);batch(carousel);
  // Concession roofs and low garden walls reinforce the miniature scale.
  for(const x of [-18,19])for(const z of [18,-22]){
   box(g,warm,x,1.47,z,6,2.6,4.1);box(g,roof,x,2.92,z,6.4,.30,4.5);box(g,blueglass,x,1.62,z+2.06,3.1,1.18,.08);
   for(let i=0;i<6;i++)box(g,i%2?warm:red,x-2.5+i,2.43,z+2.43,1.02,.13,1.12);
  }
  batch(g);registry.set(o.id,{root,o,wheel,cabins,platform,horses,t:0});
 }
 function update(dt,minute,focus,parent){
  if(!dt)return;
  for(const [id,a] of registry){
   if(a.root.parent!==parent){registry.delete(id);continue;}
   if(minute<themeHours[0]||minute>=themeHours[1]||Math.hypot(a.o.x-focus.x,a.o.z-focus.z)>390)continue;
   a.t=(a.t+dt)%1200;
   a.wheel.rotation.z=a.t*Math.PI/40;
   for(const pod of a.cabins)pod.rotation.z=-a.wheel.rotation.z;
   a.platform.rotation.y=a.t*Math.PI/7;
   for(let i=0;i<a.horses.length;i++)a.horses[i].position.y=1.1+.32*Math.sin(a.t*Math.PI+i*Math.PI/4);
  }
 }
 return {add,update};
}

export function themeGateWalk(o,roads,angle){
 const nx=Math.round(Math.sin(angle)),nz=Math.round(Math.cos(angle));
 const normal=nx?'x':'z',along=nx?'z':'x',direction=nx||nz;
 const span=nx?o.w:o.d,crossSize=nx?o.d:o.w,edge=o[normal]+span/2*direction,center=o[along];
 const point=(cross,depth)=>nx?{x:depth,y:.24,z:cross}:{x:cross,y:.24,z:depth};
 let best=null,score=Infinity;
 for(const road of roads){
  const rd=(road[normal]-edge)*direction,half=road.edge*.5;
  if(rd<half-.2)continue;
  const curbDepth=road[normal]-direction*(half-.35),gap=(curbDepth-edge)*direction;
  if(gap>(road.walkOnly?2.15:16))continue;
  const run=road.walkOnly?half-.1:5.5,lo=road[along]-run,hi=road[along]+run;
  if(lo>center+crossSize/2||hi<center-crossSize/2)continue;
  const cross=Math.max(lo,Math.min(hi,center)),cost=gap+Math.abs(cross-center)*1.10;
  if(cost<score){best={road,curb:point(cross,curbDepth),local:[point(cross,edge),point(center,edge),point(center,edge-direction*span*.23)]};score=cost;}
 }
 return best;
}

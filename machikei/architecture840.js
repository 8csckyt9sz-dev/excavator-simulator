// Machikei 8.4 – independent, dimension-driven Japanese town architecture.
// The model is a pure function of type, id, footprint, orientation and storeys.
// The old renderer is never changed. All dimensions are metres and all trim is
// kept within the painted building footprint. Front of model is +Z.
export const ARCHITECTURE_VERSION=840;
export const freshArchitecture840=o=>o?.architectureVersion===ARCHITECTURE_VERSION;
export const NON_BUILDING840=new Set(['tree','field','park','parkingLot','themePark','parkingUnderground','parkingGarage']);
export const ARCH_ROLES840={
 house:'house',apartment:'apartment',danchi:'estate',mansion:'residential',highMansion:'residential',superMansion:'residential',
 office:'office',tower:'office',hotel790:'hotel',
 school:'school',middleSchool:'school',highSchool:'school',university:'campus',sportsSchool:'gym',
 cityHall:'civic',police:'police',koban:'koban',fire:'fire',hospital:'hospital',clinic790:'clinic',postOffice:'post',bank:'bank',
 factory:'factory',warehouse:'warehouse',contractor:'workshop',repair790:'workshop',homeCenter790:'warehouse',
 electric790:'workshop',civil790:'workshop',paving790:'workshop',paint790:'workshop',demolition790:'workshop',waterworks790:'workshop',sewerworks790:'workshop',exterior790:'workshop',
 power:'power',water:'water',sewage:'sewage',supermarket790:'market',shop:'market',
 restaurant:'dining',familyRestaurant790:'dining',coffeeShop776:'dining',arcade:'arcade',gameShop:'arcade',
 produceShop:'produce',fishShop:'fresh',butcherShop:'fresh',bakeryShop:'bakery',tofuShop776:'fresh',dryShop776:'produce',deliShop776:'produce',teaShop776:'bakery',sweetsShop776:'bakery',
 bookShop776:'retail',clothesShop776:'retail',petshop:'retail',pharmacy:'clinic',salon790:'salon',laundry790:'laundry',cramSchool:'lesson',musicSchool:'lesson'
};
const roleOf=t=>ARCH_ROLES840[t]||'retail';
const bound=(n,a,b)=>Math.max(a,Math.min(b,n));
const palettes=[
 [0xd3c8b5,0x9b7964,0x4c5658,0xe5e1d5],
 [0xd7dad6,0x758482,0x4c555d,0xe1e2df],
 [0xc4b6a8,0x82756e,0x3e4547,0xe0d4c5],
 [0xbfc5c5,0x7f918e,0x3d4a50,0xe2e5dc],
 [0xd0c1a7,0xaa8570,0x544a47,0xe7ddca],
 [0xc7c5b9,0x68746a,0x464c4b,0xe4e4d9],
 [0xd2c8bd,0x8a6558,0x474343,0xece2d8],
 [0xb9c2be,0x647d80,0x48555b,0xdfe3dc]
];
const signalColors={shop:0x376d60,supermarket790:0x376744,postOffice:0xa74239,police:0x3e5f75,koban:0x3d566e,fire:0xa64735,clinic790:0x447d78,pharmacy:0x4c8d6b,hospital:0x517e86,bank:0x536675,arcade:0x865a72,gameShop:0x545982,produceShop:0x4e7747,fishShop:0x3c6e8e,butcherShop:0xa15041,bakeryShop:0x90633d,restaurant:0x865342,familyRestaurant790:0x975244,coffeeShop776:0x5f493e,homeCenter790:0xa77947,salon790:0x79555c,laundry790:0x507d89,hotel790:0x516075};
function hash840(n){n=Math.imul(n^n>>>16,0x45d9f3b);n=Math.imul(n^n>>>16,0x45d9f3b);return (n^n>>>16)>>>0;}
export function architectureProfile840(o){
 const role=roleOf(o.type),id=Number.isFinite(o.id)?o.id:0;
 const chosen=o.architectureChoice841;
 if(chosen&&chosen.design===(o.exterior757||'')&&Number.isInteger(chosen.style)&&chosen.style>=0&&chosen.style<palettes.length&&Number.isInteger(chosen.variant)&&chosen.variant>=0&&chosen.variant<4)return {role,style:chosen.style,variant:chosen.variant};
 const explicit={brick:6,gray:1,glass:3,terrace:5}[o.exterior757],style=explicit??hash840(id+53)%palettes.length,variant=o.exterior757==='terrace'?2:o.exterior757==='glass'?0:o.exterior757==='brick'&&role==='office'?2:(id+hash840(Math.floor(id/4)+71))%4;
 return {role,style,variant};
}
// A fixed design token is chosen only when the new address is built. Existing
// v8.4 saves without the token retain their original id-derived model.
export function chooseArchitecture841(o,lots=[]){
 const old=architectureProfile840(o),design=o.exterior757||'';
 if(design)return {style:old.style,variant:old.variant,design};
 const role=old.role,close=[];
 const radius=role==='house'?105:145;
 for(const a of lots){
  if(!freshArchitecture840(a)||a.id===o.id||a.demolition790)continue;
  if(roleOf(a.type)!==role)continue;
  const distance=Math.hypot(a.x-o.x,a.z-o.z);
  if(!Number.isFinite(distance)||distance>radius)continue;
  const q=architectureProfile840(a);
  close.push({q,weight:1-Math.min(.94,distance/radius),adjacent:distance<Math.max(35,(Math.max(a.w||0,a.d||0)+Math.max(o.w||0,o.d||0))/2+10)});
 }
 let best=null,bestScore=Infinity;
 for(let v=0;v<4;v++)for(let style=0;style<palettes.length;style++){
  let score=(hash840((o.id||0)*131+v*37+style*13)%1000)/10000;
  for(const {q,weight,adjacent} of close){
   if(q.variant===v)score+=weight*2.1+(adjacent?1.8:0);
   if(q.style===style)score+=weight*.92+(adjacent?.5:0);
   if(q.variant===v&&q.style===style)score+=weight*8+(adjacent?5:0);
  }
  if(score<bestScore){bestScore=score;best={style,variant:v,design};}
 }
 return best;
}
export function createArchitecture840(T,{boxGeometry, labelFor, lightWindow, facadeMaterial, roofMaterial, glassMaterial}={}){
 const cube=boxGeometry||new T.BoxGeometry(1,1,1);
 const cylinder=new T.CylinderGeometry(.5,.5,1,24);
 const materials=new Map();
 // Original, tiny reusable facade/roof texture: deterministic aggregated
 // surface grain. No external or pre-v8.4 building assets.
 const grain=new Uint8Array(64*64*4);
 for(let y=0;y<64;y++)for(let x=0;x<64;x++){
  const i=(y*64+x)*4,n=hash840(x+y*64+17),shade=237+(n%19);
  grain[i]=grain[i+1]=grain[i+2]=shade;grain[i+3]=255;
 }
 const texture=new T.DataTexture(grain,64,64,T.RGBAFormat);
 texture.wrapS=texture.wrapT=T.RepeatWrapping;texture.repeat.set(6,6);
 texture.magFilter=T.LinearFilter;texture.minFilter=T.LinearMipmapLinearFilter;
 texture.generateMipmaps=true;texture.needsUpdate=true;
 function material(c,rough=.8,metal=0){const k=[c,rough,metal].join('-');let m=materials.get(k);if(!m){m=new T.MeshStandardMaterial({color:c,roughness:rough,metalness:metal,map:rough>=.79?texture:null});materials.set(k,m)}return m;}
 const dark=material(0x38434a,.65),recess=material(0x272e31,.91),concrete=material(0xb8b7ad,.92),cement=material(0x959a94,.95),zinc=material(0x939e9d,.49,.18),rail=material(0x687475,.51,.25),white=material(0xe1e1d8,.85),rubber=material(0x4d504c,.95);
 const panes=[0x728d9d,0x8b9c9d,0x4c6879,0x617d89,0xa0afae,0x536e7a].map(c=>glassMaterial?.(c)||material(c,.28,.12));
 const facade=(c,kind)=>facadeMaterial?.(c,kind)||material(c);
 panes.forEach((m,i)=>lightWindow?.(m,i===4?0xffd9a3:0xe0d1b0,[.02,.16,.035,.075,.41,.035][i]));
 const balconyPane=material(0x749099,.46,.15), warm=material(0xc4aa74,.71), leaf=material(0x516c46,.94), brick=material(0x9a7667,.9);
 const roofShapes=new Map();
 function meshRoof(hip=false,W=1,D=1,H=1){
  // Sloping surfaces use real-size UVs, not a stretched texture on a block.
  const key=[hip,W.toFixed(2),D.toFixed(2),H.toFixed(2)].join(':');
  if(roofShapes.has(key))return roofShapes.get(key);
  const a=[-.5,0,-.5],b=[.5,0,-.5],c=[.5,0,.5],d=[-.5,0,.5],e=[hip?-.22:-.5,1,0],f=[hip?.22:.5,1,0];
  const faces=[[a,e,f,b],[d,c,f,e],[a,d,e],[b,f,c],[a,b,c,d]],position=[],uv=[];
  for(let side=0;side<faces.length;side++){
   const poly=faces[side];
   const metres=Math.hypot(D/2,H),end=Math.hypot(W*(hip?.28:0),H);
   const UV=v=>side<=1?[(v[0]+.5)*W/1.05,(side===0?v[2]+.5:.5-v[2])*2*metres/1.05]:side<=3?[(v[2]+.5)*D/1.05,v[1]*Math.max(.4,end)/1.05]:[(v[0]+.5)*W,(v[2]+.5)*D];
   for(let i=1;i<poly.length-1;i++)for(const q of [poly[0],poly[i],poly[i+1]]){position.push(...q);uv.push(...UV(q));}
  }
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(position,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.computeVertexNormals();geo.computeBoundingSphere();
  if(roofShapes.size<220)roofShapes.set(key,geo);
  return geo;
 }
 class Parts {
  constructor(group,detail=true){this.g=group;this.detail=detail;this.rows=new Map();this.item=new T.Object3D();}
  put(m,x,y,z,w,h,d,theta=0,shape=cube,shadow=true,rx=0,rz=0){
   if(typeof theta==='boolean'){shadow=theta;theta=0;}
   if(![x,y,z,w,h,d,theta,rx,rz].every(Number.isFinite)||Math.min(w,h,d)<=0.001)return;
   const k=m.uuid+'|'+shape.uuid+'|'+shadow;let row=this.rows.get(k);if(!row){row={m,shape,shadow,mats:[]};this.rows.set(k,row)}
   const q=this.item;q.position.set(x,y,z);q.rotation.set(rx,theta,rz);q.scale.set(w,h,d);q.updateMatrix();row.mats.push(q.matrix.clone());
  }
  flush(){
   for(const {m,shape,shadow,mats} of this.rows.values()){
    const ob=new T.InstancedMesh(shape,m,mats.length);ob.castShadow=shadow;ob.receiveShadow=true;
    mats.forEach((matrix,i)=>ob.setMatrixAt(i,matrix));ob.computeBoundingBox();ob.computeBoundingSphere();
    ob.name='architecture-840';this.g.add(ob);
   }
   this.rows.clear();
  }
 }
 function face(p,wall,theta,u,y,offset,w,h,d,m,shadow=true){
  const cs=Math.cos(theta),sn=Math.sin(theta);
  const x=wall.x+u*cs+(wall.r+offset)*sn,z=wall.z-u*sn+(wall.r+offset)*cs;
  p.put(m,x,y,z,w,h,d,theta,cube,shadow);
 }
 function sides(x,z,w,d){return [{x,z,r:d/2,s:w,a:0},{x,z,r:w/2,s:d,a:Math.PI/2},{x,z,r:d/2,s:w,a:Math.PI},{x,z,r:w/2,s:d,a:-Math.PI/2}];}
 function envelope(p,{x=0,z=0,y=0,w,d,floors=1,step=3.05,pal,v=0,id=1,style='home',balcony=false,frontDoor=true,base=true}){
  const H=step*floors, wall=pal[0],accent=pal[1],trim=pal[3],office=style==='glass',domestic=style==='home',shop=style==='shop',publicHall=style==='civic';
  const wallmat=facade(wall,office?'concrete':domestic?'residential':shop?'commercial':'civic'),accentmat=material(accent),trimmat=material(trim);
  if(base)p.put(concrete,x,y+.12,z,w+.08,.24,d+.08);
  p.put(wallmat,x,y+H/2+.09,z,w,H,d);
  const high=floors>=28, bandEvery=floors>=75?7:floors>=28?4:1;
  for(const wall of sides(x,z,w,d)){
   const a=wall.a,s=wall.s,front=a===0,side=Math.abs(a)===Math.PI/2;
   const bayCount=Math.max(1,Math.min(high?12:18,Math.round(s/(office?2.65:domestic?2.8:3.5))));
   const pitch=s/bayCount;
   // Ground-floor articulation is different from occupied floors: inset
   // doorway, transom and base material, never a blank repeating texture.
   face(p,wall,a,0,y+.23,.025,s,.43,.07,accentmat);
   if(publicHall||office)face(p,wall,a,0,y+step-.12,.10,s,.20,.22,trimmat);
   const gridStride=p.detail?floors>=90?2:1:floors>=40?5:floors>=12?2:1;
   if(!p.detail){
    // Cheap distant facade: broken window ribbons and full-height structural
    // mullions on the exact same stepped silhouette.
    for(let fl=0;fl<floors;fl+=gridStride){
     const h=step*Math.min(gridStride,floors-fl),yy=y+step*fl+h*.57;
     face(p,wall,a,0,yy,.041,s*.92,h*.51,.09,panes[(v+Math.round(a*2)+6)%panes.length],false);
     if(balcony&&front&&fl>0)face(p,wall,a,0,y+step*fl+.21,.28,s*.91,.22,.56,trimmat,false);
    }
    for(let j=0;j<=bayCount;j++)face(p,wall,a,(j/bayCount-.5)*s,y+H/2,.075,Math.max(.16,pitch*.27),H,.15,accentmat,false);
    continue;
   }
   for(let fl=0;fl<floors;fl+=gridStride){
    const yy=y+step*fl, h=step*Math.min(gridStride,floors-fl);
    const tallWindow=office?h*.81:shop&&fl===0?h*.66:domestic?h*.48:h*.48;
    if(fl%bandEvery===0||fl===floors-1){
     face(p,wall,a,0,yy+h-.07,.055,s,.14,.14,domestic?trimmat:accentmat,false);
    }
    for(let j=0;j<bayCount;j++){
     const u=(j+.5-bayCount/2)*pitch,ground=fl===0,door=front&&ground&&frontDoor&&j===Math.floor(bayCount/2);
     const winW=Math.max(.2,pitch*(office?.88:domestic?(front?.70:.56):shop&&ground?.84:publicHall?(v%2?.76:.61):.66));
     const lens=panes[hash840(id*91+j*43+fl*7+Math.round(a*100))%panes.length];
     const winH=door?Math.min(2.45,h-.33):tallWindow;
     const cy=door?yy+winH/2+.13:yy+h*.55;
     face(p,wall,a,u,cy,.045,Math.min(pitch*.96,winW+.20),winH+.17,.12,recess,false);
     face(p,wall,a,u,cy,.113,winW,winH,.055,lens,false);
     // Narrow sashes at real human scale; 2-storey merged panes keep a
     // transom at each floor so the upper-level rhythm is still apparent.
     if(pitch>1.0){face(p,wall,a,u,cy,.156,.065,winH,.051,rail,false);if(office||winH>2)face(p,wall,a,u,cy+.12,.156,winW,.055,.045,rail,false);}
     if(!office&&v===3&&!door&&j%3===0)face(p,wall,a,u,cy,.171,.09,winH,.048,accentmat,false);
     if(!office&&!door)face(p,wall,a,u,cy-winH/2-.07,.14,winW+.17,.10,.29,trimmat,false);
     if(door){
      face(p,wall,a,u,yy+.13,.29,Math.min(pitch*.94,winW+.45),.16,.50,concrete,false);
      face(p,wall,a,u+.18,cy-.17,.20,.052,.46,.09,zinc,false);
     }
     if(balcony&&!ground&&(front||v===1&&a===Math.PI)&&w>=5&&d>=4.5&&(!high||fl%gridStride===0)){
      const bw=Math.min(pitch*.91,winW+.34),depth=Math.min(.84,d*.055),by=yy+.28;
      face(p,wall,a,u,by,depth*.47,bw,.20,depth+.07,trimmat);
      if(v%2===0)face(p,wall,a,u,by+.50,depth*.91,bw-.10,.72,.085,balconyPane,false);
      else {face(p,wall,a,u,by+.38,depth*.9,bw,.35,.14,trimmat,false);
       for(let k=0;k<5;k++)face(p,wall,a,u+(k-2)*bw/5,by+.71,depth*.92,.045,.32,.06,rail,false);}
      face(p,wall,a,u,by+.91,depth*.94,bw,.074,.13,rail,false);
      for(const ss of [-1,1])face(p,wall,a,u+ss*(bw/2-.055),by+.54,depth*.45,.11,.78,depth,accentmat,false);
     }else if(domestic&&fl%3===0&&j%2===0&&side&&pitch>1.8&&!high){
      // Small exterior heat pumps along side walls, not random rooftop cubes.
      face(p,wall,a,u,yy+.74,.23,.69,.48,.39,white,false);
      face(p,wall,a,u,yy+.74,.45,.36,.34,.045,rail,false);
     }
    }
   }
   // Masonry pilasters, alternating depths, continuous from the plinth.
   for(let j=0;j<=bayCount;j++){
    if(j!==0&&j!==bayCount&&j%Math.max(1,Math.round(bayCount/4))!==0)continue;
    const u=(j/bayCount-.5)*s;
    face(p,wall,a,bound(u,-s/2+.10,s/2-.10),y+H/2,.065,Math.min(pitch*.15,.28),H,.19,office?trimmat:accentmat,false);
   }
  }
  return y+H;
 }
 function flatRoof(p,x,z,w,d,y,pal,variant=0,equipment=true){
  const cap=material(pal[2]),border=material(pal[3]),top=facade(0x8e928a,'roof');
  p.put(cap,x,y+.14,z,w+.07,.28,d+.07);p.put(top,x,y+.30,z,w-.10,.06,d-.10,false);
  const h=.28+(variant%2)*.15;
  for(const k of [-1,1]){
   p.put(border,x,y+.32+h/2,z+k*(d/2-.10),w,h,.21);
   p.put(border,x+k*(w/2-.10),y+.32+h/2,z,.21,h,d-.24);
   p.put(cap,x,y+.34+h,z+k*(d/2-.10),w,.09,.25,false);
  }
  if(!equipment||w<3.4||d<3.4)return;
  const kind=variant%4,ww=Math.min(kind===1?4.8:2.8,w*.26),dd=Math.min(kind===1?4.3:3.2,d*.27),ax=x-w*(kind===2?.05:.22),az=z-d*.22;
  p.put(border,ax,y+.72,az,ww,.81,dd);p.put(cap,ax,y+1.17,az,ww+.09,.14,dd+.09);
  p.put(recess,ax,y+.67,az+dd/2+.025,ww*.66,.51,.065,false);
  for(let i=0;i<5;i++)p.put(zinc,ax,y+.45+i*.10,az+dd/2+.07,ww*.65,.036,.033,false);
  // Drainage joints are a deliberate roof surface, not a plain box.
  for(let i=1;i<Math.min(7,Math.floor(w/2.6));i++)p.put(material(0x6b716e,.94),x-w/2+i*w/Math.min(7,Math.floor(w/2.6)),y+.342,z,.033,.012,d-.46,0,cube,false);
  if(kind===0||kind===3){
   const count=Math.max(1,Math.min(4,Math.floor(w/5))),fanX=x+w*.20,fanZ=z+d*.20;
   for(let i=0;i<count;i++){const xx=fanX+(i+.5-count/2)*Math.min(1.44,w*.15);
    p.put(white,xx,y+.58,fanZ,.91,.43,.88,false);
    p.put(rail,xx,y+.82,fanZ,.60,.07,.60,0,cylinder,false);
    for(let j=0;j<3;j++)p.put(zinc,xx,y+.868,fanZ+(j-1)*.17,.51,.025,.035,0,cube,false);
    if(p.detail){for(const k of [-1,1])p.put(rail,xx+k*.31,y+.375,fanZ,.13,.11,.77,0,cube,false);
      p.put(rail,xx+.40,y+.38,fanZ-.30,.055,.06,.42,0,cube,false);}

   }
   if(kind===3&&w>=8&&d>=8){
    p.put(zinc,x-w*.19,y+.84,z+d*.22,Math.min(2.1,w*.23),1.02,Math.min(2.1,d*.23),0,cylinder);
    p.put(rail,x-w*.19,y+1.42,z+d*.22,Math.min(2.24,w*.24),.16,Math.min(2.24,d*.24),0,cylinder,false);
   }
  }else if(kind===1&&w>5&&d>5){
   const n=Math.max(2,Math.min(5,Math.floor(w/2.1)));
   for(let k=0;k<n;k++){
    let xx=x+(k+.5-n/2)*w*.60/n;
    p.put(rail,xx,y+.45,z+d*.21,.07,.20,d*.29,0,cube,false);
    p.put(material(0x3c5368,.27,.26),xx,y+.58,z+d*.21,w*.55/n,.09,d*.27,0,cube,false,-.16);
   }
  }else if(kind===2&&w>7&&d>7){
   // Occupied terraces with a pergola, planter edges and usable open space.
   const tw=w*.42,td=d*.39,tx=x-w*.22,tz=z+d*.19;
   p.put(material(0xaaa095,.90),tx,y+.35,tz,tw,.07,td,false);
   for(const k of [-1,1]){
    p.put(concrete,tx+k*tw*.41,y+.52,tz,.38,.31,td*.82,false);
    for(let j=0;j<3;j++)p.put(leaf,tx+k*tw*.41,y+.72,tz+(j-1)*td*.26,.33,.32,td*.19,0,cube,false);
   }
   for(const k of [-1,1])for(const t of [-1,1])p.put(rail,tx+k*tw*.30,y+1.17,tz+t*td*.33,.11,1.62,.11,false);
   for(let j=-2;j<=2;j++)p.put(material(0x7c6b58),tx+j*tw*.14,y+2.03,tz,.10,.10,td*.78,false);
  }
 }
 function pitched(p,x,z,w,d,y,rise,pal,hip,theta=0){
  p.put(roofMaterial?.(pal[2],hip?'tile':'metal')||material(pal[2],.87),x,y,z,w,rise,d,theta,meshRoof(hip,w,d,rise));
  const r=Math.hypot(d/2,rise),slope=Math.atan2(rise,d/2),cap=material(pal[2],.86),ridge=material(pal[2],.69);
  const sn=Math.sin(theta),cs=Math.cos(theta);
  const f=(u,v,h)=>[x+u*cs+v*sn,y+h,z-u*sn+v*cs];
  // Tile seam bars run down pitched surfaces and ridge flashing is a distinct part.
  if(!hip&&p.detail)for(let i=0;i<Math.min(20,Math.floor(w/.53));i++){
   const u=-w/2+.24+i*w/Math.max(1,Math.min(20,Math.floor(w/.53)));
   for(const k of [-1,1]){const [xx,yy,zz]=f(u,k*d*.25,rise*.50+.018);p.put(ridge,xx,yy,zz,.045,.035,r-.06,theta,cube,false,k*slope);}
  }
  if(p.detail&&hip)for(const k of [-1,1])for(let j=1;j<Math.min(15,Math.ceil(d/.57));j++){
   const n=Math.min(15,Math.ceil(d/.57)),u=j/n,zz=k*(d/2*u),yy=(1-u)*rise+.027;
   const [xx,ry,rz]=f(0,zz,yy);p.put(ridge,xx,ry,rz,hip?w*(.44+.56*u):w-.10,.033,.045,theta,cube,false,k*slope);
  }
  const ridgeLength=hip?w*.44:w-.13;
  p.put(cap,x,y+rise+.07,z,ridgeLength,.14,.19,theta,cube,false);
  for(const k of [-1,1]){const [xx,yy,zz]=f(0,k*(d/2-.02),.01);p.put(zinc,xx,yy,zz,w,.11,.12,theta,cube,false);}
 }
 function canopy(p,x,z,y,w,d,pal,style=0){
  p.put(material(pal[1]),x,y,z,w,.20,d);
  p.put(material(pal[3]),x,y+.14,z,w+.05,.08,d+.05);
  for(const k of [-1,1])p.put(rail,x+k*(w/2-.13),y/2,z+d*.35,.13,y,.13);
  if(style)p.put(warm,x,y-.13,z,w*.65,.038,.09,0,cube,false);
 }
 function sign(group,o,x,y,z,w,h){
  const m=labelFor?.(o.type);if(!m||w<.6||h<.2)return;
  const geo=new T.PlaneGeometry(w,h),ob=new T.Mesh(geo,m);ob.position.set(x,y,z);ob.name='840-sign';ob.userData.noLotBatch=true;group.add(ob);
 }
 function frontEntry(p,group,o,w,d,h,pal,variant,wide=false){
  let f=d/2+.025, span=Math.min(w*.74,wide?13:5.4),c=material(signalColors[o.type]??pal[1]);
  p.put(recess,0,1.54,f,span,2.81,.11,false);
  p.put(panes[variant%panes.length],0,1.54,f+.07,span-.19,2.61,.055,0,cube,false);
  for(let j=0;j<=Math.max(2,Math.round(span/1.35));j++)p.put(rail,-span/2+j*span/Math.max(2,Math.round(span/1.35)),1.58,f+.13,.075,2.8,.08,false);
  canopy(p,0,f+.39,Math.min(h-.2,3.21),span+.30,.69,pal,1);
  const sy=Math.min(h-.46,3.72),sh=Math.min(.74,h*.20);
  p.put(c,0,sy,f+.13,Math.min(w*.87,span+1),sh+.17,.17,0,cube,false);
  sign(group,o,0,sy,f+.224,Math.min(w*.82,span+.83),sh);
 }
 function house(p,group,o,w,d,f,pal,v){
  const step=2.87,H=f*step,roof=material(pal[2]),trim=material(pal[3]),accent=material(pal[1]),base=facade(pal[0],v<2?'residential':'concrete'),wood=material(0x786b5c,.92);
  // Four distinct plan/roof forms: cross-gable, traditional hip and annex,
  // modern flat-roof offset volumes, and side-gable with covered balcony.
  const W=w*(v===2?.72:v===1?.82:.90),D=d*(v===1?.76:.82),mx=v===2?-w*.12:v===1?w*.07:0,mz=-d*.045;
  p.put(concrete,mx,.16,mz,W+.04,.29,D+.04);
  p.put(base,mx,H/2+.15,mz,W,H,D);
  const upper=f>1;
  for(const wall of sides(mx,mz,W,D)){
   const a=wall.a,s=wall.s,front=a===0;
   // Horizontal siding courses on one style, contrasting ground floor stone
   // and restrained corner trim; the openings are deliberately non-uniform.
   if(v===0||v===1)for(let y=.42;y<H;y+=.31)face(p,wall,a,0,y,.016,s-.03,.022,.046,trim,false);
   else for(let j=0;j<=Math.floor(s/.73);j++)face(p,wall,a,-s/2+j*.73,H*.50,.02,.027,H-.17,.043,accent,false);
   face(p,wall,a,0,.33,.055,s,.36,.105,cement,false);
   if(p.detail&&s>3&&(!front||v===1)){const u=s*.44;
    face(p,wall,a,u,H*.5,.104,.078,H-.25,.075,zinc,false);
    for(let q=.9;q<H-.4;q+=1.45)face(p,wall,a,u,q,.105,.13,.045,.11,rail,false);
   }
   for(let fl=0;fl<f;fl++){
    const yy=fl*step, frontDoor=front&&fl===0,stair=front&&v===2;
    const windows=frontDoor?[[-.18,.28,.54],[.30,.22,.44]]:front?[[-.24,.30,.56],[.22,.22,.49]]:a===Math.PI?[[-.25,.21,.43],[.19,.25,.38]]:[[-.28,.17,.42],[.19,.15,.39]];
    for(let j=0;j<windows.length;j++){
     if(frontDoor&&j===1&&(v===0||v===1))continue;
     const [xc,sw,sh]=windows[j],u=xc*s,ww=Math.min(sw*s,front?2.3:1.68),hh=step*sh,cy=yy+1.47+(j%2)*.20;
     face(p,wall,a,u,cy,.038,ww+.15,hh+.15,.08,recess,false);
     face(p,wall,a,u,cy,.091,ww,hh,.052,panes[(v+j+fl)%panes.length],false);
     face(p,wall,a,u,cy,.14,.055,hh,.056,rail,false);
     face(p,wall,a,u,cy-hh/2-.06,.115,ww+.17,.085,.20,trim,false);
     if(!front&&j===0&&fl%2===0){face(p,wall,a,u,yy+.62,.17,.67,.45,.31,white,false);face(p,wall,a,u,yy+.62,.35,.31,.28,.04,rail,false);}
    }
    if(frontDoor){
     const u=(v>=2?-.34:.28)*s,ww=Math.min(1.12,s*.21);
     face(p,wall,a,u,1.25,.063,ww,2.20,.12,wood);
     face(p,wall,a,u+.22,1.23,.14,.052,.38,.07,zinc,false);
     face(p,wall,a,u,.17,.24,ww+.32,.25,.45,concrete,false);
    }
    if(front&&upper&&fl===1&&(v===2||v===3)){
     const bw=s*.56,dep=Math.min(.66,D*.09),u=-s*.06;
     face(p,wall,a,u,yy+.10,dep*.50,bw,.22,dep,trim);
     face(p,wall,a,u,yy+.63,dep*.91,bw-.08,.84,.09,v===2?balconyPane:accent,false);
     face(p,wall,a,u,yy+1.06,dep*.96,bw,.08,.12,rail,false);
    }
   }
  }
  if(v===0||v===1||v===3){
   const rh=Math.min(v===0?2.75:2.05,D*.28);
   pitched(p,mx,mz,W+.25,D+.27,H+.17,rh,pal,v===1||v===3);
   const aw=Math.min(w*.43,3.9),ad=d*.26,ax=v===1?-w*.235:w*.21,az=mz+D*.39;
   p.put(v===1?accent:trim,ax,1.52,az,aw,2.72,ad);
   pitched(p,ax,az,aw+.23,ad+.22,2.92,Math.min(.82,ad*.25),pal,v===1,Math.PI/2);
   p.put(panes[3],ax,1.58,az+ad/2+.04,aw*.41,1.14,.075,0,cube,false);
   if(v===3&&W>5&&D>5){
    const sd=D*.26,rx=Math.atan2(rh,D/2);
    for(let j=0;j<3;j++)p.put(material(0x38556b,.24,.19),mx+(j-1)*W*.16,H+.19+rh*.52,mz+D*.23,W*.14,.08,sd,0,cube,false,rx);
   }
  }else{
   flatRoof(p,mx,mz,W,D,H+.13,pal,0,false);
   const wingW=w*.28,wingD=d*.55,x=w*.35,z=d*.10,wh=f>1?step:step*.76;
   p.put(accent,x,wh/2+.13,z,wingW,wh,wingD);
   flatRoof(p,x,z,wingW,wingD,wh+.13,pal,1,false);
   p.put(panes[3],x,1.49,z+wingD/2+.04,wingW*.6,1.40,.072,0,cube,false);
  }
  // Porch at actual painted frontage, with its own fascia and timber post.
  canopy(p,mx+W*.20,mz+D*.5+.11,2.63,Math.min(2.5,W*.43),.44,pal);
 }
 function housing(p,group,o,w,d,f,pal,v,role){
  const step=3.06;
  if(role==='apartment'||role==='estate'){
   const split=role==='estate'&&w>=15&&d>=12,ww=split?w*.46:w*.90,dd=split?d*.73:d*.84;
   for(const sx of split?[-1,1]:[0]){
    const x=sx*w*.252,z=-d*.025,H=envelope(p,{x,z,w:ww,d:dd,floors:f,step,pal,v,id:o.id+(sx+1)*17,balcony:true});
    if(role==='apartment'&&v%2===0)pitched(p,x,z,ww+.12,dd+.16,H+.06,Math.min(1.6,dd*.11),pal,v===2);
    else flatRoof(p,x,z,ww,dd,H,pal,v);
    // Open-air entrance stair tower, visible from the end; vertical and horizontal structure.
    if(dd>5.5&&ww>6){const xx=x-ww*.39,zz=z-dd/2-.07,stW=Math.min(2.2,ww*.22);
     p.put(material(pal[1]),xx,H*.5,zz,stW,H,.23);
     for(let fl=0;fl<f;fl++)p.put(panes[2],xx,fl*step+step*.52,zz-.15,stW*.55,step*.57,.06,Math.PI,cube,false);
    }
   }
   return;
  }
  const baseF=Math.min(f, v===0?2:3),podH=baseF*step,baseW=w*.90,baseD=d*.90;
  envelope(p,{w:baseW,d:baseD,floors:baseF,step,pal,v,id:o.id,style:'home',balcony:false});
  if(f===baseF){flatRoof(p,0,0,baseW,baseD,podH,pal,v);return;}
  flatRoof(p,0,0,baseW,baseD,podH,pal,v,false);
  const towerW=w*(v===1?.71:v===3?.74:.84),towerD=d*(v===2?.69:.78),z=-d*.055;
  const levels=f-baseF,split=f>=9&&v!==1?Math.max(1,Math.floor(levels*.73)):levels;
  const h=envelope(p,{w:towerW,d:towerD,z,y:podH,floors:split,step,pal,v,id:o.id+9,balcony:true,base:false});
  flatRoof(p,0,z,towerW,towerD,h,pal,v,split===levels);
  if(split<levels){
   const neckW=towerW*(v===2?.78:.88),neckD=towerD*.86;
   const top=envelope(p,{w:neckW,d:neckD,z:z-d*.026,y:h,floors:levels-split,step,pal,v,id:o.id+23,balcony:true,base:false});
   flatRoof(p,0,z-d*.026,neckW,neckD,top,pal,v);
   p.put(material(pal[1]),0,top+.86,z-d*.02,Math.min(neckW*.48,8),1.0,Math.min(neckD*.45,8));
  }
  // A covered entry with steps and a clearly legible canopy.
  canopy(p,0,baseD/2+.18,3.12,Math.min(6.8,w*.56),.64,pal);
 }
 function office(p,group,o,w,d,f,pal,v,role){
  const step=role==='hotel'?3.15:3.55,baseF=Math.min(f,2),bw=w*.91,bd=d*.91;
  const glass=role!=='hotel'&&v!==2,style=glass?'glass':'civic';
  let h=envelope(p,{w:bw,d:bd,floors:baseF,step,pal,v,id:o.id,style:'civic'});
  if(f>baseF){
   flatRoof(p,0,0,bw,bd,h,pal,v,false);
   const levels=f-baseF, a=f>=15?Math.max(1,Math.round(levels*.73)):levels;
   const tw=w*(v===1?.66:.83),td=d*(v===3?.68:.83),x=v===3?-w*.045:0,z=-d*.028;
   h=envelope(p,{x,z,w:tw,d:td,y:h,floors:a,step,pal,v,id:o.id,style,base:false});
   flatRoof(p,x,z,tw,td,h,pal,v,a===levels);
   if(a<levels){
    h=envelope(p,{x:x+w*.028,z:z-d*.021,w:tw*.77,d:td*.83,y:h,floors:levels-a,step,pal,v,id:o.id+5,style,base:false});
    flatRoof(p,x+w*.028,z-d*.021,tw*.77,td*.83,h,pal,v);
   }
  }else flatRoof(p,0,0,bw,bd,h,pal,v);
  frontEntry(p,group,o,bw,bd,h,pal,v,true);
 }
 function gym(p,group,o,w,d,f,pal,v){
  const bw=w*.88,bd=d*.81,H=Math.max(5.25,3.35*f),m=material(pal[0]),accent=material(pal[1]);
  p.put(m,0,H/2,0,bw,H,bd);
  const roofRise=Math.min(3.1,bd*.16);
  pitched(p,0,0,bw+.16,bd+.16,H+.1,roofRise,pal,false);
  for(const k of [-1,1])for(let j=0;j<Math.max(3,Math.floor(bw/2.8));j++){
   const n=Math.max(3,Math.floor(bw/2.8));let x=(j+.5-n/2)*bw/n;
   p.put(panes[4],x,H*.77,k*(bd/2+.05),bw/n*.76,1.04,.08,0,cube,false);
   p.put(accent,x,H*.48,k*(bd/2+.08),.16,H*.85,.16,0,cube,false);
  }
  frontEntry(p,group,o,bw,bd,H,pal,v,true);
 }
 function institution(p,group,o,w,d,f,pal,v,role){
  const step=role==='hospital'?3.8:role==='school'||role==='campus'?3.36:3.48;
  const winged=['school','campus','hospital','civic'].includes(role)&&w>=11&&d>=12;
  if(winged){
   const bw=w*.78,bd=d*.59,x=-w*.035,z=-d*.13,H=envelope(p,{x,z,w:bw,d:bd,floors:f,step,pal,v,id:o.id,style:'civic'});
   if(role==='school'&&v===1&&f<=3)pitched(p,x,z,bw+.16,bd+.16,H+.12,Math.min(1.9,bd*.13),pal,true);
   else flatRoof(p,x,z,bw,bd,H,pal,v);
   if(role==='civic'||role==='campus'){
    const qx=x-bw*.26,qz=z+bd/2+.05,span=bw*.20;
    p.put(material(pal[3]),qx,H*.5,qz,span+.24,H,.18);
    p.put(panes[4],qx,H*.5,qz+.14,span*.82,H*.88,.09,0,cube,false);
    for(let fl=1;fl<f;fl++)p.put(rail,qx,fl*step,qz+.23,span*.85,.075,.12,0,cube,false);
    p.put(rail,qx,H*.5,qz+.23,.08,H*.90,.08,0,cube,false);
   }
   if(role==='school'||role==='campus'){
    // Teaching corridor: off-white continuous window sill and rooftop
    // stair/rainwater structures that read differently than residential.
    for(let fl=0;fl<f;fl++)p.put(material(0xc6c8bc),x,fl*step+1.0,z+bd/2+.10,bw*.95,.19,.22,0,cube,false);
   }
   const aw=role==='school'?w*.43:w*.55,ad=d*.28,ax=w*.18,az=d*.32,af=role==='hospital'?Math.min(f,2):1;
   const ah=envelope(p,{x:ax,z:az,w:aw,d:ad,floors:af,step,pal,v,id:o.id+7,style:'civic'});
   flatRoof(p,ax,az,aw,ad,ah,pal,v,false);
   canopy(p,ax,az+ad/2+.18,Math.min(3.10,ah-.18),Math.min(aw*.75,8),.51,pal,1);
   sign(group,o,ax,Math.min(ah-.40,3.0),az+ad/2+.21,Math.min(aw*.71,6.9),.47);
   // School/civic plaza and accessible entrance on a lower wing.
   p.put(concrete,-w*.24,.18,d*.28,w*.34,.18,d*.29,false);
   if(role==='school'||role==='campus'){
    p.put(material(0xb29b80,.93),-w*.27,.30,d*.26,w*.28,.05,d*.27,false);
    for(let i=0;i<3;i++)p.put(white,-w*.27+(i-1)*w*.08,.34,d*.26,.055,.018,d*.22,0,cube,false);
   }
   if(role==='hospital'){
    p.put(material(0xf1eee3),ax,ah+.45,az,.61,.12,1.8,false);
    p.put(material(0xd35542),ax,ah+.53,az,.31,.06,1.4,false);p.put(material(0xd35542),ax,ah+.53,az,1.4,.06,.31,false);
   }
  }else{
   const bw=w*.88,bd=d*.87,h=envelope(p,{w:bw,d:bd,floors:f,step,pal,v,id:o.id,style:'civic'});
   flatRoof(p,0,0,bw,bd,h,pal,v);frontEntry(p,group,o,bw,bd,h,pal,v,true);
   if(role==='bank'){
    for(const k of [-1,1])for(const j of [0,1])p.put(material(0xc4c0b5),k*bw*(.30+j*.1),h*.26,bd/2+.12,.29,h*.49,.28);
    p.put(material(0xc9c6bb),0,Math.min(h-.09,3.75),bd/2+.16,bw*.89,.30,.34);
   }
   if(role==='koban'||role==='police'||role==='post')p.put(material(signalColors[o.type]??pal[1]),0,h-.20,bd/2+.05,bw,.20,.09,0,cube,false);
   if(role==='clinic'){
    const xx=bw*.33,yy=Math.min(h-.55,2.7),z=bd/2+.10;
    p.put(white,xx,yy,z,.75,.75,.10,0,cube,false);
    p.put(material(0x4d8d73),xx,yy,z+.055,.16,.58,.055,0,cube,false);
    p.put(material(0x4d8d73),xx,yy,z+.058,.58,.16,.055,0,cube,false);
   }
  }
 }
 function retail(p,group,o,w,d,f,pal,v,role){
  const step=role==='market'||role==='arcade'?4.15:3.46,W=w*.91,D=d*.88,H=step*f;
  envelope(p,{w:W,d:D,floors:f,step,pal,v,id:o.id,style:'shop'});
  if(['dining','bakery','produce'].includes(role)&&v%2===0&&f<=2)pitched(p,0,0,W+.10,D+.10,H+.06,Math.min(1.75,D*.13),pal,v===2);
  else flatRoof(p,0,0,W,D,H,pal,v);
  const front=D/2,z=front+.07;frontEntry(p,group,o,W,D,H,pal,v,role==='market'||role==='arcade');
  const a=material(signalColors[o.type]??pal[1]);
  if(['produce','fresh','bakery','dining'].includes(role)){
   // Tiled front with striped canvas awning, bay display and lower fascia.
   const aw=Math.min(W*.91,11),n=Math.max(3,Math.floor(aw/.56));
   for(let i=0;i<n;i++)p.put(i%2?white:a,(i+.5-n/2)*aw/n,2.72,z+.21,aw/n,.13,.61,0,cube,true,.10);
   for(const k of [-1,1])p.put(material(pal[1]),k*W*.29,.82,z+.08,Math.min(1.45,W*.25),.70,.20,false);
  }
  if(role==='market'){
   p.put(a,0,Math.min(H-.22,3.78),z+.07,W*.95,.31,.15,false);
   p.put(white,0,Math.min(H-.07,3.99),z+.07,W*.95,.10,.12,false);
   if(o.type==='supermarket790')for(const k of [-1,1])p.put(a,k*(W/2+.04),Math.min(H-.3,3.65),0,.14,.45,D*.93,0,cube,false);
  }
  if(role==='arcade'){
   for(const k of [-1,1])p.put(a,k*W*.43,Math.min(H*.52,3.60),z+.09,.22,Math.min(H*.78,3.3),.16,false);
  }else if(role==='salon'){
   const xx=-W*.41;
   p.put(white,xx,1.58,z+.18,.20,.97,.20,0,cylinder,false);
   for(let k=0;k<4;k++)p.put(k%2?material(0xa64949):material(0x4a7196),xx,1.20+k*.20,z+.29,.20,.09,.06,0,cube,false,0,.27);
  }else if(role==='laundry'){
   for(const k of [-1,1])p.put(zinc,k*W*.34,1.06,z+.13,.72,.72,.08,0,cube,false);
  }
 }
 function industry(p,group,o,w,d,f,pal,v,role){
  const step=role==='fire'?3.75:role==='warehouse'||role==='factory'?4.8:3.45,H=Math.max(step*f,role==='fire'?5.8:role==='factory'?6.2:4.1);
  const W=w*.92,D=d*.90,m=material(pal[0]),accent=material(signalColors[o.type]??pal[1]),top=material(pal[2]);
  if(['water','sewage','power'].includes(role)){
   // Tanks/transformer racks are structurally different to ordinary buildings.
   const bw=w*.42,bd=d*.79,x=-w*.245;
   p.put(m,x,H/2,0,bw,H,bd);flatRoof(p,x,0,bw,bd,H,pal,v);
   if(role==='power'){
    for(let j=0;j<3;j++){
     const zz=(j-1)*d*.25,xx=w*.19;
     p.put(concrete,xx,.30,zz,w*.31,.31,d*.22,false);p.put(rail,xx,1.23,zz,w*.22,1.60,d*.13);
     for(let i=0;i<5;i++)p.put(zinc,xx+(i-2)*w*.044,2.10,zz,.24,.50,.24,0,cylinder,false);
    }
   }else{
    const r=Math.min(w*.33,d*.34);
    for(const k of [-1,1]){
     const z=k*d*.24,x=w*.24;
     p.put(concrete,x,role==='water'?1.45:0.83,z,r,role==='water'?2.65:1.45,r,0,cylinder);
     p.put(role==='water'?zinc:material(0x71877f,.58),x,role==='water'?2.91:1.59,z,r*.91,.15,r*.91,0,cylinder,false);
     if(role==='sewage')p.put(rail,x,1.82,z,r*.87,.14,.17,0,cube,false);
    }
   }
   sign(group,o,x,H-.70,bd/2+.085,Math.min(bw*.82,6),.55);return;
  }
  // Portal framed shed with independently modelled clerestory, roof ribs,
  // roll-up doors, side service office and loading canopy.
  const ann=w>=10&&d>=9,mainW=ann?W*.72:W, mainX=ann?-W*.14:0;
  p.put(m,mainX,H/2,0,mainW,H,D);
  const roofRise=Math.min(2.40,D*.13);
  if(role==='factory'||role==='warehouse'||v%2===0){
   pitched(p,mainX,0,mainW+.14,D+.18,H+.06,roofRise,pal,v===2);
  }else flatRoof(p,mainX,0,mainW,D,H,pal,v);
  const front=D/2,doorCount=Math.max(1,Math.min(5,Math.floor(mainW/3.6))),pitch=mainW/doorCount,doorH=Math.min(3.70,H-.61);
  for(let j=0;j<doorCount;j++){
   const x=mainX+(j+.5-doorCount/2)*pitch,bw=pitch*.83;
   p.put(recess,x,doorH/2+.14,front+.025,bw,doorH,.09,0,cube,false);
   p.put(role==='fire'?material(0x8b5547):zinc,x,doorH*.5+.14,front+.09,bw-.12,doorH-.13,.07,0,cube,false);
   for(let y=.34;y<doorH-.05;y+=.29)p.put(rail,x,y,front+.142,bw-.15,.037,.035,0,cube,false);
   p.put(accent,x,doorH+.35,front+.08,bw,.27,.17,0,cube,false);
  }
  for(const k of [-1,1])for(let j=0;j<Math.max(2,Math.min(9,Math.floor(D/2.8)));j++){
   const n=Math.max(2,Math.min(9,Math.floor(D/2.8))),z=(j+.5-n/2)*D/n,x=mainX+k*(mainW/2+.04);
   p.put(panes[3],x,H*.71,z,.09,Math.min(.95,H*.20),D/n*.68,0,cube,false);
   p.put(accent,x,H*.47,z+D/n*.48,.17,H*.91,.13,0,cube,false);
  }
  if(ann){
   const aw=W*.25,ad=D*.72,ax=W*.36,az=D*.08,af=Math.max(1,Math.min(f,2));
   const h=envelope(p,{x:ax,z:az,w:aw,d:ad,floors:af,step:3.2,pal,v,id:o.id,style:'civic'});
   flatRoof(p,ax,az,aw,ad,h,pal,v,false);
  }
  p.put(accent,mainX,Math.min(H-.25,doorH+.65),front+.08,Math.min(mainW*.84,12),.63,.14,0,cube,false);
  sign(group,o,mainX,Math.min(H-.25,doorH+.65),front+.16,Math.min(mainW*.80,11.7),.50);
 }
 function render(parent,o,w,d,x=0,z=0,angle=0,floors=1){
  if(w<.35||d<.35)return null;
  const outer=new T.Group();outer.name='new-architecture-840:'+o.type;
  const profile=architectureProfile840(o),role=profile.role,v=profile.variant,pal=palettes[profile.style];
  const W=Math.max(.12,w-.36),D=Math.max(.12,d-.36),f=bound(Math.round(floors||1),1,150);
  function model(detail){
   const g=new T.Group(),p=new Parts(g,detail);
   if(W<3.4||D<3.4){
    const h=f*(role==='house'?2.85:3.3);
    p.put(material(pal[0]),0,h/2,0,W,h,D);
    p.put(material(pal[2]),0,h+.10,0,W,.20,D);
    if(W>=1&&D>=1)p.put(panes[2],0,Math.min(h-.25,1.39),D/2+.025,W*.64,Math.min(h*.49,1.45),.06,0,cube,false);
   }else if(role==='house')house(p,g,o,W,D,f,pal,v);
   else if(['apartment','estate','residential'].includes(role))housing(p,g,o,W,D,f,pal,v,role);
   else if(['office','hotel'].includes(role))office(p,g,o,W,D,f,pal,v,role);
   else if(role==='gym')gym(p,g,o,W,D,f,pal,v);
   else if(['civic','hospital','clinic','police','koban','bank','post','school','campus','lesson'].includes(role))institution(p,g,o,W,D,f,pal,v,role);
   else if(['factory','warehouse','workshop','water','sewage','power','fire'].includes(role))industry(p,g,o,W,D,f,pal,v,role);
   else retail(p,g,o,W,D,f,pal,v,role);
   p.flush();
   return g;
  }
  const near=model(true);
  // Compute local footprint from actual geometry, including cladding and
  // pitched eaves. Tiny rooms and arbitrary user shapes never spill out.
  const a=new T.Box3().setFromObject(near),sx=Math.min(1,(w-.025)/(2*Math.max(Math.abs(a.min.x),Math.abs(a.max.x),.001))),sz=Math.min(1,(d-.025)/(2*Math.max(Math.abs(a.min.z),Math.abs(a.max.z),.001)));
  if(f>=4||w*d>450){
   const lod=new T.LOD();lod.addLevel(near,0);const far=model(false);lod.addLevel(far,Math.max(220,Math.min(780,f*3.2+220)),.16);outer.add(lod);
  }else outer.add(near);
  outer.scale.set(sx,1,sz);outer.position.set(x,0,z);outer.rotation.y=angle;outer.userData.architectureVersion=ARCHITECTURE_VERSION;parent.add(outer);return outer;
 }
 render.garage=(parent,o,{w,d,turn,floors,deckWidth,rampWidth,landing,step,marks})=>{
  const g=new T.Group();g.name='new-architecture-840:parkingGarage';g.rotation.y=-turn*Math.PI/2;g.userData.architectureVersion=840;parent.add(g);
  const p=new Parts(g),{style,variant}=architectureProfile840(o),pal=palettes[style],cap=material(pal[1]),edge=material(pal[3]), asphalt=material(0x5a605e,.96),laneColor=material(0xbb9e52,.71);
  const deckX=(deckWidth-w)/2,rampX=w/2-1.5;
  for(let level=0;level<floors;level++){
   const y=level*step+.155;
   if(level){
    p.put(concrete,deckX,y-.18,0,deckWidth,.34,d);
    p.put(asphalt,deckX,y-.013,0,deckWidth,.025,d,0,cube,false);
    for(const spot of marks){
     const xx=spot.x-w/2,zz=spot.z-d/2;
     if(!spot.angle)for(const k of [-1,1])p.put(white,xx+k*(spot.w/2-.045),y+.015,zz,.075,.018,spot.d-.12,0,cube,false);
     else for(const k of [-1,1])p.put(white,xx,y+.015,zz+k*(spot.d/2-.045),spot.w-.12,.018,.075,0,cube,false);
    }
   }
   const last=level===floors-1;
   for(const k of [-1,1]){
    p.put(edge,deckX,y+.19,k*(d/2-.10),deckWidth,.34,.20);
    p.put(rail,deckX,y+.88,k*(d/2-.10),deckWidth,.11,.14,0,cube,false);
    for(let i=0;i<Math.floor(deckWidth/1.3);i++){
     const xx=deckX-deckWidth/2+(i+.5)*1.3;
     p.put(cap,xx,y+.57,k*(d/2-.15),.085,.62,.22,0,cube,false);
     if(!last&&variant%2)p.put(zinc,xx,y+step*.55,k*(d/2-.14),.105,step-.55,.20,0,cube,false);
    }
   }
   for(const k of [-1,1])for(const z of [-d/2+.42,0,d/2-.42]){
    const x=deckX+k*(deckWidth/2-.34);
    if(!last)p.put(cap,x,y+step/2,z,.62,step,.61);
    p.put(laneColor,x,y+.28,z,.67,.32,.65,0,cube,false);
   }
   if(!last){
    const run=d-2*landing,dir=level%2===0?1:-1,angle=dir*Math.atan2(step,run);
    p.put(concrete,rampX,y+step/2-.16,0,rampWidth-.10,.30,Math.hypot(run,step),0,cube,true,angle);
    p.put(asphalt,rampX,y+step/2+.001,0,rampWidth-.12,.02,Math.hypot(run,step),0,cube,false,angle);
    for(const k of [-1,1])p.put(rail,rampX+k*(rampWidth/2-.12),y+step/2+.43,0,.13,.12,Math.hypot(run,step),0,cube,false,angle);
    for(const k of [-1,1])p.put(concrete,rampX,y+(k===-dir?step:0)-.15,k*(d/2-landing/2),rampWidth-.10,.30,landing);
   }
  }
  // Open facades reveal real stalls and preserve ramps. A service tower
  // occupies the outside structural stripe rather than a parking stall.
  const H=(floors-1)*step+.9;
  for(const k of [-1,1]){
   p.put(edge,-w/2+.13,H*.5,k*(d/2-.5),.26,H,1);
   p.put(cap,w/2-.15,H*.5,k*(d/2-.50),.30,H,1);
  }
  p.put(cap,deckX,step+.43,d/2-.11,Math.min(deckWidth*.72,9),.55,.20,false);
  sign(g,{type:'parkingGarage'},deckX,step+.43,d/2-.001,Math.min(deckWidth*.67,8.6),.43);
  p.flush();return g;
 };
 return render;
}

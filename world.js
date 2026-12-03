
// Reference machine dimensions in metres. Unpublished joint positions and track lengths are approximations.
const MACHINE_PROFILES=[
 {id:'SK10SR',nominal:.03,capacity:.028,width:1.00,height:2.25,shoe:.18,track:1.38,boom:1.48,arm:.85,bucket:.40,tail:.50,deck:.54,pivot:.72,front:.32,mini:true,open:true,cabW:.60,cabD:.81},
 {id:'SK35SR',nominal:.10,capacity:.10,width:1.70,height:2.51,shoe:.30,track:2.14,boom:2.35,arm:1.32,bucket:.60,tail:.85,deck:.83,pivot:1.12,front:.42,mini:true,open:false,cabW:.76,cabD:1.04},
 {id:'SK55SR',nominal:.15,capacity:.15,width:1.96,height:2.53,shoe:.40,track:2.48,boom:2.99,arm:1.69,bucket:.65,tail:1.17,deck:.91,pivot:1.24,front:.48,mini:true,open:false,cabW:.85,cabD:1.18},
 {id:'SK75SR',nominal:.25,capacity:.28,width:2.30,height:2.53,shoe:.45,track:2.85,boom:3.82,arm:1.71,bucket:.75,tail:1.29,deck:1.02,pivot:1.42,front:.55,mini:true,open:false,cabW:.93,cabD:1.36},
 {id:'SK125SR',nominal:.45,capacity:.45,width:2.49,height:2.81,shoe:.50,track:3.53,boom:4.60,arm:2.38,bucket:.85,tail:1.49,deck:1.14,pivot:1.62,front:.67,mini:false,open:false,cabW:.98,cabD:1.42},
 {id:'SK200',nominal:.70,capacity:.80,width:2.80,height:3.01,shoe:.60,track:4.17,boom:5.65,arm:2.94,bucket:1.08,tail:2.75,deck:1.35,pivot:1.85,front:.76,mini:false,open:false,cabW:1.00,cabD:1.48},
 {id:'SK330',nominal:1.20,capacity:1.40,width:3.19,height:3.30,shoe:.60,track:4.95,boom:6.50,arm:3.30,bucket:1.40,tail:3.25,deck:1.49,pivot:2.05,front:.84,mini:false,open:false,cabW:1.05,cabD:1.55}
];
// Catalog bucket/arm forces kN (SK10 arm estimate). Effective soil parameters are simulation values.
const DIG_FORCE=[[13.7,8.5],[32.2,22.4],[35.6,24.8],[60.2,39.4],[105.4,64],[143,102],[222,163]];
// Approximate operating masses (tonnes); this is a training model, not a certified lift chart.
const OPERATING_MASS=[1.15,3.8,5.5,8.0,13.1,21.2,33.0];
const GROUND_TYPES=[{name:'軟らかい土',resistance:35,weight:16},{name:'普通土',resistance:75,weight:18},{name:'締まった土',resistance:230,weight:20},{name:'硬質地盤',resistance:520,weight:22},{name:'岩盤',resistance:2600,weight:25}];
// Local geology profiles. Thickness and strength are simulation assumptions, not site survey data.
const STRATA=[
 {name:'表土',resistance:38,weight:16,tint:0xa68a6c,slope:.80,slump:.70},
 {name:'ローム層',resistance:78,weight:18,tint:0xcbab7e,slope:1.05,slump:.48},
 {name:'砂礫層',resistance:135,weight:19,tint:0xbfb3a1,slope:.92,slump:.55},
 {name:'粘土層',resistance:180,weight:20,tint:0xb78263,slope:1.5,slump:.22},
 {name:'締まった砂礫層',resistance:245,weight:22,tint:0x999b91,slope:1.22,slump:.27}
];
const CONCRETE={name:'コンクリート土間',resistance:4600,weight:24,tint:0xb7b9b8,slope:100,slump:0,paved:true,thickness:.15};
const ASPHALT={name:'アスファルト舗装',resistance:2200,weight:23,tint:0x41464a,slope:100,slump:0,paved:true,thickness:.05};
const BASECOURSE={name:'砕石路盤',resistance:155,weight:21,tint:0x9b9b90,slope:.9,slump:.55};
const LOOSE={name:'ほぐれた土・破砕材',resistance:32,weight:16,tint:0xa58d72,slope:.68,slump:.95};
const GROUND_TINTS=[0xd9bc97,0xead8bd,0xb9a48b,0x9e9386,0x909299];
// Kumamoto-inspired synthetic training profiles, not measured borehole logs.
// Regional geology: Kumamoto City groundwater overview, Forest Management Center regional geology,
// and Kumamoto Prefectural Museum Aso pyroclastic deposits. Layer depths/strengths below are simulation assumptions.
const KUMAMOTO_SOILS={
 black:{name:'黒ボク土',resistance:42,weight:13,tint:0x514238,slope:.80,slump:.65,family:[.38,0]},
 red:{name:'赤ボク・火山灰質土',resistance:95,weight:15,tint:0xa46c42,slope:1.12,slump:.37,family:[.28,0]},
 ash:{name:'未固結火砕流堆積物',resistance:155,weight:17,tint:0xb5a58a,slope:1.18,slump:.42,family:[0,.28]},
 pumice:{name:'軽石・火山礫層',resistance:120,weight:14,tint:0xc0b7a6,slope:.88,slump:.60,family:[0,.72]},
 tuff:{name:'溶結凝灰岩',resistance:2600,weight:23,tint:0x817e77,slope:100,slump:0,rock:true,family:[0,1]},
 sand:{name:'砂質土',resistance:65,weight:17,tint:0xc0a67a,slope:.70,slump:.95,family:[0,0]},
 silt:{name:'軟弱シルト・粘土',resistance:50,weight:15,tint:0x77736a,slope:.83,slump:.64,family:[.88,0]},
 clay:{name:'粘土層',resistance:165,weight:19,tint:0x92715d,slope:1.48,slump:.24,family:[1,0]},
 gravel:{name:'砂礫層',resistance:165,weight:20,tint:0xa8a197,slope:.92,slump:.55,family:[0,.80]},
 dense:{name:'密な段丘砂礫',resistance:285,weight:21,tint:0x938b7b,slope:1.22,slump:.26,family:[0,.9]},
 masa:{name:'風化花崗岩・真砂土',resistance:115,weight:18,tint:0xc49a63,slope:.87,slump:.62,family:[0,.22]},
 hard:{name:'強風化岩・硬質地盤',resistance:520,weight:22,tint:0x92816b,slope:1.65,slump:.16,family:[0,.65],entryDepth:.17},
 lava:{name:'安山岩・溶岩',resistance:3000,weight:26,tint:0x585b5b,slope:100,slump:0,rock:true,family:[0,1]},
 granite:{name:'花崗岩',resistance:3200,weight:26,tint:0x9a9790,slope:100,slump:0,rock:true,family:[0,1]},
 sediment:{name:'砂岩・頁岩',resistance:2800,weight:25,tint:0x858477,slope:100,slump:0,rock:true,family:[0,1]},
 fill:{name:'造成盛土',resistance:85,weight:18,tint:0xa69173,slope:.78,slump:.85,family:[.08,.25]}
};
const KUMAMOTO_PROFILES=[
 {name:'菊池台地型',layers:[[.45,'black'],[1.35,'red'],[3.7,'ash'],[5.8,'pumice'],[Infinity,'tuff']]},
 {name:'植木台地型',layers:[[.65,'black'],[1.8,'red'],[3.5,'pumice'],[6.4,'ash'],[Infinity,'tuff']]},
 {name:'託麻・段丘型',layers:[[.35,'black'],[1.0,'red'],[4.2,'gravel'],[7.2,'dense'],[Infinity,'ash']]},
 {name:'阿蘇草原型',layers:[[.85,'black'],[2.0,'red'],[4.4,'pumice'],[6.4,'ash'],[Infinity,'lava']]},
 {name:'阿蘇火砕流台地型',layers:[[.30,'black'],[.85,'red'],[2.2,'ash'],[3.5,'hard'],[Infinity,'tuff']]},
 {name:'熊本平野型',layers:[[.6,'fill'],[2.1,'silt'],[4.5,'sand'],[6.3,'gravel'],[Infinity,'ash']]},
 {name:'玉名・有明沿岸型',layers:[[.7,'fill'],[1.6,'sand'],[5.9,'silt'],[8.4,'clay'],[Infinity,'sand']]},
 {name:'八代沖積平野型',layers:[[.45,'fill'],[1.55,'silt'],[3.6,'sand'],[7.0,'silt'],[Infinity,'gravel']]},
 {name:'花崗岩風化山地型',layers:[[.3,'black'],[1.6,'masa'],[3.0,'hard'],[Infinity,'granite']]},
 {name:'県南堆積岩山地型',layers:[[.4,'black'],[1.0,'clay'],[2.3,'hard'],[Infinity,'sediment']]}
];
function isRock(g){return g===GROUND_TYPES[4]||g.rock===true}
function kumamotoProfile(mode){return KUMAMOTO_PROFILES[mode-8]}
function stratumAt(mode,depth,x,z){
 const d=Math.max(0,depth),profile=kumamotoProfile(mode);
 if(profile){
  const wave=.11*Math.sin(x*.36+z*.24+mode)+.08*Math.cos(z*.51-x*.21-mode);
  for(let i=0;i<profile.layers.length;i++){const [bottom,key]=profile.layers[i];if(d<bottom+wave*Math.min(2,1+i*.22))return KUMAMOTO_SOILS[key]}
 }
 if(mode===6||mode===7){const slab=mode===6?CONCRETE:ASPHALT;if(d<slab.thickness)return slab;if(d<slab.thickness+.20)return BASECOURSE;return stratumAt(5,d-slab.thickness-.20,x,z)}
 if(mode!==5)return GROUND_TYPES[mode]||GROUND_TYPES[1];
 const wave=.14*Math.sin(x*.32+z*.25)+.09*Math.cos(z*.63-x*.24);
 return STRATA[d<.40+wave*.6?0:d<1.35+wave?1:d<2.8+wave*1.8?2:d<4.5+wave*2.4?3:4];
}
function groundType(s){return stratumAt(Number(s.groundType??1),0,0,0)}
function machineWeight(s){return OPERATING_MASS[MACHINE_PROFILES.indexOf(machineProfile(s))]*9.81}
function diggingForce(s,width,armWeight=.7){
 const [bucket,arm]=DIG_FORCE[MACHINE_PROFILES.indexOf(machineProfile(s))],posture=.78+.22*(1-Math.abs(Math.cos(s.b+s.a)));
 // The arm pulls against track traction; the curl can use a larger fraction of hydraulic force.
 const hydraulic=(armWeight*arm+(1-armWeight)*bucket)*posture,traction=machineWeight(s)*(.72+.30*(1-armWeight));
 return Math.max(.1,Math.min(hydraulic,traction));
}
function entryResistance(s,width,g,alignment=1){
 // Cohesive/cemented ground requires a finite break-in force even at negligible penetration.
 const q=bucketSpec(s),tooth=q&&q.teeth>0?.80:1.38,attack=1+.32*(1-Math.max(0,Math.min(1,alignment)));
 const entryDepth=g.entryDepth??(g===GROUND_TYPES[3]?.17:g.resistance>=230?.055:g.resistance>=135?.035:.012);
 return Math.max(.05,width)*g.resistance*entryDepth*tooth*attack;
}
function soilResistance(s,width,depth,g=groundType(s),alignment=1){return entryResistance(s,width,g,alignment)+width*(g.resistance*depth+g.weight*2.5*depth*depth)}
function maxBiteDepth(s,width,armWeight=.7,g=groundType(s),alignment=1){
 if(g.paved||isRock(g))return 0;
 const f=(diggingForce(s,width,armWeight)-entryResistance(s,width,g,alignment))/Math.max(.05,width),a=g.weight*2.5;
 return f<=0?0:2*f/(g.resistance+Math.sqrt(g.resistance*g.resistance+4*a*f));
}
function cuttingResponse(s,width,armWeight,g,penetration,alignment,fill=0){
 const available=diggingForce(s,width,armWeight),entry=entryResistance(s,width,g,alignment),blocked=g.paved||isRock(g)||entry>=available;
 const bite=maxBiteDepth(s,width,armWeight,g,alignment),load=blocked?1.15:soilResistance(s,width,penetration,g,alignment)/available;
 // No arbitrary minimum speed: a too-small machine stalls at break-in pressure.
 const reserve=blocked?0:Math.max(0,1-entry/available),depthRatio=penetration/Math.max(.001,bite);
 const speed=blocked?0:Math.min(1,Math.sqrt(reserve)*Math.min(1,1/Math.max(1,depthRatio))*(1-.22*Math.min(1,fill)));
 return {available,entry,bite,load,speed,blocked};
}
function machineProfile(s){return MACHINE_PROFILES.find(p=>Math.abs(p.nominal-Number(s.capacity))<.0001)||MACHINE_PROFILES[3]}
function rig(s){const p=machineProfile(s),sc=s.scale||1;return {p,sc,B:p.boom/sc,A:p.arm/sc,Y:p.pivot/sc,Z:p.front/sc,X:(p.width*.17)/sc}}


// Common attachment silhouettes; model-specific dimensions are in metres.
// Kobelco parts catalogue: SK75/125/200 standard; SK75/135/200 slope;
// SK35/55/75/135/200 skeleton. Other sizes and pivot offsets are estimates.
const FITS=[
 [.40,.50,.48,.09,.025,.60,.36,.32,.25,.42,3,3,3],
 [.60,.72,.70,.141,.04,.95,.55,.48,.32,.596,4,3,4],
 [.65,.82,.81,.151,.045,1.20,.62,.54,.38,.688,4,3,5],
 [.75,.99,.99,.182,.05,1.50,.74,.625,.40,.836,4,3,4],
 [.913,1.13,1.10,.252,.065,1.80,.90,.738,.55,1.104,4,3,5],
 [1.15,1.35,1.30,.327,.08,2.20,1.10,.85,.65,1.175,5,3,5],
 [1.40,1.60,1.55,.40,.09,2.40,1.25,.99,.80,1.48,5,4,6]
];
const FORMS={
 0:{shell:[[.12,-.15],[.055,.04],[.065,.23],[.18,.43],[.34,.54],[.53,.55],[.69,.48],[.82,.34],[.90,.24]],rim:[[.12,-.15],[.36,-.105],[.62,.025],[.90,.24]],tip:[.24,1.055]},
 1:{shell:[[.10,-.12],[.035,.015],[.045,.16],[.12,.27],[.22,.33],[.34,.345],[.49,.31],[.63,.255],[.75,.205],[.78,.193]],rim:[[.10,-.12],[.30,-.105],[.56,.012],[.78,.193]],tip:[.177,.84]},
 2:{shell:[[.12,-.15],[.045,.05],[.07,.27],[.21,.50],[.39,.60],[.57,.59],[.73,.47],[.86,.32],[.93,.24]],rim:[[.12,-.15],[.38,-.10],[.68,.055],[.93,.24]],tip:[.24,1.08]},
 5:{shell:[[.12,-.15],[.065,.04],[.08,.23],[.22,.44],[.39,.53],[.56,.53],[.72,.44],[.86,.30],[.91,.24]],rim:[[.12,-.15],[.40,-.10],[.68,.06],[.91,.24]],tip:[.24,1.055]}
};
const CAD_BUCKET_SHELL=[[.10,.058],[-.06,.181],[-.109,.268],[-.087,.356],[.002,.489],[.057,.678],[.185,.824],[.308,.919],[.443,.953],[.581,.936],[.704,.871],[1.032,.611],[1.2268,.45666]];
// The bucket and quick-hitch tools share the stick's mounting axes. Keep
// these axes fixed for a given machine even when a bucket shell is scaled.
function toolMount(s){
 const p=machineProfile(s),f=FITS[MACHINE_PROFILES.indexOf(p)],sc=s.scale||1;
 return {y:.42170218*f[2]/1.15/sc,z:-.20827585*f[1]/1.39253/sc,gap:f[3]/sc,pin:f[4]/sc};
}
const BUCKET_CACHE=new Map();
function bucketSpec(s,att=s.att){
 const form=FORMS[att];if(!form)return null;
 const p=machineProfile(s),i=MACHINE_PROFILES.indexOf(p),f=FITS[i],sc=s.scale||1,key=p.id+':'+att+':'+sc;if(BUCKET_CACHE.has(key))return BUCKET_CACHE.get(key);
 const W=(att===1?f[5]:att===2?f[8]:att===5?f[9]:f[0])/sc;
 const D=(att===1?f[6]:f[1]*(att===2?1.04:1))/sc;
 const H=(att===1?f[7]:f[2]*(att===2?1.06:1))/sc;
 const zf=D/(att===1?.88:1.10),yf=H/(att===1?.63:.88);
 const cv=([z,y])=>[z*zf,y*yf];
 const shell=form.shell.map(cv),rim=form.rim.map(cv),lip=shell[shell.length-1],tip=[form.tip[0]*yf,att===1?lip[0]+D*.14*.68:form.tip[1]*zf];
 const gap=f[3]/sc,pin=f[4]/sc,thick=Math.max(.010,.012/sc*Math.sqrt(f[0]/.75));
 // Direction from the shell toward the open mouth, derived from the rim endpoints.
 const dy=lip[1]-rim[0][1],dz=lip[0]-rim[0][0],len=Math.hypot(dy,dz);
 const spec={att,W,D,H,shell,rim,lip,tip,gap,pin,thick,teeth:att===1?0:att===2?f[11]:att===5?f[12]:f[10],normalY:-dz/len,normalZ:dy/len};
 if(att===0||att===2){
  const zScale=D/1.39253,yScale=H/1.15;
  spec.cad=true;spec.cadZ=zScale;spec.cadY=yScale;spec.cadX=W/1.13;spec.pinHalf=Math.min(W*.43,gap/2+thick*2.2);
  spec.shell=CAD_BUCKET_SHELL.map(([z,y])=>[z*zScale,y*yScale]);spec.lip=spec.shell[spec.shell.length-1];
  spec.rim=[spec.shell[0],spec.lip];spec.tip=[.32515*yScale,1.39253*zScale];const mount=toolMount(s);spec.pin2Y=mount.y;spec.pin2Z=mount.z;
  const dy=spec.lip[1]-spec.rim[0][1],dz=spec.lip[0]-spec.rim[0][0],len=Math.hypot(dy,dz);spec.normalY=-dz/len;spec.normalZ=dy/len;
 }
 if(!spec.cad){const mount=toolMount(s);spec.pin2Y=mount.y;spec.pin2Z=mount.z;}
 BUCKET_CACHE.set(key,spec);return spec;
}


// Approximate standard-arm reference depths; modeled joint stops are calibrated to the existing geometry.
const MAX_DIG_DEPTH=[1.75,3.05,3.89,4.16,5.52,6.70,7.56],boomStops=new Map();
function machineBoomMin(s){
 const p=machineProfile(s);if(boomStops.has(p.id))return boomStops.get(p.id);
 const q=bucketSpec({...s,scale:1,att:0},0),i=MACHINE_PROFILES.indexOf(p);
 const angle=Math.asin(Math.max(-.98,Math.min(-.05,(p.arm+Math.hypot(...q.tip)-p.pivot-MAX_DIG_DEPTH[i])/p.boom)));
 boomStops.set(p.id,angle);return angle;
}
// Closed four-bar linkage: bucket pin, rocker pivot, dogbone and rocker.
// The two links retain fixed lengths for all bucket angles.
function linkGeometry(s,k=s.k){
 const {A}=rig(s),{y:pinY,z:pinZ}=toolMount(s),r=Math.hypot(pinY,pinZ);
 const P={y:0,z:A*2.470/2.9},Q={y:pinY*Math.cos(k)+pinZ*Math.sin(k),z:A-pinY*Math.sin(k)+pinZ*Math.cos(k)};
 // Scale reference bracket and fixed link proportions to the rendered pins;
 // lengths are simulator estimates, not manufacturer service dimensions.
 const reach=r+A*.43/2.9,d=Math.hypot(Q.y-P.y,Q.z-P.z),L1=reach*.698,L2=reach*.564;
 const along=(L1*L1-L2*L2+d*d)/(2*d),perp=Math.sqrt(Math.max(0,L1*L1-along*along));
 const uy=(Q.y-P.y)/d,uz=(Q.z-P.z)/d;
 // Select the crossed solution on the back of the stick, where the bucket
 // cylinder pivots. The other intersection buries the rod in the steelwork.
 const C={y:P.y+uy*along+uz*perp,z:P.z+uz*along-uy*perp};
 return {P,Q,C,L1,L2,d,valid:d<=L1+L2+1e-9&&d>=Math.abs(L1-L2)-1e-9};
}


const COURSES=[
 {name:'01 基本レバー操作',kind:'axes',seconds:90,goal:'始動・ロック解除後、４機能を両方向に操作'},
 {name:'02 バケット位置合わせ',kind:'targets',seconds:120,goal:'黄色い目標に刃先を順番に合わせる'},
 {name:'03 掘削・旋回・排土',kind:'delivery',seconds:180,goal:'前方の土を掘り、黄色枠へ排土'},
 {name:'04 水平鋤取り',kind:'grade',seconds:240,goal:'黄色枠内の盛土を緑の基準高さまで均す'},
 {name:'05 溝掘削',kind:'grade',seconds:300,goal:'黄色枠内を指定深さに掘る'},
 {name:'06 法面整形',kind:'grade',seconds:300,goal:'黄色枠内を緑の基準勾配に仕上げる'},
 {name:'07 ダンプ積込み',kind:'truck',seconds:900,goal:'最大積載量を確認し、過積載になる前に積込みOKを押す'},
 {name:'08 狭所作業',kind:'delivery',seconds:240,goal:'障害物を避けて掘削し、黄色枠へ排土'}
];
const courseUnit=v=>Math.max(0,Math.min(1,v));
function assessCourse(m,limit,exam){
 const progress=courseUnit(m.progress),accuracy=courseUnit(m.accuracy??1),time=courseUnit(1-Math.max(0,m.elapsed-limit*.55)/(limit*.45));
 const score=Math.max(0,Math.min(100,Math.round(70*progress+15*progress*accuracy+15*progress*time-8*(m.hits||0)-Math.min(15,15*(m.overcut||0)))));
 return {progress,accuracy,elapsed:m.elapsed,hits:m.hits||0,score,pass:progress>=.999&&score>=70,timeout:exam&&m.elapsed>=limit};
}

function createWorld(canvas, verify=false){
const T=THREE, scene=new T.Scene(), renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:new URLSearchParams(location.search).get('verify')==='1'}), camera=new T.PerspectiveCamera(58,1,.04,450);
renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
scene.background=new T.Color(0xb8d0e0);scene.fog=new T.FogExp2(0xb8c9d1,.007);
scene.add(new T.HemisphereLight(0xc6dfff,0x8b7863,1.10));const sun=new T.DirectionalLight(0xfff2db,3.0);sun.position.set(-18,28,12);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);Object.assign(sun.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:.5,far:80});sun.shadow.bias=-.00025;sun.shadow.normalBias=.03;scene.add(sun,sun.target);
const mat=(color,roughness=.7,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
const paint=mat(0x159d9b,.43,.23),edge=mat(0x117b79,.55,.35),steel=mat(0x343b3e,.63,.55),track=mat(0x302e29,.9,.35),shoe=mat(0x55534a,.85,.4),rubber=mat(0x15191a,.95),chrome=mat(0xcdd7dd,.20,.82),inner=mat(0x454a46,.9),seatMat=mat(0x272d30,.92),glass=new T.MeshStandardMaterial({color:0x9ab9c8,transparent:true,opacity:.14,roughness:.18,metalness:.1,depthWrite:false,side:T.DoubleSide}),screen=mat(0x193129,.5);

// Surface wear is calculated in 3D so the imported solids do not need UV maps.
function weathered(material,kind){
 material.onBeforeCompile=shader=>{
  shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vSteelPosition;').replace('#include <begin_vertex>','#include <begin_vertex>\nvSteelPosition=position;');
  const fn=`
varying vec3 vSteelPosition;
float whash(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float wnoise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(whash(i),whash(i+vec3(1,0,0)),f.x),mix(whash(i+vec3(0,1,0)),whash(i+vec3(1,1,0)),f.x),f.y),mix(mix(whash(i+vec3(0,0,1)),whash(i+vec3(1,0,1)),f.x),mix(whash(i+vec3(0,1,1)),whash(i+vec3(1,1,1)),f.x),f.y),f.z);}
`;
  shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\n'+fn);
  const color=`
vec3 wp=vSteelPosition;
float patches=wnoise(wp*5.5)*.56+wnoise(wp*22.)*.29+wnoise(wp*95.)*.15;
float grit=wnoise(wp*175.);
float streak=wnoise(wp*vec3(65.,12.,5.));
float dirt=smoothstep(.49,.75,patches);
`;
  const treatment=kind===0?`diffuseColor.rgb*=.82+.24*patches;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.105,.065),dirt*.43);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.34,.35,.33),smoothstep(.83,.98,streak)*smoothstep(.68,.86,patches)*.32);`:kind===1?`diffuseColor.rgb=mix(diffuseColor.rgb*.65,vec3(.23,.18,.13),dirt*.66);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.39,.40,.39),smoothstep(.53,.86,streak)*.43);diffuseColor.rgb*=.78+.40*grit;`:`diffuseColor.rgb*=.68+.52*patches;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.23,.155,.085),dirt*.61);`;
  shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+color+treatment).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+(dirt-.40)*.26,.18,1.);');
 };
 material.customProgramCacheKey=()=> 'earthwork-weathered-'+kind;
 return material;
}
weathered(paint,0);weathered(edge,0);weathered(steel,2);weathered(shoe,2);weathered(track,2);
const v=(x,y,z)=>new T.Vector3(x,y,z);function group(parent,x=0,y=0,z=0){const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g}function mesh(parent,geo,m,x=0,y=0,z=0,shadow=true){const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=shadow;o.receiveShadow=true;parent.add(o);return o}function box(p,m,x,y,z,w,h,d){return mesh(p,new T.BoxGeometry(w,h,d),m,x,y,z)}function cyl(p,m,x,y,z,r,h,axis='y',r2=r){const o=mesh(p,new T.CylinderGeometry(r,r2,h,16),m,x,y,z);if(axis==='x')o.rotation.z=Math.PI/2;if(axis==='z')o.rotation.x=Math.PI/2;return o}function segment(p,m,r){return mesh(p,new T.CylinderGeometry(r,r,1,12),m)}function place(o,a,b){o.position.copy(a).add(b).multiplyScalar(.5);const d=b.clone().sub(a);o.scale.y=Math.max(.001,d.length());o.quaternion.setFromUnitVectors(v(0,1,0),d.normalize())}
function extrude(p,m,points,width,x=0,y=0,z=0,bevel=.035){const sh=new T.Shape();points.forEach(([zz,yy],i)=>i?sh.lineTo(zz,yy):sh.moveTo(zz,yy));sh.closePath();const g=new T.ExtrudeGeometry(sh,{depth:width,bevelEnabled:bevel>0,bevelSize:bevel,bevelThickness:bevel,bevelSegments:2,steps:1});g.translate(0,0,-width/2);g.rotateY(-Math.PI/2);return mesh(p,g,m,x,y,z)}

// VMC Motion Technologies CET200 (Apache-2.0). Meshes are modified in coordinate,
// scale, color and attachment layout. See models/NOTICE and models/LICENSE.
const cadCache=new Map();
function cadFile(name){
 if(cadCache.has(name))return cadCache.get(name);
 const raw=atob(EARTH_CAD[name]||EARTH_CAD_DETAIL[name]),bytes=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
 const view=new DataView(bytes.buffer),len=view.getUint32(12,true),json=JSON.parse(new TextDecoder().decode(bytes.subarray(20,20+len))),binary=28+len;
 if(view.getUint32(0,true)!==0x46546c67||view.getUint32(24+len,true)!==0x004e4942)throw Error('Invalid CAD GLB '+name);
 function access(i){const a=json.accessors[i],b=json.bufferViews[a.bufferView],n={SCALAR:1,VEC2:2,VEC3:3,VEC4:4}[a.type],size={5121:1,5123:2,5125:4,5126:4}[a.componentType],offset=binary+(b.byteOffset||0)+(a.byteOffset||0),stride=b.byteStride||n*size,arr=a.componentType===5126?new Float32Array(a.count*n):new Uint32Array(a.count*n);
  for(let j=0;j<a.count;j++)for(let k=0;k<n;k++){let p=offset+j*stride+k*size;arr[j*n+k]=a.componentType===5126?view.getFloat32(p,true):a.componentType===5123?view.getUint16(p,true):a.componentType===5125?view.getUint32(p,true):view.getUint8(p)}return arr}
 const result={json,access};cadCache.set(name,result);return result;
}
function cadMesh(parent,name,index,transform,m,flip=false){
 const {json,access}=cadFile(name);for(const primitive of json.meshes[index].primitives){if(primitive.mode!==undefined&&primitive.mode!==4)continue;const data=access(primitive.attributes.POSITION),verts=new Float32Array(data.length);
 for(let i=0;i<data.length;i+=3){let p=transform(data[i],data[i+1],data[i+2]);verts.set(p,i)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(verts,3));if(primitive.indices!==undefined){let indices=access(primitive.indices);if(flip)for(let i=0;i<indices.length;i+=3){let a=indices[i];indices[i]=indices[i+1];indices[i+1]=a}g.setIndex(new T.BufferAttribute(indices,1))}
 // Transform source normals by the inverse transpose of the linear transform.
 if(primitive.attributes.NORMAL!==undefined){const origin=v(...transform(0,0,0)),x=v(...transform(1,0,0)).sub(origin),y=v(...transform(0,1,0)).sub(origin),z=v(...transform(0,0,1)).sub(origin),nm=new T.Matrix3().getNormalMatrix(new T.Matrix4().makeBasis(x,y,z)),ns=access(primitive.attributes.NORMAL);for(let i=0;i<ns.length;i+=3){let q=v(ns[i],ns[i+1],ns[i+2]).applyMatrix3(nm).normalize();ns.set([q.x,q.y,q.z],i)}g.setAttribute('normal',new T.BufferAttribute(ns,3))}else g.computeVertexNormals();g.computeBoundingSphere();mesh(parent,g,m);
 }}
function cadHierarchy(parent,name,nodeIndex,convert,material,flip=false,matrix=new T.Matrix4()){
 const {json}=cadFile(name),n=json.nodes[nodeIndex];if(/VMCLogo/.test(n.name||''))return;
 const t=n.translation||[0,0,0],r=n.rotation||[0,0,0,1],sc=n.scale||[1,1,1],local=new T.Matrix4().compose(v(...t),new T.Quaternion(...r),v(...sc)),combined=matrix.clone().multiply(local);
 if(n.mesh!==undefined)cadMesh(parent,name,n.mesh,(x,y,z)=>{const p=v(x,y,z).applyMatrix4(combined);return convert(p.x,p.y,p.z)},material(n,json.meshes[n.mesh]),flip);
 for(const i of n.children||[])cadHierarchy(parent,name,i,convert,material,flip,combined);
}
let seed=9127;function rnd(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}

// A generated outdoor environment gives metal and glazing a sky/ground reflection.
const envCanvas=document.createElement('canvas');envCanvas.width=512;envCanvas.height=256;const ec=envCanvas.getContext('2d');
const skyGrad=ec.createLinearGradient(0,0,0,256);skyGrad.addColorStop(0,'#367cb7');skyGrad.addColorStop(.28,'#70addf');skyGrad.addColorStop(.49,'#c8dce8');skyGrad.addColorStop(.51,'#b1a18a');skyGrad.addColorStop(1,'#62584c');ec.fillStyle=skyGrad;ec.fillRect(0,0,512,256);
for(let i=0;i<60;i++){let xx=rnd()*512,yy=35+rnd()*65,rr=12+rnd()*25;const g=ec.createRadialGradient(xx,yy,0,xx,yy,rr);g.addColorStop(0,'rgba(250,250,244,.25)');g.addColorStop(1,'rgba(250,250,244,0)');ec.fillStyle=g;ec.fillRect(xx-rr,yy-rr,rr*2,rr*2)}
const env=new T.CanvasTexture(envCanvas);env.colorSpace=T.SRGBColorSpace;env.mapping=T.EquirectangularReflectionMapping;const pm=new T.PMREMGenerator(renderer);const envTarget=pm.fromEquirectangular(env);scene.environment=envTarget.texture;scene.background=env;pm.dispose();
const texCanvas=document.createElement('canvas');texCanvas.width=texCanvas.height=512;const tc=texCanvas.getContext('2d');const image=tc.createImageData(512,512);let layers=[8,16,32,64].map(n=>({n,a:Array.from({length:n*n},rnd)}));function noise(l,x,y){let u=x*l.n/512,w=y*l.n/512,i=Math.floor(u),j=Math.floor(w),a=u-i,b=w-j;a=a*a*(3-2*a);b=b*b*(3-2*b);const at=(i,j)=>l.a[((j+l.n)%l.n)*l.n+(i+l.n)%l.n];return (at(i,j)*(1-a)+at(i+1,j)*a)*(1-b)+(at(i,j+1)*(1-a)+at(i+1,j+1)*a)*b}
for(let y=0;y<512;y++)for(let x=0;x<512;x++){let n=layers.reduce((v,l,i)=>v+(noise(l,x,y)-.5)*[38,24,15,8][i],0)+(rnd()-.5)*17,p=(y*512+x)*4;image.data[p]=153+n;image.data[p+1]=129+n;image.data[p+2]=99+n;image.data[p+3]=255}tc.putImageData(image,0,0);for(let i=0;i<22000;i++){let q=rnd(),n=Math.floor(70+rnd()*65);tc.fillStyle='rgba('+ (n+25)+','+(n+10)+','+n+','+(.10+rnd()*.22)+')';tc.fillRect(rnd()*512,rnd()*512,1+q*5,1+q*3)}for(let i=0;i<350;i++){tc.fillStyle='rgba(57,44,30,.18)';tc.beginPath();tc.ellipse(rnd()*512,rnd()*512,2+rnd()*5,1+rnd()*2,rnd()*6.28,0,6.28);tc.fill()}const dirt=new T.CanvasTexture(texCanvas);dirt.colorSpace=T.SRGBColorSpace;dirt.wrapS=dirt.wrapT=T.RepeatWrapping;dirt.repeat.set(72,72);dirt.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());
const terrainSize=44, subdivisions=220, step=terrainSize/subdivisions, half=terrainSize/2, stride=subdivisions+1;
const geo=new T.PlaneGeometry(terrainSize,terrainSize,subdivisions,subdivisions);geo.rotateX(-Math.PI/2);
const pos=geo.attributes.position, initial=new Float32Array(pos.count), heights=new Float32Array(pos.count), looseDepth=new Float32Array(pos.count), damage=new Float32Array(pos.count), colors=new Float32Array(pos.count*3),terrainInfo=new Float32Array(pos.count*4),looseClay=new Float32Array(pos.count),looseGravel=new Float32Array(pos.count),fracture=new Float32Array(pos.count),looseRGB=new Float32Array(pos.count*3),moistureInfo=new Float32Array(pos.count*2);let terrainMode=5;const soilClock={value:0};
const soilColor=new T.Color(), cDry=new T.Color(0xf1e6d6),cWet=new T.Color(0x74604a),cFresh=new T.Color(0xa1825d);
function layerForVertex(i,y=heights[i],mode=terrainMode){
 if(looseDepth[i]>.0001&&y>=heights[i]-looseDepth[i]-.001)return LOOSE;
 return stratumAt(mode,initial[i]-y,pos.getX(i),pos.getZ(i));
}
function familyMix(g){
 if(g.family)return g.family;
 if(g===STRATA[3]||g===GROUND_TYPES[3])return [1,0];
 if(g===STRATA[2]||g===STRATA[4]||g===BASECOURSE||isRock(g)||g.paved)return [0,1];
 return [0,0];
}
function soilRGB(g,mode=terrainMode){const v=g.tint??GROUND_TINTS[mode]??0x967b60;return [16,8,0].map(shift=>{const x=((v>>shift)&255)/255;return x<=.04045?x/12.92:Math.pow((x+.055)/1.055,2.4)})}
// Relative surface moisture, not a measured gravimetric water content.
// Sun-exposed surfaces dry faster than clay-rich soil. Accelerated training time.
function dryingRate(clay,gravel){return .0012*(1-.58*clay+.40*gravel)}
function exposedMoisture(i){const f=looseDepth[i]>.0001?[looseClay[i],looseGravel[i]]:familyMix(layerForVertex(i));return .08+Math.max(0,moistureInfo[i*2]-.08)*Math.exp(-Math.max(0,soilClock.value-moistureInfo[i*2+1])*dryingRate(...f))}
function freshMoisture(g,depth){if(g.paved||isRock(g))return .08;const [clay,gravel]=familyMix(g);return Math.min(.94,.50+.26*clay-.14*gravel+.16*(1-Math.exp(-Math.max(0,depth)*2)))}
function excavationMix(i,depth){const m=vertexMix(i),g=layerForVertex(i),fraction=1-Math.exp(-Math.max(0,depth)/.035);m[5]+= (freshMoisture(g,initial[i]-heights[i]+depth)-m[5])*fraction;return m}
function moistureTint(rgb,wet){const dry=Math.pow(1-Math.max(0,Math.min(1,wet)),1.6)*.30;return rgb.map((v,k)=>(v*(1-.26*wet))*(1-dry)+[.58,.55,.49][k]*dry)}
function vertexMix(i){
 if(looseDepth[i]>.0001)return [looseClay[i],looseGravel[i],...looseRGB.subarray(i*3,i*3+3),exposedMoisture(i)];
 const g=stratumAt(terrainMode,initial[i]-heights[i],pos.getX(i),pos.getZ(i));return [...familyMix(g),...soilRGB(g),exposedMoisture(i)];
}
function mixAt(x,z){const ix=Math.round((x+half)/step),iz=Math.round((z+half)/step);return ix>=0&&ix<=subdivisions&&iz>=0&&iz<=subdivisions?vertexMix(iz*stride+ix):[0,0]}
function paintVertex(i){
 const delta=heights[i]-initial[i],variation=.93+.07*Math.sin(i*17.17),g=layerForVertex(i);
 if(looseDepth[i]>.0001){soilColor.setRGB(looseRGB[i*3],looseRGB[i*3+1],looseRGB[i*3+2]).multiplyScalar(variation)}
 else if(terrainMode>=5){soilColor.set(g.tint??0xb99a77).multiplyScalar(variation*(delta<-.04?.9:1));if(g.paved)soilColor.multiplyScalar(1-.22*Math.min(1,damage[i]));}
 else{soilColor.set(GROUND_TINTS[terrainMode]||0xead8bd).lerp(delta<0?cWet:cFresh,Math.min(.6,Math.abs(delta)*1.3)).multiplyScalar(variation)}
 colors.set([soilColor.r,soilColor.g,soilColor.b],i*3);terrainInfo[i*4]=initial[i];terrainInfo[i*4+1]=looseDepth[i];const mix=terrainMode>=8?vertexMix(i):[looseClay[i],looseGravel[i]];terrainInfo[i*4+2]=mix[0];terrainInfo[i*4+3]=mix[1];
}
for(let i=0;i<pos.count;i++){let xx=pos.getX(i),zz=pos.getZ(i);let fade=Math.min(1,Math.max(0,(half-Math.max(Math.abs(xx),Math.abs(zz)))/3));let y=(Math.sin(xx*.38)*Math.cos(zz*.32)*.065+Math.sin(xx*1.4+zz*.7)*.012)*fade;initial[i]=heights[i]=y;pos.setY(i,y);paintVertex(i)}
geo.setAttribute('color',new T.BufferAttribute(colors,3));geo.setAttribute('terrainInfo',new T.BufferAttribute(terrainInfo,4).setUsage(T.DynamicDrawUsage));geo.setAttribute('fractureInfo',new T.BufferAttribute(fracture,1).setUsage(T.DynamicDrawUsage));geo.setAttribute('moistureInfo',new T.BufferAttribute(moistureInfo,2).setUsage(T.DynamicDrawUsage));geo.computeVertexNormals();geo.computeBoundingSphere();geo.boundingSphere.radius+=40;
const detail=dirt.clone();detail.repeat.set(terrainSize/2,terrainSize/2);detail.needsUpdate=true;
const groundMaterial=new T.MeshStandardMaterial({color:0xffffff,vertexColors:true,map:detail,bumpMap:detail,bumpScale:.027,roughness:.98});
// Excavated surfaces get their own 3-D projected texture rather than the original surface photo.
// Three independently generated, tileable height fields packed into RGB.
// Sand = fine angular grains, clay = smooth cohesive lumps, gravel = coarse polygonal stones.
const cutCanvas=document.createElement('canvas');cutCanvas.width=cutCanvas.height=256;const cutCtx=cutCanvas.getContext('2d'),cutImage=cutCtx.createImageData(256,256);
let cutSeed=81723;const cutRand=()=>{cutSeed=(Math.imul(cutSeed,1664525)+1013904223)>>>0;return cutSeed/4294967296};
const grainFields=[8,16,32,64,128].map(n=>({n,a:Array.from({length:n*n},cutRand)}));
function cutNoise(l,x,y){let u=x*l.n/256,v=y*l.n/256,i=Math.floor(u),j=Math.floor(v),a=u-i,b=v-j;a=a*a*(3-2*a);b=b*b*(3-2*b);const at=(i,j)=>l.a[((j+l.n)%l.n)*l.n+(i+l.n)%l.n];return (at(i,j)*(1-a)+at(i+1,j)*a)*(1-b)+(at(i,j+1)*(1-a)+at(i+1,j+1)*a)*b}
const pebbleN=18,pebbles=Array.from({length:pebbleN*pebbleN},()=>[.15+cutRand()*.7,.15+cutRand()*.7,cutRand(),.73+cutRand()*.42]);
function stoneField(x,y){const u=x*pebbleN/256,w=y*pebbleN/256,ix=Math.floor(u),iz=Math.floor(w);let nearest=1e9,next=1e9,shade=.5;
 for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++){const px=ix+k,pz=iz+j,q=pebbles[((pz+pebbleN)%pebbleN)*pebbleN+(px+pebbleN)%pebbleN],dx=u-px-q[0],dz=w-pz-q[1],d=(Math.abs(dx)*q[3]+Math.abs(dz)/q[3])*.64+Math.hypot(dx,dz)*.36;
 if(d<nearest){next=nearest;nearest=d;shade=q[2]}else if(d<next)next=d}
 const edge=Math.max(0,Math.min(1,(next-nearest)*7)),body=Math.max(0,1-nearest*1.1);return 34+edge*(70+shade*75+body*65);
}
for(let y=0;y<256;y++)for(let x=0;x<256;x++){const p=(y*256+x)*4,n=grainFields.map(l=>cutNoise(l,x,y)-.5),fine=(cutRand()-.5);
 cutImage.data[p]=145+36*n[0]+42*n[2]+88*n[3]+74*n[4]+fine*38;
 cutImage.data[p+1]=154+65*n[0]+64*n[1]+24*n[2]+14*n[3]+fine*8;
 cutImage.data[p+2]=stoneField(x,y)+n[3]*22+fine*12;cutImage.data[p+3]=255;
}cutCtx.putImageData(cutImage,0,0);
const cutMap=new T.CanvasTexture(cutCanvas);cutMap.colorSpace=T.NoColorSpace;cutMap.wrapS=cutMap.wrapT=T.RepeatWrapping;cutMap.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());
const looseBumps=[0,1,2].map(channel=>{const cv=document.createElement('canvas');cv.width=cv.height=256;const ctx=cv.getContext('2d'),im=ctx.createImageData(256,256);for(let i=0;i<im.data.length;i+=4){const value=cutImage.data[i+channel];im.data[i]=im.data[i+1]=im.data[i+2]=value;im.data[i+3]=255}ctx.putImageData(im,0,0);const tx=new T.CanvasTexture(cv);tx.colorSpace=T.NoColorSpace;tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(3,3);return tx});
const terrainModeUniform={value:terrainMode};
groundMaterial.customProgramCacheKey=()=> 'earthwork-soil-material-v63';
groundMaterial.onBeforeCompile=shader=>{
 shader.uniforms.cutMap={value:cutMap};shader.uniforms.terrainModeValue=terrainModeUniform;shader.uniforms.soilClock=soilClock;
 shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 terrainInfo; attribute float fractureInfo; attribute vec2 moistureInfo; varying vec2 vMoistureInfo; varying float vFracture; varying vec4 vTerrainInfo; varying vec3 vTerrainPoint;').replace('#include <begin_vertex>','#include <begin_vertex>\nvTerrainInfo=terrainInfo; vMoistureInfo=moistureInfo; vFracture=fractureInfo; vTerrainPoint=position;');
 shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>
 uniform sampler2D cutMap;
 uniform float terrainModeValue;
 uniform float soilClock;
 varying vec2 vMoistureInfo;
 varying vec4 vTerrainInfo;
 varying float vFracture;
 varying vec3 vTerrainPoint;
 vec3 soilTex(vec3 p,vec3 w,float freq){
  return texture2D(cutMap,p.yz*freq).rgb*w.x+texture2D(cutMap,p.xz*freq).rgb*w.y+texture2D(cutMap,p.xy*freq).rgb*w.z;
 }
 vec3 soilTint(float mode,float depth,vec3 p,out vec3 family,out float band,out float intact){
  family=vec3(1.0,0.0,0.0);band=0.0;intact=0.0;
  if(mode>5.5){
   float slab=mode<6.5?.15:.05;
   if(depth<slab){intact=1.0;family=vec3(0.0,0.0,1.0);return mode<6.5?vec3(.42,.43,.40):vec3(.047,.049,.052);}
   if(depth<slab+.20){family=vec3(0.0,0.0,1.0);return vec3(.26,.26,.23);}
   depth-=slab+.20;mode=5.0;
  }
  if(mode<4.5){
   if(mode<.5)return vec3(.29,.18,.093);
   if(mode<1.5)return vec3(.39,.25,.13);
   if(mode<2.5)return vec3(.32,.205,.11);
   if(mode<3.5){family=vec3(0.0,1.0,0.0);return vec3(.26,.135,.075);}
   family=vec3(0.0,0.0,1.0);return vec3(.27,.28,.29);
  }
  float wave=.14*sin(p.x*.32+p.z*.25)+.09*cos(p.z*.63-p.x*.24);
  float a=.40+wave*.6,b=1.35+wave,c=2.8+wave*1.8,d=4.5+wave*2.4;
  float f0=smoothstep(a-.025,a+.025,depth),f1=smoothstep(b-.035,b+.035,depth),f2=smoothstep(c-.035,c+.035,depth),f3=smoothstep(d-.035,d+.035,depth);
  vec3 col=mix(vec3(.24,.14,.067),vec3(.43,.275,.125),f0);
  col=mix(col,vec3(.30,.28,.23),f1);col=mix(col,vec3(.34,.17,.09),f2);col=mix(col,vec3(.26,.27,.24),f3);
  family=mix(family,vec3(0.0,0.0,1.0),f1);family=mix(family,vec3(0.0,1.0,0.0),f2);family=mix(family,vec3(0.0,0.0,1.0),f3);
  band=1.0-smoothstep(.0,.035,min(min(abs(depth-a),abs(depth-b)),min(abs(depth-c),abs(depth-d))));
  return col;
 }
 `);
 shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 float soilDepth=max(0.0,vTerrainInfo.x-vTerrainPoint.y);
 float soilRaised=max(0.0,vTerrainPoint.y-vTerrainInfo.x);
 float soilLoose=max(smoothstep(.0005,.018,vTerrainInfo.y),smoothstep(.008,.035,soilRaised));
 float soilFresh=max(smoothstep(.012,.055,soilDepth),soilLoose);
 vec3 soilRawN=abs(normalize(cross(dFdx(vTerrainPoint),dFdy(vTerrainPoint))));
 vec3 soilBlend=pow(soilRawN,vec3(4.0));soilBlend/=max(.0001,soilBlend.x+soilBlend.y+soilBlend.z);
 vec3 soilFamily;float soilBand,soilIntact;
 vec3 soilBase;
 if(terrainModeValue>=7.5){soilBase=vColor.rgb;soilFamily=vec3(max(0.0,1.0-vTerrainInfo.z-vTerrainInfo.w),vTerrainInfo.z,vTerrainInfo.w);soilBand=0.0;soilIntact=0.0;}else{soilBase=soilTint(terrainModeValue,soilDepth,vTerrainPoint,soilFamily,soilBand,soilIntact);}
 vec3 deposited=vec3(max(0.0,1.0-vTerrainInfo.z-vTerrainInfo.w),vTerrainInfo.z,vTerrainInfo.w);
 soilFamily=mix(soilFamily,deposited,soilLoose);soilFamily/=max(.001,soilFamily.x+soilFamily.y+soilFamily.z);
 vec3 soilFillTint=soilFamily.x*vec3(.39,.25,.125)+soilFamily.y*vec3(.32,.16,.083)+soilFamily.z*vec3(.33,.32,.29);
 soilBase=mix(soilBase,vColor.rgb,soilLoose);
 float dryingRate=.0012*(1.0-.58*soilFamily.y+.40*soilFamily.z);
 float wetness=clamp(.08+max(0.0,vMoistureInfo.x-.08)*exp(-max(0.0,soilClock-vMoistureInfo.y)*dryingRate),.08,.96);
 float dryDust=pow(1.0-wetness,1.6)*.30;
 float soilExposure=(1.0-soilIntact*(1.0-soilLoose));
 soilBase=mix(soilBase,mix(soilBase*(1.0-.26*wetness),vec3(.58,.55,.49),dryDust),soilExposure);
 vec3 fine=soilTex(vTerrainPoint,soilBlend,mix(2.3,1.35,soilLoose));
 vec3 coarse=soilTex(vTerrainPoint+vec3(2.83,1.72,4.17),soilBlend,.38);
 float grain=dot(fine,soilFamily),macro=dot(coarse,soilFamily);
 float textureContrast=dot(soilFamily,vec3(.86,.40,1.12));
 float stoneLight=mix(1.0,.65+fine.b*.8,soilFamily.z);
 float relief=(grain-.5)*textureContrast+(macro-.5)*mix(.30,.68,soilLoose);
 vec3 textured=soilBase*clamp(1.0+relief,.40,1.55)*stoneLight*(1.0-soilBand*.13*(1.0-soilLoose));
 float soilBlendAmount=mix(.76,1.0,soilFresh)*(1.0-soilIntact*(1.0-soilLoose));
 float fissure=smoothstep(.12,.65,vFracture)*(1.0-smoothstep(.16,.37,coarse.b))*(1.0-soilLoose);textured*=1.0-.43*fissure;diffuseColor.rgb=mix(diffuseColor.rgb,textured,soilBlendAmount);diffuseColor.rgb*=1.0-.22*fissure*(1.0-soilBlendAmount);
 float soilMicroHeight=(grain-.5)*dot(soilFamily,vec3(.009,.0035,.026))*(1.0+soilLoose*.8)+(macro-.5)*.018*soilLoose-.014*fissure;
 float soilTargetRough=clamp(dot(soilFamily,vec3(.96,.77,.92))-wetness*.12+soilLoose*.055,.63,1.0);
 `);
 shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,soilTargetRough,soilBlendAmount);');
 shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_maps>',`vec3 soilUnperturbed=normal;
 #include <normal_fragment_maps>
 vec3 soilDX=dFdx(-vViewPosition),soilDY=dFdy(-vViewPosition);
 vec3 soilR1=cross(soilDY,soilUnperturbed),soilR2=cross(soilUnperturbed,soilDX);
 float soilDet=dot(soilDX,soilR1);
 vec3 soilGrad=sign(soilDet)*(dFdx(soilMicroHeight)*soilR1+dFdy(soilMicroHeight)*soilR2);
 vec3 soilNormal=normalize(max(abs(soilDet),.0000001)*soilUnperturbed-soilGrad);
 normal=normalize(mix(normal,soilNormal,soilBlendAmount));
 `);
};
const ground=mesh(scene,geo,groundMaterial,0,0,0,false);
// Grayscale aggregate textures preserve the layer colors while giving paved ground its own finish.
function pavementTexture(concrete){
 const cv=document.createElement('canvas');cv.width=cv.height=256;const ctx=cv.getContext('2d'),im=ctx.createImageData(256,256);
 let seed=concrete?419:883;const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 for(let i=0;i<256*256;i++){let n=concrete?210+(random()-.5)*38:170+(random()-.5)*100;const j=i*4;im.data[j]=im.data[j+1]=im.data[j+2]=n;im.data[j+3]=255}ctx.putImageData(im,0,0);
 if(concrete){ctx.fillStyle='rgba(40,40,40,.45)';ctx.fillRect(0,0,2,256);ctx.fillRect(0,0,256,2)}
 else for(let i=0;i<1200;i++){ctx.fillStyle=random()>.5?'#b5b5b5':'#575757';ctx.fillRect(random()*256,random()*256,1+random()*2,1+random()*2)}
 const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(terrainSize/(concrete?3:1.2),terrainSize/(concrete?3:1.2));return tx;
}
const pavementMaps=[pavementTexture(true),pavementTexture(false)];let earthMap=detail,earthBump=detail;
function applyTerrainTexture(){const tx=terrainMode===6?pavementMaps[0]:terrainMode===7?pavementMaps[1]:earthMap;groundMaterial.map=tx;groundMaterial.bumpMap=terrainMode===6||terrainMode===7?tx:earthBump;groundMaterial.bumpScale=terrainMode===6?.004:terrainMode===7?.009:.025;groundMaterial.needsUpdate=true}
function setTerrainMode(mode){if(!Number.isInteger(mode)||mode<0||mode>17)mode=1;if(mode===terrainMode)return;terrainMode=mode;terrainModeUniform.value=mode;for(let i=0;i<heights.length;i++)paintVertex(i);geo.attributes.color.needsUpdate=true;geo.attributes.terrainInfo.needsUpdate=true;geo.attributes.fractureInfo.needsUpdate=true;geo.attributes.moistureInfo.needsUpdate=true;applyTerrainTexture()}
let photoAssetsReady=Promise.resolve(false);
if(typeof EARTH_PHOTOS!=='undefined'){
 const loader=new T.TextureLoader();
 const load=(src)=>new Promise((resolve,reject)=>loader.load(src,resolve,undefined,reject));
 photoAssetsReady=Promise.all([load(EARTH_PHOTOS.ground),load(EARTH_PHOTOS.sky)]).then(([g,sky])=>{
  g.colorSpace=T.SRGBColorSpace;g.wrapS=g.wrapT=T.RepeatWrapping;g.repeat.set(terrainSize/3.8,terrainSize/3.8);g.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
  const bump=g.clone();bump.colorSpace=T.NoColorSpace;bump.needsUpdate=true;earthMap=g;earthBump=bump;applyTerrainTexture();
  sky.colorSpace=T.SRGBColorSpace;sky.mapping=T.EquirectangularReflectionMapping;const gen=new T.PMREMGenerator(renderer);const target=gen.fromEquirectangular(sky);scene.environment=target.texture;scene.background=sky;gen.dispose();return true;
 }).catch(()=>false);
}
const outerMat=new T.MeshStandardMaterial({map:dirt,roughness:1,color:0xb5a18a});photoAssetsReady.then(ok=>{if(ok){const m=earthMap.clone();m.repeat.set(65,65);m.needsUpdate=true;outerMat.map=m;outerMat.color.set(0xb5a18a);outerMat.needsUpdate=true}});
for(const [xx,zz,ww,dd] of [[0,-101,202,158],[0,101,202,158],[-101,0,158,44],[101,0,158,44]]){const outer=mesh(scene,new T.PlaneGeometry(ww,dd),outerMat,xx,-.015,zz,false);outer.rotation.x=-Math.PI/2}
let dirty=false,lastNormals=0;const unstable=new Set();
function heightAt(xx,zz){let u=(xx+half)/step,w=(zz+half)/step;if(u<0||w<0||u>=subdivisions||w>=subdivisions)return 0;let ix=Math.floor(u),iz=Math.floor(w),dx=u-ix,dz=w-iz,i=iz*stride+ix;return (heights[i]*(1-dx)+heights[i+1]*dx)*(1-dz)+(heights[i+stride]*(1-dx)+heights[i+stride+1]*dx)*dz}
function originalAt(xx,zz){const u=(xx+half)/step,w=(zz+half)/step;if(u<0||w<0||u>=subdivisions||w>=subdivisions)return 0;const ix=Math.floor(u),iz=Math.floor(w),dx=u-ix,dz=w-iz,i=iz*stride+ix;return (initial[i]*(1-dx)+initial[i+1]*dx)*(1-dz)+(initial[i+stride]*(1-dx)+initial[i+stride+1]*dx)*dz}
function materialAt(s,x,z,y){const mode=Number(s.groundType??1),ix=Math.round((x+half)/step),iz=Math.round((z+half)/step);if(ix>=0&&ix<=subdivisions&&iz>=0&&iz<=subdivisions){const i=iz*stride+ix;if(looseDepth[i]>.0001&&y>=heights[i]-looseDepth[i]-.001)return LOOSE}return stratumAt(mode,originalAt(x,z)-y,x,z)}
let terrainTransaction=null;
function saveTerrainCell(i){if(terrainTransaction&&!terrainTransaction.has(i))terrainTransaction.set(i,[heights[i],looseDepth[i],looseClay[i],looseGravel[i],fracture[i],...looseRGB.subarray(i*3,i*3+3),moistureInfo[i*2],moistureInfo[i*2+1]])}
function crackCell(i,amount){saveTerrainCell(i);fracture[i]=Math.min(1,fracture[i]+amount);dirty=true}
function change(i,y,restoreLoose,restoreMix,sourceMix,restoreFracture,restoreMoisture){
 const old=heights[i];if(Math.abs(old-y)<1e-7&&restoreLoose===undefined&&restoreFracture===undefined)return;
 saveTerrainCell(i);if(restoreFracture!==undefined)fracture[i]=restoreFracture;else if(y>old)fracture[i]*=.4;else fracture[i]*=Math.max(.18,1-(old-y)/.12);
 const prevLoose=looseDepth[i],added=Math.max(0,y-old),priorWet=exposedMoisture(i);
 if(restoreMix){looseClay[i]=restoreMix[0];looseGravel[i]=restoreMix[1];if(restoreMix.length>=5)looseRGB.set(restoreMix.slice(2,5),i*3)}
 else if(added>0){const mix=sourceMix||vertexMix(i),total=prevLoose+added;looseClay[i]=(looseClay[i]*prevLoose+mix[0]*added)/total;looseGravel[i]=(looseGravel[i]*prevLoose+mix[1]*added)/total;const rgb=mix.length>=5?mix.slice(2,5):soilRGB(layerForVertex(i,old));for(let k=0;k<3;k++)looseRGB[i*3+k]=(looseRGB[i*3+k]*prevLoose+rgb[k]*added)/total}
 looseDepth[i]=restoreLoose===undefined?Math.max(0,prevLoose+y-old):restoreLoose;
 if(looseDepth[i]<.000001){looseClay[i]=0;looseGravel[i]=0}
 heights[i]=y;if(restoreMoisture){moistureInfo[i*2]=restoreMoisture[0];moistureInfo[i*2+1]=restoreMoisture[1]}else if(added>0){const wet=sourceMix?.[5]??freshMoisture(layerForVertex(i,old),Math.max(0,initial[i]-old));moistureInfo[i*2]=Math.max(.08,Math.min(.96,(priorWet*prevLoose+wet*added)/Math.max(1e-8,prevLoose+added)));moistureInfo[i*2+1]=soilClock.value}else if(old-y>1e-7){const g=layerForVertex(i,y);moistureInfo[i*2]=priorWet+(freshMoisture(g,Math.max(0,initial[i]-y))-priorWet)*(1-Math.exp(-(old-y)/.035));moistureInfo[i*2+1]=soilClock.value}pos.setY(i,y);paintVertex(i);dirty=true;unstable.add(i);
}
function brush(xx,zz,r,fn){let ix=Math.round((xx+half)/step),iz=Math.round((zz+half)/step),n=Math.ceil(r/step);for(let j=Math.max(1,iz-n);j<=Math.min(subdivisions-1,iz+n);j++)for(let k=Math.max(1,ix-n);k<=Math.min(subdivisions-1,ix+n);k++){let d=Math.hypot(k*step-half-xx,j*step-half-zz);if(d<r)fn(j*stride+k,1-d/r)}}
function relaxSoil(dt){
if(dt<=0)return;let batch=Array.from(unstable).slice(0,360);
for(const i of batch){unstable.delete(i);let ix=i%stride,iz=Math.floor(i/stride);if(ix<2||ix>subdivisions-2||iz<2||iz>subdivisions-2)continue;
for(const j of [i-1,i+1,i-stride,i+stride,i-stride-1,i-stride+1,i+stride-1,i+stride+1]){let d=heights[i]-heights[j],src=d>0?i:j,g=layerForVertex(src);if(g.paved||isRock(g))continue;const mix=vertexMix(src),isLoose=looseDepth[src]>.0001,slope=isLoose?.69+.31*mix[0]+.13*mix[1]:(g.slope??.66),slump=isLoose?1-.65*mix[0]-.18*mix[1]:(g.slump??1),maxSlope=step*(Math.abs(j-i)>1&&Math.abs(j-i)!==stride?Math.SQRT2:1)*slope*(isLoose?1:1.65);if(Math.abs(d)>maxSlope+.004){let move=(Math.abs(d)-maxSlope)*Math.min(.18,dt*(isLoose?4.0:.55)*slump)*Math.sign(d);change(i,heights[i]-move,undefined,undefined,mix);change(j,heights[j]+move,undefined,undefined,mix)}}}}
function refreshTerrain(){if(!dirty)return;pos.needsUpdate=true;geo.attributes.color.needsUpdate=true;geo.attributes.terrainInfo.needsUpdate=true;geo.attributes.fractureInfo.needsUpdate=true;geo.attributes.moistureInfo.needsUpdate=true;let now=performance.now();if(now-lastNormals>80){geo.computeVertexNormals();lastNormals=now;dirty=false}}

const earth=mat(0x8f785a,1),grass=mat(0x68764b,1),pine=mat(0x405a38,1),bark=mat(0x6a5440,1),stone=mat(0x77766a,1);
const gravel=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),stone,700),dummy=new T.Object3D();for(let i=0;i<700;i++){let xx=(rnd()-.5)*42,zz=(rnd()-.5)*42;if(Math.abs(xx)<5&&Math.abs(zz)<7)xx+=xx<0?-5:5;let r=.012+rnd()*.047;dummy.position.set(xx,heightAt(xx,zz)+r*.15,zz);dummy.scale.set(r,r*.55,r*.8);dummy.rotation.set(rnd()*3,rnd()*6,rnd()*3);dummy.updateMatrix();gravel.setMatrixAt(i,dummy.matrix);gravel.setColorAt(i,new T.Color().setHSL(.10,.14,.30+rnd()*.22))}gravel.instanceMatrix.needsUpdate=true;scene.add(gravel);

const farScenery=group(scene);for(let i=0;i<26;i++){const angle=i/26*6.283,rad=65+rnd()*33;let hill=mesh(farScenery,new T.IcosahedronGeometry(1,2),i%3?grass:earth,Math.sin(angle)*rad,-3,Math.cos(angle)*rad,false);hill.scale.set(18+rnd()*20,6+rnd()*13,14+rnd()*20)}
for(let i=0;i<64;i++){const angle=rnd()*6.28,rad=28+rnd()*48,xx=Math.sin(angle)*rad,zz=Math.cos(angle)*rad,h=2.5+rnd()*3;const tree=group(farScenery,xx,0,zz);cyl(tree,bark,0,h*.28,0,.12,h*.56);for(let j=0;j<5;j++){let crown=mesh(tree,new T.IcosahedronGeometry(1,1),pine,(rnd()-.5)*h*.24,h*(.55+j*.105),(rnd()-.5)*h*.24,false);crown.scale.set(h*(.29-j*.033),h*.24,h*(.26-j*.026));crown.rotation.y=rnd()*6.28}}
photoAssetsReady.then(ok=>{if(ok)farScenery.visible=false});
for(let i=0;i<8;i++){let xx=15+rnd()*14,zz=-12+rnd()*30;let pile=mesh(scene,new T.IcosahedronGeometry(1,2),earth,xx,-.24,zz);pile.scale.set(2+rnd()*2,1+rnd()*1.2,2+rnd()*2)}
for(let i=0;i<26;i++){let xx=-14,zz=-23+i*1.8;box(scene,steel,xx,.65,zz,.08,1.3,.08);if(i<25){box(scene,edge,xx,.96,zz+.9,.055,.10,1.8);box(scene,edge,xx,.48,zz+.9,.055,.10,1.8)}}
const orange=mat(0xe86b22,.65),white=mat(0xe5e1d6,.7);for(let i=0;i<6;i++){const cone=group(scene,-5+i*2,0,12);box(cone,rubber,0,.035,0,.42,.07,.42);cyl(cone,orange,0,.25,0,.035,.43,'y',.16);cyl(cone,white,0,.29,0,.075,.09,'y',.10)}
const base=group(scene),upper=group(base),cab=group(upper,-.59,1.58,.08),undercarriage=group(base),housing=group(upper),trackGroups=[];
box(undercarriage,steel,0,.46,0,1.25,.39,2.3);cyl(undercarriage,steel,0,.83,0,.70,.20);
for(const side of [-1,1]){const tg=group(base,side*.83,0,0);trackGroups.push(tg);extrude(tg,track,[[-1.48,.31],[-1.25,.09],[1.25,.09],[1.48,.31],[1.48,.49],[1.25,.70],[-1.25,.70],[-1.48,.49]],.54,0,0,0,.025);for(let j=0;j<6;j++){cyl(tg,shoe,0,.28,-1.12+j*.45,.22,.48,'x');cyl(tg,steel,side*.265,.28,-1.12+j*.45,.095,.035,'x')}for(let j=0;j<16;j++){const zz=-1.27+j*.17;box(tg,shoe,0,.73,zz,.63,.065,.145);box(tg,shoe,0,.065,zz,.63,.065,.145)}for(const end of [-1,1])for(let j=0;j<6;j++){let t=-Math.PI/2+j*Math.PI/5;const o=box(tg,shoe,0,.40+Math.sin(t)*.34,end*(1.24+Math.cos(t)*.26),.63,.065,.16);o.rotation.x=end*(Math.PI/2-t)}}
extrude(housing,paint,[[-1.43,1.02],[-1.55,1.23],[-1.55,1.59],[-1.46,1.72],[-1.31,1.80],[-.55,1.82],[-.50,1.05]],1.92,0,0,0,.065);
extrude(housing,paint,[[-.61,1.04],[-.61,1.72],[.34,1.72],[.60,1.51],[.63,1.04]],.83,.53,0,0,.045);
box(housing,steel,-.60,1.13,.02,.76,.22,1.18);for(let i=0;i<3;i++)box(housing,shoe,-1.00,1.05+i*.12,.48-i*.20,.24,.05,.22);
for(let i=0;i<3;i++)box(housing,rubber,.98,1.63,-.75+i*.22,.018,.022,.15);
const panelLine=mat(0x164b4b,.8);box(housing,panelLine,.976,1.44,-.49,.013,.45,.018);box(housing,panelLine,.976,1.18,-.75,.013,.015,.53);
for(const xx of [-.69,.69]){box(housing,steel,xx,1.43,-1.55,.21,.13,.035);box(housing,mat(0xb64423,.35),xx,1.43,-1.574,.15,.08,.015)}

box(housing,steel,0,1.01,-.35,1.98,.12,2.1);box(housing,paint,.61,1.91,-.60,.67,.22,1.30);box(housing,steel,.62,2.04,-.67,.58,.025,.62);for(let i=0;i<9;i++)box(housing,rubber,.965,1.43,-1.14+i*.10,.022,.20,.035);box(housing,steel,.97,1.23,-.24,.025,.09,.35);cyl(housing,steel,.68,2.12,-1.15,.055,.28);box(housing,edge,.37,1.47,.52,.55,.70,.64);
const miniBody=group(upper),bladeGroup=group(base),canopy=group(cab),cabShell=group(cab);extrude(miniBody,paint,[[-.80,.03],[-.88,.18],[-.82,.48],[-.65,.58],[-.19,.58],[-.12,.10]],.82,0,0,0,.05);box(miniBody,edge,.28,.31,.08,.36,.52,.55);box(miniBody,steel,0,.04,.04,.82,.10,1.35);for(let i=0;i<6;i++)box(miniBody,rubber,.425,.31,-.65+i*.07,.012,.14,.027);box(bladeGroup,paint,0,.22,0,1,.40,.13);box(bladeGroup,steel,0,.037,.07,1,.075,.10);for(const xx of [-.25,.25])box(bladeGroup,steel,xx,.19,-.25,.09,.12,.50);box(cab,inner,0,.03,0,.91,.12,1.36);box(cab,steel,0,1.16,-.02,.98,.11,1.42);box(cab,steel,0,1.09,.02,.92,.045,1.32);
for(const xx of [-.43,.43])for(const zz of [-.61,.61])box(cabShell,steel,xx,.60,zz,.075,1.1,.075);
for(const xx of [-.43,.43]){box(cabShell,steel,xx,.14,0,.065,.09,1.25);box(cabShell,steel,xx,1.06,0,.065,.06,1.25);box(cabShell,glass,xx,.60,0,.012,.91,1.16)}
box(cabShell,glass,0,.60,.61,.82,.91,.012);box(cabShell,glass,0,.60,-.61,.82,.91,.012);box(cabShell,steel,0,.22,.61,.84,.06,.065);box(cabShell,rubber,-.43,.60,.36,.022,.91,.032);box(cabShell,steel,-.44,.54,.05,.035,.04,.17);// Park the front wiper against the outside lower window edge.
const wiperPivot=cyl(cabShell,steel,-.31,.27,.64,.018,.018,'z');
const wiper=segment(cabShell,rubber,.005);place(wiper,v(-.31,.27,.646),v(.03,.30,.646));
const blade=segment(cabShell,rubber,.007);place(blade,v(-.12,.305,.65),v(.33,.345,.65));for(const xx of [-.43,.43])for(const zz of [-.56,.56])box(canopy,steel,xx,.59,zz,.052,1.09,.052);for(let i=0;i<5;i++)box(cab,rubber,0,.087,.10+i*.065,.42,.012,.021);
box(cab,seatMat,-.04,.23,-.13,.51,.18,.54);const back=box(cab,seatMat,-.04,.54,-.39,.49,.56,.13);back.rotation.x=-.10;box(cab,seatMat,-.04,.84,-.43,.31,.18,.13);
for(const xx of [-.30,.29]){box(cab,inner,xx,.30,.03,.16,.34,.53);box(cab,seatMat,xx,.50,-.09,.16,.08,.36);cyl(cab,rubber,xx,.57,.20,.045,.16);box(cab,rubber,xx,.67,.20,.10,.12,.085)}
for(const xx of [-.09,.10]){box(cab,steel,xx,.09,.45,.12,.055,.24);cyl(cab,steel,xx,.24,.49,.018,.28);box(cab,rubber,xx,.39,.49,.075,.09,.055)}
const monitor=group(cab,.36,.55,.62);monitor.rotation.y=-.22;monitor.scale.setScalar(.76);box(monitor,steel,0,0,0,.25,.20,.06);const displayCanvas=document.createElement('canvas');displayCanvas.width=256;displayCanvas.height=192;const dc=displayCanvas.getContext('2d'),displayTex=new T.CanvasTexture(displayCanvas);displayTex.colorSpace=T.SRGBColorSpace;displayTex.repeat.x=-1;displayTex.offset.x=1;const monitorFace=box(monitor,new T.MeshBasicMaterial({map:displayTex}),0,0,-.034,.22,.16,.006);let lastDisplay='';
const mirrorArm=segment(cab,steel,.018);place(mirrorArm,v(.43,.92,.52),v(.65,.96,.66));box(cab,steel,.65,.96,.66,.15,.20,.045);box(cab,chrome,.65,.96,.63,.12,.17,.015);

// Independent cab and upper-frame assemblies imported from the original CAD.
const cabCad=group(cab),bodyCad=group(upper),trackCad=group(base);
const srcRoot=new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion(-Math.SQRT1_2,0,0,Math.SQRT1_2));
const cadCabConvert=(x,y,z)=>[(z+.90)*.91,(y-.20)*1.22/1.81,(x-.235)*1.36/2.17];
const cabFrameMat=mat(0x232a2b,.48,.22),cabPlastic=mat(0x353a3c,.82),cabSeat=mat(0x303235,.94);
const materialCab=n=>n.name?.startsWith('Window')?glass:n.mesh===8?chrome:n.mesh<=1?cabFrameMat:n.mesh===11||n.mesh===12?cabSeat:cabPlastic;
cadHierarchy(cabCad,'upper_structure',39,cadCabConvert,materialCab,true,srcRoot);
const legacyCabParts=cab.children.filter(o=>o!==cabCad&&o!==monitor);
const cadWiper=segment(cabCad,rubber,.005);place(cadWiper,v(-.29,.22,.67),v(.08,.27,.67));
const cadWiperBlade=segment(cabCad,rubber,.006);place(cadWiperBlade,v(-.10,.27,.67),v(.32,.31,.67));
function disposeChildren(g){for(const o of [...g.children]){g.remove(o);o.traverse(m=>{if(m.geometry)m.geometry.dispose()})}}
function buildUpperCAD(p,sc,X,Y,Z){
 disposeChildren(bodyCad);
 if(p.open)return;
 const bodyW=p.width/sc,deck=p.deck/sc,tail=p.tail/sc,front=Math.max(p.cabD*.55+.08,p.track*.40)/sc;
 const cv=(x,y,z)=>[X+z*(z<0?(X+bodyW/2)/1.40:(bodyW/2-X)/1.25),deck+y*(Y-deck)/.83,Z+(x-.18)*(x<.18?(tail+Z)/3.065:(front-Z)/1.14)];
 const material=n=>n.mesh===23||n.mesh===30||n.mesh===34?paint:n.mesh===37||n.mesh===38||n.mesh===39?chrome:n.mesh===40||n.mesh===41?edge:n.mesh===8?chrome:steel;
 for(const id of [47,51,63,69])cadHierarchy(bodyCad,'upper_structure',id,cv,material,true,srcRoot);
 // Service panels, lower access tread and work lights on the CAD shell.
 const wx=bodyW/2-.012,tailZ=-tail*.60,hood=deck+(Y-deck)*1.56;
 for(let i=0;i<8;i++)box(bodyCad,rubber,wx,hood-.12,tailZ-i*.040/sc,.013,.12/sc,.017/sc);
 for(const side of [-1,1]){const x=side*(bodyW*.36),z=-tail+.015;box(bodyCad,steel,x,deck+.19/sc,z,.11/sc,.075/sc,.03/sc);box(bodyCad,mat(0x8c2e15,.34),x,deck+.19/sc,z-.018/sc,.08/sc,.05/sc,.012/sc)}
}
const trackTemplates=[];
function partTemplate(name,index,m){const g=new T.Group();cadMesh(g,name,index,(x,y,z)=>[-y,z,x],m,true);return g.children}
for(let i=0;i<4;i++)trackTemplates.push(...partTemplate('track_shoelink',i,i===3?shoe:steel));
const idlerTemplate=partTemplate('idler',0,steel),sprocketTemplate=partTemplate('sprocket',0,steel),rollerTemplate=partTemplate('roller',0,steel);
let chainSets=[],trackPhase=0,lastTrackX=null,lastTrackZ=null;
function buildTrackCAD(p,sc){
 // Keep CAD template geometries shared; never dispose an instanced template.
 trackCad.clear();chainSets=[];trackPhase=0;lastTrackX=lastTrackZ=null;
 const L=p.track/sc,shoeW=p.shoe/sc,r=Math.min(.36/sc,L*.19),straight=L-2*r,loop=2*straight+2*Math.PI*r,n=Math.max(26,Math.round(loop/(p.nominal<=.15?.13/sc:.22/sc))),pitch=loop/n;
 for(const side of [-1,1]){
  const xx=side*(p.width-p.shoe)/2/sc,instances=[];
  for(const template of trackTemplates){const inst=new T.InstancedMesh(template.geometry,template.material,n);inst.castShadow=true;inst.receiveShadow=true;inst.frustumCulled=false;trackCad.add(inst);instances.push(inst)}
  const wheels=(list,z,y,scale)=>{for(const m of list){const o=mesh(trackCad,m.geometry,m.material,xx,y,z);o.scale.set(shoeW/.60,scale,scale);o.castShadow=true}}
  wheels(idlerTemplate,straight/2,r,r/.2894);wheels(sprocketTemplate,-straight/2,r,r/.32);
  for(let i=0;i<Math.max(3,Math.round(p.track/.42));i++){const count=Math.max(3,Math.round(p.track/.42));wheels(rollerTemplate,-straight/2+(i+.5)*straight/count,r*.37,r*.42/.063)}
  chainSets.push({xx,r,straight,loop,n,pitch,shoeW,instances});
 }
}
const linkDummy=new T.Object3D();
function trackPose(set,d){
 const {r,straight,loop}=set;d=((d%loop)+loop)%loop;
 if(d<straight)return [2*r,-straight/2+d,0];
 d-=straight;if(d<Math.PI*r){let a=d/r;return [r+r*Math.cos(a),straight/2+r*Math.sin(a),a]}
 d-=Math.PI*r;if(d<straight)return [0,straight/2-d,Math.PI];
 d-=straight;let a=d/r;return [r-r*Math.cos(a),-straight/2-r*Math.sin(a),Math.PI+a];
}
function updateTrackCAD(s){
 if(lastTrackX!==null){const dx=s.x-lastTrackX,dz=s.z-lastTrackZ;trackPhase+=(dx*Math.sin(s.yaw)+dz*Math.cos(s.yaw))/s.scale}
 lastTrackX=s.x;lastTrackZ=s.z;
 for(const set of chainSets)for(let i=0;i<set.n;i++){
  const [y,z,angle]=trackPose(set,i*set.pitch+trackPhase);
  linkDummy.position.set(set.xx,y+.042,z);linkDummy.rotation.set(angle,0,0);linkDummy.scale.set(set.shoeW/.60,Math.max(.4,set.r/.32),set.pitch/.24);linkDummy.updateMatrix();
  for(const inst of set.instances)inst.setMatrixAt(i,linkDummy.matrix);
 }
 for(const set of chainSets)for(const inst of set.instances)inst.instanceMatrix.needsUpdate=true;
}
const boom=group(upper,.38,1.45,.55),arm=group(boom,0,0,2.25),tool=group(arm,0,0,1.65),boomVisual=group(boom),armVisual=group(arm);
extrude(boomVisual,paint,[[0,-.16],[.22,-.20],[.48,-.18],[.79,-.06],[1.13,.075],[1.38,.09],[1.78,-.035],[2.12,-.115],[2.25,-.10],[2.25,.13],[2.09,.20],[1.77,.31],[1.43,.46],[1.19,.45],[.92,.36],[.53,.24],[.20,.18],[0,.17]],.30,0,0,0,.035);
extrude(armVisual,paint,[[-.19,.07],[-.10,-.13],[.10,-.19],[.49,-.155],[1.17,-.105],[1.50,-.10],[1.65,-.075],[1.68,.055],[1.52,.105],[.85,.14],[.33,.24],[.05,.26],[-.14,.21]],.23,0,0,0,.023);
for(const g of [boom,arm,tool]){const piv=group(g);cyl(piv,steel,0,0,0,.075,.30,'x');for(const side of [-1,1])cyl(piv,chrome,side*.155,0,0,.047,.018,'x')}
// Replace the simplified boom/arm steelwork with actual CAD solids.
const cadBoom=group(boom),cadArm=group(arm);
const cadAngle=Math.atan2(3.19445,4.71397),cadCos=Math.cos(cadAngle),cadSin=Math.sin(cadAngle),cadBoomLen=Math.hypot(4.71397,3.19445);
const mapBoom=(x,y,z)=>[-y,(z*cadCos-x*cadSin),(x*cadCos+z*cadSin)];
const mapArm=(x,y,z)=>[-y,x,-z];
for(let i=0;i<=8;i++)cadMesh(cadBoom,'boom',i,mapBoom,i<2?steel:i===2?paint:steel,true);
for(let i=0;i<3;i++)cadMesh(cadArm,'arm',i,mapArm,i<2?steel:paint,true);
boomVisual.children[0].visible=false;armVisual.children[0].visible=false;
// Build a compact contact envelope from the same steel meshes we render,
// including the curved boom, stick ends and pin bosses.
function steelSlices(group){
 const bins=new Map(),spacing=.18;
 const directions=[[0,-1],[0,1],[-1,0],[1,0],[-1,-1],[1,-1]];
 for(const child of group.children){
  const pos=child.geometry?.attributes.position;if(!pos)continue;
  for(let i=0;i<pos.count;i++){
   const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i),key=Math.floor(z/spacing);
   let bin=bins.get(key);if(!bin){bin={extrema:[],min:null,max:null};bins.set(key,bin)}
   for(let j=0;j<directions.length;j++){
    const [dx,dy]=directions[j],q=bin.extrema[j];
    if(!q||x*dx+y*dy>q[0]*dx+q[1]*dy)bin.extrema[j]=[x,y,z];
   }
   if(!bin.min||z<bin.min[2])bin.min=[x,y,z];
   if(!bin.max||z>bin.max[2])bin.max=[x,y,z];
  }
 }
 return [...bins.values()].map(({extrema,min,max})=>[...new Map([...extrema,min,max].map(q=>[q.join(','),q])).values()]);
}
const boomSteel=steelSlices(cadBoom),armSteel=steelSlices(cadArm);

const cadUnder=group(base);for(let i=0;i<2;i++)cadMesh(cadUnder,'track_frame',i,(x,y,z)=>[-y,z,x],steel,true);
function cylinder(parent,r){return [segment(parent,steel,r),segment(parent,chrome,r*.52)]}

// Hydraulic ram model: fixed barrel, independent piston rod, end-eye and gland.
function realisticRam(parent,r){
 const g=group(parent),body=segment(g,paint,r),rod=segment(g,chrome,r*.53),gland=segment(g,steel,r*1.045),baseEye=group(g),rodEye=group(g);
 for(const [eye,rr] of [[baseEye,r*.81],[rodEye,r*.60]]){cyl(eye,paint,0,0,0,rr,r*1.5,'x');cyl(eye,steel,0,0,0,rr*.55,r*1.68,'x');for(const x of [-1,1])cyl(eye,chrome,x*r*.87,0,0,rr*.38,r*.13,'x')}
 const ports=[];for(let i=0;i<2;i++){const p=group(g);cyl(p,steel,0,0,0,r*.22,r*.9,'x');ports.push(p)}
 return {body,rod,gland,baseEye,rodEye,ports,r};
}
function placeRam(r,a,b,fixed){
 const d=b.clone().sub(a),len=d.length(),axis=d.normalize(),bar=Math.min(fixed,Math.max(.02,len-r.r*.8)),end=a.clone().addScaledVector(axis,bar);
 place(r.body,a,end);place(r.gland,end.clone().addScaledVector(axis,-r.r*.30),end.clone().addScaledVector(axis,r.r*.10));place(r.rod,end,b);
 r.baseEye.position.copy(a);r.rodEye.position.copy(b);
 r.ports[0].position.copy(a).addScaledVector(axis,bar*.17);r.ports[1].position.copy(a).addScaledVector(axis,bar*.88);
}
const lift=realisticRam(upper,.087),stickCylinder=realisticRam(boom,.067),bucketCylinder=realisticRam(arm,.052);
const boomRodPin=group(boom),singleBasePin=group(upper);
const boomRodAxle=cyl(boomRodPin,steel,0,0,0,.05,.56,'x'),singleBaseAxle=cyl(singleBasePin,steel,0,0,0,.05,.32,'x');
for(const x of [-.14,.14])cyl(singleBasePin,paint,x,0,0,.085,.055,'x');
const liftTwin=realisticRam(upper,.087);
// Pin plates have actual bores centered on the joint axes, not cylinder
// meshes pretending to be the pair of linkage plates.
function boredPlate(parent,material,centres,width,r,hole,support=[]){
 const candidates=[...support];
 for(const [z,y] of centres)for(let i=0;i<16;i++){const t=i*Math.PI/8;candidates.push([z+r*Math.cos(t),y+r*Math.sin(t)])}
 const cross=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),sorted=candidates.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
 function edge(inOrder){const a=[];for(const pt of inOrder){while(a.length>1&&cross(a.at(-2),a.at(-1),pt)<=0)a.pop();a.push(pt)}a.pop();return a}
 const outer=[...edge(sorted),...edge([...sorted].reverse())],sh=new T.Shape();
 outer.forEach(([z,y],i)=>i?sh.lineTo(z,y):sh.moveTo(z,y));sh.closePath();
 for(const [z,y] of centres){const p=new T.Path();p.absarc(z,y,hole,0,Math.PI*2,true);sh.holes.push(p)}
 const geo=new T.ExtrudeGeometry(sh,{depth:width,bevelEnabled:false,curveSegments:12});geo.translate(0,0,-width/2);geo.rotateY(-Math.PI/2);
 return mesh(parent,geo,material);
}
function clearLinkGroup(parent){
 for(const child of [...parent.children]){child.traverse(o=>o.geometry?.dispose());parent.remove(child)}
}
const rockerGroup=group(arm),dogGroup=group(arm),linkPins=[group(arm),group(arm),group(arm)];
let linkageKey='';
function updateLinkage(s,link){
 const {p,sc}=rig(s),m=toolMount(s),q=bucketSpec(s),key=p.id+':'+s.att;
 if(key!==linkageKey){
  linkageKey=key;
  for(const g of [rockerGroup,dogGroup,...linkPins])clearLinkGroup(g);
  const armHalf=.135*p.width/2.8/sc,thick=Math.max(.018,m.pin*.46),hole=m.pin*.52,r=m.pin*.94;
  const rockerOffset=armHalf+thick*.49,dogOffset=Math.max(hole,q?.cad?q.pinHalf-thick*.53:m.gap*.5+thick*.45);
  for(const side of [-1,1]){
   boredPlate(rockerGroup,paint,[[0,0],[link.L1,0]],thick,r,hole).position.x=side*rockerOffset;
   boredPlate(dogGroup,steel,[[0,0],[link.L2,0]],thick,r,hole).position.x=side*dogOffset;
  }
  // The H-link cross member ties the two dogbone ears together.
  cyl(dogGroup,steel,0,0,link.L2*.53,r*.73,dogOffset*2,'x');
  for(const [i,half] of [[0,rockerOffset],[1,Math.max(rockerOffset,dogOffset)],[2,dogOffset]]){
   cyl(linkPins[i],steel,0,0,0,m.pin*.50,half*2+thick*1.55,'x');
   for(const side of [-1,1])cyl(linkPins[i],chrome,side*(half+thick*.66),0,0,m.pin*.58,thick*.30,'x');
  }
 }
 const {P,C,Q}=link;
 for(const [g,A,B] of [[rockerGroup,P,C],[dogGroup,C,Q]]){g.position.set(0,A.y,A.z);g.rotation.x=-Math.atan2(B.y-A.y,B.z-A.z)}
 [P,C,Q].forEach((p,i)=>linkPins[i].position.set(0,p.y,p.z));
}
function rotateYZ(y,z,angle){return [y*Math.cos(angle)+z*Math.sin(angle),-y*Math.sin(angle)+z*Math.cos(angle)]}
function ramEnds(s,b=s.b,a=s.a,k=s.k){
 const {B,A,X,Y,Z}=rig(s);
 const {p,sc}=rig(s),bs=B/cadBoomLen,rodPin=mapBoom(1.396,0,2.174),[by,bz]=rotateYZ(rodPin[1]*bs,rodPin[2]*bs,b),link=linkGeometry(s,k);
 const deck=p.deck/sc,front=Math.max(p.cabD*.55+.08,p.track*.40)/sc,baseY=deck+.205*(Y-deck)/.83,baseZ=Z+(.875-.18)*(front-Z)/1.14;
 const [ay,az]=rotateYZ(.06487877*A/2.9,-.70467388*A/2.9,a);
 const stickAnchor=mapBoom(1.59067467,0,2.91902233),bScale=B/cadBoomLen;
 return {liftA:[X,baseY,baseZ],liftB:[X,Y+by,Z+bz],stickA:[0,stickAnchor[1]*bScale,stickAnchor[2]*bScale],stickB:[0,ay,B+az],bucketA:[0,.55771668*A/2.9,.26373561*A/2.9],bucketB:[0,link.C.y,link.C.z],link};
}
const ramLengths=new Map();
function minRamLengths(s){
 const key=machineProfile(s).id;if(ramLengths.has(key))return ramLengths.get(key);
 const mins=[Infinity,Infinity,Infinity];for(let b=machineBoomMin(s);b<=1.381;b+=.025){let e=ramEnds(s,b,-1.2,-.5);mins[0]=Math.min(mins[0],Math.hypot(...e.liftA.map((x,i)=>x-e.liftB[i])))}
 for(let a=-2.4;a<=-.149;a+=.025){let e=ramEnds(s,.5,a,-.5);mins[1]=Math.min(mins[1],Math.hypot(...e.stickA.map((x,i)=>x-e.stickB[i])))}
 for(let k=-1.8;k<=.651;k+=.025){let e=ramEnds(s,.5,-1.2,k);mins[2]=Math.min(mins[2],Math.hypot(...e.bucketA.map((x,i)=>x-e.bucketB[i])))}
 const result=mins.map(x=>x*.82);ramLengths.set(key,result);return result;
}
function updateRams(s){
 const {p,X}=rig(s),e=ramEnds(s),lengths=minRamLengths(s),{P,Q,C}=e.link;
 const twin=p.nominal>=.45,sc=s.scale||1,bodyW=p.width/sc,spacing=.30*bodyW/2.8,boomSpacing=.24*bodyW/2.8;liftTwin.body.parent.visible=twin;
 const la=v(...e.liftA),lb=v(...e.liftB);if(twin){la.x=X-spacing;lb.x=X-boomSpacing;placeRam(liftTwin,v(X+spacing,la.y,la.z),v(X+boomSpacing,lb.y,lb.z),lengths[0])}
 const rodPin=mapBoom(1.396,0,2.174),bs=rig(s).B/cadBoomLen;boomRodPin.position.set(0,rodPin[1]*bs,rodPin[2]*bs);boomRodPin.scale.set(bodyW/2.8,bs,bs);singleBasePin.visible=!twin;singleBasePin.position.set(...e.liftA);
 placeRam(lift,la,lb,lengths[0]);placeRam(stickCylinder,v(...e.stickA),v(...e.stickB),lengths[1]);placeRam(bucketCylinder,v(...e.bucketA),v(...e.bucketB),lengths[2]);
 updateLinkage(s,e.link);
}

function adjust(pair,a,b,f=.58){const mid=a.clone().lerp(b,f);place(pair[0],a,mid);place(pair[1],mid,b)}
const hoses=[];for(let i=0;i<4;i++){const x=-.125+i*.080,pts=[v(x,.20,.08),v(x,.32,.45),v(x,.49,1.10),v(x,.51,1.38),v(x,.30,1.86),v(x,.20,2.20)];const curve=new T.CatmullRomCurve3(pts);hoses.push(mesh(boomVisual,new T.TubeGeometry(curve,32,.014,8,false),steel));for(const t of [.18,.42,.76]){let p=curve.getPoint(t);box(boomVisual,steel,p.x,p.y,p.z,.05,.032,.055)}}
const flexHoses=[];for(let i=0;i<3;i++){const o=mesh(boom,new T.BufferGeometry(),rubber);flexHoses.push(o)}let lastHosePose='';
function flexLines(s,B,A){const key=Math.round(s.a*80)+':'+Math.round(B*100);if(key===lastHosePose)return;lastHosePose=key;for(let i=0;i<flexHoses.length;i++){const x=-.085+i*.08;const [ey,ez]=rotateYZ(.23,A*.20,s.a);const curve=new T.CatmullRomCurve3([v(x,.20,B*.90),v(x,.30,B*.99),v(x,.31,B+.10),v(x,ey,B+ez)]);const o=flexHoses[i];o.geometry.dispose();o.geometry=new T.TubeGeometry(curve,14,.016,6,false)}}
const tools=[];const worn=weathered(mat(0x777774,.46,.73),1),bucketSteel=weathered(mat(0x555653,.67,.64),1);
function curvedPlate(p,points,w,m){const curve=new T.CatmullRomCurve3(points.map(([z,y])=>v(0,y,z)),false,'centripetal');let verts=[],ix=[],normals;const count=22;for(let j=0;j<=count;j++){let q=curve.getPoint(j/count);verts.push(-w/2,q.y,q.z,w/2,q.y,q.z)}for(let j=0;j<count;j++){let i=j*2;ix.push(i,i+1,i+2,i+1,i+3,i+2)}const geom=new T.BufferGeometry();geom.setAttribute('position',new T.Float32BufferAttribute(verts,3));geom.setIndex(ix);geom.computeVertexNormals();let mm=m.clone();mm.side=T.DoubleSide;return mesh(p,geom,mm)}
// Build continuous thickness steel shell, not a solid block. All parts use the same physical profile.
function cadBucket(spec){
 const g=group(tool),C=Math.cos(.9),S=Math.sin(.9);
 const mapX=x=>{const d=Math.abs(x),v=d<=.215?d/.215*spec.pinHalf:spec.pinHalf+(d-.215)/(.565-.215)*(spec.W/2-spec.pinHalf);return Math.sign(x)*v};
 const dy=spec.pin2Y-.42170218*spec.cadY,dz=spec.pin2Z+.20827585*spec.cadZ;
 function tf(x,y,z){
  const yy=z+.41007984,zz=1.12030852-y,py=yy*C+zz*S,pz=zz*C-yy*S;
  // Preserve the standard pin axes when dressing the narrow shell. The blend
  // is fully rigid in the secondary bore and falls to zero away from its ears.
  const t=Math.max(0,Math.min(1,(.22-Math.hypot(py-.42170218,pz+.20827585))/.13)),blend=t*t*(3-2*t);
  return [mapX(x),py*spec.cadY+dy*blend,pz*spec.cadZ+dz*blend];
 }
 for(const i of [0,1,2])cadMesh(g,'bucket',i,tf,i===0?bucketSteel:worn);
 // Side cutters in their original assembled CAD coordinate system.
 for(const [idx,tx,ty,tz] of [[3,-.39529881,.545,-1.06852674],[4,-.39529881,-.545,-1.06852674]])cadMesh(g,'bucket',idx,(x,y,z)=>tf(x+ty,y+tz+1.12030852,z+tx-.41007984),worn);
 // Original tooth / adapter solid translated across the width to match each machine class.
 const source=(.445),teeth=spec.teeth;for(let i=0;i<teeth;i++){const off=(i-(teeth-1)/2)*.89/Math.max(1,teeth-1);for(const idx of [7,12])cadMesh(g,'bucket',idx,(x,y,z)=>tf(x+off,y,z),idx===7?worn:bucketSteel)}
 return g;
}
function bucket(spec){
 if(spec.cad)return cadBucket(spec);
 const {W:w,shell,rim,lip,tip,gap,pin,thick,teeth,att}=spec,skeleton=att===5,g=group(tool);
 const shape=[...shell,...rim.slice(1,-1).reverse()];
 const surfaceCurve=new T.CatmullRomCurve3(shell.map(([z,y])=>v(0,y,z)),false,'centripetal');
 const backMat=bucketSteel,insideMat=mat(0x4d5151,.65,.40);
 function thickShell(){
  const verts=[],idx=[],n=48;
  for(let j=0;j<=n;j++){let t=j/n,q=surfaceCurve.getPoint(t),d=surfaceCurve.getTangent(t);let ny=-d.z,nz=d.y;
   // Inner skin offset toward the cavity, using the local surface normal.
   for(const [x,inner] of [[-w/2,0],[w/2,0],[-w/2+thick,1],[w/2-thick,1]])verts.push(x,q.y+ny*thick*inner,q.z+nz*thick*inner);
  }
  for(let j=0;j<n;j++){const i=j*4,k=i+4;idx.push(i,k,i+1,i+1,k,k+1,i+2,i+3,k+2,i+3,k+3,k+2,i,i+2,k,k,i+2,k+2,i+1,k+1,i+3,i+3,k+1,k+3)}
  idx.push(0,1,2,1,3,2);let e=n*4;idx.push(e,e+2,e+1,e+1,e+2,e+3);
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setIndex(idx);geo.computeVertexNormals();let m=backMat.clone();m.side=T.DoubleSide;mesh(g,geo,m);
 }
 for(const sign of [-1,1]){
  extrude(g,backMat,shape,thick*1.5,sign*(w/2-thick*.65),0,0,thick*.2);
  // Side cutting edge follows the actual mouth boundary.
  for(let j=1;j<rim.length;j++){const a=rim[j-1],b=rim[j];const seg=segment(g,worn,thick*.85);place(seg,v(sign*w/2,a[1],a[0]),v(sign*w/2,b[1],b[0]))}
  if(teeth&&att!==5){const z=lip[0],y=lip[1],d=spec.D;extrude(g,worn,[[z-d*.28,y-d*.15],[z-d*.05,y-d*.035],[z+d*.035,y+d*.03],[z-d*.16,y+d*.055]],thick*1.8,sign*(w/2+thick*.5),0,0,thick*.15);for(let j=0;j<2;j++)cyl(g,steel,sign*(w/2+thick*1.6),y-d*.04-j*d*.045,z-d*.07-j*d*.09,thick*1.2,thick*.7,'x')}
 }
 if(skeleton){
  const ribs=Math.max(5,Math.round(w*spec.D/(spec.D*.105)));
  for(let j=1;j<ribs;j++){const x=-w/2+j*w/ribs;const rib=curvedPlate(g,shell,thick*2.0,backMat);rib.position.x=x}
  for(let j=1;j<6;j++){const q=surfaceCurve.getPoint(j/6);cyl(g,backMat,0,q.y,q.z,thick*1.3,w,'x')}
 }else thickShell();
 // Reinforced transverse header, lip, replaceable ground-engaging teeth.
 const top=rim[0];box(g,backMat,0,top[1]+spec.H*.10,top[0]+spec.D*.025,w,thick*3.2,spec.D*.12);
 const edgeLength=att===1?spec.D*.14:spec.D*.095;
 if(att===1){const z=lip[0],y=lip[1];extrude(g,worn,[[z-edgeLength*.45,y-thick],[z+edgeLength*.68,spec.tip[0]],[z+edgeLength*.25,y+thick*.9],[z-edgeLength*.45,y+thick*.9]],w,0,0,0,thick*.1);for(let i=0;i<Math.max(6,Math.round(w/.14));i++){const n=Math.max(6,Math.round(w/.14)),x=(i-(n-1)/2)*w/n;cyl(g,steel,x,y+thick*.8,z-edgeLength*.12,thick*.52,thick*.65)}}else box(g,worn,0,lip[1],lip[0]+edgeLength*.22,w,thick*2.0,edgeLength);
 if(!skeleton){const strips=att===1?4:3;for(let i=0;i<strips;i++){const part=curvedPlate(g,shell.slice(3,-1).map(([z,y])=>[z,y+thick*1.1]),Math.max(thick*2,w*.075),worn);part.position.x=(i-(strips-1)/2)*w/(strips+.3)}}
 for(let i=0;i<teeth;i++){
  const x=(i-(teeth-1)/2)*w/(teeth+.18),tw=Math.min(w/(teeth+1)*.72,spec.D*.105),z0=lip[0]-spec.D*.065,z1=tip[1],y0=lip[1],y1=tip[0],th=thick*2.4;
  box(g,backMat,x,y0,z0,tw*1.12,th*1.8,spec.D*.13);
  const verts=[-tw/2,y0-th,z0,tw/2,y0-th,z0,tw/2,y0+th,z0,-tw/2,y0+th,z0,-tw*.34,y1-th*.15,z1,tw*.34,y1-th*.15,z1,tw*.34,y1+th*.15,z1,-tw*.34,y1+th*.15,z1];
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setIndex([0,2,1,0,3,2,4,5,6,4,6,7,0,1,5,0,5,4,3,7,6,3,6,2,0,4,7,0,7,3,1,2,6,1,6,5]);geo.computeVertexNormals();mesh(g,geo,worn,x,0,0);
 }
 // Two real mounting ears with open pin bores, welded to the reinforced header.
 const pinZ=spec.pin2Z,pinY=spec.pin2Y,earT=thick*2.4;
 buildMountEars(g,backMat,{y:pinY,z:pinZ,gap,pin},earT,[[top[0]+spec.D*.07,top[1]+spec.H*.13],[top[0]+spec.D*.19,top[1]+spec.H*.14]]);
 return g;
}
let bucketKey='';
function rebuildBuckets(s){const key=machineProfile(s).id;if(key===bucketKey)return;bucketKey=key;
 for(const att of [0,1,2,5]){if(tools[att]){tool.remove(tools[att]);tools[att].traverse(o=>{if(o.geometry)o.geometry.dispose()})}tools[att]=bucket(bucketSpec(s,att))}
}
const attachmentPaint=mat(0xd65b23,.48,.25),crusherPaint=mat(0x235c87,.48,.27),breakerPaint=mat(0x3f5159,.57,.28),jawSteel=mat(0x4d5355,.65,.55), jawEdge=mat(0x858983,.47,.65);
function buildMountEars(g,material,m,thick,support){
 for(const side of [-1,1])boredPlate(g,material,[[0,0],[m.z,m.y]],thick,m.pin*.98,m.pin*.52,support).position.x=side*(m.gap*.5+thick*.5);
 for(const [y,z] of [[0,0],[m.y,m.z]])cyl(g,steel,0,y,z,m.pin*.50,m.gap+thick*2.15,'x');
}
const hydraulicMounts=new Map();
function mount(g){const plate=group(g);hydraulicMounts.set(g,{plate,key:''})}
function fitHydraulicMount(g,s,scale){
 const mount=hydraulicMounts.get(g),key=machineProfile(s).id;
 if(!mount||mount.key===key)return;
 mount.key=key;clearLinkGroup(mount.plate);mount.plate.scale.set(...scale.map(x=>1/x));
 const m=toolMount(s),[,sy,sz]=scale;
 buildMountEars(mount.plate,attachmentPaint,m,Math.max(.022,m.pin*.7),[[.15*sz,-.11*sy],[.22*sz,.12*sy]]);
}
const breaker=group(tool);mount(breaker,.30);
extrude(breaker,breakerPaint,[[.12,-.15],[.27,-.20],[.82,-.20],[.96,-.12],[.96,.12],[.82,.20],[.27,.20],[.12,.15]],.34,0,0,0,.025);
for(const x of [-.185,.185]){box(breaker,steel,x,0,.53,.035,.34,.62);box(breaker,breakerPaint,x*1.10,0,.43,.02,.20,.38);for(const z of [.32,.72])cyl(breaker,worn,x,0,z,.041,.045,'x')}
for(const x of [-.12,.12]){const hose=new T.CatmullRomCurve3([v(x,-.08,.19),v(x,-.29,.12),v(x,-.33,-.04),v(x,-.16,-.18)]);mesh(breaker,new T.TubeGeometry(hose,14,.016,6,false),rubber)}cyl(breaker,steel,0,0,.91,.10,.13,'z');const chisel=group(breaker,0,0,.96);cyl(chisel,chrome,0,0,.12,.045,.24,'z');cyl(chisel,worn,0,0,.30,.004,.12,'z',.045);tools[3]=breaker;
const mechanisms=[];
function hinge(g,y,z){const j=group(g,0,y,z);cyl(j,chrome,0,0,0,.066,.45,'x');return j}
function jawCylinder(g,x,anchor,j,localEnd){const pair=[segment(g,attachmentPaint,.064),segment(g,chrome,.032)];return {pair,anchor:v(x,anchor[0],anchor[1]),j,end:v(x,localEnd[0],localEnd[1])}}
function updateJawCylinder(c){const end=c.end.clone().applyAxisAngle(v(1,0,0),c.j.rotation.x).add(c.j.position);adjust(c.pair,c.anchor,end,.58)}
// Grasping fork: interleaving two/three tines in a common closing plane.
const fork=group(tool);mount(fork,.31);for(const x of [-.22,.22]){extrude(fork,attachmentPaint,[[.07,-.15],[.27,-.22],[.44,-.15],[.48,.15],[.25,.22],[.07,.15]],.06,x,0,0,.02);for(const y of [-.12,.12])cyl(fork,worn,x,y,.30,.065,.082,'x')}box(fork,attachmentPaint,0,0,.23,.38,.22,.27);
const forkLow=hinge(fork,.12,.30),forkHigh=hinge(fork,-.12,.30);
const tine=[[0,-.06],[.24,-.10],[.47,-.16],[.65,-.25],[.76,-.37],[.70,-.40],[.58,-.30],[.40,-.07],[.18,.08],[0,.08]];
for(const [j,sign,xs] of [[forkLow,1,[-.15,.15]],[forkHigh,-1,[-.29,0,.29]]]){for(const x of xs){extrude(j,attachmentPaint,tine.map(([z,y])=>[z,y*sign]),.095,x,0,0,.012);extrude(j,jawEdge,[[.58,-.30*sign],[.76,-.37*sign],[.70,-.40*sign],[.58,-.33*sign]],.10,x,0,0,.007)}box(j,attachmentPaint,0,0,.13,.58,.12,.12);box(j,attachmentPaint,0,-.13*sign,.47,.58,.09,.08)}
mechanisms.push({att:4,joints:[{j:forkLow,sign:-1,open:.52},{j:forkHigh,sign:1,open:.52}],cylinders:[jawCylinder(fork,0,[-.09,.13],forkHigh,[.03,.21])]});tools[4]=fork;
// Primary demolition crusher: two moving curved jaws, twin hydraulic rams.
const crusher=group(tool);mount(crusher,.34);cyl(crusher,crusherPaint,0,0,.22,.245,.14,'z');for(let i=0;i<10;i++){let t=i*Math.PI/5;cyl(crusher,worn,.20*Math.cos(t),.20*Math.sin(t),.295,.018,.025,'z')}extrude(crusher,crusherPaint,[[.26,-.20],[.43,-.25],[.55,-.15],[.55,.15],[.43,.25],[.26,.20]],.46,0,0,0,.03);
const crusherJaws=[],crusherCyl=[];
for(const sign of [-1,1]){const j=hinge(crusher,sign*.17,.43);const outline=[[0,-.10],[.20,-.15],[.44,-.14],[.70,-.27],[.80,-.35],[.74,-.42],[.60,-.34],[.48,-.23],[.33,-.19],[.16,-.04],[0,.12]].map(([z,y])=>[z,y*sign]);extrude(j,jawSteel,outline,.22,0,0,0,.025);for(const x of [-.125,.125]){extrude(j,crusherPaint,outline.slice(0,4).concat([[.38,-.07*sign],[.12,.07*sign],[0,.10*sign]]),.03,x,0,0,.01);cyl(j,worn,x,0,0,.083,.04,'x')}for(let i=0;i<3;i++){const z=.42+i*.095;extrude(j,jawEdge,[[z,-sign*.16],[z+.07,-sign*.25],[z+.11,-sign*.17]],.22,0,0,0,.009)}crusherJaws.push({j,sign:-sign,open:.48});crusherCyl.push(jawCylinder(crusher,sign*.15,[sign*.15,.25],j,[sign*.08,.23]))}
mechanisms.push({att:6,joints:crusherJaws,cylinders:crusherCyl});tools[6]=crusher;
// Secondary pulverizer: a fixed wide lower jaw and a single hinged upper jaw.
const pulverizer=group(tool);mount(pulverizer,.32);extrude(pulverizer,crusherPaint,[[.12,-.15],[.30,-.20],[.54,-.13],[.62,.11],[.45,.23],[.14,.17]],.44,0,0,0,.025);
const fixed=group(pulverizer,0,.17,.34),moving=hinge(pulverizer,-.12,.46);for(const x of [-.235,.235]){extrude(pulverizer,crusherPaint,[[.25,-.12],[.45,-.20],[.64,-.08],[.66,.09],[.43,.15],[.25,.08]],.04,x,0,0,.014);cyl(pulverizer,worn,x,-.12,.46,.079,.055,'x')}
extrude(fixed,jawSteel,[[0,-.02],[.28,.02],[.60,-.08],[.77,-.24],[.71,-.30],[.44,-.18],[.18,-.08],[0,.12]],.52,0,0,0,.025);
extrude(moving,jawSteel,[[0,-.09],[.24,-.13],[.52,-.03],[.67,.14],[.62,.22],[.40,.14],[.18,.08],[0,.11]],.43,0,0,0,.025);
for(let i=0;i<4;i++)for(let j=0;j<3;j++){const x=(j-1)*.14,z=.30+i*.09;box(fixed,jawEdge,x,-.055-i*.027,z,.092,.095,.073);box(moving,jawEdge,x,.07+i*.014,z,.085,.095,.07)}
mechanisms.push({att:7,joints:[{j:moving,sign:1,open:.70}],cylinders:[jawCylinder(pulverizer,0,[-.13,.22],moving,[-.07,.22])]});tools[7]=pulverizer;
// Use the moving attachment's actual geometry for a compact contact envelope.
// Cache by class and jaw position; all sampled coordinates are in tool-local metres.
const hydraulicCache=new Map();
function hydraulicScale(s,att){const p=machineProfile(s),f=FITS[MACHINE_PROFILES.indexOf(p)],sc=s.scale||1;const ratio=f[3]/.182;const axial=Math.pow(p.capacity/.28,.28)/sc;return [Math.max(.36,ratio/sc),axial,axial]}
function applyHydraulic(s){
 for(const att of [3,4,6,7]){const o=tools[att],scale=hydraulicScale(s,att);o.scale.set(...scale);fitHydraulicMount(o,s,scale)}
 for(const m of mechanisms){for(const q of m.joints)q.j.rotation.x=q.sign*q.open*(1-(s.aux||0));for(const c of m.cylinders)updateJawCylinder(c)}
}
function hydraulicSamples(s){
 const key=machineProfile(s).id+':'+s.att+':'+(s.aux||0)+':'+s.scale;if(hydraulicCache.has(key))return hydraulicCache.get(key);
 const root=tools[s.att];if(!root)return [];applyHydraulic(s);const points=[];
 function walk(node,m){node.updateMatrix();const mm=m.clone().multiply(node.matrix);const a=node.geometry?.attributes?.position;if(a){for(let i=0;i<a.count;i+=Math.max(1,Math.floor(a.count/45))){const p=v(a.getX(i),a.getY(i),a.getZ(i)).applyMatrix4(mm);points.push(p)}}for(const child of node.children)walk(child,mm)}
 walk(root,new T.Matrix4());const result=[];
 for(let j=0;j<24;j++){const theta=j*Math.PI/12,ny=Math.cos(theta),nz=Math.sin(theta);for(const side of [-1,0,1]){let best=null,score=-Infinity;for(const p of points){const x=p.y*ny+p.z*nz+side*p.x*.35;if(x>score){score=x;best=p}}if(best)result.push([best.x,best.y,best.z,0])}}
 hydraulicCache.set(key,result);return result;
}
const soilMat=weathered(new T.MeshStandardMaterial({color:0x967b60,roughness:1,bumpMap:looseBumps[0],bumpScale:.025,side:T.DoubleSide}),2);
const carried=mesh(tool,new T.BufferGeometry(),soilMat,0,0,0,false);carried.visible=false;
const clodGeo=new T.IcosahedronGeometry(1,1),clodMat=weathered(mat(0xffffff,1),2);
const clodPos=clodGeo.attributes.position;for(let i=0;i<clodPos.count;i++){const x=clodPos.getX(i),y=clodPos.getY(i),z=clodPos.getZ(i),r=.87+.17*Math.sin(x*14.7+y*19.1+z*9.7)*Math.cos(z*12.7-y*5.9);clodPos.setXYZ(i,x*r,y*r,z*r)}clodGeo.computeVertexNormals();
const sandTint=new T.Color(0x9e794b),clayTint=new T.Color(0x79503b),gravelTint=new T.Color(0x85817a),clodTint=new T.Color();
function mixedTint(clay,gravel){const sand=Math.max(0,1-clay-gravel);return clodTint.setRGB(sandTint.r*sand+clayTint.r*clay+gravelTint.r*gravel,sandTint.g*sand+clayTint.g*clay+gravelTint.g*gravel,sandTint.b*sand+clayTint.b*clay+gravelTint.b*gravel)}
let lastLooseFamily=-1;
function updateCarriedMaterial(){if(soil<=.00001)return;const clay=soilClay/soil,gravel=soilGravel/soil,sand=Math.max(0,1-clay-gravel),family=clay>sand&&clay>=gravel?1:gravel>sand?2:0;soilMat.color.setRGB(...moistureTint([soilR/soil,soilG/soil,soilB/soil],soilWet/soil));soilMat.roughness=Math.max(.65,.98-.20*clay-.10*soilWet/soil);soilMat.bumpScale=.018+.022*gravel-.008*clay;if(family!==lastLooseFamily){lastLooseFamily=family;soilMat.bumpMap=looseBumps[family]}}

const intake=new T.InstancedMesh(clodGeo,clodMat,64),falling=new T.InstancedMesh(clodGeo,clodMat,96);
intake.count=falling.count=0;intake.frustumCulled=falling.frustumCulled=false;tool.add(intake);scene.add(falling);
const clodDummy=new T.Object3D(),incoming=[],drops=[];
let pendingCut=0,workMode='',excavationLoad=0,bodyPitch=0,bodyRoll=0,hydraulicRelief=false,jacking=false;let soil=0,soilMass=0,soilClay=0,soilGravel=0,soilR=0,soilG=0,soilB=0,soilWet=0,previousTip=null,previousK=null,previousA=null,lastSoilInfo='',dumping=false,lastFillTime=-1,lastFill=-1,spillDelay=0;
const HEAP_EXTRA=.28;
let cavity=[],fillSpec=null;function cavityFor(q){return [...q.shell.map(([z,y])=>[z,y-q.thick*1.2]),...q.rim.slice(1,-1).reverse()]};
function area(poly){let sum=0;for(let i=0;i<poly.length;i++){let a=poly[i],b=poly[(i+1)%poly.length];sum+=a[0]*b[1]-a[1]*b[0]}return Math.abs(sum)*.5}
function clipFill(poly,ny,nz,level){let out=[];for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],da=a[1]*ny+a[0]*nz-level,db=b[1]*ny+b[0]*nz-level;if(da<=0)out.push(a);if((da<=0)!==(db<=0)){let t=da/(da-db);out.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}}return out}
// Render from the bucket's real profile without changing the retained-volume model.
 // Inset the soil from the steel and the hinge clearance. At a heaped load the
 // free surface is supported by the mouth aperture, not by an unrelated
 // horizontal chord through the back of a tilted bucket.
 const renderProfiles=new WeakMap();
 function renderFillProfile(spec){
  if(renderProfiles.has(spec))return renderProfiles.get(spec);
  const contour=[...spec.shell,...spec.rim.slice(1,-1).reverse()];
  const zc=contour.reduce((sum,[z])=>sum+z,0)/contour.length,yc=contour.reduce((sum,[,y])=>sum+y,0)/contour.length;
  const profile=contour.map(([z,y])=>[z+(zc-z)*.044,y+(yc-y)*.044]);
  renderProfiles.set(spec,profile);return profile;
 }
 function fillPolygon(poly,f,ny,nz){
  let lo=Infinity,hi=-Infinity;
  for(const [z,y] of poly){const h=y*ny+z*nz;lo=Math.min(lo,h);hi=Math.max(hi,h)}
  const target=area(poly)*Math.max(0,Math.min(.997,f*.997));
  for(let i=0;i<17;i++){const mid=(lo+hi)/2;if(area(clipFill(poly,ny,nz,mid))<target)lo=mid;else hi=mid}
  return clipFill(poly,ny,nz,(lo+hi)/2);
 }
let lastFillNY=NaN,lastFillNZ=NaN,fillUpY=1,fillUpZ=0,priorToolVelocity=null;
function updateFill(f,bw,ny,nz,now){
 carried.visible=f>.002;if(!carried.visible)return;
 if(now-lastFillTime<45&&Math.abs(f-lastFill)<.008&&Math.abs(ny-lastFillNY)+Math.abs(nz-lastFillNZ)<.035)return;
 lastFillTime=now;lastFill=f;lastFillNY=ny;lastFillNZ=nz;
 const rimY=fillSpec.normalY,rimZ=fillSpec.normalZ;
 const ratio=Math.max(0,Math.min(1,(f-.77)/.23)),rimBlend=ratio*ratio*(3-2*ratio);
 const baseY=ny,baseZ=nz;
 ny+=rimBlend*(rimY-ny);nz+=rimBlend*(rimZ-nz);
 const len=Math.hypot(ny,nz);
 if(len<.001){ny=rimY;nz=rimZ}else{ny/=len;nz/=len}
 const profile=renderFillProfile(fillSpec),points=fillPolygon(profile,f,ny,nz);
 if(points.length<3){carried.visible=false;return}
 // Keep the cap's crest over the centerline and mostly up, but never let
 // a transient bucket pitch move it beyond the supporting mouth.
 const lean=Math.max(-.22,Math.min(.22,(-rimZ*baseY+rimY*baseZ)*.4));
 const moundY=rimY-rimZ*lean,moundZ=rimZ+rimY*lean;
 const innerW=Math.max(.04,bw-(fillSpec?.thick||.02)*3),level=Math.max(...points.map(([z,y])=>y*ny+z*nz));
 const sh=new T.Shape();points.forEach(([z,y],i)=>i?sh.lineTo(z,y):sh.moveTo(z,y));sh.closePath();
 const solid=new T.ExtrudeGeometry(sh,{depth:innerW,bevelEnabled:false});solid.translate(0,0,-innerW/2);solid.rotateY(-Math.PI/2);
 const src=solid.attributes.position,srcUV=solid.attributes.uv,srcN=solid.attributes.normal,verts=[],uvs=[],normals=[];
 for(let i=0;i<src.count;i+=3){
  const top=[i,i+1,i+2].every(j=>Math.abs(src.getY(j)*ny+src.getZ(j)*nz-level)<.0002);
  // Side plates are already steel. Omitting the hidden soil end-caps also
  // prevents a nominal-width approximation from drawing over the CAD plates.
  const side=[i,i+1,i+2].every(j=>Math.abs(Math.abs(src.getX(j))-innerW*.5)<.0002);
  if(top||side)continue;
  for(let j=i;j<i+3;j++){verts.push(src.getX(j),src.getY(j),src.getZ(j));uvs.push(srcUV.getX(j),srcUV.getY(j));normals.push(srcN.getX(j),srcN.getY(j),srcN.getZ(j))}
 }
 const clay=soil>0?soilClay/soil:0,gravel=soil>0?soilGravel/soil:0,extra=Math.max(0,f-1);
 for(let i=0;i<points.length;i++){
  const [z0,y0]=points[i],[z1,y1]=points[(i+1)%points.length];
  if(Math.abs(y0*ny+z0*nz-level)>.0002||Math.abs(y1*ny+z1*nz-level)>.0002)continue;
  const length=Math.hypot(y1-y0,z1-z0);if(length<.0001)continue;
  const nx=18,nzSteps=14,amplitude=Math.min(.095*(1+.45*gravel+.30*clay),fillSpec.H*.13,length*.17,fillSpec.H*f*.28,fillSpec.H*Math.max(.16,1-f)*.55),grid=[];
  // The struck volume occupies the shell; the surplus is a rounded heap
  // supported by the rim, with the surface falling back to the edges.
  const heap=Math.min(fillSpec.H*.60,Math.min(length,innerW)*.65,extra*area(profile)/Math.max(.001,length*.42));
  for(let j=0;j<=nzSteps;j++)for(let k=0;k<=nx;k++){
   const u=k/nx,vv=j/nzSteps,x=(u-.5)*innerW,edge=Math.sin(Math.PI*u)*Math.sin(Math.PI*vv);
   const n=Math.sin(u*6.283*2)*Math.sin(vv*6.283*1)*.58+Math.sin(u*6.283*5)*Math.sin(vv*6.283*3)*.24+Math.sin(u*6.283*7)*Math.sin(vv*6.283*5)*.18;
   const bulge=Math.max(0,1-((u-.5)*2)**2)*Math.max(0,1-((vv-.5)*2)**2);
   const h=amplitude*edge*n,crest=heap*bulge;grid.push([x,y0+(y1-y0)*vv+ny*h+moundY*crest,z0+(z1-z0)*vv+nz*h+moundZ*crest,u,vv]);
  }
  // Shared grid normals, so the heap is a single joined surface instead
  // of a faceted patchwork. Dirt granularity still comes from the material.
  for(let j=0;j<=nzSteps;j++)for(let k=0;k<=nx;k++){
   const at=(jj,kk)=>grid[jj*(nx+1)+kk];
   const L=at(j,Math.max(0,k-1)),R=at(j,Math.min(nx,k+1)),D=at(Math.max(0,j-1),k),U=at(Math.min(nzSteps,j+1),k);
   const du=[R[0]-L[0],R[1]-L[1],R[2]-L[2]],dv=[U[0]-D[0],U[1]-D[1],U[2]-D[2]];
   const normal=[du[1]*dv[2]-du[2]*dv[1],du[2]*dv[0]-du[0]*dv[2],du[0]*dv[1]-du[1]*dv[0]];
   const sign=normal[1]*ny+normal[2]*nz<0?-1:1,d=Math.max(1e-9,Math.hypot(...normal));
   at(j,k).push(...normal.map(n=>n*sign/d));
  }
  function triangle(a,b,c){const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],up=(u[2]*v[0]-u[0]*v[2])*ny+(u[0]*v[1]-u[1]*v[0])*nz;if(up<0)[b,c]=[c,b];for(const q of [a,b,c]){verts.push(q[0],q[1],q[2]);uvs.push(q[3],q[4]);normals.push(q[5],q[6],q[7])}}

  for(let j=0;j<nzSteps;j++)for(let k=0;k<nx;k++){const n=j*(nx+1)+k;triangle(grid[n],grid[n+1],grid[n+nx+1]);triangle(grid[n+1],grid[n+nx+2],grid[n+nx+1])}
 }
 solid.dispose();const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));g.setAttribute('normal',new T.Float32BufferAttribute(normals,3));carried.geometry.dispose();carried.geometry=g;
}
function deposit(xx,zz,amount,radius,mix){let cells=[],total=0;brush(xx,zz,radius,(i,w)=>{const smooth=w*w*(3-2*w);cells.push([i,smooth]);total+=smooth});if(total<=0)return false;for(const [i,w] of cells)change(i,heights[i]+amount*w/total/(step*step),undefined,undefined,mix);return true}
function launchDrops(amount,bw,s,cap,motion,sideSpill){
 if(amount<=0||drops.length>=96)return 0;
 const n=Math.min(96-drops.length,Math.max(1,Math.min(12,Math.ceil(amount/(cap*.006))))),origin=tool.localToWorld(v(0,0,0));
 const material=soil>0?[soilClay/soil,soilGravel/soil,soilR/soil,soilG/soil,soilB/soil,soilWet/soil]:[0,0];
 const rimStart=fillSpec?.rim[0]??[0,0],rimEnd=fillSpec?.lip??[.74,.10];
 for(let i=0;i<n;i++){
  const along=sideSpill?.22+rnd()*.56:1;
  const lateral=sideSpill?Math.sign(sideSpill)*bw*(.40+rnd()*.075):(rnd()-.5)*bw*.76;
  const ry=rimStart[1]+(rimEnd[1]-rimStart[1])*along,rz=rimStart[0]+(rimEnd[0]-rimStart[0])*along;
  const start=tool.localToWorld(v(lateral,ry,rz));
  const out=sideSpill?v(Math.sign(sideSpill),0,0):v(0,fillSpec?.normalY??-.32,fillSpec?.normalZ??.95);
  const vel=tool.localToWorld(out).sub(origin).normalize().multiplyScalar(.18+rnd()*.45);
  if(motion)vel.add(motion);vel.y-=.15;
  drops.push({p:start,vel,amount:amount/n,mass:amount/n*(soil>0?soilMass/soil:0),mix:material,
    r:Math.max(.008,Math.cbrt(amount/n)*(.37+.24*material[0]+.10*material[1])),life:0,
    spread:Math.max(step*1.15,bw*s.scale*(.23-.07*material[0]))});
 }
 return amount;
}
function animateSoil(dt){
for(let i=drops.length-1;i>=0;i--){let p=drops[i],previous=p.p.clone();p.life+=dt;p.vel.y-=9.81*dt;p.p.addScaledVector(p.vel,dt);if(courseLanding(p,previous)){drops.splice(i,1);continue}if(p.p.y<=heightAt(p.p.x,p.p.z)+p.r*.4||p.life>4){courseGroundLanding(p);if(!deposit(p.p.x,p.p.z,p.amount,p.spread,p.mix))deposit(Math.max(-half+.5,Math.min(half-.5,p.p.x)),Math.max(-half+.5,Math.min(half-.5,p.p.z)),p.amount,p.spread,p.mix);drops.splice(i,1)}}falling.count=drops.length;drops.forEach((p,i)=>{clodDummy.position.copy(p.p);clodDummy.scale.set(p.r,p.r*.85,p.r*.9);clodDummy.rotation.set(p.life*5,i,p.life*3);clodDummy.updateMatrix();falling.setMatrixAt(i,clodDummy.matrix);falling.setColorAt(i,p.mix?.length>=5?clodTint.setRGB(...moistureTint(p.mix.slice(2,5),p.mix[5]??.6)):mixedTint(p.mix?.[0]||0,p.mix?.[1]||0))});falling.instanceMatrix.needsUpdate=true;if(falling.instanceColor)falling.instanceColor.needsUpdate=true;}

const courseObjects=group(scene);let course=null,courseBlocked=false;
const markYellow=mat(0xf0bd31,.7),markGreen=mat(0x6dd9a0,.7),barrierMat=mat(0xe7a13b,.85);
function clearCourse(){disposeChildren(courseObjects);course=null;courseBlocked=false}
function markerLine(a,b,material=markYellow){const o=segment(courseObjects,material,.025);place(o,v(...a),v(...b));return o}
function outlineZone(r,y,material=markYellow){const a=[r.x0,y,r.z0],b=[r.x1,y,r.z0],c=[r.x1,y,r.z1],d=[r.x0,y,r.z1];for(const [x,z] of [[a,b],[b,c],[c,d],[d,a]])markerLine(x,z,material)}
function insideZone(r,x,z){return !!r&&x>=r.x0&&x<=r.x1&&z>=r.z0&&z<=r.z1}
// Work-truck dimensions in metres. Payload volumes are training targets, not rated load guarantees.
const DUMP_PROFILES=[
 {label:'軽ダンプ',w:1.48,l:1.82,bedY:.70,wall:.34,cabL:1.26,cabH:1.16,r:.28,dual:false,axles:2,goal:.20},
 {label:'2tダンプ',w:1.69,l:3.05,bedY:.91,wall:.38,cabL:1.52,cabH:1.46,r:.34,dual:true,axles:2,goal:1.0},
 {label:'2tダンプ',w:1.69,l:3.05,bedY:.91,wall:.38,cabL:1.52,cabH:1.46,r:.34,dual:true,axles:2,goal:1.0},
 {label:'2tダンプ',w:1.69,l:3.05,bedY:.91,wall:.38,cabL:1.52,cabH:1.46,r:.34,dual:true,axles:2,goal:1.0},
 {label:'4tダンプ',w:2.19,l:3.40,bedY:1.12,wall:.48,cabL:1.78,cabH:1.70,r:.42,dual:true,axles:2,goal:2.2},
 {label:'10tダンプ',w:2.49,l:5.10,bedY:1.42,wall:.55,cabL:2.02,cabH:1.96,r:.52,dual:true,axles:3,goal:5.0},
 {label:'10tダンプ',w:2.49,l:5.10,bedY:1.42,wall:.55,cabL:2.02,cabH:1.96,r:.52,dual:true,axles:3,goal:5.0}
];
// Different simulated registered payloads within a nominal truck class.
const TRUCK_FLEET=[
 {base:0,payloads:[300,350],length:[.98,1.04]},
 {base:1,payloads:[2000,2000],length:[.98,1.02]},
 {base:2,label:'3tダンプ',payloads:[2750,3000],length:[1,1.05]},
 {base:4,payloads:[3650,3700,4000],length:[.97,1.05]},
 {base:5,payloads:[8600,8800,9000,9200,9500],length:[.96,1.06]},
 {base:6,payloads:[8700,9100,9300],length:[1.02,1.09]}
];
function chooseDump(s,random=Math.random){
 const i=MACHINE_PROFILES.indexOf(machineProfile(s)),pool=[[0],[0,1],[1,2],[1,2,3],[2,3],[3,4,5],[3,4,5]][i],f=TRUCK_FLEET[pool[Math.min(pool.length-1,Math.floor(random()*pool.length))]],base=DUMP_PROFILES[f.base],kg=f.payloads[Math.min(f.payloads.length-1,Math.floor(random()*f.payloads.length))],mix=f.length[0]+(f.length[1]-f.length[0])*random();
 return {...base,label:f.label||base.label,l:base.l*mix,payloadKg:kg,paint:[0xe4e9e7,0xd4dce1,0x496b84,0x8b9e93][Math.min(3,Math.floor(random()*4))]};
}
function payloadAssessment(kg,max,spill,hits,elapsed,limit,exam){
 const ratio=kg/max,over=kg>max+1e-6,enough=ratio>=.90&&!over,accuracy=kg+spill>0?kg/(kg+spill):1,timeout=exam&&elapsed>=limit;
 const score=Math.max(0,Math.min(over?59:100,Math.round(85*Math.min(1,ratio)+15*accuracy-8*hits-(over?Math.min(45,15+100*(ratio-1)):0))));
 return {ratio,over,enough,accuracy,score,pass:enough&&score>=70&&!timeout,timeout};
}
function buildDump(c,s,t){
 const d=chooseDump(s),w=d.w,l=d.l,h=d.bedY,wall=d.wall,cl=d.cabL,ch=d.cabH,r=d.r,th=.075,clear=.10;
 const x=t.x,z=t.z,y=heightAt(x,z),g=group(courseObjects,x,y,z),cabZ=l/2+clear+cl/2;
 const body=mat(0x21495d,.48,.28),bodyEdge=mat(0x163746,.55,.34),cabPaint=mat(d.paint,.34,.15),bed=mat(0x777d7d,.8,.36),frame=mat(0x303334,.75,.35),windowMat=mat(0x314750,.19,.38),lamp=mat(0xe8e0bd,.28,.1),red=mat(0x9c2220,.4),amber=mat(0xbd6b20,.4),hub=mat(0x8d9496,.5,.5),black=mat(0x171b1b,.9);
 const bx=w*.5,front=cabZ+cl*.5,back=-l*.5;
 // Twin chassis rails, cross members, fuel tank, suspension and mudguards.
 for(const sign of [-1,1]){
  box(g,frame,sign*w*.24,h*.62,(front+back)/2,w*.105,.19,front-back-.2);
  box(g,frame,sign*w*.32,r*.96,cabZ-cl*.25,w*.20,.27,.56);
  box(g,hub,sign*w*.36,r*1.4,cabZ-cl*.52,w*.19,.28,.60);
 }
 for(const zz of [back+.2,0,l*.36,cabZ])box(g,frame,0,h*.61,zz,w*.68,.16,.14);
 box(g,frame,0,h-.18,0,w*.62,.25,l*.85);
 // Actual flat steel load bed, pressed side panels, tailgate, headboard and reinforcement ribs.
 box(g,bed,0,h-.055,0,w,.11,l);
 for(const sign of [-1,1]){
  box(g,body,sign*(bx-th/2),h+wall/2,0,th,wall,l);
  box(g,bodyEdge,sign*(bx-.01),h+wall-.035,0,.09,.075,l+.04);
  box(g,bodyEdge,sign*(bx-.01),h+.055,0,.10,.11,l);
  for(let j=0;j<Math.max(3,Math.round(l/.55));j++){const zz=-l/2+.23+j*(l-.46)/(Math.max(3,Math.round(l/.55))-1);box(g,bodyEdge,sign*(bx+.012),h+wall*.49,zz,.042,wall*.76,.065)}
 }
 for(const sign of [-1,1]){
  box(g,body,0,h+wall/2,sign*(l/2-th/2),w-2*th,wall,th);
  box(g,bodyEdge,0,h+wall-.035,sign*(l/2+.008),w,.08,.09);
 }
 for(const sign of [-1,1]){
  box(g,hub,sign*w*.35,h+.11,back-.047,.085,.09,.08);
  box(g,red,sign*w*.34,h-.19,back-.065,.15,.085,.045);
  box(g,amber,sign*w*.23,h-.19,back-.065,.10,.085,.045);
 }
 box(g,frame,0,h*.55,back-.08,w*.91,.14,.14);box(g,hub,0,h*.54,back-.16,.28,.13,.025);
 const plate=document.createElement('canvas');plate.width=512;plate.height=112;const pc=plate.getContext('2d');pc.fillStyle='#edece3';pc.fillRect(0,0,512,112);pc.strokeStyle='#303334';pc.lineWidth=5;pc.strokeRect(2,2,508,108);pc.fillStyle='#202321';pc.font='bold 43px sans-serif';pc.textAlign='center';pc.fillText('最大積載量 '+d.payloadKg+'kg',256,70);
 const tex=new T.CanvasTexture(plate);tex.colorSpace=T.SRGBColorSpace;const plateMesh=mesh(g,new T.PlaneGeometry(Math.min(w*.78,1.28),.23),new T.MeshBasicMaterial({map:tex}),0,h+wall*.49,back-.045,false);plateMesh.rotation.y=Math.PI;
 // Cab-over truck with shaped roof and angled windshield, doors, glazing and mirrors.
 const cabBottom=Math.max(.40,r*1.27),cabTop=cabBottom+ch,localFront=cl/2;
 extrude(g,cabPaint,[[-cl/2,0],[-cl/2,ch*.88],[-cl*.40,ch],[cl*.30,ch],[cl*.48,ch*.82],[localFront,ch*.12],[localFront,0]],w*.95,0,cabBottom,cabZ,.035);
 const windshield=box(g,windowMat,0,cabBottom+ch*.69,cabZ+cl*.468,w*.84,ch*.36,.035);windshield.rotation.x=-.13;
 box(g,black,0,cabBottom+ch*.69,cabZ+cl*.49,.035,ch*.35,.037);
 for(const sign of [-1,1]){
  box(g,windowMat,sign*w*.481,cabBottom+ch*.70,cabZ+cl*.02,.025,ch*.32,cl*.69);
  box(g,black,sign*w*.486,cabBottom+ch*.70,cabZ-cl*.16,.025,ch*.35,.035);
  box(g,hub,sign*w*.486,cabBottom+ch*.43,cabZ-cl*.12,.035,.055,.14);
  box(g,frame,sign*w*.42,cabBottom-.11,cabZ,.19,.095,cl*.56);
  box(g,black,sign*(w*.54+.08),cabBottom+ch*.65,cabZ+cl*.36,.115,.25,.14);
  box(g,frame,sign*w*.52,cabBottom+ch*.57,cabZ+cl*.37,.18,.032,.036);
 }
 box(g,black,0,cabBottom+ch*.25,front+.02,w*.78,ch*.17,.045);
 for(let j=0;j<5;j++)box(g,hub,0,cabBottom+ch*.19+j*.032,front+.052,w*.71,.012,.012);
 box(g,frame,0,cabBottom+.055,front+.05,w*.98,.15,.16);
 for(const sign of [-1,1]){
  box(g,lamp,sign*w*.32,cabBottom+ch*.14,front+.09,w*.20,.125,.036);
  box(g,amber,sign*w*.44,cabBottom+ch*.14,front+.09,w*.045,.09,.036);
 }
 box(g,hub,0,cabBottom+.09,front+.145,.29,.13,.028);
 // Rubber tires with tread grooves, steel hubs, lug bolts and rear dual tires.
 const axles=d.axles===3?[back+l*.25,back+l*.25+1.30,cabZ+cl*.06]:[back+l*.37,cabZ+cl*.05];
 const tw=Math.min(.27,w*.145);
 for(let i=0;i<axles.length;i++)for(const sign of [-1,1]){
  const zz=axles[i],xx=sign*(bx-tw*.50-.02);
  cyl(g,rubber,xx,r,zz,r,tw,'x');cyl(g,hub,sign*(bx+.005),r,zz,r*.56,.047,'x');cyl(g,frame,sign*(bx+.036),r,zz,r*.23,.045,'x');
  for(let j=0;j<8;j++){const ang=j*Math.PI/4;cyl(g,chrome,sign*(bx+.062),r+Math.cos(ang)*r*.36,zz+Math.sin(ang)*r*.36,.018,.022,'x')}
  for(let j=0;j<12;j++){const ang=j*Math.PI/6;const o=box(g,black,xx,r+Math.cos(ang)*(r-.008),zz+Math.sin(ang)*(r-.008),tw*.88,.017,r*.18);o.rotation.x=ang}
  if(d.dual&&i<axles.length-1)cyl(g,rubber,xx-sign*(tw+.035),r,zz,r,tw,'x');
  box(g,frame,xx,r*.76,zz-r-.055,tw*(d.dual&&i<axles.length-1?1.6:1),r*.81,.045);
 }
 const innerW=w-2*th,innerL=l-2*th;
 const bounds={x0:x-innerW/2,x1:x+innerW/2,z0:z-innerL/2,z1:z+innerL/2,y:y+h,wall,innerW,innerL};
 c.truck=bounds;c.truckBounds={x0:x-w/2,x1:x+w/2,z0:z-l/2,z1:z+front,y0:y,y1:y+Math.max(cabTop,h+wall)};c.zone=bounds;c.payloadKg=d.payloadKg;c.loadedKg=0;c.spillKg=0;c.goal=d.payloadKg/1700;c.limit=Math.max(720,Math.min(1500,Math.ceil(c.goal/c.bucketCap)*85));c.truckLabel=d.label;
 // A low-resolution local heightfield represents separate bucket loads on the bed.
 const nx=12,nz=Math.max(14,Math.round(l*7)),geo=new T.PlaneGeometry(innerW,innerL,nx,nz);geo.rotateX(-Math.PI/2);
 const pile=mesh(g,geo,earth,0,h+.006,0,false);pile.visible=false;
 const attr=geo.attributes.position,levels=new Float32Array(attr.count),weights=new Float32Array(attr.count);
 for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++)weights[j*(nx+1)+i]=((i===0||i===nx)?.5:1)*((j===0||j===nz)?.5:1);
 c.pile=pile;c.loadGrid={nx,nz,attr,levels,weights,area:innerW*innerL/(nx*nz),dirty:false};
 const wallTop=y+h+wall;
 c.obstacles.push({x0:x-w/2,x1:x+w/2,z0:z+l/2,z1:z+front,y0:y,y1:y+cabTop});
 for(const xx of [x-w/2+th/2,x+w/2-th/2])c.obstacles.push({x0:xx-th/2,x1:xx+th/2,z0:z-l/2,z1:z+l/2,y0:y+h-.12,y1:wallTop});
 for(const zz of [z-l/2+th/2,z+l/2-th/2])c.obstacles.push({x0:x-w/2,x1:x+w/2,z0:zz-th/2,z1:zz+th/2,y0:y+h-.12,y1:wallTop});
 c.obstacles.push({x0:x-w/2,x1:x+w/2,z0:z-l/2,z1:z+l/2,y0:y,y1:y+h});
 outlineZone(bounds,wallTop+.025);
}
function addTruckLoad(c,drop){
 const g=c.loadGrid,r=c.truck,cx=drop.p.x-(r.x0+r.x1)/2,cz=drop.p.z-(r.z0+r.z1)/2,rad=Math.max(.26,Math.min(.85,Math.cbrt(c.bucketCap)*1.15));
 let cells=[],total=0;for(let i=0;i<g.attr.count;i++){const dist=Math.hypot(g.attr.getX(i)-cx,g.attr.getZ(i)-cz),w=Math.max(0,1-dist/rad)*g.weights[i];if(w>0){cells.push([i,w]);total+=w}}
 if(!total){let best=0,dist=Infinity;for(let i=0;i<g.attr.count;i++){const d=Math.hypot(g.attr.getX(i)-cx,g.attr.getZ(i)-cz);if(d<dist){best=i;dist=d}}cells=[[best,1]];total=1}
 for(const [i,w] of cells)g.levels[i]+=drop.amount*w/total/(g.area*g.weights[i]);
 // Redistribute steep heaps conservatively to adjacent vertices; preserve separate loading locations.
 for(let pass=0;pass<3;pass++)for(let j=0;j<=g.nz;j++)for(let i=0;i<=g.nx;i++){const k=j*(g.nx+1)+i;for(const n of [i<g.nx?k+1:-1,j<g.nz?k+g.nx+1:-1]){if(n<0)continue;const d=g.levels[k]-g.levels[n],slope=.78*(n===k+1?r.innerW/g.nx:r.innerL/g.nz);if(Math.abs(d)<=slope)continue;const vol=(Math.abs(d)-slope)*.26*g.area*Math.min(g.weights[k],g.weights[n])*Math.sign(d);g.levels[k]-=vol/(g.area*g.weights[k]);g.levels[n]+=vol/(g.area*g.weights[n])}}
 g.dirty=true;c.pile.visible=true;
}
function refreshTruck(c){const g=c?.loadGrid;if(!g?.dirty)return;g.dirty=false;for(let i=0;i<g.attr.count;i++)g.attr.setY(i,Math.max(.001,g.levels[i]));g.attr.needsUpdate=true;c.pile.geometry.computeVertexNormals();c.pile.geometry.computeBoundingSphere()}
function startCourse(index,s,exam=false){
 clearCourse();const def=COURSES[index],spec=bucketSpec(s);if(!def||!spec)return null;
 const p=machineProfile(s),bw=spec.W*s.scale,reach=p.boom+p.arm,cap=Math.max(.01,p.capacity*([1,1.15,.55,0,0,.8,0,0][s.att]||1)),baseY=heightAt(0,0);
 const c=course={index,def,exam,elapsed:0,hits:0,lastHit:-10,dug:0,delivered:0,spill:0,goal:cap*4,progress:0,accuracy:1,overcut:0,axes:new Array(8).fill(0),targetIndex:0,targets:[],hold:0,obstacles:[],cells:[],guard:[],startError:0,meanError:0,grade:null,zone:null,truck:null,pile:null,clock:0,finished:false,last:null,limit:def.seconds,cycles:0,cycleVolume:0,cycleOpen:false,bucketCap:cap};
 if(def.kind==='targets'){
  for(const q of [{b:.78,a:-1.30,k:-.55,swing:0},{b:.93,a:-1.15,k:-.65,swing:.38},{b:.65,a:-1.65,k:-.7,swing:-.40}]){
   const t=toolPoint({...s,...q,x:0,z:0,yaw:0},0,spec.tip[0],spec.tip[1]);t.mesh=mesh(courseObjects,new T.SphereGeometry(Math.max(.12,bw*.17),16,12),markYellow,t.x,t.y,t.z,false);c.targets.push(t);markerLine([t.x,heightAt(t.x,t.z)+.04,t.z],[t.x,t.y,t.z]);
  }
 }else if(def.kind==='grade'){
  const cx=-p.width*.17,cz=reach*.57+p.front,ww=Math.max(step*2,bw*.86),len=Math.max(step*3,reach*.26),r={x0:cx-ww/2,x1:cx+ww/2,z0:cz-len/2,z1:cz+len/2};c.grade=r;
  const depth=Math.max(.15,Math.min(.36,p.bucket*.36)),raise=Math.max(.09,Math.min(.18,p.bucket*.17));
  const goalAt=z=>index===3?baseY:index===4?baseY-depth:baseY-.06-(z-r.z0)*.5;
  for(let i=0;i<heights.length;i++){const x=pos.getX(i),z=pos.getZ(i);if(insideZone(r,x,z)){
    const target=goalAt(z);change(i,index===3?baseY+raise:baseY+.02);c.cells.push({i,target});c.startError+=Math.abs(heights[i]-target);
   }else if(x>=r.x0-bw*.5&&x<=r.x1+bw*.5&&z>=r.z0-step&&z<=r.z1+step)c.guard.push({i,y:heights[i]});
  }
  c.tolerance=index===3?.045:index===4?.065:.075;outlineZone(r,baseY+raise+.06);
  for(const x of [r.x0,r.x1]){markerLine([x,goalAt(r.z0),r.z0],[x,goalAt(r.z1),r.z1],markGreen);for(const z of [r.z0,r.z1])markerLine([x,goalAt(z),z],[x,baseY+raise+.25,z])}
 }else if(def.kind==='delivery'||def.kind==='truck'){
  const t=toolPoint({...s,b:1.05,a:-1.25,k:-.70,swing:1.02,x:0,z:0,yaw:0},0,spec.tip[0],spec.tip[1]);
  const w=Math.max(bw*1.9,.8),l=Math.max(bw*2.5,1.0);c.zone={x0:t.x-w/2,x1:t.x+w/2,z0:t.z-l/2,z1:t.z+l/2};const y=heightAt(t.x,t.z);
  if(def.kind==='truck'){
   buildDump(c,s,t);
  }else outlineZone(c.zone,y+.065);
  if(index===7){for(const [bx,bz] of [[-reach*.40,reach*.68],[reach*.25,reach*.52]]){const hh=Math.max(.55,p.height*.50),ww=Math.max(.35,bw*.45),gy=heightAt(bx,bz);c.obstacles.push({x0:bx-ww/2,x1:bx+ww/2,z0:bz-ww/2,z1:bz+ww/2,y0:gy,y1:gy+hh});box(courseObjects,barrierMat,bx,gy+hh*.5,bz,ww,hh,ww)}}
  outlineZone({x0:-p.width*.17-bw*.65,x1:-p.width*.17+bw*.65,z0:reach*.40,z1:reach*.82},baseY+.05,markGreen);
 }
 refreshTerrain();return courseStatus(s);
}
function courseCollision(s){
 if(!course||!course.obstacles.length||course.finished)return false;
 const {p}=rig(s),spec=bucketSpec(s),points=spec?samplesFor(s).map(q=>toolPoint(s,q[0],q[1],q[2])):[toolPoint(s,0,0,1)];
 const frame=bodyFrame(s),by=frame.y;
 function bodyPoint(x,y,z){return bodyWorld(s,x,y,z,frame)}
 for(let j=0;j<=10;j++){const f=j/10,bl=p.boom*f,al=p.arm*f;points.push(bodyPoint(p.width*.17,p.pivot+bl*Math.sin(s.b),p.front+bl*Math.cos(s.b)));points.push(bodyPoint(p.width*.17,p.pivot+p.boom*Math.sin(s.b)+al*Math.sin(s.b+s.a),p.front+p.boom*Math.cos(s.b)+al*Math.cos(s.b+s.a)))}
 for(const r of course.obstacles){if(points.some(q=>q.x>=r.x0-.03&&q.x<=r.x1+.03&&q.z>=r.z0-.03&&q.z<=r.z1+.03&&q.y>=r.y0&&q.y<=r.y1+.03))return true;
  const dx=Math.max(r.x0+s.x,0,-s.x-r.x1),dz=Math.max(r.z0-s.z,0,s.z-r.z1);if(r.y0<=by+p.deck&&dx<p.width*.46&&dz<p.track*.46)return true;
 }return false;
}
function truckSurface(c,x,z){
 const r=c.truck,g=c.loadGrid,fx=Math.max(0,Math.min(g.nx,(x-r.x0)/r.innerW*g.nx)),fz=Math.max(0,Math.min(g.nz,(z-r.z0)/r.innerL*g.nz)),ix=Math.min(g.nx-1,Math.floor(fx)),iz=Math.min(g.nz-1,Math.floor(fz)),dx=fx-ix,dz=fz-iz,i=iz*(g.nx+1)+ix;
 return r.y+(g.levels[i]*(1-dx)+g.levels[i+1]*dx)*(1-dz)+(g.levels[i+g.nx+1]*(1-dx)+g.levels[i+g.nx+2]*dx)*dz;
}
function courseLanding(drop,previous){
 const c=course;if(!c||c.finished||!c.truck)return false;
 const r=c.truck,p=drop.p,insideBefore=insideZone(r,previous.x,previous.z),insideAfter=insideZone(r,p.x,p.z);
 if(drop.truckInside===undefined)drop.truckInside=insideBefore&&previous.y>=r.y;
 if(!insideBefore&&insideAfter){
  // Only admit a drop if it crossed the side into the bed above the wall.
  let entry=0;
  if(previous.x<r.x0||previous.x>r.x1)entry=Math.max(entry,((previous.x<r.x0?r.x0:r.x1)-previous.x)/(p.x-previous.x));
  if(previous.z<r.z0||previous.z>r.z1)entry=Math.max(entry,((previous.z<r.z0?r.z0:r.z1)-previous.z)/(p.z-previous.z));
  drop.truckInside=previous.y+(p.y-previous.y)*entry>=r.y+r.wall;
 }
 if(!insideAfter){drop.truckInside=false;return false}
 if(!drop.truckInside||p.y>truckSurface(c,p.x,p.z))return false;
 // Particle volume and actual soil mass, not nominal bucket size, are scored.
 c.delivered+=drop.amount;c.loadedKg+=(drop.mass??drop.amount*1.7)*1000;
 c.cycleVolume+=drop.amount;if(c.cycleOpen&&c.cycleVolume>=Math.max(.005,c.bucketCap*.18)){c.cycles++;c.cycleOpen=false}
 addTruckLoad(c,drop);return true;
}
function courseGroundLanding(drop){if(!course||course.finished||!course.zone)return;if(!course.truck&&insideZone(course.zone,drop.p.x,drop.p.z))course.delivered+=drop.amount;else{course.spill+=drop.amount;if(course.truck)course.spillKg+=(drop.mass??drop.amount*1.7)*1000}}
function courseStatus(s){
 if(!course)return null;const c=course;let detail='';
 if(c.def.kind==='axes'){const values=c.axes.map(v=>courseUnit(v/.24));c.progress=values.reduce((a,b)=>a+b,0)/8;c.accuracy=1;const names=['ブーム上','ブーム下','アーム伸','アーム引','バケット開','バケット掘','左旋回','右旋回'];detail=names.filter((n,i)=>values[i]<1).join('・')||'全操作完了'}
 else if(c.def.kind==='targets'){c.progress=c.targetIndex/c.targets.length;detail='目標 '+Math.min(c.targetIndex+1,c.targets.length)+' / '+c.targets.length}
 else if(c.def.kind==='grade'&&c.cells.length){let error=0,good=0,over=0;for(const q of c.cells){const e=heights[q.i]-q.target;error+=Math.abs(e);if(Math.abs(e)<=c.tolerance)good++;over+=Math.max(0,-e-c.tolerance)}
  const coverage=good/c.cells.length,mean=error/c.cells.length;c.meanError=mean;c.accuracy=courseUnit(1-mean/.25);c.progress=coverage>=.85&&mean<=c.tolerance?1:Math.min(.98,courseUnit(1-error/Math.max(c.startError,1e-6))*.65+coverage*.35);if(c.progress<1e-5)c.progress=0;
  let damage=0;for(const q of c.guard)damage+=Math.max(0,q.y-heights[q.i]-.08);c.overcut=courseUnit((over+damage)/Math.max(.05,c.startError));
  detail='仕上り '+Math.round(coverage*100)+'% / 平均誤差 '+Math.round(mean*100)+'cm'+(c.index===4?' / 深さ '+Math.round((heightAt(0,0)-c.cells[0].target)*100)+'cm':c.index===5?' / 勾配 1:2':'');
 }else if(c.truck){
  const result=payloadAssessment(c.loadedKg,c.payloadKg,c.spillKg,c.hits,c.elapsed,c.limit,c.exam);c.progress=Math.min(1,result.ratio);c.accuracy=result.accuracy;
  const kg=Math.ceil(c.loadedKg-1e-7),remain=Math.max(0,Math.floor(c.payloadKg-c.loadedKg+1e-7));
  detail=c.truckLabel+' / 最大積載量 '+c.payloadKg+'kg / 積載重量 '+kg+'kg / '+Math.round(result.ratio*100)+'% / '+(result.over?'過積載 '+Math.ceil(c.loadedKg-c.payloadKg)+'kg':'残り '+remain+'kg')+' / 積込み回数 '+c.cycles+' / 荷こぼれ '+Math.ceil(c.spillKg)+'kg';
  if(c.finished||c.submitted)detail+=' / '+(result.over?'過積載・不合格':result.enough?'適正積載':'積載不足');
  return {...assessCourse(c,c.limit,c.exam),...result,progress:c.progress,accuracy:c.accuracy,elapsed:c.elapsed,hits:c.hits,name:c.def.name,goalText:c.def.goal,detail,limit:c.limit,courseIndex:c.index,exam:c.exam,complete:!!c.submitted&&result.enough,manualFinish:true,pending:drops.length>0,loadedKg:kg,payloadKg:c.payloadKg,remainingKg:remain};
 }else if(c.def.kind==='delivery'){c.progress=courseUnit(Math.min(c.delivered,c.dug)/c.goal);c.accuracy=c.delivered+c.spill>0?c.delivered/(c.delivered+c.spill):1;detail='排土 '+c.delivered.toFixed(2)+' / '+c.goal.toFixed(2)+'m³'}
 return {...assessCourse(c,c.limit,c.exam),name:c.def.name,goalText:c.def.goal,detail,limit:c.limit,courseIndex:c.index,exam:c.exam,complete:c.progress>=.999};
}
function courseTick(prev,s,dt){
 if(!course||course.finished)return null;const c=course;
 // Exam time starts at the first unlock and cannot be paused with the safety lock.
 if(s.engine&&s.unlocked)c.started=true;if(c.started)c.elapsed+=Math.max(0,dt);
 if(s.engine&&s.unlocked){
  if(c.def.kind==='axes')for(const [i,key] of ['b','a','k','swing'].entries()){const d=s[key]-prev[key];c.axes[i*2+(d<0?1:0)]+=Math.abs(d)}
  if(c.def.kind==='targets'&&c.targetIndex<c.targets.length){const target=c.targets[c.targetIndex],spec=bucketSpec(s),tip=toolPoint(s,0,spec.tip[0],spec.tip[1]),error=Math.hypot(tip.x-target.x,tip.y-target.y,tip.z-target.z);if(error<Math.max(.14,machineProfile(s).bucket*.24)){c.hold+=dt;if(c.hold>=.40){target.mesh.material=markGreen;c.targetIndex++;c.hold=0}}else c.hold=0}
  if(courseBlocked&&c.elapsed-c.lastHit>.8){c.hits++;c.lastHit=c.elapsed}
 }
 if(c.truck){if(!c.cycleOpen&&soil>=Math.max(.008,c.bucketCap*.20)&&!dumping){c.cycleOpen=true;c.cycleVolume=0}refreshTruck(c)}courseBlocked=false;c.clock+=dt;if(c.clock<.20)return c.last;c.clock=0;c.last=courseStatus(s);return c.last;
}
function finishCourse(s){if(!course)return null;if(course.truck){if(drops.length&&!(course.exam&&course.elapsed>=course.limit))return null;course.submitted=true}const result=courseStatus(s);course.finished=true;return result}

function resetTerrain(){fillUpY=1;fillUpZ=0;priorToolVelocity=null;lastFillNY=lastFillNZ=NaN;clearCourse();heights.set(initial);looseDepth.fill(0);looseClay.fill(0);looseGravel.fill(0);looseRGB.fill(0);moistureInfo.fill(0);soilClock.value=0;fracture.fill(0);damage.fill(0);for(let i=0;i<pos.count;i++){pos.setY(i,heights[i]);paintVertex(i)}pos.needsUpdate=true;geo.attributes.color.needsUpdate=true;geo.attributes.terrainInfo.needsUpdate=true;geo.attributes.fractureInfo.needsUpdate=true;geo.attributes.moistureInfo.needsUpdate=true;geo.computeVertexNormals();soil=0;soilMass=0;soilClay=0;soilGravel=0;soilR=soilG=soilB=soilWet=0;pendingCut=0;workMode='';excavationLoad=0;bodyPitch=bodyRoll=0;hydraulicRelief=jacking=false;previousTip=null;previousK=null;previousA=null;dumping=false;spillDelay=0;carried.visible=false;incoming.length=drops.length=0;intake.count=falling.count=0;dirty=false;unstable.clear();lastSoilInfo='';lastFill=-1;lastFillTime=-1}
// Isolate arm/bucket cutting travel from boom, swing and track motion.
function scoopTravel(b,a,k,oldA,oldK,tipY,tipZ){
 if(oldA===null||oldK===null||!(a<oldA-1e-8||k<oldK-1e-8))return 0;
 const point=(aa,kk)=>{const t=b+aa+kk;return [1.65*Math.sin(b+aa)+tipY*Math.cos(t)+tipZ*Math.sin(t),1.65*Math.cos(b+aa)-tipY*Math.sin(t)+tipZ*Math.cos(t)]};
 const p=point(a,k),q=point(oldA,oldK),t=b+a+k;
 const ny=-.9*Math.cos(t)+.44*Math.sin(t),nz=.9*Math.sin(t)+.44*Math.cos(t);
 return Math.max(0,(p[0]-q[0])*ny+(p[1]-q[1])*nz);
}

const bucketWidths=[.77,1.30,.38,0,0,.82,0,0];
function samplesFor(s){const q=bucketSpec(s);if(!q)return hydraulicSamples(s);const points=[];for(const x of [-q.W*.49,0,q.W*.49]){for(const [z,y] of q.shell.slice(0,-1))points.push([x,y,z,0]);points.push([x,q.lip[1],q.lip[0],1],[x,q.tip[0],q.tip[1],1]);}return points}
const toolSamples=Array.from({length:8},(_,att)=>{
 const points=[],bw=bucketWidths[att];
 if(bw){for(const xx of [-bw*.48,0,bw*.48]){
  for(const [zz,yy] of [[-.09,.035],[.025,.19],[.16,.32],[.32,.39],[.49,.38],[.63,.31],[.74,.23],[.12,-.095]])points.push([xx,yy,zz,0]);
  points.push([xx,.18,.79,1]);if(att!==1)points.push([xx,.26,.97,1]);
 }}else if(att===3){for(const [zz,yy] of [[.12,-.15],[.45,-.20],[.85,-.20],[.96,-.12],[1.32,0]])points.push([0,yy,zz,0],[.17,yy,zz,0],[-.17,yy,zz,0])}
 else if(att===4){for(const xx of [-.29,0,.29])for(const zz of [.2,.5,.95])points.push([xx,-.30,zz,0],[xx,.30,zz,0])}
 else if(att===6){for(const xx of [-.12,0,.12])for(const zz of [.4,.8,1.20])points.push([xx,-.40,zz,0],[xx,.40,zz,0])}
 else{for(const xx of [-.26,0,.26])for(const zz of [.35,.65,1.10])points.push([xx,-.28,zz,0],[xx,.25,zz,0])}
 return points;
});
function bodyFrame(s){
 const pitch=s.bodyPitch??bodyPitch,roll=s.bodyRoll??bodyRoll,cy=Math.cos(s.yaw),sy=Math.sin(s.yaw),cp=Math.cos(pitch),sp=Math.sin(pitch),cr=Math.cos(roll),sr=Math.sin(roll),cs=Math.cos(s.swing),ss=Math.sin(s.swing);
 let y=heightAt(-s.x,s.z);
 if(Math.abs(pitch)+Math.abs(roll)>1e-7){
  const p=machineProfile(s);
  // Keep at least the supporting track edge on the ground; never sink the opposite track.
  for(const x of [-p.width*.48,p.width*.48])for(const z of [-p.track*.49,p.track*.49]){
   const xx=x*cr,yy=x*sr*cp-z*sp,zz=x*sr*sp+z*cp;
   y=Math.max(y,heightAt(-s.x+xx*cy-zz*sy,s.z+xx*sy+zz*cy)-yy);
  }
 }
 return {pitch,roll,cy,sy,cp,sp,cr,sr,cs,ss,y};
}
function bodyWorld(s,x,y,z,f=bodyFrame(s)){
 const x0=-x*f.cs-z*f.ss,z0=-x*f.ss+z*f.cs,x1=x0*f.cr-y*f.sr,y1=x0*f.sr+y*f.cr,y2=y1*f.cp-z0*f.sp,z2=y1*f.sp+z0*f.cp;
 return {x:-s.x+x1*f.cy-z2*f.sy,y:f.y+y2,z:s.z+x1*f.sy+z2*f.cy};
}
const STEEL_TOLERANCE=.012;
function structureSections(s){
 const {B,A,X,Y,Z,sc,p}=rig(s),f=bodyFrame(s),out=[],wx=p.width/2.8;
 for(const [part,slices,angle,baseY,baseZ,longScale,w,h] of [
  ['boom',boomSteel,s.b,Y*sc,Z*sc,B*sc/cadBoomLen,p.width*.12,p.width*.14],
  ['arm',armSteel,s.b+s.a,(Y+B*Math.sin(s.b))*sc,(Z+B*Math.cos(s.b))*sc,A*sc/2.9,p.width*.095,p.width*.10]
 ]){
  const sn=Math.sin(angle),cs=Math.cos(angle);
  for(const slice of slices){
   const points=slice.map(([x,y,z])=>bodyWorld(s,X*sc+x*wx,baseY+(y*cs+z*sn)*longScale,baseZ+(z*cs-y*sn)*longScale,f));
   out.push({part,points,ds:.18*longScale,w,h});
  }
 }
 return out;
}
function structureDepth(s){
 let depth=0;for(const section of structureSections(s))for(const pt of section.points)depth=Math.max(depth,heightAt(pt.x,pt.z)-pt.y);
 return depth;
}
const steelClear=(depth,previous=0)=>depth<=Math.max(STEEL_TOLERANCE,previous)+1e-6;
function collisionDepth(s,cutting,steel=structureDepth(s),boomPress=false){
 const {B,A,X,Y,Z}=rig(s);const angle=s.b+s.a+s.k,armAngle=s.b+s.a,sc=s.scale,f=bodyFrame(s);
 const hy=Y+B*Math.sin(s.b)+A*Math.sin(armAngle),hz=Z+B*Math.cos(s.b)+A*Math.cos(armAngle);
 let worst=0;
 const teeth=boomPress&&(bucketSpec(s)?.teeth??0)>0;
 function sample(xx,yy,zz,lip){
  const pt=bodyWorld(s,(X+xx)*sc,yy*sc,zz*sc,f),surface=heightAt(pt.x,pt.z),depth=surface-pt.y;
  let allow=(lip?(cutting?.22:.035):(cutting?.075:.018))*sc;
  if(boomPress&&depth>0){
   const g=materialAt(s,pt.x,pt.z,surface-.001),firm=g.paved||isRock(g)||g.resistance>=230;
   // Static indentation only: real teeth get a little bite in soft soil.
   // The shell, blunt edges and firm ground never get excavation clearance.
   allow=firm?.003:lip&&teeth?Math.min(.045,.023*sc*Math.sqrt(75/Math.max(25,g.resistance))):.004;
  }
  worst=Math.max(worst,depth-allow);
 }
 for(const [xx,yy,zz,lip] of samplesFor(s)){sample(xx,hy+yy*Math.cos(angle)+zz*Math.sin(angle),hz-yy*Math.sin(angle)+zz*Math.cos(angle),lip)}
 worst=Math.max(worst,steel-STEEL_TOLERANCE);
 return worst;
}

function toolPoint(s,xx,yy,zz){
 const {B,A,X,Y,Z}=rig(s);const angle=s.b+s.a+s.k,armAngle=s.b+s.a,t=s.yaw+s.swing,cs=Math.cos(t),sn=Math.sin(t),sc=s.scale;
 const lx=X+xx,ly=Y+B*Math.sin(s.b)+A*Math.sin(armAngle)+yy*Math.cos(angle)+zz*Math.sin(angle),lz=Z+B*Math.cos(s.b)+A*Math.cos(armAngle)-yy*Math.sin(angle)+zz*Math.cos(angle);
 return bodyWorld(s,lx*sc,ly*sc,lz*sc);
}

 // Lip, belly and rigid sides are separate contact surfaces.
function contactProfile(s){
 const q=bucketSpec(s);if(!q)return null;const bw=q.W,[ty,tz]=q.tip;
 const lip=toolPoint(s,0,ty,tz),back=toolPoint(s,0,q.shell[4][1],q.shell[4][0]);
 const t=s.yaw+s.swing,axis={x:-Math.cos(t),z:-Math.sin(t)};
 let edgeGap=Infinity,backGap=Infinity,lowestBack=back,backLocal=q.shell[4],lowY=Infinity;
 for(const f of [-.47,0,.47]){
  const p=toolPoint(s,bw*f,ty,tz);edgeGap=Math.min(edgeGap,p.y-heightAt(p.x,p.z));
  for(const [z,y] of q.shell.slice(1,-1)){const pt=toolPoint(s,bw*f,y,z),gap=pt.y-heightAt(pt.x,pt.z);if(gap<backGap)backGap=gap;const center=toolPoint(s,0,y,z);if(center.y<lowY){lowY=center.y;lowestBack=center;backLocal=[z,y]}}
 }
 const angle=s.b+s.a+s.k,backDown=Math.cos(angle)<-.10;
 return {bw,lip,back:lowestBack,backLocal,axis,edgeGap,backGap,backDown,ny:q.normalY,nz:q.normalZ};
}
function redistribute(p,axis,width,amount,dx,dz,mix=mixAt(p.x,p.z)){
 if(amount<=0)return;
 let length=Math.hypot(dx,dz);if(length<1e-8){dx=-axis.z;dz=axis.x;length=1}
 const r=Math.max(step*1.45,width*.34),off=width*.58+step*.65;
 for(const sign of [-1,1]){
  const xx=p.x+axis.x*off*sign+dx/length*step*.6,zz=p.z+axis.z*off*sign+dz/length*step*.6;
  if(!deposit(xx,zz,amount*.5,r,mix))deposit(p.x,p.z,amount*.5,step*2,mix);
 }
}
function editStrip(p,axis,width,floor,limit,depth,s,armWeight=.7,alignment=1,breaking=false){
 const {cells}=edgeWeights(p.x,p.z,axis.x,axis.z,width,Math.max(step*.65,depth));
 let volume=0;
 for(const [i,w] of cells){
  const old=heights[i],g=layerForVertex(i,old,s?Number(s.groundType):terrainMode);
  if(g.paved||isRock(g)||(s&&maxBiteDepth(s,width,armWeight,g,alignment)<=0))continue;
  const layerLimit=looseDepth[i]>.0001?old-looseDepth[i]:-Infinity,available=Math.max(0,old-Math.max(floor,layerLimit));
  let rate=1;
  if(breaking&&available>1e-6&&looseDepth[i]<.0001){
   const mix=vertexMix(i),cohesion=Math.min(.9,(g.resistance>=230?.48:.10)+.36*mix[0]+.16*mix[1]);
   // Stable spatial variation means the same soil patch breaks in chunks, not random flicker.
   const grain=.5+.5*Math.sin(i*12.9898+Math.floor(old*13)*78.233);
   crackCell(i,limit*w*(5+8*cohesion));
   rate=1-cohesion*.32+cohesion*.48*grain+cohesion*.26*fracture[i];
   // Damage adjoining banks only when a real blade contact occurs; they remain solid until cut.
   if(cohesion>.18)for(const j of [i-1,i+1,i-stride,i+stride])if(j>=0&&j<heights.length&&looseDepth[j]<.0001&&Math.abs(heights[j]-old)<.35&&!layerForVertex(j).paved&&!isRock(layerForVertex(j)))crackCell(j,limit*w*cohesion*.75);
  }
  const d=Math.min(available,limit*w*rate);if(d>0){change(i,old-d);volume+=d*step*step}
 }
 return volume;
}

// Hydraulic tools grade only using their real lowest contact points, not a
// fictional full-width bucket. Hammering and jaw actuation are not grading.
function hydraulicGradeProfile(prev,next){
 if(bucketSpec(next)||next.att===3&&next.aux||prev.aux!==next.aux)return null;
 const points=hydraulicSamples(next);if(!points.length)return null;
 const sc=next.scale,t=next.yaw+next.swing,axis={x:-Math.cos(t),z:-Math.sin(t)},contacts=[];
 let low=Infinity;
 for(const local of points){
  const [x,y,z]=local,q=toolPoint(next,x,y,z),o=toolPoint(prev,x,y,z);
  low=Math.min(low,q.y);contacts.push({local,q,o});
 }
 const lowest=contacts.reduce((a,b)=>a.q.y<b.q.y?a:b);
 const p={back:lowest.q,axis},prior=lowest.o,dx=p.back.x-prior.x,dz=p.back.z-prior.z,dy=p.back.y-prior.y,slide=Math.hypot(dx,dz);
 if(slide<1e-7||Math.abs(dy)>slide*.95)return null;
 const near=contacts.filter(v=>v.q.y<=low+Math.max(.045,sc*.075));
 const gap=Math.min(...near.map(v=>v.q.y-heightAt(v.q.x,v.q.z)));
 if(gap>.045*sc||gap<-.25*sc)return null;
 const spanX=Math.max(...near.map(v=>v.local[0]))-Math.min(...near.map(v=>v.local[0]));
 const spanZ=Math.max(...near.map(v=>v.local[2]))-Math.min(...near.map(v=>v.local[2]));
 const width=Math.max(step*.60,spanX*sc+sc*.10),spec={H:Math.max(.22,sc*.35)/sc,D:Math.max(step*2,spanZ*sc+.15)/sc};
 return {p,g:{prior,dx,dz,dy,slide,width,sc,spec,contacts:near}};
}
function gradingMotion(prev,next,old,p){
 if(!old||!p)return null;
 const spec=bucketSpec(next),sc=next.scale,width=p.bw*sc,[z,y]=p.backLocal;
 const prior=toolPoint(prev,0,y,z),dx=p.back.x-prior.x,dz=p.back.z-prior.z,dy=p.back.y-prior.y,slide=Math.hypot(dx,dz);
 if(slide<1e-7||Math.abs(dy)>slide*(next.att===1?.90:1.0))return null;
 const heelFirst=p.backGap<=p.edgeGap+.025*sc;
 const flatEdge=p.lip.y-p.back.y<spec.H*sc*.30&&p.lip.y-p.back.y>-.055*sc;
 const lipBiting=p.edgeGap<p.backGap-.035*sc&&p.lip.y<p.back.y-.035*sc;
 if(lipBiting||!(heelFirst||flatEdge)||Math.min(p.backGap,p.edgeGap)>.045*sc||Math.min(p.backGap,p.edgeGap)<-Math.max(.32*sc,spec.H*sc*.40))return null;
 // A deliberate inward curl with teeth down remains an excavation, not grading.
 if(next.att!==1&&next.k<prev.k-.001&&p.edgeGap<.025*sc&&p.lip.y<p.back.y-.025*sc)return null;
 return {prior,dx,dz,dy,slide,width,sc,spec};
}
function gradeStrip(prev,next,p,g){
 const {prior,dx,dz,dy,slide,width,sc,spec}=g,ux=dx/slide,uz=dz/slide;
 const floor=p.back.y,slope=dy/slide,axis=p.axis,cellArea=step*step;
 const envelope=new Map();
 // Sweep the actual bottom shell AND cutting lip through the commanded path.
 // Retain the lowest surface over each cell, including the 2.2m slope bucket's full width.
 const sampleCount=Math.max(1,Math.ceil(slide/(step*.45)));
 if(g.contacts){
  const patch=Math.max(step*.65,Math.min(.22*sc,width));
  for(const {q,o} of g.contacts)for(let k=0;k<=sampleCount;k++){
   const f=k/sampleCount,x=o.x+(q.x-o.x)*f,z=o.z+(q.z-o.z)*f,y=o.y+(q.y-o.y)*f;
   for(const [i,w] of edgeWeights(x,z,axis.x,axis.z,patch,patch).cells){
    const target=y+.009*sc+(1-w)*step*.08;
    if(!envelope.has(i)||target<envelope.get(i))envelope.set(i,target);
   }
  }
 }else{
 const curve=[...spec.shell,[spec.tip[1],spec.tip[0]]];
 for(let seg=0;seg<curve.length-1;seg++){
  const [z0,y0]=curve[seg],[z1,y1]=curve[seg+1],n=Math.max(1,Math.ceil(Math.hypot(z1-z0,y1-y0)*sc/(step*.45)));
  for(let j=0;j<=n;j++){
   const t=j/n,yy=y0+(y1-y0)*t,zz=z0+(z1-z0)*t,q=toolPoint(next,0,yy,zz),oldQ=toolPoint(prev,0,yy,zz);
   if(Math.min(q.y-floor,oldQ.y-prior.y)>Math.max(.10*sc,spec.H*sc*.20))continue;
   for(let k=0;k<=sampleCount;k++){
    const f=k/sampleCount,x=oldQ.x+(q.x-oldQ.x)*f,z=oldQ.z+(q.z-oldQ.z)*f,y=oldQ.y+(q.y-oldQ.y)*f;
    for(const [i,w] of edgeWeights(x,z,axis.x,axis.z,width,step*.75).cells){
     const target=y+.009*sc+(1-w)*step*.10;
     if(!envelope.has(i)||target<envelope.get(i))envelope.set(i,target);
    }
   }
  }
 }
 }
 const plan=[];let total=0,source=[0,0,0,0,0,0];
 for(const [i,target] of envelope){
  const old=heights[i],material=layerForVertex(i,old,Number(next.groundType)),bite=maxBiteDepth(next,width,.65,material,.85);
  if(bite<=0)continue;
  const layerLimit=looseDepth[i]>.0001?old-looseDepth[i]:-Infinity;
  const depth=Math.min(Math.max(0,old-Math.max(target,layerLimit)),bite,slide*5.0+.0005);
  if(depth<=1e-7)continue;
  const vol=depth*cellArea,mix=excavationMix(i,depth);
  plan.push({i,old,depth});total+=vol;for(let k=0;k<6;k++)source[k]+=vol*mix[k];
 }
 if(total<=1e-10)return 0;
 // Shave only as much as the machine can displace on this pass, not the
 // entire depth of a mound in one frame.
 const strength=diggingForce(next,width,.65),workLimit=width*slide*Math.min(spec.H*sc*.48,.12+strength/(width*220))*2.2;
 const factor=Math.min(1,workLimit/total),removed=total*factor,mix=source.map(v=>v/total);
 for(const v of plan)change(v.i,v.old-v.depth*factor);
 let remaining=removed;
 // Fill hollows inside the swept footprint, strictly below the working plane.
 const fill=[];
 for(const [i,target] of envelope){
  const room=Math.max(0,target-.012*sc-heights[i])*cellArea;
  if(room>1e-8)fill.push({i,room});
 }
 const room=fill.reduce((sum,q)=>sum+q.room,0),fillVolume=Math.min(remaining,room);
 if(fillVolume>0&&room>0){for(const q of fill)change(q.i,heights[q.i]+fillVolume*q.room/room/cellArea,undefined,undefined,mix);remaining-=fillVolume}
 // Excess travels in the actual push/pull direction. Put it in hollows first,
 // then in a broad windrow just ahead of the leading edge, never inside the sole.
 if(remaining>1e-10){
  let front=0;
  for(const i of envelope.keys())front=Math.max(front,(pos.getX(i)-p.back.x)*ux+(pos.getZ(i)-p.back.z)*uz);
  const lead=front+step*.55,run=Math.max(step*2.4,spec.D*sc*.80),cells=[];
  brush(p.back.x+ux*(lead+run*.5),p.back.z+uz*(lead+run*.5),Math.hypot(width*.7,run*.65)+step,(i)=>{
   if(envelope.has(i))return;
   const x=pos.getX(i)-p.back.x,z=pos.getZ(i)-p.back.z,f=x*ux+z*uz,side=Math.abs(x*axis.x+z*axis.z);
   if(f<lead-step*.25||f>lead+run||side>width*.55+step*.3)return;
   const target=floor+slope*f,space=Math.max(0,target-heights[i])*cellArea;
   const w=Math.max(.015,1-side/(width*.60+step*.4))*Math.max(.06,1-Math.abs(f-lead-run*.45)/(run*.65));
   cells.push({i,space,w});
  });
  const free=cells.reduce((sum,q)=>sum+q.space,0),amount=Math.min(remaining,free);
  if(amount>0&&free>0){for(const q of cells)change(q.i,heights[q.i]+amount*q.space/free/cellArea,undefined,undefined,mix);remaining-=amount}
  if(remaining>1e-10){
   const weight=cells.reduce((sum,q)=>sum+q.w,0);
   if(weight>0){for(const q of cells)change(q.i,heights[q.i]+remaining*q.w/weight/cellArea,undefined,undefined,mix)}
   else spreadDisplacedSoil(p,width,remaining,dx,dz,mix,new Set(envelope.keys()));
  }
 }
 return removed;
}

function sweptBucketFloor(s,spec,edge,prior,includeShell){
 const map=new Map(),sc=s.scale,width=spec.W*sc,axis=edge.axis;
 function add(pt,r){
  for(const [i,w] of edgeWeights(pt.x,pt.z,axis.x,axis.z,width,r).cells){
   // Nearby grid points support the continuous collision interpolation.
   const floor=pt.y+.015*sc+(1-w)*step*.24;
   if(!map.has(i)||floor<map.get(i))map.set(i,floor);
  }
 }
 add(edge.lip,Math.max(step,Math.hypot(edge.lip.x-prior.lip.x,edge.lip.z-prior.lip.z)+step*.6));
 if(includeShell){
  const curve=[...spec.shell,[spec.tip[1],spec.tip[0]]];
  for(let i=0;i<curve.length-1;i++){
   const [z0,y0]=curve[i],[z1,y1]=curve[i+1],count=Math.max(1,Math.ceil(Math.hypot(z1-z0,y1-y0)*sc/(step*.45)));
   for(let j=0;j<=count;j++){const t=j/count;add(toolPoint(s,0,y0+(y1-y0)*t,z0+(z1-z0)*t),step*.8)}
  }
 }
 return map;
}
// A local passive-failure wedge ahead of a buried cutting edge. The inclined
// failure plane meets the free surface; its strength and geometry are soil dependent.
// This is a heightfield approximation of shear failure, not a DEM particle solver.
function shearWedge(s,spec,edge,prior,armWeight,alignment,stroke,advance){
 const out=new Map(),width=spec.W*s.scale,H=spec.H*s.scale,D=spec.D*s.scale;
 if(stroke<=1e-7||advance<=1e-7||alignment<.045)return out;
 const dx=edge.lip.x-prior.lip.x,dz=edge.lip.z-prior.lip.z,ds=Math.hypot(dx,dz);
 const angle=s.b+s.a+s.k,t=s.yaw+s.swing,mz=-edge.ny*Math.sin(angle)+edge.nz*Math.cos(angle);
 let ux=ds>stroke*.12?dx/ds:-Math.sin(t)*Math.sign(mz||-1),uz=ds>stroke*.12?dz/ds:Math.cos(t)*Math.sign(mz||-1);
 const g=materialAt(s,edge.lip.x,edge.lip.z,heightAt(edge.lip.x,edge.lip.z)-.001);
 const bite=maxBiteDepth(s,width,armWeight,g,alignment);
 if(bite<=0)return out;
 const mix=familyMix(g),cohesion=Math.min(.88,.09+mix[0]*.64+mix[1]*.13+(g.resistance>=230?.18:0));
 const inclination=(37+cohesion*23+mix[1]*5)*Math.PI/180,gradient=Math.tan(inclination);
 const near=Math.min(D*.48,Math.max(step*.8,bite*.8)),bank=Math.max(heightAt(edge.lip.x,edge.lip.z),heightAt(edge.lip.x+ux*near,edge.lip.z+uz*near));
 // Actual bank height, not depth below the original surface: don't excavate empty air.
 const depth=Math.max(0,bank-edge.lip.y);
 if(depth<Math.max(.025,H*.055))return out;
 const height=Math.min(depth,H*1.12,bite*1.9),run=Math.min(D*.85,height/gradient);
 if(run<.025)return out;
 const freeSurfaceY=edge.lip.y+height;
 const reach=Math.hypot(width*.55,run)+step;
 brush(edge.lip.x+ux*run*.48,edge.lip.z+uz*run*.48,reach,(i)=>{
  const x=pos.getX(i)-edge.lip.x,z=pos.getZ(i)-edge.lip.z,along=x*ux+z*uz,side=Math.abs(x*edge.axis.x+z*edge.axis.z);
  if(along<-.18*step||along>run+step*.25||side>width*.5+step*.2)return;
  const material=layerForVertex(i,heights[i],Number(s.groundType));
  if(maxBiteDepth(s,width,armWeight,material,alignment)<=0)return;
  const taper=Math.max(0,1-Math.pow(side/Math.max(.01,width*.57),4));
  const plane=edge.lip.y+Math.max(0,along)*gradient+(1-taper)*height*.5;
  const available=Math.min(height,Math.max(0,heights[i]-plane),Math.max(0,freeSurfaceY-plane));
  if(available<=.002)return;
  const strength=Math.min(1,bite/Math.max(.02,available)),priorDamage=fracture[i];
  // Cohesive banks store strain before detaching a larger increment; sand flows
  // progressively. The transaction restores cracks as well as volume on rollback.
  const damage=advance/Math.max(.035,H*.16)*(.8+strength)*taper;
  crackCell(i,damage);
  const release=cohesion>.35?Math.max(.08,Math.min(1,(priorDamage+damage-.16)*2.7)):.65+.35*strength;
  const limit=Math.min(available,bite,advance*(2.5+3*cohesion)*strength*release*taper);
  if(limit>1e-7)out.set(i,{limit,plane,cohesion});
 });
 return out;
}
function spreadDisplacedSoil(p,width,amount,dx,dz,mix,excluded){
 if(amount<=1e-10)return;
 const len=Math.hypot(dx,dz),ux=len>1e-6?dx/len:-p.axis.z,uz=len>1e-6?dz/len:p.axis.x;
 const r=Math.max(step*2.5,width*.8),center={x:p.lip.x-ux*width*.35,z:p.lip.z-uz*width*.35},cells=[];
 let total=0;
 brush(center.x,center.z,r+width*.8,(i,w)=>{
  if(excluded.has(i)||w<=0)return;
  const x=pos.getX(i)-p.lip.x,z=pos.getZ(i)-p.lip.z,side=Math.abs(x*p.axis.x+z*p.axis.z);
  if(side<width*.52+step*.3)return;
  const h=Math.max(0,heights[i]-initial[i]),weight=w*w/(1+h*5);
  cells.push([i,weight]);total+=weight;
 });
 if(total<=0){redistribute(p.lip,p.axis,width,amount,dx,dz,mix);return}
 for(const [i,w] of cells)change(i,heights[i]+amount*w/total/(step*step),undefined,undefined,mix);
}
// A nearly straight stick swipe still predominantly presses down. Preserve
// actual joint movement, but don't let incidental arm/curl open a cut.
// Calibrated against normalized axes because the curl moves much faster.
function isBoomPress(lower,arm,curl){
 return lower>1e-8&&Math.hypot(arm,curl)<=lower*.34;
}
function boomDominates(prev,next){
 return next.boomPressIntent===true||isBoomPress((prev.b-next.b)/.18,(next.a-prev.a)/.68,(next.k-prev.k)/.76);
}
function preCut(prev,next){
 if(boomDominates(prev,next))return '';
 const old=contactProfile(prev),p=contactProfile(next);if(!p||!old){const q=hydraulicGradeProfile(prev,next);if(!q)return '';const removed=gradeStrip(prev,next,q.p,q.g);return removed>0?'整地':'背面接地'}
 const dx=p.lip.x-old.lip.x,dz=p.lip.z-old.lip.z,dy=p.lip.y-old.lip.y,horiz=Math.hypot(dx,dz),travel=Math.hypot(horiz,dy),width=p.bw*next.scale;
 const actuated=Math.abs(next.a-prev.a)+Math.abs(next.k-prev.k)>1e-8,closing=next.k<prev.k-1e-8,pulling=next.a<prev.a-1e-8;
 if(travel<1e-8)return '';
 const grade=gradingMotion(prev,next,old,p);if(grade){const removed=gradeStrip(prev,next,p,grade);return removed>0?'整地':'背面接地'}
 if(!actuated)return '';
 const angle=next.b+next.a+next.k,t=next.yaw+next.swing,sc=next.scale;
 const forward=-Math.sin(t)*dx+Math.cos(t)*dz;
 const mouthZ=-p.ny*Math.sin(angle)+p.nz*Math.cos(angle),mouthY=p.ny*Math.cos(angle)+p.nz*Math.sin(angle);
 const into=forward*mouthZ+dy*mouthY;
 const shallow=horiz>1e-7&&Math.abs(dy)<horiz*.70;
 const lipFirst=p.edgeGap<p.backGap-.006*sc;
 const engaged=(closing||pulling)&&into>travel*.045&&Math.min(p.edgeGap,p.backGap)<.012*sc&&(p.edgeGap<.08*sc||old.edgeGap<.025*sc);
 const shallowCut=shallow&&pulling&&forward<0&&mouthZ<-.10&&lipFirst&&p.edgeGap<.012*sc&&p.edgeGap>-.20*sc;
 const deepCut=engaged;
 const heel=p.backGap<.045*sc&&(p.backGap<=p.edgeGap+.008*sc||(!shallowCut&&!deepCut&&p.backDown));
 if(heel&&!shallowCut&&!deepCut){
  const gx=p.back.x-old.back.x,gz=p.back.z-old.back.z,gy=p.back.y-old.back.y,slide=Math.hypot(gx,gz);
  if(slide>1e-7&&Math.abs(gy)<slide*1.1&&p.backGap>-.16*sc){
   const mid={x:(p.back.x+old.back.x)*.5,z:(p.back.z+old.back.z)*.5,y:(p.back.y+old.back.y)*.5};
   const removed=editStrip(mid,p.axis,width,mid.y,Math.min(.07*sc,slide*2.0),slide+step*.55,next);
   redistribute(mid,p.axis,width,removed,gx,gz);return removed>0?'整地':'背面接地';
  }return '背面接地';
 }
 if(!shallowCut&&!deepCut)return '';
 const aw=Math.abs(next.a-prev.a)/(Math.abs(next.a-prev.a)+Math.abs(next.k-prev.k)+1e-9);
 const cap=bucketPayloadCapacity(next)*(1+HEAP_EXTRA);
 const scooping=pulling||closing,spec=bucketSpec(next),alignment=Math.max(0,Math.min(1,into/Math.max(1e-8,travel)));
 const n=Math.min(12,Math.max(1,Math.ceil(travel/(step*.18))));
 let taken=0,mass=0,clay=0,gravel=0,rgb=[0,0,0],wetSum=0,pressed=0,pressMix=[0,0,0,0,0,0],prior=old;const excluded=new Set();
 for(let j=1;j<=n;j++){
  const q={...next};for(const key of ['x','z','yaw','swing','b','a','k'])q[key]=prev[key]+(next[key]-prev[key])*j/n;
  const edge=contactProfile(q);
  if(Math.min(edge.edgeGap,edge.backGap)>=-.0003*sc||(!scooping&&edge.edgeGap>=edge.backGap-.004*sc)){prior=edge;continue}
  const center={x:(edge.lip.x+prior.lip.x)*.5,z:(edge.lip.z+prior.lip.z)*.5};
  const sx=edge.lip.x-prior.lip.x,sz=edge.lip.z-prior.lip.z,sy=edge.lip.y-prior.lip.y,stroke=Math.hypot(sx,sz,sy);
  let penetration=0;for(let k=0;k<9;k++){const off=(k/8-.5)*width;penetration+=Math.max(0,heightAt(edge.lip.x+edge.axis.x*off,edge.lip.z+edge.axis.z*off)-edge.lip.y)}penetration/=9;
  const g=materialAt(q,edge.lip.x,edge.lip.z,heightAt(edge.lip.x,edge.lip.z)-.001),bite=maxBiteDepth(q,width,aw,g,alignment);
  if(bite<=0||(!scooping&&penetration<.0003*sc)){prior=edge;continue}
  const curl=closing?Math.abs(next.k-prev.k)*Math.hypot(...spec.tip)*sc/n:0,pull=pulling?Math.max(0,-forward)/n:0;
  const advance=scooping?Math.min(stroke,Math.max(0,into)/n+curl*.28,pull+curl):Math.min(stroke,Math.max(0,-sy));
  // Face thickness includes the continuous swept shell immediately behind the teeth,
  // limited by available digging force and the actual depth of contact.
  const cutDepth=Math.min(bite,Math.max(penetration,-edge.backGap,0));
  const envelope=sweptBucketFloor(q,spec,edge,prior,scooping&&engaged);
  const wedge=scooping&&engaged?shearWedge(q,spec,edge,prior,aw,alignment,stroke,advance):new Map();
  const plan=[];let potential=0,detachable=0;
  const candidates=new Set([...envelope.keys(),...wedge.keys()]);
  for(const i of candidates){
   const targetY=envelope.get(i)??Infinity;
   const before=heights[i],material=layerForVertex(i,before,Number(q.groundType)),localBite=maxBiteDepth(q,width,aw,material,alignment);
   if(localBite<=0)continue;
   const maxDepth=Math.min(localBite,Math.max(.001,stroke*3.8)),limit=looseDepth[i]>.0001?before-looseDepth[i]:-Infinity;
   const direct=Math.min(Math.max(0,before-Math.max(limit,targetY)),maxDepth),failure=wedge.get(i);
   const detached=failure?Math.min(failure.limit,Math.max(0,before-Math.max(limit,failure.plane)),localBite):0;
   // Avoid double-counting a column in both the shell and the failure wedge.
   const d=Math.max(direct,detached),broken=Math.max(0,detached-direct);
   if(d<=1e-9)continue;
   const mix=excavationMix(i,d),cohesion=Math.min(.85,(material.resistance>=230?.38:.08)+mix[0]*.40+mix[1]*.12);
   plan.push({i,before,d,mix,material,cohesion,broken});potential+=d*step*step;detachable+=broken*step*step;
  }
  if(potential<=0){prior=edge;continue}
  // Heightfield cells are finite: the old tiny swept-volume cap undercut the clearance
  // required for the bucket's actual shape, leaving its shell stuck against the bank.
  // Remove only contacted cells, with a local force-limited increment and available bucket volume.
  const swept=width*Math.max(advance,stroke*.25)*cutDepth;
  // Shell clearance and material capture are separate: a full bucket still cuts,
  // but only the volume actually swept through its mouth enters the bucket.
  const engagedHeight=Math.min(spec.H*sc,Math.max(cutDepth,-edge.backGap,stroke*2,step*.65));
  const sweptShell=width*stroke*engagedHeight*2.8;
  // The detached wedge supplies the mouth; a force-limited extra allowance
  // comes only from actually failed columns, not a larger arbitrary cut brush.
  const fractureBudget=Math.min(detachable,width*advance*Math.min(spec.H*sc,bite*1.7)*1.35);
  const budget=Math.min(potential,Math.max(swept,sweptShell)+fractureBudget);
  const ratio=Math.max(0,Math.min(1,budget/potential));
  const capture=scooping?Math.min(Math.max(0,cap-soil-taken),budget,width*Math.max(0,advance)*cutDepth*(.82+.18*alignment)+Math.min(fractureBudget,detachable*ratio)*(.7+.25*alignment)):0;
  const captureFraction=budget>0?Math.min(1,capture/budget):0;
  for(const i of candidates)excluded.add(i);
  for(const cell of plan){
   const {i,before,d,mix,material,cohesion}=cell,vol=d*ratio*step*step;
   if(vol<=1e-10)continue;
   crackCell(i,d*ratio*(5+8*cohesion));change(i,before-vol/(step*step));
   const accepted=vol*captureFraction,overflow=vol-accepted;
   taken+=accepted;mass+=accepted*material.weight/9.81;clay+=accepted*mix[0];gravel+=accepted*mix[1];
   const m=mix.length>=6?mix:[...mix.slice(0,2),...soilRGB(material),freshMoisture(material,0)];
   for(let k=0;k<3;k++)rgb[k]+=accepted*m[k+2];
   wetSum+=accepted*m[5];pressed+=overflow;for(let k=0;k<6;k++)pressMix[k]+=overflow*m[k];
  }
  prior=edge;
 }
 if(pressed>1e-10)spreadDisplacedSoil(p,width,pressed,dx,dz,pressMix.map(x=>x/pressed),excluded);
 if(taken<=1e-10&&pressed<=1e-10)return '';
 soil+=taken;soilMass+=mass;soilClay+=clay;soilGravel+=gravel;soilR+=rgb[0];soilG+=rgb[1];soilB+=rgb[2];soilWet+=wetSum;pendingCut+=taken;
 return shallow?'鋤取り':'掘削';
}
function jackAgainstGround(prev,requested,boomPress=false){
 if(requested.b>=prev.b-1e-9||Math.abs(requested.a-prev.a)+Math.abs(requested.k-prev.k)>.002||Math.abs(requested.x-prev.x)+Math.abs(requested.z-prev.z)>.002)return null;
 const old=contactProfile(prev),target=contactProfile(requested);if(!old||!target)return null;
 const pt=target.edgeGap<target.backGap?target.lip:target.back,g=materialAt(requested,pt.x,pt.z,heightAt(pt.x,pt.z)-.001);
 if(!(g.paved||isRock(g)||g.resistance>=230)||Math.min(target.edgeGap,target.backGap)>-.001)return null;
 const p=machineProfile(prev),reach=Math.hypot(pt.x+prev.x,pt.z-prev.z),support=Math.min(p.width*.48,p.track*.49);
 const [bucket,arm]=DIG_FORCE[MACHINE_PROFILES.indexOf(p)],available=(bucket*.70+arm*.30)*.85,required=machineWeight(prev)*support/Math.max(support,reach+support);
 if(available<required||reach<support*.9)return null;
 const dx=pt.x+prev.x,dz=pt.z-prev.z,cy=Math.cos(prev.yaw),sy=Math.sin(prev.yaw),localX=dx*cy+dz*sy,localZ=-dx*sy+dz*cy,len=Math.max(.01,Math.hypot(localX,localZ));
 const needed=Math.max(.001,-Math.min(target.edgeGap,target.backGap)-.008),d=Math.min(.018,needed/Math.max(.4,reach+support));
 const q={...requested,bodyPitch:Math.max(-.13,Math.min(.13,bodyPitch-d*localZ/len)),bodyRoll:Math.max(-.13,Math.min(.13,bodyRoll+d*localX/len))};
 // One correction step only; the existing rigid contact still rejects excessive penetration.
 const steel=structureDepth(q),oldSteel=structureDepth(prev);
 if(!steelClear(steel,oldSteel)||collisionDepth(q,false,steel,boomPress)>Math.max(boomPress?.0005:.004,collisionDepth(prev,false,oldSteel,boomPress))+1e-6||courseCollision(q))return null;
 return q;
}
// Effective slew torque in kNm, calibrated simulation estimates rather than
// manufacturer specifications. Side-loaded embedded steel cannot use curl force.
const SLEW_TORQUE=[2.2,8.5,13,23,40,70,110];
function slewContact(s,delta){
 const {p,sc}=rig(s),limit=SLEW_TORQUE[MACHINE_PROFILES.indexOf(p)],sign=Math.sign(delta)||1;
 let torque=0,structure=0,toolDepth=0,hard=false;
 const center={x:-s.x,z:s.z},reach=pt=>Math.hypot(pt.x-center.x,pt.z-center.z);
 for(const section of structureSections(s)){
  let depth=0,contact=null;
  for(const pt of section.points){const d=heightAt(pt.x,pt.z)-pt.y;if(d>depth){depth=d;contact=pt}}
  if(!contact||depth<=.012)continue;
  structure=Math.max(structure,depth);const g=materialAt(s,contact.x,contact.z,contact.y);
  if(g.paved||isRock(g)){hard=true;continue}
  const area=section.ds*Math.min(section.h+section.w*.45,depth)*.9;
  torque+=reach(contact)*area*(g.resistance*.78+g.weight*depth*1.6);
 }
 const spec=bucketSpec(s),samples=samplesFor(s),local=samples.filter(q=>sign*q[0]>=-1e-7),contacts=[];
 for(const q of local){const pt=toolPoint(s,q[0],q[1],q[2]),depth=heightAt(pt.x,pt.z)-pt.y;if(depth>.012)contacts.push({pt,depth});toolDepth=Math.max(toolDepth,depth)}
 if(contacts.length){
  const deepest=contacts.reduce((a,b)=>a.depth>b.depth?a:b);
  const g=materialAt(s,deepest.pt.x,deepest.pt.z,deepest.pt.y);
  if(g.paved||isRock(g))hard=true;
  const length=spec?spec.D*sc:Math.max(.18,p.bucket*.65),height=spec?spec.H*sc:Math.max(.20,p.bucket*.6);
  const area=length*Math.min(height,toolDepth)*.70;
  torque+=reach(deepest.pt)*area*(g.resistance*.70+g.weight*toolDepth*1.5);
 }
 // Sideways forcing of the arm itself is not a digging operation. An embedded
 // arm has to be withdrawn instead of passing through soil at constant depth.
 const embedded=structure>Math.max(.065,p.width*.055);
 const load=hard||embedded?Math.max(1.05,torque/limit):torque/limit;
 return {load,structure,toolDepth,blocked:hard||embedded||load>=1,contacts,limit};
}
function slewMotion(prev,next){
 const delta=next.swing-prev.swing;
 if(Math.abs(delta)<1e-9)return next;
 const start=slewContact(prev,delta),end=slewContact(next,delta),load=Math.max(start.load,end.load);
 excavationLoad=Math.max(excavationLoad,Math.min(1,load));
 if(start.blocked||end.blocked){
  hydraulicRelief=true;workMode='旋回抵抗';return {...next,swing:prev.swing,contact:true};
 }
 const factor=Math.max(0,1-load),target={...next,swing:prev.swing+delta*factor};
 // Keep low-resistance, shallow side scraping. Do not turn slew into a
 // full-width excavation or allow a buried arm to carve an invisible tunnel.
 const contact=slewContact(target,delta),oldStructure=structureDepth(prev);
 if(!steelClear(structureDepth(target),oldStructure)){
  workMode='旋回抵抗';return {...next,swing:prev.swing,contact:true};
 }
 const oldDepth=collisionDepth(prev,false),p=machineProfile(target),sideLimit=Math.min(.16,p.bucket*.15),patch=Math.max(step*.8,Math.min(.23,p.bucket*.28));
 if(contact.toolDepth>sideLimit){
  workMode='旋回抵抗';return {...next,swing:prev.swing,contact:true};
 }
 const plan=new Map();
 if(contact.toolDepth>.015&&Math.abs(target.swing-prev.swing)>1e-9){
  for(const {pt,depth} of contact.contacts){
   if(depth>sideLimit)continue;
   brush(pt.x,pt.z,patch,(i,w)=>{
    const material=layerForVertex(i,heights[i],Number(target.groundType));if(material.paved||isRock(material)||material.resistance>=230)return;
    const d=Math.min(Math.max(0,heights[i]-pt.y+.003),depth,Math.abs(target.swing-prev.swing)*Math.hypot(pt.x+target.x,pt.z-target.z)*2.2)*w;
    if(d>0)plan.set(i,Math.max(d,plan.get(i)||0));
   });
  }
 }
 const saved=terrainTransaction;terrainTransaction=new Map();
 let volume=0,mix=[0,0,0,0,0,0];
 for(const [i,d] of plan){const m=excavationMix(i,d),vol=d*step*step;for(let j=0;j<6;j++)mix[j]+=m[j]*vol;volume+=vol;change(i,heights[i]-d)}
 if(volume>1e-10){
  const q=contact.contacts.reduce((a,b)=>a.depth>b.depth?a:b).pt,t=target.yaw+target.swing,ux=-Math.cos(t)*Math.sign(delta),uz=-Math.sin(t)*Math.sign(delta);
  const point={lip:q,axis:{x:Math.sin(t),z:-Math.cos(t)}};
  spreadDisplacedSoil(point,patch,volume,ux,uz,mix.map(v=>v/volume),new Set(plan.keys()));
 }
 const ok=collisionDepth(target,false)<=Math.max(oldDepth,.018*target.scale)+.001&&steelClear(structureDepth(target),oldStructure)&&!courseCollision(target);
 if(!ok){const tx=terrainTransaction;terrainTransaction=null;for(const [i,[y,l,cl,gr,cr,r,g,b,wet,stamp]] of tx)change(i,y,l,[cl,gr,r,g,b],undefined,cr,[wet,stamp]);terrainTransaction=saved;workMode='旋回抵抗';return {...next,swing:prev.swing,contact:true}}
 terrainTransaction=saved;if(load>.04)workMode='旋回抵抗';return target;
}
function resolveMotion(prev,next){
 if(!next.active||!next.engine||!next.unlocked)return next;
 // Separate slew from the boom/arm/bucket sweep, so the grading and scoop
 // routines cannot accidentally erase a bank sideways. Lifting remains possible.
 if(Math.abs(next.swing-prev.swing)<1e-9)return resolveLinearMotion(prev,next);
 const joint=resolveLinearMotion(prev,{...next,swing:prev.swing});
 return slewMotion(joint,{...joint,swing:next.swing});
}
function resolveLinearMotion(prev,next){
 courseBlocked=false;hydraulicRelief=false;jacking=false;if(!next.active||!next.engine||!next.unlocked)return next;
 const requested={...next},boomPress=boomDominates(prev,next);
 const maySettle=next.b>prev.b+1e-8||Math.abs(next.x-prev.x)+Math.abs(next.z-prev.z)+Math.abs(next.yaw-prev.yaw)>.0001;
 function settle(q){
  if(!maySettle||Math.abs(bodyPitch)+Math.abs(bodyRoll)<1e-8)return q;
  const f=Math.abs(bodyPitch)+Math.abs(bodyRoll)<.00012?0:.88;
  const lowered={...q,bodyPitch:bodyPitch*f,bodyRoll:bodyRoll*f};
  const depth=structureDepth(q),lowerDepth=structureDepth(lowered);
  if(steelClear(lowerDepth,depth)&&collisionDepth(lowered,false,lowerDepth)<=Math.max(.004,collisionDepth(q,false,depth))+1e-6){
   bodyPitch=lowered.bodyPitch;bodyRoll=lowered.bodyRoll;
  }
  return q;
 }
 const keys=['x','z','yaw','swing','b','a','k'];
 if(keys.every(k=>Math.abs(next[k]-prev[k])<1e-9)){excavationLoad*=.82;workMode='';return next;}
 const before=soil,massBefore=soilMass,clayBefore=soilClay,gravelBefore=soilGravel,rBefore=soilR,gBefore=soilG,bBefore=soilB,wetBefore=soilWet,pendingBefore=pendingCut;
 const old=contactProfile(prev);let target=contactProfile(next),load=0;
 if(!boomPress&&old&&target&&!gradingMotion(prev,next,old,target)&&(next.a<prev.a-1e-8||next.k<prev.k-1e-8)){
  const dx=target.lip.x-old.lip.x,dz=target.lip.z-old.lip.z,dy=target.lip.y-old.lip.y,travel=Math.hypot(dx,dz,dy),horizontal=Math.hypot(dx,dz),width=target.bw*next.scale;
  const angle=next.b+next.a+next.k,t=next.yaw+next.swing,forward=-Math.sin(t)*dx+Math.cos(t)*dz,mz=-target.ny*Math.sin(angle)+target.nz*Math.cos(angle),my=target.ny*Math.cos(angle)+target.nz*Math.sin(angle);
  if(travel>1e-7&&Math.min(target.edgeGap,target.backGap)<.008*next.scale&&(target.edgeGap<.08*next.scale||old.edgeGap<.025*next.scale)&&(forward*mz+dy*my>travel*.055||(forward<0&&mz<-.1&&Math.abs(dy)<horizontal*.7))){
   const ux=horizontal>1e-7?dx/horizontal:Math.sin(t),uz=horizontal>1e-7?dz/horizontal:-Math.cos(t),aw=Math.abs(next.a-prev.a)/(Math.abs(next.a-prev.a)+Math.abs(next.k-prev.k)+1e-9);
   const ahead=Math.max(step*.75,width*.16),surface=Math.max(heightAt(target.lip.x,target.lip.z),heightAt(target.lip.x+ux*ahead,target.lip.z+uz*ahead));
   const g=materialAt(next,target.lip.x,target.lip.z,heightAt(target.lip.x,target.lip.z)-.001);// Hydraulic resistance slows cutting before the terrain edit. Do not apply a second
   // reduction to the same cut: it makes rigid bucket collision cancel every bite.
   const penetration=Math.max(0,surface-target.lip.y,-target.backGap),alignment=Math.max(0,Math.min(1,(forward*mz+dy*my)/travel)),fillRatio=soil/Math.max(.01,machineProfile(next).capacity*([1,1.15,.55,0,0,.8,0,0][next.att]||1));
   const response=cuttingResponse(next,width,aw,g,penetration,alignment,fillRatio);
   load=response.load;hydraulicRelief=response.blocked;
   const factor=response.speed;
   if(response.blocked){const raised=jackAgainstGround(prev,requested);if(raised){bodyPitch=raised.bodyPitch;bodyRoll=raised.bodyRoll;jacking=true;workMode='車体浮き';excavationLoad=1;return raised}}
   if(factor<1){const q={...next};for(const key of ['b','a','k'])q[key]=prev[key]+(next[key]-prev[key])*factor;next=q;target=contactProfile(next)}
  }
 }
 excavationLoad=load>excavationLoad?load:excavationLoad*.72+load*.28;
 const isGrading=!boomPress&&!!(gradingMotion(prev,next,old,target)||(!target&&hydraulicGradeProfile(prev,next)));
 // A shallow, moving heel may compact/shave soil. A stationary bucket is solid.
 const permitted=isGrading?(target?.035:.018)*next.scale:0;
 function rollback(){
  const tx=terrainTransaction;terrainTransaction=null;
  for(const [i,[y,loose,clay,gravel,crack,r,g,b,wet,stamp]] of tx)change(i,y,loose,[clay,gravel,r,g,b],undefined,crack,[wet,stamp]);soil=before;soilMass=massBefore;soilClay=clayBefore;soilGravel=gravelBefore;soilR=rBefore;soilG=gBefore;soilB=bBefore;soilWet=wetBefore;pendingCut=pendingBefore;
 }
 const previousObstacle=courseCollision(prev),oldStructure=structureDepth(prev);
 const oldCut=boomPress?0:collisionDepth(prev,true,oldStructure),oldSolid=collisionDepth(prev,false,oldStructure,boomPress);
 if(courseCollision(next)&&!previousObstacle)courseBlocked=true;
 function attempt(q,commit){
  if(!previousObstacle&&courseCollision(q))return false;
  // Steel cannot make its own clearance by triggering a bucket terrain edit.
  const initialSteel=structureDepth(q);
  if(!steelClear(initialSteel,oldStructure))return false;
  if(boomPress){
   const ok=collisionDepth(q,false,initialSteel,true)<=Math.max(.0005,oldSolid)+1e-8;
   if(ok&&commit)workMode='';
   return ok;
  }
  terrainTransaction=new Map();const mode=preCut(prev,q),cutting=mode==='掘削'||mode==='鋤取り';
  const grading=mode==='整地'||mode==='背面接地';const limit=Math.max(cutting?oldCut:oldSolid,grading?permitted:0)+.0005;
  const depth=structureDepth(q),ok=collisionDepth(q,cutting,depth)<=limit&&steelClear(depth,oldStructure);
  if(ok&&commit){terrainTransaction=null;workMode=hydraulicRelief?'油圧リリーフ':mode;if(course&&!course.finished&&soil>before)course.dug+=soil-before;return true}
  rollback();return ok;
 }
 if(attempt(next,true))return settle(next);
 const raised=jackAgainstGround(prev,requested,boomPress);if(raised){bodyPitch=raised.bodyPitch;bodyRoll=raised.bodyRoll;jacking=true;workMode='車体浮き';excavationLoad=Math.max(1,excavationLoad);return raised;}
 // Preserve the requested boom/arm/bucket ratio instead of accepting each axis
 // independently. Independent advancement was bending a coordinated grading pass.
 let lo=0,hi=1,accepted={...prev,aux:next.aux};const lerp=t=>{const q={...next};for(const key of keys)q[key]=prev[key]+(next[key]-prev[key])*t;return q};
 for(let i=0;i<10;i++){const mid=(lo+hi)*.5;if(attempt(lerp(mid),false))lo=mid;else hi=mid}
 accepted=lerp(lo);
 // Keep coupled motion for normal grading. If contact stalls that motion,
 // allow the operator's other lever axis to free the tool without auto-leveling.
 if(next.b>accepted.b){const q={...accepted,b:next.b};if(attempt(q,false))accepted=q}
 if(lo<.06&&keys.filter(key=>Math.abs(next[key]-prev[key])>1e-7).length>1){
  let relief=structureDepth(accepted);
  for(const axis of ['b','a','k']){
   if(Math.abs(next[axis]-prev[axis])<1e-7)continue;
   const free={...prev,aux:next.aux,[axis]:next[axis]};
   const d=structureDepth(free);
   if(d<=relief+1e-6&&attempt(free,false)){accepted=free;relief=d}
  }
 }
 attempt(accepted,true);
 if(hydraulicRelief)workMode='油圧リリーフ';
 else if(!steelClear(structureDepth(next),oldStructure))workMode='アーム接地';
 else if(boomPress)workMode='接地';
 accepted.contact=true;return settle(accepted);
}


function edgeWeights(cx,cz,ax,az,width,depth){
 const reach=Math.hypot(width*.5,depth*.5)+step;
 let cells=[],total=0;
 brush(cx,cz,reach,(i)=>{
  const rx=pos.getX(i)-cx,rz=pos.getZ(i)-cz;
  const along=Math.abs(rx*ax+rz*az),forward=Math.abs(-rx*az+rz*ax);
  const weight=Math.max(0,Math.min(1,(width*.5+step*.55-along)/step))*Math.max(0,Math.min(1,(depth*.5+step*.55-forward)/step));
  if(weight>0){cells.push([i,weight]);total+=weight}
 });
 return {cells,total};
}
function cutEdge(center,axis,width,travel,scale,bite){
 let penetration=0;
 for(let j=0;j<5;j++){const off=(j/4-.5)*width;penetration+=Math.max(0,heightAt(center.x+axis.x*off,center.z+axis.z*off)-center.y-bite)}
 penetration/=5;if(penetration<=0||travel<=0)return 0;
 const {cells,total}=edgeWeights(center.x,center.z,axis.x,axis.z,width,Math.max(step*.55,travel));
 if(!total)return 0;
 const target=width*travel*Math.min(penetration,.22*scale)*.94;
 let removed=0;
 for(const [i,w] of cells){const available=Math.max(0,heights[i]-center.y-bite);const dep=Math.min(available,target*w/total/(step*step),Math.max(0,heights[i]-center.y));if(dep>0){change(i,heights[i]-dep);removed+=dep*step*step}}
 return removed;
}
function retainedFraction(ny,nz){
 const mouthUp=(fillSpec?.normalY??-.9)*ny+(fillSpec?.normalZ??.44)*nz;
 if(mouthUp>=.10)return 1;
 const repose=Math.min(.50,Math.max(0,.48*(1+mouthUp)));
 const ey=ny-.9*repose,ez=nz+.44*repose;
 const lip1=fillSpec.rim[0],lip2=fillSpec.lip;
 const level=Math.min(lip1[1]*ey+lip1[0]*ez,lip2[1]*ey+lip2[0]*ez);
 return Math.max(0,Math.min(1,area(clipFill(cavity,ey,ez,level))/area(cavity)));
}
// Breaker impacts loosen intact pavement; the released material stays in place until excavated.
function breakerStep(s,dt){
 if(!s.active||!s.engine||!s.unlocked||s.att!==3||!s.aux||dt<=0)return;
 const tip=tool.localToWorld(v(0,0,1.32)),axis=tool.localToWorld(v(0,0,1)).sub(tool.localToWorld(v(0,0,0))).normalize();
 if(axis.y>-.55||Math.abs(tip.y-heightAt(tip.x,tip.z))>Math.max(.10,s.scale*.14))return;
 const radius=Math.max(step*.80,Math.min(.42,s.scale*.23)),power=Math.max(.45,Math.sqrt(machineProfile(s).capacity/.28));let hit=false;
 brush(tip.x,tip.z,radius,(i,w)=>{const g=layerForVertex(i);if(!g.paved&&!isRock(g))return;hit=true;damage[i]+=dt*power*(.55+w*.9)*(g===ASPHALT?3.3:g===CONCRETE?1.6:.65);if(damage[i]>=1){const remaining=g.paved?Math.max(.01,g.thickness-Math.max(0,initial[i]-heights[i])):.12;looseDepth[i]=Math.max(looseDepth[i],remaining);looseClay[i]=0;looseGravel[i]=1;looseRGB.set(soilRGB(g),i*3);moistureInfo[i*2]=.12;moistureInfo[i*2+1]=soilClock.value;damage[i]=0;unstable.add(i)}paintVertex(i);dirty=true});
 if(hit){workMode='破砕';excavationLoad=.8;chisel.position.z=.96+Math.sin(performance.now()*.045)*.025}
}
function bucketPayloadCapacity(s){return Math.max(.01,machineProfile(s).capacity*([1,1.15,.55,0,0,.8,0,0][s.att]||1))}
function soilStep(s){
const dt=Math.max(0,Math.min(.075,s.dt||0));if(s.active){soilClock.value+=dt;if(soil>1e-8)soilWet=soil*.08+Math.max(0,soilWet-soil*.08)*Math.exp(-dt*.0003)}const bucket=[0,1,2,5].includes(s.att),capacity=bucketPayloadCapacity(s);
const spec=bucketSpec(s);if(spec){fillSpec=spec;cavity=cavityFor(spec)}const tipY=spec?.tip[0]??.26,tipZ=spec?.tip[1]??.97;
const tooth=tool.localToWorld(v(0,tipY,tipZ));
const dk=previousK===null?0:s.k-previousK;
const scoop=scoopTravel(s.b,s.a,s.k,previousA,previousK,tipY,tipZ)*s.scale;
const mouth=tool.localToWorld(v(0,spec?.normalY??-.9,spec?.normalZ??.44)).sub(tool.localToWorld(v(0,0,0))).normalize();
const displacement=previousTip?tooth.clone().sub(previousTip):v(0,0,0);
const movement=displacement.length(),cutTravel=Math.min(scoop,Math.max(0,displacement.dot(mouth)));
previousK=s.k;previousA=s.a;
 const up=tool.localToWorld(v(0,1,0)).sub(tool.localToWorld(v(0,0,0))).normalize(),forwardUp=tool.localToWorld(v(0,0,1)).sub(tool.localToWorld(v(0,0,0))).normalize();
 let gy=up.y,gz=forwardUp.y,lateralAccel=0,toolVelocity=null;
 if(previousTip&&dt>.001&&s.active){
  toolVelocity=displacement.clone().multiplyScalar(1/dt);
  if(priorToolVelocity){
   const accel=toolVelocity.clone().sub(priorToolVelocity).multiplyScalar(1/dt);
   const side=tool.localToWorld(v(1,0,0)).sub(tool.localToWorld(v(0,0,0))).normalize();
   lateralAccel=Math.max(-.85,Math.min(.85,accel.dot(side)/9.81));
   if(accel.length()>2.2)accel.setLength(2.2);gy+=accel.dot(up)/9.81;gz+=accel.dot(forwardUp)/9.81;
  }
  priorToolVelocity=toolVelocity;
 }else priorToolVelocity=null;
 const len=Math.max(.001,Math.hypot(gy,gz));gy/=len;gz/=len;
 const settle=previousTip===null?1:1-Math.exp(-dt*(soil>0?5-2.2*soilClay/soil:9));fillUpY+=(gy-fillUpY)*settle;fillUpZ+=(gz-fillUpZ)*settle;const fillNorm=Math.max(.001,Math.hypot(fillUpY,fillUpZ));
if(s.active&&s.engine&&s.unlocked&&bucket&&dt>0){
const bw=spec.W,width=bw*s.scale,radius=Math.max(step*1.2,width*.55);
const surface=heightAt(tooth.x,tooth.z),angle=s.b+s.a+s.k;
const axis=tool.localToWorld(v(1,0,0)).sub(tool.localToWorld(v(0,0,0)));axis.y=0;axis.normalize();
const isCutting=pendingCut>0||(previousTip&&cutTravel>1e-7&&dk<=.00005&&tooth.y<surface+.025*s.scale);
const heapTilt=Math.max(0,Math.min(1,(mouth.y-.25)/.43));
const slide=Math.max(0,Math.min(1,(Math.abs(lateralAccel)-.15)/.55));
const cohesion=soil>1e-8?Math.min(1,Math.max(0,soilClay/soil)):0;
const retainedHeap=HEAP_EXTRA*heapTilt*(1-slide*(.97-cohesion*.25));
const stableVolume=capacity*(retainedFraction(gy,gz)+retainedHeap);
const clearOfGround=tooth.y>surface+.08;
const overRim=soil>capacity+.00001&&soil>stableVolume+.00001;
const pour=mouth.y<-.10;
spillDelay=pour&&clearOfGround&&!isCutting?spillDelay+dt:0;
dumping=soil>stableVolume+.00001&&clearOfGround&&!isCutting&&(overRim||(pour&&(dk>0.00005||spillDelay>.18)));
if(dumping){
 const floor=pour?stableVolume:Math.max(capacity,stableVolume);
 const rate=pour?(.3+Math.max(0,-mouth.y)*1.6):(.25+slide*1.8+(1-heapTilt)*.6);
 const amount=Math.min(Math.max(0,soil-floor),capacity*dt*rate);
 const density=soil>0?soilMass/soil:0,sideSpill=slide>.06&&overRim&&!pour?-lateralAccel:0;
 const released=launchDrops(amount,bw,s,capacity,toolVelocity,sideSpill),fraction=soil>0?Math.max(0,1-released/soil):0;
 soilClay*=fraction;soilGravel*=fraction;soilR*=fraction;soilG*=fraction;soilB*=fraction;soilWet*=fraction;
 soil=Math.max(0,soil-released);soilMass=Math.max(0,soilMass-released*density);
 if(soil<1e-8){soil=soilMass=0;soilClay=soilGravel=soilR=soilG=soilB=soilWet=0}
}
pendingCut=0;
}
previousTip=tooth.clone();
intake.count=0;incoming.length=0;breakerStep(s,dt);animateSoil(dt);const bw=spec?.W??.77,angle=s.b+s.a+s.k;
updateCarriedMaterial();updateFill(bucket?Math.min(1+HEAP_EXTRA,Math.max(0,soil)/capacity):0,bw,fillUpY/fillNorm,fillUpZ/fillNorm,performance.now());
relaxSoil(dt);refreshTerrain();
let info=(kumamotoProfile(terrainMode)?kumamotoProfile(terrainMode).name+' / ':'')+(bucket?'土量 '+Math.round(soil*1000)/1000+' / '+Math.round(capacity*1000)/1000+' m³'+(soil>capacity+.00001?' / 山積み':''):'掘削用バケットに交換');if(workMode)info+=' / '+workMode;if(Math.abs(bodyPitch)+Math.abs(bodyRoll)>.008&&workMode!=='車体浮き')info+=' / 車体浮き';if(excavationLoad>.35)info+=' / 負荷 '+Math.min(100,Math.round(excavationLoad*100))+'%';if(s.contact)info+=' / 接地';if(s.active){const g=materialAt(s,tooth.x,tooth.z,heightAt(tooth.x,tooth.z)-.001);info+=' / '+g.name+' / 刃先深さ '+Math.max(0,originalAt(tooth.x,tooth.z)-tooth.y).toFixed(2)+' m / 掘削深さ '+Math.max(0,originalAt(tooth.x,tooth.z)-heightAt(tooth.x,tooth.z)).toFixed(2)+' m'}const localized=typeof tr==='function'?tr(info):info;if(localized!==lastSoilInfo){lastSoilInfo=localized;document.getElementById('soilInfo').textContent=localized}
}
let width=0,height=0,profileKey='';

// Fit the entire visible machine, including whichever attachment is selected.
const exteriorBounds=new T.Box3(),tempBounds=new T.Box3();
function fitExteriorCamera(s){
 exteriorBounds.makeEmpty();base.traverseVisible(o=>{if(!o.isMesh||!o.geometry||o.count===0)return;if(o.isInstancedMesh){if(!o.boundingBox)o.computeBoundingBox();if(o.boundingBox)exteriorBounds.union(tempBounds.copy(o.boundingBox).applyMatrix4(o.matrixWorld));return}if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();if(o.geometry.boundingBox)exteriorBounds.union(tempBounds.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld))});
 if(s.active&&course?.truckBounds){const r=course.truckBounds;exteriorBounds.expandByPoint(v(r.x0,r.y0,r.z0));exteriorBounds.expandByPoint(v(r.x1,r.y1,r.z1))}
 if(exteriorBounds.isEmpty())return;
 const target=exteriorBounds.getCenter(v(0,0,0)),dir=base.localToWorld(v(-.84,.52,.76)).sub(base.localToWorld(v(0,0,0))).normalize(),right=v(0,1,0).cross(dir).normalize(),up=dir.clone().cross(right).normalize(),tanV=Math.tan(camera.fov*Math.PI/360),tanH=tanV*camera.aspect;
 let distance=1;for(const x of [exteriorBounds.min.x,exteriorBounds.max.x])for(const y of [exteriorBounds.min.y,exteriorBounds.max.y])for(const z of [exteriorBounds.min.z,exteriorBounds.max.z]){const d=v(x,y,z).sub(target);distance=Math.max(distance,d.dot(dir)+1.12*Math.max(Math.abs(d.dot(right))/tanH,Math.abs(d.dot(up))/tanV))}
 if(!s.active){target.addScaledVector(right,-distance*tanH*.25);distance*=1.22}
 camera.position.copy(target).addScaledVector(dir,distance+.18);camera.lookAt(target)
}
function draw(s,renderFrame=true){setTerrainMode(Number(s.groundType??1));const w=canvas.clientWidth,h=canvas.clientHeight;if(w!==width||h!==height){width=w;height=h;renderer.setSize(w,h,false);camera.aspect=w/Math.max(1,h);camera.fov=2*Math.atan(Math.max(Math.tan(29*Math.PI/180),Math.tan(27*Math.PI/180)/camera.aspect))*180/Math.PI;camera.fov=Math.min(108,camera.fov);camera.updateProjectionMatrix()}const {p,sc,B,A,X,Y,Z}=rig(s);
if(profileKey!==p.id){profileKey=p.id;rebuildBuckets(s);lastFill=-1;lastFillTime=-1;
 const deck=p.deck/sc,roof=p.height/sc,bodyW=p.width/sc;
 undercarriage.scale.set(bodyW/2.29,deck/1.02,p.track/sc/3.0);
 for(let i=0;i<trackGroups.length;i++){const tg=trackGroups[i];tg.position.x=(i?1:-1)*(p.width-p.shoe)/2/sc;tg.scale.set(p.shoe/sc/.63,deck/1.02,p.track/sc/3.0)}
 housing.visible=false;miniBody.visible=p.open;bodyCad.visible=!p.open;buildUpperCAD(p,sc,X,Y,Z);housing.scale.set(bodyW/2.1,deck/1.02,Math.max(.6,p.tail/sc/1.55));miniBody.position.y=deck;miniBody.scale.set(bodyW/.95,.60/sc,p.tail/sc/.88);
 bladeGroup.visible=p.mini;bladeGroup.position.set(0,0,p.track/sc*.57);bladeGroup.scale.set(bodyW,.35/sc,1/sc);
 const cabFloor=p.open?p.deck:p.deck+.28;
 cab.position.set(p.open?-.08/sc:-(p.width*.25)/sc,cabFloor/sc,.08/sc);
 cab.scale.set(p.cabW/sc/.91,(p.height-cabFloor)/sc/1.22,p.cabD/sc/1.36);
 for(const part of legacyCabParts)part.visible=p.open;cabShell.visible=false;canopy.visible=p.open;cabCad.visible=!p.open;monitor.visible=true;
 boom.position.set(X,Y,Z);arm.position.z=B;tool.position.z=A;boomVisual.scale.z=B/2.25;armVisual.scale.z=A/1.65;
 const bScale=B/cadBoomLen,aScale=A/2.9;cadBoom.scale.set(p.width/sc/2.8,bScale,bScale);cadArm.scale.set(p.width/sc/2.8,aScale,aScale);
 undercarriage.visible=false;cadUnder.scale.set(p.width/sc/2.8,deck, p.track/sc/3.8244);for(const g of trackGroups)g.visible=false;buildTrackCAD(p,sc);
}
const frame=bodyFrame(s);base.position.set(-s.x,frame.y,s.z);base.rotation.set(frame.pitch,-s.yaw,frame.roll,'YXZ');base.scale.set(-s.scale,s.scale,s.scale);upper.rotation.y=s.swing;boom.rotation.x=-s.b;arm.rotation.x=-s.a;tool.rotation.x=-s.k;tools.forEach((o,i)=>o.visible=i===s.att);applyHydraulic(s);chisel.position.z=.96;updateRams(s);flexLines(s,B,A);updateTrackCAD(s);const inside=s.cab&&s.active;const targetFov=inside?Math.min(110,2*Math.atan(Math.max(Math.tan(28*Math.PI/180),Math.tan(35*Math.PI/180)/camera.aspect))*180/Math.PI):Math.min(90,2*Math.atan(Math.max(Math.tan(25*Math.PI/180),Math.tan(30*Math.PI/180)/camera.aspect))*180/Math.PI);if(Math.abs(camera.fov-targetFov)>.01){camera.fov=targetFov;camera.updateProjectionMatrix()}
base.updateMatrixWorld(true);soilStep(s);const local=(p,g=upper)=>g.localToWorld(p);if(inside){camera.position.copy(local(v(-.04,p.open?.79:.88,p.open?.04:-.10),cab));const heading=s.lookYaw||0,pitch=-Math.atan(.30)+(s.lookPitch||0),direction=v(Math.sin(heading)*Math.cos(pitch),Math.sin(pitch),Math.cos(heading)*Math.cos(pitch));camera.lookAt(camera.position.clone().add(local(direction,upper).sub(local(v(0,0,0),upper)).multiplyScalar(7)))}else{fitExteriorCamera(s)}camera.updateMatrixWorld();sun.position.set(-s.x-18,28,s.z+12);sun.target.position.set(-s.x,0,s.z);
const status=s.engine+'/'+s.unlocked;if(status!==lastDisplay){lastDisplay=status;dc.fillStyle='#14201c';dc.fillRect(0,0,256,192);dc.fillStyle=s.engine?'#a0e6a4':'#8a9993';dc.font='bold 23px monospace';dc.fillText(s.engine?'ENGINE ON':'STANDBY',15,40);dc.font='19px monospace';dc.fillText(s.unlocked?'HYD READY':'LOCKED',15,79);dc.fillStyle='#64746a';dc.fillRect(15,112,226,18);dc.fillStyle='#d3ba65';dc.fillRect(15,112,s.engine?155:10,18);dc.font='15px monospace';dc.fillText('FUEL    TEMP',15,155);displayTex.needsUpdate=true}
if(renderFrame)renderer.render(scene,camera)}
function inspect(s){
 const spec=bucketSpec(s), q=spec?[0,spec.tip[0],spec.tip[1]]:[0,0,1],visual=tool.localToWorld(v(...q)),analytic=toolPoint(s,...q);
 const gap=Math.hypot(visual.x-analytic.x,visual.y-analytic.y,visual.z-analytic.z);
 let meshes=0,vertices=0,invalid=0;const bounds=new T.Box3();
 base.traverseVisible(o=>{if(!o.isMesh)return;meshes++;const a=o.geometry?.attributes?.position;if(!a)return;vertices+=a.count;const b=new T.Box3().setFromObject(o);if(!b.isEmpty()){for(const value of [...b.min.toArray(),...b.max.toArray()])if(!Number.isFinite(value))invalid++;bounds.union(b)}});
 const gl=renderer.getContext(),errors=[];for(let i=0;i<16;i++){const code=gl.getError();if(code===gl.NO_ERROR)break;errors.push(code)}
 let screenOverflow=0;if(!s.cab){for(const x of [exteriorBounds.min.x,exteriorBounds.max.x])for(const y of [exteriorBounds.min.y,exteriorBounds.max.y])for(const z of [exteriorBounds.min.z,exteriorBounds.max.z]){const q=v(x,y,z).project(camera);screenOverflow=Math.max(screenOverflow,Math.abs(q.x)-1,Math.abs(q.y)-1)}}return {steelDepth:structureDepth(s),ground:groundType(s).name,diggingForce:DIG_FORCE[MACHINE_PROFILES.indexOf(machineProfile(s))],load:excavationLoad,hydraulicRelief,jacking,bodyTilt:[bodyPitch,bodyRoll],lip:visual.toArray(),contact:contactProfile(s),angles:[s.b,s.a,s.k,s.swing],screenOverflow,model:machineProfile(s).id,attachment:s.att,view:s.cab?'cab':'outside',meshCount:meshes,vertexCount:vertices,invalidBounds:invalid,tipErrorM:gap,bounds:{min:bounds.min.toArray(),max:bounds.max.toArray()},camera:camera.position.toArray(),cameraDirection:camera.getWorldDirection(v(0,0,0)).toArray(),soil,terrainMin:Math.min(...heights),maxReferenceDepth:MAX_DIG_DEPTH[MACHINE_PROFILES.indexOf(machineProfile(s))],boomMin:machineBoomMin(s),linkValid:linkGeometry(s).valid,webglErrors:errors,drawCalls:renderer.info.render.calls,triangles:renderer.info.render.triangles};
}
// Soil mass is in tonnes. Approximate the added yaw inertia (mass × radius²);
 // the empty machine keeps its existing response. These are game tuning values.
 function slewInertia(s){
  const spec=bucketSpec(s);
  if(!spec||soilMass<=0)return 1;
  const p=machineProfile(s),angle=s.b+s.a+s.k;
  const radius=Math.hypot(p.width*.17,p.front+p.boom*Math.cos(s.b)+p.arm*Math.cos(s.b+s.a)+spec.D*s.scale*.45*Math.cos(angle));
  const empty=OPERATING_MASS[MACHINE_PROFILES.indexOf(p)]*.56*(p.track*.46)**2;
  const added=soilMass*radius**2;
  return 1+.95*added/(empty+added);
 }
 function setTestPayload(s,ratio){
  const spec=bucketSpec(s);
  if(!spec)throw Error('Verification requires a bucket');
  if(!Number.isFinite(ratio))throw Error("Invalid verification payload");
  soil=Math.min(1+HEAP_EXTRA,Math.max(0,ratio))*bucketPayloadCapacity(s);
  const ground=groundType(s),rgb=soilRGB(ground);
  soilMass=soil*ground.weight/9.81;
  soilR=soil*rgb[0];soilG=soil*rgb[1];soilB=soil*rgb[2];soilWet=soil*freshMoisture(ground,0);
 }
function canSwap(s,newAtt){return soil<.0001&&collisionDepth({...s,att:newAtt},false)<.01}
function toolSwapped(){fillUpY=1;fillUpZ=0;priorToolVelocity=null;lastFillNY=lastFillNZ=NaN;hydraulicRelief=jacking=false;incoming.length=0;intake.count=0;previousTip=null;previousK=null;previousA=null;pendingCut=0;workMode='';excavationLoad=0;spillDelay=0;lastFill=-1;lastFillTime=-1}
return {draw,resetTerrain,setTerrainMode,resolveMotion,inspect,photoAssetsReady,startCourse,courseTick,courseStatus,finishCourse,clearCourse,getLoad:()=>excavationLoad,canSwap,toolSwapped,slewInertia,...(verify?{setTestPayload}:{})};
}

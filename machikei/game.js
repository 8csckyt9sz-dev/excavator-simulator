import * as T from './vendor/three.module.js';
import {USES,createLayout,validLayout,useCounts,boundsOf,resizeLayout,rotateLayout,paintRect,paintLine,rectangles,perimeter,parkingSpots,snapCenter} from './layout.js?v=51';
import {parkingLayout,fitSurfaceParking,rotateSurfaceParking,parkingAreaBreakdown,streetBudget,lotPeople,readActivity,migrateActivity,nextActivity,saveActivity,visitsForDay, GARAGE_MIN_SIZE, GARAGE_MIN_FLOORS, GARAGE_MAX_FLOORS, GARAGE_RAMP_W, GARAGE_FLOOR_H, garageFloors, garageLayout, rotateGarage, garageRampCell, garageCapacity} from './lot-activity.js?v=59';
import {lotAccess,tripPaths} from './town-trips.js?v=58';
import {lotBounds,maxFreeLot,reframeLot} from './lot-fit.js?v=57';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], fmt=n=>Math.round(n).toLocaleString('ja-JP'), clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const defs={
 road:['道路','╋',0,180000,12,12,'road'], avenue:['幹線道路','━',3,380000,12,12,'road'],
 house:['戸建住宅','🏠',1,1400000,12,16,'home'], apartment:['集合住宅','▦',2,4000000,24,28,'home'], mansion:['大型マンション','▤',4,12000000,34,38,'home'],
 shop:['コンビニ','🏪',2,2200000,20,24,'business'], petshop:['ペットショップ','🐾',2,2500000,22,24,'business'], restaurant:['飲食店','🍽',2,1800000,16,20,'business'], contractor:['建設会社','🏗',2,3500000,30,36,'business'], factory:['工場','🏭',3,7000000,40,45,'business'], office:['オフィス','▥',3,7000000,25,30,'business'], tower:['超高層ビル','▥',4,16000000,36,42,'business'],
 koban:['交番','警',2,3000000,12,20,'service',8,'police'], police:['警察署','警',4,18000000,45,50,'service',100,'police'], fire:['消防署','消',3,9000000,30,40,'service',45,'fire'], water:['浄水・配水施設','水',2,6500000,40,45,'service',72,'water'], sewage:['下水処理施設','下',3,7000000,45,50,'service',55,'sewage'], power:['変電所','電',2,5500000,35,40,'service',85,'power'],
 parkingLot:['平面駐車場','🅿',1,520000,20,18,'parking'], parkingGarage:['立体駐車場','▤',1,4200000,26,26,'parking'],
 tree:['街路樹','🌳',1,50000,6,6,'nature'], park:['公園','🌿',1,450000,24,24,'nature'], field:['農地','▧',1,160000,30,40,'nature']
};
const services={police:['警察',0x3d9edc],fire:['消防',0xf57858],water:['上水道',0x4de1df],sewage:['下水道',0xb995f2],power:['電力',0xf5d46e]};
const missionDefs=[
 ['街の基盤づくり',[['road',3,'新しい道路を整備'],['house',2,'戸建住宅を建設']],5000000],
 ['暮らしを支える街',[['shop',1,'コンビニを建設'],['contractor',1,'建設会社を誘致'],['water',1,'配水施設を整備']],9000000],
 ['産業と安全の街',[['office',1,'オフィスを建設'],['fire',1,'消防署を整備'],['power',1,'変電所を整備']],16000000],
 ['都市の中心をつくる',[['tower',1,'高層ビルを建設'],['police',1,'警察署を整備'],['mansion',1,'大型マンションを建設']],25000000],
 ['持続可能な開発',[['park',2,'公園を整備'],['sewage',1,'下水処理施設を建設'],['road',12,'道路を延伸']],18000000]
];
const ROAD_LANE_W=3.25,ROAD_SIDE=2.75;
performance.mark('machi-main');
const mobileRender=matchMedia('(pointer: coarse)').matches||innerWidth<740;
let firstFrameReady=false,lastCameraMotion=-Infinity;
let assetRunning=0;
const assetQueue=[],assetApply=[];
function queueAsset(run){assetQueue.push(run);}
function motionRecent(t=performance.now()){return t-lastCameraMotion<155;}
function applyAsset(fn){assetApply.push(fn);}
function pumpAssets(t){
 if(!firstFrameReady||motionRecent(t))return;
 for(let i=0;i<2&&assetApply.length;i++)assetApply.shift()();
 if(assetRunning>=3||!assetQueue.length)return;
 const run=assetQueue.shift();assetRunning++;
 let done=false;const release=()=>{if(!done){done=true;assetRunning--;}};
 try{run(release)}catch(e){release();console.warn('Optional asset failed',e);}
}
let gltfPromise;
function loadModel(path,ready,fail=()=>{}){
 queueAsset(done=>{(gltfPromise??=import('./vendor/GLTFLoader.js').then(({GLTFLoader})=>new GLTFLoader()))
  .then(loader=>loader.load(path,model=>{done();applyAsset(()=>ready(model));},undefined,()=>{done();applyAsset(fail);}))
  .catch(()=>{done();applyAsset(fail);});});
}
const B=10000, STEP=12, SAVE='machikei-real-v1';
let state={money:95000000,level:1,xp:0,mission:0,counts:{},lots:[],roads:[],date:1,night:false,rain:false,taxRate:1,version:1};
let saved=false;try{const s=JSON.parse(localStorage.getItem(SAVE));if(s&&s.version===1){state=s;saved=true}}catch{}
const scene=new T.Scene();scene.background=new T.Color(0xb1c9d4);scene.fog=new T.FogExp2(0xc0d3d2,0.00023);
let renderer;try{renderer=new T.WebGLRenderer({canvas:$('#world'),antialias:true,powerPreference:'high-performance'});}catch{ $('#loading').innerHTML='<h2>3D表示に対応していません</h2><p>Safari・Chromeで開いてください。</p>';throw Error('WebGL unavailable')}
renderer.setPixelRatio(Math.min(devicePixelRatio,mobileRender?1.2:1.5));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.96;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
const camera=new T.PerspectiveCamera(47,1,.4,40000), target=new T.Vector3(0,0,0);let az=.78,elev=.75,dist=240,mode='orbit',moveMode=false,streetPos=new T.Vector3(0,1.8,36),heading=Math.PI;
const hemi=new T.HemisphereLight(0xd5e6f7,0x82887a,.86);scene.add(hemi);
const sun=new T.DirectionalLight(0xffefdb,2.95);sun.position.set(-270,286,-135);sun.castShadow=true;
const shadowSize=mobileRender?1280:2048;sun.shadow.mapSize.set(shadowSize,shadowSize);sun.shadow.camera.left=-180;sun.shadow.camera.right=180;sun.shadow.camera.top=180;sun.shadow.camera.bottom=-180;sun.shadow.camera.far=1100;sun.shadow.bias=-.000105;sun.shadow.normalBias=.081;sun.shadow.radius=2.0;scene.add(sun,sun.target);
const skyUniforms={night:{value:0},rain:{value:0}};
const sky=new T.Mesh(new T.SphereGeometry(27000,32,18),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,uniforms:skyUniforms,
 vertexShader:'varying vec3 vDir;void main(){vDir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
 fragmentShader:`
 varying vec3 vDir;
 uniform float night,rain;
 float skyHash(vec2 p){return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453);}
 float skyNoise(vec2 p){
   vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
   return mix(mix(skyHash(i),skyHash(i+vec2(1.,0.)),f.x),mix(skyHash(i+vec2(0.,1.)),skyHash(i+vec2(1.,1.)),f.x),f.y);
 }
 void main(){
   vec3 d=normalize(vDir);
   float rise=max(d.y,0.), zenith=pow(rise,.46);
   vec3 sunDir=normalize(vec3(-.65,.69,-.32));
   float sunAngle=max(dot(d,sunDir),0.);
   vec3 col=mix(vec3(.79,.85,.88),vec3(.26,.53,.76),zenith);
   col+=vec3(.19,.125,.06)*pow(sunAngle,22.)*(1.-rain);
   col+=vec3(.55,.41,.25)*smoothstep(.9994,.9998,sunAngle)*(1.-rain);
   vec2 layer=(d.xz+vec2(.15,-.2))/(rise+.31)*2.9;
   float cloud=skyNoise(layer)*.56+skyNoise(layer*2.1+vec2(2.))* .28+skyNoise(layer*4.15)*.16;
   float cover=smoothstep(mix(.59,.34,rain),mix(.74,.66,rain),cloud)*smoothstep(.012,.22,rise);
   col=mix(col,mix(vec3(.62,.69,.72),vec3(.98,.97,.94),smoothstep(.40,.70,cloud)),cover*(.75+.15*rain));
   col=mix(col,mix(vec3(.54,.63,.69),vec3(.32,.42,.51),zenith),rain*.68);
   if(night>.5){
     vec3 twilight=mix(vec3(.18,.24,.33),vec3(.045,.077,.145),zenith);
     float moonAngle=max(dot(d,normalize(vec3(.5,.50,-.51))),0.);
     twilight+=vec3(.15,.18,.25)*pow(moonAngle,96.)*(1.-rain);
     twilight+=vec3(.63,.69,.82)*smoothstep(.99963,.99979,moonAngle)*(1.-rain);
     vec2 starUV=vec2(atan(d.z,d.x),asin(clamp(d.y,-1.,1.)))*82.;
     float star=step(.994,skyHash(floor(starUV)))*(1.-smoothstep(.06,.15,length(fract(starUV)-.5)));
     twilight+=star*smoothstep(.12,.44,rise)*(1.-cover)*(1.-rain)*.33;
     col=mix(twilight,vec3(.23,.28,.35),rain*.26+cover*.22);
   }
   gl_FragColor=vec4(col,1.);
 }`
}));
sky.frustumCulled=false;sky.renderOrder=-1000;scene.add(sky);
let environmentReady=false;
function loadEnvironment(){queueAsset(done=>{import('./vendor/HDRLoader.js').then(({HDRLoader})=>new HDRLoader().load('assets/environment.hdr',map=>{
 done();applyAsset(()=>{map.mapping=T.EquirectangularReflectionMapping;scene.environment=map;scene.environmentIntensity=state.night?.27:state.rain?.73:.82;environmentReady=true;});
},undefined,done)).catch(done);});}
function tex(base,spread,kind){const c=document.createElement('canvas');c.width=c.height=256;const ctx=c.getContext('2d');const img=ctx.createImageData(256,256);let col=new T.Color(base);const rgb=[col.r,col.g,col.b].map(v=>Math.round(255*(v<=.00313?12.92*v:1.055*Math.pow(v,1/2.4)-.055)));for(let y=0;y<256;y++)for(let x=0;x<256;x++){let n=(Math.random()-.5)*spread + Math.sin(x*.09)*Math.cos(y*.1)*spread*.25;let i=(y*256+x)*4;for(let k=0;k<3;k++)img.data[i+k]=clamp(rgb[k]+n,0,255);img.data[i+3]=255}ctx.putImageData(img,0,0);if(kind==='roof'){ctx.strokeStyle='#0004';ctx.lineWidth=1;for(let i=0;i<256;i+=16){ctx.beginPath();ctx.moveTo(0,i);ctx.lineTo(256,i);ctx.stroke();for(let x=(i/16%2)*12;x<256;x+=24){ctx.beginPath();ctx.moveTo(x,i);ctx.lineTo(x,i+16);ctx.stroke()}}}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t}
const imageLoader=new T.ImageLoader(),textureCache=new Map(),imageCache=new Map();
function placeholder(color){const c=document.createElement('canvas');c.width=c.height=1;const ctx=c.getContext('2d');ctx.fillStyle=color;ctx.fillRect(0,0,1,1);return c;}
const flatColor=placeholder('#ffffff'),flatNormal=placeholder('#8080ff'),draftTex=new Map();
function draftFacade(path){
 let src=draftTex.get(path);if(src)return src;
 src=document.createElement('canvas');src.width=128;src.height=96;
 const ctx=src.getContext('2d'), office=path.includes('office'),industrial=path.includes('industrial'), older=path.includes('older');
 const wall=office?'#a5adb0':industrial?'#a7a49a':older?'#b3a696':'#cbc8bc';
 ctx.fillStyle=wall;ctx.fillRect(0,0,128,96);ctx.fillStyle=office?'#696f73':'#ada89d';
 for(const y of [0,46,94])ctx.fillRect(0,y,128,3);
 for(let story=0;story<2;story++)for(let i=0;i<(office?5:3);i++){
  const w=office?17:26,x=(office?7:10)+i*(office?24:40),y=story*48+(industrial?14:9);
  ctx.fillStyle='#515e66';ctx.fillRect(x-1,y-1,w+2,26);
  const grad=ctx.createLinearGradient(x,y,x,y+25);grad.addColorStop(0,i%2?'#526f7d':'#6f8893');grad.addColorStop(1,i%2?'#364b53':'#41595f');
  ctx.fillStyle=grad;ctx.fillRect(x,y,w,24);
  ctx.fillStyle='#9faaa9';ctx.fillRect(x+w*.52,y,1,24);
  if(!office){ctx.fillStyle='#a4a7a1';ctx.fillRect(x-1,y+24,w+2,2);}
 }
 draftTex.set(path,src);return src;
}
function firstPaint(path,normal){
 if(normal)return flatNormal;
 if(path.startsWith('models/facade-'))return draftFacade(path);
 const palette=[['asphalt','#62666b'],['concrete','#9a9890'],['gravel','#ada087'],['aerial_grass','#8b975d'],['farm_soil','#9a8062'],['rice-paddy','#91a267'],['grass_ground','#a1aa72'],['metal-roof','#8f979a'],['kawara','#99928b']];
 const tint=palette.find(([name])=>path.includes(name))?.[1];
 if(!tint)return flatColor;if(!draftTex.has(tint))draftTex.set(tint,placeholder(tint));return draftTex.get(tint);
}
function photo(path,repeat=1,normal=false){
 const key=path+':'+repeat+':'+normal;if(textureCache.has(key))return textureCache.get(key);
 const tex=new T.CanvasTexture(firstPaint(path,normal));tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(repeat,repeat);tex.colorSpace=normal?T.NoColorSpace:T.SRGBColorSpace;
 tex.anisotropy=Math.min(mobileRender?3:8,renderer.capabilities.getMaxAnisotropy());textureCache.set(key,tex);
 let entry=imageCache.get(path);if(!entry){
  entry={image:null,variants:[]};imageCache.set(path,entry);
  queueAsset(done=>imageLoader.load('assets/'+path,image=>{done();applyAsset(()=>{
   entry.image=image;for(const v of entry.variants){v.image=image;v.needsUpdate=true;}entry.variants=[];
  });},undefined,done));
 }
 if(entry.image){tex.image=entry.image;tex.needsUpdate=true;}else entry.variants.push(tex);
 return tex;
}
const mat=(color,rough=.85,metal=0,map=null)=>new T.MeshStandardMaterial({color,roughness:rough,metalness:metal,map});
function scanned(name,repeat=1,color=0xffffff,rough=.85,bump=.55){let m=mat(color,rough,0,photo(name+'-diff.jpg',repeat));m.normalMap=photo(name+'-nor_gl.jpg',repeat,true);m.normalScale.set(bump,bump);return m}
function customMat(name,rep=1,color=0xffffff,rough=.85,bump=.4){let m=mat(color,rough,0,photo(name+'.jpg',rep));m.normalMap=photo(name+'-normal.jpg',rep,true);m.normalScale.set(bump,bump);return m}
const grass=scanned('grass_ground',4600,0xb4c7b0,.95,.22);
const asphalt=scanned('asphalt_02',4,0xa7adb6,.92,.26),concrete=scanned('concrete_pavement',3,0xded9d0,.88,.31),grassy=scanned('grass_ground',4,0xd0dfb7,.94,.45),white=mat(0xe5e5dc,.75),dark=mat(0x303538,.75),windowmat=new T.MeshPhysicalMaterial({color:0x657782,roughness:.22,metalness:.32,clearcoat:1,clearcoatRoughness:.14,envMapIntensity:1.25}),glass=new T.MeshPhysicalMaterial({color:0x7395a4,roughness:.13,metalness:.45,clearcoat:1,clearcoatRoughness:.1,envMapIntensity:1.35}),yellow=mat(0xe3b45c,.76);
const trunk=mat(0x6c5141),leafMats=[0x60764b,0x3e5a3b,0x8a9b5b,0x597248,0x74874e].map(c=>customMat('hedge-leaves',2,c,.98,.22));
// World-space weathering reads as metres of material instead of repeating per road tile.
const weatherUniforms={wet:{value:0},dark:{value:0}};
function surfaceDetail(material,kind){
 material.customProgramCacheKey=()=> 'machi-surface-'+kind;
 material.onBeforeCompile=shader=>{
  shader.uniforms.machiWet=weatherUniforms.wet;
  shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vStreetSurface;')
   .replace('#include <project_vertex>',`#include <project_vertex>
    vec4 mw=vec4(transformed,1.);
    #ifdef USE_INSTANCING
      mw=instanceMatrix*mw;
    #endif
    vStreetSurface=(modelMatrix*mw).xyz;
   `);
  shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>
    varying vec3 vStreetSurface;
    uniform float machiWet;
    float townHash(vec2 uv){
      vec3 p3=fract(vec3(uv.xyx)*.1031);
      p3+=dot(p3,p3.yzx+33.33);
      return fract((p3.x+p3.y)*p3.z);
    }
    float townNoise(vec2 p){
      vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
      return mix(mix(townHash(i),townHash(i+vec2(1.,0.)),f.x),
                 mix(townHash(i+vec2(0.,1.)),townHash(i+vec2(1.,1.)),f.x),f.y);
    }
   `).replace('#include <color_fragment>',`#include <color_fragment>
    vec2 mp=vStreetSurface.xz;
    float broad=sin(mp.x*.163+sin(mp.y*.22))*sin(mp.y*.148+cos(mp.x*.20));
    float mid=sin(mp.x*.82+mp.y*.30)*cos(mp.y*.96-mp.x*.25);
    float grit=0.6*broad+0.4*mid;
    float wetNoise=sin(mp.x*.350+cos(mp.y*.263))*sin(mp.y*.287+sin(mp.x*.130));
    float damp=machiWet*smoothstep(-.32,.63,(grit+wetNoise)*.57);
    vec3 fNormal=cross(dFdx(vStreetSurface),dFdy(vStreetSurface));
    float flatness=abs(fNormal.y)/max(length(fNormal),.000001);
    float speedAA=max(length(dFdx(mp)),length(dFdy(mp)));
    float gritFine=(townHash(floor(mp*32.))-.5)*(1.-smoothstep(.018,.059,speedAA));
    float gritCoarse=(townNoise(mp*6.8)-.5)*(1.-smoothstep(.09,.24,speedAA));
    ${kind==='asphalt'?`float repairs=smoothstep(.42,.65,wetNoise+broad*.34);
    float speck=gritFine*.27+gritCoarse*.22;
    float anti=1.-smoothstep(.035,.17,speedAA);
    vec2 joints=vec2(mp.x*.041+sin(mp.y*.72)*.008,mp.y*.086+.014*sin(mp.x*.67));
    float seam=(1.-smoothstep(.001,.004,min(abs(fract(joints.x)-.5),abs(fract(joints.y)-.5))))*.068*anti;
    diffuseColor.rgb*=(.96+broad*.135+mid*.047-repairs*.083+speck-seam)*(1.-damp*.31*flatness);`:
    kind==='sidewalk'?`vec2 joints=abs(fract(mp*.5+.5)-.5);
    float gap=1.-smoothstep(.007,.017,min(joints.x,joints.y));
    float aa=1.-smoothstep(.018,.09,max(fwidth(mp.x),fwidth(mp.y)));
    float panelVariation=townHash(floor(mp*.5))-.5;
    diffuseColor.rgb*=(.98+broad*.12-mid*.037+gritFine*.13+gritCoarse*.17+panelVariation*.054)*(1.-gap*aa*.26*flatness)*(1.-damp*.21);`:
    kind==='lawn'?`
    float sward=townNoise(mp*.22)*.67+townNoise(mp*.93)*.33;
    float bleached=smoothstep(.57,.88,sward);
    float mottle=.81+sward*.34+gritCoarse*.17+gritFine*.26;
    diffuseColor.rgb=mix(diffuseColor.rgb*vec3(.83,.98,.86),diffuseColor.rgb*vec3(1.23,1.17,.91),.16+bleached*.55)*mottle*(1.-damp*.16);
    `:
    `diffuseColor.rgb*=.91+broad*.104+mid*.075;`}
   `).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
    ${kind==='asphalt'?'roughnessFactor=mix(roughnessFactor,.18,damp*flatness*.82);':''}
   `);
 };
 return material;
}
surfaceDetail(asphalt,'asphalt');surfaceDetail(concrete,'sidewalk');surfaceDetail(grass,'lawn');surfaceDetail(grassy,'lawn');
const curbmat=scanned('concrete_wall_008',2,0xd1cdc0,.78,.45),gravelmat=customMat('garden-gravel',4,0xe2dfd4,.9,.45),riceMat=customMat('rice-paddy',8,0xa8bc9a,.97,.32),soilMat=scanned('farm_soil',3,0xc5b596,.99,.45),metalSiding=scanned('box_profile_metal_sheet',3,0xc6cbd0,.64,.4);
const frameMat=mat(0x41494b,.38,.35),silver=mat(0xaeb8b5,.38,.45),offWhite=mat(0xd8dbd2,.85),brickmat=customMat('japanese-brick',3,0xc7c8c4,.92,.44),foundation=scanned('concrete_wall_008',2,0xd5d4cd,.92,.38),timber=customMat('dark-timber',3,0xafa398,.85,.45);
const windowVariants=[0x344b5c,0x8c9e9e,0x566873,0x47616e,0xb9c6bd].map(c=>new T.MeshPhysicalMaterial({color:c,roughness:.23,metalness:.25,clearcoat:1,envMapIntensity:1.4}));
const defaultFloors={parkingGarage:3,house:2,apartment:4,mansion:10,office:7,tower:26,shop:1,petshop:1,restaurant:1,contractor:1,factory:1,koban:1,police:3,fire:1,water:1,sewage:1,power:1};
const boxGeo=new T.BoxGeometry(1,1,1),ballGeo=new T.IcosahedronGeometry(1,2),cylGeo=new T.CylinderGeometry(.5,.5,1,14),roofMat=new Map();
const wallMats=[customMat('japanese-siding',2,0xe9e3d5,.85,.48),customMat('beige-stucco',3,0xf1e4d5,.92,.35),scanned('white_plaster_rough_01',3,0xdbddcf,.89,.42),customMat('japanese-siding',2,0xc2ccce,.87,.48),customMat('japanese-brick',2,0xe5dfd5,.82,.42),scanned('concrete_tile_facade',2,0xcbd1cf,.85,.32)];
function mesh(g,m,p,x,y,z,sx,sy,sz,shadow=true){const o=new T.Mesh(g,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=shadow;o.receiveShadow=true;p.add(o);return o}
function batch(g){const buckets=new Map();for(const o of g.children){if(!o.isMesh||o.isInstancedMesh)continue;const k=o.geometry.uuid+o.material.uuid+o.castShadow;let a=buckets.get(k)||[];a.push(o);buckets.set(k,a)}for(const a of buckets.values()){if(a.length<4)continue;const f=a[0],inst=new T.InstancedMesh(f.geometry,f.material,a.length);inst.castShadow=f.castShadow;inst.receiveShadow=true;for(let i=0;i<a.length;i++){a[i].updateMatrix();inst.setMatrixAt(i,a[i].matrix);g.remove(a[i])}inst.computeBoundingSphere();g.add(inst)}}
function bx(p,m,x,y,z,w,h,d,shadow=true){return mesh(boxGeo,m,p,x,y,z,w,h,d,shadow)}
function artRandom(seed){
 let s=seed>>>0;
 return ()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296);
}
function makeLeaves(kind){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=192;
 const ctx=canvas.getContext('2d'),r=artRandom(1159+kind*751);
 const swatches=kind===2?['#657458','#495943','#49614b','#71816a','#566550','#899473']:
               kind===1?['#50633b','#607645','#6e8253','#7e8e62','#475e39','#788d55']:
                        ['#496344','#586e40','#6c8050','#7d8e54','#45593d','#838e5b'];
 for(let i=0;i<590;i++){
  const a=r()*Math.PI*2,f=Math.sqrt(r()),l=.82+.18*Math.cos(a*5);
  const x=96+Math.cos(a)*84*f*l,y=99+Math.sin(a)*80*f*l;
  const k=Math.floor(r()*swatches.length);
  ctx.save();ctx.translate(x,y);ctx.rotate(a+(r()-.5)*1.9);
  ctx.fillStyle=swatches[k];ctx.beginPath();ctx.ellipse(0,0,2+r()*4.6,.85+r()*2.2,0,0,Math.PI*2);ctx.fill();ctx.restore();
 }
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=2;return tex;
}
const bark=customMat('dark-timber',1,0x776d5a,.97,.55);
const treeKits=[];
function buildTreeKit(kind){
 const r=artRandom(8847+kind*1009),leafMat=new T.MeshStandardMaterial({map:makeLeaves(kind),side:T.DoubleSide,alphaTest:.43,roughness:.98,vertexColors:true,envMapIntensity:.32});
 const barkArms=[],treeWidth=[1.80,1.45,1.30][kind],height=[5.75,6.4,7.15][kind];
 function branch(a,b,radius,tip){
  const p=new T.Vector3(...a),q=new T.Vector3(...b),length=p.distanceTo(q);
  const cylinder=new T.CylinderGeometry(tip,radius,length,7);
  const orientation=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),q.clone().sub(p).normalize());
  cylinder.applyQuaternion(orientation);cylinder.translate(...p.add(q).multiplyScalar(.5).toArray());
  const unindexed=cylinder.toNonIndexed();barkArms.push(...unindexed.attributes.position.array);unindexed.dispose();cylinder.dispose();
 }
 const list=[];
 for(let n=0;n<8;n++){
  const theta=n*2.39996+kind*.7,outer=n===7?.34:(.85+r()*.25),Y=height*(.49+.057*n)+(r()-.5)*.39;
  const ax=Math.cos(theta)*outer*treeWidth,az=Math.sin(theta)*outer*treeWidth;
  branch([.03,Y*.53,0],[ax*.59,Y-.49,az*.64],.103-n*.006,.035);
  branch([ax*.59,Y-.49,az*.64],[ax,Y,az],.041,.017);
  list.push([ax,Y,az,1.04+r()*.49]);
 }
 branch([0,0,0],[.10,height*.59,-.09],.224,.103);
 branch([.10,height*.59,-.09],[-.13,height*.93,.105],.103,.023);
 const trunk=new T.BufferGeometry();trunk.setAttribute('position',new T.Float32BufferAttribute(barkArms,3));trunk.computeVertexNormals();
 function cards(detail){
  const pts=[],uv=[],cols=[],ids=[];
  for(const [cx,cy,cz,size] of list){
   const layers=detail?9:4;
   for(let i=0;i<layers;i++){
    const a=i*2.39996+r()*.32,x=cx+(r()-.5)*size,y=cy+(r()-.43)*size,z=cz+(r()-.5)*size;
    const u=new T.Vector3(Math.cos(a),0,Math.sin(a)),tilt=i%3===0?.91:i%3===1?.53:-.37;
    const v=new T.Vector3(-Math.sin(a)*tilt,Math.sqrt(1-tilt*tilt),Math.cos(a)*tilt);
    const P=new T.Vector3(x,y,z),w=size*(.52+r()*.27),h=size*(.53+r()*.25),start=pts.length/3;
    const tone=.83+r()*.29+(y/height)*.13;
    for(const [j,k] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
     const p=P.clone().addScaledVector(u,j*w).addScaledVector(v,k*h);
     pts.push(p.x,p.y,p.z);uv.push(j*.5+.5,k*.5+.5);cols.push(tone,tone,tone);
    }
    ids.push(start,start+1,start+2,start,start+2,start+3);
   }
  }
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));geo.setAttribute('color',new T.Float32BufferAttribute(cols,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ids);geo.computeVertexNormals();return geo;
 }
 return {trunk,near:cards(true),far:cards(false),leafMat};
}
function tree(p,x,z,s=1){
 let root=new T.Group();root.position.set(x,.098,z);
 const gx=x+p.position.x,gz=z+p.position.z,seed=Math.abs(Math.round(gx*871+gz*311));
 root.scale.set(s*(.82+(seed%17)*.014),s*(.85+(seed%11)*.024),s*(.83+(seed%19)*.014));
 root.rotation.y=(seed%6283)*.001;
 const type=(seed+(s>1.16?2:0))%3,K=treeKits[type]??(treeKits[type]=buildTreeKit(type)),lod=new T.LOD();
 const close=new T.Group(),far=new T.Group();
 mesh(K.trunk,bark,close,0,0,0,1,1,1);mesh(K.near,K.leafMat,close,0,0,0,1,1,1);
 mesh(K.trunk,bark,far,0,0,0,1,1,1,false);mesh(K.far,K.leafMat,far,0,0,0,1,1,1,false);
 lod.addLevel(close,0);lod.addLevel(far,185,.15);
 root.add(lod);p.add(root);return root;
}
function softDecal(){let cv=document.createElement('canvas');cv.width=cv.height=64;let cx=cv.getContext('2d');let grad=cx.createRadialGradient(32,32,5,32,32,32);grad.addColorStop(0,'rgba(32,40,35,.46)');grad.addColorStop(.62,'rgba(32,40,35,.28)');grad.addColorStop(1,'rgba(32,40,35,0)');cx.fillStyle=grad;cx.fillRect(0,0,64,64);return new T.CanvasTexture(cv)}
const shadowDecal=new T.MeshBasicMaterial({map:softDecal(),transparent:true,depthWrite:false,color:0x202823,opacity:.7});
const groundOcclusion=(()=>{
 const c=document.createElement('canvas');c.width=c.height=96;const ctx=c.getContext('2d');
 const data=ctx.createImageData(96,96);
 for(let y=0;y<96;y++)for(let x=0;x<96;x++){
  const d=Math.max(Math.abs(x-47.5),Math.abs(y-47.5))/47.5;
  const fade=Math.max(0,1-d*d*d*d);
  const a=(x+y*96)*4;data.data[a]=28;data.data[a+1]=32;data.data[a+2]=30;data.data[a+3]=Math.round(fade*108);
 }
 ctx.putImageData(data,0,0);
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
 return new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,toneMapped:false,opacity:.65,polygonOffset:true,polygonOffsetFactor:-.1});
})();
const groundOcclusionGeo=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2);
function grounding(g,x,z,w,d){
 const o=new T.Mesh(groundOcclusionGeo,groundOcclusion);o.position.set(x,.196,z);o.scale.set(w,1,d);g.add(o);
}
function contact(g,x,z,w,d,y=.13){let p=new T.Mesh(new T.PlaneGeometry(1,1),shadowDecal);p.position.set(x,y,z);p.rotation.x=-Math.PI/2;p.scale.set(w,d,1);g.add(p)}
function hedge(g,x,z,w,d,h=.85){let o=mesh(ballGeo,leafMats[0],g,x,h*.52,z,w*.52,h*.6,d*.55);o.scale.y=h*.53;return o}
const land=mesh(new T.PlaneGeometry(2*B,2*B),grass,scene,0,-.08,0,1,1,1,false);land.rotation.x=-Math.PI/2;
const riverMat=new T.MeshStandardMaterial({color:0x438c9d,roughness:.24,metalness:.28});const river=bx(scene,riverMat,-8200,-.01,0,400,.1,20000,false);
const nature=new T.Group();scene.add(nature);let randseed=62521;function rng(){randseed=(randseed*1664525+1013904223)>>>0;return randseed/4294967296}

const hillmat=scanned('aerial_grass_rock',80,0x9aab91,.99,.26),hillGeo=new T.PlaneGeometry(68000,68000,180,180);
hillGeo.rotateX(-Math.PI/2);const hp=hillGeo.attributes.position;
for(let i=0;i<hp.count;i++){const x=hp.getX(i),z=hp.getZ(i),edge=Math.max(Math.abs(x),Math.abs(z))-B;
 const f=Math.max(0,Math.min(1,edge/3200));let ridge=Math.pow(Math.max(0,.55+.28*Math.sin(x*.00041+Math.sin(z*.00021)*1.7)+.22*Math.cos(z*.00048+x*.00010)+.14*Math.sin(x*.0013+z*.0008)),1.65);
 let alt=f*(220+1320*ridge+360*Math.sin(x*.00012+z*.00015)**2);hp.setY(i,edge<0?-4:alt-4);
}
hillGeo.computeVertexNormals();mesh(hillGeo,hillmat,nature,0,-.2,0,1,1,1,false);
// Distant agricultural landscape: real-meter parcels, contrasting crop textures.
const fieldMats=[riceMat,scanned('farm_soil',6,0xa7987d,.96),customMat('rice-paddy',7,0xc3bda4,.96),scanned('grass_ground',7,0x9aab6b,.96),riceMat];const fields=new T.InstancedMesh(boxGeo,grassy,255);const dummy=new T.Object3D();let fi=0;
 for(let ix=-8;ix<=8;ix++)for(let iz=-7;iz<=7;iz++){
  if(Math.abs(ix)<=1&&Math.abs(iz)<=1)continue;
  const x=ix*525+(rng()-.5)*28,z=iz*465+(rng()-.5)*22;
  dummy.position.set(x,-.02,z);dummy.scale.set(318+rng()*150,.10,270+rng()*125);dummy.updateMatrix();
  fields.setMatrixAt(fi,dummy.matrix);
  fields.setColorAt(fi++,new T.Color([0x9cab66,0x7c964f,0xc2a981,0x8ab487,0xa6b573][Math.floor(rng()*5)]));
 }
 fields.count=fi;scene.add(fields);
// Ground-level agricultural parcels and hedgerows enrich the approach to the town.
const landscape=new T.Group();scene.add(landscape);const fieldPaths=scanned('gravel_ground_01',5,0xcfc8b2,.98,.35),ditchmat=mat(0x79928c,.38,.12);
const patchQuad=new T.PlaneGeometry(1,1), patchRows=new Map();
function terrainPatch(x,z,w,d,m,y=-.045){let a=patchRows.get(m);if(!a)patchRows.set(m,a=[]);a.push([x,y,z,w,d]);}
function finalizeFields(){
 const pose=new T.Object3D();pose.rotation.x=-Math.PI/2;
 for(const [m,a] of patchRows){const ins=new T.InstancedMesh(patchQuad,m,a.length);ins.receiveShadow=true;
 a.forEach(([x,y,z,w,d],i)=>{pose.position.set(x,y,z);pose.scale.set(w,d,1);pose.updateMatrix();ins.setMatrixAt(i,pose.matrix);});
 ins.computeBoundingSphere();landscape.add(ins);}
 patchRows.clear();
}
for(let x=-360;x<=360;x+=72)for(let z=-360;z<=300;z+=58){if(x>-180&&x<180&&z>-125&&z<155)continue;if(x>125&&x<220&&z>-165&&z<165)continue;let n=Math.abs(Math.round(x/72)+Math.round(z/58))%5;const ps=(1+Math.sin(x*.132+z*.071))*3.1, pt=(1+Math.cos(x*.08-z*.04))*2.1;
 terrainPatch(x-ps*.3,z-pt*.7,68-ps,53-pt,fieldMats[n]);terrainPatch(x-ps*.3,z+27.5-pt,68-ps,1.55,fieldPaths,-.038);if(n===0||n===4)terrainPatch(x+34.9-ps,z,1.4,53-pt,ditchmat,-.034)}
finalizeFields();

const streamMat=new T.MeshPhysicalMaterial({color:0x517e83,roughness:.24,metalness:.29,clearcoat:.78,clearcoatRoughness:.17,normalMap:photo('river-stones-normal.jpg',13,true),envMapIntensity:1.27});streamMat.normalScale.set(.31,.31);
const waterTime={value:0};
streamMat.onBeforeCompile=sh=>{
 sh.uniforms.waterTime=waterTime;
 sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vStreamAt;').replace('#include <begin_vertex>','#include <begin_vertex>\nvStreamAt=(modelMatrix*vec4(position,1.)).xyz;');
 sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vStreamAt; uniform float waterTime;')
 .replace('#include <color_fragment>',`#include <color_fragment>
  float waves=sin(vStreamAt.x*2.9+vStreamAt.z*.81-waterTime*.64)*sin(vStreamAt.z*1.8-waterTime*.57);
  float rip=smoothstep(.65,.98,waves);
  diffuseColor.rgb*=.96+rip*.16;
 `);
};
function streamStrip(center,width,mat,y){const pts=[],uv=[],ids=[];for(let i=0;i<=190;i++){let z=-1800+i*20,x=center+24*Math.sin(z/120)+18*Math.sin(z/63);pts.push(x-width/2,y,z,x+width/2,y,z);uv.push(0,i*.34,1,i*.34);if(i){let a=i*2-2;ids.push(a,a+2,a+1,a+1,a+2,a+3)}}const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ids);geo.computeVertexNormals();const ob=new T.Mesh(geo,mat);ob.receiveShadow=true;landscape.add(ob);}
streamStrip(285,31,grassy,-.043);streamStrip(285,22,fieldPaths,-.038);streamStrip(285,15,streamMat,-.027);
const ambientTrees=[];for(let i=0;i<50;i++){let angle=i*2.399,rad=220+(i%11)*23,x=Math.sin(angle)*rad,z=Math.cos(angle)*rad;if(Math.abs(x)<175&&Math.abs(z)<175)continue;const t=tree(nature,x,z,.9+(i%5)*.27);ambientTrees.push({t,x,z})}

for(let i=0;i<34;i++){let z=-440+i*27,x=285+24*Math.sin(z/120)+18*Math.sin(z/63)+(i%2?-17:17);const t=tree(nature,x,z,.84+(i%5)*.17);ambientTrees.push({t,x,z});}
const roadGroup=new T.Group(),lotGroup=new T.Group(),zoneGroup=new T.Group(),markGroup=new T.Group();scene.add(roadGroup,lotGroup,zoneGroup,markGroup);
const roadMeshes=new Map(),lotMeshes=new Map(),roads=new Map();let nextid=1;const key=(x,z)=>x+','+z;const snap=n=>Math.round(n/STEP)*STEP;const rkey=(x,z)=>key(snap(x),snap(z));
const serviceMat={police:mat(0x92a9b8),fire:mat(0xb45b48),water:mat(0x6fa6ad),sewage:mat(0x8a8b99),power:mat(0xb2ad85)};
const buildings=new Map();const roofColors=[0xe0e0e2,0x9eafbd,0xb3b7b3,0x887b73];
function roofm(n){let k=n%4;if(!roofMat.has(k)){let m=k===1?customMat('japanese-metal-roof',1,0xd4dfe7,.63,.4):customMat('japanese-kawara',1,roofColors[k],.88,.65);m.side=T.DoubleSide;roofMat.set(k,m)}return roofMat.get(k)}
function polygon(g,points,uv,material){let p=[],t=[];for(let i=1;i<points.length-1;i++){for(let j of [0,i,i+1]){p.push(...points[j]);t.push(...uv[j])}}const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('uv',new T.Float32BufferAttribute(t,2));geo.computeVertexNormals();let o=new T.Mesh(geo,material);o.castShadow=true;o.receiveShadow=true;g.add(o);return o}
function beam(g,m,a,b,w=.12){const va=new T.Vector3(...a),vb=new T.Vector3(...b),o=mesh(boxGeo,m,g,...va.clone().add(vb).multiplyScalar(.5).toArray(),w,va.distanceTo(vb),w);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),vb.sub(va).normalize());return o}
function pitchedRoof(g,W,D,h,style,n,base){let ex=W/2+.48,ez=D/2+.48,hi=Math.min(3.7,W*.27+0.15);let ridge=style===0?Math.max(.15,ez-ex*.62):ez;let ridgeY=h+hi;const M=roofm(n);
 const left=[[-ex,h,-ez],[-ex,h,ez],[0,ridgeY,ridge],[0,ridgeY,-ridge]],right=[[ex,h,ez],[ex,h,-ez],[0,ridgeY,-ridge],[0,ridgeY,ridge]];
 const len=ez*2,sl=Math.hypot(ex,hi);polygon(g,left,[[0,0],[len/.92,0],[(ez+ridge)/.92,sl/.92],[(ez-ridge)/.92,sl/.92]],M);polygon(g,right,[[0,0],[len/.92,0],[(ez+ridge)/.92,sl/.92],[(ez-ridge)/.92,sl/.92]],M);
 for(let sign of [-1,1]){if(style===0)polygon(g,[[-ex,h,sign*ez],[0,ridgeY,sign*ridge],[ex,h,sign*ez]],[[0,0],[ex/.92,sl/.92],[2*ex/.92,0]],M);else {let pts=[[-W/2,h,sign*D/2],[0,ridgeY-.1,sign*D/2],[W/2,h,sign*D/2]];if(sign>0)pts.reverse();polygon(g,pts,[[0,0],[.5,1],[1,0]],base);}beam(g,frameMat,[-ex,h-.06,sign*ez],[ex,h-.06,sign*ez],.13)}
 beam(g,M,[0,ridgeY+.033,-ridge],[0,ridgeY+.033,ridge],.24);
 for(let sg of [-1,1]){beam(g,frameMat,[sg*ex,h-.05,-ez],[sg*ex,h-.05,ez],.15);bx(g,frameMat,sg*(W/2+.13),h*.49,ez-.36,.085,h,.085);if(style===0){beam(g,M,[sg*ex,h,ez],[0,ridgeY,ridge],.15);beam(g,M,[sg*ex,h,-ez],[0,ridgeY,-ridge],.15)}}
}
function win(g,x,y,z,w,h,side=0,variant=0,slider=true){const depth=.09;let wg=new T.Group();wg.position.set(x,y,z);wg.rotation.y=side;bx(wg,frameMat,0,0,0,w+.12,h+.12,.09,false);bx(wg,windowVariants[variant%windowVariants.length],0,0,.061,w,h,.035,false);for(let a of [-1,1]){bx(wg,silver,a*w*.5,0,.095,.045,h+.04,.04,false);bx(wg,silver,0,a*h*.5,.095,w+.025,.038,.04,false)}if(slider)bx(wg,frameMat,0,0,.093,.052,h,.065,false);bx(wg,foundation,0,-h/2-.07,.12,w+.19,.075,.24,false);g.add(wg)}
function acUnit(g,x,z,y=.7){bx(g,offWhite,x,y,z,.88,.62,.39);let f=mesh(cylGeo,frameMat,g,x,y,z+.215,.43,.055,.43);f.rotation.x=Math.PI/2;for(let i=-2;i<=2;i++)bx(g,silver,x,y+i*.077,z+.25,.38,.018,.025,false);bx(g,foundation,x,y-.36,z,1.02,.09,.5,false)}
function lowFence(g,w,d,front=true){for(let sg of [-1,1]){bx(g,foundation,sg*(w/2-.10),.23,0,.18,.46,d-.5);for(let z=-d/2+.8;z<d/2-.6;z+=2.6)bx(g,frameMat,sg*(w/2-.1),.73,z,.08,.92,.08);bx(g,frameMat,sg*(w/2-.10),1.05,0,.06,.06,d-1);bx(g,frameMat,sg*(w/2-.10),.60,0,.06,.055,d-1)}if(front){bx(g,foundation,-w*.32,.30,d/2-.1,w*.34,.60,.2);bx(g,frameMat,-w*.32,.68,d/2-.1,w*.34,.06,.14)}}
function rooftop(g,W,D,h,n){const units=Math.max(1,Math.min(5,Math.floor(W/5)));for(let i=0;i<units;i++){let x=-W*.37+i*W*.72/Math.max(1,units-1);bx(g,offWhite,x,h+.6,-D*.29,1.45,1.05,1.15);for(let j=0;j<2;j++){let f=mesh(cylGeo,frameMat,g,x-.37+j*.73,h+1.16,-D*.29,.52,.05,.52);}}bx(g,foundation,W*.11,h+1.3,D*.06,W*.23,2.6,D*.24);bx(g,asphalt,W*.11,h+2.64,D*.06,W*.25,.12,D*.26);beam(g,frameMat,[-W*.4,h+.66,-D*.4],[-W*.4,h+3.4,-D*.4],.08);beam(g,frameMat,[-W*.4-.55,h+2.9,-D*.4],[-W*.4+.55,h+2.9,-D*.4],.045)}
function makeLabel(text,bg='#15343a',fg='#fff',width=256){let c=document.createElement('canvas');c.width=width;c.height=65;let cx=c.getContext('2d');cx.fillStyle=bg;cx.fillRect(0,0,width,65);cx.fillStyle=fg;cx.font='bold 32px sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(text,width/2,33,width-12);let tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;return new T.MeshBasicMaterial({map:tx,side:T.DoubleSide})}
const labelMats={shop:makeLabel('さくらマート','#2a7180'),petshop:makeLabel('ペットハウス','#4b8069'),restaurant:makeLabel('食堂 さくら','#944b32'),contractor:makeLabel('桜川建設','#33435b'),police:makeLabel('警察署','#2f5472'),koban:makeLabel('交番','#2f5472'),fire:makeLabel('消防署','#a34333'),water:makeLabel('配水施設','#3b7b83'),sewage:makeLabel('下水処理場','#4c566a'),power:makeLabel('変電所','#857442')};
function sign(g,type,w,y,z){let m=labelMats[type];if(!m)return;let o=new T.Mesh(new T.PlaneGeometry(Math.min(w*.84,12),1.6),m);o.position.set(0,y,z+.02);g.add(o)}

const facadeMats=new Map(),houseModels=new Map(),newArchitecture=new Set();

function photoFacade(name,glazed=false){
 let key=name+glazed;if(facadeMats.has(key))return facadeMats.get(key);
 const tx=photo('models/facade-'+name+'.jpg',1);const m=new T.MeshStandardMaterial({map:tx,color:0xffffff,roughness:glazed?.34:.82,metalness:glazed?.30:.025,envMapIntensity:glazed?.83:.48});facadeMats.set(key,m);newArchitecture.add(m);return m;
}
const warmGlass=new Map();
function finishGlazing(){
 for(const [mat,glow] of warmGlass){mat.emissive.set(glow.color);mat.emissiveIntensity=weatherUniforms.dark.value*glow.strength;}
}
function warmWindow(mat,color,strength){warmGlass.set(mat,{color,strength});mat.emissive.set(color);mat.emissiveIntensity=weatherUniforms.dark.value*strength;}
windowVariants.forEach((m,i)=>warmWindow(m,i===4?0xffdfaa:0xe5c7a0,[.025,.34,.075,.02,.51][i]));
function facadePlane(g,name,w,h,x,y,z,angle,rx,ry,glazed=false){
 const geom=new T.PlaneGeometry(w,h);const uv=geom.attributes.uv;
 for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*rx,uv.getY(i)*ry);
 const ob=new T.Mesh(geom,photoFacade(name,glazed));ob.position.set(x,y,z);ob.rotation.y=angle;ob.receiveShadow=true;g.add(ob);return ob;
}
function facadeWrap(g,name,w,d,h,b,cx=0,cz=0,glazed=false){
 const rx=Math.max(1,Math.round(w/(glazed?10:7.4))),rz=Math.max(1,Math.round(d/(glazed?10:7.4))),ry=Math.max(.5,h/6.2);
 facadePlane(g,name,w,h,cx,b+h/2,cz+d/2+.014,0,rx,ry,glazed);
 facadePlane(g,name,w,h,cx,b+h/2,cz-d/2-.014,Math.PI,rx,ry,glazed);
 facadePlane(g,name,d,h,cx+w/2+.014,b+h/2,cz,Math.PI/2,rz,ry,glazed);
 facadePlane(g,name,d,h,cx-w/2-.014,b+h/2,cz,-Math.PI/2,rz,ry,glazed);
}
function streetFacing(o){let best=Infinity,angle=0;for(const r of roads.values()){const dx=r.x-o.x,dz=r.z-o.z,dis=Math.hypot(Math.max(0,Math.abs(dx)-o.w/2),Math.max(0,Math.abs(dz)-o.d/2));if(dis<best){best=dis;angle=Math.abs(dx)/(o.w||1)>Math.abs(dz)/(o.d||1)?Math.sign(dx)*Math.PI/2:(dz<0?Math.PI:0)}}return angle}
function houseAsset(g,o,W,D,floors,style,startIndex){
 const fallback=new T.Group();let old=g.children.slice(startIndex);for(const ch of old){g.remove(ch);fallback.add(ch)}g.add(fallback);
 const name='house-'+style+'-'+floors;let a=houseModels.get(name);
 function install(model){if(!g.parent)return;const root=model.clone(true),angle=streetFacing(o);root.rotation.y=angle;const side=Math.abs(Math.sin(angle))>.5;root.scale.set((side?D:W)/8.4,1,(side?W:D)/10.8);g.remove(fallback);g.add(root);renderer.shadowMap.needsUpdate=true;}
 if(!a){a={model:null,callbacks:[]};houseModels.set(name,a);loadModel('assets/models/'+name+'.glb',gltf=>{
   const model=gltf.scene;model.traverse(obj=>{if(!obj.isMesh)return;obj.castShadow=true;obj.receiveShadow=true;const mats=Array.isArray(obj.material)?obj.material:[obj.material];for(let m of mats){if(m.name==='Curtain'||m.name==='Window glass'||m.name==='Recessed glass'){m.map=photo('models/'+(m.name==='Curtain'?'curtain':m.name==='Recessed glass'?'blinds':'glass-reflection')+'.jpg');m.map.flipY=false;m.map.needsUpdate=true;m.color.set(0xd7dce0);m.roughness=.30;m.metalness=.26;m.envMapIntensity=1.1;if(m.name==='Curtain')warmWindow(m,0xf9d29b,.31);}if(m.map&&m.map.colorSpace===T.SRGBColorSpace)m.map.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());}});
   a.model=model;for(const cb of a.callbacks)applyAsset(()=>cb(model));a.callbacks=[];
 },()=>{a.callbacks=[]});}
 if(a.model){queueMicrotask(()=>install(a.model))}else a.callbacks.push(install);
}
const facadeConcrete=mat(0xceccc4,.84),facadeMetal=mat(0x9ba7ac,.43,.58),darkGlass=mat(0x4b6472,.26,.47),recessMat=mat(0x51595a,.85),roofMembrane=scanned('concrete_pavement',2,0x9faaa9,.88,.23);
function massFloor(g,w,d,y,cx=0,cz=0,th=.17,m=facadeConcrete){bx(g,m,cx,y,cz,w+.13,th,d+.13,false)}
const urbanTints=[mat(0x889194,.76),mat(0xada99b,.84),mat(0x767a75,.79),mat(0xc1b5a4,.83)];
const rooftopPanels=mat(0x293d52,.40,.26), roofGarden=mat(0x5b6f4c,.93);
const skylineGlass=[0x5a707d,0x647079,0x627e87,0x706f68].map((c,i)=>{
 const m=new T.MeshPhysicalMaterial({color:c,roughness:.26,metalness:.28,clearcoat:.78,clearcoatRoughness:.14,envMapIntensity:1.05});
 m.customProgramCacheKey=()=> 'machikei520-skyline-'+i;
 m.onBeforeCompile=shader=>{
  shader.uniforms.towerNight=weatherUniforms.dark;
  shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vTowerUV; varying vec3 vTowerPos;')
   .replace('#include <project_vertex>',`#include <project_vertex>
   vTowerUV=uv;vTowerPos=(modelMatrix*vec4(transformed,1.)).xyz;`);
  shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>
   varying vec2 vTowerUV;varying vec3 vTowerPos;uniform float towerNight;
   float towerRand(vec3 p){
    p=fract(p*.1031);p+=dot(p,p.yzx+31.32);return fract((p.x+p.y)*p.z);
   }`).replace('#include <color_fragment>',`#include <color_fragment>
   vec2 cell=fract(vTowerUV);
   vec2 halfWindow=abs(cell-.5);
   float tame=smoothstep(.17,.84,cell.y);
   float pane=(1.-smoothstep(.377,.414,halfWindow.x))*(1.-smoothstep(.358,.406,halfWindow.y));
   float tier=towerRand(vec3(floor(vTowerUV),floor(vTowerPos.x*.054+vTowerPos.z*.033)));
   float reveal=(1.-smoothstep(.288,.365,halfWindow.x))*.42+.58;
   vec3 paneColor=mix(vec3(.29,.35,.39),vec3(.72,.87,1.15),tame);
   paneColor*=reveal*(.79+tier*.44);
   vec3 mullion=vec3(${i%2?'1.35,1.30,1.19':'1.14,1.23,1.25'});
   diffuseColor.rgb*=mix(mullion,paneColor,pane);
  `).replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
   float towerOccupied=smoothstep(.67,.78,tier);
   float floorLine=smoothstep(.11,.40,cell.y)*(1.-smoothstep(.80,.94,cell.y));
   vec3 amber=mix(vec3(.57,.70,.99),vec3(1.,.83,.61),fract(tier*13.72));
   totalEmissiveRadiance+=amber*towerOccupied*pane*floorLine*towerNight*.40;
  `);
 };
 return m;
});
function towerWrap(g,w,d,hh,y,cx,cz,style,levels){
 const mw=Math.max(2,Math.round(w/(style%2?3.3:2.64))),md=Math.max(2,Math.round(d/3.3));
 for(const [width,x,z,rot,N] of [[w,cx,cz+d/2+.019,0,mw],[w,cx,cz-d/2-.019,Math.PI,mw],[d,cx+w/2+.019,cz,Math.PI/2,md],[d,cx-w/2-.019,cz,-Math.PI/2,md]]){
  const geo=new T.PlaneGeometry(width,hh),uv=geo.attributes.uv;
  for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*N,uv.getY(i)*levels);
  const face=new T.Mesh(geo,skylineGlass[style]);face.position.set(x,y+hh/2,z);face.rotation.y=rot;face.receiveShadow=true;g.add(face);
 }
}
function skylineDetails(g,o,w,d,h,style){
 const guard=urbanTints[style], rim=.13;
 bx(g,roofMembrane,0,h+.07,0,w,.14,d,false);
 for(const sg of [-1,1]){
  bx(g,guard,sg*(w/2-rim/2),h+.34,0,rim,.53,d);
  bx(g,guard,0,h+.34,sg*(d/2-rim/2),w-rim*2,.53,rim);
 }
 const roofX=w*.23,roofZ=-d*.22;
 if(o.type==='office'&&w>=8&&d>=8){
  for(const k of [-1,0,1]){
   const xx=w*.19*k, zz=-d*.19;
   bx(g,solarGrid,xx,h+.23,zz,.92,.23,1.25,false);
   bx(g,slateSolar,xx,h+.365,zz,.89,.055,1.22,false);
  }
 }
 if(o.type==='tower'&&w>=9&&d>=9){
  bx(g,slateSolar,-w*.17,h+1.27,-d*.23,w*.20,2.41,d*.16);
  bx(g,localLamp,-w*.17,h+2.52,-d*.23,.12,.13,.12,false);
  bx(g,silver,-w*.17,h+3.09,-d*.23,.07,1.1,.073,false);
  bx(g,silver,-w*.17,h+3.52,-d*.23,.72,.07,.07,false);
 }
 bx(g,guard,roofX,h+1.3,roofZ,w*.26,2.6,d*.30);
 bx(g,roofMembrane,roofX,h+2.66,roofZ,w*.27,.12,d*.31,false);
 for(let i=0;i<Math.min(6,Math.max(1,Math.floor(w*.23)));i++){
  const x=-w*.37+i*1.24;let p=bx(g,rooftopPanels,x,h+.47,d*.20,1.13,.095,Math.min(1.65,d*.24),false);p.rotation.x=-.28;
  bx(g,frameMat,x,h+.22,d*.25,.94,.39,.1,false);
 }
 if(style%2===0&&d>=9){
  bx(g,guard,0,h+.18,d*.37,w*.63,.32,d*.16,false);
  bx(g,roofGarden,0,h+.38,d*.37,w*.61,.11,d*.145,false);
  for(let i=0;i<4;i++)hedge(g,(i-1.5)*w*.143,d*.37,w*.10,Math.min(1.3,d*.12),.58).position.y=h+.65;
 }
}
function skylineEnvelope(g,o,w,d,floors){
 // The upper setbacks never extend beyond the painted building outline.
 const style=o.id%4,h=floors*3.1,type=o.type,tint=urbanTints[style];
 const base=Math.min(floors, type==='tower'?3:1),y0=base*3.1;
 bx(g,tint,0,y0*.5,0,w,y0,d);
 facadeWrap(g,'retail',w,d,y0,0,0,0,false);
 const tier=(y,levels,W,D,X,Z)=>{
  if(levels<=0)return;
  const H=levels*3.1;
  bx(g,darkGlass,X,y+H/2,Z,W,H,D);towerWrap(g,W,D,H,y,X,Z,style,levels);
  for(const sign of [-1,1]){
   const frontage=Math.max(2,Math.round(W/(style%2?3.3:2.64)));
   for(let n=0;n<=frontage;n++)bx(g,tint,X+(n/frontage-.5)*(W-.075),y+H/2,Z+sign*(D/2+.045),style%2?.31:.16,H,.14,false);
   const flank=Math.max(2,Math.round(D/3.3));
   for(let n=0;n<=flank;n++)bx(g,tint,X+sign*(W/2+.045),y+H/2,Z+(n/flank-.5)*(D-.075),.14,H,style%2?.31:.16,false);
   for(let i=0;i<=levels;i+=style%2?2:1){
    bx(g,tint,X,y+i*3.1,Z+sign*(D/2+.045),W+.11,.13,.15,false);
    bx(g,tint,X+sign*(W/2+.045),y+i*3.1,Z,.15,.13,D+.09,false);
   }
  }
  if(y+H>=h-.001)skylineDetails(g,o,W,D,y+H,style);
  else {bx(g,roofMembrane,X,y+H+.08,Z,W,.17,D,false);for(const dir of [-1,1]){bx(g,tint,X+dir*(W/2-.12),y+H+.36,Z,.16,.48,D,false);bx(g,tint,X,y+H+.36,Z+dir*(D/2-.12),W-.26,.48,.16,false);}}
 };
 if(base===floors){skylineDetails(g,o,w,d,h,style);return;}
 const W=w*(type==='tower'?.80:.92),D=d*(type==='tower'?.78:.91),remain=floors-base;
 massFloor(g,w,d,y0,0,0,.20,roofMembrane);
 const num=type==='tower'&&remain>=13?Math.round(remain*.69):remain;
 tier(y0,num,W,D,0,0);
 if(num<remain)tier(y0+num*3.1,remain-num,W*(style%2?.76:.83),D*.78,w*(style%2?.056:0),-d*.036);
}
function highrise(g,o,W,D,n){
 if(['office','tower'].includes(o.type)&&W>8&&D>8){skylineEnvelope(g,o,W,D,o.floors||defaultFloors[o.type]);return;}
 const type=o.type,floors=Math.max(1,o.floors||defaultFloors[type]),h=floors*3.1,glazed=type==='office'||type==='tower',name=glazed?(n%2?'office-light':'office-dark'):(n%2?'apartment-modern':'apartment-older');
 let podiumFloors=type==='tower'?Math.min(4,Math.max(1,Math.floor(floors*.18))):Math.min(floors,1),baseH=podiumFloors*3.1;
 bx(g,facadeConcrete,0,baseH/2,0,W,baseH,D);facadeWrap(g,glazed?'retail':'civic',W,D,baseH,0,0,0,false);
 massFloor(g,W+.18,D+.18,baseH+.06);
 if(floors>podiumFloors){
   let w=type==='tower'?W*.82:W,d=type==='tower'?D*.80:D,rest=floors-podiumFloors,section=type==='tower'&&rest>10?Math.floor(rest*.72):rest;
   function sectionBody(b,count,w,d,cx,cz){
    let hh=count*3.1;bx(g,glazed?darkGlass:facadeConcrete,cx,b+hh/2,cz,w,hh,d);facadeWrap(g,name,w,d,hh,b,cx,cz,glazed);
    if(glazed){
     for(let f=0;f<=count;f++){let y=b+f*3.1;for(let sg of [-1,1]){bx(g,facadeMetal,cx,y,cz+sg*d/2,w+.05,.115,.115,false);bx(g,facadeMetal,cx+sg*w/2,y,cz,.115,.115,d+.05,false)}}
     let nx=Math.max(2,Math.round(w/3.1)),nz=Math.max(2,Math.round(d/3.1));for(let i=0;i<=nx;i++)for(let sg of [-1,1])bx(g,facadeMetal,cx-w/2+w*i/nx,b+hh/2,cz+sg*(d/2+.04),.075,hh,.125,false);for(let i=0;i<=nz;i++)for(let sg of [-1,1])bx(g,facadeMetal,cx+sg*(w/2+.04),b+hh/2,cz-d/2+d*i/nz,.125,hh,.075,false);
     for(let sx of [-1,1])for(let sz of [-1,1])bx(g,facadeConcrete,cx+sx*(w/2-.12),b+hh/2,cz+sz*(d/2-.12),.26,hh,.26,false);
    }else{
     for(let f=0;f<count;f++){let y=b+f*3.1+.15;for(let sg of [-1,1]){
      let seg=Math.max(2,Math.round(w/5.2));for(let i=0;i<seg;i++){let bw=w/seg-.15,x=cx-w/2+(i+.5)*w/seg;bx(g,facadeConcrete,x,y,cz+sg*(d/2+.68),bw,.23,1.35,false);bx(g,facadeMetal,x,y+1.0,cz+sg*(d/2+1.30),bw,.075,.07,false);
      for(let k=0;k<5;k++)bx(g,facadeMetal,x-bw/2+bw*k/4,y+.57,cz+sg*(d/2+1.30),.045,.89,.065,false);
      bx(g,facadeConcrete,x+bw*.44,y+.55,cz+sg*(d/2+.63),.11,.95,1.19,false);if((f+i+n)%3===0)acUnit(g,x-bw*.30,cz+sg*(d/2+.45),y+.40);
     }}}
    }
    massFloor(g,w,d,b+hh,cx,cz,.22,roofMembrane);return b+hh;
   }
   let top=sectionBody(baseH,section,w,d,0,0),upperW=w,upperD=d;
   if(rest>section){upperW=w*.83;upperD=d*.83;top=sectionBody(top,rest-section,upperW,upperD,0,0);for(const sg of [-1,1])bx(g,facadeConcrete,sg*(w/2-.15),baseH+section*3.1+.45,0,.18,.9,d)}
   for(const sg of [-1,1]){bx(g,facadeConcrete,sg*(upperW/2-.10),top+.48,0,.19,.84,upperD);bx(g,facadeConcrete,0,top+.48,sg*(upperD/2-.10),upperW,.84,.19)}
   rooftop(g,upperW,upperD,top,n);
   if(type==='tower'){bx(g,facadeConcrete,0,top+1.7,0,upperW*.57,3.0,upperD*.51);facadeWrap(g,'office-dark',upperW*.57,upperD*.51,3,top+.2,0,0,true);bx(g,roofMembrane,0,top+3.27,0,upperW*.59,.22,upperD*.53)}
 }else rooftop(g,W,D,h,n);
 const entryW=Math.min(W*.62,11);bx(g,frameMat,0,1.55,D/2+.10,entryW,2.95,.15);facadePlane(g,'retail',entryW,2.84,0,1.55,D/2+.185,0,1,1,false);bx(g,facadeMetal,0,3.10,D/2+.85,entryW+1,.18,1.65);
 for(let sx of [-1,1])bx(g,facadeMetal,sx*(entryW*.46),1.55,D/2+1.5,.13,3.10,.13);
 for(let sg of [-1,1])if(o.w-W>3){tree(g,sg*o.w*.42,-o.d*.38,.68);hedge(g,sg*o.w*.42,-o.d*.12,.78,o.d*.28,.65)}
}

// New construction uses the painted 1m land-use mask, never the old automatic setback.
function gridFace(g,p,e,y,h,materialName,glazed=false){
 const along=e.axis==='z',len=e.length,x=along?e.start+len/2-p.w/2:e.line-p.w/2+e.side*.006,z=along?e.line-p.d/2+e.side*.006:e.start+len/2-p.d/2,angle=along?(e.side===1?0:Math.PI):e.side*Math.PI/2;
 facadePlane(g,materialName,len,h,x,y+h/2,z,angle,Math.max(1,Math.round(len/(glazed?8.4:6.5))),Math.max(.5,h/6.2),glazed);
 return {x,z,len,along,angle};
}
function flatPlanRoof(g,p,rects,edges,h,n){
 for(const r of rects){let x=r.x+r.w/2-p.w/2,z=r.z+r.d/2-p.d/2;bx(g,roofMembrane,x,h+.09,z,r.w,.18,r.d,false);}
 // A parapet follows the inside of the footprint. No roof or balcony overhang enters other cells.
 for(const e of edges){let along=e.axis==='z',x=along?e.start+e.length/2-p.w/2:e.line-p.w/2-e.side*.07,z=along?e.line-p.d/2-e.side*.07:e.start+e.length/2-p.d/2;bx(g,facadeConcrete,x,h+.28,z,along?e.length:.14,.42,along?.14:e.length)}
 for(let i=0;i<rects.length;i++){const r=rects[i];if(r.w<5||r.d<5)continue;const x=r.x+r.w/2-p.w/2,z=r.z+r.d/2-p.d/2;bx(g,foundation,x,h+.68,z,Math.min(1.7,r.w*.22),1.04,Math.min(1.3,r.d*.22));mesh(cylGeo,frameMat,g,x,h+1.23,z,.42,.06,.42);}
}
function exactGable(g,p,b,h,n){
 const W=b.w,D=b.d,ox=b.x+W/2-p.w/2,oz=b.z+D/2-p.d/2,grp=new T.Group();grp.position.set(ox,0,oz);g.add(grp);
 const x=W/2,z=D/2,hi=Math.min(3.0,Math.min(W,D)*.26),m=roofm(n),wall=wallMats[n%6];
 // A roof of precisely the same projected perimeter as the painted rectangle.
 const longZ=D>=W,ex=longZ?x:z,ez=longZ?z:x;
 if(!longZ)grp.rotation.y=Math.PI/2;
 polygon(grp,[[-ex,h,-ez],[-ex,h,ez],[0,h+hi,ez],[0,h+hi,-ez]],[[0,0],[0,ez*2],[ex,ez*2],[ex,0]],m);
 polygon(grp,[[ex,h,ez],[ex,h,-ez],[0,h+hi,-ez],[0,h+hi,ez]],[[0,0],[0,ez*2],[ex,ez*2],[ex,0]],m);
 const endWall=wall.clone();endWall.side=T.DoubleSide;
 for(const s of [-1,1])polygon(grp,[[-ex,h,s*ez],[ex,h,s*ez],[0,h+hi,s*ez]],[[0,0],[1,0],[.5,1]],endWall);
 beam(grp,m,[0,h+hi+.015,-ez+.06],[0,h+hi+.015,ez-.06],.12);
}

// Model detail only: no new stalls, road links, entries, or collision boundaries.
const parkFrame=mat(0x52626a,.57,.24),parkEdge=mat(0xa9afb0,.85),
  parkConcrete=mat(0x929797,.92),parkYellow=mat(0xd0a04f,.72),
  parkRubber=mat(0x292d30,.87),parkLamp=mat(0xe4edf1,.44),parkSeam=mat(0x575c5d,.91);
warmWindow(parkLamp,0xe4f3ff,.88);
const parkSignFace=makeLabel('P','#254c66','#ffffff',128);
const parkDeckFaces=Array.from({length:12},(_,i)=>makeLabel(i===0?'1F  P':(i+1)+'F','#3c5862','#f6f4e8',160));
const parkWear=new T.MeshBasicMaterial({map:softDecal(),color:0x685f52,transparent:true,opacity:.11,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-.25});
const parkWearGeom=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2);
function parkPlate(g,x,y,z,w,h,rot,face){
 const o=new T.Mesh(new T.PlaneGeometry(w,h),face);o.position.set(x,y,z);o.rotation.y=rot;g.add(o);
}
function parkingPaintDetail(g,spot,W,D,alt){
 const x=spot.x-W/2,z=spot.z-D/2,L=spot.angle?spot.w:spot.d;
 const toward=spot.angle?[1,0]:[0,1];
 // Inset painted stops and worn tire patches have no geometry crossing stall edges.
 for(const lane of [-1,1]){
  const ax=x+toward[0]*(L*.29)+toward[1]*lane*.41;
  const az=z+toward[1]*(L*.29)+toward[0]*lane*.41;
  const paint=alt?parkEdge:parkYellow;
  bx(g,paint,ax,.161,az,spot.angle?.075:.48,.006,spot.angle?.48:.075,false);
 }
 if(alt)return;
 const wear=new T.Mesh(parkWearGeom,parkWear);
 wear.position.set(x+toward[0]*.27,.155,z+toward[1]*.27);
 wear.scale.set(spot.angle?1.66:1.03,1,spot.angle?1.03:1.66);
 g.add(wear);
}
function surfaceParkingDetail(g,o,p){
 const stalls=parkingSpots(p);
 for(let i=0;i<Math.min(68,stalls.length);i++)parkingPaintDetail(g,stalls[i],p.w,p.d,i%2!==0||i>=24);
 const angle=streetFacing(o),sx=Math.round(Math.sin(angle)),sz=Math.round(Math.cos(angle));
 // The sign and bollards sit in an existing edge green square, never a stall or drive aisle.
 const r=rectangles(p,'G').filter(r=>r.w>=1&&r.d>=1).sort((a,b)=>{
  const score=q=>(q.x+q.w/2-p.w/2)*sx+(q.z+q.d/2-p.d/2)*sz;
  return score(b)-score(a);
 })[0];
 if(r){
  const x=r.x+r.w/2-p.w/2,z=r.z+r.d/2-p.d/2;
  const xx=x+sx*(r.w/2-.51),zz=z+sz*(r.d/2-.51);
  bx(g,parkFrame,xx,1.115,zz,.086,2.08,.086,false);
  bx(g,parkEdge,xx,2.128,zz,sz?.58:.13,.51,sz?.13:.58,false);
  parkPlate(g,xx+sx*.074,2.13,zz+sz*.074,.49,.42,angle,parkSignFace);
  bx(g,parkConcrete,xx,.184,zz,.32,.145,.32,false);
 }else if(stalls.length){
  const q=stalls[0],o=new T.Mesh(new T.PlaneGeometry(.72,.72),parkSignFace);
  const x=q.x-p.w/2,z=q.z-p.d/2;
  o.position.set(x,.164,z);o.rotation.x=-Math.PI/2;
  g.add(o);
 }
}
function garageVisual(o,g){
 const p=o.layout,turn=p.garageTurn||0,sideways=turn%2===1,w=sideways?p.d:p.w,d=sideways?p.w:p.d;
 const deckW=w-GARAGE_RAMP_W,deckX=-GARAGE_RAMP_W/2,rampX=w/2-GARAGE_RAMP_W/2,h=GARAGE_FLOOR_H,floors=garageFloors(o.floors);
 const shell=new T.Group();shell.rotation.y=-turn*Math.PI/2;g.add(shell);
 const marking=parkingSpots(garageLayout(w,d));
 for(let level=0;level<floors;level++){
  const y=level*h+.155;
  if(level){
   bx(shell,foundation,deckX,y-.19,0,deckW,.33,d);
   bx(shell,asphalt,deckX,y-.023,0,deckW,.046,d,false);
   for(const side of [-1,1]){
    const z=side*(d/2-.101),rot=side>0?0:Math.PI;
    bx(shell,parkEdge,deckX,y-.172,z,deckW,.29,.152,true);
    bx(shell,parkFrame,deckX,y-.296,z,deckW,.061,.194,false);
    if(level<12)parkPlate(shell,-w/2+.66,y-.17,z+side*.087,.86,.224,rot,parkDeckFaces[level]);
    // Open rails and vertical grilles sit on the existing segment.
    bx(shell,parkFrame,deckX,y+.86,z,deckW,.093,.112,false);
    bx(shell,parkEdge,deckX,y+.13,z,deckW,.24,.123,false);
    for(let x=-w/2+.27;x< w/2-GARAGE_RAMP_W-.19;x+=.91)bx(shell,parkFrame,x,y+.479,z,.058,.70,.076,false);
   }
   const x=-w/2+.092;
   bx(shell,parkEdge,x,y-.17,0,.158,.287,d,true);
   bx(shell,parkFrame,x,y+.86,0,.11,.093,d,false);
   for(let z=-d/2+.28;z<d/2-.20;z+=1.11)bx(shell,parkFrame,x,y+.479,z,.077,.70,.058,false);
  }
  for(const z of [-d/2+.2,d/2-.2])bx(shell,frameMat,deckX,y+.64,z,deckW,.13,.17,false);
  bx(shell,frameMat,-w/2+.19,y+.64,0,.16,.13,d,false);
  for(const z of [-d/2+1,0,d/2-1])for(const x of [-w/2+.24,w/2-GARAGE_RAMP_W-.24]){
   if(level<floors-1)bx(shell,foundation,x,y+h/2,z,.42,h,.42);
   bx(shell,silver,x,y+.46,z,.12,.92,.12,false);
   bx(shell,parkYellow,x,y+.58,z,.455,.24,.455,false);
   bx(shell,parkRubber,x,y+.26,z,.463,.35,.463,false);
  }
  if(level)for(const spot of marking){
   const x=spot.x-w/2,z=spot.z-d/2;
   if(spot.x<7||spot.z<6)bx(shell,parkSeam,x,y+.007,z,spot.angle?1.12:.56,.008,spot.angle?.56:1.12,false);
   if(!spot.angle)for(const s of [-1,1])bx(shell,white,x+s*(spot.w/2-.045),y+.009,z,.09,.014,spot.d-.15,false);
   else for(const s of [-1,1])bx(shell,white,x,y+.009,z+s*(spot.d/2-.045),spot.w-.15,.014,.09,false);
  }
  if(level<floors-1){
   const run=d-4,dir=level%2===0?1:-1;
   const ramp=bx(shell,foundation,rampX,y+h/2-.16,0,GARAGE_RAMP_W-.35,.30,Math.hypot(run,h));ramp.rotation.x=dir*Math.atan2(h,run);
   const surface=bx(shell,parkConcrete,rampX,y+h/2+.001,0,GARAGE_RAMP_W-.39,.020,Math.hypot(run,h)-.032,false);
   surface.rotation.x=ramp.rotation.x;
   const theta=ramp.rotation.x;
   for(const side of [-1,1]){
    const seam=bx(shell,parkSeam,rampX+side*(GARAGE_RAMP_W/2-.34),y+h/2+.015,0,.064,.010,Math.hypot(run,h)-.080,false);
    seam.rotation.x=theta;
   }
   for(const z of [-d*.27,0,d*.27]){
    bx(shell,parkFrame,deckX,y+h-.402,z,Math.min(3.4,deckW*.28),.089,.154,false);
    bx(shell,parkLamp,deckX,y+h-.454,z,Math.min(3.05,deckW*.25),.025,.10,false);
   }
   for(const s of [-1,1]){
    const rail=bx(shell,frameMat,rampX+s*(GARAGE_RAMP_W/2-.25),y+h/2+.4,0,.14,.14,Math.hypot(run,h),false);rail.rotation.x=ramp.rotation.x;
   }
   for(const sign of [-1,1]){
    const top=sign===-dir?h:0,z=sign*(d/2-1);
    bx(shell,foundation,rampX,y+top-.155,z,GARAGE_RAMP_W-.35,.30,2);
    for(const side of [-1,1])bx(shell,parkYellow,rampX+side*(GARAGE_RAMP_W/2-.35),y+top-.001,z,.082,.012,1.78,false);
   }
  }
 }
 batch(shell);
}

// Street-facing details use shared primitives and palettes rather than new downloads.
const marketBand={shop:mat(0x276a62,.53),petshop:mat(0x4e7778,.54),restaurant:mat(0x8a4437,.58)};
const awningWhite=mat(0xf0e5cb,.64),kioskCasing=mat(0xede5d6,.58),marketInside=mat(0xb2a695,.78),marketPanel=mat(0x2d3739,.69),entryMat=mat(0x626c6d,.71);
const shelfPaint=[0xab614a,0xe6ce78,0x5c8e82,0xbec4b8,0x735f87].map(c=>mat(c,.7));
const clearShopGlass=new T.MeshPhysicalMaterial({color:0x9cb9c3,roughness:.18,metalness:.09,clearcoat:.7,transparent:true,opacity:.29,depthWrite:false,envMapIntensity:1.07});
const localLamp=new T.MeshStandardMaterial({color:0xf1dfb4,emissiveIntensity:0,roughness:.62});
warmWindow(localLamp,0xffd490,.83);
const balconyMat=mat(0x778485,.69,.12),balconyGlass=new T.MeshPhysicalMaterial({color:0x89a7aa,roughness:.29,metalness:.16,transparent:true,opacity:.59,depthWrite:false});
const plantBed=mat(0x736859,.93),plantTrim=mat(0xac9c83,.79);
const cycleMarks=mat(0x83928d,.57,.29);
const slateSolar=mat(0x243756,.34,.35),solarGrid=mat(0x788996,.61,.35);
const noticeRed=mat(0xa54430,.69),noticeWhite=mat(0xddd5bf,.73),noticeBlue=mat(0x536b7f,.74);
const eaveCasing=mat(0x3f4548,.78),brickPaver=mat(0x9f987f,.87),stoneWet=mat(0x989991,.91);
surfaceDetail(brickPaver,'sidewalk');surfaceDetail(stoneWet,'sidewalk');
const entryPebble=customMat('garden-gravel',2,0xbab9a9,.96,.37);
function solarModule(g,x,y,z,width=1.05,deep=1.62,slope=-.22){
 const panel=new T.Group();panel.position.set(x,y,z);panel.rotation.x=slope;g.add(panel);
 bx(panel,solarGrid,0,0,0,width,.065,deep,false);bx(panel,slateSolar,0,.039,0,width-.059,.02,deep-.057,false);
 for(let i=-1;i<=1;i++)bx(panel,solarGrid,i*width*.245,.052,0,.009,.010,deep-.066,false);
 for(let i=-2;i<=2;i++)bx(panel,solarGrid,0,.053,i*deep*.17,width-.071,.008,.010,false);
 batch(panel);
}
function facadeProps(g,x,z,height,dir){
 const h=height??0,root=localBoxGroup(g,x,z,dir);
 bx(root,eaveCasing,0,h+.48,0,.055,.76,.07,false);
 bx(root,noticeBlue,0,h+.84,0,.25,.23,.104,false);
 bx(root,noticeWhite,0,h+.859,.058,.17,.017,.008,false);
 bx(root,noticeWhite,0,h+.815,.058,.1,.017,.008,false);
}
function residentialFrontage(g,o,w,d,W,D){
 const a=streetFacing(o),rot=Math.abs(Math.sin(a))>.5;
 const width=rot?d:w,depth=rot?w:d,wd=rot?D:W,dd=rot?W:D;
 const setback=(depth-dd)/2;
 if(setback<1.0||width<6)return;
 const root=localBoxGroup(g,0,0,a),front=dd/2;
 const pathX=wd*.21;
 bx(root,entryPebble,pathX,.141,front+setback*.50,1.59,.035,setback-.13,false);
 bx(root,brickPaver,pathX,.167,front+setback*.49,1.08,.036,setback-.18,false);
 for(const offset of [-.63,.63])bx(root,stoneWet,pathX+offset,.175,front+setback*.49,.075,.056,setback-.12,false);
 const xb=-width*.34,zb=front+setback*.73;
 facadeProps(root,xb,zb,.13,0);
 if(width>=10&&setback>=2.05){
  bx(root,stoneWet,xb+.8,.18,zb-.47,1.62,.19,.79,false);
  bx(root,plantBed,xb+.8,.289,zb-.47,1.48,.044,.68,false);
  for(const k of [-1,0,1])hedge(root,xb+.8+k*.44,zb-.47,.38,.56,.28).position.y=.44;
  const fenceX=width*.39, fenceZ=front+setback-.24,span=Math.min(width*.18,2.6);
  bx(root,stoneWet,fenceX,.245,fenceZ,span,.25,.18,false);
  bx(root,eaveCasing,fenceX,.735,fenceZ,span,.052,.069,false);
  for(let k=-2;k<=2;k++)bx(root,eaveCasing,fenceX+k*span*.192,.51,fenceZ,.044,.45,.061,false);
  bx(root,localLamp,pathX-.59,.35,front+Math.min(.68,setback*.43),.101,.26,.08,false);
 }
 batch(root);
}
function facilityWalls(g,o,w,d,h,z){
 const type=o.type,side=type==='factory'||type==='contractor'||type==='power';
 const trim=side?facadeMetal:facilityTrim;
 for(const sign of [-1,1]){
  bx(g,trim,sign*(w/2-.265),h*.48,z+d/2+.040,.225,h*.94,.09,false);
  bx(g,trim,sign*(w/2-.047),h*.48,z-d/2+.23,.089,h*.94,.22,false);
  bx(g,trim,sign*(w/2+.023),h*.83,z,.07,.16,d-.10,false);
 }
 if(type==='contractor'||type==='factory'){
  const count=clamp(Math.round(w/7),2,5);
  for(let i=0;i<count;i++){
   const x=(i+.5-count/2)*w/count;
   bx(g,shadeCanopy,x,Math.min(3.99,h*.82),z+d/2+.20,w/count*.41,.084,.42,false);
  }
 }
}
const facilityTrim=mat(0xb7b9ba,.84),shadeCanopy=mat(0x3b4a50,.82);
const salesNames={
 shop:[makeLabel('SAKURA MART','#276a62','#fff3db',512),makeLabel('さくらマート　｜　食品・日用品','#276a62','#fff3db',512)],
 restaurant:[makeLabel('食堂　さくら','#863b2d','#fff0cd',512),makeLabel('お食事処　桜川','#684035','#fff0cd',512)],
 petshop:[makeLabel('ペットハウス　こもれび','#4e7778','#fff3de',512),makeLabel('こもれび　PET & CARE','#4e7778','#fff3de',512)]
};
const retailType=t=>Object.hasOwn(salesNames,t);
function localBoxGroup(g,x,z,angle){
 const block=new T.Group();block.position.set(x,0,z);block.rotation.y=angle;g.add(block);return block;
}
const shelfAtlas=(()=>{
 const c=document.createElement('canvas');c.width=512;c.height=192;const ctx=c.getContext('2d');
 const rng=artRandom(29817),tints=['#957760','#e6dfc4','#ba624b','#adc0a0','#7c94a5','#c8a35e','#e0d0a9','#b3a8ac','#745649'];
 ctx.fillStyle='#282d2c';ctx.fillRect(0,0,512,192);
 for(let row=0;row<4;row++){
  const top=48*row;let x=6;
  while(x<506){
   const w=12+Math.floor(rng()*17),h=17+Math.floor(rng()*22),y=top+42-h;
   const tint=tints[Math.floor(rng()*tints.length)];
   ctx.fillStyle=tint;ctx.fillRect(x,y,w,h);
   ctx.fillStyle='rgba(255,255,240,.39)';ctx.fillRect(x+2,y+3,w-4,h*.29);
   ctx.fillStyle='rgba(28,37,32,.38)';ctx.fillRect(x+2,y+h*.55,w-5,2);
   ctx.fillStyle='rgba(255,255,233,.25)';ctx.fillRect(x+2,y+h*.66,w-6,2);
   ctx.fillStyle='rgba(26,22,20,.39)';ctx.fillRect(x+w-3,y,3,h);
   x+=w+3+Math.floor(rng()*4);
  }
  ctx.fillStyle='#bdb8a8';ctx.fillRect(0,top+42,512,6);
  for(let a=1;a<512;a+=26){ctx.fillStyle='#e5dbb9';ctx.fillRect(a,top+43,11,3);}
 }
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;return tex;
})();
const shopShelves=new T.MeshStandardMaterial({map:shelfAtlas,color:0xd2cec0,roughness:.84,emissiveMap:shelfAtlas});
const shopFloor=mat(0xbfbab0,.75),freezerTrim=mat(0x537278,.43,.22),deskTop=mat(0x8d7260,.78);
surfaceDetail(shopFloor,'sidewalk');warmWindow(shopShelves,0xffe6cb,.24);warmWindow(shopFloor,0xf5dab6,.11);
const shopServiceDoor=mat(0x4f565a,.81),shopBaseCourse=mat(0x77746a,.88),shopSeam=mat(0xa7aa9e,.87);
const shopLitCeiling=mat(0xd6dad1,.85),shopLitInterior=mat(0x9a8d79,.85);
warmWindow(shopLitCeiling,0xffeac8,.15);warmWindow(shopLitInterior,0xffdaa7,.075);
// Use different silhouettes, colour bands and rooms rather than relabelling one storefront.
const stageDiningPendant=mat(0x303333,.83), displayAquarium=mat(0x378494,.26,.16), displayCoral=mat(0x679282,.83), shopFabric=mat(0x472e29,.94), shopWarmShade=mat(0xe1b17b,.67);
warmWindow(displayAquarium,0x56c3e1,.48);warmWindow(shopWarmShade,0xffc983,.72);
function shopBuilding(g,o,w,d,h,cx,cz,angle){
 const s=localBoxGroup(g,cx,cz,angle), type=o.type, accent=marketBand[type], restaurant=type==='restaurant', pet=type==='petshop', base=wallMats[o.id%6],front=d/2;
 const ground=Math.min(3.37,h-.24), depth=Math.min(4.35,d*.55), glassZ=front-Math.min(.71,depth*.39);
 const bodyD=Math.max(1.6,d-depth),backZ=-depth*.5;
 bx(s,base,0,ground/2,backZ,w,ground,bodyD);
 bx(s,shopFloor,0,.19,0,w,.11,d,false);
 bx(s,shopLitCeiling,0,ground-.08,(front+backZ+bodyD/2)*.5,w-.21,.095,Math.max(.20,front-(backZ+bodyD/2)),false);
 const rear=backZ+bodyD/2+.043;
 bx(s,shopLitInterior,0,ground*.5,rear,w-.48,ground-.19,.039,false);
 if(d>=7&&w>=7){
  if(restaurant){
   // A counter and tables can be seen through the front glazing.
   bx(s,marketPanel,-w*.14,1.0,rear+.32,w*.58,1.54,.55,false);
   bx(s,deskTop,-w*.14,1.77,rear+.32,w*.61,.105,.66,false);
   for(const off of [-1,1]){
    const tx=off*w*.27,tz=front-depth*.45;
    bx(s,deskTop,tx,.94,tz,1.21,.087,.80,false);
    bx(s,frameMat,tx,.57,tz,.11,.70,.11,false);
    for(const k of [-1,1]){
     bx(s,timber,tx+k*.76,.58,tz,.44,.083,.48,false);
     bx(s,shopFabric,tx+k*.93,.79,tz,.07,.49,.47,false);
    }
    bx(s,stageDiningPendant,tx,ground-0.28,tz,.032,.57,.032,false);
    mesh(cylGeo,shopWarmShade,s,tx,ground-.59,tz,.29,.17,.29,false);
    bx(s,kioskCasing,tx+.23,1.02,tz,.24,.039,.18,false);
   }
  }else if(pet){
   const rows=clamp(Math.round(w/3.2),2,5),span=w*.89/rows;
   for(let i=0;i<rows;i++){
    const x=(i+.5-rows/2)*span, tankZ=rear+.72, width=span*.81;
    bx(s,marketPanel,x,.68,tankZ,width,.92,.76,false);
    bx(s,kioskCasing,x,1.158,tankZ,width+.048,.052,.79,false);
    bx(s,displayAquarium,x,1.63,tankZ,width,.88,.74,false);
    bx(s,clearShopGlass,x,1.64,tankZ+.376,width-.062,.82,.034,false);
    bx(s,marketPanel,x,2.09,tankZ,width+.06,.083,.79,false);
    for(let j=0;j<4;j++){
     const dx=x+(j-1.5)*width*.19;
     bx(s,displayCoral,dx,1.31+(j%2)*.09,tankZ+.366,width*.09,.22+(j%2)*.14,.022,false);
    }
   }
  }else{
   const rows=Math.max(2,Math.min(8,Math.floor(w/2.1))),span=w*.86/rows;
   for(let i=0;i<rows;i++){
    const x=(i+.5-rows/2)*span;
    bx(s,marketPanel,x,1.22,rear+.20,span-.15,2.02,.35,false);
    bx(s,shopShelves,x,1.28,rear+.39,span-.23,1.82,.036,false);
    bx(s,i%3===0?freezerTrim:awningWhite,x,2.25,rear+.39,span-.17,.112,.107,false);
    if(i%3===0)bx(s,clearShopGlass,x,1.28,rear+.435,span-.19,1.82,.039,false);
   }
  }
  for(let j=0;j<Math.min(7,Math.ceil(w/2.7));j++){
   const count=Math.min(7,Math.ceil(w/2.7)),x=(j+.5-count/2)*w*.93/count;
   bx(s,localLamp,x,ground-.18,rear+(front-rear)*.48,.20,.073,Math.min(1.88,depth*.52),false);
  }
 }
 // Door and window bays are set behind the front edge: the canopy sits inside the painted footprint.
 const end=.31, sideLen=depth-.08, deck=w-2*end;
 for(const sign of [-1,1])bx(s,base,sign*(w/2-end/2),ground/2,front-depth/2,end,ground,sideLen);
 const start=-deck/2,bays=clamp(Math.round(deck/2.35),2,10),dw=deck/bays;
 const doorIndex=restaurant?Math.max(0,bays-2):Math.floor(bays/2);
 for(let i=0;i<bays;i++){
  const x=start+(i+.5)*dw,isDoor=i===doorIndex,z=glassZ;
  const wh=isDoor?2.33:1.93,wy=isDoor?1.37:1.50;
  bx(s,clearShopGlass,x,wy,z,dw-.10,wh,.030,false);
  bx(s,marketPanel,x,isDoor?.235:.424,z,dw-.03,isDoor?.11:.39,.09,false);
  bx(s,frameMat,x,wy+wh/2+.02,z,dw,.061,.077,false);
  bx(s,frameMat,x,wy-wh/2+.02,z,dw,.058,.081,false);
  bx(s,frameMat,x-dw/2,1.46,z,.057,2.48,.09,false);
  if(isDoor){
   bx(s,frameMat,x,1.42,z+.025,.052,2.38,.058,false);
   for(const sg of [-1,1])bx(s,silver,x+sg*.18,1.13,z+.06,.055,.25,.048,false);
   bx(s,entryMat,x,.23,(front+z)/2,dw-.14,.026,front-z-.05,false);
  }else if(!restaurant&&!pet&&(i%2===0||i===bays-1)){
   const shelfZ=z-1.02, shelfWidth=dw*.78;
   bx(s,shopLitCeiling,x,ground-.124,z-.09,shelfWidth*.82,.021,.19,false);
   bx(s,marketPanel,x,.765,shelfZ,shelfWidth,1.05,.41,false);
   for(let level=0;level<2;level++){
    const y=.69+level*.41;bx(s,kioskCasing,x,y,shelfZ,shelfWidth,.041,.49,false);
    for(let j=0;j<3;j++)bx(s,shelfPaint[(j+level+i+o.id)%5],x+(j-1)*shelfWidth*.28,y+.14,shelfZ+.12,shelfWidth*.18,.23,.20,false);
   }
  }
 }
 bx(s,frameMat,deck/2,1.46,glassZ,.061,2.49,.09,false);
 bx(s,localLamp,0,ground-.12,glassZ-.54,w*.86,.047,.11,false);
 const bandY=ground-.33;
 bx(s,accent,0,bandY,front-.086,w,.68,.17);
 bx(s,awningWhite,0,bandY-.26,front-.01,w,.06,.070,false);
 const panel=new T.Mesh(new T.PlaneGeometry(Math.min(deck*.77,11.5),.56),salesNames[type][o.id%2]);
 panel.position.set(0,bandY+.015,front+.008);s.add(panel);
 bx(s,restaurant?accent:pet?freezerTrim:offWhite,0,ground-.66,front-.39,w,.12,.76);
 if(pet){for(let k=-1;k<=1;k+=2){
  bx(s,freezerTrim,k*w*.355,1.58,front-.029,Math.min(.24,w*.038),2.61,.075,false);
  bx(s,displayAquarium,k*w*.355,2.70,front-.025,Math.min(1.12,w*.15),.155,.062,false);
 }}
 if(restaurant){
  const norenW=Math.min(w*.48,3.6), nx=start+(doorIndex+.5)*dw;
  for(let k=-2;k<=2;k++)bx(s,shopFabric,clamp(nx+k*norenW*.171,-w/2+.25,w/2-.25),ground-.89,front-.15,norenW*.163,.51,.056,false);
  bx(s,stageDiningPendant,clamp(nx,-w/2+.8,w/2-.8),ground-.41,front-.21,Math.min(norenW,w*.77),.045,.074,false);
 }
 for(let x of [-w*.46,w*.46])bx(s,frameMat,x,1.40,front-.17,.104,2.30,.11,false);
 if(restaurant)for(let j=0;j<Math.min(10,Math.floor(w));j++){
  const x=-w/2+(j+.5)*w/Math.min(10,Math.floor(w));
  bx(s,j%2?awningWhite:accent,x,ground-.74,front-.06,w/Math.min(10,Math.floor(w))-.02,.16,.08,false);
 }
 if(h>ground+.60){const hi=h-ground;
  bx(s,base,0,ground+hi/2,0,w,hi,d);
  for(let y=ground+1.45;y<h-.38;y+=3.8)for(let x=-w/2+1.5;x<w/2-.8;x+=2.8)win(s,x,y,front+.005,1.35,1.24,0,o.id%5);
 }
 bx(s,roofMembrane,0,h+.075,0,w,.15,d,false);
 for(const k of [-1,1]){
  bx(s,foundation,k*(w/2-.10),h+.22,0,.19,.42,d);bx(s,foundation,0,h+.22,k*(d/2-.09),w,.42,.18);
  if(d>=6){
   bx(s,shopBaseCourse,k*(w/2+.008),.38,-.15,.057,.63,d-.22,false);
   const side=localBoxGroup(s,k*(w/2+.013),0,k*Math.PI/2);
   for(let j=-d/2+.68;j<d/2-.84;j+=2.68){
    bx(side,shopSeam,j,ground*.51,.018,.057,Math.max(.3,ground-.56),.037,false);
   }
   for(let i=0;i<3;i++)bx(side,shopSeam,0,ground*.23+i*.23,.020,d-.28,.033,.037,false);
   const doorX=k*(-d*.34);
   bx(side,frameMat,doorX,1.32,.049,1.14,2.25,.091,false);
   bx(side,shopServiceDoor,doorX,1.32,.102,1.01,2.14,.05,false);
   bx(side,silver,doorX+.34,1.09,.140,.114,.042,.048,false);
   bx(side,localLamp,doorX,2.57,.086,.29,.10,.15,false);
   bx(side,shadeCanopy,doorX,2.69,.056,1.34,.08,.179,false);
   for(let j=0;j<4;j++)bx(side,frameMat,doorX-k*1.35,2.72+j*.072,.052,.48,.029,.045,false);
   batch(side);
   bx(s,accent,k*(w/2+.015),bandY,front-1.27,.065,.43,2.54,false);
   bx(s,frameMat,k*(w/2+.026),1.91,-d*.27,.075,.94,1.13,false);
   bx(s,windowVariants[(o.id+1)%5],k*(w/2+.066),1.91,-d*.27,.028,.82,1.01,false);
  }
 }
 if(w>6&&d>5){bx(s,frameMat,w*.31,h+.31,-d*.28,1.32,.24,1.5,false);bx(s,kioskCasing,w*.31,h+.63,-d*.28,1.25,.46,1.40);bx(s,frameMat,w*.31,h+.875,-d*.28,.82,.04,.80,false);
  bx(s,kioskCasing,-w*.20,h+.37,-d*.26,w*.22,.42,.66,false);bx(s,frameMat,-w*.20,h+.59,-d*.26,w*.235,.06,.72,false);
  for(const x of [-1,1]){bx(s,kioskCasing,x*w*.18,h+.26,d*.15,.43,.28,.44,false);bx(s,frameMat,x*w*.18,h+.415,d*.15,.49,.05,.48,false);}
 }
 batch(s);return s;
}
function facadeAxis(g,p,e){
 const along=e.axis==='z',x=along?e.start+e.length/2-p.w/2:e.line-p.w/2,z=along?e.line-p.d/2:e.start+e.length/2-p.d/2;
 return localBoxGroup(g,x,z,along?(e.side===1?0:Math.PI):e.side*Math.PI/2);
}
function frontWall(edges,o,min=2.4){
 const angle=streetFacing(o),x=Math.round(Math.sin(angle)),z=Math.round(Math.cos(angle));
 const axis=x?'x':'z',side=x||z;
 const aligned=edges.filter(e=>e.length>=min&&e.axis===axis&&e.side===side).sort((a,b)=>b.length-a.length);
 return aligned[0]||edges.filter(e=>e.length>=min).sort((a,b)=>b.length-a.length)[0]||null;
}
function homeFacade(g,o,p,e,floors,entrance){
 if(e.length<1.4)return;
 const f=facadeAxis(g,p,e), length=e.length, n=o.id%6;
 const columns=clamp(Math.round(length/3.45),1,9),bay=length/columns, main=Math.floor(columns/2);
 for(let j=0;j<columns;j++){
  const x=(j+.5)*bay-length/2;
  for(let floor=0;floor<floors;floor++){
   if(!floor&&entrance&&j===main){
    const w=Math.min(1.03,bay*.78);
    bx(f,frameMat,x,1.38,.017,w+.14,2.34,.081,false);
    bx(f,timber,x,1.39,.066,w,2.21,.052,false);
    bx(f,silver,x+w*.33,1.24,.104,.048,.24,.035,false);
    bx(f,foundation,x,.25,.069,w+.33,.095,.13,false);
    bx(f,awningWhite,x,2.70,.02,w+.36,.11,.28,false);
    bx(f,localLamp,x+w*.66,2.21,.065,.13,.32,.13,false);
    bx(f,noticeBlue,x-w*.64,1.44,.10,.192,.24,.108,false);
    bx(f,noticeWhite,x-w*.64,1.49,.158,.124,.017,.009,false);
    bx(f,entryMat,x,.291,.223,w*.82,.022,.31,false);
   }else{
    const wh= j%2?.98:1.27, w=clamp(bay*(j%2?.50:.62),.62,2.24);
    bx(f,frameMat,x,1.72+floor*2.9,.017,w+.10,wh+.09,.063,false);
    bx(f,windowVariants[(n+j+floor)%5],x,1.72+floor*2.9,.057,w,wh,.030,false);
    bx(f,silver,x,1.72+floor*2.9,.076,.033,wh,.034,false);
    bx(f,foundation,x,1.70+floor*2.9-wh/2,.040,w+.13,.088,.17,false);
    if(j%2===0&&floor===0&&entrance){
     for(let k=-2;k<=2;k++)bx(f,frameMat,x,1.71+k*wh*.16,.100,w*.88,.026,.04,false);
    }
   }
  }
 }
 bx(f,foundation,0,.37,.016,length,.31,.08,false);
 const corner=wallMats[(o.id+1)%6];for(const side of [-1,1])bx(f,corner,side*(length/2-.09),(floors*2.9+.30)*.5,.02,.16,floors*2.9,.10,false);
 if(floors>1)bx(f,corner,0,3.16,.016,length,.17,.092,false);
 batch(f);
}
const corridorBrick=mat(0x6d7279,.92), corridorFloor=mat(0xa5a39a,.89),corridorSoffit=mat(0xd6d5ce,.95),
      corridorTile=mat(0xaeb2ac,.87),corridorStone=mat(0x777a80,.91),corridorPier=mat(0x5d626a,.88),
      corridorReturn=mat(0xb8b9b4,.91),corridorFixture=mat(0xc4cdd2,.54),
      corridorFrame=mat(0x333a40,.62),corridorDoors=[mat(0x493c38,.79),mat(0x4d5157,.76),mat(0x595351,.80)],
      corridorMat=mat(0x383a3a,.99),corridorWindow=[mat(0x3c464b,.45),mat(0x595c57,.42),mat(0x78838a,.42),mat(0x5e5050,.47)];
warmWindow(corridorFixture,0xf1f5ff,1.7);
corridorWindow.forEach((m,i)=>warmWindow(m,[0xfce7bc,0xfbcf9b,0xdbe8fa,0xe5ac85][i],[.024,.27,.089,.13][i]));
// Surface light is baked into the repeating architectural modules, not point lights on every building.
function corridorSurface(material,id,tiled,glow){
 material.customProgramCacheKey=()=> 'machi513-apartment-'+id;
 material.onBeforeCompile=shader=>{
  shader.uniforms.apartmentNight=weatherUniforms.dark;
  shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vAptUV; varying vec3 vAptW;')
   .replace('#include <project_vertex>',`#include <project_vertex>
    vec4 aptP=vec4(transformed,1.);
    #ifdef USE_INSTANCING
      aptP=instanceMatrix*aptP;
    #endif
    vAptW=(modelMatrix*aptP).xyz;
    vAptUV=uv;`);
  shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>
    uniform float apartmentNight; varying vec2 vAptUV; varying vec3 vAptW;
    float brickSeed(vec2 aptCell){return fract(sin(dot(aptCell,vec2(133.71,297.13)))*29421.234);}
  `).replace('#include <color_fragment>',`#include <color_fragment>
    float aptTone=1.;
    ${tiled?`vec3 aptNormal=abs(cross(dFdx(vAptW),dFdy(vAptW)));
    vec2 aptPlane=aptNormal.y>max(aptNormal.x,aptNormal.z)?vAptW.xz:vec2(aptNormal.x>aptNormal.z?vAptW.z:vAptW.x,vAptW.y);
    vec2 aptGrid=aptPlane*vec2(4.5,9.0);
    aptGrid.x+=mod(floor(aptGrid.y),2.)*.5;
    vec2 aptGap=abs(fract(aptGrid)-.5);
    float aptAA=1.-smoothstep(.22,.63,max(fwidth(aptGrid.x),fwidth(aptGrid.y)));
    float aptJoint=(smoothstep(.432,.489,max(aptGap.x,aptGap.y)))*aptAA;
    aptTone=(.85+brickSeed(floor(aptGrid))*.25)*(1.-aptJoint*.24);
    `:`aptTone=.94+.045*sin(vAptW.x*7.13+vAptW.z*3.97)*cos(vAptW.y*8.53+vAptW.z*2.5);`}
    diffuseColor.rgb*=aptTone;
  `).replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
    vec2 aptD=(vAptUV-vec2(.5,${id==='floor'?'.52':'.84'}))*vec2(${id==='floor'?'2.5,1.9':'2.55,1.6'});
    float aptPool=exp(-dot(aptD,aptD)*2.35);
    totalEmissiveRadiance+=apartmentNight*(.009+aptPool*${glow.toFixed(3)})*aptTone*vec3(.79,.84,1.);
  `);
 };
}
corridorSurface(corridorTile,'wall',true,.27);corridorSurface(corridorBrick,'brick',true,.035);
corridorSurface(corridorFloor,'floor',false,.19);corridorSurface(corridorSoffit,'soffit',false,.14);
corridorSurface(corridorReturn,'return',true,.15);corridorSurface(corridorPier,'pier',true,.047);
corridorSurface(corridorStone,'steps',false,.12);
function gardenApartment(g,o,w,d,h,cx,cz,angle,floors){
 const s=localBoxGroup(g,cx,cz,angle),front=d/2,depth=Math.min(2.72,d*.34),face=front-depth,unit=h/floors;
 const count=clamp(Math.round(w/3.55),2,13),bay=w/count;
 const hasStair=count>=3&&bay>=2.60&&depth>=2.02&&floors>=3&&floors<=12;
 const stairBay=o.id%2?0:count-1,stairSign=stairBay===0?1:-1;
 const rearSetback=Math.min(o.type==='mansion'?1.77:1.29,d*.245),rearWall=-front+rearSetback;
 const backDepth=d-depth-rearSetback, sideInset=.13, wallWidth=w-2*sideInset;
 bx(s,corridorTile,0,h/2,(face+rearWall)/2,wallWidth,h,backDepth);
 for(const side of [-1,1])bx(s,corridorPier,side*(w/2-.105),h/2,front-depth/2,.20,h,depth);
 const edge=front-.12,mid=face+depth*.5;
 // Side walls hold service windows, inspection panels, and a rainwater stack.
 function sideElevation(side){
  const sideLength=backDepth,service=localBoxGroup(s,side*(w/2-sideInset),(face+rearWall)/2,side*Math.PI/2);
  const slots=clamp(Math.floor(sideLength/3.25),1,6),bayWidth=sideLength/slots;
  for(let f=0;f<floors;f++){
   const y=f*unit;
   bx(service,corridorStone,0,y+.215,.027,sideLength-.07,.073,.054,false);
   for(let i=0;i<slots;i++){
    const x=(i+.5)*bayWidth-sideLength/2,k=(f+i+o.id+(side>0?0:1))%3;
    if(k===2&&slots>1){
     bx(service,corridorPier,x,y+1.60,.024,Math.min(.53,bayWidth*.34),.66,.045,false);
     for(let n=-2;n<=2;n++)bx(service,silver,x,y+1.60+n*.095,.059,Math.min(.40,bayWidth*.27),.016,.024,false);
    }else{
     const width=Math.min(k===0?.94:.53,bayWidth*.40),centre=y+(k===0?1.73:1.94),ht=k===0?.93:.58;
     bx(service,corridorFrame,x,centre,.052,width+.081,ht+.077,.077,false);
     bx(service,corridorWindow[(i+f+o.id)%4],x,centre,.100,width,ht,.024,false);
     bx(service,corridorStone,x,centre-ht/2-.038,.067,width+.13,.068,.107,false);
    }
   }
  }
  for(const k of [-1,1]){
   const x=k*(sideLength/2-.20);
   bx(service,corridorFrame,x,h*.5,.089,.056,h-.11,.057,false);
   for(let y=.33;y<h;y+=unit)bx(service,silver,x,y,.098,.109,.040,.059,false);
  }
  batch(service);
 }
 if(backDepth>1.0)for(const side of [-1,1])sideElevation(side);
 // Courtyard end: recessed sliding doors and a physically separated rear balcony for each unit.
 const back=localBoxGroup(s,0,rearWall,Math.PI),reach=rearSetback-.18;
 const balconyCount=clamp(Math.round(w/(o.type==='mansion'?3.8:3.17)),2,13),backBay=w/balconyCount;
 for(let f=0;f<floors;f++){
  const y=f*unit;
  bx(back,corridorStone,0,y+.076,reach*.50,w-.125,.147,reach,false);
  bx(back,corridorSoffit,0,y+unit-.046,reach*.50,w-.13,.083,reach-.06,false);
  bx(back,corridorStone,0,y+.115,reach-.048,w-.125,.133,.076,false);
  for(let j=0;j<balconyCount;j++){
   const u=(j+.5)*backBay-w/2,ww=backBay*.66,doorH=1.79;
   bx(back,corridorFrame,u,y+1.135,.054,ww+.096,doorH+.088,.083,false);
   bx(back,corridorWindow[(f*3+j+o.id+1)%4],u,y+1.131,.110,ww,doorH,.039,false);
   bx(back,silver,u,y+1.137,.140,.038,doorH,.027,false);
   bx(back,corridorStone,u,y+.256,.125,ww+.168,.057,.241,false);
   if(f>0){
    const z=reach-.06,parapet=o.type==='mansion'?freezerTrim:corridorBrick;
    bx(back,parapet,u,y+.605,z,backBay-.20,.628,.087,false);
    bx(back,corridorFrame,u,y+1.025,z,backBay-.20,.053,.064,false);
    for(const k of [-1,1])bx(back,corridorFrame,u+k*(backBay*.5-.105),y+.62,z,.051,.89,.067,false);
   }
   if(j+1<balconyCount){
    bx(back,corridorReturn,u+backBay/2,y+.982,reach*.51,.072,1.63,reach-.17,false);
    bx(back,corridorFrame,u+backBay/2,y+.982,reach-.087,.094,1.63,.096,false);
   }
   if((j+f)%2===0&&backBay>=2.2){
    const ac=u+backBay*.345;
    bx(back,kioskCasing,ac,y+.44,.31,.415,.503,.299,false);
    bx(back,shadeCanopy,ac,y+.447,.469,.306,.289,.028,false);
    for(let k=-1;k<=1;k++)bx(back,silver,ac,y+.447+k*.065,.491,.230,.022,.019,false);
   }
  }
  if(f===floors-1){
   bx(back,corridorFrame,0,y+unit-.085,reach*.35,w-.18,.075,.066,false);
  }
 }
 for(const k of [-1,1]){
  const x=k*(w/2-.135);
  bx(back,corridorFrame,x,h*.50,reach-.080,.062,h-.096,.059,false);
  for(let y=.41;y<h;y+=unit)bx(back,silver,x,y,reach-.085,.104,.038,.089,false);
  bx(back,corridorReturn,k*(w/2-.05),h*.5,reach*.49,.055,h,reach,false);
 }
 batch(back);
 function flight(x,y,z,sign,run,D){
  const N=8,step=run/N,rise=unit/(N*2);
  for(let i=0;i<N;i++){
   const px=x+sign*((i+.5)*step-run/2),top=y+(i+1)*rise;
   bx(s,corridorStone,px,top-.126,z,step+.006,.252,D);
   bx(s,corridorFrame,px+sign*(-step/2+.027),top+.009,z,.041,.021,D-.055,false);
  }
  for(const side of [-1,1]){
   const zz=z+side*(D/2-.047),x0=x-sign*run/2,x1=x+sign*run/2;
   const a=[x0,y+.055,zz],b=[x1,y+unit/2+.055,zz];
   beam(s,corridorBrick,a,b,.23);
   const topA=[a[0],a[1]+.91,zz],topB=[b[0],b[1]+.91,zz];
   beam(s,corridorFrame,topA,topB,.052);
   for(const t of [.04,.35,.67,.96])bx(s,corridorFrame,x0+(x1-x0)*t,y+unit*.5*t+.50,zz,.035,.91,.041,false);
  }
 }
 for(let f=0;f<floors;f++){
  const y=f*unit;
  for(let j=0;j<count;j++){
   const x=(j+.5)*bay-w/2;
   bx(s,corridorTile,x,y+unit/2,face+.014,bay-.017,unit-.1,.030,false);
   const stair=hasStair&&j===stairBay;
   if(stair){
    const run=bay*.54,D=depth*.325,turn=bay*.24;
    const inner=x+stairSign*bay*.327,outer=x-stairSign*(bay/2-turn/2-.07);
    bx(s,corridorPier,x-stairSign*(bay/2-.119),y+unit/2,mid,.22,unit,depth-.25);
    if(f<floors-1){
     const a=x-stairSign*bay*.045;
     flight(a,y+.14,mid+depth*.226,-stairSign,run,D);
     flight(a,y+.14+unit*.5,mid-depth*.226,stairSign,run,D);
     bx(s,corridorStone,outer,y+.015+unit*.50,mid,turn,.25,depth-.23);
     bx(s,corridorBrick,outer,y+.52+unit*.50,edge,turn,.79,.125);
     bx(s,corridorFrame,outer,y+.94+unit*.50,edge,turn,.05,.153,false);
    }
    bx(s,corridorStone,inner,y+.042,mid,bay*.345,.20,depth-.13);
    bx(s,corridorBrick,inner,y+.61,edge,bay*.345,.86,.124);
    bx(s,corridorFixture,x,y+unit-.25,face+.39,.48,.082,.18,false);
    bx(s,corridorSoffit,x,y+unit-.13,face+.46,bay-.18,.16,.94,false);
    continue;
   }
   bx(s,corridorFloor,x,y+.075,mid,bay-.007,.15,depth-.025);
   bx(s,corridorSoffit,x,y+unit-.039,mid,bay-.011,.102,depth-.046,false);
   bx(s,corridorStone,x,y+.084,edge,bay-.015,.23,.19);
   if(f){
    bx(s,corridorBrick,x,y+.56,edge,bay-.11,.80,.171);
    bx(s,corridorStone,x,y+.98,edge,bay-.10,.087,.21);
   }
   if(j<count-1)bx(s,corridorPier,x+bay/2,y+unit*.5,edge,.136,unit-.11,.30);
   const doorX=x-bay*.23,doorW=Math.min(.94,bay*.32),doorH=2.05;
   bx(s,corridorFrame,doorX,y+.16+doorH/2,face+.046,doorW+.095,doorH+.105,.100,false);
   bx(s,corridorDoors[(o.id+f+j)%3],doorX,y+.163+doorH/2,face+.102,doorW,doorH,.044,false);
   bx(s,silver,doorX+doorW*.34,y+1.11,face+.141,.075,.139,.042,false);
   bx(s,corridorStone,doorX,y+.155,face+.14,doorW+.14,.045,.24,false);
   bx(s,corridorMat,doorX,y+.156,face+.40,doorW*.86,.008,.324,false);
   bx(s,offWhite,doorX-doorW*.67,y+1.48,face+.066,.125,.198,.048,false);
   const wx=x+bay*.214,ww=bay*.318,wy=y+1.60;
   bx(s,corridorFrame,wx,wy,face+.042,ww+.12,.967,.097,false);
   bx(s,corridorWindow[(o.id+f*3+j)%4],wx,wy,face+.083,ww,.862,.046,false);
   bx(s,silver,wx,wy,face+.111,.036,.884,.027,false);
   bx(s,corridorStone,wx,wy-.47,face+.094,ww+.17,.046,.15,false);
   bx(s,corridorFixture,x,y+unit-.107,face+depth*.36,.55,.085,.182,false);
   if(o.type==='mansion'&&f>0){
    const q=x-bay*.27;
    bx(s,freezerTrim,q,y+.71,edge-.116,Math.min(1.07,bay*.34),.30,.065,false);
    bx(s,awningWhite,q,y+.889,edge-.124,Math.min(1.11,bay*.37),.051,.133,false);
   }else if(f>0&&(j+f)%3===0){
    bx(s,kioskCasing,x+bay*.36,y+.445,face+.33,.425,.49,.29,false);
    bx(s,shadeCanopy,x+bay*.36,y+.447,face+.481,.267,.291,.024,false);
    for(let k=-1;k<=1;k++)bx(s,silver,x+bay*.36,y+.447+k*.061,face+.496,.203,.020,.013,false);
   }
   if(o.type==='mansion'&&f===0&&j===Math.floor(count/2)&&bay>=2.5){
    bx(s,freezerTrim,x,y+unit-.254,mid,Math.min(bay*.91,3.3),.23,depth*.77,false);
    bx(s,displayAquarium,x,y+unit-.374,mid+.2,.70,.04,.22,false);
   }
   if(j%3===1)bx(s,silver,x+bay*.425,y+unit*.53,face+.091,.056,unit,.061,false);
  }
 }
 bx(s,roofMembrane,0,h+.09,0,w,.18,d,false);
 for(const side of [-1,1]){
  bx(s,corridorPier,side*(w/2-.10),h+.245,0,.198,.31,d);
  bx(s,corridorPier,0,h+.245,side*(d/2-.10),w,.31,.198);
 }
 if(w>9&&d>7){
  bx(s,corridorTile,w*.29,h+.68,-d*.27,w*.17,1.18,d*.17);
  bx(s,roofMembrane,w*.29,h+1.31,-d*.27,w*.18,.10,d*.18,false);
 }
 batch(s);
}
function littlePlanter(g,x,z,w=1.2){
 bx(g,plantTrim,x,.23,z,w,.21,.66,false);bx(g,plantBed,x,.355,z,w-.15,.052,.51,false);
 for(let i=0;i<3;i++)hedge(g,x+(i-1)*w*.26,z,w*.28,.48,.29);
}
function bench(g,x,z,w=1.66){
 bx(g,frameMat,x-w*.32,.35,z,.083,.39,.43,false);bx(g,frameMat,x+w*.32,.35,z,.083,.39,.43,false);
 bx(g,timber,x,.54,z,w,.075,.48,false);bx(g,timber,x,.80,z-.19,w,.33,.08,false);
}
function parcelProps(g,o,p){
 if(!['shop','petshop','restaurant','park','apartment','mansion'].includes(o.type))return;
 const park=o.type==='park', planted=rectangles(p,'G').filter(r=>r.w>=2&&r.d>=2).sort((a,b)=>b.w*b.d-a.w*a.d);
 for(const r of planted.slice(0,park?4:2)){
  const x=r.x-p.w/2+Math.min(2,r.w/2),z=r.z-p.d/2+r.d-.65;
  littlePlanter(g,x,z,Math.min(1.7,r.w-.18));if(park&&r.w>=4){littlePlanter(g,r.x-p.w/2+r.w-1.05,z,1.55);if(r.d>4)bench(g,x,z-1.42,1.52);}
 }
 const paved=rectangles(p,'S').filter(r=>r.w>=4&&r.d>=3).sort((a,b)=>b.w*b.d-a.w*a.d)[0];
 if(!paved)return;
 const x=paved.x-p.w/2+1.12,z=paved.z-p.d/2+.56;
 if(park||o.type==='restaurant')bench(g,x,z);
 else {
  for(let k=0;k<3;k++){let v=x-.72+k*.72;bx(g,cycleMarks,v,.48,z,.059,.63,.096,false);bx(g,cycleMarks,v,.76,z+.23,.094,.061,.48,false);bx(g,cycleMarks,v,.48,z+.46,.059,.63,.096,false);}
 }
}

const plantPanel=[scanned('box_profile_metal_sheet',4,0xc7cdcc,.83,.6),scanned('box_profile_metal_sheet',4,0xa6b5b7,.81,.60),scanned('box_profile_metal_sheet',4,0xbab4a4,.87,.54)];
const plantRoof=[customMat('japanese-metal-roof',3,0x939eab,.67,.57),customMat('japanese-metal-roof',3,0x697985,.67,.57)];
const plantSteel=mat(0x5d6d72,.62,.40),plantZinc=mat(0xc4c9c0,.60,.45),plantCap=mat(0xb6c1c3,.73,.32),plantDark=mat(0x354247,.82,.21),
      plantGuard=mat(0xcba83e,.66,.20),plantStripe=mat(0xa2433c,.77),loadingFloor=mat(0x9c9a90,.91),plantRubber=mat(0x21272a,.96),
      plantGlass=mat(0x729dab,.29,.28),plantSodium=mat(0xffe9c5,.59),plantWorkLight=mat(0xdee8ee,.57),plantConcrete=mat(0xa6aaab,.90);
warmWindow(plantGlass,0xbddcfa,.17);
warmWindow(plantSodium,0xffd399,1.21);
warmWindow(plantWorkLight,0xd5ecff,1.05);
surfaceDetail(loadingFloor,'sidewalk');
const plantSiteSigns={
 factory:[makeLabel('桜川　精機工場','#405865','#f7f2e6',512),makeLabel('桜川　製造・出荷センター','#435859','#faf0db',512)],
 contractor:[makeLabel('桜川建設　車両整備庫','#3e515c','#fff1ce',512),makeLabel('桜川建設　機材センター','#424a57','#f5eed8',512)],
 water:[makeLabel('桜川浄水場','#2f5c61','#f0fbf7',512)],
 sewage:[makeLabel('桜川水再生センター','#345a62','#e3f4f2',512)],
 power:[makeLabel('桜川変電所','#50576a','#f3e9cc',512)]
};
const plantDockNumbers=Array.from({length:6},(_,i)=>makeLabel(String(i+1).padStart(2,'0'),'#3d555b','#f8eacd',96));
function plantSign(g,type,x,y,z,w,id){
 const list=plantSiteSigns[type];if(!list||w<2.45)return;
 bx(g,plantZinc,x,y,z-.024,w+.10,.51,.076,false);
 const s=new T.Mesh(new T.PlaneGeometry(w,.435),list[id%list.length]);s.position.set(x,y,z+.019);g.add(s);
}
function plantPipe(g,a,b,r,m=plantZinc){
 const v=new T.Vector3(...a),e=new T.Vector3(...b),delta=e.clone().sub(v);
 const ob=mesh(cylGeo,m,g,...v.clone().lerp(e,.5).toArray(),r,delta.length(),r,false);
 ob.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize());return ob;
}
function plantFinials(g,x,y,z,width){
 for(let i=0;i<5;i++){
  const r=width*.44*(1-.06*i);
  mesh(cylGeo,plantZinc,g,x,y+i*.151,z,r,.076,r,false);
 }
}
function loadingBay(g,x,y,z,w,h,n){
 bx(g,plantDark,x,y+h*.5,z-.105,w+.23,h+.20,.18);
 bx(g,plantPanel[n%3],x,y+h*.49,z-.048,w-.10,h-.09,.072,false);
 for(let row=.18;row<h-.14;row+=.17)bx(g,plantSteel,x,y+row,z-.001,w-.134,.025,.065,false);
 for(const sg of [-1,1]){
  bx(g,plantDark,x+sg*(w*.5+.064),y+h*.47,z+.075,.16,h*.96,.19,false);
  bx(g,plantRubber,x+sg*(w*.31),y+.21,z+.113,.20,.28,.17,false);
  mesh(cylGeo,plantGuard,g,x+sg*(w*.53),y+.46,z+.37,.14,.89,.14,false);
 }
 bx(g,plantZinc,x,y+h+.18,z+.24,w+.34,.105,.62);
 bx(g,plantWorkLight,x,y+h+.09,z+.30,.49,.069,.109,false);
}
function roofAssembly(g,w,d,H,style){
 const r=plantRoof[style%2];r.side=T.DoubleSide;
 if(w>9&&d>9&&style!==1){
  // Repeated asymmetric monitor roofs. Closed gable faces, individual ridges, glazed vertical monitors.
  const count=Math.min(5,Math.max(2,Math.round(d/7.6))),pitch=d/count,rise=Math.min(2.35,pitch*.44);
  for(let i=0;i<count;i++){
   const z0=-d/2+i*pitch, z1=z0+pitch;
   polygon(g,[[-w/2,H,z0],[w/2,H,z0],[w/2,H+rise,z1],[-w/2,H+rise,z1]],[[0,0],[w/3,0],[w/3,pitch/3],[0,pitch/3]],r);
   for(const k of [-1,1]){
    const x=k*(w/2-.014),q=[[x,H,z0],[x,H,z1],[x,H+rise,z1]];if(k<0)q.reverse();
    polygon(g,q,[[0,0],[pitch/3,0],[pitch/3,1]],r);
    plantPipe(g,[x,H,z0],[x,H+rise,z1],.125,plantSteel);
   }
   bx(g,plantGlass,0,H+rise*.50,z1-.047,w-.204,rise,.14,false);
   bx(g,plantZinc,0,H+rise-.035,z1-.033,w,.107,.118,false);
   bx(g,plantSteel,0,H+.051,z1-.033,w,.106,.120,false);
   for(let x=-w*.46;x<w*.49;x+=1.74)bx(g,plantSteel,x,H+rise*.51,z1+.033,.089,rise,.084,false);
  }
 }else{
  bx(g,r,0,H+.072,0,w,.144,d);
  for(const k of [-1,1]){
   bx(g,plantSteel,k*(w/2-.080),H+.175,0,.14,.25,d);
   bx(g,plantSteel,0,H+.175,k*(d/2-.076),w,.25,.14);
  }
  for(let i=-1;i<=1;i++)bx(g,plantGlass,i*w*.23,H+.16,-d*.07,Math.min(1.22,w*.13),.10,d*.48,false);
 }
}
function exhaustPlant(g,w,d,H,style){
 if(w<9||d<8)return;
 const x=w*.33,z=-d*.30,e=style===1?1.7:2.7;
 bx(g,plantSteel,x,H+.29,z,Math.min(2.7,w*.37),.32,2.05);
 for(let i=0;i<2;i++){
  const px=x+(i-.5)*.92,pz=z+.28;
  mesh(cylGeo,plantCap,g,px,H+1.13+i*.19,pz,.62,1.38+i*.39,.62);
  mesh(cylGeo,plantDark,g,px,H+1.854+i*.38,pz,.70,.11,.70,false);
  plantPipe(g,[px,H+.56,pz+.10],[px,H+.56,pz+1.54],.28);
  plantPipe(g,[px,H+.56,pz+1.54],[px,H+e+.40,pz+1.54],.34);
  mesh(cylGeo,plantDark,g,px,H+e+.42,pz+1.54,.43,.09,.43,false);
 }
}
function industrialShell(g,o,w,d,h,cx,cz,angle){
 const s=localBoxGroup(g,cx,cz,angle),isFactory=o.type==='factory',style=isFactory?o.id%3:1,
       panel=plantPanel[o.id%plantPanel.length],fz=d/2,
       H=Math.max(3.74,isFactory?h:Math.max(4.2,h)),recess=Math.min(1.13,d*.167),
       doorH=Math.min(3.68,H*.67);
 bx(s,plantConcrete,0,.27,0,w,.43,d);
 bx(s,panel,0,H*.50,-recess*.5,w,H,d-recess);
 bx(s,panel,0,H-.52,fz-recess/2,w,1.05,recess);
 const bays=clamp(Math.floor(w/(isFactory?5.3:4.8)),1,6),pitch=w/bays;
 for(let i=0;i<bays;i++){
  const x=(i+.5)*pitch-w/2,isOffice=!isFactory&&i===0&&bays>=2,
       width=Math.min(3.8,pitch*.66), z=fz-recess*.73;
  bx(s,loadingFloor,x,.29,fz-recess*.55,pitch-.085,.096,recess*.87);
  bx(s,plantSteel,x-pitch/2+.096,H*.5,fz-recess*.12,.152,H,.166);
  if(isOffice){
   bx(s,plantConcrete,x,1.39,z,width,2.12,.083);
   for(let k=-1;k<=1;k++)win(s,x+k*width*.30,1.79,z+.06,width*.24,1.23,0,(o.id+i+k+4)%5);
   bx(s,plantWorkLight,x,2.92,fz-.27,.54,.09,.143,false);
  }else{
   loadingBay(s,x,.36,z+.008,width,doorH,o.id+i);
   const text=plantDockNumbers[i];
   const mark=new T.Mesh(new T.PlaneGeometry(.34,.20),text);mark.position.set(x+width*.39,doorH+.60,z+.029);s.add(mark);
  }
 }
 if(w>5.9)plantSign(s,o.type,-w*.09,H-.53,fz+.028,Math.min(8.1,w*.61),o.id);
 for(const k of [-1,1]){
  bx(s,plantSteel,k*(w/2-.047),H*.48,fz-.168,.091,H*.96,.172);
  bx(s,plantConcrete,k*(w/2+.012),.46,-.07,.09,.64,d-.31,false);
  for(let z=-d/2+.84;z<d/2-.72;z+=2.83){
   bx(s,plantSteel,k*(w/2+.024),H*.51,z,.057,H*.855,.064,false);
   if(Math.round((z+d/2)/2.8)%2===0)win(s,k*(w/2+.063),H*.68,z+.58,Math.min(1.22,d*.14),Math.min(.86,H*.17),k*Math.PI/2,(o.id+2)%5);
  }
  bx(s,plantSteel,k*(w/2+.042),H-.109,0,.103,.164,d,false);
 }
 for(let x=-w/2+1.20;x<w/2-.66;x+=3.08)win(s,x,H*.61,-d/2-.051,Math.min(1.45,w*.20),.85,Math.PI,o.id%5);
 roofAssembly(s,w,d,H,style);exhaustPlant(s,w,d,H+(style!==1?.35:0),style);
 batch(s);return s;
}
function pallet(g,x,z){
 for(let i=-1;i<=1;i++)bx(g,timber,x+i*.31,.28,z,.16,.16,.72,false);
 for(let i=-2;i<=2;i++)bx(g,timber,x,.389,z+i*.143,1.06,.072,.112,false);
 for(let i of [-1,1])bx(g,noticeWhite,x+i*.22,.59,z,.40,.337,.62,false);
 bx(g,plantGuard,x,.777,z,.079,.03,.62,false);
}
function container(g,x,z,style){
 const body=[plantStripe,plantSteel,plantPanel[2]][style%3];
 bx(g,body,x,1.56,z,2.44,2.56,5.78);bx(g,plantDark,x,.30,z,2.48,.25,5.84);
 for(const sg of [-1,1]){
  bx(g,plantDark,x+sg*1.19,2.82,z,.12,.14,5.82,false);
  for(let k=-4;k<=4;k++)bx(g,body,x+sg*1.235,1.56,z+k*.543,.095,2.35,.146,false);
  bx(g,plantZinc,x+sg*.49,1.56,z+2.917,.031,2.33,.034,false);
 }
}
function parkedDigger(g,x,z){
 const s=localBoxGroup(g,x,z,.14), yellowPaint=yellow;
 for(const sg of [-1,1]){
  const dx=sg*.85;
  bx(s,plantRubber,dx,.40,0,.46,.60,2.63);
  for(const dz of [-.89,-.43,.02,.47,.90]){const o=mesh(cylGeo,plantDark,s,dx+sg*.23,.39,dz,.40,.076,.40,false);o.rotation.z=Math.PI/2;}
  for(let j=-5;j<=5;j++)bx(s,plantSteel,dx,.708,j*.219,.463,.028,.084,false);
 }
 mesh(cylGeo,plantDark,s,0,.76,-.16,1.52,.24,1.52);
 bx(s,yellowPaint,0,1.06,-.22,2.08,.52,1.94);
 bx(s,yellowPaint,-.53,1.79,.17,.89,1.03,.98);
 bx(s,plantDark,-.53,1.94,.675,.74,.72,.045,false);
 bx(s,plantGlass,-.991,1.93,.18,.042,.71,.75,false);
 bx(s,plantDark,-.53,2.39,.16,.98,.11,1.045);
 for(let j=-2;j<=2;j++)bx(s,plantDark,.51+j*.10,1.23,-1.193,.048,.18,.027,false);
 const a=[.46,1.20,.64],b=[.47,2.86,1.48],c=[.47,1.77,2.03],d=[.47,.63,2.36];
 beam(s,yellowPaint,a,b,.206);beam(s,yellowPaint,b,c,.194);beam(s,yellowPaint,c,d,.172);
 plantPipe(s,[.56,1.4,.77],[.56,2.74,1.44],.095,plantZinc);
 plantPipe(s,[.61,2.66,1.63],[.61,1.86,1.983],.083,plantSteel);
 bx(s,plantDark,.47,.43,2.43,.72,.43,.68);
 for(let j=-2;j<=2;j++)bx(s,plantSteel,.47+j*.121,.25,2.77,.047,.153,.20,false);
 batch(s);
}
function stagingApron(g,o,w,d,wB,dB){
 const angle=streetFacing(o),rot=Math.abs(Math.sin(angle))>.5,
  W=rot?d:w,D=rot?w:d,B=rot?dB:wB,L=rot?wB:dB,gap=(D-L)/2;
 if(gap<1.55||W<6)return;
 const s=localBoxGroup(g,0,0,angle),face=L/2,band=Math.min(gap-.11,6.4);
 bx(s,loadingFloor,0,.17,face+band*.50,W-.55,.14,band,false);
 for(let i=-1;i<=1;i++){
  const x=i*Math.min(3.78,B*.30);
  for(const k of [-1,1])bx(s,roadPaint,x+k*.97,.25,face+band*.5,.064,.012,band*.80,false);
 }
 if(band>3.5){
  pallet(s,-W*.34,face+band*.52);
  if(W>14)pallet(s,-W*.34+1.24,face+band*.56);
 }
 if(o.type==='contractor'&&W-B>6.6&&D>14){
  container(s,-W/2+1.57,-L*.18,o.id);
  parkedDigger(s,W/2-1.62,-L*.18);
 }
 batch(s);
}
function utilityYard(g,o,w,d,cx,cz,angle){
 const s=localBoxGroup(g,cx,cz,angle),t=o.type;
 const slab=.20;
 bx(s,loadingFloor,0,.119,0,w,.22,d,false);
 if(t==='power'){
  const n=Math.min(4,Math.max(1,Math.floor(w/3.5)));
  for(let i=0;i<n;i++){
   const x=w*((i+.5)/n-.5),z=0;
   bx(s,plantConcrete,x,.33,z,w/n*.67,.26,Math.min(d*.67,2.75));
   bx(s,plantSteel,x,1.18,z,w/n*.55,1.55,Math.min(d*.53,1.78));
   for(let k=-2;k<=2;k++)bx(s,plantDark,x+k*w/n*.083,1.19,z+.87,.064,1.35,.147,false);
   for(let k=-1;k<=1;k++){
    const dx=k*w/n*.13;
    mesh(cylGeo,plantDark,s,x+dx,2.12,z,.079,.48,.079,false);
    plantFinials(s,x+dx,2.20,z,.26);
   }
  }
  if(d>=5&&w>=6){
   for(const k of [-1,1])bx(s,plantSteel,k*w*.35,1.88,-d*.33,.18,3.6,.18);
   bx(s,plantSteel,0,3.63,-d*.33,w*.74,.115,.19);
   for(let i=-1;i<=1;i++)plantFinials(s,i*w*.23,3.77,-d*.33,.30);
  }
 }else{
  const n=w>=8?2:1,D=Math.max(1.44,Math.min(w/n*.77,d*.60));
  for(let i=0;i<n;i++){
   const x=w*((i+.5)/n-.5),y=1.02;
   mesh(cylGeo,plantConcrete,s,x,y,0,D,1.65,D);
   mesh(cylGeo,plantDark,s,x,y+.84,0,D-.23,.112,D-.23,false);
   mesh(cylGeo,t==='water'?streamMat:ditchmat,s,x,y+.905,0,D-.33,.035,D-.33,false);
   mesh(cylGeo,plantZinc,s,x,y+.961,0,.29,.17,.29,false);
   bx(s,plantZinc,x,y+.984,0,D*.88,.107,.162,false);
   plantPipe(s,[x-D*.15,slab,-D*.49],[x-D*.15,y+.957,-D*.49],.20,plantSteel);
  }
 }
 batch(s);
}
function utilityCompound(g,o,w,d,cx,cz,angle){
 const s=localBoxGroup(g,cx,cz,angle);
 if(d<5.6||w<5.8){utilityYard(s,o,w,d,0,0,0);return s;}
 const back=d*.34,lead=d-back,base=plantPanel[(o.id+1)%3],bz=-d/2+back/2;
 utilityYard(s,o,w,lead,0,-d/2+back+lead/2,0);
 bx(s,base,0,1.65,bz,w,3.3,back);
 bx(s,plantSteel,0,3.35,bz,w,.13,back);
 bx(s,plantConcrete,0,.275,bz,w,.19,back);
 for(let j=-1;j<=1;j++)if(w>8)win(s,j*w*.28,1.78,bz+back/2+.028,w*.19,1.18,0,(o.id+j+2)%5);
 plantSign(s,o.type,-w*.015,2.78,bz+back/2+.08,Math.min(w*.58,6.2),o.id);
 batch(s);return s;
}
function plantSideTanks(g,o,w,d,W,D){
 const angle=streetFacing(o),rot=Math.abs(Math.sin(angle))>.5,
   width=rot?d:w,depth=rot?w:d,bw=rot?D:W,bd=rot?W:D;
 const gap=(width-bw)/2;
 if(gap<3.85||depth<14)return;
 const s=localBoxGroup(g,0,0,angle),x=-width*.5+gap*.50,r=Math.min(2.78,gap*.77);
 for(let j=0;j<2;j++){
  const z=-bd*.30+j*3.77,H=3.25+j*1.11;
  bx(s,plantConcrete,x,.29,z,r+.58,.24,r+.69);
  mesh(cylGeo,plantZinc,s,x,H*.5+.42,z,r,H,r);
  mesh(cylGeo,plantSteel,s,x,H+.46,z,r+.08,.17,r+.08);
  for(let y=1.05;y<H;y+=.97)mesh(cylGeo,plantCap,s,x,y,z,r+.034,.055,r+.034,false);
  plantPipe(s,[x,H+.40,z],[x,H+1.00,z],.18);
  plantPipe(s,[x,H+1.00,z],[x+r*.43,H+1.00,z],.19);
  plantPipe(s,[x+r*.43,H+1.00,z],[x+r*.43,.56,z],.19);
  for(const sg of [-1,1])bx(s,plantSteel,x+sg*r*.20,H*.50+.37,z+r*.51,.06,H,.073,false);
  for(let y=.56;y<H+.40;y+=.34)bx(s,plantSteel,x,y,z+r*.51,r*.40,.054,.06,false);
 }
 batch(s);
}
function gridIndustry(g,o,p,b,edges,rects,h,angle){
 const rotated=Math.abs(Math.sin(angle))>.5,w=rotated?b.d:b.w,d=rotated?b.w:b.d,
       x=b.x+b.w/2-p.w/2,z=b.z+b.d/2-p.d/2,make=o.type==='factory'||o.type==='contractor';
 if(b.rectangular&&w>=6&&d>=5){
  if(make)industrialShell(g,o,w-.38,d-.38,h,x,z,angle);else utilityCompound(g,o,w-.42,d-.42,x,z,angle);
 }else if(make){
  // Keep L-shaped/painted footprints intact; one continuous body, detailed facing
  // only on outside edges, and small mechanical roof details inside painted cells.
  for(const r of rects){
   const cx=r.x+r.w/2-p.w/2,cz=r.z+r.d/2-p.d/2;
   bx(g,plantPanel[o.id%3],cx,h*.5,cz,r.w,h,r.d);
   if(r.w>=5.5&&r.d>=4){const s=localBoxGroup(g,cx,cz,0);roofAssembly(s,r.w-.14,r.d-.14,h,1);exhaustPlant(s,r.w-.24,r.d-.24,h,1);batch(s);}
  }
  const f=frontWall(edges,o);
  for(const e of edges){
   const along=e.axis==='z',X=along?e.start+e.length/2-p.w/2:e.line-p.w/2,Z=along?e.line-p.d/2:e.start+e.length/2-p.d/2;
   const facing=along?(e.side===1?0:Math.PI):e.side*Math.PI/2, s=localBoxGroup(g,X,Z,facing);
   const count=clamp(Math.round(e.length/3.9),1,8),distance=e.length/count;
   for(let i=0;i<count;i++){
    const dx=(i+.5)*distance-e.length/2;
    if(e===f&&distance>=2.3){
      const wh=Math.min(3.15,h*.58),bw=Math.min(3.12,distance*.64);
      bx(s,plantDark,dx,.23+wh*.5,.042,bw+.13,wh+.12,.080,false);
      bx(s,plantPanel[(o.id+i)%3],dx,.23+wh*.49,.087,bw-.067,wh-.10,.033,false);
      for(let y=.36;y<wh+.12;y+=.18)bx(s,plantSteel,dx,y,.113,bw-.10,.021,.030,false);
    }
    else if(distance>=1.45)win(s,dx,h*.62,.019,Math.min(distance*.52,1.55),.81,0,o.id%5);
   }
   if(e===f)plantSign(s,o.type,0,h-.61,.046,Math.min(e.length*.68,7.5),o.id);
   batch(s);
  }
 }else{
  for(const r of rects){
   const cx=r.x+r.w/2-p.w/2,cz=r.z+r.d/2-p.d/2;
   if(r.w>=4&&r.d>=3.65)utilityYard(g,o,r.w-.28,r.d-.26,cx,cz,0);
   else bx(g,plantConcrete,cx,.23,cz,r.w-.035,.15,r.d-.035,false);
  }
 }
}

const civicPanel=mat(0xb4bbc0,.86),civicDatum=mat(0x546171,.70),civicEntry=mat(0xa8b7bc,.67),
  civicService=mat(0x64767a,.71),civicAccent={koban:mat(0x275478,.71),police:mat(0x2c4666,.76),fire:mat(0xaa4438,.65)},
  civicBrick=customMat('japanese-brick',3,0xc1b5a3,.86,.28),
  stationGlow=mat(0xe9c7bd,.54),stationBeacon=mat(0xd33e37,.41,.06),apparatusRed=mat(0x9d342a,.44,.23),apparatusGlass=mat(0x536a78,.33,.19);
warmWindow(stationGlow,0xffddd1,1.19);warmWindow(stationBeacon,0xff281c,.43);
function civicSign(g,o,X,Y,Z,w){
 const m=labelMats[o.type];if(!m||w<1.0)return;
 const o2=new T.Mesh(new T.PlaneGeometry(w,.53),m);o2.position.set(X,Y,Z);g.add(o2);
}
function engineDisplay(g,x,z,w,scale){
 // A parked appliance in the station bay, not a simulated dispatched vehicle.
 const root=localBoxGroup(g,x,z,0);root.scale.setScalar(scale);
 bx(root,plantDark,0,.52,0,2.05,.54,4.72);
 for(const x of [-.95,.95])for(const z of [-1.56,1.46]){
  const i=mesh(cylGeo,plantRubber,root,x,.43,z,.74,.27,.74,false);i.rotation.z=Math.PI/2;
  const rim=mesh(cylGeo,plantZinc,root,x+Math.sign(x)*.15,.43,z,.40,.028,.40,false);rim.rotation.z=Math.PI/2;
 }
 bx(root,apparatusRed,0,1.38,1.24,2.06,1.48,1.97);
 bx(root,apparatusRed,0,1.49,-.97,2.10,1.88,2.61);
 bx(root,stationGlow,0,1.48,2.247,1.94,.096,.065,false);
 bx(root,plantDark,0,1.01,2.26,1.30,.284,.085,false);
 bx(root,apparatusGlass,0,1.91,2.243,1.84,.63,.058,false);
 bx(root,plantZinc,0,.71,2.273,2.12,.118,.125,false);
 for(const direction of [-1,1]){
  bx(root,apparatusGlass,direction*1.059,1.93,1.28,.037,.43,1.29,false);
  bx(root,plantZinc,direction*1.058,1.45,-.96,.042,1.21,1.91,false);
  for(let n=-4;n<=4;n++)bx(root,plantSteel,direction*1.086,1.45+n*.121,-.96,.027,.046,1.89,false);
  bx(root,stationBeacon,direction*.57,2.249,1.27,.38,.104,.132,false);
  bx(root,plantZinc,direction*.34,2.50,-.95,.047,.076,2.22,false);
 }
 for(let n=-5;n<=5;n++)bx(root,plantZinc,0,2.54,-.95+n*.147,.71,.039,.045,false);
 batch(root);
}
function civicDoor(g,w,H,y,z,accent){
 bx(g,civicDatum,0,y+1.40,z,w+.145,2.59,.16,false);
 bx(g,plantGlass,0,y+1.41,z+.07,w-.08,2.42,.061,false);
 bx(g,plantZinc,0,y+1.41,z+.112,.059,2.47,.062,false);
 for(const k of [-1,1]){
  bx(g,plantZinc,k*w*.23,y+1.14,z+.131,.125,.071,.043,false);
  bx(g,accent,k*(w/2+.16),y+1.39,z+.027,.082,2.6,.122,false);
 }
}
function civicStation(g,o,w,d,H,cx,cz,angle){
 const root=localBoxGroup(g,cx,cz,angle),type=o.type,front=d/2,accent=civicAccent[type],
       f=Math.max(1,o.floors||defaultFloors[type]||1),fire=type==='fire',
       recess=fire?Math.min(4.80,d*.47):Math.min(1.88,d*.30),
       style=type==='koban'?civicBrick:civicPanel,back=d-recess,
       lower=fire?Math.min(3.90,H*.68):Math.min(3.22,H*.81);
 bx(root,plantConcrete,0,.263,0,w,.25,d);
 bx(root,style,0,H*.50,-recess/2,w,H,back);
 bx(root,style,0,(H+lower)/2,front-recess/2,w,H-lower,recess);
 const bays=clamp(Math.floor(w/(fire?5.25:4.1)),1,5),width=w/bays;
 if(fire){
  for(let i=0;i<bays;i++){
   const x=(i+.5)*width-w/2,z=front-.31;
   bx(root,civicDatum,x-width/2+.08,lower*.50,z,.14,lower,.29,false);
   bx(root,apparatusRed,x,lower+.14,z,width-.16,.27,.25);
   bx(root,loadingFloor,x,.42,front-recess/2,width-.097,.054,recess-.19,false);
   bx(root,plantRubber,x,lower-.20,z-.15,width-.21,.88,.052,false);
   const showVehicle=i%2!==1&&width>=3.05&&recess>=3.45;
   if(!showVehicle)loadingBay(root,x,.42,z-.12,Math.min(3.47,width-.23),lower-.38,o.id+i);
   else{
    engineDisplay(root,x,front-recess*.535,Math.min(width-1,2.1),Math.min(.83,recess*.165));
    bx(root,plantWorkLight,x,lower-.04,front-recess*.58,width*.54,.106,.122,false);
    bx(root,plantSteel,x,lower-.11,z-.59,width-.285,.098,.64,false);
   }
  }
 }else{
  for(let i=0;i<bays;i++){
   const x=(i+.5)*width-w/2,z=front-recess*.74;
   bx(root,civicService,x-width*.5+.14,lower/2,front-.14,.23,lower,.262);
   const entry=i===Math.floor(bays*.51);
   if(entry){
    const face=localBoxGroup(root,x,z,0);civicDoor(face,Math.min(width*.78,2.38),H,.23,0,accent);
    bx(face,loadingFloor,0,.418,front-z-.37,Math.min(width*.89,2.64),.047,.65,false);
   }else{
    bx(root,style,x,lower*.50,z,width-.22,lower-.12,.099,false);
    win(root,x,1.88,z+.080,Math.min(2.53,width*.73),1.62,0,(o.id+i)%5);
   }
   bx(root,plantWorkLight,x,lower-.091,front-recess*.45,.50,.076,.154,false);
  }
 }
 const ribbon=fire?accent:civicDatum;
 bx(root,ribbon,0,lower+.40,front-.073,w,.51,.167);
 civicSign(root,o,0,lower+.414,front+.028,Math.min(w*.59,8.2));
 for(const side of [-1,1]){
  bx(root,style,side*(w/2-.102),lower*.50,front-recess*.5,.20,lower+.10,recess);
  bx(root,civicDatum,side*(w/2+.014),.53,-.065,.049,.55,d-.18,false);
  for(let z=-d/2+.90;z<front-recess-.44;z+=2.93){
   bx(root,plantSteel,side*(w/2+.02),H*.53,z,.059,H*.87,.052,false);
   for(let i=0;i<f;i++)win(root,side*(w/2+.051),1.80+i*H/f,z+.55,Math.min(1.45,d*.17),.97,side*Math.PI/2,(o.id+i+1)%5);
  }
 }
 for(let i=0;i<f;i++){
  const y=1.76+i*H/f;if(y>H-.64)break;
  for(let x=-w/2+.96;x<w/2-.48;x+=2.35)win(root,x,y,-d/2-.034,Math.min(1.36,w*.20),.96,Math.PI,(o.id+i+3)%5);
  if(y>lower+1.0)for(let x=-w/2+.96;x<w/2-.48;x+=2.35)win(root,x,y,front+.05,Math.min(1.42,w*.21),1.15,0,(o.id+i)%5);
 }
 bx(root,roofMembrane,0,H+.065,0,w,.13,d,false);
 for(const side of [-1,1]){
  bx(root,civicDatum,side*(w/2-.091),H+.17,0,.165,.27,d);
  bx(root,civicDatum,0,H+.17,side*(d/2-.091),w,.27,.165);
 }
 if(w>=8&&d>=8){
  bx(root,style,w*.27,H+.56,-d*.24,w*.20,1.01,d*.21);
  bx(root,plantSteel,w*.27,H+1.11,-d*.24,w*.203,.108,d*.214,false);
  for(let i=-1;i<=1;i++)bx(root,plantGlass,i*w*.12,H+.185,-d*.02,.74,.15,Math.min(2.2,d*.34),false);
 }
 if(type==='koban'){
  mesh(cylGeo,stationBeacon,root,w*.30,Math.min(H-.27,lower+.19),front-.19,.32,.29,.32,false);
  bx(root,stationGlow,w*.30,lower-.20,front-.10,.11,.18,.063,false);
 }else if(type==='police'){
  const tx=w*.26,tz=front-.38;
  plantPipe(root,[tx,H+.13,tz],[tx,H+2.37,tz],.075,plantZinc);
  bx(root,civicAccent.police,tx+.32,H+2.08,tz,.64,.36,.048,false);
 }
 batch(root);return root;
}
const civicBuilding=t=>t==='fire'||t==='police'||t==='koban';

function buildGridLot(o){
 const p=o.layout,g=new T.Group(),n=o.id%6;g.position.set(o.x,0,o.z);g.userData.id=o.id;
 const isNature=['nature','parking'].includes(defs[o.type][6]),c=useCounts(p),b=boundsOf(p),rects=rectangles(p,'B'),edges=perimeter(p),glazed=['office','tower'].includes(o.type),home=o.type==='house';
 // A continuous base is the parcel; all four land uses cover the exact grid area.
 bx(g,gravelmat,0,.012,0,p.w,.10,p.d,false);
 for(const kind of ['G','P','F','S'])for(const r of rectangles(p,kind)){
 const x=r.x+r.w/2-p.w/2,z=r.z+r.d/2-p.d/2,material=kind==='G'?grassy:kind==='P'?asphalt:kind==='F'?fieldMats[1]:concrete;
 bx(g,material,x,.10,z,r.w,.10,r.d,false);
 if(kind==='F'){
   // Soil occupies every painted metre; crop rows remain completely inside the farm cells.
   const crop=fieldMats[0];
   for(let row=.5;row<r.w;row+=1)bx(g,crop,r.x+row-p.w/2,.23,z,.42,.20,Math.max(.22,r.d-.20),false);
 }
 if(kind==='G'&&o.type!=='field'&&r.w>=4&&r.d>=4){
  const step=o.type==='park'||o.type==='tree'?6:10;
  for(let xx=2;xx<=r.w-2;xx+=step)for(let zz=2;zz<=r.d-2;zz+=step)tree(g,r.x+xx-p.w/2,r.z+zz-p.d/2,.43+(n%3)*.04);
 }
 }
 for(const spot of parkingSpots(p)){let x=spot.x-p.w/2,z=spot.z-p.d/2;
   if(spot.angle===0){for(const s of [-1,1])bx(g,white,x+s*(spot.w/2-.045),.166,z,.09,.015,spot.d-.15,false);bx(g,white,x,.166,z-spot.d/2+.045,spot.w-.08,.015,.09,false)}
   else{for(const s of [-1,1])bx(g,white,x,.166,z+s*(spot.d/2-.045),spot.w-.15,.015,.09,false);bx(g,white,x-spot.w/2+.045,.166,z,.09,.015,spot.d-.08,false)}
 }
 if(o.type==='parkingGarage')garageVisual(o,g);
 if(o.type==='parkingLot')surfaceParkingDetail(g,o,p);
 parcelProps(g,o,p);
 if(b&&!isNature){
  grounding(g,b.x+b.w/2-p.w/2,b.z+b.d/2-p.d/2,Math.min(b.w+1.45,2*Math.min(b.x+b.w/2,p.w-b.x-b.w/2)),Math.min(b.d+1.45,2*Math.min(b.z+b.d/2,p.d-b.z-b.d/2)));
  const floors=clamp(Math.round(o.floors||defaultFloors[o.type]||1),1,home?3:glazed||['apartment','mansion'].includes(o.type)?60:4);
  const h=home?floors*2.9+.30:o.type==='factory'?Math.max(6.5,floors*4.2):o.type==='fire'?Math.max(5.8,floors*3.4):floors*(glazed||['apartment','mansion'].includes(o.type)?3.1:3.8);
  const materialName=home?['home-cream','home-grey','home-white','home-wood'][o.id%4]:glazed?(n%2?'office-light':'office-dark'):['apartment','mansion'].includes(o.type)?(n%2?'apartment-modern':'apartment-older'):o.type==='restaurant'?'restaurant':['shop','petshop'].includes(o.type)?'retail':['contractor','factory','power'].includes(o.type)?'industrial':'civic';
  const angle=streetFacing(o), turned=Math.abs(Math.sin(angle))>.5,width=turned?b.d:b.w,depth=turned?b.w:b.d;
  const frontX=b.x+b.w/2-p.w/2,frontZ=b.z+b.d/2-p.d/2;
  if(['factory','contractor','water','sewage','power'].includes(o.type))gridIndustry(g,o,p,b,edges,rects,h,angle);
  else if(b.rectangular&&width>=4.6&&depth>=4.15&&civicBuilding(o.type))civicStation(g,o,width-.33,depth-.34,h,frontX,frontZ,angle);
  else if(b.rectangular&&width>=5&&depth>=4&&retailType(o.type))shopBuilding(g,o,width,depth,h,frontX,frontZ,angle);
  else if(b.rectangular&&width>=8&&depth>=5&&floors<=18&&['apartment','mansion'].includes(o.type))gardenApartment(g,o,width,depth,h,frontX,frontZ,angle,floors);
  else if(b.rectangular&&width>=9&&depth>=9&&glazed){const core=localBoxGroup(g,frontX,frontZ,angle);skylineEnvelope(core,o,width-.19,depth-.19,floors);batch(core);}
  else{
  // Rectangular subdivision is only a mesh optimization: all adjacent cells form one continuous volume.
  for(const r of rects){let x=r.x+r.w/2-p.w/2,z=r.z+r.d/2-p.d/2;bx(g,foundation,x,.20,z,r.w,.35,r.d);bx(g,home?wallMats[n]:glazed?darkGlass:facadeConcrete,x,h/2+.13,z,r.w,h-.26,r.d);}
  const front=frontWall(edges,o);
  for(const e of edges){if(home){homeFacade(g,o,p,e,floors,e===front);continue;}const f=gridFace(g,p,e,.30,h-.30,materialName,glazed);
   // Shallow vertical pilasters and floor lines stay just inside the building boundary.
   const num=Math.max(1,Math.round(e.length/(home?3.0:glazed?2.8:4.0)));
   if(!home)for(let j=0;j<=num;j++){let a=clamp((j/num-.5)*f.len,-f.len/2+.04,f.len/2-.04),posX=f.x+(f.along?a:-e.side*.05),posZ=f.z+(f.along?-e.side*.05:a);bx(g,glazed?facadeMetal:foundation,posX,h/2,posZ,f.along?.075:.10,h,f.along?.10:.075,false)}
   if(!home&&floors>1)for(let floor=1;floor<floors;floor++){let yy=h*floor/floors;bx(g,glazed?facadeMetal:facadeConcrete,f.x-(f.along?0:e.side*.04),yy,f.z-(f.along?e.side*.04:0),f.along?f.len:.10,.10,f.along?.10:f.len,false)}
  }
  if(b.rectangular&&b.w>=3&&b.d>=3&&(home&&n%3!==1||o.type==='factory'))exactGable(g,p,b,h,n);else{
   flatPlanRoof(g,p,rects,edges,h,n);
   if(b.rectangular&&b.w>=6.4&&b.d>=6.3&&home&&o.id%2===0){
    for(let i=-1;i<=1;i++)solarModule(g,frontX+i*1.23,h+.40,frontZ-b.d*.23);
   }
  }
  if(front&&labelMats[o.type]){const along=front.axis==='z',x=along?front.start+front.length/2-p.w/2:front.line-p.w/2+front.side*.025,z=along?front.line-p.d/2+front.side*.025:front.start+front.length/2-p.d/2,ob=new T.Mesh(new T.PlaneGeometry(Math.min(front.length*.82,12),Math.min(.85,h*.20)),labelMats[o.type]);ob.rotation.y=along?(front.side===1?0:Math.PI):front.side*Math.PI/2;ob.position.set(x,h-.62,z);g.add(ob)}
  }
 }
 for(let a of ambientTrees){if(Math.abs(o.x-a.x)<o.w/2+2&&Math.abs(o.z-a.z)<o.d/2+2)a.t.visible=false}
 batch(g);lotGroup.add(g);lotMeshes.set(o.id,g);buildings.set(o.id,o);renderer.shadowMap.needsUpdate=true;return g;
}

function buildLot(o){if(validLayout(o.layout,o.w,o.d))return buildGridLot(o);let g=new T.Group();g.position.set(o.x,0,o.z);g.userData.id=o.id;const {w,d,type}=o,n=o.id%6;const W=Math.max(3,Math.min(w-.5,o.bw||w*.7)),D=Math.max(3,Math.min(d-.5,o.bd||d*.69));let base=wallMats[n];const isGreen=['tree','park','field'].includes(type);
 if(!isGreen&&!['parkingLot','parkingGarage'].includes(type))grounding(g,0,0,Math.min(w-.1,W+2.0),Math.min(d-.1,D+2.0));
 bx(g,type==='parkingLot'?asphalt:isGreen||type==='house'?grassy:gravelmat,0,.015,0,w,.12,d,false);
 if(!isGreen&&type!=='parkingLot'){contact(g,0,0,W+4,D+4,.10);bx(g,foundation,0,.24,0,W+.08,.35,D+.08)}
 if(type==='parkingLot'){
  const angle=streetFacing(o),dx=Math.round(Math.sin(angle)),dz=Math.round(Math.cos(angle));
  const x=dx*(w/2-.45)+dz*(w/2-.48),z=dz*(d/2-.45)+dx*(d/2-.48);
  bx(g,parkFrame,x,1.025,z,.083,1.86,.083,false);
  parkPlate(g,x+dx*.063,1.98,z+dz*.063,.50,.39,angle,parkSignFace);
 }
 else if(type==='tree'){tree(g,0,0,1.1)}
 else if(type==='park'){bx(g,grassy,0,.11,0,w,.12,d,false);bx(g,concrete,0,.18,0,w*.15,.07,d);bx(g,concrete,0,.181,0,w,.07,d*.12);for(const x of [-1,1])for(const z of [-1,1]){tree(g,x*w*.33,z*d*.33,.95+(x*z+1)*.14);hedge(g,x*w*.3,z*d*.44,w*.32,.95,.65)}for(let z of [-d*.27,d*.27]){bx(g,timber,w*.12,.48,z,1.85,.1,.45);bx(g,timber,w*.12,.83,z-.20,1.85,.55,.07);for(let x of [-.65,.65])bx(g,frameMat,w*.12+x,.25,z,.07,.5,.36)}}
 else if(type==='field'){bx(g,fieldMats[n%5],0,.11,0,w,.12,d,false);for(let x=-w*.43;x<w*.46;x+=3)bx(g,fieldMats[(n+1)%5],x,.175,0,1.1,.08,d*.90,false);bx(g,fieldPaths,0,.16,d*.47,w,.06,d*.07)}
 else if(type==='house'){const startIndex=g.children.length;const fl=clamp(Math.round(o.floors||2),1,3),h=fl*2.9+.35,sty=n%3;bx(g,base,0,h/2+.12,0,W,h-.25,D);bx(g,foundation,0,.33,0,W+.10,.42,D+.10);
  if(sty===2){bx(g,asphalt,0,h+.12,0,W+.45,.24,D+.45);for(let sg of [-1,1]){bx(g,frameMat,sg*(W/2+.14),h+.24,0,.12,.28,D+.25);bx(g,frameMat,0,h+.24,sg*(D/2+.14),W+.25,.28,.12)}bx(g,base,-W*.26,h-.14,D*.12,W*.35,.34,D*.38)}else pitchedRoof(g,W,D,h,sty,n,base);
  for(let f=0;f<fl;f++){let y=.35+1.5+f*2.9;for(let sg of [-1,1]){if(f||sg===-1)win(g,sg*W*.24,y,D/2+.055,Math.max(.72,W*.24),f===0?1.38:1.26,0,n+f+sg+2);win(g,sg*W*.24,y,-D/2-.055,Math.max(.65,W*.20),1.25,Math.PI,n+f+sg+4);win(g,sg*(W/2+.055),y,-D*.18,Math.max(.7,D*.22),1.22,sg*Math.PI/2,n+f+3)}}
  const doorx=W*.26;bx(g,frameMat,doorx,1.42,D/2+.08,1.04,2.35,.14);bx(g,timber,doorx,1.42,D/2+.16,.89,2.16,.085);bx(g,silver,doorx+.32,1.29,D/2+.22,.045,.28,.055);
  bx(g,foundation,doorx,.24,D/2+.62,1.7,.24,1.08);bx(g,foundation,doorx,.11,D/2+1.08,1.85,.18,.5);bx(g,roofm(1),doorx,2.97,D/2+.72,1.85,.12,1.45);beam(g,frameMat,[doorx-.83,.25,D/2+1.25],[doorx-.83,2.9,D/2+1.25],.07);
  if(fl>1&&sty!==0){let balW=W*.56;bx(g,foundation,-W*.12,3.31,D/2+.52,balW,.24,1.22);bx(g,mat(0x798789,.32,.45),-W*.12,3.95,D/2+1.08,balW,.98,.055);for(let a=-balW/2;a<=balW/2+.02;a+=.7)bx(g,frameMat,-W*.12+a,3.92,D/2+1.10,.055,1.08,.06,false);bx(g,silver,-W*.12,4.45,D/2+1.10,balW,.07,.08)}
  houseAsset(g,o,W,D,fl,sty,startIndex);if(d>D+2&&w>8){let driveZ=(D+d)/4;bx(g,concrete,-w*.23,.13,driveZ,w*.40,.09,Math.max(.4,(d-D)/2),false);bx(g,grassy,w*.32,.12,driveZ,w*.29,.08,Math.max(.5,(d-D)/2),false);if(d-D>5&&n%2===0)hedge(g,w*.31,d/2-.72,w*.29,.75,.7)}
  residentialFrontage(g,o,w,d,W,D);
  if(w-W>1.5){acUnit(g,-W/2-.5,-D*.29);acUnit(g,W/2-.8,-D/2-.35);lowFence(g,w,d,n%2===0)}if(w>10&&d>12)tree(g,w*.38,-d*.32,.61+n*.032);if(n%3===0)bx(g,frameMat,-w*.32,.83,d/2-.35,.36,1.35,.34)
 }
 else if(['apartment','mansion'].includes(type)&&(o.floors||defaultFloors[type])<=18&&Math.min(W,D)>=8){
  const angle=streetFacing(o),turn=Math.abs(Math.sin(angle))>.5,floors=o.floors||defaultFloors[type];
  gardenApartment(g,o,turn?D:W,turn?W:D,floors*3.10,0,0,angle,floors);
 }
 else if(['apartment','mansion','office','tower'].includes(type)){highrise(g,o,W,D,n)}
 else if(retailType(type)&&Math.min(W,D)>=5){
  const angle=streetFacing(o),turn=Math.abs(Math.sin(angle))>.5,h=(o.floors||1)*4.2;
  shopBuilding(g,o,turn?D:W,turn?W:D,h,0,0,angle);
  const court=localBoxGroup(g,0,0,angle),width=turn?d:w,depth=turn?w:d,bd=turn?W:D;
  const spare=(depth-bd)/2;
  if(spare>1.2){
   const storeFace=bd/2;
   bx(court,concrete,0,.113,storeFace+spare/2,width-.35,.091,spare,false);
   if(width>8){littlePlanter(court,-width*.37,storeFace+.61,1.43);littlePlanter(court,width*.37,storeFace+.61,1.43);}
   if(spare>3.8){
    bx(court,asphalt,0,.159,storeFace+spare*.64,width*.91,.045,spare*.62,false);
    for(let i=-width*.35;i<width*.39;i+=2.7)bx(court,roadPaint,i,.186,storeFace+spare*.65,.079,.012,spare*.55,false);
   }
  }
  batch(court);
 }
 else if(type==='factory'||type==='contractor'){
  const angle=streetFacing(o),turned=Math.abs(Math.sin(angle))>.5,floors=o.floors||1;
  industrialShell(g,o,turned?D:W,turned?W:D,Math.max(type==='factory'?6.5:4.2,floors*4.2),0,0,angle);
  stagingApron(g,o,w,d,W,D);if(type==='factory')plantSideTanks(g,o,w,d,W,D);
 }
 else if(['water','sewage','power'].includes(type)){
  const angle=streetFacing(o),turned=Math.abs(Math.sin(angle))>.5;
  utilityCompound(g,o,turned?D:W,turned?W:D,0,0,angle);
 }
 else if(civicBuilding(type)){
  const a=streetFacing(o),turn=Math.abs(Math.sin(a))>.5,h=type==='fire'?Math.max(5.8,(o.floors||1)*3.4):(o.floors||defaultFloors[type]||1)*3.4;
  civicStation(g,o,turn?D:W,turn?W:D,h,0,0,a);
 }
 else {let h=type==='fire'?6:(o.floors||defaultFloors[type]||1)*3.4;let sm=serviceMat[defs[type]?.[8]]||base,z=-Math.min((d-D)/2,d*.08),bd=D;
  bx(g,wallMats[5],0,h/2,z,W,h,bd);if(type!=='fire')facadeWrap(g,type==='power'?'industrial':'civic',W,bd,h,0,0,z,false);facilityWalls(g,o,W,bd,h,z);bx(g,asphalt,0,h+.14,z,W+.35,.28,bd+.4);
  if(type==='fire'){for(let i=-1;i<=1;i++){bx(g,frameMat,i*W*.3,2,z+bd/2+.08,W*.25,3.9,.12);bx(g,metalSiding,i*W*.30,2,z+bd/2+.15,W*.23,3.6,.08);bx(g,sm,i*W*.30,4.25,z+bd/2+.14,W*.28,.76,.25)}}else for(let i=-1;i<=1;i++)win(g,i*W*.27,1.68,z+bd/2+.08,W*.22,2.5,0,n+i+2);
  bx(g,sm,0,h-.63,z+bd/2+.13,W,.84,.21);sign(g,type,W,h-.63,z+bd/2+.25);rooftop(g,W,bd,h,n)
 }
 // Sparse ambient trees are suppressed when an actual lot or road is built there.
 for(let a of ambientTrees){if(Math.abs(o.x-a.x)<o.w/2+2&&Math.abs(o.z-a.z)<o.d/2+2)a.t.visible=false}
 batch(g);lotGroup.add(g);lotMeshes.set(o.id,g);buildings.set(o.id,o);renderer.shadowMap.needsUpdate=true;return g}
function laneCount(r){return r.lanes||(r.type==='avenue'?4:2)}
function laneWidth(r){return r.laneW||ROAD_LANE_W}
function roadWidth(r){return laneCount(r)*laneWidth(r)+2*(r.side??(r.type==='avenue'?2:ROAD_SIDE))}
function roadBounds(r,has=(x,z)=>roads.has(key(x,z))){
 let ns=has(r.x,r.z-STEP)||has(r.x,r.z+STEP),ew=has(r.x-STEP,r.z)||has(r.x+STEP,r.z);
 if(!ns&&!ew){ns=!!r.outDz;ew=!ns}
 const rw=roadWidth(r);return {x:r.x,z:r.z,w:ns?Math.max(rw,ew?STEP:0):STEP,d:ew?Math.max(rw,ns?STEP:0):STEP}
}
function roadSettingsForCell(path,i,settings,reverse=false){
 const cur=path[i],before=path[i-1],after=path[i+1];
 const singleNeighbor=!before&&!after?[[STEP,0],[-STEP,0],[0,STEP],[0,-STEP]].find(([dx,dz])=>roads.has(key(cur.x+dx,cur.z+dz))):null;
 const incoming=before?{x:Math.sign(cur.x-before.x),z:Math.sign(cur.z-before.z)}:after?{x:Math.sign(after.x-cur.x),z:Math.sign(after.z-cur.z)}:singleNeighbor?{x:-Math.sign(singleNeighbor[0]),z:-Math.sign(singleNeighbor[1])}:{x:1,z:0};
 const outgoing=after?{x:Math.sign(after.x-cur.x),z:Math.sign(after.z-cur.z)}:incoming;
 let flowIn=reverse?{x:-outgoing.x,z:-outgoing.z}:incoming,flowOut=reverse?{x:-incoming.x,z:-incoming.z}:outgoing;
 return {lanes:settings.lanes,laneW:ROAD_LANE_W,side:ROAD_SIDE,oneWay:!!settings.oneWay,inDx:flowIn.x,inDz:flowIn.z,outDx:flowOut.x,outDz:flowOut.z}
}
function canDrive(a,b){
 if(!a||!b)return false;const dx=Math.sign(b.x-a.x),dz=Math.sign(b.z-a.z);
 if(Math.abs(a.x-b.x)+Math.abs(a.z-b.z)!==STEP)return false;
 if(a.oneWay&&dx===-a.inDx&&dz===-a.inDz)return false;
 if(b.oneWay&&dx===-b.outDx&&dz===-b.outDz)return false;
 return true;
}
const roadPaint=mat(0xdcdcd0,.88),roadYellow=mat(0xd4aa58,.82),drainMat=mat(0x484d4b,.69,.3),signalBody=mat(0x5d6867,.75),signalRed=new T.MeshStandardMaterial({color:0xa63b28,emissive:0xb7241c,emissiveIntensity:.7}),signalGreen=new T.MeshStandardMaterial({color:0x4dbe99,emissive:0x4bc28a,emissiveIntensity:.7});

function utility(g,x,z,ns){
 const alongX=!ns,side=ns?1:1;
 mesh(cylGeo,curbmat,g,x,4.15,z,.25,8.3,.25);bx(g,frameMat,x,7.85,z,alongX?.10:1.05,.10,alongX?1.05:.10);
 for(let i=-1;i<=1;i++){let px=x+(ns?i*.40:0),pz=z+(ns?0:i*.40);mesh(cylGeo,offWhite,g,px,8.11,pz,.145,.29,.145);const pts=[];for(let t=0;t<=8;t++){let p=t/8;pts.push(new T.Vector3(px+(alongX?STEP*p:0),8.16-.48*Math.sin(Math.PI*p),pz+(ns?STEP*p:0)))}let wire=new T.Line(new T.BufferGeometry().setFromPoints(pts),new T.LineBasicMaterial({color:0x353a3a,transparent:true,opacity:.83}));g.add(wire);}
}
const lampGlowTexture=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),r=x.createRadialGradient(32,32,1,32,32,32);r.addColorStop(0,'rgba(255,242,202,.95)');r.addColorStop(.15,'rgba(255,224,167,.62)');r.addColorStop(.45,'rgba(255,197,129,.17)');r.addColorStop(1,'rgba(255,183,100,0)');x.fillStyle=r;x.fillRect(0,0,64,64);return new T.CanvasTexture(c);})();
lampGlowTexture.colorSpace=T.SRGBColorSpace;
const lampGlass=new T.MeshStandardMaterial({color:0xd9d4c8,roughness:.51,emissive:0xffdda0,emissiveIntensity:0});
const lampHalo=new T.SpriteMaterial({map:lampGlowTexture,color:0xffe8bd,opacity:.76,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:true});
const lampPoolMaterial=new T.MeshBasicMaterial({map:lampGlowTexture,color:0xf5c082,transparent:true,opacity:.44,depthWrite:false,blending:T.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-1});
const lampPoolGeo=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2);
const lamps=new Map(),closeStreetLights=[];
function setStreetLighting(){
 const enabled=state.night;
 if(!enabled){for(const light of closeStreetLights)if(light.parent)scene.remove(light);return;}
 const view=mode==='street'?streetPos:target;
 const nearby=mode!=='street'&&dist>=440?[]:[...lamps.values()]
  .map(l=>[Math.hypot(l.hx-view.x,l.hz-view.z),l]).filter(([d])=>d<210).sort((a,b)=>a[0]-b[0]);
 for(let i=0;i<(mobileRender?4:6);i++){
  const p=nearby[i]?.[1];
  const l=closeStreetLights[i]??(closeStreetLights[i]=new T.PointLight(0xffead3,87,18,2));
  if(!l.parent)scene.add(l);
  if(p){l.position.set(p.hx,6.96,p.hz);l.intensity=state.rain?101:89;}
  else l.intensity=0;
 }
}
function pole(g,x,z,ns){
 mesh(cylGeo,curbmat,g,x,3.9,z,.24,7.8,.24);
 const hx=x+(ns?-1.46:0),hz=z+(ns?0:-1.46);
 beam(g,silver,[x,7.35,z],[hx,7.35,hz],.10);
 bx(g,frameMat,hx,7.34,hz,.44,.22,.76);bx(g,lampGlass,hx,7.19,hz,.35,.085,.60,false);
 const halo=new T.Sprite(lampHalo);halo.scale.set(2.1,2.1,1);halo.position.set(hx,7.15,hz);g.add(halo);
 const pool=new T.Mesh(lampPoolGeo,lampPoolMaterial);pool.scale.set(ns?5.3:7.8,1,ns?7.8:5.3);
 pool.position.set(hx+(ns?-.65:0),.148,hz+(ns?0:-.65));g.add(pool);
 halo.visible=pool.visible=false;
 lamps.set(g,{halo,pool,x:g.position.x,z:g.position.z,hx:g.position.x+hx,hz:g.position.z+hz});
}
function updateLamps(){
 lampGlass.emissiveIntensity=state.night?1.6:0;
 lampPoolMaterial.opacity=state.rain?.25:.18;setStreetLighting();
 const view=mode==='street'?streetPos:target;
 for(const item of lamps.values()){
  const near=state.night&&dist<480&&Math.hypot(view.x-item.x,view.z-item.z)<265;
  item.halo.visible=item.pool.visible=near;
 }
}
surfaceDetail(roadPaint,'paint');surfaceDetail(roadYellow,'paint');
const roadArrowShape=new T.Shape();roadArrowShape.moveTo(-.14,1.45);roadArrowShape.lineTo(.14,1.45);roadArrowShape.lineTo(.14,-.35);roadArrowShape.lineTo(.55,-.35);roadArrowShape.lineTo(0,-1.45);roadArrowShape.lineTo(-.55,-.35);roadArrowShape.lineTo(-.14,-.35);roadArrowShape.closePath();
const roadArrowGeo=new T.ShapeGeometry(roadArrowShape);roadArrowGeo.rotateX(-Math.PI/2);
function drawRoadArrows(g,r,lanes,lw){
 if(!r.oneWay)return;const dx=r.outDx||0,dz=r.outDz||0;if(!dx&&!dz)return;
 for(let i=0;i<lanes;i++){const lateral=(i-(lanes-1)/2)*lw;const ob=new T.Mesh(roadArrowGeo,roadPaint);ob.position.set(lateral*dz,.151,-lateral*dx);ob.rotation.y=Math.atan2(dx,dz);g.add(ob)}
}
const markerBack=mat(0x949e9d,.71,.19),
 crossYell=mat(0xceb05b,.78), curbBlack=mat(0x515856,.76);
const crossingBoard=makeLabel('横断歩道','#2c5069','#fff',192);
function crossingDetails(g,aw,rw,n,s,e,w){
 if(rw-aw<1.7)return;
 for(const edge of [-1,1]){
  const x=edge*(aw*.5+(rw-aw)*.23),z=-edge*(aw*.5+(rw-aw)*.23);
  if(rw>18||rw<9)continue;
  for(let k=0;k<3;k++)for(let j=0;j<2;j++){
   const ob=mesh(cylGeo,crossYell,g,x+(k-1)*.19,.29,z+(j-.5)*.17,.058,.017,.058,false);ob.rotation.y=(k+j)*1.4;
  }
  if(edge===1&&aw<11&&n&&s&&e&&w){
   const post=x+.43,off=z+.17;
   mesh(cylGeo,markerBack,g,post,1.23,off,.071,2.01,.071,false);
   bx(g,markerBack,post,2.31,off,.63,.32,.072,false);
   const board=new T.Mesh(new T.PlaneGeometry(.59,.28),crossingBoard);board.position.set(post,2.31,off+.044);g.add(board);
  }
 }
}
const bitumenPatch=mat(0x494951,.91),asphaltAggregate=mat(0x53565a,.92),inspectionLid=mat(0x565b5a,.57,.26);
surfaceDetail(bitumenPatch,'asphalt');surfaceDetail(asphaltAggregate,'asphalt');
function resurfacing(g,r,axis,aw,lw){
 if(aw<3.25)return;
 const side=(Math.abs(r.x*7+r.z*3)/STEP)%2===0?-1:1;
 const slide=side*Math.min(aw*.19,1.17);
 const alongX=axis==='x', x=alongX?.75:slide,z=alongX?slide:.75;
 const length=2.1+(Math.abs(r.x+r.z)/STEP)%4*.36,width=Math.min(.93,lw*.38);
 bx(g,bitumenPatch,x,.111,z,alongX?length:width,.004,alongX?width:length,false);
 bx(g,asphaltAggregate,x,.114,z,alongX?length-.074:width-.071,.003,alongX?width-.071:length-.074,false);
}
function roadVisual(r){let k=key(r.x,r.z);let old=roadMeshes.get(k);if(old){roadGroup.remove(old);lamps.delete(old);}let g=new T.Group();g.position.set(r.x,0,r.z);let n=roads.has(key(r.x,r.z-STEP)),s=roads.has(key(r.x,r.z+STEP)),e=roads.has(key(r.x+STEP,r.z)),w=roads.has(key(r.x-STEP,r.z));if(!n&&!s&&!e&&!w){if(r.outDz)n=s=true;else e=w=true}let ns=n||s,ew=e||w,lanes=laneCount(r),lw=laneWidth(r),rw=roadWidth(r),aw=lanes*lw;let sw=(rw-aw)/2;

 const strip=(alongX)=>{
  const span=ns&&ew?Math.max(0,(STEP-aw)/2):STEP;
  if(ns&&ew){for(const sign of [-1,1])if(span>.01){const shift=sign*(STEP-span)/2;bx(g,asphalt,alongX?shift:0,.045,alongX?0:shift,alongX?span:aw,.13,alongX?aw:span,false);}}
  else bx(g,asphalt,0,.045,0,alongX?STEP:aw,.13,alongX?aw:STEP,false);
  if(sw<=.03)return;
  const across=ns&&ew?Math.min(STEP,aw):0;
  const pieces=across>0?[[(-STEP-across)/4,(STEP-across)/2],[(STEP+across)/4,(STEP-across)/2]]:[[0,STEP]];
  for(const [center,len] of pieces){if(len<.07)continue;for(let sg of [-1,1]){
   let side=sg*(aw/2+sw/2),curb=sg*(aw/2+.075);
   bx(g,concrete,alongX?center:side,.115,alongX?side:center,alongX?len:sw,.23,alongX?sw:len,false);
   bx(g,curbmat,alongX?center:curb,.135,alongX?curb:center,alongX?len:.15,.26,alongX?.15:len,false);
  }}
  if(!(ns&&ew)&&sw>.75)for(let sg of [-1,1]){let dr=sg*(aw/2-.28);bx(g,drainMat,alongX?0:dr,.113,alongX?dr:0,alongX?.55:.34,.025,alongX?.34:.55,false);for(let i=-2;i<=2;i++)bx(g,silver,(alongX?i*.085:dr),.128,(alongX?dr:i*.085),alongX?.025:.30,.016,alongX?.30:.025,false);}
 };
 if(ew)strip(true);if(ns)strip(false);
 // The planted threshold breaks up long grey avenues without obstructing the roadway.
 if(!(ns&&ew)&&sw>=1.65&&(Math.abs(r.x/STEP+2*r.z/STEP)%4===1)){
  const side=-(aw/2+sw*.70),alongX=ew;
  const x=alongX?0:side,z=alongX?side:0;
  bx(g,curbmat,x,.256,z,alongX?4.4:.86,.12,alongX?.86:4.4,false);
  bx(g,soilMat,x,.324,z,alongX?4.22:.70,.047,alongX?.70:4.22,false);
  for(const offset of [-1.35,0,1.35]){
   const sh=hedge(g,x+(alongX?offset:0),z+(alongX?0:offset),alongX?1.17:.65,alongX?.65:1.17,.51);sh.position.y+=.32;
  }
 }
 if(ns&&ew){crossingDetails(g,aw,rw,n,s,e,w);bx(g,asphalt,0,.053,0,aw,.13,aw,false);for(let sg of [-1,1]){let cp=sg*Math.min(aw/2+1.0,6.4);for(let i=-aw/2+.45;i<aw/2;i+=1.05){if(sg===1?s:n)bx(g,roadPaint,i,.181,cp,.49,.016,1.8,false);if(sg===1?e:w)bx(g,roadPaint,cp,.181,i,1.8,.016,.49,false)}
  if(sw>=1&&aw<17){let side=sg*(aw/2+sw*.58);for(let b of [-1,1]){bx(g,roadYellow,side,.271,b*(aw/2+.57),.78,.04,.56,false);bx(g,roadYellow,b*(aw/2+.57),.271,side,.56,.04,.78,false)}}
  if(lanes>=4){let px=sg*(rw/2-.44),pz=-sg*(rw/2-.44);mesh(cylGeo,signalBody,g,px,2.8,pz,.17,5.5,.17);beam(g,signalBody,[px,5.5,pz],[px-sg*1.8,5.5,pz],.11);bx(g,frameMat,px-sg*1.8,5.33,pz,1.02,.39,.29);for(let i=0;i<3;i++){let m=i===0?signalGreen:i===2?signalRed:drainMat;let l=mesh(cylGeo,m,g,px-sg*1.8+(i-1)*.3,5.33,pz+.16,.20,.07,.20);l.rotation.x=Math.PI/2}}
 }}
 else {
  for(let i=0;i<=lanes;i++){let p=-aw/2+i*lw,edge=i===0||i===lanes,center=!r.oneWay&&i===lanes/2&&lanes>1,m=center?roadYellow:roadPaint;let length=edge||center?STEP:5;if(ew)bx(g,m,0,.127,p,length,.015,.12,false);if(ns)bx(g,m,p,.127,0,.12,.015,length,false)}
  drawRoadArrows(g,r,lanes,lw);
  if(!r.oneWay&&(Math.abs(r.x/STEP-3*r.z/STEP)%5===1))resurfacing(g,r,ew?'x':'z',aw,lw);
  if(Math.abs(r.x+r.z)/STEP%5===0){let x=ns?rw/2-.36:0,z=ew?rw/2-.36:0;pole(g,x,z,ns);if(lanes<=2&&sw>=.8)utility(g,x-(ns?.4:0),z-(ew?.4:0),ns)}
  if((Math.abs(r.x-r.z)/STEP)%9===0&&sw>=1.5){let x=ns?-rw/2+.73:0,z=ew?-rw/2+.73:0;bx(g,soilMat,x,.264,z,1.35,.04,1.35,false);tree(g,x,z,.76)}
  if((Math.abs(r.x+r.z)/STEP)%3===0){
   const hx=ns?aw*.23:0,hz=ew?aw*.23:0;
   mesh(cylGeo,drainMat,g,hx,.115,hz,.69,.010,.69,false);
   mesh(cylGeo,inspectionLid,g,hx,.124,hz,.60,.010,.60,false);
   for(let n=-1;n<=1;n++)bx(g,drainMat,hx+n*.123,.133,hz,.025,.009,.34,false);
  }
 }
 for(let a of ambientTrees){if(Math.abs(a.x-r.x)<rw/2+2&&Math.abs(a.z-r.z)<rw/2+2)a.t.visible=false}
 batch(g);roadGroup.add(g);roadMeshes.set(k,g);renderer.shadowMap.needsUpdate=true;}
function addRoad(x,z,type='road',seed=false,settings={}){x=snap(x);z=snap(z);let k=key(x,z);if(roads.has(k))return false;let r={x,z,type,...settings};roads.set(k,r);state.roads.push(r);if(seed)return true;state.counts.road=(state.counts.road||0)+1;roadVisual(r);for(const [a,b] of [[STEP,0],[-STEP,0],[0,STEP],[0,-STEP]]){let p=roads.get(key(x+a,z+b));if(p)roadVisual(p)}return true}
function addLot(type,x,z,w,d,seed=false,zone,bw,bd,floors,layout){let o={id:nextid++,type,x,z,w,d,bw,bd,floors,zone:zone||defs[type][7]||0};if(validLayout(layout,w,d))o.layout={...layout};state.lots.push(o);buildLot(o);if(!seed)state.counts[type]=(state.counts[type]||0)+1;return o}
function seedTown(){for(let x=-120;x<=144;x+=12){addRoad(x,0,'road',true);addRoad(x,72,'road',true)}for(let z=-72;z<=120;z+=12){addRoad(-84,z,'road',true);addRoad(36,z,'avenue',true);addRoad(132,z,'avenue',true)}
 for(let x=-68;x<=12;x+=20){addLot('house',x,19,16,22,true);addLot('house',x,53,16,22,true);if(x<0)addLot('house',x,-20,16,24,true)}
 addLot('shop',59,22,28,28,true);addLot('contractor',99,22,36,28,true);addLot('office',58,-25,26,36,true);addLot('tower',99,-28,39,40,true);addLot('mansion',96,53,46,24,true);addLot('park',57,53,24,24,true);addLot('apartment',-110,22,32,30,true);addLot('field',-130,-50,60,70,true);addLot('water',-111,78,34,34,true);addLot('koban',14,-20,16,24,true);addLot('power',-36,-52,28,30,true);}
if(saved){const rs=state.roads.slice(),ls=state.lots.slice();state.roads=[];state.lots=[];for(let r of rs){let k=key(r.x,r.z);roads.set(k,r);state.roads.push(r)}for(let r of rs)roadVisual(r);for(let o of ls){state.lots.push(o);nextid=Math.max(nextid,o.id+1);buildLot(o)}}else {seedTown();for(const road of roads.values())roadVisual(road);}
let roadSettings={lanes:2,laneW:ROAD_LANE_W,side:ROAD_SIDE,oneWay:false,reverse:false};let selected=null,category='road',zoneMode=null,roadStart=null,lotW=12,lotD=16,zoneSize=0,preview=null,hover=new T.Vector3(),hovered=false,ghost=new T.Mesh(boxGeo,new T.MeshBasicMaterial({color:0xa7eaaa,transparent:true,opacity:.45,depthWrite:false}));ghost.visible=false;ghost.position.y=.22;scene.add(ghost);
const roadPreview=new T.Group();roadPreview.visible=false;scene.add(roadPreview);
const placingRoad=()=>defs[selected]?.[6]==='road'&&mode==='orbit';
function makeRoadPin(color,inner,outer){
 const material=new T.MeshBasicMaterial({color,transparent:true,opacity:.96,depthWrite:false,depthTest:false,toneMapped:false});
 const pin=new T.Mesh(new T.RingGeometry(inner,outer,32),material);
 pin.rotation.x=-Math.PI/2;pin.renderOrder=1004;pin.visible=false;scene.add(pin);return pin;
}
const roadOriginPin=makeRoadPin(0xffda90,1.95,2.65),roadTargetPin=makeRoadPin(0xc8ef9b,1.35,1.87);
function syncRoadProgress(plan){
 const progress=$('#roadGridStatus');if(!progress)return;
 progress.textContent=moveMode?'地図移動中':!roadStart?'① 始点のマスをタップ':!plan?'② 終点のマスをタップ':!plan.length?'② 終点を選び直す（新設なし）':!canBuildRoad(plan)?'② 終点を選び直す（敷地と重複）':'② 終点をタップで確定 ・ '+plan.length*STEP+'m';
}

const previewRoadMat=new T.MeshBasicMaterial({color:0xb7e986,transparent:true,opacity:.46,depthWrite:false});const previewRoadBad=new T.MeshBasicMaterial({color:0xf17767,transparent:true,opacity:.52,depthWrite:false});let roadPreviewKey='';
function refreshRoadPreview(){
 const gridOn=placingRoad(),active=gridOn&&hovered&&!moveMode;
 roadOriginPin.visible=gridOn&&!!roadStart;
 if(roadOriginPin.visible)roadOriginPin.position.set(roadStart.x,.44,roadStart.z);
 roadTargetPin.visible=active;
 roadPreview.visible=active;ghost.visible=false;if(!active){if(roadPreviewKey)roadPreviewKey='';return}
 const end={x:snap(hover.x),z:snap(hover.z)},start=roadStart||end;
 roadTargetPin.position.set(end.x,.44,end.z);
 const cacheKey=JSON.stringify([start,end,roadSettings,roads.size,state.lots.length]);
 if(cacheKey===roadPreviewKey)return;roadPreviewKey=cacheKey;for(const old of roadPreview.children)old.dispose?.();roadPreview.clear();
 const plan=roadPlan(start,end),valid=canBuildRoad(plan);
 roadTargetPin.material.color.set(!plan.length?0xe3e9e7:valid?0xc8ef9b:0xff7967);syncRoadProgress(plan);
 if(!plan.length)return;
 const previews=new T.InstancedMesh(boxGeo,valid?previewRoadMat:previewRoadBad,plan.length),o=new T.Object3D();
 for(let i=0;i<plan.length;i++){const b=plan[i].bounds;o.position.set(b.x,.27,b.z);o.scale.set(b.w,.14,b.d);o.updateMatrix();previews.setMatrixAt(i,o.matrix)}previews.computeBoundingSphere();roadPreview.add(previews);
}
const taxControl=document.createElement('button');taxControl.textContent='財政';taxControl.className='topbtn';$('#save').before(taxControl);taxControl.onclick=()=>{renderFinance()};
let assignments=new Map();function cellKey(x,z){return key(Math.floor((x+B)/1000),Math.floor((z+B)/1000))}
let roadComponents=new Map();
function computeNetwork(){roadComponents.clear();let comp=0;for(let [k,r] of roads){if(roadComponents.has(k))continue;comp++;let list=[r];roadComponents.set(k,comp);for(let i=0;i<list.length;i++){let v=list[i];for(let [a,b] of [[STEP,0],[-STEP,0],[0,STEP],[0,-STEP]]){let nk=key(v.x+a,v.z+b);if(roads.has(nk)&&!roadComponents.has(nk)){roadComponents.set(nk,comp);list.push(roads.get(nk))}}}}}
function roadConnection(o){let best=null,dd=Infinity;for(let r of roads.values()){let dx=Math.max(0,Math.abs(r.x-o.x)-o.w/2-roadWidth(r)/2),dz=Math.max(0,Math.abs(r.z-o.z)-o.d/2-roadWidth(r)/2);let d=Math.hypot(dx,dz);if(d<=14&&d<dd){dd=d;best=roadComponents.get(key(r.x,r.z))}}return best}
const closeRoad=o=>roadConnection(o)!==null;
function computeZones(){computeNetwork();assignments.clear();for(let svc of Object.keys(services)){let facilities=state.lots.filter(o=>defs[o.type][8]===svc),cells=new Map();let candidates=[];for(let o of facilities){for(let i=0;i<20;i++)for(let j=0;j<20;j++){let x=-B+i*1000+500,z=-B+j*1000+500;let dis=Math.hypot(x-o.x,z-o.z);candidates.push({o,k:key(i,j),dis})}}candidates.sort((a,b)=>a.dis-b.dis);let counts={};for(let v of candidates){if(cells.has(v.k)||(counts[v.o.id]||0)>=v.o.zone)continue;cells.set(v.k,v.o);counts[v.o.id]=(counts[v.o.id]||0)+1}assignments.set(svc,{cells,counts})}}
function coverageFor(o,svc){let f=assignments.get(svc)?.cells.get(cellKey(o.x,o.z));return f&&closeRoad(o)&&roadConnection(o)===roadConnection(f)?f:null}
function describeLot(o){const p=validLayout(o.layout,o.w,o.d)?o.layout:null,bw=clamp(Math.round(o.bw||o.w*.7),1,o.w),bd=clamp(Math.round(o.bd||o.d*.69),1,o.d);
 const floors=o.floors||defaultFloors[o.type]||1;
 return lotPeople({...o,floors},defs[o.type][6],p?useCounts(p).B:bw*bd,p?(o.type==='parkingGarage'?garageCapacity(p,floors):parkingSpots(p).length):0);
}
function metrics(){let pop=0,jobs=0,jobCapacity=0,resident=0,asset=0,business=0,maintenance=0,num=0,cov=0;for(let o of state.lots){let a=o.w*o.d;let d=defs[o.type];let {residents:p=0,workers:j=0,jobs:cap}=lotActivity.get(o.id)||describeLot(o);pop+=p;jobs+=j;jobCapacity+=cap;resident+=p*12000;asset+=d[3]*.008*a/(d[4]*d[5]);business+=(d[6]==='business'?j:0)*18000;if(d[6]==='service')maintenance+=d[3]*.009;else if(d[6]==='nature')maintenance+=1000;if(p||(j&&d[6]==='business')){num+=5;for(const svc of Object.keys(services))if(coverageFor(o,svc))cov++}}maintenance+=roads.size*1000;return {pop,jobs,jobCapacity,resident,asset,business,maintenance,cov:num?Math.round(cov/num*100):0,net:Math.round((resident+asset+business)*state.taxRate-maintenance)}}
function refreshZones(){computeZones();tripWorldDirty=true;zoneGroup.clear();if(!zoneMode)return;let {cells,counts}=assignments.get(zoneMode),base=services[zoneMode][1];for(let [k,o] of cells){const [i,j]=k.split(',').map(Number);let c=new T.Color(base).offsetHSL((o.id%7)*.027,0,0);const m=new T.MeshBasicMaterial({color:c,transparent:true,opacity:.23,depthWrite:false,side:T.DoubleSide});let plane=new T.Mesh(new T.PlaneGeometry(985,985),m);plane.rotation.x=-Math.PI/2;plane.position.set(-B+i*1000+500,.35,-B+j*1000+500);zoneGroup.add(plane)}
 for(let o of state.lots.filter(x=>defs[x.type][8]===zoneMode)){let sp=new T.Sprite(new T.SpriteMaterial({map:(makeLabel(defs[o.type][0]+' '+(counts[o.id]||0)+'km²','#1f363f','#fff',512)).map,depthTest:false}));sp.position.set(o.x,90,o.z);sp.scale.set(400,50,1);zoneGroup.add(sp)}}
const moneyFmt=n=>'¥'+fmt(n);function toast(s){$('#toast').textContent=s;$('#toast').classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('#toast').classList.remove('show'),2500)}
function save(silent=true){try{localStorage.setItem(SAVE,JSON.stringify(state));if(!silent)toast('この端末に保存した')}catch{if(!silent)toast('保存できなかった')}}
// HUD preference stays separate from city saves and mission progress.
const MISSION_PREF='machikei-mission-hidden';
let missionHidden=false;try{missionHidden=localStorage.getItem(MISSION_PREF)==='1'}catch{}
function setMissionHidden(hidden,persist=true){
 missionHidden=!!hidden;$('#missionBody').hidden=missionHidden;
 $('#mission').classList.toggle('collapsed',missionHidden);
 $('#missionToggle').setAttribute('aria-expanded',String(!missionHidden));
 $('#missionToggle').title=missionHidden?'ミッションを表示':'ミッションを隠す';
 $('#missionArrow').textContent=missionHidden?'+':'−';
 if(persist)try{localStorage.setItem(MISSION_PREF,missionHidden?'1':'0')}catch{}
}
$('#missionToggle').onclick=()=>setMissionHidden(!missionHidden);
setMissionHidden(missionHidden,false);
function mission(){return missionDefs[Math.min(state.mission,missionDefs.length-1)]}
function updateUI(){if(!state.occupancy)state.occupancy=migrateActivity(state.lots,describeLot,roadConnection,lot=>({category:defs[lot.type][6],area:validLayout(lot.layout,lot.w,lot.d)?useCounts(lot.layout).B:lot.w*lot.d}));lotActivity=readActivity(state.lots,describeLot,state.occupancy);state.occupancy=saveActivity(lotActivity);if(inspectedLot&&!$('#inspect').hidden){if(state.lots.includes(inspectedLot))inspect(inspectedLot);else{inspectedLot=null;$('#inspect').hidden=true;}}let m=metrics();trafficBudget=streetBudget(m.pop);$('#money').textContent=moneyFmt(state.money);$('#pop').textContent=fmt(m.pop)+' 人';$('#coverage').textContent=m.cov+'%';$('#level').textContent='Lv.'+state.level;$('#xpbar').style.width=state.xp%100+'%';$('#xptext').textContent=(state.xp%100)+' / 100 XP';let [title,tasks,reward]=mission();$('#missionnum').textContent=(state.mission+1)+' / '+missionDefs.length;$('#missiontitle').textContent=state.mission>=missionDefs.length?'自由開発':title;$('#missiontasks').replaceChildren();let all=true;for(let [k,n,label] of tasks){let count=state.counts[k]||0;all&&=count>=n;let div=document.createElement('div');div.className='task'+(count>=n?' done':'');div.innerHTML='<span>'+label+'</span><b>'+Math.min(count,n)+'/'+n+'</b>';let bar=document.createElement('div');bar.className='taskbar';bar.innerHTML='<i style="width:'+Math.min(100,count/n*100)+'%"></i>';$('#missiontasks').append(div,bar)}$('#reward').textContent='報酬 '+moneyFmt(reward)+' · 100 XP';$('#claim').disabled=!all||state.mission>=missionDefs.length;$('#clock').textContent='第'+state.date+'日　'+(state.night?'夜':'昼')+' '+(state.rain?'雨':'晴れ');save()}

function showCatalog(){let cat=$('#catalog');cat.replaceChildren();$$('#categories button').forEach(x=>x.classList.toggle('active',x.dataset.cat===category));$('#lotsettings').hidden=true;$('#roadsettings').hidden=true;$('#districtsettings').hidden=category!=='district';
 if(category==='district'){for(let [id,[name,color]] of Object.entries(services)){let b=document.createElement('button');b.className=zoneMode===id?'active':'';b.innerHTML='<span class="ico" style="background:#'+color.toString(16)+'55">▧</span><span class="label">'+name+'<small>管轄・供給区域</small></span>';b.onclick=()=>{cancelPlacement();zoneMode=id;refreshZones();dist=Math.max(dist,8500);target.set(0,0,0);mode='orbit';showCatalog();toast('1マス=1km² · '+name+'エリア')};cat.append(b)}updatePlacementUI();return}
 if(category==='delete'){let b=document.createElement('button');b.textContent='▧ 敷地・道路を撤去';b.className=selected==='delete'?'active':'';b.onclick=()=>{selected=selected==='delete'?null:'delete';currentLayout=null;showCatalog();toast('撤去する敷地か道路をタップ')};cat.append(b);updatePlacementUI();return}
 for(let [id,d] of Object.entries(defs)){if(d[6]!==category||id==='avenue')continue;let b=document.createElement('button'),locked=d[2]>state.level;b.className=(selected===id?'active ':'')+(locked?'locked':'');b.innerHTML='<span class="ico">'+d[1]+'</span><span class="label">'+d[0]+'<small>'+(locked?'Lv.'+d[2]+'で解放':d[6]==='road'?'車線数・通行方向を設定':moneyFmt(d[3]))+'</small></span>';b.onclick=()=>{if(locked){toast('Lv.'+d[2]+'で解放される');return}if(selected===id){if(placingLot())openPlanner();else cancelPlacement();return}beginConstruction(id)};cat.append(b)}
 if(placingRoad()){$('#roadsettings').hidden=false;updateRoadSettings();syncRoadProgress()}
 if(placingLot())$('#lotsettings').hidden=false;updatePlacementUI();
}
const roadPanel=document.createElement('div');roadPanel.id='roadsettings';roadPanel.hidden=true;
roadPanel.innerHTML='<div id="roadLaneControl"><button id="laneMinus" aria-label="車線を減らす">−</button><div><strong id="laneCount"></strong><small>車線数（合計）</small></div><button id="lanePlus" aria-label="車線を増やす">＋</button></div><div id="roadDirection" role="group" aria-label="通行方向"><button id="twoWay" aria-pressed="true">対面通行</button><button id="oneWay" aria-pressed="false">一方通行</button></div><button id="roadReverse" hidden aria-label="一方通行の方向反転">始点 → 終点</button><div id="roadMeasure"><b id="roadtotal"></b><small id="roadDetail"></small></div><button id="cancelroad">取消</button><p id="roadGridStatus" aria-live="polite">① 始点のマスをタップ</p>';
$('#lotsettings').before(roadPanel);
function updateRoadSettings(){
 const one=roadSettings.oneWay;
 roadSettings.lanes=one?clamp(Math.round(roadSettings.lanes),1,8):clamp(Math.round(roadSettings.lanes/2)*2,2,8);
 roadSettings.laneW=ROAD_LANE_W;roadSettings.side=ROAD_SIDE;
 $('#laneCount').textContent=roadSettings.lanes;
 $('#laneMinus').disabled=roadSettings.lanes<=(one?1:2);$('#lanePlus').disabled=roadSettings.lanes>=8;
 for(const [id,active] of [['#twoWay',!one],['#oneWay',one]]){$(id).classList.toggle('active',active);$(id).setAttribute('aria-pressed',String(active))}
 $('#roadReverse').hidden=!one;$('#roadReverse').textContent=roadSettings.reverse?'終点 → 始点':'始点 → 終点';
 $('#roadtotal').textContent='道路幅 '+roadWidth(roadSettings).toFixed(2).replace(/0$/,'').replace(/\.$/,'')+'m';
 $('#roadDetail').textContent=(one?'一方 '+roadSettings.lanes+'車線':'片側 '+roadSettings.lanes/2+'車線')+'｜1車線3.25m・歩道等2.75m×2';
}
$('#laneMinus').onclick=()=>{roadSettings.lanes-=roadSettings.oneWay?1:2;updateRoadSettings()};$('#lanePlus').onclick=()=>{roadSettings.lanes+=roadSettings.oneWay?1:2;updateRoadSettings()};
$('#twoWay').onclick=()=>{roadSettings.oneWay=false;roadSettings.reverse=false;updateRoadSettings()};$('#oneWay').onclick=()=>{roadSettings.oneWay=true;updateRoadSettings()};
$('#roadReverse').onclick=()=>{roadSettings.reverse=!roadSettings.reverse;updateRoadSettings()};$('#cancelroad').onclick=()=>cancelPlacement();
// v5 plot editor: a persistent 1m mask, separate from map camera and from placement confirmation.
let currentLayout=null,currentFloors=1,currentZone=0,draftLayout=null,draftFloors=1,draftZone=0,editingLot=null,inspectedLot=null,initialPlan=false;
let planBrush='B',paintMode='rect',planHistory=[],gridZoom=1,gridDrag=null;const gridPointers=new Map();
const planner=$('#planner'),planCanvas=$('#planGrid'),planViewport=$('#planGridViewport'),planCtx=planCanvas.getContext('2d');
const planTextureCanvas=document.createElement('canvas'),planTexture=new T.CanvasTexture(planTextureCanvas);planTexture.colorSpace=T.SRGBColorSpace;planTexture.magFilter=T.NearestFilter;planTexture.minFilter=T.NearestFilter;planTexture.generateMipmaps=false;
const planOverlay=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:planTexture,transparent:true,opacity:.78,depthWrite:false,depthTest:false,side:T.DoubleSide,toneMapped:false}));planOverlay.rotation.x=-Math.PI/2;planOverlay.visible=false;planOverlay.renderOrder=1000;scene.add(planOverlay);
const planOutline=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(1,.04,1)),new T.LineBasicMaterial({color:0xf1f7ed,depthTest:false,transparent:true,opacity:1}));planOutline.renderOrder=1002;planOutline.visible=false;scene.add(planOutline);
// Placement guides are real-world metre lines, not a screen-space grid.
const placementGrid=new T.Group();
function worldGuide(step,color,opacity){
 const span=300,half=span/2,vertices=[];
 for(let i=-half;i<=half;i+=step){vertices.push(i,0,-half,i,0,half,-half,0,i,half,0,i)}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
 const lines=new T.LineSegments(geo,new T.LineBasicMaterial({color,transparent:true,opacity,depthTest:false,depthWrite:false,toneMapped:false}));lines.renderOrder=990+step;lines.frustumCulled=false;placementGrid.add(lines);return lines;
}
const roadGrid=new T.Group();
{
 const radius=60*STEP,edge=STEP*.5,positions=[];
 for(let k=-60;k<60;k++){
  const i=k*STEP+edge;
  positions.push(i,0,-radius,i,0,radius,-radius,0,i,radius,0,i);
 }
 const geom=new T.BufferGeometry();geom.setAttribute('position',new T.Float32BufferAttribute(positions,3));
 const ink=new T.LineBasicMaterial({color:0xb6e8f0,transparent:true,opacity:.66,depthWrite:false,toneMapped:false});
 const lines=new T.LineSegments(geom,ink);lines.renderOrder=990;roadGrid.add(lines);scene.add(roadGrid);roadGrid.visible=false;
}
const metreGuide=worldGuide(1,0xedf8f3,.24),fiveGuide=worldGuide(5,0xf4fff5,.58);placementGrid.visible=false;placementGrid.frustumCulled=false;scene.add(placementGrid);
let placementView=null;
function updateWorldGrid(){
 roadGrid.visible=placingRoad()&&planner.hidden;if(roadGrid.visible)roadGrid.position.set(snap(target.x),.32,snap(target.z));
 placementGrid.visible=placingLot()&&planner.hidden;if(!placementGrid.visible)return;
 placementGrid.position.set(Math.round(target.x/5)*5,.32,Math.round(target.z/5)*5);metreGuide.material.opacity=.24*clamp((245-dist)/65,0,1);metreGuide.visible=metreGuide.material.opacity>.005;
 fiveGuide.material.opacity=.58*clamp((1650-dist)/350,0,1);fiveGuide.visible=fiveGuide.material.opacity>.005;
}
function restorePlacementView(){if(placementView){az=placementView.az;elev=placementView.elev;placementView=null}}
const natureType=t=>['nature','parking'].includes(defs[t]?.[6]);
const defaultUse=t=>t==='parkingLot'?'P':t==='field'?'F':natureType(t)?'G':'B';
const floorMax=t=>t==='parkingGarage'?GARAGE_MAX_FLOORS:t==='house'?3:['apartment','mansion','office','tower'].includes(t)?60:4;
const placingLot=()=>!!(selected&&selected!=='delete'&&defs[selected]?.[6]!=='road'&&currentLayout&&mode==='orbit');
function planUndoPush(p=draftLayout){if(!p)return;let last=planHistory.at(-1);if(last&&last.w===p.w&&last.d===p.d&&last.cells===p.cells&&last.originX===p.originX&&last.originZ===p.originZ)return;planHistory.push({...p});if(planHistory.length>30)planHistory.shift()}
function refreshPaintButtons(){
 for(const b of $$('[data-use]')){let kind=b.dataset.use;b.classList.toggle('active',kind===planBrush);b.disabled=kind==='B'&&natureType(editingLot?.type||selected)}
 $('#rectPaint').classList.toggle('active',paintMode==='rect');$('#brushPaint').classList.toggle('active',paintMode==='brush');$('#gridPan').classList.toggle('active',paintMode==='pan');planCanvas.style.cursor=paintMode==='pan'?'grab':'crosshair';
}
function planDimLimits(id){const t=editingLot?.type||selected;return id==='floors'?[t==='parkingGarage'?GARAGE_MIN_FLOORS:1,floorMax(t)]:id==='zonesize'?[1,400]:[t==='parkingGarage'?GARAGE_MIN_SIZE:1,Math.max(60,(id==='width'?editingLot?.w:editingLot?.d)||0)]}
function syncDimSteppers(){
 for(const id of ['width','depth','floors','zonesize']){const field=$('#'+id),[min,max]=planDimLimits(id),v=+field.value;
 $('#'+id+'Minus').disabled=field.disabled||v<=min;$('#'+id+'Plus').disabled=field.disabled||v>=max;}
}
function stepPlanDimension(id,delta){
 const el=$('#'+id);if(!draftLayout||el.disabled)return;const [min,max]=planDimLimits(id);
 el.value=clamp(Math.round(Number(el.value)||min)+delta,min,max);
 if(id==='width'||id==='depth')resizeDraft();else drawPlan();
}
for(const id of ['width','depth','floors','zonesize']){for(const [suffix,delta] of [['Minus',-1],['Plus',1]])$('#'+id+suffix).onclick=()=>stepPlanDimension(id,delta)}
function drawPlan(){
 if(!draftLayout)return;syncDimSteppers();const p=draftLayout,t=editingLot?.type||selected,isGarage=t==='parkingGarage',viewportW=Math.max(70,(planViewport.clientWidth||350)-16),viewportH=Math.max(70,(planViewport.clientHeight||420)-16);
 const base=Math.max(3,Math.min(24,viewportW/p.w,viewportH/p.d));const cell=base*gridZoom;
 const cssW=Math.max(1,Math.round(p.w*cell)),cssH=Math.max(1,Math.round(p.d*cell)),ratio=Math.min(devicePixelRatio||1,2);
 const width=Math.round(cssW*ratio),height=Math.round(cssH*ratio);if(planCanvas.width!==width)planCanvas.width=width;if(planCanvas.height!==height)planCanvas.height=height;
 planCanvas.style.width=cssW+'px';planCanvas.style.height=cssH+'px';const ctx=planCtx;ctx.setTransform(width/p.w,0,0,height/p.d,0,0);
 for(let z=0;z<p.d;z++)for(let x=0;x<p.w;x++){ctx.fillStyle=isGarage&&garageRampCell(p,x,z)?'#c28f52':USES[p.cells[z*p.w+x]].color;ctx.fillRect(x,z,1.01,1.01)}
 ctx.beginPath();ctx.strokeStyle='rgba(21,39,42,.52)';ctx.lineWidth=Math.min(.24,1/Math.max(1,cell));for(let x=0;x<=p.w;x++){ctx.moveTo(x,0);ctx.lineTo(x,p.d)}for(let z=0;z<=p.d;z++){ctx.moveTo(0,z);ctx.lineTo(p.w,z)}ctx.stroke();
 // Every 5 m uses a stronger guide so small screens remain legible.
 ctx.beginPath();ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=Math.min(.25,1.5/Math.max(1,cell));for(let x=0;x<=p.w;x+=5){ctx.moveTo(x,0);ctx.lineTo(x,p.d)}for(let z=0;z<=p.d;z+=5){ctx.moveTo(0,z);ctx.lineTo(p.w,z)}ctx.stroke();
 const c=useCounts(p),levels=isGarage?garageFloors($('#floors').value):Math.max(1,+$('#floors').value||1);
 $('#planArea').textContent=fmt(p.w*p.d)+' m²';$('#planBuildArea').textContent=isGarage?'茶色：スロープ':'建築面積 '+fmt(c.B)+' m²';
 for(const k of Object.keys(c))$('#count'+k).textContent=fmt(c[k])+'m²';
 const bays=parkingSpots(p).length, breakdown=parkingAreaBreakdown(p,levels,isGarage?GARAGE_RAMP_W*(p.garageTurn%2===1?p.w:p.d):0), cap=lotPeople({type:t,w:p.w,d:p.d,floors:levels},defs[t][6],c.B,bays);
 $('#planCapacity').textContent=isGarage?levels+'階 × '+bays+'台 = '+garageCapacity(p,levels)+'台（スロープ除く）':[cap.floorArea?'延べ '+fmt(cap.floorArea)+'m²':'',cap.residentCapacity?'入居定員 '+fmt(cap.residentCapacity)+'人':cap.jobs?'就業定員 '+fmt(cap.jobs)+'人':'',c.P||t==='parkingLot'?'駐車 '+bays+'台':''].filter(Boolean).join(' ・ ');
 if(isGarage||t==='parkingLot'){
  const b=isGarage?breakdown:parkingAreaBreakdown(p);
  $('#planCapacity').textContent+=' ｜ 枠 '+fmt(b.bayArea)+'m²'+(isGarage?'・スロープ '+fmt(b.rampArea)+'m²・通路ほか '+fmt(b.extraArea)+'m²':b.laneArea!=null?'・車路 '+fmt(b.laneArea)+'m²・余り '+fmt(b.extraArea)+'m²':'・枠以外 '+fmt(b.extraArea)+'m²');
 }
 const extra=editingLot?editCost(t,p,levels):0, blocked=editingLot&&!free(p.originX+p.w/2,p.originZ+p.d/2,p.w,p.d,false,editingLot);
 $('#planCost').textContent=editingLot?(extra?'増築 '+moneyFmt(extra):'配置変更'):moneyFmt(cost(t,p.w,p.d,levels));
 $('#planUndo').disabled=!planHistory.length;$('#planApply').disabled=!!blocked||extra>state.money||(t==='parkingLot'?!parkingSpots(p).length:!natureType(t)&&c.B===0);
 $('#planMessage').textContent=blocked?'道路・隣の敷地と重なっています。寸法を小さくしてください。':extra>state.money?'拡張・増築の資金が不足しています。':isGarage?'駐車枠・通路・スロープは敷地寸法に合わせて自動配置。':$('#planApply').disabled?(t==='parkingLot'?'2.5 × 5m以上の駐車区画を指定してください。':'建物のマスを1つ以上指定してください。'):paintMode==='pan'?'ドラッグで図面を移動。塗るには色か範囲を選択。':'タップ・ドラッグで塗る。2本指で拡大・移動。';
}
function setDraft(p,record=true){if(record)planUndoPush();if(editingLot&&p.originX==null)p={...p,originX:draftLayout.originX,originZ:draftLayout.originZ};draftLayout=p;$('#width').value=p.w;$('#depth').value=p.d;drawPlan()}
function editCost(type,p,floors){const o=editingLot;return Math.max(0,cost(type,p.w,p.d,type==='parkingGarage'?floors:undefined)-cost(type,o.w,o.d,type==='parkingGarage'?o.floors:undefined))}
const expansionFill=t=>t==='field'?'F':defs[t]?.[6]==='nature'?'G':'S';
function resizedParcel(p,q,t,fill){
 const w=Math.round(q.right-q.left),d=Math.round(q.bottom-q.top);
 let layout=t==='parkingGarage'?garageLayout(w,d,p.garageTurn):reframeLot(p,p.originX,p.originZ,q.left,q.top,w,d,fill);
 if(t==='parkingLot'&&p.parkingAuto!==false)layout=fitSurfaceParking(layout,p.parkingTurn||0);
 return {...layout,originX:q.left,originZ:q.top};
}
function fitParcel(p,t,ignore=null){
 const s={left:p.originX,right:p.originX+p.w,top:p.originZ,bottom:p.originZ+p.d};
 const obstacles=state.lots.filter(o=>o!==ignore).map(o=>lotBounds(o.x,o.z,o.w,o.d));
 for(const r of roads.values()){
  if(Math.abs(r.x-p.originX)>p.w+115||Math.abs(r.z-p.originZ)>p.d+115)continue;
  const q=roadBounds(r);obstacles.push(lotBounds(q.x,q.z,q.w,q.d));
 }
 const q=maxFreeLot(s,obstacles,Math.max(60,p.w,ignore?.w||0),Math.max(60,p.d,ignore?.d||0),B);
 if(!q){toast('先に重なりを解消してください');return null}
 if(q.right-q.left===p.w&&q.bottom-q.top===p.d){toast('この位置ではこれ以上広げられません');return null}
 return resizedParcel(p,q,t,ignore?expansionFill(t):t==='parkingLot'?'S':defaultUse(t));
}
function resizeDraft(){
 if(!draftLayout)return;
 const [min,maxW]=planDimLimits('width'),[,maxD]=planDimLimits('depth'),t=editingLot?.type||selected;
 const w=clamp(Math.round(Number($('#width').value)||draftLayout.w),min,maxW),d=clamp(Math.round(Number($('#depth').value)||draftLayout.d),min,maxD);
 if(w===draftLayout.w&&d===draftLayout.d){$('#width').value=w;$('#depth').value=d;drawPlan();return}
 if(editingLot){const {originX:left,originZ:top}=draftLayout;setDraft(resizedParcel(draftLayout,{left,top,right:left+w,bottom:top+d},t,expansionFill(t)));}
 else setDraft(t==='parkingGarage'?garageLayout(w,d,draftLayout.garageTurn):t==='parkingLot'&&draftLayout.parkingAuto!==false?fitSurfaceParking(resizeLayout(draftLayout,w,d,'S'),draftLayout.parkingTurn||0):resizeLayout(draftLayout,w,d,defaultUse(t)));
}
function openPlanner(edit=null,initial=false){
 initialPlan=initial;editingLot=edit;const t=edit?.type||selected;if(!t||t==='delete'||defs[t][6]==='road')return;
 if(edit){const w=Math.round(edit.w),d=Math.round(edit.d);if(validLayout(edit.layout,w,d))draftLayout={...edit.layout};else{draftLayout=createLayout(w,d,t==='field'?'F':'G');if(!natureType(t)){let bw=clamp(Math.round(edit.bw||edit.w*.7),1,w),bd=clamp(Math.round(edit.bd||edit.d*.69),1,d),x=Math.floor((w-bw)/2),z=Math.floor((d-bd)/2);draftLayout=paintRect(draftLayout,{x,z},{x:x+bw-1,z:z+bd-1},'B')}}draftLayout.originX=edit.x-edit.w/2;draftLayout.originZ=edit.z-edit.d/2;draftFloors=edit.floors||defaultFloors[t]||1;draftZone=edit.zone||defs[t][7]||1}
 else{draftLayout={...currentLayout};draftFloors=currentFloors;draftZone=currentZone||defs[t][7]||1}
 planBrush=defaultUse(t);paintMode='rect';gridZoom=1;planHistory=[];gridDrag=null;gridPointers.clear();
 $('#planTitle').textContent=(edit?'再設計：':'敷地設計：')+defs[t][0];$('#planSubtitle').textContent=edit?'1マス＝1m × 1m ・ 寸法変更は右／下へ':'1マス＝1m × 1m ・ 外周まで建設可能';
 const isGarage=t==='parkingGarage';$('#paintTools').hidden=isGarage;$('#rectPaint').hidden=$('#brushPaint').hidden=$('#planFill').hidden=$('#planUndo').hidden=isGarage;if(isGarage)paintMode='pan';
 $('#width').min=$('#depth').min=planDimLimits('width')[0];$('#width').value=draftLayout.w;$('#depth').value=draftLayout.d;$('#width').max=planDimLimits('width')[1];$('#depth').max=planDimLimits('depth')[1];$('#width').disabled=$('#depth').disabled=false;$('#planMaxFit').hidden=!edit;$('#planParkFit').hidden=isGarage||defs[t][6]==='nature';
 $('#floors').value=draftFloors;$('#floors').max=floorMax(t);$('#floors').min=planDimLimits('floors')[0];$('#floorWrap').hidden=natureType(t)&&!isGarage;$('#zoneedit').hidden=!defs[t][7];$('#zonesize').value=draftZone;
 $('#planApply').textContent=edit?'変更を確定':'配置へ進む';planner.hidden=false;refreshPaintButtons();drawPlan();planViewport.scrollLeft=0;planViewport.scrollTop=0;requestAnimationFrame(()=>{if(!planner.hidden)drawPlan()});
}
function closePlanner(){const cancel=initialPlan;initialPlan=false;planner.hidden=true;editingLot=null;draftLayout=null;gridDrag=null;gridPointers.clear();if(cancel)cancelPlacement();else showCatalog()}
function updatePreviewTexture(){
 if(!currentLayout)return;const p=currentLayout,k=6;planTextureCanvas.width=p.w*k;planTextureCanvas.height=p.d*k;const ctx=planTextureCanvas.getContext('2d');
 for(let z=0;z<p.d;z++)for(let x=0;x<p.w;x++){ctx.fillStyle=USES[p.cells[z*p.w+x]].world;ctx.fillRect(x*k,z*k,k,k)}
 ctx.strokeStyle='rgba(14,32,34,.62)';ctx.lineWidth=1;ctx.beginPath();for(let x=0;x<=p.w;x++){ctx.moveTo(x*k,0);ctx.lineTo(x*k,p.d*k)}for(let z=0;z<=p.d;z++){ctx.moveTo(0,z*k);ctx.lineTo(p.w*k,z*k)}ctx.stroke();planTexture.needsUpdate=true;
}
function setPlacementAnchor(x,z){if(!placingLot())return;const nx=snapCenter(x,currentLayout.w),nz=snapCenter(z,currentLayout.d);if(hovered&&hover.x===nx&&hover.z===nz)return;hover.set(nx,0,nz);hovered=true;updatePlacementUI()}
function configurePlacementCamera(){
 if(!placementView)placementView={az,elev};setMode('orbit');moveMode=false;$('#pan').classList.remove('active');
 az=0;elev=1.535;dist=Math.min(dist,Math.max(50,Math.max(currentLayout.w,currentLayout.d)*3.4));hovered=false;
 $('#hint').textContent='1マス1m ・ 敷地をドラッグ';
}
function commitPlanner(){
 if(!draftLayout)return;
 resizeDraft();
 const t=editingLot?.type||selected;if(t==='parkingLot'&&!parkingSpots(draftLayout).length){toast('駐車区画を指定してください');return}if(!natureType(t)&&!useCounts(draftLayout).B){toast('建物のマスを指定してください');return}
 draftFloors=clamp(Math.round(+$('#floors').value||defaultFloors[t]||1),planDimLimits('floors')[0],floorMax(t));draftZone=clamp(Math.round(+$('#zonesize').value||defs[t][7]||1),1,400);
 if(editingLot){const o=editingLot,old=lotMeshes.get(o.id);const {originX,originZ,...layout}=draftLayout,x=originX+layout.w/2,z=originZ+layout.d/2;const extra=editCost(t,layout,draftFloors);if(!free(x,z,layout.w,layout.d,false,o)){toast('道路や隣の敷地と重なっています');return}if(extra>state.money){toast('拡張の資金が不足しています');return}state.money-=extra;lotGroup.remove(old);const b=boundsOf(layout);Object.assign(o,{x,z,w:layout.w,d:layout.d,layout});o.bw=b?.w||0;o.bd=b?.d||0;o.floors=draftFloors;if(defs[t][7])o.zone=draftZone;buildLot(o);planner.hidden=true;editingLot=null;draftLayout=null;refreshZones();updateUI();inspect(o);toast('敷地の配置を更新した');return}
 currentLayout={...draftLayout};lotW=currentLayout.w;lotD=currentLayout.d;currentFloors=draftFloors;currentZone=draftZone;zoneSize=currentZone;
 planner.hidden=true;initialPlan=false;draftLayout=null;gridPointers.clear();gridDrag=null;updatePreviewTexture();if(!hovered){configurePlacementCamera();setPlacementAnchor(target.x,target.z)}else setPlacementAnchor(hover.x,hover.z);showCatalog();updatePlacementUI();
}
function updatePlacementUI(){
 let active=placingLot();$('#game').classList.toggle('placing',active);if(!active){planOverlay.visible=false;planOutline.visible=false;placementGrid.visible=false;return}
 const p=currentLayout,c=useCounts(p),price=cost(selected,p.w,p.d,currentFloors);lotW=p.w;lotD=p.d;
 $('#area').textContent=p.w+'×'+p.d+'m ・ '+fmt(p.w*p.d)+'m² / '+(selected==='parkingGarage'?currentFloors+'階・'+garageCapacity(p,currentFloors)+'台':'建物 '+fmt(c.B)+'m²')+' / '+moneyFmt(price);
 let valid=hovered&&free(hover.x,hover.z,p.w,p.d)&&state.money>=price&&(selected==='parkingLot'?parkingSpots(p).length>0:natureType(selected)||c.B>0);
 const status=$('#placeStatus');status.textContent=!hovered?'地図の1mグリッドをタップ・ドラッグ':!free(hover.x,hover.z,p.w,p.d)?'道路・他の敷地と重複：赤枠を移動':state.money<price?'資金不足':moveMode?'地図移動中：移動ボタンでもどる':'設置可能 ・ 矢印で1m調整';status.classList.toggle('invalid',hovered&&!valid);
 $('#placeMaxFit').disabled=!hovered;$('#placeConfirm').disabled=!valid;for(const id of ['#nudgeLeft','#nudgeRight','#nudgeUp','#nudgeDown'])$(id).disabled=!hovered;updateWorldGrid();
 planOverlay.visible=planOutline.visible=hovered;planOverlay.position.set(hover.x,.30,hover.z);planOverlay.scale.set(p.w,p.d,1);planOverlay.material.color.set(valid?0xffffff:0xffa49a);
 planOutline.position.set(hover.x,.35,hover.z);planOutline.scale.set(p.w,1,p.d);planOutline.material.color.set(valid?0xf0ffe7:0xff4545);planOverlay.material.opacity=valid?.78:.85;
}
function confirmPlacement(){if(!placingLot()||!hovered){toast('先に敷地の位置を選んでください');return}place(hover.x,hover.z);updatePlacementUI()}
function nudgePlacement(dx,dz){if(!placingLot()||!hovered)return;setPlacementAnchor(hover.x+dx,hover.z+dz)}
 for(const [id,x,z] of [['#nudgeLeft',-1,0],['#nudgeRight',1,0],['#nudgeUp',0,-1],['#nudgeDown',0,1]])$(id).onclick=()=>nudgePlacement(x,z);
 function rotatePlacement(){if(!placingLot())return;currentLayout=selected==='parkingGarage'?rotateGarage(currentLayout):selected==='parkingLot'?rotateSurfaceParking(currentLayout):rotateLayout(currentLayout);lotW=currentLayout.w;lotD=currentLayout.d;updatePreviewTexture();if(hovered)setPlacementAnchor(hover.x,hover.z);updatePlacementUI()}
function beginConstruction(id){
 selected=id;roadStart=null;zoneMode=null;refreshZones();const def=defs[id];moveMode=false;$('#pan').classList.remove('active');hovered=false;
 if(def[6]==='road'){currentLayout=null;if(!placementView)placementView={az,elev};setMode('orbit');az=0;elev=1.535;dist=Math.min(dist,260);showCatalog();updateWorldGrid();return}
 currentLayout=id==='parkingGarage'?garageLayout(def[4],def[5]):id==='parkingLot'?parkingLayout(def[4],def[5]):createLayout(def[4],def[5],defaultUse(id));currentFloors=defaultFloors[id]||1;currentZone=def[7]||0;lotW=currentLayout.w;lotD=currentLayout.d;zoneSize=currentZone;configurePlacementCamera();updatePreviewTexture();showCatalog();openPlanner(null,true);
}
function cancelPlacement(){restorePlacementView();roadPreview.visible=roadGrid.visible=roadOriginPin.visible=roadTargetPin.visible=false;selected=null;currentLayout=null;hovered=false;roadStart=null;ghost.visible=false;planOverlay.visible=planOutline.visible=false;moveMode=false;$('#pan').classList.remove('active');showCatalog()}
function gridCell(e){const r=planCanvas.getBoundingClientRect();return {x:clamp(Math.floor((e.clientX-r.left)/r.width*draftLayout.w),0,draftLayout.w-1),z:clamp(Math.floor((e.clientY-r.top)/r.height*draftLayout.d),0,draftLayout.d-1)}}
function gridPair(){const [a,b]=[...gridPointers.values()];return {cx:(a.x+b.x)/2,cy:(a.y+b.y)/2,d:Math.max(8,Math.hypot(a.x-b.x,a.y-b.y))}}
planCanvas.addEventListener('pointerdown',e=>{
 if(!draftLayout)return;e.preventDefault();planCanvas.setPointerCapture(e.pointerId);gridPointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(gridPointers.size>1){
   if(gridDrag?.base){draftLayout=gridDrag.base;planHistory.length=gridDrag.historyStart;drawPlan()}
   gridDrag={multi:true,pair:gridPair()};return
 }
 if(paintMode==='pan'){gridDrag={id:e.pointerId,pan:true,x:e.clientX,y:e.clientY,l:planViewport.scrollLeft,t:planViewport.scrollTop};return}
 const a=gridCell(e),historyStart=planHistory.length;planUndoPush();gridDrag={id:e.pointerId,base:{...draftLayout},historyStart,a,last:a};draftLayout=paintRect(draftLayout,a,a,planBrush);if((editingLot?.type||selected)==='parkingLot')draftLayout.parkingAuto=false;drawPlan()
});
planCanvas.addEventListener('pointermove',e=>{
 if(!gridDrag||!gridPointers.has(e.pointerId))return;e.preventDefault();gridPointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(gridPointers.size>=2){
   const old=gridDrag.pair||gridPair(),next=gridPair(),r=planCanvas.getBoundingClientRect(),ux=(old.cx-r.left)/r.width,uz=(old.cy-r.top)/r.height;
   gridZoom=clamp(gridZoom*next.d/old.d,1,5);drawPlan();const nr=planCanvas.getBoundingClientRect();
   planViewport.scrollLeft+=nr.left+ux*nr.width-next.cx;planViewport.scrollTop+=nr.top+uz*nr.height-next.cy;gridDrag={multi:true,pair:next};return
 }
 if(gridDrag.multi||gridDrag.id!==e.pointerId)return;
 if(gridDrag.pan){planViewport.scrollLeft=gridDrag.l-(e.clientX-gridDrag.x);planViewport.scrollTop=gridDrag.t-(e.clientY-gridDrag.y);return}
 const cell=gridCell(e);if(cell.x===gridDrag.last.x&&cell.z===gridDrag.last.z)return;draftLayout=paintMode==='rect'?paintRect(gridDrag.base,gridDrag.a,cell,planBrush):paintLine(draftLayout,gridDrag.last,cell,planBrush);gridDrag.last=cell;drawPlan()
});
for(const ev of ['pointerup','pointercancel','lostpointercapture'])planCanvas.addEventListener(ev,e=>{gridPointers.delete(e.pointerId);if(!gridPointers.size)gridDrag=null;else if(gridPointers.size>=2&&gridDrag?.multi)gridDrag.pair=gridPair()});
$$('[data-use]').forEach(b=>b.onclick=()=>{if(b.disabled)return;planBrush=b.dataset.use;if(paintMode==='pan')paintMode='rect';refreshPaintButtons();drawPlan()});
for(const [id,m] of [['#rectPaint','rect'],['#brushPaint','brush'],['#gridPan','pan']])$(id).onclick=()=>{paintMode=m;refreshPaintButtons();drawPlan()};
$('#gridPlus').onclick=()=>{gridZoom=Math.min(5,gridZoom*1.4);drawPlan()};$('#gridMinus').onclick=()=>{gridZoom=Math.max(1,gridZoom/1.4);drawPlan()};
$('#planUndo').onclick=()=>{if(planHistory.length)setDraft(planHistory.pop(),false)};$('#planFill').onclick=()=>setDraft(createLayout(draftLayout.w,draftLayout.d,planBrush));
$('#width').onchange=$('#depth').onchange=resizeDraft;for(const id of ['floors','zonesize'])$('#'+id).onchange=()=>{const [min,max]=planDimLimits(id);$('#'+id).value=clamp(Math.round(+$('#'+id).value||min),min,max);drawPlan()};
$('#planParkFit').onclick=()=>{if(draftLayout)setDraft(fitSurfaceParking(draftLayout));};
$('#planMaxFit').onclick=()=>{if(editingLot&&draftLayout){const fitted=fitParcel(draftLayout,editingLot.type,editingLot);if(fitted)setDraft(fitted)}};
$('#placeMaxFit').onclick=()=>{if(!placingLot()||!hovered)return;const fitted=fitParcel({...currentLayout,originX:hover.x-currentLayout.w/2,originZ:hover.z-currentLayout.d/2},selected);if(!fitted)return;const {originX,originZ,...layout}=fitted;currentLayout=layout;updatePreviewTexture();setPlacementAnchor(originX+layout.w/2,originZ+layout.d/2);updatePlacementUI()};
$('#planClose').onclick=closePlanner;$('#planApply').onclick=commitPlanner;$('#planEdit').onclick=()=>openPlanner();$('#placeConfirm').onclick=confirmPlacement;$('#editlot').onclick=()=>{if(inspectedLot)openPlanner(inspectedLot)};

function cost(type,w,d,floors=defaultFloors[type]||1){let def=defs[type];return Math.round(def[3]*(w*d)/(def[4]*def[5])*(type==='parkingGarage'?garageFloors(floors)/3:1)/1000)*1000}
function intersects(x,z,w,d,o){return Math.abs(x-o.x)<(w+o.w)/2-.1&&Math.abs(z-o.z)<(d+o.d)/2-.1}
function free(x,z,w,d,road=false,ignore=null){if(Math.abs(x)+w/2>B||Math.abs(z)+d/2>B)return false;for(let o of state.lots)if(o!==ignore&&intersects(x,z,w,d,o))return false;if(!road)for(let r of roads.values())if(intersects(x,z,w,d,roadBounds(r)))return false;return true}
function roadPath(a,b){let p=[];let x=a.x,z=a.z;const dx=Math.sign(b.x-x)*STEP,dz=Math.sign(b.z-z)*STEP;let limit=0;p.push({x,z});while(x!==b.x&&limit++<1700){x+=dx;p.push({x,z})}while(z!==b.z&&limit++<1700){z+=dz;p.push({x,z})}return p}
function roadPlan(a,b){
 const path=roadPath(a,b),planned=new Set(path.map(v=>key(v.x,v.z))),has=(x,z)=>roads.has(key(x,z))||planned.has(key(x,z));
 const cells=path.map((v,i)=>({...v,...roadSettingsForCell(path,i,roadSettings,roadSettings.reverse),type:'road'})).filter(v=>!roads.has(key(v.x,v.z)));
 return cells.map(v=>({v,bounds:roadBounds(v,has)}))
}
function canBuildRoad(plan){return plan.every(({bounds:r})=>free(r.x,r.z,r.w,r.d,true))}
function place(x,z){if(selected==='delete'){let o=state.lots.find(o=>Math.abs(x-o.x)<=o.w/2&&Math.abs(z-o.z)<=o.d/2);if(o){lotGroup.remove(lotMeshes.get(o.id));lotMeshes.delete(o.id);state.lots=state.lots.filter(v=>v!==o);if(state.lotVisitors)delete state.lotVisitors[o.id];if(state.arrivals)delete state.arrivals[o.id];toast('撤去した')}else{let k=rkey(x,z),r=roads.get(k);if(r){roads.delete(k);roadGroup.remove(roadMeshes.get(k));lamps.delete(roadMeshes.get(k));roadMeshes.delete(k);state.roads=state.roads.filter(v=>v!==r);for(let [a,b] of [[STEP,0],[-STEP,0],[0,STEP],[0,-STEP]]){let o=roads.get(key(r.x+a,r.z+b));if(o)roadVisual(o)}toast('道路を撤去した')}}refreshZones();updateUI();return}
 if(!selected){let o=state.lots.find(o=>Math.abs(x-o.x)<=o.w/2&&Math.abs(z-o.z)<=o.d/2);if(o)inspect(o);else{let r=roads.get(rkey(x,z));if(r)inspectRoad(r)}return}
 let d=defs[selected];if(d[6]==='road'){
 let b={x:snap(x),z:snap(z)};if(!roadStart){roadStart=b;roadPreviewKey='';syncRoadProgress();return}
 updateRoadSettings();const plan=roadPlan(roadStart,b),rw=roadWidth(roadSettings),c=Math.round(plan.length*defs.road[3]*rw/12);
 if(!plan.length){toast('新しく敷けるマスがありません');return}
 if(!canBuildRoad(plan)){toast('敷地と道路が重なっています');return}
 if(c>state.money){toast('資金が不足しています');return}
 for(const {v} of plan){const {x,z,type,...settings}=v;addRoad(x,z,'road',false,settings)}
 state.money-=c;roadStart=null;hovered=false;syncRoadProgress();toast(plan.length*STEP+'mの道路を整備')
}

 else {if(!currentLayout)return;const p=currentLayout;lotW=p.w;lotD=p.d;x=snapCenter(x,p.w);z=snapCenter(z,p.d);const c=cost(selected,p.w,p.d,currentFloors);if(!free(x,z,p.w,p.d)){toast('他の敷地や道路と重なっています');return}if(c>state.money){toast('資金が不足しています');return}const b=boundsOf(p);if(selected==='parkingLot'&&!parkingSpots(p).length){toast('駐車区画を指定してください');return}if(!natureType(selected)&&!b){toast('建物のマスを指定してください');return}addLot(selected,x,z,p.w,p.d,false,currentZone,b?.w||0,b?.d||0,currentFloors,{...p});state.money-=c;toast(d[0]+'を建設した')}

 refreshZones();updateUI();}
function inspectRoad(r){inspectedLot=null;$('#editlot').hidden=true;$('#inspect').hidden=false;$('#inspectname').textContent='道路';const direction=r.outDx===1?'東':r.outDx===-1?'西':r.outDz===1?'南':'北';$('#inspectdata').innerHTML='道路幅 '+roadWidth(r).toFixed(2)+'m<br>全 '+laneCount(r)+'車線<br>車線幅 '+laneWidth(r).toFixed(2)+'m<br>'+(r.oneWay?'一方通行（'+direction+'向き）':'対面通行')}
let lotActivity=new Map(),trafficBudget=streetBudget(0);
function snapshotVisits(){state.lotVisitors={...state.arrivals};state.arrivals={};state.visitorDay=state.date;}
function inspect(o){inspectedLot=o;$('#editlot').hidden=false;$('#inspect').hidden=false;$('#inspectname').textContent=defs[o.type][0];let c=validLayout(o.layout,o.w,o.d)?useCounts(o.layout):null;let txt='間口 '+o.w+'m × 奥行 '+o.d+'m<br>敷地面積 '+fmt(o.w*o.d)+'m²<br>'+(c?'建築面積 '+fmt(c.B)+'m² / '+(o.floors||defaultFloors[o.type]||1)+'階<br>緑地 '+fmt(c.G)+'m²<br>駐車場 '+fmt(c.P)+'m²（'+parkingSpots(o.layout).length+'台）<br>農地 '+fmt(c.F)+'m²<br>舗装 '+fmt(c.S)+'m²<br>':(defaultFloors[o.type]?'建物 '+(o.bw||Math.round(o.w*.7))+'m × '+(o.bd||Math.round(o.d*.69))+'m / '+(o.floors||defaultFloors[o.type])+'階<br>':''))+'道路接続 '+(closeRoad(o)?'あり':'なし');if(o.type==='parkingGarage'&&c)txt='間口 '+o.w+'m × 奥行 '+o.d+'m<br>'+garageFloors(o.floors)+'階 ・ 収容 '+fmt(garageCapacity(o.layout,o.floors))+'台<br>各階 '+parkingSpots(o.layout).length+'台（スロープ除く）<br>道路接続 '+(closeRoad(o)?'あり':'なし');if(c&&(o.type==='parkingGarage'||o.type==='parkingLot')){const garage=o.type==='parkingGarage',p=o.layout,levels=garage?garageFloors(o.floors):1;
 const info=parkingAreaBreakdown(p,levels,garage?GARAGE_RAMP_W*(p.garageTurn%2===1?p.w:p.d):0);
 txt+='<br>駐車枠 '+fmt(info.bayArea)+'m²'+(garage?'<br>スロープ '+fmt(info.rampArea)+'m²・通路ほか '+fmt(info.extraArea)+'m²':info.laneArea!=null?'<br>車路 '+fmt(info.laneArea)+'m²・余り '+fmt(info.extraArea)+'m²':'<br>枠以外 '+fmt(info.extraArea)+'m²');
 }if(defs[o.type][7])txt+='<br>指定区域 '+o.zone+'km²<br>実際の割当 '+(assignments.get(defs[o.type][8])?.counts[o.id]||0)+'km²';else if(defs[o.type][6]==='home'||defs[o.type][6]==='business'){for(let [k,[v]] of Object.entries(services))txt+='<br>'+v+'：'+(coverageFor(o,k)?'供給・管轄内':'未整備')}const parkingNow=townTrips.filter(t=>t.active&&t.parked&&t.bay?.id.startsWith(o.id+':')).length;if(c?.P||o.type==='parkingGarage')txt+='<br>駐車中 <span id="parkedNow">'+parkingNow+'</span>台';const flow=lotActivity.get(o.id)||describeLot(o);const prior=state.visitorDay==null?null:(state.lotVisitors?.[o.id]||0);if(flow.floorArea)txt+='<br>延べ床面積 '+fmt(flow.floorArea)+'m²';txt+='<dl class="lot-activity"><div><dt>住んでいる人 / 定員</dt><dd>'+fmt(flow.residents||0)+' / '+fmt(flow.residentCapacity)+'人</dd></div><div><dt>働いている人 / 定員</dt><dd>'+fmt(flow.workers||0)+' / '+fmt(flow.jobs)+'人</dd></div><div><dt>来客（'+(prior==null?'集計前':'第'+fmt(state.visitorDay)+'日')+'）</dt><dd>'+(prior==null?'未集計':fmt(prior)+'人')+'</dd></div>'+(flow.visitCapacity?'<div><dt>来客受入目安 / 日</dt><dd>'+fmt(flow.visitCapacity)+'人</dd></div>':'')+'</dl>';$('#inspectdata').innerHTML=txt}
const modal=$('#modal'),modalSec=modal.querySelector('section'),helpMarkup=modalSec.innerHTML;function bindModal(){if(window.machiInstall&&$('#installapp'))$('#installapp').hidden=false;modalSec.querySelector('.close').onclick=()=>modal.hidden=true;let start=$('#start');if(start)start.onclick=()=>modal.hidden=true;let reset=$('#reset');if(reset)reset.onclick=()=>{if(confirm('今の街を消して、最初から始めますか？')){localStorage.removeItem(SAVE);location.reload()}}}
function renderFinance(){let m=metrics();modalSec.innerHTML='<button class="close">×</button><h2>都市財政</h2><p>第 '+state.date+' 日　人口 '+fmt(m.pop)+'人 / 就業 '+fmt(m.jobs)+' / '+fmt(m.jobCapacity)+'人</p><div style="display:grid;grid-template-columns:1fr auto;gap:8px"><span>住民税</span><b>'+moneyFmt(m.resident*state.taxRate)+'</b><span>固定資産税</span><b>'+moneyFmt(m.asset*state.taxRate)+'</b><span>事業所税</span><b>'+moneyFmt(m.business*state.taxRate)+'</b><span>施設・道路維持費</span><b>−'+moneyFmt(m.maintenance)+'</b><span>日次純収支</span><b style="color:#cbefa1">'+moneyFmt(m.net)+'</b></div><p>税率倍率 <input id="tax" type="range" min="0.5" max="1.5" step=".05" value="'+state.taxRate+'"> <b id="taxval">'+Math.round(state.taxRate*100)+'%</b></p><p>ゲーム内の税収は1日ごとに入ります。現実の税制を簡略化した値です。</p><button id="collect">翌日へ進む</button>';bindModal();$('#tax').oninput=e=>{state.taxRate=+e.target.value;$('#taxval').textContent=Math.round(state.taxRate*100)+'%';save()};$('#tax').onchange=renderFinance;$('#collect').onclick=()=>{tickDay();renderFinance()};modal.hidden=false}
function tickDay(){let m=metrics();state.money+=m.net;snapshotVisits();state.occupancy=nextActivity(state.lots,describeLot,roadConnection,state.occupancy);state.date++;updateUI();if(placingLot())updatePlacementUI();toast('日次収支 '+moneyFmt(m.net))}
$('#claim').onclick=()=>{if($('#claim').disabled)return;let r=mission()[2];state.money+=r;state.mission++;state.level++;state.xp+=100;state.counts={};toast('レベル '+state.level+' にアップ！ 新しい建設施設を解放');showCatalog();updateUI()};
$$('#categories button').forEach(b=>b.onclick=()=>{category=b.dataset.cat;cancelPlacement()});
$('#rotate').onclick=rotatePlacement;$('#cancel').onclick=cancelPlacement;$('#cleardistrict').onclick=()=>{zoneMode=null;refreshZones();showCatalog()};$('#closeinspect').onclick=()=>{inspectedLot=null;$('#inspect').hidden=true;};$('#save').onclick=()=>save(false);$('#help').onclick=()=>{modalSec.innerHTML=helpMarkup;bindModal();modal.hidden=false};
const lastCamera=new T.Vector3(Infinity,Infinity,Infinity),lastQuat=new T.Quaternion();
function cam(){
 if(mode==='street'){camera.position.copy(streetPos);camera.lookAt(streetPos.x+Math.sin(heading)*50,streetPos.y+Math.sin(elev-.78)*33,streetPos.z+Math.cos(heading)*50);}
 else {camera.position.set(target.x+Math.sin(az)*Math.cos(elev)*dist,Math.sin(elev)*dist,target.z+Math.cos(az)*Math.cos(elev)*dist);camera.lookAt(target);}
 // Orbital views don't need centimetre-range depth at half a kilometre.
 const near=mode==='street'?.42:clamp(dist*.016,.5,28);
 if(Math.abs(camera.near-near)>.005){camera.near=near;camera.updateProjectionMatrix();}
 camera.updateMatrixWorld();scene.fog.density=mode==='street'?(state.rain?.00205:.00093):Math.min(state.rain?.00135:.00067,1/(dist*8));sky.position.copy(camera.position);
}
let shadowAnchorX=Infinity,shadowAnchorZ=Infinity,shadowRange=0,shadowDirty=true;
function prepareShadows(t){
 const p=mode==='street'?streetPos:target;
 const range=dist>1250?740:dist>550?460:dist>260?300:180,grid=range/6;
 const x=Math.round(p.x/grid)*grid,z=Math.round(p.z/grid)*grid;
 shadowDirty||=renderer.shadowMap.needsUpdate;
 if(firstFrameReady&&motionRecent(t)){renderer.shadowMap.needsUpdate=false;return;}
 if(range!==shadowRange||x!==shadowAnchorX||z!==shadowAnchorZ){
  shadowRange=range;shadowAnchorX=x;shadowAnchorZ=z;shadowDirty=true;
  const c=sun.shadow.camera;c.left=-range;c.right=range;c.top=range;c.bottom=-range;c.updateProjectionMatrix();
  sun.target.position.set(x,0,z);sun.position.set(x-270,286,z-135);
 }
 renderer.shadowMap.needsUpdate=shadowDirty;shadowDirty=false;
}
let composer=null,qualityEnabled=false,qualityWanted=false,qualityLoad=null;
const qualityButton=document.createElement('button');qualityButton.id='quality';qualityButton.textContent='画質';qualityButton.title='接地影・環境遮蔽の高画質表示';$('#right').append(qualityButton);
async function quality(on){
 qualityWanted=on;
 if(!on){qualityEnabled=false;qualityButton.classList.remove('active');qualityButton.textContent='画質';return;}
 if(!renderer.extensions?.has('EXT_color_buffer_float')){qualityWanted=false;toast('この端末では標準3D画質を使用します');return;}
 qualityButton.textContent='準備中';
 try{
  if(!composer){
   const [e,r,a,o]=await (qualityLoad??=Promise.all([import('./vendor/postprocessing/EffectComposer.js'),import('./vendor/postprocessing/RenderPass.js'),import('./vendor/postprocessing/GTAOPass.js'),import('./vendor/postprocessing/OutputPass.js')]));
   if(!qualityWanted)return;
   if(!composer){
    composer=new e.EffectComposer(renderer);composer.setPixelRatio(Math.min(devicePixelRatio,1));
    composer.addPass(new r.RenderPass(scene,camera));
    const ao=new a.GTAOPass(scene,camera,innerWidth,innerHeight);
    ao.updateGtaoMaterial({radius:1.55,thickness:1.1,distanceExponent:1.5,samples:8,scale:1.0});ao.blendIntensity=.42;
    composer.addPass(ao);composer.addPass(new o.OutputPass());composer.setSize(innerWidth,innerHeight);
   }
  }
  if(qualityWanted){qualityEnabled=true;qualityButton.classList.add('active');qualityButton.textContent='高画質';}
 }catch(e){qualityLoad=null;quality(false);toast('標準3D画質で表示します');}
}
qualityButton.onclick=()=>quality(!qualityWanted);
let pendingResize=0,canvasW=0,canvasH=0;
function resize(){pendingResize=0;const w=innerWidth,h=innerHeight;if(w===canvasW&&h===canvasH)return;
 canvasW=w;canvasH=h;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();if(composer)composer.setSize(w,h);if(!planner.hidden)drawPlan();
}
addEventListener('resize',()=>{if(!pendingResize)pendingResize=requestAnimationFrame(resize);});resize();
function setMode(m){mode=m;moveMode=false;$('#orbit').classList.toggle('active',m==='orbit');$('#street').classList.toggle('active',m==='street');$('#pan').classList.remove('active');$('#streetcontrols').hidden=m!=='street';if(m==='street'){restorePlacementView();streetPos.set(Math.round(target.x),1.8,Math.round(target.z)+5);heading=Math.PI;elev=.78;selected=null;roadStart=null;currentLayout=null;hovered=false;ghost.visible=false;showCatalog()}$('#hint').textContent=m==='street'?'ドラッグで見回す · 矢印で歩く':placingRoad()?'道路グリッド：始点 → 終点':'ドラッグで回転 · ピンチで拡大';}
$('#orbit').onclick=()=>setMode('orbit');$('#street').onclick=()=>setMode('street');$('#pan').onclick=()=>{if(mode!=='orbit')setMode('orbit');moveMode=!moveMode;$('#pan').classList.toggle('active',moveMode);$('#hint').textContent=moveMode?'ドラッグで地図移動':placingLot()?'敷地を指で移動 → ここに建設':placingRoad()?'道路グリッド：始点 → 終点':'ドラッグで回転 · ピンチで拡大';if(placingRoad())syncRoadProgress();if(placingLot())updatePlacementUI()};$('#plus').onclick=()=>dist=clamp(dist*.7,18,22000);$('#minus').onclick=()=>dist=clamp(dist*1.4,18,22000);$('#home').onclick=()=>{setMode('orbit');target.set(0,0,0);dist=240;elev=(placingLot()||placingRoad())?1.535:.75;az=(placingLot()||placingRoad())?0:.78};$('#sun').onclick=()=>{state.night=!state.night;lighting();updateUI()};$('#rain').onclick=()=>{state.rain=!state.rain;lighting();updateUI()};function lighting(){
 const night=state.night,rain=state.rain;
 scene.background.set(night?0x243142:rain?0x8798a3:0xaec4d1);scene.fog.color.copy(scene.background);
 hemi.color.set(night?0x99b7e5:rain?0xcbdbe5:0xc5ddff);hemi.groundColor.set(night?0x586274:0xa8aa94);
 hemi.intensity=night?.54:rain?1.07:1.05;sun.intensity=night?.23:rain?.57:2.53;
 scene.environmentIntensity=night?.27:rain?.73:.82;
 skyUniforms.night.value=weatherUniforms.dark.value=night?1:0;skyUniforms.rain.value=weatherUniforms.wet.value=rain?1:0;
 renderer.shadowMap.needsUpdate=true;sun.color.set(night?0xa2bdfa:rain?0xd6e1f4:0xffeedb);
 windowmat.emissive.set(0xf2cd88);windowmat.emissiveIntensity=night?.27:0;
 glass.emissive.set(0x97aec9);glass.emissiveIntensity=night?.10:0;
 asphalt.roughness=rain?.46:.91;asphalt.envMapIntensity=rain?.78:.21;concrete.roughness=rain?.70:.88;finishGlazing();updateLamps();
 $('#sun').textContent=night?'☾':'☀';$('#rain').textContent=rain?'雨':'晴';
}lighting();
let keys=new Set();for(let b of $$('[data-walk]')){b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);keys.add(b.dataset.walk)};b.onpointerup=b.onpointercancel=()=>keys.delete(b.dataset.walk)}
const canvas=$('#world'),ray=new T.Raycaster(),plane=new T.Plane(new T.Vector3(0,1,0),0),pt=new T.Vector3();function groundAt(cx,cy){let r=canvas.getBoundingClientRect();ray.setFromCamera(new T.Vector2((cx-r.left)/r.width*2-1,-((cy-r.top)/r.height)*2+1),camera);return ray.ray.intersectPlane(plane,pt)?pt.clone():null}

const pointers=new Map();let touchMoved=false,last=null,gesture=null,anchorBefore=null;
function mapPoint(e){return groundAt(e.clientX,e.clientY)}
canvas.addEventListener('pointerdown',e=>{
 e.preventDefault();canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,ox:e.clientX,oy:e.clientY});
 if(pointers.size===1){touchMoved=false;last=null;const v=mapPoint(e);anchorBefore={x:hover.x,z:hover.z,visible:hovered};
  if(placingLot()&&!moveMode&&e.button!==2){gesture={kind:'lot',dx:0,dz:0};if(v){if(hovered&&Math.abs(v.x-hover.x)<=currentLayout.w/2&&Math.abs(v.z-hover.z)<=currentLayout.d/2){gesture.dx=hover.x-v.x;gesture.dz=hover.z-v.z}else setPlacementAnchor(v.x,v.z)}} 
  else if(selected&&defs[selected]?.[6]==='road'&&!moveMode&&e.button!==2){gesture={kind:'road'};if(v){hover.copy(v);hovered=true}}
  else gesture={kind:'camera'};
 }else{touchMoved=true;if((gesture?.kind==='lot'||gesture?.kind==='road')&&anchorBefore){hover.set(anchorBefore.x,0,anchorBefore.z);hovered=anchorBefore.visible;if(placingLot())updatePlacementUI()}gesture={kind:'multi'};const a=[...pointers.values()];last={d:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y),x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2};}
});
canvas.addEventListener('pointermove',e=>{
 let p=pointers.get(e.pointerId);if(!p){if(!placingLot()){const v=mapPoint(e);if(v){hover.copy(v);hovered=true}}return}
 const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;if(Math.hypot(p.x-p.ox,p.y-p.oy)>4)touchMoved=true;
 if(pointers.size>=2){const a=[...pointers.values()],distance=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y),cx=(a[0].x+a[1].x)/2,cy=(a[0].y+a[1].y)/2;if(last){moveCameraGround(last.x,last.y,cx,cy,dist*last.d/Math.max(8,distance))}last={d:distance,x:cx,y:cy};gesture={kind:'multi'};return}
 if(gesture?.kind==='multi')return;
 if(gesture?.kind==='lot'){const v=mapPoint(e);if(v)setPlacementAnchor(v.x+gesture.dx,v.z+gesture.dz);return}
 if(gesture?.kind==='road'){const v=mapPoint(e);if(v){hover.copy(v);hovered=true}return}
 if(touchMoved){if(mode==='street'){heading-=dx*.008;elev=clamp(elev+dy*.006,.25,1.35)}else if(moveMode||e.buttons===2){moveCameraGround(e.clientX-dx,e.clientY-dy,e.clientX,e.clientY,dist)}else{az-=dx*.006;elev=clamp(elev+dy*.005,.3,1.53)}}
});
function moveCameraGround(x0,y0,x1,y1,newDist){
 if(mode!=='orbit'){dist=clamp(newDist,18,22000);return}
 cam();const before=groundAt(x0,y0);dist=clamp(newDist,18,22000);cam();const after=groundAt(x1,y1);
 if(before&&after){target.x=clamp(target.x+before.x-after.x,-B,B);target.z=clamp(target.z+before.z-after.z,-B,B);cam()}
}
function panCamera(dx,dy){let scale=dist*.0016;target.x=clamp(target.x+(-Math.cos(az)*dx-Math.sin(az)*dy)*scale,-B,B);target.z=clamp(target.z+(Math.sin(az)*dx-Math.cos(az)*dy)*scale,-B,B)}

canvas.addEventListener('pointerup',e=>{
 if(pointers.size===1&&gesture?.kind!=='multi'&&mode==='orbit'){
   const v=mapPoint(e);
   if(gesture?.kind==='lot'&&v)setPlacementAnchor(v.x+gesture.dx,v.z+gesture.dz);
   else if(!placingLot()&&!touchMoved&&!moveMode&&v&&e.button!==2){hover.copy(v);hovered=true;place(v.x,v.z)}
 }
 pointers.delete(e.pointerId);if(!pointers.size){gesture=null;last=null;anchorBefore=null}
});for(const ev of ['pointercancel','lostpointercapture'])canvas.addEventListener(ev,e=>{pointers.delete(e.pointerId);if(!pointers.size){gesture=null;last=null;anchorBefore=null}});
canvas.addEventListener('contextmenu',e=>e.preventDefault());canvas.addEventListener('wheel',e=>{e.preventDefault();dist=clamp(dist*Math.exp(e.deltaY*.001),18,22000)},{passive:false});
addEventListener('keydown',e=>{if(!planner.hidden){if(e.key==='Escape')closePlanner();return}if(['INPUT','TEXTAREA'].includes(document.activeElement.tagName))return;let k={w:'up',a:'left',s:'down',d:'right',ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'}[e.key];if(k){if(placingLot()&&!moveMode&&e.key.startsWith('Arrow')){nudgePlacement(k==='left'?-1:k==='right'?1:0,k==='up'?-1:k==='down'?1:0)}else keys.add(k);e.preventDefault()}if(e.key==='Escape'){if(!planner.hidden)closePlanner();else cancelPlacement()}if(e.key==='Enter'&&placingLot()&&planner.hidden)confirmPlacement()});addEventListener('keyup',e=>{let k={w:'up',a:'left',s:'down',d:'right',ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'}[e.key];if(k)keys.delete(k)});
const scaleLabel=document.createElement('div');scaleLabel.id='scale';scaleLabel.textContent='20 × 20 km / 400km²';$('#game').append(scaleLabel);
const cars=[];const carMats=[0xc7cecf,0x343e46,0xa74f42,0x5d8398,0xe2e1d7,0x505753,0x777c8c].map(c=>new T.MeshPhysicalMaterial({color:c,metalness:.50,roughness:.24,clearcoat:1,clearcoatRoughness:.11,envMapIntensity:1.2}));const wheelMat=mat(0x252728,.94),rimMat=mat(0x939b9f,.38,.65),headlamp=mat(0xe7e8d9,.13,.24),tailLamp=mat(0xa02d2b,.28,.12),carGlass=new T.MeshPhysicalMaterial({color:0x344b58,roughness:.14,metalness:.32,clearcoat:1,envMapIntensity:1.2});
function carShell(sections){let p=[],idx=[];for(let [z,w,low,hi] of sections){const r=w/2;for(let [x,y] of [[-.85,low],[-1,low+.15],[-.97,hi-.12],[-.75,hi],[.75,hi],[.97,hi-.12],[1,low+.15],[.85,low]])p.push(x*r,y,z)}for(let q=0;q<sections.length-1;q++)for(let i=0;i<8;i++){let a=q*8+i,b=q*8+(i+1)%8,c=(q+1)*8+(i+1)%8,d=(q+1)*8+i;idx.push(a,b,d,b,c,d)}for(let i=1;i<7;i++){idx.push(0,i+1,i);let a=(sections.length-1)*8;idx.push(a,a+i,a+i+1)}let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(idx);g.computeVertexNormals();return g}
const carGeo=carShell([[-2.10,1.42,.31,.68],[-1.85,1.79,.30,.88],[-1.18,1.82,.30,.99],[.82,1.82,.30,.99],[1.75,1.74,.31,.84],[2.10,1.46,.35,.71]]);
const roofShell=carShell([[-1.17,1.42,.93,.99],[-.63,1.48,.99,1.43],[.43,1.44,.99,1.47],[1.09,1.39,.93,1.03]]);
const carAssets=new Map(),bodyPaints=new Map();
function replaceVehicle(g,i){
 const name=i%5===0?'kei-car':'hatchback';let entry=carAssets.get(name);
 function apply(model){const root=model.clone(true);root.traverse(ob=>{if(!ob.isMesh)return;ob.castShadow=false;ob.receiveShadow=true;if(ob.material?.name==='Body paint'){let key=i%carMats.length;if(!bodyPaints.has(key)){const m=carMats[key].clone();bodyPaints.set(key,m)}ob.material=bodyPaints.get(key)}});g.clear();g.add(root);}
 if(!entry){entry={model:null,queue:[]};carAssets.set(name,entry);loadModel('assets/models/'+name+'.glb',r=>{entry.model=r.scene;for(const cb of entry.queue)applyAsset(()=>cb(r.scene));entry.queue=[]},()=>{entry.queue=[]});}
 if(entry.model)queueMicrotask(()=>apply(entry.model));else entry.queue.push(apply);
}
function car(i,addToScene=true){let g=new T.Group(),c=carMats[i%carMats.length],scale=i%5===0?.89:1;mesh(carGeo,c,g,0,0,0,scale,scale,scale);mesh(roofShell,carGlass,g,0,0,0,scale,scale,scale);bx(g,c,0,1.44*scale,-.10*scale,1.37*scale,.09,.98*scale);
 for(let side of [-1,1]){bx(g,c,side*.73*scale,1.22*scale,.06*scale,.055,.36,.055);bx(g,c,side*.85*scale,1.0*scale,.62*scale,.20,.12,.24);for(let z of [-1.33,1.3]){let tire=mesh(cylGeo,wheelMat,g,side*.86*scale,.36*scale,z*scale,.68*scale,.22*scale,.68*scale);tire.rotation.z=Math.PI/2;let rim=mesh(cylGeo,rimMat,g,side*.982*scale,.36*scale,z*scale,.43*scale,.045,.43*scale);rim.rotation.z=Math.PI/2}bx(g,headlamp,side*.52*scale,.73*scale,2.054*scale,.36*scale,.16,.075);bx(g,tailLamp,side*.53*scale,.73*scale,-2.06*scale,.37*scale,.14,.07)}
 bx(g,frameMat,0,.51*scale,2.082*scale,.87,.20,.065);bx(g,offWhite,0,.50*scale,-2.10*scale,.32,.13,.03);bx(g,offWhite,0,.56*scale,2.11*scale,.32,.13,.03);batch(g);g.traverse(o=>{if(o.isMesh)o.castShadow=false;});replaceVehicle(g,i);if(addToScene)scene.add(g);return {g,x:-116+i*13,z:2,dir:1,speed:4+i%3}}

// Parking occupancy is now represented by visiting vehicles, not pre-placed props.
function adjacent(r){return [[STEP,0],[-STEP,0],[0,STEP],[0,-STEP]].map(([x,z])=>roads.get(key(r.x+x,r.z+z))).filter(Boolean)}
function pickNext(a,prev,walk=false){
 const neighbors=adjacent(a).filter(b=>walk||canDrive(a,b)),options=neighbors.filter(r=>r!==prev),pool=options.length?options:neighbors;
 return pool[Math.floor(Math.random()*pool.length)]||null
}
function startTraffic(obj,i,walk=false){
 const rs=[...roads.values()].filter(r=>adjacent(r).some(b=>walk||canDrive(r,b)));if(!rs.length)return false;
 obj.from=rs[Math.floor((i*13+7)%rs.length)];obj.to=pickNext(obj.from,null,walk);obj.t=(i*.29)%1;return !!obj.to
}
function laneOffset(r,idx,walk){
 const lw=laneWidth(r),n=laneCount(r);
 if(walk)return roadWidth(r)/2-.5;
 if(r.oneWay)return (n/2-(idx%n)-.5)*lw;
 return (Math.min(Math.max(1,Math.floor(n/2)),1+idx%Math.max(1,Math.floor(n/2)))-.5)*lw
}
function moveTraffic(a,dt,walk=false){
 if(!a.from||!a.to||!roads.has(key(a.from.x,a.from.z))||!roads.has(key(a.to.x,a.to.z))||(!walk&&!canDrive(a.from,a.to))){if(!startTraffic(a,a.idx||0,walk)){a.g.visible=false;return}}
 let dx=a.to.x-a.from.x,dz=a.to.z-a.from.z,len=Math.hypot(dx,dz)||12;a.t+=a.speed*dt/len;
 if(a.t>=1){let prev=a.from;a.from=a.to;a.to=pickNext(a.from,prev,walk);if(!a.to){a.g.visible=false;a.from=null;return}a.t%=1;dx=a.to.x-a.from.x;dz=a.to.z-a.from.z;len=Math.hypot(dx,dz)||12}
 const offset=laneOffset(a.from,a.idx||0,walk),x=a.from.x+dx*a.t+dz/len*offset,z=a.from.z+dz*a.t-dx/len*offset;
 a.g.position.set(x,walk?.26:.13,z);a.g.rotation.y=Math.atan2(dx,dz);let viewpoint=mode==='street'?streetPos:target;a.g.visible=Math.hypot(x-viewpoint.x,z-viewpoint.z)<Math.min(350,dist*1.5+120)&&dist<1400;
 if(walk){let stride=Math.sin(performance.now()*.009+a.idx);a.leg1.rotation.x=stride*.37;a.leg2.rotation.x=-stride*.37}
}
function updateStreetTraffic(dt,limit){
 while(cars.length<limit){const i=cars.length,c=car(i);c.idx=i;c.speed=4.8+i%4;startTraffic(c,i);cars.push(c);}
 for(let i=0;i<cars.length;i++){if(i<limit)moveTraffic(cars[i],dt);else cars[i].g.visible=false;}
}
const skin=mat(0xc99b79),pants=[0x394451,0x2b3033,0x999286].map(x=>mat(x)),shirt=[0x99afb0,0x324c66,0xa66e57,0xd0b99d,0x6c806d].map(x=>mat(x));

const personLimb=new T.CylinderGeometry(.46,.35,1,9);
function person(i){
 let g=new T.Group(),h=1.58+(i%5)*.06,cloth=shirt[i%5],pnt=pants[i%3];
 mesh(ballGeo,skin,g,0,h-.12,.008,.100,.135,.099);mesh(ballGeo,frameMat,g,0,h-.063,-.022,.106,.093,.096);
 mesh(cylGeo,skin,g,0,h-.26,0,.12,.15,.12);mesh(ballGeo,cloth,g,0,h*.68,0,.178,h*.16,.115);mesh(ballGeo,cloth,g,0,h*.55,0,.15,.15,.119);
 let leg1=new T.Group(),leg2=new T.Group();
 for(let [sg,leg] of [[-1,leg1],[1,leg2]]){leg.position.set(sg*.085,h*.48,0);mesh(personLimb,pnt,leg,0,-h*.12,0,.176,h*.24,.176);mesh(personLimb,pnt,leg,0,-h*.35,0,.142,h*.23,.142);mesh(ballGeo,frameMat,leg,0,-h*.455,.06,.086,.07,.15);g.add(leg);
 let arm=new T.Group();arm.position.set(sg*.183,h*.75,0);arm.rotation.z=sg*.12;mesh(personLimb,cloth,arm,0,-.12,0,.124,.255,.124);mesh(personLimb,skin,arm,0,-.34,.012,.088,.24,.088);mesh(ballGeo,skin,arm,0,-.48,.025,.051,.075,.041);g.add(arm);
 }
 g.traverse(o=>{if(o.isMesh)o.castShadow=false;});scene.add(g);let p={g,leg1,leg2,idx:i+32,speed:1.1+i%4*.12};startTraffic(p,p.idx,true);return p
}
const townTrips=[], reservedBays=new Set(), activityTickets=new Map();
let tripWorldDirty=true,townAccess=[],tripRoads=new Map(),nextTripIn=.1,tripTicketDay=0,tripCycle=0;
function legacyTripLayout(o){
 let p=createLayout(o.w,o.d,'S');if(!defaultFloors[o.type])return p;
 const w=clamp(Math.round(o.bw||o.w*.7),1,p.w),d=clamp(Math.round(o.bd||o.d*.69),1,p.d);
 const x=Math.floor((p.w-w)/2),z=Math.floor((p.d-d)/2);
 return paintRect(p,{x,z},{x:x+w-1,z:z+d-1},'B');
}
function removeTrip(t){t.guy.g.visible=false;t.vehicle.g.visible=false;if(t.bay)reservedBays.delete(t.bay.id);t.active=false;t.bay=null;t.parked=false;}
function refreshTripWorld(){
 tripWorldDirty=false;for(const t of townTrips)removeTrip(t);
 tripRoads=new Map([...roads].map(([k,r])=>[k,{...r,edge:roadWidth(r)}]));
 const streets=[...tripRoads.values()];
 townAccess=state.lots.filter(o=>closeRoad(o)&&o.type!=='tree'&&o.type!=='field').map(o=>{
  const designed=validLayout(o.layout,o.w,o.d),p=designed?o.layout:legacyTripLayout(o);
  return {o,...lotAccess(o,p,streets,designed?parkingSpots(p):[])};
 });
}
const tripNeighbors=r=>adjacent(r).map(o=>tripRoads.get(key(o.x,o.z))).filter(Boolean);
function refreshTripTickets(){
 if(tripTicketDay===state.date)return;
 tripTicketDay=state.date;activityTickets.clear();
 const daily=visitsForDay(state.lots.filter(o=>defs[o.type][6]!=='parking'),lotActivity,roadConnection,state.date);
 for(const [id,row] of lotActivity)activityTickets.set(id,{visit:daily[id]||0,work:row.workers});
}
function launchTrip(t){
 refreshTripTickets();const view=mode==='street'?streetPos:target;
 const homes=townAccess.filter(a=>a.walk&&lotActivity.get(a.o.id)?.residents>0);
 const sites=townAccess.filter(a=>a.walk&&defs[a.o.type][6]!=='home'&&defs[a.o.type][6]!=='parking'&&(activityTickets.get(a.o.id)?.visit||activityTickets.get(a.o.id)?.work));
 if(!homes.length||!sites.length)return false;
 const near=(a,b)=>Math.hypot(a.o.x-b.o.x,a.o.z-b.o.z);
 sites.sort((a,b)=>Math.hypot(a.o.x-view.x,a.o.z-view.z)-Math.hypot(b.o.x-view.x,b.o.z-view.z));
 const start=tripCycle++%Math.min(sites.length,6);
 for(const dest of sites.slice(start).concat(sites.slice(0,start)).slice(0,8)){
  const tickets=activityTickets.get(dest.o.id),purpose=tickets.visit?'visit':'work';
  const froms=homes.filter(f=>roadConnection(f.o)===roadConnection(dest.o)).sort((a,b)=>near(a,dest)-near(b,dest));
  if(!froms.length)continue;
  const shift=tripCycle%Math.min(3,froms.length),from=froms[shift],walkingDistance=near(from,dest);
  let path=null,bay=null;
  if(walkingDistance>44||tripCycle%3===1){
   const parks=townAccess.filter(a=>near(a,dest)<=85&&roadConnection(a.o)===roadConnection(dest.o)).sort((a,b)=>near(a,dest)-near(b,dest));
   for(const p of parks){
    bay=p.bays.find(candidate=>!reservedBays.has(candidate.id));if(!bay)continue;
    path=tripPaths(from.walk,dest.walk,bay,tripNeighbors,canDrive);if(path)break;bay=null;
   }
  }
  if(!path){bay=null;if(walkingDistance>360)continue;path=tripPaths(from.walk,dest.walk,null,tripNeighbors,canDrive);}
  if(!path)continue;
  tickets[purpose]--;if(bay)reservedBays.add(bay.id);
  const door={path:path.out,speed:1.8,part:'walk'},inside={wait:purpose==='visit'?5:11,part:'inside'};
  t.stages=bay?[{path:path.home,speed:1.8,part:'walk'},{path:path.drive,speed:6,part:'drive'},door,inside,{path:path.back,speed:1.8,part:'walk'},{path:path.driveBack,speed:6,part:'drive'},{path:path.home.slice().reverse(),speed:1.8,part:'walk'}]:[door,inside,{path:path.back,speed:1.8,part:'walk'}];
  Object.assign(t,{active:true,bay,destination:dest.o.id,purpose,stage:0,segment:0,travel:0,parked:false,x:0,z:0});return true;
 }
 return false;
}
function makeTownTrip(i){
 const guy=person(40+i),vehicle=car(i+40);guy.g.visible=vehicle.g.visible=false;
 return {guy,vehicle,active:false,bay:null};
}
function advanceTrip(t,dt){
 const step=t.stages[t.stage];if(!step){removeTrip(t);return;}
 const car=t.vehicle.g,guy=t.guy.g;
 if(step.part==='drive')t.parked=false;
 if(t.bay&&t.stage>=2&&t.stage<=4){t.parked=true;car.position.set(t.bay.pos.x,t.bay.pos.y,t.bay.pos.z);car.rotation.y=t.parkingAngle||0;}
 const view=mode==='street'?streetPos:target, visible=(x,z)=>dist<900&&Math.hypot(x-view.x,z-view.z)<360;
 car.visible=t.parked&&visible(car.position.x,car.position.z);
 guy.visible=false;
 const next=()=>{
  if(step.part==='drive')t.parkingAngle=car.rotation.y;
  const arrivals=state.arrivals??={};
  if(t.bay&&t.stage===1){const id=t.bay.id.split(':')[0];if(+id!==t.destination)arrivals[id]=(arrivals[id]||0)+1;}
  if(t.purpose==='visit'&&t.stages[t.stage+1]?.part==='inside')arrivals[t.destination]=(arrivals[t.destination]||0)+1;
  t.stage++;t.segment=0;t.travel=0;
 };
 if(step.wait){t.travel+=dt;if(t.travel>=step.wait)next();return;}
 let remaining=dt*step.speed;
 while(remaining>=0){
  const a=step.path[t.segment],b=step.path[t.segment+1];if(!a||!b){
   if(a){
    const obj=step.part==='drive'?car:guy;
    obj.position.set(a.x,a.y,a.z);
   }
   next();return;
  }
  const len=Math.hypot(b.x-a.x,b.y-a.y,b.z-a.z);
  if(t.travel+remaining>=len){remaining-=len-t.travel;t.segment++;t.travel=0;continue;}
  t.travel+=remaining;const k=t.travel/len,obj=step.part==='drive'?car:guy;
  obj.position.set(a.x+(b.x-a.x)*k,a.y+(b.y-a.y)*k,a.z+(b.z-a.z)*k);
  obj.rotation.y=Math.atan2(b.x-a.x,b.z-a.z);obj.visible=visible(obj.position.x,obj.position.z);
  if(obj===guy){const stride=Math.sin(performance.now()*.009+t.guy.idx)*.47;t.guy.leg1.rotation.x=stride;t.guy.leg2.rotation.x=-stride;}
  return;
 }
}
function showTownTrips(dt,budget){
 if(tripWorldDirty)refreshTripWorld();
 nextTripIn-=dt;
 if(nextTripIn<=0){
  const active=townTrips.reduce((n,t)=>n+Number(t.active),0);
  let free=townTrips.find(t=>!t.active);
  if(!free&&active<budget.trips){free=makeTownTrip(townTrips.length);townTrips.push(free);}
  nextTripIn=active<budget.trips&&free&&launchTrip(free)?budget.interval:2.8;
 }
 for(const t of townTrips)if(t.active)advanceTrip(t,dt);
 if(inspectedLot&&$('#parkedNow'))$('#parkedNow').textContent=townTrips.filter(t=>t.active&&t.parked&&t.bay?.id.startsWith(inspectedLot.id+':')).length;
}
// A single instanced contact-shadow pass grounds moving people and cars.
const trafficShadeGeometry=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2);
const trafficShadeMaterial=new T.MeshBasicMaterial({map:shadowDecal.map,color:0x1a2128,transparent:true,opacity:.52,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
const trafficShade=new T.InstancedMesh(trafficShadeGeometry,trafficShadeMaterial,82),shadePose=new T.Object3D();
trafficShade.instanceMatrix.setUsage(T.DynamicDrawUsage);trafficShade.frustumCulled=false;trafficShade.count=0;scene.add(trafficShade);
function updateTrafficShade(){
 let n=0;
 if(dist<480){
  const write=(obj,w,d)=>{
   if(!obj.visible||n>=82)return;
   const {x,y,z}=obj.position;
   shadePose.position.set(x,y+.024,z);shadePose.rotation.y=obj.rotation.y;
   shadePose.scale.set(w,1,d);shadePose.updateMatrix();trafficShade.setMatrixAt(n++,shadePose.matrix);
  };
  for(const c of cars)write(c.g,2.9,5.2);
  for(const t of townTrips)if(t.active){write(t.guy.g,.84,.76);write(t.vehicle.g,2.9,5.2);}
 }
 trafficShade.count=n;if(n)trafficShade.instanceMatrix.needsUpdate=true;
}
const animals=[],furMats=[mat(0x8a795c),mat(0x69615a),mat(0xc3ab81)],birdMat=mat(0x393d3a);for(let i=0;i<10;i++){let g=new T.Group(),cat=i<5,sc=cat?.35:1.15,m=furMats[i%3];mesh(ballGeo,m,g,0,sc*.65,0,sc*.38,sc*.35,sc*.75);mesh(ballGeo,m,g,0,sc*.93,sc*.64,sc*.27,sc*.32,sc*.30);for(let a of [-1,1])for(let b of [-1,1])bx(g,m,a*sc*.22,sc*.31,b*sc*.42,sc*.13,sc*.62,sc*.13);bx(g,m,0,sc*.72,-sc*.83,.10,.12,sc*.55);g.traverse(o=>{if(o.isMesh)o.castShadow=false;});scene.add(g);let x=cat?(i*21-60):-195-(i-5)*17,z=cat?30+i*7:60+Math.sin(i)*80;animals.push({g,x,z,cat,phase:i*2.5})}
const birds=[];for(let i=0;i<13;i++){let g=new T.Group();mesh(ballGeo,birdMat,g,0,0,0,.10,.12,.25);let left=bx(g,birdMat,-.24,0,0,.45,.03,.20),right=bx(g,birdMat,.24,0,0,.45,.03,.20);g.traverse(o=>{if(o.isMesh)o.castShadow=false;});scene.add(g);birds.push({g,left,right,i})}
let rainG=new T.BufferGeometry(),rainArr=new Float32Array(900*2*3);rainG.setAttribute('position',new T.BufferAttribute(rainArr,3));let rainLines=new T.LineSegments(rainG,new T.LineBasicMaterial({color:0xc5ddea,transparent:true,opacity:.45}));scene.add(rainLines);
let time=performance.now(),dayTime=0,frame=0;function animate(t){requestAnimationFrame(animate);let dt=Math.min(.05,(t-time)/1000);time=t;dayTime+=dt;if(dayTime>90){dayTime=0;tickDay()}
 if(mode==='street'&&keys.size){let mx=0,mz=0;if(keys.has('up')){mx+=Math.sin(heading);mz+=Math.cos(heading)}if(keys.has('down')){mx-=Math.sin(heading);mz-=Math.cos(heading)}if(keys.has('left')){mx-=Math.cos(heading);mz+=Math.sin(heading)}if(keys.has('right')){mx+=Math.cos(heading);mz-=Math.sin(heading)}streetPos.x+=mx*dt*8;streetPos.z+=mz*dt*8}else if(mode==='orbit'&&keys.size){if(keys.has('up'))panCamera(0,dt*180);if(keys.has('down'))panCamera(0,-dt*180);if(keys.has('left'))panCamera(dt*180,0);if(keys.has('right'))panCamera(-dt*180,0)}
 updateStreetTraffic(dt,trafficBudget.cars);showTownTrips(dt,trafficBudget);updateTrafficShade();if(frame%6===0)updateLamps();for(let a of animals){let u=t*.00025+a.phase;let x=a.x+Math.sin(u)*12,z=a.z+Math.cos(u*.8)*10;a.g.position.set(x,.12,z);a.g.rotation.y=u+Math.PI/2;a.g.visible=dist<900&&Math.hypot(x-target.x,z-target.z)<650}for(let b of birds){let u=t*.0003+b.i*.56;b.g.position.set(Math.cos(u)*100+b.i*9,20+Math.sin(u*1.8)*5+b.i*.5,Math.sin(u)*130);b.g.rotation.y=-u;b.left.rotation.z=Math.sin(t*.014+b.i)*.6;b.right.rotation.z=-b.left.rotation.z;b.g.visible=dist<1200}
 refreshRoadPreview();
 rainLines.visible=state.rain;if(state.rain){let p=mode==='street'?streetPos:target;for(let i=0;i<900;i++){let offset=i*6;let x=p.x+Math.sin(i*17.23)*170,z=p.z+Math.cos(i*11.13)*170,y=((i*2.79-t*.045)%115+115)%115;rainArr[offset]=x;rainArr[offset+1]=y;rainArr[offset+2]=z;rainArr[offset+3]=x+.35;rainArr[offset+4]=y-2;rainArr[offset+5]=z+.2}rainG.attributes.position.needsUpdate=true}
 waterTime.value=t*.001;streamMat.normalMap.offset.x=(t*.000007)%1;streamMat.normalMap.offset.y=(t*.000011)%1;
 if(frame%30===0)scaleLabel.textContent='20 × 20 km｜表示幅 約 '+(dist<1400?Math.round(dist*1.35)+' m':(dist*1.35/1000).toFixed(1)+' km');
 updateWorldGrid();cam();
 if(camera.position.distanceToSquared(lastCamera)>.00002||1-Math.abs(lastQuat.dot(camera.quaternion))>.00000002)lastCameraMotion=t;
 lastCamera.copy(camera.position);lastQuat.copy(camera.quaternion);
 prepareShadows(t);
 if(qualityEnabled&&composer){try{composer.render();}catch(e){quality(false);renderer.setRenderTarget(null);renderer.render(scene,camera);}}else renderer.render(scene,camera);
 if(!firstFrameReady){firstFrameReady=true;performance.mark('machi-first-frame');$('#loading').hidden=true;loadEnvironment();}
 frame++;pumpAssets(t);
}

refreshZones();showCatalog();updateUI();bindModal();requestAnimationFrame(animate);

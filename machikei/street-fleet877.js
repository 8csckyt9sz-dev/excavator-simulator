/* Real-metre road vehicle renderer. Gameplay owns the root object, route,
 * dimensions, parking assignment and brake state. Rendering alone selects
 * near / far / proxy geometry, with shared batched meshes for distant cars.
 * Original glTF vehicle meshes and textures: tevy.dev, CC0-1.0; exact source
 * hashes in assets/fleet877/SOURCES.md. No branded or commercial-game assets. */
import * as T from './vendor/three.module.js';

export const FLEET_ASSETS877=Object.freeze({
 'compact-suv':'suv','city-hatch':'hatchback','wagon':'estate-car',
 'utility-pickup':'pickup-truck','saloon':'family-sedan','city-van':'delivery-van','kei-van':'kei-van'
});
export function lod877(pixels,previous,nearBudget=true){
 if(nearBudget&&(pixels>=34||previous==='near'&&pixels>=25))return 'near';
 if(pixels>=21||previous==='mid'&&pixels>=17)return 'mid';
 if(pixels>=9||previous==='far'&&pixels>=6.5)return 'far';
 return 'proxy';
}
function materialClass(m){
 const n=(m.name||'').toLowerCase();
 if(n.startsWith('paint'))return 'paint';
 if(n==='glass'||n.includes('windscreen'))return 'glass';
 if(/light_front|projector|^lens$/.test(n))return 'front';
 if(/light_rear|lamp_red|lens_red/.test(n))return 'rear';
 if(/tire|tyre/.test(n))return 'tire';
 if(/trim|panel_gap|rim_paint|rack|belt/.test(n))return 'trim';
 if(/chrome|reflector|rim_machined|brake_disc|lamp_housing/.test(n))return 'metal';
 if(/plate/.test(n))return 'plate';
 if(/amber/.test(n))return 'amber';
 return n;
}
function wheelNode(o){for(let p=o;p;p=p.parent)if(/^wheel_(FL|FR|RL|RR)$/.test(p.name))return p;return null;}
function merge877(gs){
 const out=new T.BufferGeometry(),p=[],n=[],u=[],u1=[],ix=[];let base=0;
 const uv=gs.some(g=>g.hasAttribute('uv')),uv1=gs.some(g=>g.hasAttribute('uv1')||g.hasAttribute('uv2'));
 for(const g of gs){const pos=g.attributes.position,nor=g.attributes.normal,t=g.attributes.uv,t1=g.attributes.uv1||g.attributes.uv2,index=g.index;
  for(let j=0;j<pos.count;j++){p.push(pos.getX(j),pos.getY(j),pos.getZ(j));n.push(nor?.getX(j)||0,nor?.getY(j)||0,nor?.getZ(j)||0);
   if(uv)u.push(t?.getX(j)||0,t?.getY(j)||0);if(uv1)u1.push(t1?t1.getX(j):(t?.getX(j)||0),t1?t1.getY(j):(t?.getY(j)||0));}
  for(let j=0;j<(index?.count||pos.count);j++)ix.push(base+(index?index.getX(j):j));base+=pos.count;
 }
 out.setAttribute('position',new T.Float32BufferAttribute(p,3));out.setAttribute('normal',new T.Float32BufferAttribute(n,3));
 if(uv)out.setAttribute('uv',new T.Float32BufferAttribute(u,2));if(uv1)out.setAttribute('uv1',new T.Float32BufferAttribute(u1,2));
 out.setIndex(ix);out.computeBoundingBox();out.computeBoundingSphere();return out;
}
function normalize877(sc,s,lod){
 sc.updateMatrixWorld(true);const box=new T.Box3().setFromObject(sc),size=box.getSize(new T.Vector3()),center=box.getCenter(new T.Vector3());
 if(box.isEmpty()||size.z<2||size.z>8||size.x<1||size.x>3)throw Error('invalid vehicle geometry');
 const matrix=new T.Matrix4().makeScale((s.W+.10)/size.x,s.H/size.y,s.L/size.z).multiply(new T.Matrix4().makeTranslation(-center.x,-box.min.y,-center.z));
 const buckets=new Map(),wheels=new Map();
 function add(part,source,kind,geo,keyMaterial=source.uuid){let k=part+':'+keyMaterial;if(!buckets.has(k))buckets.set(k,{part,source,kind,geos:[]});buckets.get(k).geos.push(geo)}
 sc.traverse(o=>{
  if(!o.isMesh||!o.geometry?.attributes?.position||Array.isArray(o.material))return;
  const source=o.material,kind=materialClass(source),name=o.name.toLowerCase();
  if(/interior|leather|^seat$|^screen$|^fabric$/.test(kind)||/steering_wheel|interior/.test(name))return;
  const wheel=lod==='near'?wheelNode(o):null,part=wheel?wheel.name:'body';let g=o.geometry.clone();
  const transform=new T.Matrix4().multiplyMatrices(matrix,o.matrixWorld);g.applyMatrix4(transform);
  if(transform.determinant()<0&&g.index){let i=g.index;for(let n=0;n<i.count;n+=3){let a=i.getX(n+1);i.setX(n+1,i.getX(n+2));i.setX(n+2,a)}}
  if(wheel){let p=wheel.getWorldPosition(new T.Vector3()).applyMatrix4(matrix);wheels.set(part,p);g.translate(-p.x,-p.y,-p.z)}
  // The sedan far mesh labels lamp housings, but not its front light skin.
  // Split actual front-facing housing triangles from the rear.
  if(lod!=='near'&&s.name==='saloon'&&/lamp_housing/.test(source.name||'')){
   const front=[],back=[],idx=g.index,p=g.attributes.position;for(let i=0;i<(idx?.count||p.count);i+=3){let a=idx?idx.getX(i):i,b=idx?idx.getX(i+1):i+1,c=idx?idx.getX(i+2):i+2;((p.getZ(a)+p.getZ(b)+p.getZ(c))/3>0?front:back).push(a,b,c)}
   if(front.length){let f=g.clone();f.setIndex(front);add(part,source,'front',f,'front-housing')}
   if(!back.length){g.dispose();return}g.setIndex(back);
  }
  const plain=lod!=='near'&&!source.map&&!source.normalMap&&!source.aoMap;
  add(part,source,kind,g,plain?kind:source.uuid);
 });
 const parts=[];for(const a of buckets.values()){let geo=merge877(a.geos);a.geos.forEach(g=>g.dispose());parts.push({part:a.part,source:a.source,kind:a.kind,geometry:geo})}
 if(!parts.length)throw Error('vehicle mesh empty');
 return {parts,wheels,style:s,lod,materials:new Map()};
}
function configureMaterial(source,kind,color,light,reflect){
 let m=source.clone();if(m.isMeshPhysicalMaterial)m.transmission=0;
 if(kind==='paint'){m.color.copy(color);m.metalness=.43;m.roughness=.185;if(m.isMeshPhysicalMaterial){m.clearcoat=.96;m.clearcoatRoughness=.14}m.envMapIntensity=1.95;if(reflect)reflect(m,.68);}
 else if(kind==='glass'){m.color.set(0x536e7c);m.opacity=1;m.transparent=false;m.depthWrite=true;m.roughness=.105;m.metalness=.48;if(m.isMeshPhysicalMaterial){m.clearcoat=.91;m.clearcoatRoughness=.14}m.envMapIntensity=1.62;if(reflect)reflect(m,.23);}
 else if(kind==='front'){m.emissive.set(light==='on'?0xece6c6:0x111210);m.emissiveIntensity=light==='on'?1.65:.03;}
 else if(kind==='rear'){m.emissive.set(light==='brake'?0xff3420:light==='on'?0xc72b22:0x310907);m.emissiveIntensity=light==='brake'?1.22:light==='on'?.58:.06;}
 return m;
}
function mat877(asset,part,color,paintKey,light,reflect){
 const key=part.source.uuid+':'+part.kind+':'+(part.kind==='paint'?paintKey:'')+':'+(['rear','front'].includes(part.kind)?light:'');
 if(!asset.materials.has(key))asset.materials.set(key,configureMaterial(part.source,part.kind,color,light,reflect));
 return asset.materials.get(key);
}
export class StreetFleet877{
 constructor({scene,mobile=true,reflect}){
  this.scene=scene;this.mobile=mobile;this.reflect=reflect;this.entries=new Map();this.assets=new Map();this.loading=new Set();this.jobs=[];this.running=0;this.batch=new Map();this.last=0;this.loader=null;this.headlights=null;this.tmp=new T.Object3D();this.frustum=new T.Frustum();this.projection=new T.Matrix4();this.sphere=new T.Sphere();
 }
 ready(s){const id=FLEET_ASSETS877[s.name];return !!(this.assets.get(id+':far')||this.assets.get(id+':proxy'));}
 register(g,slot,s,color,paintKey){
  const id=FLEET_ASSETS877[s.name];if(!id)return;
  const r={g,slot,s,id,color:color.clone(),paintKey,current:'fallback',nearGroup:null,spin:0,last:g.position.clone(),stamp:0};
  this.entries.set(g,r);g.userData.visual877={current:'fallback',id};this.request(r,'far');this.request(r,'proxy');
 }
 request(r,lod){
  const key=r.id+':'+lod;if(this.assets.has(key)||this.loading.has(key))return;
  this.loading.add(key);let task={r,lod,key};
  // Visible far assets precede near and proxy requests. Independent of
  // background props in the city loader, so cars don't stay boxes.
  if(lod==='far'||lod==='mid')this.jobs.unshift(task);else this.jobs.push(task);this.pump();
 }
 pump(){
  while(this.running<2&&this.jobs.length){let {r,lod,key}=this.jobs.shift();this.running++;
   (async()=>{try{const loader=await(this.loader??=import('./vendor/GLTFLoader.js').then(({GLTFLoader})=>new GLTFLoader()));
    const file=await loader.loadAsync('./assets/fleet877/'+r.id+'-'+lod+'.glb');this.assets.set(key,normalize877(file.scene,r.s,lod));
   }catch(e){console.warn('Fleet visual '+key+' failed; safe fallback retained',e.message);this.assets.set(key,null)}
   finally{this.running--;this.loading.delete(key);this.pump()}
   })();
  }
 }
 material(r,a,p,night,parked){const lamp=p.kind==='rear'&&r.g.userData.braking877&&!parked?'brake':night&&!parked?'on':'off';return mat877(a,p,r.color,r.paintKey,lamp,this.reflect)}
 putBatch(part,mat,matrix,color){
  const key=part.geometry.uuid+':'+mat.uuid;let b=this.batch.get(key);
  if(!b){b={geometry:part.geometry,material:mat,mesh:null,matrices:[],colors:[]};this.batch.set(key,b)}
  b.matrices.push(matrix);if(color)b.colors.push(color);
 }
 flushBatch(){
  for(const b of this.batch.values()){
   const n=b.matrices.length;
   if(n&&(!b.mesh||b.mesh.instanceMatrix.count<n)){
    const size=Math.max(8,2**Math.ceil(Math.log2(n)));if(b.mesh){this.scene.remove(b.mesh);b.mesh.dispose()}
    const mesh=new T.InstancedMesh(b.geometry,b.material,size);mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);mesh.count=0;mesh.frustumCulled=false;mesh.receiveShadow=true;mesh.castShadow=false;this.scene.add(mesh);b.mesh=mesh;
   }
   if(b.mesh){for(let i=0;i<n;i++){b.mesh.setMatrixAt(i,b.matrices[i]);if(b.colors[i])b.mesh.setColorAt(i,b.colors[i])}if(b.mesh.instanceColor&&n)b.mesh.instanceColor.needsUpdate=true;b.mesh.count=n;b.mesh.visible=n>0;if(n)b.mesh.instanceMatrix.needsUpdate=true}
   b.matrices.length=0;b.colors.length=0;
  }
 }
 near(r,a,night,parked){
  if(!r.nearGroup){
   const group=new T.Group(),wheels=new Map(),meshes=[];
   for(const part of a.parts){let parent=group;if(part.part!=='body'){if(!wheels.has(part.part)){const q=new T.Group();q.position.copy(a.wheels.get(part.part));wheels.set(part.part,q);group.add(q)}parent=wheels.get(part.part)}
    const mesh=new T.Mesh(part.geometry,this.material(r,a,part,night,parked));mesh.receiveShadow=true;mesh.castShadow=false;parent.add(mesh);meshes.push({mesh,part})}
   r.slot.clear();r.slot.add(group);r.nearGroup={group,wheels,meshes};
  }
  r.slot.visible=true;r.slot.name='fleet877-near';
  for(const {mesh,part} of r.nearGroup.meshes)if(part.kind==='front'||part.kind==='rear')mesh.material=this.material(r,a,part,night,parked);
  for(const wheel of r.nearGroup.wheels.values())wheel.rotation.x=r.spin;
 }
 createLights(){
  if(this.headlights)return;const cv=document.createElement('canvas');cv.width=128;cv.height=256;let c=cv.getContext('2d');
  // Two expanding low-beam lobes. The near end is the top of the
  // texture (local -Z), radiance falls toward the far end; all four
  // edges reach zero so the projected beam has no rectangular border.
  const img=c.createImageData(128,256);
  for(let y=0;y<256;y++)for(let x=0;x<128;x++){
   const z=y/255,u=(x-63.5)/63.5,spread=.12+z*.36,offset=.35*(1-z*.48);
   const lobe=a=>Math.exp(-.5*(a/spread)**2);
   const edge=Math.max(0,1-Math.abs(u))**.62;
   const fore=Math.min(1,z/.075)*(1-z)**1.65;
   const alpha=Math.min(1,(lobe(u-offset)+lobe(u+offset))*.62*edge*fore);
   const i=(y*128+x)*4;img.data[i]=249;img.data[i+1]=244;img.data[i+2]=222;img.data[i+3]=Math.round(alpha*255);
  }
  c.putImageData(img,0,0);
  let tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;let m=new T.MeshBasicMaterial({map:tex,transparent:true,opacity:.55,depthWrite:false,blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor});
  const h=new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),m,48);h.instanceMatrix.setUsage(T.DynamicDrawUsage);h.frustumCulled=false;h.count=0;h.renderOrder=13;this.scene.add(h);this.headlights=h;
 }
 update(camera,height,night,parked=new Set(),time=performance.now(),economy=true){
  camera.updateMatrixWorld();this.frustum.setFromProjectionMatrix(this.projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
  const visible=[],fov=T.MathUtils.degToRad(camera.fov||45),factor=height/(2*Math.tan(fov/2));
  for(const [g,r] of this.entries){
   if(!g.parent){this.entries.delete(g);continue}
   const d=g.position.distanceTo(camera.position),pixel=r.s.L*factor/Math.max(1,d);
   const dx=g.position.x-r.last.x,dz=g.position.z-r.last.z,step=Math.hypot(dx,dz);
   if(step<16&&step>.001){const sign=Math.sign(dx*Math.sin(g.rotation.y)+dz*Math.cos(g.rotation.y));r.spin=(r.spin+step*sign/(r.s.wheel||.32))%(Math.PI*2)}
   else if(step>=16)r.spin=0;r.last.copy(g.position);
   if(!g.visible){if(r.nearGroup&&time-r.stamp>12000){r.slot.clear();r.nearGroup=null}continue}
   this.sphere.center.copy(g.position);this.sphere.center.y+=r.s.H*.5;this.sphere.radius=r.s.L*.7;
   if(!this.frustum.intersectsSphere(this.sphere)){r.slot.visible=false;continue;}
   if(r.current==='fallback')r.slot.visible=true;visible.push({r,d,pixel});
  }
  visible.sort((a,b)=>b.pixel-a.pixel);let nearBudget=this.mobile?(economy?8:14):20,head=0;
  if(night)this.createLights();
  for(const v of visible){
   const {r,pixel}=v,g=r.g,p=parked.has(g),desired=lod877(pixel,r.current,nearBudget>0);
   if(desired==='near'){nearBudget--;this.request(r,'near');this.request(r,'mid')}
   if(desired==='mid')this.request(r,'mid');
   const asset=this.assets.get(r.id+':'+desired)||(desired==='near'?this.assets.get(r.id+':mid'):null)||this.assets.get(r.id+':far')||this.assets.get(r.id+':proxy');
   if(asset){
    const lod=asset.lod;
    if(r.current==='fallback'){r.slot.clear();g.userData.brakeLights692=[];}
    if(lod==='near'){this.near(r,asset,night,p);r.stamp=time;}
    else{r.slot.visible=false;r.slot.name='fleet877-'+lod;g.updateMatrixWorld(true);
     for(const part of asset.parts){const paint=part.kind==='paint';const m=paint?mat877(asset,part,new T.Color(0xffffff),'batch','off',this.reflect):this.material(r,asset,part,night,p);this.putBatch(part,m,g.matrixWorld,paint?r.color:null);}
     if(r.nearGroup&&time-r.stamp>12000){r.slot.clear();r.nearGroup=null}
    }
    r.current=lod;g.userData.visual877.current=lod;
   }
   if(night&&!p&&pixel>13&&head<48){
    const a=g.rotation.y,z=r.s.L*.5+2.65,pitch=g.rotation.x;this.tmp.position.set(g.position.x+Math.sin(a)*z,Math.max(.198,g.position.y-Math.sin(pitch)*z+.024),g.position.z+Math.cos(a)*z);this.tmp.rotation.set(pitch,a,0,'YXZ');this.tmp.scale.set(3.7,1,5.4);this.tmp.updateMatrix();this.headlights.setMatrixAt(head++,this.tmp.matrix);
   }
  }
  this.flushBatch();if(this.headlights){this.headlights.count=head;this.headlights.visible=head>0;if(head)this.headlights.instanceMatrix.needsUpdate=true;}
 }
 stats(){return {loaded:[...this.assets].filter(([,v])=>v).map(([k,v])=>({key:k,parts:v.parts.length,triangles:v.parts.reduce((n,p)=>n+p.geometry.index.count/3,0)})),pending:this.jobs.length+this.running,instances:[...this.batch.values()].reduce((n,b)=>n+(b.mesh?.count||0),0),near:[...this.entries.values()].filter(r=>r.current==='near'&&r.g.visible&&r.slot.visible).length,drawBatches:[...this.batch.values()].filter(b=>b.mesh?.visible).length,headlights:this.headlights?.count||0}}
}

import {measurePath830,sampleHighwayPath830,highwayWidth830,RAMP_WIDTH830} from './highway-network.js';
export function createHighwayVisual830(T,net,canSupport=()=>true){
 const root=new T.Group();root.name='expressway-network';
 const mats={deck:new T.MeshStandardMaterial({color:0x858680,roughness:.96}),road:new T.MeshStandardMaterial({color:0x383b3d,roughness:.97}),rail:new T.MeshStandardMaterial({color:0xb9bcba,roughness:.8}),line:new T.MeshStandardMaterial({color:0xf4eee0,roughness:.84}),green:new T.MeshStandardMaterial({color:0x166552})};
 const verts=new Map();
 function tri(mat,a,b,c){let v=verts.get(mat);if(!v)verts.set(mat,v=[]);v.push(...a,...b,...c);}
 function section(p,t,x,y){return [p.x+t.z*x,p.y+y,p.z-t.x*x]}
 function strip(path,left,right,y,material,bottom=null){
  for(let i=1;i<path.length;i++){
   let a=path[i-1],b=path[i],pa=path[Math.max(0,i-2)],pb=path[Math.min(path.length-1,i+1)];
   const u=(x,z)=>{let l=Math.hypot(x,z)||1;return{x:x/l,z:z/l}};
   let t=u(b.x-pa.x,b.z-pa.z),s=u(pb.x-a.x,pb.z-a.z);
   let l=section(a,t,left,y),r=section(a,t,right,y),L=section(b,s,left,y),R=section(b,s,right,y);
   tri(material,l,r,L);tri(material,r,R,L);
   if(bottom!==null){let lb=section(a,t,left,bottom),rb=section(a,t,right,bottom),Lb=section(b,s,left,bottom),Rb=section(b,s,right,bottom);tri(material,l,lb,L);tri(material,L,lb,Lb);tri(material,r,R,rb);tri(material,rb,R,Rb);tri(material,lb,rb,Lb);tri(material,rb,Rb,Lb);}
  }
 }
 function range(m,a,b){a=Math.max(0,a);b=Math.min(m.length,b);if(b<=a)return [];return [sampleHighwayPath830(m,a),...m.path.filter((p,i)=>m.at[i]>a&&m.at[i]<b),sampleHighwayPath830(m,b)];}
 function pillar(p,width){
  if(p.y<3.4||!canSupport(p.x,p.z,3.2,3.2))return;
  const col=new T.Mesh(new T.BoxGeometry(2.25,p.y-1,2.25),mats.deck);col.position.set(p.x,(p.y-1)/2,p.z);col.castShadow=col.receiveShadow=true;root.add(col);
  const cap=new T.Mesh(new T.BoxGeometry(width*.68,.7,2.4),mats.deck);cap.position.set(p.x,p.y-1.25,p.z);cap.rotation.y=p.heading-Math.PI/2;cap.castShadow=cap.receiveShadow=true;root.add(cap);
 }
 function board(p,dir){
  const c=document.createElement('canvas');c.width=256;c.height=96;const ctx=c.getContext('2d');ctx.fillStyle='#166552';ctx.fillRect(0,0,256,96);ctx.strokeStyle='#fff';ctx.lineWidth=5;ctx.strokeRect(5,5,246,86);ctx.font='bold 42px sans-serif';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('IC  ↗',128,62);
  const texture=new T.CanvasTexture(c);texture.colorSpace=T.SRGBColorSpace;
  const sign=new T.Mesh(new T.PlaneGeometry(4.5,1.7),new T.MeshStandardMaterial({map:texture,side:T.DoubleSide}));sign.position.set(p.x,p.y+4.5,p.z);sign.rotation.y=p.heading+(dir<0?Math.PI:0);root.add(sign);
  const pole=new T.Mesh(new T.BoxGeometry(.18,4.5,.18),mats.rail);pole.position.set(p.x,p.y+2.25,p.z);root.add(pole);
 }
 for(const s of net.segments){
  const m=measurePath830(s.path),w=highwayWidth830(s.lanes),half=w/2;
  strip(s.path,-half,half,-.06,mats.deck,-1.2);strip(s.path,-half+.28,half-.28,0,mats.road);
  strip(s.path,-.46,.46,.76,mats.deck,0);
  for(const side of [-1,1]){
   const gaps=net.ramps.filter(r=>r.segmentId===s.id&&r.dir===side).map(r=>[Math.min(r.entryAt,r.exitAt)-42,Math.max(r.entryAt,r.exitAt)+42]).sort((a,b)=>a[0]-b[0]);
   let start=0;
   const rail=(a,b)=>{const r=range(m,a,b);if(r.length<2)return;strip(r,side*half-.2,side*half+.2,.7,mats.rail,0);strip(r,side*(half-.8)-.08,side*(half-.8)+.08,.024,mats.line);};
   for(const [a,b] of gaps){rail(start,a);start=Math.max(start,b);}rail(start,m.length);
   for(let lane=1;lane<s.lanes/2;lane++){const off=side*(1+lane*3.5);for(let a=1;a<m.length;a+=18){const r=range(m,a,a+8);strip(r,off-.075,off+.075,.025,mats.line);}}
  }
  for(let a=16;a<m.length;a+=32)pillar(sampleHighwayPath830(m,a),w);
 }
 for(const r of net.ramps){
  for(const [path,entry] of [[r.entry,true],[r.exit,false]]){
   const m=measurePath830(path),w=RAMP_WIDTH830,half=w/2;
   strip(path,-half,half,-.025,mats.deck,-.74);strip(path,-half+.12,half-.12,.012,mats.road);
   for(const side of [-1,1]){let a=entry?0:24,b=entry?m.length-24:m.length;const q=range(m,a,b);strip(q,side*half-.12,side*half+.12,.48,mats.rail,0);strip(q,side*(half-.38)-.06,side*(half-.38)+.06,.03,mats.line);}
   for(let a=18;a<m.length-15;a+=32)pillar(sampleHighwayPath830(m,a),w);
  }
  if(typeof document!=='undefined'){const m=measurePath830(r.exit),p=sampleHighwayPath830(m,20);board(p,r.dir);}
 }
 for(const [material,arr] of verts){if(!arr.length)continue;const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(arr,3));geo.computeVertexNormals();const mesh=new T.Mesh(geo,material);mesh.receiveShadow=true;mesh.castShadow=material!==mats.line&&material!==mats.road;root.add(mesh);}
 return root;
}

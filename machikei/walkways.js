export const WALK_STEP=5;
const H=WALK_STEP/2;
export const walkSnap=n=>Math.floor(n/WALK_STEP)*WALK_STEP+H;
export const walkKey=(x,z)=>x+','+z;
export const walkBounds=t=>({x:t.x,z:t.z,w:WALK_STEP,d:WALK_STEP});
const offsets=[[WALK_STEP,0],[-WALK_STEP,0],[0,WALK_STEP],[0,-WALK_STEP]];
export function planWalk(a,b,tiles){
 const axis=Math.abs(b.x-a.x)>=Math.abs(b.z-a.z)?'x':'z',d=Math.sign(b[axis]-a[axis])*WALK_STEP,n=Math.min(4000,Math.round(Math.abs(b[axis]-a[axis])/WALK_STEP)),additions=[];
 for(let i=0;i<=n;i++){const t={x:a.x,z:a.z,axis};t[axis]+=i*d;if(!tiles.has(walkKey(t.x,t.z)))additions.push(t);}
 return {end:{...a,[axis]:a[axis]+n*d},additions};
}
export function maxTwoLanes(additions,tiles){
 const lookup=new Map(additions.map(t=>[walkKey(t.x,t.z),t])),get=(x,z)=>lookup.get(walkKey(x,z))||tiles.get(walkKey(x,z));
 for(const t of additions){const dx=t.axis==='z'?WALK_STEP:0,dz=t.axis==='x'?WALK_STEP:0;let n=1;
  for(const k of [-1,1])for(let i=1;i<=2;i++){if(get(t.x+dx*k*i,t.z+dz*k*i)?.axis!==t.axis)break;if(++n>2)return false;}
 }
 return true;
}
export function walkGraph(tiles,roads,roadBounds,step,clear=()=>true){
 const links=new Map([...tiles.keys()].map(k=>[k,[]])), connectors=[], joints=new Map();
 const buckets=new Map(),span=24;
 const bin=(x,z)=>walkKey(Math.floor(x/span),Math.floor(z/span));
 for(const [k,r] of roads){const id=bin(r.x,r.z);if(!buckets.has(id))buckets.set(id,[]);buckets.get(id).push([k,r,roadBounds(r)]);}
 const link=(a,b)=>{if(!links.has(a))links.set(a,[]);links.get(a).push(b);};
 const joint=(a,b,pts)=>{if(!joints.has(a))joints.set(a,new Map());joints.get(a).set(b,pts);};
 for(const [k,t] of tiles){
  for(const [dx,dz] of offsets){const n=walkKey(t.x+dx,t.z+dz);if(tiles.has(n))link(k,n);}
  const xx=Math.floor(t.x/span),zz=Math.floor(t.z/span);
  for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)for(const [rk,r,b] of buckets.get(walkKey(xx+i,zz+j))||[]){
   const ox=H+b.w/2-Math.abs(t.x-b.x),oz=H+b.d/2-Math.abs(t.z-b.z);
   const across=ox>=.6&&oz<=.10?'z':oz>=.6&&ox<=.10?'x':null;if(!across)continue;
   const along=across==='x'?'z':'x',m=across==='x'?'w':'d',n=along==='x'?'w':'d';
   const a=t[across]+Math.sign(b[across]-t[across])*H,c=b[across]+Math.sign(t[across]-b[across])*b[m]/2,gap=Math.abs(a-c);
   if(gap>=WALK_STEP-.02)continue;
   const lower=Math.max(t[along]-H,b[along]-b[n]/2),upper=Math.min(t[along]+H,b[along]+b[n]/2),mid=(lower+upper)/2,width=Math.max(.4,Math.min(2.4,upper-lower-.08));
   const p={x:0,z:0,y:.24,[across]:a,[along]:mid},q={...p,[across]:c};
   if(gap>.115){const bridge={x:0,z:0,w:across==='x'?gap:width,d:across==='z'?gap:width,[across]:(a+c)/2,[along]:mid};if(!clear(bridge))continue;connectors.push(bridge);}
   link(k,rk);link(rk,k);joint(k,rk,[q,p]);joint(rk,k,[p,q]);
  }
 }
 return {links,connectors,joints};
}
export function arcadeBays(tiles,lots,isShop){
 const out=[],used=new Set(),retail=lots.filter(isShop);
 for(const t of tiles.values()){
  const axis=t.axis,across=axis==='x'?'z':'x',key=walkKey(t.x,t.z);if(used.has(key))continue;
  const sideTile=k=>tiles.get(walkKey(t.x+(across==='x'?k*WALK_STEP:0),t.z+(across==='z'?k*WALK_STEP:0)));
  const a=sideTile(-1)?.axis===axis?sideTile(-1):t,b=sideTile(1)?.axis===axis?sideTile(1):t;
  used.add(key);used.add(walkKey(a.x,a.z));used.add(walkKey(b.x,b.z));
  const lo=a[across]-H,hi=b[across]+H,at=t[axis],alongSize=axis==='x'?'w':'d',crossSize=axis==='x'?'d':'w',pair=[false,false];
  for(const o of retail){
   const half=o[alongSize]/2,overlap=Math.min(at+H,o[axis]+half)-Math.max(at-H,o[axis]-half);if(overlap<1.15)continue;
   const h=o[crossSize]/2;
   if(o[across]<lo&&Math.abs(lo-(o[across]+h))<=1.08)pair[0]=true;
   if(o[across]>hi&&Math.abs((o[across]-h)-hi)<=1.08)pair[1]=true;
   if(pair[0]&&pair[1])break;
  }
  if(pair[0]&&pair[1])out.push({axis,x:axis==='x'?at:(lo+hi)/2,z:axis==='z'?at:(lo+hi)/2,span:hi-lo});
 }
 return out;
}

// A roof bay is five metres long. Width can change from one pedestrian lane
// to two without creating an extra portal in the middle of the arcade.
export function arcadeEntranceEnds(roofs){
 const bands=new Map(),id=(axis,value)=>axis+':'+Math.round(value*4096);
 for(const b of roofs){
  const k=id(b.axis,b[b.axis]);
  if(!bands.has(k))bands.set(k,[]);
  bands.get(k).push(b);
 }
 const out=[];
 for(const b of roofs){
  const axis=b.axis,cross=axis==='x'?'z':'x',mid=b[cross],span=b.span;
  for(const dir of [-1,1]){
   const adj=bands.get(id(axis,b[axis]+dir*WALK_STEP))??[];
   if(adj.some(q=>Math.min(mid+span/2,q[cross]+q.span/2)-Math.max(mid-span/2,q[cross]-q.span/2)>.5))continue;
   const x=b.x+(axis==='x'?dir*(WALK_STEP/2-.16):0),z=b.z+(axis==='z'?dir*(WALK_STEP/2-.16):0);
   out.push({axis,x,z,dir,span,yaw:axis==='x'?dir*Math.PI/2:dir>0?0:Math.PI});
  }
 }
 return out;
}

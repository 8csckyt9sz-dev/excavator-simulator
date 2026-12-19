const BAY=3,DEPTH=5,AISLE=6,DRIVE=3,GAP=2.01;
const sides=[[0,-1],[0,1],[-1,0],[1,0]], EPS=.001;
const rect=(x,z,w,d)=>({x,z,w,d});
const inside=(r,w,d)=>r.x>=0&&r.z>=0&&r.x+r.w<=w&&r.z+r.d<=d;
const each=(r,w,f)=>{for(let z=r.z;z<r.z+r.d;z++)for(let x=r.x;x<r.x+r.w;x++)f(z*w+x)};
function ints(w,d,blocked){
 const s=w+1,a=new Int32Array(s*(d+1));
 for(let z=1;z<=d;z++){let n=0;for(let x=1;x<=w;x++){n+=blocked((z-1)*w+x-1);a[z*s+x]=n+a[(z-1)*s+x];}}
 return r=>inside(r,w,d)&&a[(r.z+r.d)*s+r.x+r.w]-a[(r.z+r.d)*s+r.x]-a[r.z*s+r.x+r.w]+a[r.z*s+r.x]===0;
}
function frontages(w,d,at){
 const known=at&&Number.isFinite(at.x)&&Number.isFinite(at.z);
 const ox=known?at.x-w/2:0,oz=known?at.z-d/2:0;
 const edges=sides.map(([dx])=>Array(dx?d:w).fill(null));
 if(!known){edges[0].fill({r:{hypothetical:true},gap:0});return {edges,ox,oz,known};}
 // Road-node splits can leave two touching half-metre faces. Treat the
 // actual contiguous frontage as one opening, not as independent tiles.
 const cover=edges.map(e=>new Array(e.length));
 for(const r of at.roads||[]){
  if(r.walkOnly||!Number.isFinite(r.x)||!Number.isFinite(r.z))continue;
  const faces=r.parkingFaces767||[{x:r.parkingRoadXP760??r.x,z:r.parkingRoadZP760??r.z,w:r.parkingRoadW??r.w,d:r.parkingRoadD??r.d}];
  for(const {x:rx,z:rz,w:rw,d:rd} of faces){
   if(!(rw>0&&rd>0))continue;
   sides.forEach(([dx,dz],k)=>{
    const boundary=dx?ox+(dx>0?w:0):oz+(dz>0?d:0),center=dx?rx:rz,sign=dx||dz;
    const gap=sign*(center-boundary)-(dx?rw:rd)/2;if(gap<-.01||gap>GAP)return;
    const along=(dx?rz:rx)-(dx?oz:ox),h=(dx?rd:rw)/2,L=along-h,R=along+h;
    for(let u=Math.max(0,Math.floor(L+EPS));u<Math.min(edges[k].length,Math.ceil(R-EPS));u++){
     const l=Math.max(u,L),q=Math.min(u+1,R);if(q-l<EPS)continue;
     if(gap>.012&&(at.blockers||[]).some(o=>{
      const x=dx?boundary+dx*gap/2:ox+(l+q)/2,z=dz?boundary+dz*gap/2:oz+(l+q)/2;
      return Math.abs(o.x-x)<(o.w+(dx?gap:q-l))/2-.008&&Math.abs(o.z-z)<(o.d+(dz?gap:q-l))/2-.008;
     }))continue;
     (cover[k][u]??=[]).push({r,gap:Math.max(0,gap),l,q});
    }
   });
  }
 }
 for(let k=0;k<4;k++)for(let u=0;u<cover[k].length;u++){
  const arr=cover[k][u];if(!arr)continue;
  arr.sort((a,b)=>a.l-b.l||a.gap-b.gap);let end=u;
  for(const a of arr){if(a.l>end+EPS)break;end=Math.max(end,a.q);}
  if(end<u+1-EPS)continue;
  const mid=u+.5,center=arr.filter(a=>a.l<=mid+EPS&&a.q>=mid-EPS).sort((a,b)=>a.gap-b.gap)[0];
  if(center)edges[k][u]=center;
 }

 return {edges,ox,oz,known};
}
function opening(front,k,at){const e=front.edges[k];return at>=0&&at+DRIVE<=e.length&&e[at]&&e[at+1]&&e[at+2]?e[at+1]:null;}
function flood(w,d,pass,front){
 const parent=new Int32Array(w*d).fill(-2),q=new Int32Array(w*d),roots=new Map();let end=0;
 const add=(x,z,p,seed)=>{if(x<0||z<0||x>w-DRIVE||z>d-DRIVE)return;const i=z*w+x;if(parent[i]!==-2||!pass(rect(x,z,DRIVE,DRIVE)))return;parent[i]=p;q[end++]=i;if(seed)roots.set(i,seed);};
 sides.forEach(([dx,dz],k)=>{for(let u=0;u<=front.edges[k].length-DRIVE;u++){const o=opening(front,k,u);if(o)add(dx?(dx<0?0:w-DRIVE):u,dz?(dz<0?0:d-DRIVE):u,-1,{...o,k});}});
 for(let j=0;j<end;j++){const i=q[j],x=i%w,z=(i-x)/w;for(const [dx,dz] of sides)add(x+dx,z+dz,i);}
 return {parent,roots};
}
function bay(x,z,k,w,d,front){
 const [dx,dz]=sides[k],bw=dx?DEPTH:BAY,bd=dx?BAY:DEPTH,area=rect(x,z,bw,bd);
 const gateX=dx?x+(dx>0?bw:0):x+bw/2,gateZ=dz?z+(dz>0?bd:0):z+bd/2;
 const isEdge=(dx?gateX:gateZ)===(dx?(dx>0?w:0):(dz>0?d:0)),direct=isEdge?opening(front,k,dx?z:x):null;
 const aisle=dx?rect(dx<0?x-AISLE:x+bw,z,AISLE,BAY):rect(x,dz<0?z-AISLE:z+bd,BAY,AISLE);
 const first=rect(dx<0?x-DRIVE:dx>0?x+bw:x,dz<0?z-DRIVE:dz>0?z+bd:z,DRIVE,DRIVE);
 return {area,aisle,first,k,direct,gateX,gateZ,mark:{x:x+bw/2,z:z+bd/2,w:bw,d:bd,angle:dx?Math.PI/2:0,entry760:k}};
}
function reachable(b,pass,graph,w){return b.direct||pass(b.aisle)&&graph.parent[b.first.z*w+b.first.x]>=-1}
export function fitParkingLayout(p,at){
 const {w,d}=p,base=p.cells.replaceAll('P','S'),{bayMarks:_,...meta}=p;
 const empty=reason=>({layout:{...meta,cells:base,bayMarks:[],parkingAuto:false,parkingLaneArea:0},count:0,directCount:0,laneArea:0,reason});
 if(w*d>200000)return empty('tooLarge');
 if(!base.includes('S'))return empty('noPavement');
 const front=frontages(w,d,at);
 if(!front.edges.some((e,k)=>e.some((_,i)=>opening(front,k,i))))return empty('noRoad');
 const ground=ints(w,d,i=>base[i]!=='S'),original=flood(w,d,ground,front),bins=[];
 for(let k=0;k<4;k++){
  const aw=k<2?BAY:DEPTH,ad=k<2?DEPTH:BAY;
  for(let z=0;z+ad<=d;z++)for(let x=0;x+aw<=w;x++){
   if(!ground(rect(x,z,aw,ad)))continue;
   const b=bay(x,z,k,w,d,front);if(reachable(b,ground,original,w))bins.push(b);
  }
 }
 if(!bins.length)return empty('noFit');
 let best=null;
 const n=w*d,trials=n<=3000?16:n<=12000?8:n<=50000?4:2;
 const openings=front.edges.map((e,k)=>e.flatMap((_,u)=>opening(front,k,u)?[u]:[]));
 function reserveInlets(buffer,variant){
  front.edges.forEach((e,k)=>{
   const a=openings[k];if(!a.length)return;
   const [dx,dz]=sides[k],u=a[variant===0?0:variant===1?a.length-1:Math.floor(a.length/2)];
   let x=dx?(dx<0?0:w-DRIVE):u,z=dz?(dz<0?0:d-DRIVE):u;
   for(;ground(rect(x,z,DRIVE,DRIVE));x-=dx,z-=dz)each(rect(x,z,DRIVE,DRIVE),w,j=>buffer[j]=1);
  });
 }
 for(let orient=0;orient<2;orient++)for(let trial=0;trial<trials;trial++)for(let line=0;line<(n<=12000?3:1);line++){
  const phase=(trial*16/trials)|0,order=Array.from({length:6},()=>[]);
  for(const b of bins){
   const a=b.area,parallel=(b.k<2)===(orient===0),axial=b.k<2?a.x:a.z,cross=b.k<2?a.z:a.x;
   const shifted=(cross+(b.k%2===0?5:0))%16,pref=shifted===phase||shifted===(phase+11)%16;
   order[b.direct?(line%2===0?0:2):parallel&&pref&&axial%3===line?1:parallel&&axial%3===line?3:parallel?4:5].push(b);
  }
  let placed=[],occupied=new Uint8Array(n),reserve=new Uint8Array(n);
  if(trial||line)reserveInlets(reserve,(line+trial)%3);
  const any=(r,buf)=>{for(let z=r.z;z<r.z+r.d;z++)for(let x=r.x;x<r.x+r.w;x++)if(buf[z*w+x])return true;return false};
  const set=b=>{if(any(b.area,occupied)||any(b.area,reserve)||(!b.direct&&any(b.aisle,occupied)))return;
   each(b.area,w,i=>occupied[i]=1);if(!b.direct)each(b.aisle,w,i=>reserve[i]=1);placed.push(b);};
  for(const group of order)for(const b of group)set(b);
  const pass=ints(w,d,i=>base[i]!=='S'||occupied[i]),graph=flood(w,d,pass,front);
  placed=placed.filter(b=>reachable(b,pass,graph,w));
  if(best&&placed.length<best.count)continue;
  reserve.fill(0);const visited=new Uint8Array(n);let directCount=0;
  for(const b of placed){
   if(b.direct){directCount++;continue;}
   each(b.aisle,w,i=>reserve[i]=1);
   for(let i=b.first.z*w+b.first.x;i>=0&&!visited[i];i=graph.parent[i]){
    visited[i]=1;each(rect(i%w,Math.floor(i/w),DRIVE,DRIVE),w,j=>reserve[j]=1);
   }
  }
  const laneArea=reserve.reduce((a,b)=>a+b,0),count=placed.length;
  if(!best||count>best.count||count===best.count&&(laneArea<best.laneArea||laneArea===best.laneArea&&directCount>best.directCount)){
   const c=base.split('');for(const b of placed)each(b.area,w,i=>c[i]='P');
   best={layout:{...meta,cells:c.join(''),bayMarks:placed.map(b=>b.mark),parkingAuto:true,parkingLaneArea:laneArea},count,laneArea,directCount,reason:count?front.known?'ok':'provisional':'noFit'};
  }
 }
 return best?.count?best:empty('noFit');
}
export function autoParkingRoutes(p,at){
 const out=new Map(),{w,d}=p,marks=p.bayMarks?.filter(m=>Number.isInteger(m.entry760)&&m.entry760>=0&&m.entry760<4);
 if(!marks?.length||!at||!Number.isFinite(at.x)||!Number.isFinite(at.z))return out;
 const f=frontages(w,d,at),pass=ints(w,d,i=>p.cells[i]!=='S'),g=flood(w,d,pass,f);
 const pt=(x,z,y=.19)=>({x:x+f.ox,z:z+f.oz,y});
 for(const m of marks){
  const x=m.x-m.w/2,z=m.z-m.d/2;if(!Number.isInteger(x)||!Number.isInteger(z))continue;
  const b=bay(x,z,m.entry760,w,d,f);if(!reachable(b,pass,g,w))continue;
  const gate=pt(b.gateX,b.gateZ,.17);let road,curb,local=[];
  if(b.direct){const [dx,dz]=sides[b.k];road=b.direct.r;curb=pt(b.gateX+dx*(b.direct.gap+.45),b.gateZ+dz*(b.direct.gap+.45),.24);}
  else{
   let i=b.first.z*w+b.first.x;
   for(;;){
    const x0=i%w,z0=Math.floor(i/w);local.push(pt(x0+1.5,z0+1.5));
    if(g.parent[i]>=0){i=g.parent[i];continue;}
    const a=g.roots.get(i),[dx,dz]=sides[a.k];road=a.r;
    const gx=dx?(dx>0?w:0):x0+1.5,gz=dz?(dz>0?d:0):z0+1.5;
    curb=pt(gx+dx*(a.gap+.45),gz+dz*(a.gap+.45),.24);local.push(pt(gx,gz));break;
   }
   local.reverse();
  }
  out.set(m.x+','+m.z+','+m.angle,{road,curb,gate,local});
 }
 return out;
}

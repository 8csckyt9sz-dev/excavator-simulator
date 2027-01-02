// These helpers describe paint only; neither bay count nor access routes change.
const DIRS=[[0,-1],[0,1],[-1,0],[1,0]];
const at=(p,x,z)=>x>=0&&z>=0&&x<p.w&&z<p.d?p.cells[Math.floor(z)*p.w+Math.floor(x)]:null;
export function bayFacing877(p,b){
 const sides=b.angle?[2,3]:[0,1];
 if(sides.includes(b.entry760))return b.entry760;
 const score=k=>{
  const [dx,dz]=DIRS[k],half=dx?b.w/2:b.d/2,cross=dx?b.d:b.w;
  let v=0;
  for(let j=0;j<Math.ceil(cross);j++)for(let i=0;i<6;i++){
   const side=(j+.5)/Math.ceil(cross)*cross-cross/2;
   const x=b.x+dx*(half+i+.5)+dz*side,z=b.z+dz*(half+i+.5)+dx*side;
   if(at(p,x,z)==='S')v+=6-i;
  }
  return v;
 };
 // Leave the old positive-side entrance as a tie-breaker.
 return score(sides[0])>score(sides[1])?sides[0]:sides[1];
}
export function bayPaint877(p,b){
 const k=bayFacing877(p,b),[dx,dz]=DIRS[k],L=dx?b.w:b.d,W=dx?b.d:b.w,edge=L/2-.065;
 const line=(x,z,w,d)=>({x,z,w,d});
 return {k,dx,dz,L,W,lines:[
   ...[-1,1].map(sign=>line(b.x+dz*sign*(W/2-.048),b.z+dx*sign*(W/2-.048),dx?L-.13:.096,dz?L-.13:.096)),
   line(b.x-dx*edge,b.z-dz*edge,dx?.096:W-.07,dz?.096:W-.07)
 ],stop:{x:b.x-dx*(L/2-.53),z:b.z-dz*(L/2-.53),w:dx?.15:Math.min(1.7,W-.46),d:dz?.15:Math.min(1.7,W-.46)},number:{x:b.x+dx*(L/2-.43),z:b.z+dz*(L/2-.43),angle:Math.atan2(dx,dz)}};
}
export function lanePaint877(p,stalls){
 // A verified opposing pair of normal-width 3m lanes is required. Arrows
 // are an advisory visual, never a new one-way traffic rule. Both lanes
 // must be entirely paved, with enough clearance away from intersections.
 const candidates=[];
 const OK=(x,z,w,d)=>{for(let j=0;j<d;j++)for(let i=0;i<w;i++)if(at(p,x+i+.5,z+j+.5)!=='S')return false;return true};
 const starts=new Set();
 for(const b of stalls){const {dx,dz,L}=bayPaint877(p,b);const gx=b.x+dx*L/2,gz=b.z+dz*L/2;
  if(dx){const x=dx>0?gx:gx-6,z=Math.floor(gz/4)*4;if(!OK(x,z,6,4))continue;const id='v:'+x+':'+z;if(starts.has(id))continue;starts.add(id);
   candidates.push({x:x+1.5,z:z+2,angle:Math.PI},{x:x+4.5,z:z+2,angle:0});}
  else{const x=Math.floor(gx/4)*4,z=dz>0?gz:gz-6;if(!OK(x,z,4,6))continue;const id='h:'+x+':'+z;if(starts.has(id))continue;starts.add(id);
   candidates.push({x:x+2,z:z+1.5,angle:Math.PI/2},{x:x+2,z:z+4.5,angle:-Math.PI/2});}
 }
 const out=[];
 for(let i=0;i<candidates.length;i+=2){const pair=candidates.slice(i,i+2);
  if(pair.some(q=>out.some(a=>Math.hypot(a.x-q.x,a.z-q.z)<6)))continue;
  out.push(...pair);if(out.length>=24)break;
 }
 return out;
}

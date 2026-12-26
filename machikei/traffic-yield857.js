// Future path sampling for reservation-based intersection and driveway yielding.
// The input is the actual route, including curb/parking geometry, not a teleport.
const Y=.13;
const heading=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z);
const len=(a,b)=>Math.hypot(b.x-a.x,b.z-a.z,(b.y??Y)-(a.y??Y));
const pose=(a,b,t,h)=>({x:a.x+(b.x-a.x)*t,z:a.z+(b.z-a.z)*t,y:(a.y??Y)+((b.y??Y)-(a.y??Y))*t,heading:h});
export function routePreview857(path,segment,travel,proposal,max=35){
 const out=[proposal];let distance=0,last=proposal;
 for(let i=segment;i<path.length-1&&distance<max;i++){
  const a=path[i],b=path[i+1],d=len(a,b);if(d<.001)continue;
  const from=i===segment?Math.min(d,Math.max(0,travel)):0,h=heading(a,b);
  const count=Math.max(1,Math.ceil((d-from)/.9));
  for(let j=1;j<=count;j++){const q=pose(a,b,(from+(d-from)*j/count)/d,h);const delta=len(last,q);
   distance+=delta;if(delta<.001)continue;out.push(q);last=q;if(distance>=max)break;
  }
 }
 return out;
}
// A trip reserves its single shared driveway/aisle BEFORE crossing into the
// street. A vehicle approaching a destination does the reverse before turning.
// Interior road segments are only reserved near junctions by the common gate.
export function maneuverPreview857(path,segment,travel,proposal){
 const a=path[segment],b=path[segment+1];if(!a||!b)return null;
 const tagged=path.some(p=>p.road857);if(!tagged)return null;
 // Treat a parking-to-road trip as a single maneuver until its rear has
 // cleared the merge. Entering parking reserves the route to the assigned bay.
 if(!a.road857||!b.road857){
  let remaining=0,roadDistance=0;
  for(let i=segment;i<path.length-1;i++){
   const p=path[i],q=path[i+1],d=Math.max(0,len(p,q)-(i===segment?travel:0));remaining+=d;
   if(p.road857&&q.road857){roadDistance+=d;if(roadDistance>=7)break;}else roadDistance=0;
  }
  return routePreview857(path,segment,travel,proposal,Math.min(125,remaining));
 }
 let before=0;for(let i=segment;i<path.length-1&&before<=6;i++){
  const p=path[i],q=path[i+1];if(!q.road857){
   let remaining=before;for(let j=i;j<path.length-1;j++)remaining+=len(path[j],path[j+1]);
   return routePreview857(path,segment,travel,proposal,Math.min(125,remaining));
  }
  before+=Math.max(0,len(p,q)-(i===segment?travel:0));
 }
 return null;
}

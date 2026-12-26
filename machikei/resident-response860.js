// Material game-world needs, clustered by actual affected households.
// No new public funds are committed without the mayor's approval.
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
export function needFocuses860(homes,impact,radius,limit=6){
 const affected=homes.map(h=>({...h,impact860:Math.max(0,impact(h)||0)})).filter(h=>h.impact860>0);
 const bins=new Map(),size=Math.max(1,radius);for(const h of affected){const k=Math.floor(h.x/size)+','+Math.floor(h.z/size);if(!bins.has(k))bins.set(k,[]);bins.get(k).push(h);}
 const weight=h=>{let n=0;const x=Math.floor(h.x/size),z=Math.floor(h.z/size);for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(const q of bins.get((x+i)+','+(z+j))||[])if(dist(h,q)<=radius)n+=q.impact860;return n;};
 const ranked=affected.map(h=>({...h,cluster860:weight(h)}))
  .sort((a,b)=>b.cluster860-a.cluster860||b.impact860-a.impact860||a.id-b.id);
 const chosen=[];
 for(const h of ranked){if(chosen.some(c=>dist(c,h)<Math.max(45,radius*.36)))continue;chosen.push(h);if(chosen.length>=limit)break;}
 return chosen;
}
export function residentDigest860(prior,counts,day){
 const next=Object.fromEntries(Object.entries(counts).filter(([,n])=>n>0));
 const before=prior?.counts||{};
 const newNeed=Object.entries(next).some(([k,n])=>!(before[k]>0)||n-before[k]>=Math.max(5,Math.ceil(before[k]*.15)));
 return {day,counts:next,unread:Object.keys(next).length>0&&(!!prior?.unread||newNeed),changed:newNeed};
}
// Reuse only unpurchased, already approved sites. Rejecting the plan releases
// the reservation automatically; old sold/developed parcels are never seized.
export function publicReserved860(plans,plotId,except=null){
 return (plans||[]).some(p=>p.job!==except&&['pending','approved'].includes(p.status)&&p.job?.reuseParcel860===plotId);
}
export function sameParcel860(p,q){
 return !!p&&!!q&&p.id===q.id&&['x','z','w','d'].every(k=>Math.abs(p[k]-q[k])<.001);
}

// Only explore paths inside the actual walking limit; avoids re-running a
// city-wide coverage graph for every municipal proposal on mobile devices.
export function boundedReach860(start,radius,neighbors){
 const distance=new Map(),heap=[];
 function push(k,c){if(c>radius||c>=(distance.get(k)??Infinity))return;distance.set(k,c);let i=heap.length;heap.push([k,c]);while(i){const p=(i-1)>>1;if(heap[p][1]<=c)break;heap[i]=heap[p];i=p;}heap[i]=[k,c];}
 function pop(){const first=heap[0],tail=heap.pop();if(heap.length){let i=0;while(i*2+1<heap.length){let j=i*2+1;if(j+1<heap.length&&heap[j+1][1]<heap[j][1])j++;if(heap[j][1]>=tail[1])break;heap[i]=heap[j];i=j;}heap[i]=tail;}return first;}
 if(start?.key!=null)push(start.key,start.access||0);
 while(heap.length){const [k,n]=pop();if(n!==distance.get(k))continue;for(const e of neighbors(k))push(e.key,n+e.cost);}
 return distance;
}

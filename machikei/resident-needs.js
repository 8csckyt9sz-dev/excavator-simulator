// Elementary and junior high distance guides follow MEXT; seat figures are game estimates.
export const MAX_SCHOOL_WALK = 4000;
export const schoolSeats = (area,floors) => Math.floor(Math.max(0,area)*Math.max(1,floors)/12);
// Game-balance estimates; seats and catchments are distinct by school level.
export const education759={
 school:{label:'小学校',ratio:11,walk:4000,area:12,start:390,last:570,end:900},
 middleSchool:{label:'中学校',ratio:5,walk:6000,area:14,start:390,last:570,end:940},
 highSchool:{label:'高校',ratio:5,walk:1900,area:16,start:390,last:600,end:965},
 university:{label:'大学',ratio:4,walk:3200,area:22,start:420,last:660,end:1010}
};
export const schoolPlaces759=(kind,area)=>education759[kind]?Math.floor(Math.max(0,area)/education759[kind].area):0;
const int = n => Math.max(0,Math.floor(Number(n)||0));
const dirs = [[0,1],[1,0],[0,-1],[-1,0]];
const key = (x,z) => x+','+z;

// Augmenting-capacity matching: a flexible address never consumes a seat
// that can be made available to a home with only one school in reach.
function seatsFor(homes,schools,choices) {
 const n=homes.length,m=schools.length,s=n+m,t=s+1, g=Array.from({length:t+1},()=>[]);
 function edge(a,b,cap){const e={to:b,cap,rev:g[b].length};g[a].push(e);g[b].push({to:a,cap:0,rev:g[a].length-1});return e;}
 const a=homes.map((h,i)=>edge(s,i,h.children)), b=schools.map((p,j)=>edge(n+j,t,p.seats));
 const pairs=choices.map((pref,i)=>pref.map(j=>[j,edge(i,n+j,homes[i].children)]));
 for (;;) {
  const depth=new Int32Array(t+1).fill(-1),q=[s];depth[s]=0;
  for(let i=0;i<q.length;i++)for(const e of g[q[i]])if(e.cap>0&&depth[e.to]<0){depth[e.to]=depth[q[i]]+1;q.push(e.to);}
  if(depth[t]<0)break;
  const cursor=new Int32Array(t+1);
  function send(at,amount) {
   if(at===t)return amount;
   for(;cursor[at]<g[at].length;cursor[at]++){
    const e=g[at][cursor[at]];
    if(e.cap<=0||depth[e.to]!==depth[at]+1)continue;
    const used=send(e.to,Math.min(e.cap,amount));
    if(used){e.cap-=used;g[e.to][e.rev].cap+=used;return used;}
   }
   return 0;
  }
  while(send(s,1e9)){}
 }
 const commuters=schools.map(()=>({}));
 pairs.forEach((pref,i)=>pref.forEach(([j,link])=>{
  const used=homes[i].children-link.cap;if(used)commuters[j][homes[i].id]=used;
 }));
 return {home:a.map((e,i)=>homes[i].children-e.cap),school:b.map((e,j)=>schools[j].seats-e.cap),commuters};
}

export function assessNeeds({lots,roads,step=12,maxWalk=MAX_SCHOOL_WALK,walkLinks=null,roadLinks=null}) {
 const rmap=new Map(roads.map(r=>[key(r.x,r.z),r]));
 // Traffic direction does not block pedestrians. Actual connected cells,
 // not straight-line radii across a gap, determine school access.
 const walks=new Map(),widest=Math.max(maxWalk,...Object.values(education759).map(t=>t.walk));
 function distanceFrom(anchor){
  if(walks.has(anchor))return walks.get(anchor);
  const seen=new Map(),heap=[];
  function push(p){
   let i=heap.length;heap.push(p);
   while(i>0){const at=(i-1)>>1;if(heap[at][0]<=p[0])break;heap[i]=heap[at];i=at;}
   heap[i]=p;
  }
  function pop(){
   const first=heap[0],end=heap.pop();
   if(heap.length){let at=0;while(at*2+1<heap.length){let i=at*2+1;if(i+1<heap.length&&heap[i+1][0]<heap[i][0])i++;if(heap[i][0]>=end[0])break;heap[at]=heap[i];at=i;}heap[at]=end;}
   return first;
  }
  if(rmap.has(anchor)){seen.set(anchor,0);push([0,anchor]);}
  while(heap.length){
   const [at,k]=pop(),p=rmap.get(k);if(at!==seen.get(k))continue;
   const adjacent=p.walkOnly?[]:roadLinks?(roadLinks.get(k)||[]).map(([r])=>key(r.x,r.z)):dirs.map(([dx,dz])=>key(p.x+dx*step,p.z+dz*step));
   for(const nk of [...adjacent,...(walkLinks?.get(k)||[])]){
    const q=rmap.get(nk);if(!q)continue;
    const d=at+Math.hypot(q.x-p.x,q.z-p.z);
    if(d<=widest&&d<(seen.get(nk)??Infinity)){seen.set(nk,d);push([d,nk]);}
   }
  }
  walks.set(anchor,seen);return seen;
 }
 const districts=new Map(),households=[],allSchools=[];
 let pop=0,disconnected=0,totalJobs=0,filled=0;
 for(const p of lots.slice().sort((a,b)=>a.id-b.id)){
  const residents=int(p.residents), jobs=int(p.jobs), workers=int(p.workers);
  totalJobs+=jobs; filled+=workers; pop+=residents;
  if(residents&&!p.jobConnected)disconnected+=residents;
  if(p.component!=null&&p.jobConnected){
   if(!districts.has(p.component))districts.set(p.component,{residents:0,jobs:0,workers:0,home:null});
   const d=districts.get(p.component);
   d.residents+=residents;d.jobs+=jobs;d.workers+=workers;
   if(residents&&(!d.home||residents>d.home.residents))d.home={...p,residents};
  }
  if(residents)households.push({...p,residents});
  if(education759[p.kind])allSchools.push({...p,seats:int(p.seats)});
 }
 function assignLevel(kind,profile){
  const schools=allSchools.filter(s=>s.kind===kind),limit=kind==='school'?maxWalk:profile.walk;
  const homes=[];let carry=0,pupils=0;
  for(const h of households){
   carry+=h.residents*profile.ratio;const children=Math.floor(carry/100);carry%=100;
   if(children){homes.push({...h,children});pupils+=children;}
  }
  const choices=homes.map(h=>h.road?schools.flatMap((s,j)=>{
   if(!s.road||!s.seats)return [];
   const walk=distanceFrom(s.road).get(h.road);
   const length=(walk??Infinity)+Number(s.access||0)+Number(h.access||0);
   return length<=limit?[[j,length]]:[];
  }).sort((a,b)=>a[1]-b[1]||a[0]-b[0]).map(([j])=>j):[]);
  const match=seatsFor(homes,schools,choices);
  const unreachable=homes.reduce((n,h,i)=>n+(choices[i].length?0:h.children),0);
  const assigned=match.home.reduce((n,v)=>n+v,0);
  const learningFocus=homes.map((h,i)=>({...h,missing:h.children-match.home[i]})).filter(h=>h.missing)
   .sort((a,b)=>b.missing-a.missing||a.id-b.id)[0]||null;
  return {pupils,assigned,unreachable,seats:schools.reduce((n,s)=>n+s.seats,0),
   connectedSeats:schools.reduce((n,s)=>n+(s.road?s.seats:0),0),shortSeats:Math.max(0,pupils-assigned-unreachable),learningFocus,
   bySchool:Object.fromEntries(schools.map((s,i)=>[s.id,{kind,enrolled:match.school[i],seats:s.seats,linked:!!s.road,commuters:match.commuters[i]}]))};
 }
 const levels=Object.fromEntries(Object.entries(education759).map(([kind,profile])=>[kind,assignLevel(kind,profile)]));
 const bySchool=Object.assign({},...Object.values(levels).map(level=>level.bySchool));
 let jobGap=0, jobSurplus=0, workFocus=null,workMax=0;
 for(const d of districts.values()){
  const availableWorkers=Math.floor(d.residents*.62),gap=Math.max(0,availableWorkers-d.jobs);
  jobGap+=gap;jobSurplus+=Math.max(0,d.jobs-availableWorkers);
  if(d.home&&gap>workMax){workFocus=d.home;workMax=gap;}
 }
 return {...levels.school,levels,bySchool,pop,disconnected,jobGap,jobSurplus,totalJobs,filled,workFocus};
}

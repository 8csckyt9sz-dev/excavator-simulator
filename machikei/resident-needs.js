// The values are game balance, not real school-planning standards.
export const MAX_SCHOOL_WALK = 850;
export const schoolSeats = (area,floors) => Math.floor(Math.max(0,area)*Math.max(1,floors)/12);
const int = n => Math.max(0,Math.floor(Number(n)||0));
const dirs = [[0,1],[1,0],[0,-1],[-1,0]];
const key = (x,z) => x+','+z;

// Augmenting-capacity matching: a flexible address never consumes a seat
// that can be made available to a home with only one school in reach.
function seatsFor(homes,schools,choices) {
 const n=homes.length,m=schools.length,s=n+m,t=s+1, g=Array.from({length:t+1},()=>[]);
 function edge(a,b,cap){const e={to:b,cap,rev:g[b].length};g[a].push(e);g[b].push({to:a,cap:0,rev:g[a].length-1});return e;}
 const a=homes.map((h,i)=>edge(s,i,h.children)), b=schools.map((p,j)=>edge(n+j,t,p.seats));
 choices.forEach((pref,i)=>pref.forEach(j=>edge(i,n+j,homes[i].children)));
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
 return {home:a.map((e,i)=>homes[i].children-e.cap),school:b.map((e,j)=>schools[j].seats-e.cap)};
}

export function assessNeeds({lots,roads,step=12,maxWalk=MAX_SCHOOL_WALK}) {
 const rmap=new Map(roads.map(r=>[key(r.x,r.z),r]));
 // Traffic direction does not block pedestrians. Actual connected cells,
 // not straight-line radii across a gap, determine school access.
 const walks=new Map();
 function distanceFrom(anchor){
  if(walks.has(anchor))return walks.get(anchor);
  const seen=new Map(),q=[];
  if(rmap.has(anchor)){seen.set(anchor,0);q.push(anchor);}
  for(let i=0;i<q.length;i++){
   const k=q[i],p=rmap.get(k),d=seen.get(k)+step;if(d>maxWalk)continue;
   for(const [dx,dz] of dirs){
    const nk=key(p.x+dx*step,p.z+dz*step);
    if(rmap.has(nk)&&!seen.has(nk)){seen.set(nk,d);q.push(nk);}
   }
  }
  walks.set(anchor,seen);return seen;
 }
 const districts=new Map(), homes=[],schools=[];
 let pop=0, disconnected=0, pupils=0, studentCarry=0, totalJobs=0,filled=0;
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
  // Share the fractional cohort across addresses, so small homes are not
  // accidentally rounded to having no children. Stable order across saves.
  if(residents){
   studentCarry+=residents*11;
   const children=Math.floor(studentCarry/100);studentCarry%=100;
   if(children){homes.push({...p,children});pupils+=children;}
  }
  if(p.kind==='school')schools.push({...p,seats:int(p.seats)});
 }
 const choices=homes.map(h=>{
  if(!h.road)return [];
  return schools.flatMap((s,j)=>{
   if(!s.road||!s.seats)return [];
   const walk=distanceFrom(s.road).get(h.road);
   const length=(walk??Infinity)+Number(s.access||0)+Number(h.access||0);
   return length<=maxWalk?[[j,length]]:[];
  }).sort((a,b)=>a[1]-b[1]||a[0]-b[0]).map(([j])=>j);
 });
 const allocated=seatsFor(homes,schools,choices);
 const unreachable=homes.reduce((n,h,i)=>n+(choices[i].length?0:h.children),0);
 const assigned=allocated.home.reduce((n,v)=>n+v,0);
 let jobGap=0, jobSurplus=0, workFocus=null,workMax=0;
 for(const d of districts.values()){
  const availableWorkers=Math.floor(d.residents*.62),gap=Math.max(0,availableWorkers-d.jobs);
  jobGap+=gap;jobSurplus+=Math.max(0,d.jobs-availableWorkers);
  if(d.home&&gap>workMax){workFocus=d.home;workMax=gap;}
 }
 const learningFocus=homes.map((h,i)=>({...h,missing:h.children-allocated.home[i]})).filter(h=>h.missing)
   .sort((a,b)=>b.missing-a.missing||a.id-b.id)[0]||null;
 const seats=schools.reduce((n,s)=>n+s.seats,0);
 return {pop,disconnected,pupils,assigned,seats,unreachable,shortSeats:Math.max(0,pupils-assigned-unreachable),
  connectedSeats:schools.reduce((n,s)=>n+(s.road?s.seats:0),0),jobGap,jobSurplus,totalJobs,filled,workFocus,learningFocus,
  bySchool:Object.fromEntries(schools.map((s,i)=>[s.id,{enrolled:allocated.school[i],seats:s.seats,linked:!!s.road}]))};
}

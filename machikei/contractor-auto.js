// Private roadside development. The city never pays for these plots.
export const CONTRACTOR_RADIUS=20000;
export const CONTRACTOR_INTERVAL=360; // 6 in-game hours, expressed in construction clock units
export const CONTRACTOR_KINDS=Object.freeze({
 general:'総合建設会社',housing:'住宅建築会社',retail:'店舗建築会社',office:'ビル建設会社'
});
const gridCenter=(v,size)=>Math.round(v-size/2)+size/2;
const overlap=(a,b)=>Math.abs(a.x-b.x)<(a.w+b.w)/2-.001&&Math.abs(a.z-b.z)<(a.d+b.d)/2-.001;
const range=(o,c)=>Math.hypot(Math.abs(o.x-c.x)+o.w/2,Math.abs(o.z-c.z)+o.d/2)<=CONTRACTOR_RADIUS;
export function autoDemand(rows,wellbeing=null){
 let pop=0,homes=0,jobs=0,retail=0;
 for(const r of rows){pop+=r.residents||0;homes+=r.residentCapacity||0;jobs+=r.jobs||0;if(r.retail)retail+=r.visitCapacity||0;}
 const hasForecast=Number.isFinite(wellbeing),score=hasForecast?Math.max(0,Math.min(100,wellbeing)):null;
 const attraction=score==null?1:.80+score*.0035;
 // Demand follows the same jobs/attractiveness target as actual migration.
 // A healthy town reserves some room for incoming households and employers;
 // an unhappy town does not invent buyers just to fill its map.
 const forecast=score==null?0:Math.round(Math.min(240,Math.max(4,pop*.035+8))*Math.max(0,(score-55)/45));
 const target=12+Math.floor(jobs/.58*attraction);
 const headroom=score==null?0:Math.round(Math.min(300,pop*.035)*Math.max(0,(score-45)/55));
 const housingNeed=Math.max(0,Math.max(target,pop+forecast)+headroom-homes);
 const expected=score==null?pop:Math.max(pop,Math.min(homes,pop+forecast));
 return {
  housing:Math.max(0,housingNeed/8,(pop>=8&&homes-pop<=Math.max(3,pop*.12))?(pop*.12+4-(homes-pop))/3:0),
  retail:Math.max(0,(Math.ceil(expected*.55)-retail)/15),
  office:Math.max(0,(Math.ceil(expected*.62)+Math.max(2,expected*.035)-jobs)/8)
 };
}
export function choicesFor(kind,demand,level,defs){
 const groups={
  housing:level>=6&&demand.housing>50?['superMansion','highMansion','mansion','danchi','apartment','house']:level>=5&&demand.housing>25?['highMansion','mansion','danchi','apartment','house']:level>=4&&demand.housing>8?['mansion','danchi','apartment','house']:level>=2&&demand.housing>2?['apartment','house']:['house'],
  retail:['shop','supermarket790','salon790','laundry790','familyRestaurant790','restaurant','produceShop','bakeryShop','pharmacy','clinic790','petshop','butcherShop','fishShop','bookShop776','coffeeShop776','homeCenter790','clothesShop776','teaShop776','sweetsShop776','dryShop776','tofuShop776','deliShop776','gameShop','arcade'],
  office:level>=4&&demand.office>8?['tower','office','hotel790','warehouse','factory','repair790']:['office','hotel790','warehouse','repair790','factory']
 };
 return Object.keys(groups).filter(k=>(kind==='general'||kind===k)&&demand[k]>.10)
  .sort((a,b)=>demand[b]-demand[a])
  .flatMap(group=>groups[group].filter(t=>defs[t]&&defs[t][2]<=level).map(type=>({group,type})));
}
export function createObstacleIndex(boxes,cell=64){
 const m=new Map();
 function cells(b,fn){
  for(let x=Math.floor((b.x-b.w/2)/cell);x<=Math.floor((b.x+b.w/2)/cell);x++)
   for(let z=Math.floor((b.z-b.d/2)/cell);z<=Math.floor((b.z+b.d/2)/cell);z++)if(fn(x+','+z))return true;
  return false;
 }
 function add(b){cells(b,k=>{let a=m.get(k);if(!a)m.set(k,a=[]);a.push(b);return false;});}
 for(const b of boxes)add(b);
 return {add,blocked:q=>cells(q,k=>(m.get(k)||[]).some(b=>overlap(q,b)))};
}
function distanceToEdge(c,e){
 const [a,b]=e;return Math.hypot(c.x-Math.max(Math.min(a.x,b.x),Math.min(Math.max(a.x,b.x),c.x)),c.z-Math.max(Math.min(a.z,b.z),Math.min(Math.max(a.z,b.z),c.z)));
}
// One-meter parcel corners, continuous road frontage; a road need not align on a 10m grid.
export function findRoadParcel({company,edges,obstacles,w,d,bound=10000,offset=0,maxAttempts=2400,allowed=()=>true}){
 let tested=0;const seen=new Set();
 const candidates=edges.filter(e=>distanceToEdge(company,e)<CONTRACTOR_RADIUS).sort((a,b)=>distanceToEdge(company,a)-distanceToEdge(company,b));
 if(!candidates.length)return null;
 // Change the starting edge on repeat attempts so distant empty roads can be found.
 for(let i=0;i<candidates.length&&tested<maxAttempts;i++){
  const [a,b,,width]=candidates[(i+offset)%candidates.length];
  const horizontal=a.z===b.z,axis=horizontal?'x':'z',cross=horizontal?'z':'x';
  if(!horizontal&&a.x!==b.x)continue;
  const lo=Math.min(a[axis],b[axis]),hi=Math.max(a[axis],b[axis]),length=hi-lo;
  if(length<.5||!(width>0))continue;
  const near=Math.max(lo,Math.min(hi,company[axis]));
  // Try every metre of the frontage, closest first, and both sides.
  const max=Math.ceil(Math.max(near-lo,hi-near));
  for(let step=0;step<=max&&tested<maxAttempts;step++){
   for(const direction of step?[1,-1]:[1]){
    const position=near+step*direction;if(position<lo-.001||position>hi+.001)continue;
    for(const side of [1,-1]){
     const turn=horizontal?(side===1?0:2):(side===1?3:1),ww=turn%2?d:w,dd=turn%2?w:d;
     const crossSize=horizontal?dd:ww,axisSize=horizontal?ww:dd;
     const edge=a[cross]+side*width/2;
     const crossCenter=side>0?Math.ceil(edge-.00001)+crossSize/2:Math.floor(edge+.00001)-crossSize/2;
     const q={x:horizontal?gridCenter(position,axisSize):crossCenter,z:horizontal?crossCenter:gridCenter(position,axisSize),w:ww,d:dd,turn};
     const k=[q.x,q.z,q.w,q.d].join(',');if(seen.has(k))continue;seen.add(k);tested++;
     if(Math.abs(q.x)+q.w/2>bound||Math.abs(q.z)+q.d/2>bound||!range(q,company)||obstacles.blocked(q)||!allowed(q))continue;
     return q;
    }
   }
  }
 }
 return null;
}

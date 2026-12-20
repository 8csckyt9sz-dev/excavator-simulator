// Garage decks share one repeatable plan. A 6 m aisle never doubles as a bay.
import {createLayout,rotateLayout,parkingSpots} from './layout.js?v=760';
import {garageLayout as oldLayout,rotateGarage as oldRotate,garageFloors,GARAGE_RAMP_W} from './lot-activity.js?v=763';
import {garageFrame,garageActiveFloors,garageParking as oldParking} from './garage-routes.js?v=754';

const AISLE=6,PERP=5,PAR=2.5,MARGIN=.5,PAR_LENGTH=6.5;
const packTypes=[[PERP,PERP],[PERP,PAR],[PAR,PERP],[PERP,0],[0,PERP],[PAR,PAR],[PAR,0],[0,PAR]];
const cache=new Map();

export function deckPlan(w,d){
 const key=w+'x'+d;
 if(cache.has(key))return cache.get(key);
 const usable=w-GARAGE_RAMP_W-2*MARGIN,limit=Math.max(0,Math.floor((d-.5)*2));
 const perRow=Math.max(0,Math.floor(usable/2.5)),parRow=Math.max(0,Math.floor(usable/PAR_LENGTH));
 const steps=packTypes.map(([a,b])=>({a,b,k:2*(a+AISLE+b),n:(a===PERP?perRow:a===PAR?parRow:0)+(b===PERP?perRow:b===PAR?parRow:0),perp:(a===PERP?perRow:0)+(b===PERP?perRow:0)}));
 const dp=Array(limit+1).fill(null);dp[0]={n:0,perp:0};
 const better=(a,b)=>!b||a.n>b.n||a.n===b.n&&a.perp>b.perp;
 for(let i=0;i<=limit;i++)if(dp[i])for(const s of steps){
  const j=i+s.k;if(j>limit||!s.n)continue;
  const n={n:dp[i].n+s.n,perp:dp[i].perp+s.perp,prev:i,s};
  if(better(n,dp[j]))dp[j]=n;
 }
 let end=0;
 for(let i=1;i<=limit;i++)if(dp[i]&&better(dp[i],dp[end]))end=i;
 const groups=[];
 for(let i=end;i>0;i=dp[i].prev)groups.unshift(dp[i].s);
 let z=(d-end/2)/2;
 const spots=[],aisles=[];
 const row=(depth,z,aisle,side)=>{
  if(!depth)return;
  const perp=depth===PERP,count=perp?perRow:parRow,span=perp?2.5:PAR_LENGTH;
  const x0=MARGIN+(usable-count*span)/2;
  for(let i=0;i<count;i++)spots.push({x:x0+(i+.5)*span,z:z+depth/2,w:span,d:depth,
   angle:perp?0:Math.PI/2,aisle,side});
 };
 for(const {a,b} of groups){
  const mid=z+a+AISLE/2;aisles.push(mid);
  row(a,z,mid,-1);row(b,z+a+AISLE,mid,1);
  z+=a+AISLE+b;
 }
 const result={spots,aisles};
 if(cache.size>=64)cache.delete(cache.keys().next().value);
 cache.set(key,result);return result;
}
const turnOf=t=>((t%4)+4)%4;
function mark(w,d,spot,t){
 const r=turnOf(t),{x,z}=spot;
 const q=r===1?{x:d-z,z:x}:r===2?{x:w-x,z:d-z}:r===3?{x:z,z:w-x}:{x,z};
 return {...spot,...q,w:r%2?spot.d:spot.w,d:r%2?spot.w:spot.d,angle:r%2?(spot.angle?0:Math.PI/2):spot.angle};
}
export function garageLayout(w,d,turn=0){
 turn=turnOf(turn);
 const W=turn%2?d:w,D=turn%2?w:d;
 let p=createLayout(W,D,'S');
 const cells=p.cells.split('');
 for(const s of deckPlan(W,D).spots){
  const left=Math.ceil(s.x-s.w/2-.5),right=Math.ceil(s.x+s.w/2-.5);
  const top=Math.ceil(s.z-s.d/2-.5),bottom=Math.ceil(s.z+s.d/2-.5);
  for(let j=top;j<bottom;j++)cells.fill('P',j*W+left,j*W+right);
 }
 p.cells=cells.join('');
 for(let j=0;j<turn;j++)p=rotateLayout(p);
 return {...p,garageTurn:turn,garagePlan775:true};
}
export function garageSpots(p){
 if(!p?.garagePlan775)return p?parkingSpots(p):[];
 const t=turnOf(p.garageTurn||0),w=t%2?p.d:p.w,d=t%2?p.w:p.d;
 return deckPlan(w,d).spots.map(s=>mark(w,d,s,t));
}
export const rotateGarage=p=>p.garagePlan775?garageLayout(p.d,p.w,(p.garageTurn||0)+1):oldRotate(p);
export const garageCapacity=(p,floors)=>garageSpots(p).length*garageFloors(floors);
export function garageAreas(p,levels){
 const ramp=GARAGE_RAMP_W*(p.garageTurn%2?p.w:p.d),spots=garageSpots(p);
 const bayArea=spots.reduce((n,s)=>n+s.w*s.d,0)*levels,rampArea=ramp*levels;
 return {bayArea,rampArea,extraArea:Math.max(0,p.w*p.d*levels-bayArea-rampArea)};
}
export const garageMarks=(w,d,p)=>garageSpots(p.garagePlan775?garageLayout(w,d):oldLayout(w,d));

const mix=(a,b,t)=>a+(b-a)*t;
const compact=path=>path.filter((p,i)=>!i||Math.hypot(p.x-path[i-1].x,p.z-path[i-1].z,p.y-path[i-1].y)>.015);
export function garageParking(lot,p,spots,ground,floors,h){
 if(!p.garagePlan775)return oldParking(lot,p,spots,ground,floors,h);
 const f=garageFrame(lot,p),{w,d,inner,outer,lo,hi,world,cell}=f,bottom=lo-1.5;
 const entry=ground.drivewayTo(cell(inner,bottom))||ground.drivewayTo(cell(outer,bottom));
 if(!entry)return [];
 const base=deckPlan(w,d).spots,bays=[],levels=garageActiveFloors(floors,base.length);
 for(let floor=0;floor<levels;floor++)for(let i=0;i<base.length;i++){
  const b=base[i],x=b.x-w/2,z=b.z-d/2,aisle=b.aisle-d/2,side=b.side,y=floor*h+.16;
  const pos=world(x,z,y),s=spots[i];
  if(!s)continue;
  const path=()=>{
   const out=[...entry.local,world(inner,bottom)];
   for(let k=0;k<floor;k++){
    const y1=k*h+.16,y2=y1+h,from=k%2?hi:lo,to=k%2?lo:hi;
    const pad=from+(k%2?1.5:-1.5),arrive=to+(k%2?-1.5:1.5);
    out.push(world(inner,pad,y1),world(outer,pad,y1),world(outer,from,y1),world(outer,to,y2),world(outer,arrive,y2),world(inner,arrive,y2));
   }
   out.push(world(inner,aisle,y));
   if(!b.angle){
    const r=2.55,start=x+r;
    out.push(world(start,aisle,y));
    for(let k=1;k<=5;k++){
     const a=k*Math.PI/10;
     out.push(world(start-r*Math.sin(a),aisle+side*r*(1-Math.cos(a)),y));
    }
    out.push(world(x,aisle+side*3,y));
   }else{
    // Pull alongside before reversing into the reserved longitudinal slot.
    out.push(world(x+b.w*.48,aisle+side*2.04,y));
    for(let k=1;k<=6;k++){
     const t=k/6,e=t*t*(3-2*t);
     out.push(world(mix(x+b.w*.48,x,t),mix(aisle+side*2.04,z,e),y));
    }
   }
   return compact([...out,pos]);
  };
  bays.push({id:lot.id+':g775-'+i+':'+(floor+1),floor:floor+1,road:entry.road,curb:entry.curb,pos,angle:s.angle,
   walkGate:{road:entry.road,curb:entry.curb,local:[entry.local[0]]},
   get local(){return path();},get pedestrian(){return path().reverse().map(p=>({...p,y:p.y+.06}));}});
 }
 return bays;
}

// Every cell represents exactly one square metre; row zero is the north edge.
export const USES={B:{name:'建物',color:'#c99e67',world:'#e3b576'},G:{name:'緑地',color:'#6eae75',world:'#79d58c'},P:{name:'駐車枠',color:'#728794',world:'#8ab5d3'},F:{name:'農地',color:'#aa7949',world:'#c9985c'},S:{name:'舗装・通路',color:'#c3c7c7',world:'#d2d9d9'}};
export function createLayout(w,d,fill='B'){w=Math.max(1,Math.round(w));d=Math.max(1,Math.round(d));return {w,d,cells:fill.repeat(w*d)}}
export function validLayout(p,w=p?.w,d=p?.d){return !!p&&p.w===w&&p.d===d&&Number.isInteger(w)&&Number.isInteger(d)&&w>0&&d>0&&typeof p.cells==='string'&&p.cells.length===w*d&&!/[^BGPFSX]/.test(p.cells)}
export function useCounts(p){const c={B:0,G:0,P:0,F:0,S:0};for(const v of p.cells)if(v!=='X')c[v]++;return c}
export function boundsOf(p,value='B'){let minX=p.w,minZ=p.d,maxX=-1,maxZ=-1,count=0;for(let z=0;z<p.d;z++)for(let x=0;x<p.w;x++)if(p.cells[z*p.w+x]===value){minX=Math.min(minX,x);minZ=Math.min(minZ,z);maxX=Math.max(maxX,x);maxZ=Math.max(maxZ,z);count++}return count?{x:minX,z:minZ,w:maxX-minX+1,d:maxZ-minZ+1,count,rectangular:count===(maxX-minX+1)*(maxZ-minZ+1)}:null}
export function resizeLayout(p,w,d,fill='B'){const c=Array(w*d).fill(fill);for(let z=0;z<Math.min(d,p.d);z++)for(let x=0;x<Math.min(w,p.w);x++)c[z*w+x]=p.cells[z*p.w+x];const next={...p,w,d,cells:c.join('')};return Array.isArray(p.bayMarks)?withBayMarks(next,p.bayMarks):next}
export function rotateLayout(p){const c=Array(p.w*p.d);for(let z=0;z<p.d;z++)for(let x=0;x<p.w;x++)c[x*p.d+(p.d-1-z)]=p.cells[z*p.w+x];const next={...p,w:p.d,d:p.w,cells:c.join('')};return Array.isArray(p.bayMarks)?withBayMarks(next,p.bayMarks.map(b=>({x:p.d-b.z,z:b.x,w:b.d,d:b.w,angle:b.angle?0:Math.PI/2,...(Number.isInteger(b.entry760)?{entry760:[3,2,0,1][b.entry760]}:{})}))):next}
export function paintRect(p,a,b,kind){const cells=p.cells.split(''),x0=Math.max(0,Math.min(a.x,b.x)),x1=Math.min(p.w-1,Math.max(a.x,b.x)),z0=Math.max(0,Math.min(a.z,b.z)),z1=Math.min(p.d-1,Math.max(a.z,b.z));for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++)if(cells[z*p.w+x]!=='X')cells[z*p.w+x]=kind;return paintedLayout(p,cells)}
export function paintLine(p,a,b,kind){let x=a.x,z=a.z,dx=Math.abs(b.x-x),dz=-Math.abs(b.z-z),sx=x<b.x?1:-1,sz=z<b.z?1:-1,err=dx+dz,cells=p.cells.split('');for(;;){if(x>=0&&x<p.w&&z>=0&&z<p.d&&cells[z*p.w+x]!=='X')cells[z*p.w+x]=kind;if(x===b.x&&z===b.z)break;const e=2*err;if(e>=dz){err+=dz;x+=sx}if(e<=dx){err+=dx;z+=sz}}return paintedLayout(p,cells)}
export function rectangles(p,kind){const out=[],active=new Map();for(let z=0;z<p.d;z++){let next=new Map();for(let x=0;x<p.w;){if(p.cells[z*p.w+x]!==kind){x++;continue}let x0=x;while(x<p.w&&p.cells[z*p.w+x]===kind)x++;const k=x0+':'+(x-x0);let r=active.get(k);if(r)r.d++;else{r={x:x0,z,w:x-x0,d:1};out.push(r)}next.set(k,r)}active.clear();for(const [k,v] of next)active.set(k,v)}return out}
export function perimeter(p,kind='B'){const result=[],at=(x,z)=>x>=0&&z>=0&&x<p.w&&z<p.d&&p.cells[z*p.w+x]===kind;
 // Grid edge coordinates (not cell centers), merged along the same wall face.
 for(let z=0;z<=p.d;z++)for(const side of [-1,1])for(let x=0;x<p.w;){const isEdge=x=>side===-1?at(x,z)&&!at(x,z-1):at(x,z-1)&&!at(x,z);if(!isEdge(x)){x++;continue}let a=x;while(x<p.w&&isEdge(x))x++;result.push({axis:'z',side,line:z,start:a,length:x-a})}
 for(let x=0;x<=p.w;x++)for(const side of [-1,1])for(let z=0;z<p.d;){const isEdge=z=>side===-1?at(x,z)&&!at(x-1,z):at(x-1,z)&&!at(x,z);if(!isEdge(z)){z++;continue}let a=z;while(z<p.d&&isEdge(z))z++;result.push({axis:'x',side,line:x,start:a,length:z-a})}
 return result;
}
function oldParkingSpots(p){
 const spots=[],cell=(x,z)=>x>=0&&z>=0&&x<p.w&&z<p.d?p.cells[Math.floor(z)*p.w+Math.floor(x)]:null;
 for(const r of rectangles(p,'P')){
  const nZ=r.d>=5?Math.floor(r.w/2.5)*Math.floor(r.d/5):0,nX=r.w>=5?Math.floor(r.d/2.5)*Math.floor(r.w/5):0;
  // Older automatic lots saved painted rectangles instead of bay marks.
  // Equal-capacity rectangles must face their actual aisle, not always north.
  let zFacing=nZ>=nX;
  if(p.parkingAuto&&nZ===nX&&nZ){
   let zScore=0,xScore=0;
   for(let i=0;i<r.w;i++)for(const d of [r.z-.5,r.z+r.d+.5])if(cell(r.x+i+.5,d)==='S')zScore++;
   for(let j=0;j<r.d;j++)for(const x of [r.x-.5,r.x+r.w+.5])if(cell(x,r.z+j+.5)==='S')xScore++;
   if(xScore>zScore)zFacing=false;
  }
  if(zFacing&&nZ){for(let z=0;z<Math.floor(r.d/5);z++)for(let x=0;x<Math.floor(r.w/2.5);x++)spots.push({x:r.x+x*2.5+1.25,z:r.z+z*5+2.5,angle:0,w:2.5,d:5})}
  else if(nX){for(let x=0;x<Math.floor(r.w/5);x++)for(let z=0;z<Math.floor(r.d/2.5);z++)spots.push({x:r.x+x*5+2.5,z:r.z+z*2.5+1.25,angle:Math.PI/2,w:5,d:2.5})}
 }
 return spots;
}
// Manual bays are stored independently; adjacent and mixed orientations
// never merge back into one painted rectangle. Legacy layouts stay readable
// without rewriting a save until the player changes parking in that lot.
const bayContains=(b,x,z)=>x>=b.x-b.w/2 && x<b.x+b.w/2 && z>=b.z-b.d/2 && z<b.z+b.d/2;
const bayFits=(p,b)=>Number.isFinite(b.x)&&Number.isFinite(b.z)&&
 ((b.w>=2.5&&b.w<=3&&b.d===5&&!b.angle)||(b.w===5&&b.d>=2.5&&b.d<=3&&b.angle===Math.PI/2))&&
 b.x-b.w/2>=0&&b.x+b.w/2<=p.w&&b.z-b.d/2>=0&&b.z+b.d/2<=p.d&&cellsInBay(p,b).every(i=>p.cells[i]!=='X');
const overlap=(a,b)=>Math.abs(a.x-b.x)<(a.w+b.w)/2-.0001&&Math.abs(a.z-b.z)<(a.d+b.d)/2-.0001;
function cellsInBay(p,b){
 const out=[];
 for(let z=Math.max(0,Math.floor(b.z-b.d/2));z<Math.min(p.d,Math.ceil(b.z+b.d/2));z++)
  for(let x=Math.max(0,Math.floor(b.x-b.w/2));x<Math.min(p.w,Math.ceil(b.x+b.w/2));x++)
   if(bayContains(b,x+.5,z+.5))out.push(z*p.w+x);
 return out;
}
export function parkingSpots(p){
 if(!Array.isArray(p.bayMarks))return oldParkingSpots(p);
 return p.bayMarks.filter(b=>b&&bayFits(p,b)&&cellsInBay(p,b).every(i=>p.cells[i]==='P'));
}
export function withBayMarks(p,marks){
 const cells=p.cells.replaceAll('P','S').split(''),kept=[];
 for(const b of marks)if(b&&bayFits(p,b)&&!kept.some(q=>overlap(b,q))){
  for(const i of cellsInBay(p,b))cells[i]='P';
  kept.push(b);
 }
 const {parkingLaneArea,...meta}=p;
 return {...meta,cells:cells.join(''),bayMarks:kept,parkingAuto:false};
}
function paintedLayout(p,cells){
 const next={...p,cells:cells.join('')};
 if(!Array.isArray(p.bayMarks))return next;
 return withBayMarks(next,p.bayMarks.filter(b=>bayFits(p,b)&&cellsInBay(p,b).every(i=>cells[i]==='P')));
}
export function bayAtCell(p,cell,turn=0){
 const w=turn?5:3,d=turn?3:5;
 if(p.w<w||p.d<d)return null;
 const x=Math.max(0,Math.min(p.w-w,cell.x-Math.floor(w/2)))+w/2,
       z=Math.max(0,Math.min(p.d-d,cell.z-Math.floor(d/2)))+d/2;
 return {x,z,w,d,angle:turn?Math.PI/2:0};
}
export function selectBay(p,cell){
 return parkingSpots(p).find(b=>bayContains(b,cell.x+.5,cell.z+.5))||null;
}
export function addParkingBay(p,b){
 if(!b||!bayFits(p,b)||parkingSpots(p).some(q=>overlap(b,q)))return null;
 return withBayMarks(p,[...parkingSpots(p),b]);
}
export function removeParkingBay(p,b){
 const spots=parkingSpots(p),kept=spots.filter(q=>q.x!==b.x||q.z!==b.z||q.angle!==b.angle);
 return kept.length===spots.length?p:withBayMarks(p,kept);
}
export function snapCenter(v,size){return Math.round(v-size/2)+size/2}

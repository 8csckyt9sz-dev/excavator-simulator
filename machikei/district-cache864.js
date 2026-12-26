// Runtime-only spatial dependency cache. Saves and simulation results remain unchanged.
// A lot's own access or a neighbour within the widest frontage/coverage test
// can change; retain the rest. Any change to the road/walk network invalidates all.
const CELL=64;
const key=(x,z)=>x+','+z;
const box=o=>({x:o.x,z:o.z,w:o.w,d:o.d});
const near=(a,b,pad)=>Math.abs(a.x-b.x)<=(a.w+b.w)/2+pad&&Math.abs(a.z-b.z)<=(a.d+b.d)/2+pad;
const stateOf=o=>({o,b:box(o),sig:[o.type,o.x,o.z,o.w,o.d,o.bw,o.bd,o.floors,o.facing769,o.job758?.from===0,o.layout,o.layout?.w,o.layout?.d,o.layout?.cells,o.layout?.roomPlan759,JSON.stringify(o.layout?.basement778??null),JSON.stringify(o.layout?.bayMarks??null),JSON.stringify(o.layout?.garagePlan775??null),o.layout?.undergroundDepth760,o.layout?.facing769]});
const equal=(a,b)=>a?.o===b.o&&a.sig.length===b.sig.length&&a.sig.every((v,i)=>v===b.sig[i]);
function spatial(rows){
 const bins=new Map();
 const each=(b,pad,fn)=>{
  for(let i=Math.floor((b.x-b.w/2-pad)/CELL);i<=Math.floor((b.x+b.w/2+pad)/CELL);i++)
   for(let j=Math.floor((b.z-b.d/2-pad)/CELL);j<=Math.floor((b.z+b.d/2+pad)/CELL);j++)fn(key(i,j));
 };
 for(const [id,row] of rows)each(row.b,0,k=>{if(!bins.has(k))bins.set(k,[]);bins.get(k).push(id);});
 return (b,pad)=>{const ids=new Set();each(b,pad,k=>{for(const id of bins.get(k)||[])if(near(b,rows.get(id).b,pad))ids.add(id);});return ids;};
}
export function districtCache864(pad=18){
 let previous=new Map(),generation=null,values=new Map(),dirty=new Set();
 return {
  update(lots,network){
   const next=new Map(lots.map(o=>[o.id,stateOf(o)]));
   dirty=new Set();
   const changedNetwork=network!==generation;
   if(changedNetwork){values.clear();for(const id of next.keys())dirty.add(id);generation=network;}
   else{
    const changed=[];
    for(const [id,row] of next)if(!equal(previous.get(id),row))changed.push(id);
    for(const id of previous.keys())if(!next.has(id))changed.push(id);
    if(changed.length){const oldNear=spatial(previous),newNear=spatial(next);
     for(const id of changed){
      dirty.add(id);
      for(const b of [previous.get(id)?.b,next.get(id)?.b])if(b){
       for(const n of oldNear(b,pad))dirty.add(n);
       for(const n of newNear(b,pad))dirty.add(n);
      }
     }
     for(const id of dirty)values.delete(id);
    }
   }
   previous=next;
   return {dirty:new Set(dirty),networkChanged:changedNetwork};
  },
  get(id,build,variant=''){
   const found=values.get(id);if(found&&found.variant===variant)return found.value;
   const value=build();values.set(id,{variant,value});return value;
  },
  clear(){previous.clear();values.clear();generation=null;dirty.clear();}
 };
}

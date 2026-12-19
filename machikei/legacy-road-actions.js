// Explicit disposal of legacy lattice connections. A junction node shared with
// a metred road survives if at least one of its new street links survives.
const key=r=>r.x+','+r.z;
export function legacyRemoval773(roads,edges){
 const removedEdges=[],keptEdges=[],keep=new Set(),legacy=new Set();
 for(const e of edges){
  const isLegacy=e[2]==null;
  (isLegacy?removedEdges:keptEdges).push(e);
  const set=isLegacy?legacy:keep;set.add(e[0]);set.add(e[1]);
 }
 const removedRoads=[],keptRoads=[];
 for(const r of roads){
  const k=key(r);
  const remove=!keep.has(k)&&(!r.meter760||legacy.has(k));
  (remove?removedRoads:keptRoads).push(r);
 }
 return {removedEdges,keptEdges,removedRoads,keptRoads};
}
export function roadStamp773(roads,edges){
 // Canonicalize without treating decoration or render-only attributes as a road edit.
 const nodes=roads.map(r=>[key(r),r.type,r.lanes??0,r.laneW??null,r.side??null,
  !!r.oneWay,r.inDx??null,r.inDz??null,r.outDx??null,r.outDz??null,!!r.meter760,!!r.grid762]).sort((a,b)=>a[0].localeCompare(b[0]));
 const links=edges.map(e=>JSON.stringify(e)).sort();
 return JSON.stringify([nodes,links]);
}

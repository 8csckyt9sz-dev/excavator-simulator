// Stable per-type municipal inventory numbers. No custom names, no renumbering
// on relocation/extension/deletion and no change to existing simulation IDs.
export function isDirectoryLot865(o,defs){
 return !!o&&!!defs[o.type]&&defs[o.type][6]!=='road'&&o.type!=='tree';
}
function registry865(state){
 if(!state.buildingNumbers865||typeof state.buildingNumbers865!=='object'||Array.isArray(state.buildingNumbers865))state.buildingNumbers865={};
 return state.buildingNumbers865;
}
export function registerBuilding865(state,o,defs){
 if(!isDirectoryLot865(o,defs))return null;
 const used=registry865(state),next=Number.isSafeInteger(used[o.type])&&used[o.type]>0?used[o.type]:0;
 if(Number.isSafeInteger(o.directoryNo865)&&o.directoryNo865>0){
  used[o.type]=Math.max(next,o.directoryNo865);return o.directoryNo865;
 }
 o.directoryNo865=next+1;used[o.type]=o.directoryNo865;return o.directoryNo865;
}
export function migrateBuildingNumbers865(state,defs){
 const entries=state.lots.filter(o=>isDirectoryLot865(o,defs)).sort((a,b)=>a.id-b.id);
 const seen=new Map();let changed=false;
 for(const o of entries){
  let set=seen.get(o.type);if(!set)seen.set(o.type,set=new Set());
  if(Number.isSafeInteger(o.directoryNo865)&&o.directoryNo865>0&&!set.has(o.directoryNo865)){
   set.add(o.directoryNo865);registerBuilding865(state,o,defs);
  }else if(o.directoryNo865!=null){delete o.directoryNo865;changed=true;}
 }
 for(const o of entries)if(!Number.isSafeInteger(o.directoryNo865)||o.directoryNo865<1){registerBuilding865(state,o,defs);changed=true;}
 return changed;
}
export const buildingName865=(o,defs)=>defs[o.type][0]+(Number.isSafeInteger(o.directoryNo865)&&o.directoryNo865>0?o.directoryNo865:'');
const norm=s=>String(s??'').normalize('NFKC').toLowerCase().replace(/\s/g,'');
export function directoryRows865(lots,defs,category,activity){
 return lots.filter(o=>isDirectoryLot865(o,defs)).map(o=>({id:o.id,type:o.type,category:category(o),name:buildingName865(o,defs),label:defs[o.type][0],number:o.directoryNo865,status:o.demolition790?'解体中':o.job758?.from===0?'建設中':o.job758?'増築中':'完成',
  w:o.w,d:o.d,floors:o.floors||0,activity:activity.get(o.id)||{},lot:o})).sort((a,b)=>a.label.localeCompare(b.label,'ja')||a.number-b.number||a.id-b.id);
}
export function filterDirectory865(rows,{category='',type='',query='',page=0,size=24}={}){
 const cat=rows.filter(r=>!category||r.category===category),grouped=new Map();
 for(const r of cat){const entry=grouped.get(r.type)||{type:r.type,label:r.label,count:0};entry.count++;grouped.set(r.type,entry);}
 const q=norm(query),found=cat.filter(r=>(!type||r.type===type)&&(!q||norm(r.name).includes(q)));
 const pages=Math.max(1,Math.ceil(found.length/size)),current=Math.min(Math.max(0,page),pages-1);
 return {total:found.length,pages,page:current,types:[...grouped.values()],rows:found.slice(current*size,(current+1)*size)};
}

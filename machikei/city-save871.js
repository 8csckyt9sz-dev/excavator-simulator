// A city can exceed the small synchronous localStorage quota. Keep the original
// key compatible, plus a compact emergency copy, and transactionally store
// the latest and preceding snapshots in IndexedDB.
export const validCity871=s=>s?.version===1&&Array.isArray(s.lots)&&Array.isArray(s.roads)&&Number.isFinite(s.money);
const stamp=s=>Number.isFinite(s?.saveStamp871)?s.saveStamp871:0;
// Repeated autosaves contain mostly unchanged parcel layouts. Cache each
// immutable cell string against its owning object; edits invalidate by value,
// and the cache is garbage collected with demolished/replaced parcels.
const cellCache874=new WeakMap();
export function packCity871(state){
 return JSON.stringify(state,function(key,v){
  if(key!=='cells'||typeof v!=='string'||v.length<64||v.length>3000000)return v;
  const previous=cellCache874.get(this);
  if(previous?.raw===v)return previous.packed;
  const remember=packed=>{cellCache874.set(this,{raw:v,packed});return packed;};
  if(/[^BGPFSX]/.test(v))return remember(v);
  const runs=[];let size=0;for(let i=0;i<v.length;){let j=i+1;while(j<v.length&&v[j]===v[i])j++;const part=v[i]+(j-i).toString(36);size+=part.length+1;if(size+20>=v.length)return remember(v);runs.push(part);i=j;}
  const rle=runs.join('.');
  return remember(rle.length+20<v.length?{rle871:rle}:v);
 });
}
export function unpackCity871(value){
 if(typeof value!=='string')return null;
 try{
  const s=JSON.parse(value,(k,v)=>{
   if(k!=='cells'||!v||typeof v!=='object'||typeof v.rle871!=='string')return v;
   let total=0;const chunks=[];
   for(const run of v.rle871.split('.')){
    if(!/^[BGPFSX][0-9a-z]+$/.test(run))throw Error('invalid cell run');
    const n=parseInt(run.slice(1),36);total+=n;
    if(!n||total>3000000)throw Error('invalid grid size');
    chunks.push(run[0].repeat(n));
   }
   return chunks.join('');
  });
  return validCity871(s)?s:null;
 }catch{return null}
}
const request=r=>new Promise((resolve,reject)=>{r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error||Error('storage read'));});
const transactionDone=t=>new Promise((resolve,reject)=>{t.oncomplete=()=>resolve();t.onabort=t.onerror=()=>reject(t.error||Error('storage write'));});
export function openCityDB871(idb,name){
 if(!idb)return Promise.reject(Error('database unavailable'));
 return new Promise((resolve,reject)=>{
  let done=false;const timeout=setTimeout(()=>{done=true;reject(Error('database timeout'));},4000);
  try{
   const r=idb.open(name+'-db871',1);
   r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains('city'))r.result.createObjectStore('city');};
   r.onerror=()=>{clearTimeout(timeout);if(!done)reject(r.error);done=true;};
   r.onsuccess=()=>{clearTimeout(timeout);if(done){r.result.close();return;}done=true;resolve(r.result);};
  }catch(e){clearTimeout(timeout);done=true;reject(e);}
 });
}
// A fallback is safe to recover only when based on the database revision
// actually read by this session. Old compact/raw saves remain importable.
function readEmergency876(raw){
 try{const r=JSON.parse(raw);return Number.isFinite(r?.base)&&Number.isFinite(r?.stamp)&&typeof r.packed==='string'?r:null;}catch{return null;}
}
const recordStamp876=r=>Number.isFinite(r?.stamp)?r.stamp:stamp(unpackCity871(r?.packed??r));
export function createCityStore871({storage,idb,key='machikei-real-v1',now=()=>Date.now(),open=openCityDB871}={}){
 let db=null,serial=Promise.resolve(),lastStamp=0,baseDbStamp=0,lastEmergencyStamp=0,hasRead=false,blocked=false,invalidLatest=false;
 const compactKey=key+'-compact871',emergencyKey=key+'-emergency876';
 function localRead(k){try{return {raw:storage?.getItem(k)??null,ok:!!storage};}catch{return {raw:null,ok:false};}}
 function localWrite(k,value){try{storage.setItem(k,value);return storage.getItem(k)===value;}catch{return false;}}
 async function load(){
  hasRead=false;blocked=false;
  const raw=localRead(key),compact=localRead(compactKey),emergency=localRead(emergencyKey);
  const e=readEmergency876(emergency.raw),localCandidates=[unpackCity871(raw.raw),unpackCity871(compact.raw)].filter(Boolean);
  const localEmergency=e&&unpackCity871(e.packed);
  lastEmergencyStamp=e?.stamp||0;
  let latest=null,previous=null;
  try{
   db=await open(idb,key);
   const t=db.transaction('city','readonly'),store=t.objectStore('city');
   [latest,previous]=await Promise.all([request(store.get('latest')),request(store.get('previous'))]);
  }catch{
   try{db?.close();}catch{}db=null;
   // Never start a fresh town, or autosave a stale local fallback, while an
   // authoritative database read is unavailable. Local data is export-only.
   const local=[...localCandidates,...(localEmergency?[localEmergency]:[])].sort((a,b)=>stamp(b)-stamp(a))[0]||null;
   return {state:local,dbProblem:true,readOnly:true};
  }
  baseDbStamp=recordStamp876(latest);
  const dbLatest=unpackCity871(latest?.packed??latest),dbPrevious=unpackCity871(previous?.packed??previous);
  invalidLatest=!!latest&&!dbLatest;
  // A corrupt database with no valid previous revision cannot be replaced
  // with an older legacy fallback. The fallback remains exportable.
  if((latest!=null||previous!=null)&&!dbLatest&&!dbPrevious){
   const local=[...localCandidates,...(localEmergency?[localEmergency]:[])].sort((a,b)=>stamp(b)-stamp(a))[0]||null;
   return {state:local,dbProblem:true,readOnly:true};
  }
  const candidates=[...localCandidates,dbLatest,dbPrevious].filter(Boolean);
  // A tab that was superseded can leave its last synchronous emergency copy;
  // a later authoritative DB revision invalidates that branch, regardless of
  // its wall-clock timestamp. Never choose that stale emergency over the DB.
  if(localEmergency&&e.stamp===stamp(localEmergency)&&(e.base===baseDbStamp||e.stamp===baseDbStamp))candidates.push(localEmergency);
  candidates.sort((a,b)=>stamp(b)-stamp(a));
  const best=candidates[0]||null;lastStamp=Math.max(stamp(best),baseDbStamp,lastEmergencyStamp);
  if(!best&&localEmergency)return {state:localEmergency,dbProblem:true,readOnly:true};
  if(!best&&(raw.raw!=null||compact.raw!=null||emergency.raw!=null||latest!=null||previous!=null))throw Error('saved city could not be read');
  if(!best&&(!raw.ok||!compact.ok||!emergency.ok))return {state:null,dbProblem:false,readOnly:true};
  hasRead=true;
  return {state:best,dbProblem:false,readOnly:false};
 }
 function write(state,{syncLocal=true}={}){
  if(!hasRead||blocked)return Promise.resolve({ok:false,local:false,db:false,reason:blocked?'superseded':'unread'});
  if(!validCity871(state))return Promise.resolve({ok:false,local:false,db:false});
  const observed=readEmergency876(localRead(emergencyKey).raw);
  if(observed&&observed.stamp>lastEmergencyStamp&&observed.base===baseDbStamp){blocked=true;return Promise.resolve({ok:false,local:false,db:false,reason:'superseded'});}
  const when=Math.max(now(),lastStamp+1,stamp(state)+1);lastStamp=when;state.saveStamp871=when;
  let packed;
  try{packed=packCity871(state);}catch{return Promise.resolve({ok:false,local:false,db:false});}
  let local=false,localBase=baseDbStamp;
  function emergencyCopy(base){
   const existing=readEmergency876(localRead(emergencyKey).raw);
   if(existing&&(existing.stamp>lastEmergencyStamp||existing.stamp>when))return false;
   const ok=localWrite(emergencyKey,JSON.stringify({base,stamp:when,packed}));
   if(ok){lastEmergencyStamp=when;localBase=base;}
   return ok;
  }
  // A synchronous emergency copy protects a pagehide. It cannot outrank a
  // different DB revision, and never replaces the old raw or compact files.
  if(syncLocal)local=emergencyCopy(baseDbStamp);
  const saveDB=async()=>{
   if(blocked)return {ok:false,local:false,db:false,reason:'superseded'};
   let stored=false,superseded=false,wrote=false;
   try{
    const t=db.transaction('city','readwrite'),done=transactionDone(t),s=t.objectStore('city'),r=s.get('latest');
    r.onsuccess=()=>{
     const prior=r.result,priorStamp=recordStamp876(prior);
     // Compare against the revision this session actually read/committed,
     // not the current wall-clock. A later timestamp cannot authorize
     // overwriting data another tab has since committed.
     if(priorStamp!==baseDbStamp){superseded=true;return;}
     if(prior&&!invalidLatest)s.put(prior,'previous');
     s.put({stamp:when,packed},'latest');wrote=true;
    };
    await done;
    if(wrote&&!superseded){stored=true;baseDbStamp=when;invalidLatest=false;}
   }catch{}
   if(superseded){blocked=true;return {ok:false,local:false,db:false,reason:'superseded'};}
   // If a previously queued save committed since the emergency copy was
   // created, retag the fallback to the current known base on failure.
   if(!stored&&(!local||localBase!==baseDbStamp))local=emergencyCopy(baseDbStamp);
   return {ok:stored||local,local,db:stored,stamp:when,bytes:packed.length};
  };
  const result=serial.then(saveDB,saveDB);serial=result.catch(()=>{});return result;
 }
 async function clear(){
  await serial;if(!hasRead||blocked||![key,compactKey,emergencyKey].every(k=>localRead(k).ok))throw Error('unread or superseded city');
  const observed=readEmergency876(localRead(emergencyKey).raw);if(observed&&observed.stamp>lastEmergencyStamp){blocked=true;throw Error('newer local city exists');}
  let conflict=false;
  const t=db.transaction('city','readwrite'),done=transactionDone(t),s=t.objectStore('city'),r=s.get('latest');
  r.onsuccess=()=>{if(recordStamp876(r.result)!==baseDbStamp){conflict=true;return;}s.clear();};
  await done;if(conflict){blocked=true;throw Error('newer city exists');}
  storage.removeItem(key);storage.removeItem(compactKey);storage.removeItem(emergencyKey);lastStamp=baseDbStamp=lastEmergencyStamp=0;
 }
 return {load,write,clear};
}

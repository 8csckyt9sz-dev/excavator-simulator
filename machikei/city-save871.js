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
export function createCityStore871({storage,idb,key='machikei-real-v1',now=()=>Date.now(),open=openCityDB871}={}){
 let db=null,serial=Promise.resolve(),lastStamp=0,hasRead=false,dbProblem=false;
 const compactKey=key+'-compact871';
 function localRead(k){try{return {raw:storage?.getItem(k)??null,ok:true};}catch{return {raw:null,ok:false};}}
 function localWrite(k,value){try{storage.setItem(k,value);return storage.getItem(k)===value;}catch{return false;}}
 async function load(){
  const raw=localRead(key),compact=localRead(compactKey),candidates=[unpackCity871(raw.raw),unpackCity871(compact.raw)].filter(Boolean);
  let dbRaw=false;
  try{
   db=await open(idb,key);
   const t=db.transaction('city','readonly'),store=t.objectStore('city');
   const [latest,previous]=await Promise.all([request(store.get('latest')),request(store.get('previous'))]);
   dbRaw=latest!=null||previous!=null;
   for(const v of [latest,previous]){const s=unpackCity871(v?.packed??v);if(s)candidates.push(s);}
   hasRead=true;
  }catch{dbProblem=true;try{db?.close();}catch{}db=null;}
  candidates.sort((a,b)=>stamp(b)-stamp(a));
  const best=candidates[0]||null;lastStamp=stamp(best);
  // A corrupt record must not silently be replaced by an empty town.
  if(!best&&(raw.raw!=null||compact.raw!=null||dbRaw||!raw.ok&&dbProblem))throw Error('saved city could not be read');
  return {state:best,dbProblem};
 }
 function write(state,{syncLocal=true}={}){
  if(!validCity871(state))return Promise.resolve({ok:false,local:false,db:false});
  const when=Math.max(now(),lastStamp+1,stamp(state)+1);lastStamp=when;state.saveStamp871=when;
  let packed;
  try{packed=packCity871(state);}catch{return Promise.resolve({ok:false,local:false,db:false});}
  // The compact copy normally takes far less space than raw parcel grids.
  // Never erase the previous legacy snapshot to make room for a new one.
  let local=false;
  if(syncLocal||!db){
   local=localWrite(compactKey,packed);
   if(!local){try{local=localWrite(key,JSON.stringify(state));}catch{}}
  }
  const saveDB=async()=>{
   let stored=false;
   if(db&&hasRead){
    try{
     const t=db.transaction('city','readwrite'),done=transactionDone(t),s=t.objectStore('city'),r=s.get('latest');
     // The read and writes stay in a single transaction, including when two
     // same-origin tabs race. Do not overwrite a newer committed snapshot.
     r.onsuccess=()=>{
      const prior=r.result,priorStamp=Number.isFinite(prior?.stamp)?prior.stamp:stamp(unpackCity871(prior));
      if(priorStamp>when)return;
      if(prior)s.put(prior,'previous');
      s.put({stamp:when,packed},'latest');
     };
     await done;stored=true;
    }catch{}
   }
   // If IndexedDB failed, try local fallback even for ordinary autosave.
   if(!stored&&!local){local=localWrite(compactKey,packed);if(!local){try{local=localWrite(key,JSON.stringify(unpackCity871(packed)));}catch{}}}
   return {ok:stored||local,local,db:stored,stamp:when,bytes:packed.length};
  };
  const result=serial.then(saveDB,saveDB);serial=result.catch(()=>{});return result;
 }
 async function clear(){
  await serial;
  if(db&&hasRead){const t=db.transaction('city','readwrite'),done=transactionDone(t);t.objectStore('city').clear();await done;}
  storage.removeItem(key);storage.removeItem(compactKey);lastStamp=0;
 }
 return {load,write,clear};
}

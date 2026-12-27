function gohanAutoMergePreserving(base,local,remote){
 const stable=v=>v===undefined?'undefined':v===null||typeof v!=='object'?JSON.stringify(v):Array.isArray(v)?'['+v.map(stable).join(',')+']':'{'+Object.keys(v).sort().map(k=>JSON.stringify(k)+':'+stable(v[k])).join(',')+'}';
 const eq=(a,b)=>stable(a)===stable(b);
 const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
 const collections=new Set(['stock','recipes','logs','shopping','wish','priceHistory']);
 const conflicts=[];
 function merge(b,l,r,path,label){
  if(eq(l,r))return l;
  if(eq(b,l))return r;
  if(eq(b,r))return l;
  let key=path.length===1?path[0].key:null;
  if(key==='imports'&&Array.isArray(l)&&Array.isArray(r))return [...new Set([...l,...r])];
  if(collections.has(key)&&Array.isArray(l)&&Array.isArray(r)&&(b===undefined||Array.isArray(b))){
   const maps=[b||[],l,r].map(a=>new Map(a.map(x=>[x.id,x])));
   const ids=[...new Set([...maps[2].keys(),...maps[1].keys(),...maps[0].keys()])];
   return ids.map(id=>{let x=maps[0].get(id),y=maps[1].get(id),z=maps[2].get(id);return merge(x,y,z,[...path,{id}],(y||z||x)?.name||id)}).filter(x=>x!==undefined);
  }
  if(obj(l)&&obj(r)&&(b===undefined||obj(b))){
   const out={};
   for(const k of new Set([...Object.keys(b||{}),...Object.keys(l),...Object.keys(r)])){
    if(['__proto__','constructor','prototype'].includes(k))throw Error('不正な項目名');
    const v=merge(b?.[k],l[k],r[k],[...path,{key:k}],label);
    if(v!==undefined)out[k]=v;
   }
   return out;
  }
  conflicts.push({path,label:label||path.map(x=>x.key||x.id).join(' / '),localPresent:l!==undefined,remotePresent:r!==undefined,local:l,remote:r});
  return l;
 }
 return {data:merge(base,local,remote,[],''),conflicts};
}
function chatAutoInstall(){
 const KEY='gohan-auto-key-v3',REV='gohan-auto-rev-v3',MIG='gohan-auto-migration-v3',BASE='gohan-auto-base-v3',RECOVERY='gohan-auto-recovery-v3',CONFLICTS='gohan-auto-conflicts-v3';
 let busy=false,shown='',lastFetch=0;
 const hex=b=>Array.from(b,x=>x.toString(16).padStart(2,'0')).join('');
 const bytes=h=>Uint8Array.from(h.match(/../g),x=>parseInt(x,16));
 const clone=d=>JSON.parse(JSON.stringify(d));
 const valid=d=>d&&['stock','recipes','logs','shopping'].every(k=>Array.isArray(d[k])&&d[k].every(x=>x&&typeof x.id==='string'&&/^[a-z0-9]+$/i.test(x.id)));
 const key=()=>localStorage.getItem(KEY);
 const readConflicts=()=>{const v=JSON.parse(localStorage.getItem(CONFLICTS)||'[]');if(!Array.isArray(v))throw Error('保留内容の形式エラー');return v};
 function syncedStatus(){const n=readConflicts().length;status(n?'チャット更新済み・端末優先の保留 '+n+'件（連携で確認）':'チャットと連携済み');}
 function status(msg,error=false){shown=msg;let e=document.getElementById('cloudstate');if(e){e.hidden=false;e.textContent=msg;e.classList.toggle('warn',error)}}
 function download(obj,name){const blob=new Blob([JSON.stringify(obj,null,2)],{type:'application/json'});let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)}
 async function migrate(){
  try{
   if(cloudEnabled())throw Error('旧双方向連携を使用中です。解除前にバックアップを保存してください。');
   if(storageError)throw Error('端末保存エラー。データを保護するため中止しました。');
   // Export the actual local state without blocking on old network or decryption errors.
   let k=key(),id=localStorage.getItem(MIG);
   if(!k){k=hex(crypto.getRandomValues(new Uint8Array(32)));localStorage.setItem(KEY,k)}
   if(!id){id=hex(crypto.getRandomValues(new Uint8Array(16)));localStorage.setItem(MIG,id)}
   localStorage.setItem(RECOVERY,JSON.stringify(data));
   download({schema:'gohan-migration-v3',migrationId:id,key:k,exportedAt:new Date().toISOString(),legacySyncStatus:syncMessage,data:clone(data)},'gohan-migration.json');
   close();status('初回移行ファイルをChatGPTに送ってください');
  }catch(e){status('移行エラー：'+e.message,true);alert(e.message)}
 }
 async function pull(force=false){
  if(busy||(!force&&document.getElementById('dlg').open))return;
  const k=key();if(!k){if(!cloudEnabled())return legacySyncNow();return}
  if(!force&&Date.now()-lastFetch<15000)return;lastFetch=Date.now();busy=true;
  try{
   let r=await fetch('./chat-snapshot.json?t='+Date.now(),{cache:'no-store'});if(!r.ok)throw Error('配信取得失敗 '+r.status);
   let doc=await r.json();if(doc.schema!==3||doc.migrationId!==localStorage.getItem(MIG)){status('初回移行待ち：移行ファイルをChatGPTへ送信');return}
   if(!Number.isSafeInteger(doc.revision)||doc.revision<1||!/^[0-9a-f]{24}$/.test(doc.iv)||typeof doc.body!=='string')throw Error('配信形式エラー');
   let rev=Number(localStorage.getItem(REV)||0);if(doc.revision<rev)throw Error('古い配信を検出');if(doc.revision===rev){syncedStatus();return}
   let aes=await crypto.subtle.importKey('raw',bytes(k),'AES-GCM',false,['decrypt']);
   let plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes(doc.iv)},aes,Uint8Array.from(atob(doc.body),x=>x.charCodeAt(0)));
   let p=JSON.parse(new TextDecoder().decode(plain));if(p.revision!==doc.revision||p.migrationId!==doc.migrationId||!valid(p.data))throw Error('データ照合エラー');
   if(document.getElementById('dlg').open)return;
   let old=clone(data),base=localStorage.getItem(BASE)||localStorage.getItem(RECOVERY),next=clone(p.data);
   // Merge non-conflicting updates and keep the device value for any simultaneous edit.
   // Both versions of each conflict remain in a local journal for review.
   const merged=gohanAutoMergePreserving(base?JSON.parse(base):undefined,old,next);
   if(!valid(merged.data))throw Error('統合後のデータ照合エラー');
   const journal=readConflicts(),stamp=new Date().toISOString();
   const fresh=merged.conflicts.map((c,i)=>({...c,id:doc.revision+'-'+i,revision:doc.revision,detectedAt:stamp}));
   const combined=[...journal.filter(c=>!fresh.some(f=>JSON.stringify(f.path)===JSON.stringify(c.path))),...fresh];
   // Do not update revision/base before backup and the journal have been persisted.
   localStorage.setItem(RECOVERY,JSON.stringify(old));
   localStorage.setItem(CONFLICTS,JSON.stringify(combined));
   data=merged.data;save();if(storageError){data=old;throw Error('端末保存に失敗');}
   localStorage.setItem(BASE,JSON.stringify(p.data));localStorage.setItem(REV,String(doc.revision));syncedStatus();render();
  }catch(e){status('自動取得エラー：'+e.message,true)}finally{busy=false}
 }
 function settings(){const count=readConflicts().length;modal('<h2>チャット自動連携</h2><p>初回だけ、今の端末にある在庫・記録・レシピ・買い物・今日のデータをチャットに移行します。</p><p>GitHubトークンは不要です。移行後はチャットが更新したデータを自動で取得します。</p><p class="muted">端末で直接編集した内容は自動送信されません。チャット側に反映させる場合は移行ファイルを再送してください。両方向の自動送信が必要な場合のみ旧設定を使用してください。</p><p>'+esc(shown||'初回移行前')+'</p>'+ (count?button('保留中の競合を確認（'+count+'件）','autoConflicts()','full'):'')+button('初回移行ファイルを保存','autoMigrate()','full')+button('端末の退避データを保存','autoRecovery()')+button('旧双方向設定','cloudSettings()'))}

 function conflictValue(value,present){if(!present)return '（削除）';if(typeof value==='object')return JSON.stringify(value,null,2);return String(value)}
 function conflictsView(){
  let list=readConflicts();
  modal('<h2>保留中の競合</h2><p>端末の変更を保持したまま、他の更新は取り込み済みです。両方の値を保存しています。</p>'+ (list.length?list.map(c=>'<div class="card"><strong>'+esc(c.label)+'</strong><p class="muted">'+esc(c.path.map(x=>x.key||x.id).join(' / '))+'</p><p>端末側</p><pre style="white-space:pre-wrap;overflow-wrap:anywhere">'+esc(conflictValue(c.local,c.localPresent))+'</pre><p>チャット側</p><pre style="white-space:pre-wrap;overflow-wrap:anywhere">'+esc(conflictValue(c.remote,c.remotePresent))+'</pre><div class="row">'+button('端末側を保持',"autoResolve('"+c.id+"',false)") +button('チャット側を使う',"autoResolve('"+c.id+"',true)")+'</div></div>').join(''):'<p>保留はありません。</p>')+button('保留のバックアップを保存','autoConflictBackup()')+button('戻る','autoSettings()'));
 }
 function autoResolveConflict(id,useRemote){
  const list=readConflicts(),c=list.find(x=>x.id===id);if(!c)return;
  if(useRemote){
   let next=clone(data),target=next;
   if(!c.path.length)return alert('全体の競合は端末のデータを保護するため手動適用できません。');
   for(const step of c.path.slice(0,-1)){
    target=step.id!==undefined?(Array.isArray(target)?target.find(x=>x.id===step.id):undefined):target?.[step.key];
    if(target===undefined||target===null)return alert('端末側の項目が変更されています。保留を保存して確認してください。');
   }
   const last=c.path[c.path.length-1];let idx=last.id!==undefined&&Array.isArray(target)?target.findIndex(x=>x.id===last.id):-1;
   const actual=last.id!==undefined?(idx<0?undefined:target[idx]):target[last.key];
   if(JSON.stringify(actual)!==JSON.stringify(c.local))return alert('端末側が競合検出後に変更されています。上書きせず保護しました。');
   if(last.id!==undefined){if(!Array.isArray(target))return alert('項目の形式が変更されています。');if(c.remotePresent){if(idx>=0)target[idx]=c.remote;else target.push(c.remote)}else if(idx>=0)target.splice(idx,1)}
   else if(c.remotePresent)target[last.key]=c.remote;else delete target[last.key];
   if(!valid(next))return alert('データ形式が変わるため、変更を取り消しました。');
   localStorage.setItem(RECOVERY,JSON.stringify(data));let old=data;data=next;save();if(storageError){data=old;return}
  }
  localStorage.setItem(CONFLICTS,JSON.stringify(list.filter(x=>x.id!==id)));syncedStatus();render();conflictsView();
 }
 function conflictBackup(){download({conflicts:readConflicts()},'gohan-sync-conflicts.json')}
 function recovery(){let d=localStorage.getItem(RECOVERY);if(!d)return alert('退避データなし');download(JSON.parse(d),'gohan-recovery.json')}
 window.autoConflicts=conflictsView;window.autoResolve=autoResolveConflict;window.autoConflictBackup=conflictBackup;window.autoMigrate=migrate;window.autoSettings=settings;window.autoPull=pull;window.autoRecovery=recovery;window.autoReady=()=>!!key();setInterval(()=>{if(!document.hidden&&key())pull()},30000);
}
chatAutoInstall();

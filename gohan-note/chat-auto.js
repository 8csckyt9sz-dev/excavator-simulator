function chatAutoInstall(){
 const KEY='gohan-auto-key-v3',REV='gohan-auto-rev-v3',MIG='gohan-auto-migration-v3',BASE='gohan-auto-base-v3',RECOVERY='gohan-auto-recovery-v3';
 let busy=false,shown='',lastFetch=0;
 const hex=b=>Array.from(b,x=>x.toString(16).padStart(2,'0')).join('');
 const bytes=h=>Uint8Array.from(h.match(/../g),x=>parseInt(x,16));
 const clone=d=>JSON.parse(JSON.stringify(d));
 const valid=d=>d&&['stock','recipes','logs','shopping'].every(k=>Array.isArray(d[k])&&d[k].every(x=>x&&typeof x.id==='string'&&/^[a-z0-9]+$/i.test(x.id)));
 const key=()=>localStorage.getItem(KEY);
 function status(msg,error=false){shown=msg;let e=document.getElementById('cloudstate');if(e){e.hidden=false;e.textContent=msg;e.classList.toggle('warn',error)}}
 function download(obj,name){const blob=new Blob([JSON.stringify(obj,null,2)],{type:'application/json'});let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)}
 async function migrate(){
  try{
   if(cloudEnabled())throw Error('旧双方向連携を使用中です。解除前にバックアップを保存してください。');
   if(storageError)throw Error('端末保存エラー。データを保護するため中止しました。');
   if(localStorage.getItem('gohan-chat-sync-key-v1')){await legacySyncNow();if(syncMessage!=='チャット連携済み')throw Error('旧データの同期に失敗しました。旧設定を確認してください。');}
   let k=key(),id=localStorage.getItem(MIG);
   if(!k){k=hex(crypto.getRandomValues(new Uint8Array(32)));localStorage.setItem(KEY,k)}
   if(!id){id=hex(crypto.getRandomValues(new Uint8Array(16)));localStorage.setItem(MIG,id)}
   localStorage.setItem(RECOVERY,JSON.stringify(data));
   download({schema:'gohan-migration-v3',migrationId:id,key:k,exportedAt:new Date().toISOString(),data:clone(data)},'gohan-migration.json');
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
   let rev=Number(localStorage.getItem(REV)||0);if(doc.revision<rev)throw Error('古い配信を検出');if(doc.revision===rev){status('チャットと連携済み');return}
   let aes=await crypto.subtle.importKey('raw',bytes(k),'AES-GCM',false,['decrypt']);
   let plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes(doc.iv)},aes,Uint8Array.from(atob(doc.body),x=>x.charCodeAt(0)));
   let p=JSON.parse(new TextDecoder().decode(plain));if(p.revision!==doc.revision||p.migrationId!==doc.migrationId||!valid(p.data))throw Error('データ照合エラー');
   if(document.getElementById('dlg').open)return;
   let old=clone(data),base=localStorage.getItem(BASE),next=clone(p.data);
   if(base){try{next=gohanMerge(JSON.parse(base),old,next)}catch(e){throw Error('端末編集との競合。端末データを保護しました。移行ファイルを再送してください。')}}
   else{ // Initial import: preserve changes made after export instead of silently replacing them.
    let exported=localStorage.getItem(RECOVERY);if(exported)next=gohanMerge(JSON.parse(exported),old,next);
   }
   localStorage.setItem(RECOVERY,JSON.stringify(old));data=next;save();if(storageError){data=old;throw Error('端末保存に失敗');}
   localStorage.setItem(BASE,JSON.stringify(p.data));localStorage.setItem(REV,String(doc.revision));status('チャットと連携済み');render();
  }catch(e){status('自動取得エラー：'+e.message,true)}finally{busy=false}
 }
 function settings(){modal('<h2>チャット自動連携</h2><p>初回だけ、今の端末にある在庫・記録・レシピ・買い物・今日のデータをチャットに移行します。</p><p>GitHubトークンは不要です。移行後はチャットが更新したデータを自動で取得します。</p><p class="muted">端末で直接編集した内容は自動送信されません。チャット側に反映させる場合は移行ファイルを再送してください。両方向の自動送信が必要な場合のみ旧設定を使用してください。</p><p>'+esc(shown||'初回移行前')+'</p>'+button('初回移行ファイルを保存','autoMigrate()','full')+button('端末の退避データを保存','autoRecovery()')+button('旧双方向設定','cloudSettings()'))}
 function recovery(){let d=localStorage.getItem(RECOVERY);if(!d)return alert('退避データなし');download(JSON.parse(d),'gohan-recovery.json')}
 window.autoMigrate=migrate;window.autoSettings=settings;window.autoPull=pull;window.autoRecovery=recovery;window.autoReady=()=>!!key();setInterval(()=>{if(!document.hidden&&key())pull()},30000);
}
chatAutoInstall();

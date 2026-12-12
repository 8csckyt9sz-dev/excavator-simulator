function gohanMerge(base,local,remote,path='') {
  function stable(v){if(v===undefined)return 'undefined';if(v===null||typeof v!=='object')return JSON.stringify(v);if(Array.isArray(v))return '['+v.map(stable).join(',')+']';return '{'+Object.keys(v).sort().map(k=>JSON.stringify(k)+':'+stable(v[k])).join(',')+'}'}
  const same=(a,b)=>stable(a)===stable(b);
  const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
  if(same(local,remote))return local;
  if(same(base,local))return remote;
  if(same(base,remote))return local;
  if(path==='imports'&&[base,local,remote].every(Array.isArray))return [...new Set([...local,...remote])];
  if(['stock','recipes','logs','shopping','wish','priceHistory'].includes(path)&&[base,local,remote].every(Array.isArray)){
    const maps=[base,local,remote].map(a=>new Map(a.map(x=>[x.id,x])));
    const keys=[...new Set([...maps[2].keys(),...maps[1].keys(),...maps[0].keys()])];
    return keys.map(k=>gohanMerge(maps[0].get(k),maps[1].get(k),maps[2].get(k),path+'.'+k)).filter(x=>x!==undefined);
  }
  if(obj(base)&&obj(local)&&obj(remote)){
    const out={};
    for(const k of new Set([...Object.keys(base),...Object.keys(local),...Object.keys(remote)])){
      if(['__proto__','constructor','prototype'].includes(k))throw Error('不正な項目名');
      const v=gohanMerge(base[k],local[k],remote[k],path?path+'.'+k:k);
      if(v!==undefined)out[k]=v;
    }
    return out;
  }
  throw Error('同時編集の競合：'+(path||'全体')+'。端末・クラウドの両方を保持しました。');
}
function gohanCloudInstall(){
  const TOKEN='gohan-cloud-token-v2',BASE='gohan-cloud-base-v2',RECOVERY='gohan-cloud-recovery-v2';
  const URL='https://api.github.com/repos/8csckyt9sz-dev/files-mentioned-by-the-user-kubo/contents/gohan-note/state.json';
  let busy=false, applying=false, timer=null, status='双方向同期未設定';
  const clone=x=>JSON.parse(JSON.stringify(x));
  const get=k=>localStorage.getItem(k);
  const token=()=>get(TOKEN)||'';
  const canonical=x=>JSON.stringify(x, function(k,v){return v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])):v});
  const equal=(a,b)=>canonical(a)===canonical(b);
  function valid(d){if(!d||typeof d!=='object'||Array.isArray(d))throw Error('在庫データ形式エラー');for(const k of ['stock','recipes','logs','shopping','wish','imports','priceHistory']){if(k==='wish'||k==='imports'||k==='priceHistory'){if(d[k]===undefined)d[k]=[];}if(!Array.isArray(d[k]))throw Error('データ形式エラー：'+k);if(k==='imports'){if(!d[k].every(x=>typeof x==='string'))throw Error('同期履歴形式エラー');continue}const ids=new Set();for(const row of d[k]){if(!row||typeof row.id!=='string'||!/^[a-z0-9]+$/i.test(row.id)||ids.has(row.id))throw Error('ID形式・重複エラー：'+k);ids.add(row.id);}}if(d.dailyMeals===undefined)d.dailyMeals={};if(!d.dailyMeals||typeof d.dailyMeals!=='object'||Array.isArray(d.dailyMeals)||Object.entries(d.dailyMeals).some(([k,v])=>!/^\d{4}-\d{2}-\d{2}$/.test(k)||!Array.isArray(v)||v.some(r=>!Array.isArray(r)||typeof r[0]!=='string')))throw Error('献立形式エラー');return d}
  function show(msg,err=false){status=msg;const el=document.getElementById('cloudstate');if(el){el.textContent=msg;el.classList.toggle('warn',err);el.hidden=!err&&!token()}const d=document.getElementById('cloudmodalstatus');if(d)d.textContent=msg}
  function encode(s){const u=new TextEncoder().encode(s);let b='';for(let i=0;i<u.length;i+=8192)b+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(b)}
  function decode(s){return new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\s/g,'')),c=>c.charCodeAt(0)))}
  async function request(method,body){const t=token();if(!t)throw Error('連携キー未設定');const r=await fetch(URL+'?ref=main',{method,cache:'no-store',headers:{Accept:'application/vnd.github+json',Authorization:'Bearer '+t,'X-GitHub-Api-Version':'2022-11-28',...(body?{'Content-Type':'application/json'}:{})},...(body?{body:JSON.stringify(body)}:{})});if(!r.ok){if(r.status===409||r.status===422)throw Error('同時更新を検出。端末データを保持しました。再同期してください');if(r.status===401||r.status===403||r.status===404)throw Error('GitHubへの接続失敗（'+r.status+'）。トークン・権限・有効期限を確認してください');throw Error('GitHub通信エラー '+r.status)}return await r.json()}
  async function read(){const res=await request('GET');if(res.encoding!=='base64'||typeof res.content!=='string')throw Error('クラウドファイルを読み取れません');const doc=JSON.parse(decode(res.content));if(doc.schema!==2||!Array.isArray(doc.pendingPurchases)||!(doc.data===null||typeof doc.data==='object'))throw Error('クラウド形式エラー');if(doc.data!==null)valid(doc.data);return{doc,sha:res.sha}}
  function purchaseKey(n){let k=shoppingKey(n);if(/メ[ー－]?クイ[ー－]?ン|じゃがいも|ジャガイモ/.test(k))return 'じゃがいも';if(/^(牛こま|牛切り落とし|牛肉)/.test(k))return '牛肉';if(/^(しらたき|白滝|糸こんにゃく)/.test(k))return 'しらたき';if(/赤ウ[イィ]ンナー/.test(k))return '赤ウインナー';return k}
  function applyPending(d,events){
    for(const p of events){if(!p||!/^[a-z0-9]+$/i.test(p.id)||!/^\d{4}-\d{2}-\d{2}$/.test(p.date)||!Array.isArray(p.items))throw Error('購入データ形式エラー');if(d.imports.includes(p.id))continue;
      p.items.forEach((a,i)=>{if(!Array.isArray(a)||a.length<3||a.some(x=>typeof x!=='string'))throw Error('購入明細形式エラー');const [name,qty,category]=a,key=purchaseKey(name),id='sync'+p.id+i;
        const same=x=>purchaseKey(x.name)===key;
        let s=d.shopping.find(x=>same(x)&&x.done&&x.purchaseDate===p.date)||d.shopping.find(x=>same(x)&&!x.done);
        let lot=d.stock.find(x=>x.id===id+'s'||(s&&x.purchaseSource===s.id))||d.stock.find(x=>same(x)&&x.purchaseDate===p.date&&x.qty===qty);
        const other=d.stock.find(x=>same(x)&&x.purchaseDate===p.date&&x!==lot);
        if(!s){s={id:id+'b',name,done:false};d.shopping.push(s)}
        const usedAlready=s.done&&s.stockLinked&&!lot;
        if(!usedAlready&&!lot&&!other){lot={id:id+'s',name,qty,category,place:'不明',kind:'不明',date:'',status:'あり',note:'購入報告・期限と保存場所は未入力',purchaseDate:p.date,purchaseSource:s.id};d.stock.push(lot)}
        if(!lot&&other){lot=other;lot.note=[lot.note,'同日購入報告 '+qty+'（既存在庫と照合要確認）'].filter(Boolean).join('。');lot.status='未確認'}
        if(lot){if(!lot.purchaseEdited&&lot.qty!==qty&&lot.purchaseSource===s.id&&/未確認|予定/.test(lot.qty||'')&&!other)lot.qty=qty;if(!lot.purchaseSource)lot.purchaseSource=s.id;}
        s.done=true;s.purchaseDate=p.date;s.qty=qty;s.actualQtyConfirmed=!/未確認/.test(qty);s.stockLinked=!!lot||usedAlready;s.stockReview=false;
        d.wish.forEach(w=>{if(same(w))w.done=true});
      });d.imports.push(p.id);
    }
  }
  function keepRecovery(d){localStorage.setItem(RECOVERY,JSON.stringify({savedAt:new Date().toISOString(),data:d}))}
  async function sync(manual=false){
    if(busy||!token())return;
    if(!manual&&document.getElementById('dlg').open)return;
    if(storageError){show('端末保存エラー。バックアップを取ってください',true);return}
    busy=true;try{
      const {doc,sha}=await read();
      const local=valid(clone(data));const saved=get(BASE);const base=saved?valid(JSON.parse(saved)):null;
      let merged;
      if(doc.data===null){if(base)throw Error('クラウドが初期化されています。安全のため同期を停止しました');merged=clone(local)}
      else if(base){merged=gohanMerge(base,local,doc.data)}
      else if(equal(local,doc.data)){merged=clone(local)}
      else {if(!manual)throw Error('初回接続です。連携設定から今すぐ同期を実行してください');if(!confirm('クラウドに既存データがあります。端末の現在の内容を退避して、クラウド版を読み込みますか？'))throw Error('初回接続を中止しました');keepRecovery(local);merged=clone(doc.data)}
      merged=valid(clone(merged));applyPending(merged,doc.pendingPurchases);valid(merged);
      if(!equal(local,merged))keepRecovery(local);
      if(!equal(doc.data,merged)||doc.pendingPurchases.length){
        const next={...doc,schema:2,updatedAt:new Date().toISOString(),data:merged,pendingPurchases:[]};
        await request('PUT',{message:'Sync private meal notebook',content:encode(JSON.stringify(next,null,2)+'\n'),sha,branch:'main'});
      }
      // Edits made while uploading remain local, and are merged on the next pass.
      const current=valid(clone(data));let nextLocal=merged;
      if(!equal(current,local))nextLocal=gohanMerge(local,current,merged);
      applying=true;try{data=nextLocal;save();if(storageError)throw Error('端末保存失敗');localStorage.setItem(BASE,JSON.stringify(merged));}finally{applying=false}
      show('双方向同期済み');
      if(!document.getElementById('dlg').open)render();
      if(!equal(nextLocal,merged))schedule();
    }catch(e){show('同期エラー：'+e.message,true)}finally{busy=false}
  }
  function schedule(){if(applying||!token())return;clearTimeout(timer);timer=setTimeout(()=>{if(busy||document.getElementById('dlg').open){schedule();return}sync(false)},1000)}
  function settings(){modal('<h2>双方向同期（非公開GitHub）</h2><p class="muted">在庫・記録・今日・レシピ・買い物を端末とチャットで共有します。トークンはこのブラウザに保存されます。共有端末では使用しないでください。</p><p id="cloudmodalstatus">'+esc(status)+'</p><p><a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener noreferrer">GitHubで専用トークンを作成</a><br>対象：files-mentioned-by-the-user-kubo のみ<br>Repository permissions → Contents：Read and write<br>有効期限を設定してください。</p><form onsubmit="cloudConnect(event)">'+field('cloudtoken','Fine-grained token（github_pat_…）','','password')+'<button class="full">連携する</button></form><div class="line"></div>'+button('今すぐ同期','close();cloudSync(true)')+button('退避データを保存','cloudRecovery()')+button('連携解除','cloudDisconnect()')+button('旧連携設定','legacySyncSettings()'))}
  async function connect(e){e.preventDefault();const k=val('cloudtoken');if(!/^github_pat_[a-zA-Z0-9_]+$/.test(k))return alert('Fine-grained personal access token を入力してください');if(!confirm('この端末のご飯ノートを非公開GitHubに同期します。トークンをこのブラウザに保存しますか？'))return;
    try{if(!token()){if(get('gohan-chat-sync-key-v1')){await legacySyncNow();if(syncMessage!=='チャット連携済み')throw Error('旧同期を完了できません。旧連携設定を確認してください。')}keepRecovery(clone(data))}
      localStorage.setItem(TOKEN,k);close();await sync(true);
    }catch(e){show('同期エラー：'+e.message,true);alert(e.message)}
  }
  function recovery(){const x=get(RECOVERY);if(!x)return alert('退避データはありません');const b=new Blob([JSON.stringify(JSON.parse(x).data,null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='gohan-recovery.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
  function disconnect(){if(!confirm('この端末の双方向同期を解除しますか？在庫データは削除しません。'))return;clearTimeout(timer);localStorage.removeItem(TOKEN);localStorage.removeItem(BASE);show('双方向同期未設定');close()}
  window.cloudEnabled=()=>!!token();window.cloudSchedule=schedule;window.cloudSync=sync;window.cloudSettings=settings;window.cloudConnect=connect;window.cloudRecovery=recovery;window.cloudDisconnect=disconnect;
}
gohanCloudInstall();

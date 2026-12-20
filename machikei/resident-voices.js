// These are game residents' requests, not measurements of real people.
// All impact counts come from saved households and the simulated routes.
export const voiceProfiles785=[
 {key:'shops',label:'買い物',quote:'食料品を歩いて買える店がもう少し近くにほしい。',why:'食料品店まで徒歩の道がないか、道のりが450mを超えています。',tab:'business',action:'お店を選ぶ',limit:450},
 {key:'parks',label:'公園',quote:'散歩や外で遊べる公園が近くにほしい。',why:'公園まで徒歩の道がないか、道のりが350mを超えています。',tab:'nature',action:'公園を選ぶ',limit:350},
 {key:'health',label:'通院',quote:'車で行ける病院がほしい。',why:'病院まで車で通れる道がありません。',tab:'service',action:'病院を選ぶ'},
 {key:'parking',label:'駐車場',quote:'家の近くで車を停められる場所が足りない。',why:'自宅や周辺の駐車場に割り当てられなかった車があります。',tab:'parking',action:'駐車場を選ぶ',unit:'台'},
 {key:'utilities',label:'ライフライン',quote:'水道や電気が通ってないところを直してほしい。',why:'上水道・下水道・電力のどれかが届いていません。',tab:'district',action:'管轄を確認'}
];
const posNum=x=>Number.isFinite(Number(x))?Math.max(0,Math.floor(Number(x))):0;
export function collectVoices785(homes){
 const out=voiceProfiles785.map(p=>({...p,count:0,homes:0,focus:null,max:0}));
 for(const a of homes){
  const residents=posNum(a.residents);if(!residents)continue;
  const impact=[a.shops<=voiceProfiles785[0].limit?0:residents,a.parks<=voiceProfiles785[1].limit?0:residents,a.health?0:residents,posNum(a.parking),a.utilities?0:residents];
  for(const [i,n] of impact.entries())if(n){
   const item=out[i];item.count+=n;item.homes++;
   if(n>item.max||n===item.max&&(item.focus==null||a.id<item.focus)){item.focus=a.id;item.max=n;}
  }
 }
 return out;
}

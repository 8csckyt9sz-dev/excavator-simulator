// Public-service access is computed on the city's actual network.
// Distances are in metres; estimated driving times are in seconds.
export const profiles770={
 police:{label:'警察',color:0x3d9edc,mode:'drive',limit:Infinity,fast:480,note:'道路で出動できる先が管轄。濃い色は走行8分以内（ゲーム内の目安）、薄い色も出動できます。'},
 fire:{label:'消防',color:0xf57858,mode:'drive',limit:Infinity,fast:270,note:'道路で出動できる先が管轄。濃い色は消防庁資料の走行4分30秒以内。薄い色も出動できます。'},
 water:{label:'上水道',color:0x4de1df,mode:'network',limit:Infinity,note:'接続した供給網が対象。ゲームでは道路沿いに管があると仮定し、水圧・流量は未計算です。'},
 sewage:{label:'下水道',color:0xb995f2,mode:'network',limit:Infinity,note:'接続した処理網が対象。ゲームでは道路沿いに管があると仮定し、勾配・処理量は未計算です。'},
 power:{label:'電力',color:0xf5d46e,mode:'network',limit:Infinity,note:'接続した配電網が対象。ゲームでは道路沿いに配電線があると仮定し、電圧・容量は未計算です。'},
 school:{label:'小学校',color:0xf5c26f,mode:'walk',limit:4000,note:'文科省資料の通学距離4kmを目安に、道路・歩道をたどって判定。入学は定員も必要です。'},
 middleSchool:{label:'中学校',color:0xeeb075,mode:'walk',limit:6000,note:'文科省資料の通学距離6kmを目安に、道路・歩道をたどって判定。入学は定員も必要です。'},
 highSchool:{label:'高校',color:0x9cd5a0,mode:'walk',limit:1900,note:'道路・歩道の1.9kmはゲーム内の通学目安。入学は定員も必要です。'},
 university:{label:'大学',color:0x97d6cf,mode:'walk',limit:3200,note:'道路・歩道の3.2kmはゲーム内の通学目安。入学は定員も必要です。'},
 hospital:{label:'病院',color:0x75dbc0,mode:'drive',limit:900,reverse:true,note:'車で病院まで15分はゲーム内の通院目安。実際の二次医療圏や救急の搬送先を示すものではありません。'},
 cityHall:{label:'市役所',color:0xc0addb,mode:'walk',limit:Infinity,note:'窓口まで徒歩でつながっている範囲。行政上の管轄とは別です。'},
 postOffice:{label:'郵便局',color:0xe7a4a4,mode:'walk',limit:Infinity,note:'窓口まで徒歩でつながっている範囲。配達担当区域とは別です。'}
};
export function travel770(length,kmh){return length*3.6/kmh}
const cmp=(a,b)=>a.cost-b.cost||a.site.id-b.site.id;
class Queue {
 constructor(){this.q=[]}
 push(v){const a=this.q;let i=a.length;a.push(v);
  while(i>0){const p=(i-1)>>1;if(cmp(a[p],v)<=0)break;a[i]=a[p];i=p;}a[i]=v;
 }
 pop(){const a=this.q,first=a[0],tail=a.pop();
  if(a.length){let i=0;while(i*2+1<a.length){let j=i*2+1;if(j+1<a.length&&cmp(a[j+1],a[j])<0)j++;
   if(cmp(tail,a[j])<=0)break;a[i]=a[j];i=j;}a[i]=tail;}
  return first;
 }
}
export function coverageGraph770(sites,profile,hops,attachment){
 const best=new Map(),q=new Queue();
 function set(id,cost,site){
  const v={id,cost,site},old=best.get(id);
  if(id==null||!Number.isFinite(cost)||cost>profile.limit||old&&cmp(old,v)<=0)return;
  best.set(id,v);q.push(v);
 }
 for(const site of sites){const a=attachment(site,profile.mode);if(a)set(a.key,a.access,site);}
 while(q.q.length){const v=q.pop();if(best.get(v.id)!==v)continue;
  for(const e of hops(v.id,profile))set(e.key,v.cost+e.cost,v.site);
 }
 return best;
}

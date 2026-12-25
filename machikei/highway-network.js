// v8.3: 高架高速道路の独立ネットワーク。地表道路とは明示的なICだけで接続する。
export const HIGHWAY_Y830=7.5;
export const MAIN_SPEED830=25; // 90 km/h
export const RAMP_SPEED830=11.1; // 40 km/h
export const RAMP_WIDTH830=4.8;
export const highwayWidth830=lanes=>Math.max(4,Math.min(8,lanes||4))*3.5+6;
const EPS=.001,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const vunit=(x,z)=>{const d=Math.hypot(x,z)||1;return {x:x/d,z:z/d}};
const copy=p=>({x:p.x,z:p.z,y:p.y??HIGHWAY_Y830});
const mix=(a,b,t)=>({x:a.x+(b.x-a.x)*t,z:a.z+(b.z-a.z)*t,y:(a.y??0)+((b.y??0)-(a.y??0))*t});
const pointKey=p=>[Math.round(p.x*1000),Math.round(p.z*1000)].join(',');
function offsetPoint(p,tangent,offset){return {...p,x:p.x+tangent.z*offset,z:p.z-tangent.x*offset}}
const outerLaneOffset=lanes=>(lanes/2-.5)*3.5+1;
function sampleCurve(a,c1,c2,b,step=3){
 const est=dist(a,c1)+dist(c1,c2)+dist(c2,b),n=clamp(Math.ceil(est/step),2,1200),out=[];
 for(let i=0;i<=n;i++){const t=i/n,u=1-t;out.push({x:u*u*u*a.x+3*u*u*t*c1.x+3*u*t*t*c2.x+t*t*t*b.x,z:u*u*u*a.z+3*u*u*t*c1.z+3*u*t*t*c2.z+t*t*t*b.z,y:a.y+(b.y-a.y)*t});}
 return out;
}
export function measurePath830(path){const at=[0];for(let i=1;i<path.length;i++)at.push(at[i-1]+dist(path[i-1],path[i]));return {path,at,length:at.at(-1)||0};}
export function sampleHighwayPath830(measured,s){
 const {path,at,length}=measured;if(!path.length)return null;s=clamp(s,0,length);
 let lo=0,hi=at.length-1;while(lo+1<hi){const m=(lo+hi)>>1;if(at[m]<=s)lo=m;else hi=m;}
 const a=path[lo],b=path[Math.min(lo+1,path.length-1)],t=(s-at[lo])/(at[lo+1]-at[lo]||1);
 const tangent=vunit(b.x-a.x,b.z-a.z),p=mix(a,b,clamp(t,0,1));
 return {...p,tangent,heading:Math.atan2(tangent.x,tangent.z)};
}
function slicePath(m,a,b){
 const points=[sampleHighwayPath830(m,a)];
 if(a<b){for(let i=1;i<m.at.length-1;i++)if(m.at[i]>a&&m.at[i]<b)points.push(copy(m.path[i]));}
 else for(let i=m.at.length-2;i>0;i--)if(m.at[i]<a&&m.at[i]>b)points.push(copy(m.path[i]));
 points.push(sampleHighwayPath830(m,b));return points;
}
function nearestPath(path,p){
 const m=measurePath830(path);let best=null;
 for(let i=1;i<path.length;i++){
  const a=path[i-1],b=path[i],dx=b.x-a.x,dz=b.z-a.z,t=clamp(((p.x-a.x)*dx+(p.z-a.z)*dz)/(dx*dx+dz*dz||1),0,1),q=mix(a,b,t),d=dist(p,q);
  if(!best||d<best.distance)best={...q,distance:d,at:m.at[i-1]+dist(a,b)*t,tangent:vunit(dx,dz)};
 }return best;
}
export function normalizeHighway830(raw){
 const result={version:1,nextId:1,segments:[],ramps:[]};
 if(!raw||typeof raw!=='object')return result;
 const safe=path=>Array.isArray(path)&&path.length>=2&&path.length<=5000&&path.every(p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.z)&&Number.isFinite(p.y));
 const ids=new Set();
 for(const r of Array.isArray(raw.segments)?raw.segments:[]){if(!r||typeof r.id!=='string'||ids.has(r.id)||!safe(r.path)||![4,6,8].includes(r.lanes))continue;ids.add(r.id);result.segments.push({...r,path:r.path.map(copy)});}
 const valid=new Set(result.segments.map(s=>s.id));
 for(const r of Array.isArray(raw.ramps)?raw.ramps:[]){if(!r||typeof r.id!=='string'||ids.has(r.id)||!valid.has(r.segmentId)||!safe(r.entry)||!safe(r.exit)||!Number.isFinite(r.street?.x)||!Number.isFinite(r.street?.z)||!Number.isFinite(r.entryAt)||!Number.isFinite(r.exitAt)||![-1,1].includes(r.dir))continue;ids.add(r.id);result.ramps.push({...r,entry:r.entry.map(copy),exit:r.exit.map(copy)});}
 result.nextId=Math.max(1,Math.floor(raw.nextId||1),...[...ids].map(id=>(Number(id.match(/\d+$/)?.[0])||0)+1));return result;
}
export function nearestHighway830(net,p,endpointsOnly=false){
 let best=null;
 for(const s of net.segments){
  if(endpointsOnly){const m=measurePath830(s.path);for(const at of [0,m.length]){const q=sampleHighwayPath830(m,at),distance=dist(q,p);if(!best||distance<best.distance)best={...q,distance,at,segment:s};}}
  else {const q=nearestPath(s.path,p);if(q&&(!best||q.distance<best.distance))best={...q,segment:s};}
 }return best;
}
export function snapHighwayAnchor830(net,p,kind,surfaceRoads){
 const high=nearestHighway830(net,p,kind==='expressway830');
 if(kind==='expressway830')return high&&high.distance<10?{x:high.x,z:high.z,high:true}: {x:Math.round(p.x),z:Math.round(p.z)};
 const road=[...surfaceRoads].filter(r=>!r.walkOnly).map(r=>({r,d:dist(r,p)})).sort((a,b)=>a.d-b.d)[0];
 if(high&&high.distance<highwayWidth830(high.segment.lanes)/2+3&&(!road||high.distance+1<road.d))return {x:Math.round(high.x*1000)/1000,z:Math.round(high.z*1000)/1000,high:true};
 return road&&road.d<=11?{x:road.r.x,z:road.r.z,ground:true}:{x:Math.round(p.x),z:Math.round(p.z)};
}
function pairBox(a,b,width){const t=vunit(b.x-a.x,b.z-a.z),span=dist(a,b);return {x:(a.x+b.x)/2,z:(a.z+b.z)/2,w:Math.abs(t.x)*span+Math.abs(t.z)*width,d:Math.abs(t.z)*span+Math.abs(t.x)*width,obb:{heading:Math.atan2(t.x,t.z),span,width}}}
export function highwayPathBoxes830(path,width){return path.slice(1).map((b,i)=>pairBox(path[i],b,width));}
export function highwayBoxes830(net,{includeElevated=true}={}){
 return net.segments.flatMap(s=>includeElevated?highwayPathBoxes830(s.path,highwayWidth830(s.lanes)):[]).concat(net.ramps.flatMap(r=>[r.entry,r.exit].flatMap(path=>highwayPathBoxes830(path,RAMP_WIDTH830+1))));
}
function compactPath(path){return path.filter((p,i)=>!i||dist(p,path[i-1])>.012);}
function curvatureSafe(path,minRadius){for(let i=1;i<path.length-1;i++){const a=path[i-1],b=path[i],c=path[i+1],ab=dist(a,b),bc=dist(b,c),ac=dist(a,c);if(ab<.05||bc<.05)continue;const twiceArea=Math.abs((b.x-a.x)*(c.z-a.z)-(b.z-a.z)*(c.x-a.x));if(twiceArea>1e-6&&ab*bc*ac/(2*twiceArea)<minRadius)return false;}return true;}
function checkBounds(path,width,bound,blocked){
 for(const box of highwayPathBoxes830(path,width)){
  if(Math.abs(box.x)+box.w/2>bound||Math.abs(box.z)+box.d/2>bound)return 'マップの範囲を超えています';
  if(blocked?.(box))return '建物・工事中の敷地と重なります';
 }return null;
}
export function planHighway830(net,a,b,lanes,{bound=10000,blocked,curve=true}={}){
 lanes=[4,6,8].includes(lanes)?lanes:4;a={...a,y:HIGHWAY_Y830};b={...b,y:HIGHWAY_Y830};
 let aa=nearestHighway830(net,a,true),bb=nearestHighway830(net,b,true);
 if(aa&&aa.distance<=1.5)a={x:aa.x,z:aa.z,y:HIGHWAY_Y830};else aa=null;
 if(bb&&bb.distance<=1.5)b={x:bb.x,z:bb.z,y:HIGHWAY_Y830};else bb=null;
 const D=dist(a,b),bad=(message,path=[])=>({ok:false,message,path,parts:highwayPathBoxes830(path,highwayWidth830(lanes))});
 if(D<25)return bad('高速道路は25m以上の区間にしてください',[a,b]);
 if(D>3200)return bad('一度の建設は3.2kmまでです',[a,b]);
 if(aa&&bb&&aa.segment.id===bb.segment.id)return bad('既設区間を重ねて建設できません',[a,b]);
 const dir=vunit(b.x-a.x,b.z-a.z);
 const ta=aa?{x:aa.tangent.x*(aa.at<=EPS?-1:1),z:aa.tangent.z*(aa.at<=EPS?-1:1)}:dir;
 const tb=bb?{x:bb.tangent.x*(bb.at<=EPS?1:-1),z:bb.tangent.z*(bb.at<=EPS?1:-1)}:dir;
 const len=Math.min(D*.37,180),c1={x:a.x+ta.x*len,z:a.z+ta.z*len},c2={x:b.x-tb.x*len,z:b.z-tb.z*len};
 let path=compactPath(sampleCurve(a,c1,c2,b,3.5));if(!curve&&!aa&&!bb)path=sampleCurve(a,{x:a.x+dir.x*len,z:a.z+dir.z*len},{x:b.x-dir.x*len,z:b.z-dir.z*len},b,3.5);
 // High-speed through lanes may not turn back or cross at the same elevated level.
 if(!curvatureSafe(path,45))return bad('高速道路にはゆるやかなカーブが必要です',path);
 const width=highwayWidth830(lanes),collision=checkBounds(path,width,bound,blocked);
 if(collision)return bad(collision,path);
 for(const s of net.segments){
  const clearance=(width+highwayWidth830(s.lanes))/2-1;
  for(const p of path){const n=nearestPath(s.path,p);if(!n||n.distance>=clearance)continue;
   const endShared=(aa?.segment.id===s.id&&dist(p,a)<clearance+4)||(bb?.segment.id===s.id&&dist(p,b)<clearance+4);
   if(!endShared)return bad('別の高速道路と同じ高さで交差・重複しています。端点で接続してください',path);
  }
 }
 for(const r of net.ramps)for(const p of path){for(const q of [r.entry,r.exit]){const n=nearestPath(q,p);if(n&&n.y>HIGHWAY_Y830-3&&n.distance<width/2+RAMP_WIDTH830/2-1)return bad('既設インターチェンジと重なります',path);}}
 const metres=Math.round(measurePath830(path).length);
 return {ok:true,kind:'main',message:'高架高速 '+metres+'m',path,lanes,metres,price:Math.round(metres*80000*(lanes/4)/1000)*1000,parts:highwayPathBoxes830(path,width)};
}
function rampPath(ground,main,tangent,direction,entry){
 // A paired one-direction IC: two curved one-lane ways share a local approach,
 // diverge upstream/downstream and meet the outermost expressway lane tangentially.
 const D=dist(ground,main),toward=vunit(main.x-ground.x,main.z-ground.z);
 const groundOffset=entry?-2.5:2.5;
 const local=offsetPoint({...ground,y:.15},toward,groundOffset),dir={x:tangent.x*direction,z:tangent.z*direction};
 const a=entry?local:main,b=entry?main:local;
 const l=Math.min(D*.34,95),c1=entry?{x:a.x+toward.x*l,z:a.z+toward.z*l}:{x:a.x+dir.x*l,z:a.z+dir.z*l};
 const c2=entry?{x:b.x-dir.x*l,z:b.z-dir.z*l}:{x:b.x+toward.x*l,z:b.z+toward.z*l};
 const path=compactPath(sampleCurve(a,c1,c2,b,2.4)),m=measurePath830(path);
 for(let i=0;i<path.length;i++){let t=m.at[i]/m.length;const eased=t<.08?t*t/.16:t>.92?.92-((1-t)*(1-t)/.16):t-.04;
  const y=clamp(eased/.92,0,1);path[i].y=entry?.15+(HIGHWAY_Y830-.15)*y:HIGHWAY_Y830-(HIGHWAY_Y830-.15)*y;
 }path[0].y=a.y;path.at(-1).y=b.y;return path;
}
export function planRamp830(net,a,b,surfaceRoads,{bound=10000,blocked,lowRoadBlocked}={}){
 const highA=nearestHighway830(net,a),highB=nearestHighway830(net,b);
 const near=(p,q)=>q&&q.distance<highwayWidth830(q.segment.lanes)/2+4;
 const nearestGround=p=>[...surfaceRoads].filter(r=>!r.walkOnly).map(r=>({r,d:dist(r,p)})).sort((x,y)=>x.d-y.d)[0];
 const ga=nearestGround(a),gb=nearestGround(b),canA=ga&&ga.d<=12,canB=gb&&gb.d<=12;
 let ground,attach,raw;
 if(a.high&&canB&&near(a,highA)||!b.high&&near(a,highA)&&canB&&!canA){ground=gb.r;attach=highA;raw=b;}
 else if(canA&&near(b,highB)){ground=ga.r;attach=highB;raw=a;}
 else if(canB&&near(a,highA)){ground=gb.r;attach=highA;raw=b;}
 const bad=(message,paths=[])=>({ok:false,message,parts:paths.flatMap(p=>highwayPathBoxes830(p,RAMP_WIDTH830))});
 if(!ground||!attach)return bad('一般道の道路ノードと、高速道路の2点を選んでください');
 if(net.ramps.some(r=>dist(r.street,ground)<22))return bad('この一般道には近くに既設ICがあります');
 const s=attach.segment,m=measurePath830(s.path),side=(ground.x-attach.x)*attach.tangent.z-(ground.z-attach.z)*attach.tangent.x,dir=side>=0?1:-1;
 if(Math.abs(side)<20)return bad('高架下からではなく、高速道路の横の一般道を指定してください');
 if(attach.at<60||m.length-attach.at<60)return bad('ICの合流車線を確保するため、本線の終端から60m以上離してください');
 const entryAt=attach.at-dir*48,exitAt=attach.at+dir*48;
 if(net.ramps.some(r=>r.segmentId===s.id&&Math.abs((r.entryAt+r.exitAt)/2-attach.at)<140))return bad('既設ICの合流区間から十分離してください');
 const ei=sampleHighwayPath830(m,entryAt),eo=sampleHighwayPath830(m,exitAt),off=outerLaneOffset(s.lanes)*dir;
 const entry=rampPath(ground,offsetPoint(ei,ei.tangent,off),ei.tangent,dir,true),exit=rampPath(ground,offsetPoint(eo,eo.tangent,off),eo.tangent,dir,false);
 const paths=[entry,exit];
 for(const p of paths){
  const ml=measurePath830(p).length;
  if(ml<135)return bad('勾配を抑えるため、一般道をもう少し離してください（ランプ長135m以上）',paths);
  if(!curvatureSafe(p,18))return bad('ランプのカーブが急です。別の接続位置を選んでください',paths);
  const collision=checkBounds(p,RAMP_WIDTH830,bound,blocked);if(collision)return bad(collision,paths);
  for(let i=1;i<p.length;i++){
   const x=mix(p[i-1],p[i],.5);if(x.y<5.8&&dist(x,ground)>12&&lowRoadBlocked?.(pairBox(p[i-1],p[i],RAMP_WIDTH830)))return bad('低いランプ部分が既設一般道と交差します',paths);
  }
  for(const other of net.segments)for(const q of p){const n=nearestPath(other.path,q);if(n&&q.y>HIGHWAY_Y830-4.5&&n.distance<highwayWidth830(other.lanes)/2+RAMP_WIDTH830/2-1&&!(other.id===s.id&&dist(q,p===entry?p.at(-1):p[0])<48))return bad('ランプが別の高架本線に衝突します',paths);}
  for(const r of net.ramps)for(const q of p)for(const line of [r.entry,r.exit]){const n=nearestPath(line,q);if(n&&Math.abs(n.y-q.y)<5.5&&n.distance<RAMP_WIDTH830-1)return bad('他のランプと重なります',paths);}
 }
 const metres=Math.round(measurePath830(entry).length+measurePath830(exit).length);
 return {ok:true,kind:'ramp',message:'IC '+(dir>0?'順方向':'逆方向')+'の流入・流出ランプ',segmentId:s.id,street:{x:ground.x,z:ground.z},entryAt,exitAt,dir,entry,exit,metres,price:Math.round(metres*52000/1000)*1000,parts:paths.flatMap(p=>highwayPathBoxes830(p,RAMP_WIDTH830))};
}
export function addHighwayPlan830(net,p){
 if(!p?.ok)return null;
 const id=(p.kind==='main'?'h':'ic')+(net.nextId++);
 const item=p.kind==='main'?{id,lanes:p.lanes,path:p.path.map(copy)}:{id,segmentId:p.segmentId,street:{...p.street},entryAt:p.entryAt,exitAt:p.exitAt,dir:p.dir,entry:p.entry.map(copy),exit:p.exit.map(copy)};
 (p.kind==='main'?net.segments:net.ramps).push(item);return item;
}
export function removeHighway830(net,id){
 const segment=net.segments.some(s=>s.id===id),ramp=net.ramps.some(s=>s.id===id);
 if(segment){net.segments=net.segments.filter(s=>s.id!==id);net.ramps=net.ramps.filter(r=>r.segmentId!==id);}
 else if(ramp)net.ramps=net.ramps.filter(r=>r.id!==id);return segment||ramp;
}
export function pickHighway830(net,x,z){
 let best=null;
 for(const r of net.ramps)for(const p of [r.entry,r.exit]){const q=nearestPath(p,{x,z});if(q&&q.distance<=RAMP_WIDTH830/2+1&&(!best||q.distance<best.distance))best={item:r,kind:'ramp',distance:q.distance};}
 for(const s of net.segments){const q=nearestPath(s.path,{x,z});if(q&&q.distance<=highwayWidth830(s.lanes)/2+1&&(!best||q.distance<best.distance))best={item:s,kind:'main',distance:q.distance};}
 return best;
}
// Split each mainline at every ramp's actual entry and exit distance.
// Ground roads never appear in this graph and cannot connect except via ramps.
export function highwayGraph830(net){
 const edges=new Map(),mains=new Map(),ramps=new Map(net.ramps.map(r=>[r.id,r]));
 const add=(a,b,e)=>{if(!edges.has(a))edges.set(a,[]);edges.get(a).push({a,b,...e});};
 for(const s of net.segments){
  const m=measurePath830(s.path);mains.set(s.id,{segment:s,measure:m});const cuts=[{at:0,node:'p'+pointKey(s.path[0])},{at:m.length,node:'p'+pointKey(s.path.at(-1))}];
  for(const r of net.ramps.filter(r=>r.segmentId===s.id)){if(r.entryAt>0&&r.entryAt<m.length)cuts.push({at:r.entryAt,node:r.id+':in'});if(r.exitAt>0&&r.exitAt<m.length)cuts.push({at:r.exitAt,node:r.id+':out'});}
  cuts.sort((a,b)=>a.at-b.at);
  for(let i=1;i<cuts.length;i++){const a=cuts[i-1],b=cuts[i];if(b.at-a.at<EPS)continue;
   add(a.node,b.node,{from:a.at,to:b.at,length:b.at-a.at,segmentId:s.id,dir:1});add(b.node,a.node,{from:b.at,to:a.at,length:b.at-a.at,segmentId:s.id,dir:-1});
  }
 }
 return {edges,mains,ramps};
}
export function highwayRoute830(graph,fromId,toId,lane=0){
 const from=graph.ramps.get(fromId),to=graph.ramps.get(toId);if(!from||!to||fromId===toId||pointKey(from.street)===pointKey(to.street))return null;
 const origin=fromId+':in',dest=toId+':out',D=new Map([[origin,0]]),prev=new Map(),q=[origin];let found=false;
 while(q.length){q.sort((a,b)=>D.get(b)-D.get(a));const u=q.pop();if(u===dest){found=true;break;}
  for(const e of graph.edges.get(u)||[]){
   if(u===origin&&(e.segmentId!==from.segmentId||e.dir!==from.dir))continue;
   if(e.b===dest&&(e.segmentId!==to.segmentId||e.dir!==to.dir))continue;
   const dd=D.get(u)+e.length;if(dd<(D.get(e.b)??Infinity)){D.set(e.b,dd);prev.set(e.b,e);if(!q.includes(e.b))q.push(e.b);}
  }
 }
 if(!found||D.get(dest)<20)return null;
 const parts=[];for(let node=dest;node!==origin;){const e=prev.get(node);if(!e)return null;parts.unshift(e);node=e.a;}
 const center=[];let traveled=0;
 for(const e of parts){const main=graph.mains.get(e.segmentId),p=slicePath(main.measure,e.from,e.to);
  for(let i=0;i<p.length;i++){if(i===0&&center.length)continue;const point={...p[i],outer:outerLaneOffset(main.segment.lanes),lanes:main.segment.lanes};if(center.length)traveled+=dist(center.at(-1),point);point.s=traveled;center.push(point);}
 }
 const drive=center.map((p,i)=>{const a=center[Math.max(0,i-1)],b=center[Math.min(center.length-1,i+1)],t=vunit(b.x-a.x,b.z-a.z),depth=Math.min(lane,Math.max(0,p.lanes/2-1)),transition=Math.min(1,p.s/40,(traveled-p.s)/40);return {...offsetPoint(p,t,p.outer-depth*3.5*transition),speed:MAIN_SPEED830};});
 // Exact physical merge endpoints match the rendered outermost lane.
 if(drive.length){drive[0]={...from.entry.at(-1),speed:MAIN_SPEED830};drive[drive.length-1]={...to.exit[0],speed:MAIN_SPEED830};}
 const path=compactPath([...from.entry.map(p=>({...copy(p),speed:RAMP_SPEED830})),...drive,...to.exit.map(p=>({...copy(p),speed:RAMP_SPEED830}))]);
 const m=measurePath830(path);return {path,at:m.at,length:m.length,fromId,toId,exit:{...to.street},entry:{...from.street},mainMetres:D.get(dest)};
}
export function highwayJourneyPose830(route,s){
 const p=sampleHighwayPath830(route,s);if(!p)return null;let i=route.at.findIndex(v=>v>s);if(i<0)i=route.path.length-1;
 return {...p,speed:route.path[Math.max(0,i-1)]?.speed||RAMP_SPEED830};
}

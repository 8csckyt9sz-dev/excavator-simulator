// Residential development uses real parking demand and legal, connected
// entrances. The footprint and any existing manual ramp remain authoritative.
import {parkingSpots,paintRect,useCounts} from './layout.js?v=868';
import {ENTRY778,basementPlan,hostEntranceGate870,setHostEntrance,invalidHostEntry} from './building-basement.js?v=870';
import {parkingBasements,parkingDepth,UNDERGROUND_STOREY,MAX_PARKING_DEPTH,undergroundGate} from './underground-parking.js?v=869';
import {lotAccess} from './town-trips.js?v=868';
import {multiHome} from './housing-types.js?v=759';
const SIDE=[[0,-1,Math.PI],[1,0,Math.PI/2],[0,1,0],[-1,0,-Math.PI/2]];
export const residentCarDemand875=capacity=>Math.ceil(Math.max(0,capacity)*.32);
// A ramp is not a through-driveway or a surface parking stall. Mask just its
// footprint for routing; the saved design and rendered concrete stay intact.
export function surfaceLayout875(p){
 const q=p.basement778;if(!q?.auto875)return p;
 return paintRect(p,q,{x:q.x+ENTRY778-1,z:q.z+ENTRY778-1},'F');
}
export function planResidentialBasement875(o,p,{roads=[],clear=()=>true,capacityFor,measureSurface=null,newBuild=false}={}){
 if(!multiHome(o.type)||!p)return null;
 const surface=measureSurface||((layout)=>lotAccess(o,surfaceLayout875(layout),roads,parkingSpots(layout)).bays.length);
 const desired=layout=>residentCarDemand875(capacityFor(layout));
 const result=(layout,s,u,reason)=>({layout,desired:desired(layout),surface:s,underground:u,shortage:Math.max(0,desired(layout)-s-u),reason});
 const baseSurface=surface(p);
 const depthFor=(n,spots)=>parkingDepth(Math.min(MAX_PARKING_DEPTH,Math.max(1,Math.ceil(n/spots))*UNDERGROUND_STOREY));
 if(p.basement778){
  // Existing entrances are never relocated; preserve manual extra floors.
  if(invalidHostEntry(p)||!hostEntranceGate870(o,p,roads,clear))return result(p,baseSurface,0,'地下入口が車道未接続');
  const spots=basementPlan(p).length,old=parkingBasements(p.basement778.depth);
  const depth=Math.max(p.basement778.depth,depthFor(desired(p)-baseSurface,spots));
  const next=depth>p.basement778.depth?{...p,basement778:{...p.basement778,depth}}:p;
  const u=Math.max(old,parkingBasements(depth))*spots;
  return result(next,baseSurface,u,baseSurface+u>=desired(p)?'自棟の計画台数を確保':'地下の深さ上限に到達');
 }
 if(baseSurface>=desired(p))return result(p,baseSurface,0,'地上駐車場で充足');
 if(!basementPlan(p).length)return result(p,baseSurface,0,'地下に駐車列を配置できる建築面積が不足');
 const w=p.w,d=p.d,bArea=useCounts(p).B,front=SIDE.findIndex(s=>Number.isFinite(o.facing769)&&Math.cos(s[2]-o.facing769)>.99),candidates=[];
 function candidate(x,z,side,interior=false){
  let b=0,stalls=0,green=0;
  for(let zz=z;zz<z+5;zz++)for(let xx=x;xx<x+5;xx++){
   const v=p.cells[zz*w+xx];if(v==='F'||v==='X'||!v)return;
   if(v==='B')b++;else if(v==='P')stalls++;else if(v==='G')green++;
  }
  if(!newBuild&&(b||stalls)||b>Math.min(25,bArea*.10))return;
  if(stalls&&!Array.isArray(p.bayMarks))return;
  // Avoid touching a completed building; for new construction only,
  // a small portal recess or replacement of *planned* stalls is permissible.
  const q={x,z,side,depth:UNDERGROUND_STOREY,auto875:true};
  candidates.push({q,interior,score:b*30+stalls*3+green*.08+(side===front?0:2)+(interior?1:0)});
 }
 if(w<5||d<5)return result(p,baseSurface,0,'5×5mの入口用地が不足');
 for(let x=0;x<=w-5;x++){candidate(x,0,0);candidate(x,d-5,2);}
 for(let z=0;z<=d-5;z++){candidate(w-5,z,1);candidate(0,z,3);}
 // Interior entrances are acceptable when an actual 3m driveway leads to the
 // ramp. Restrict the search to clear/paved candidates and a bounded sample.
 for(let z=2;z<=d-7;z+=3)for(let x=2;x<=w-7;x+=3)for(let side=0;side<4;side++){
  const [nx,nz]=SIDE[side],fx=x+2+nx*3,fz=z+2+nz*3;
  if(p.cells[fz*w+fx]==='S')candidate(x,z,side,true);
 }
 candidates.sort((a,b)=>a.score-b.score);
 let best=null,checked=0,interiorChecks=0;
 for(const c of candidates){
  if(checked>=8)break;
  const q=c.q;
  if(c.interior){if(interiorChecks++>=12)continue;}
  else{
   const proxy={id:o.id,x:o.x-w/2+q.x+2.5,z:o.z-d/2+q.z+2.5,w:5,d:5,facing769:SIDE[q.side][2]};
   if(!undergroundGate(proxy,roads,clear))continue;
  }
  // Clear whole overlapping marked bays, not half a stall. Existing homes
  // never enter this branch with a stall or building in the portal footprint.
  let next=paintRect(p,q,{x:q.x+4,z:q.z+4},'S');
  const made=setHostEntrance(next,q,true);if(!made.p)continue;next=made.p;
  if(!hostEntranceGate870(o,next,roads,clear))continue;
  checked++;
  const s=surface(next),spots=basementPlan(next).length;
  if(!spots||!newBuild&&s<baseSurface)continue;
  if(s>=desired(next))continue; // no need for an unnecessary ramp
  const depth=depthFor(desired(next)-s,spots);
  next={...next,basement778:{...next.basement778,depth}};
  const u=spots*parkingBasements(depth);
  if(s+u<=baseSurface)continue;
  const out=result(next,s,u,s+u>=desired(next)?'自棟の計画台数を確保':'地下の深さ上限に到達');
  if(!best||out.shortage<best.shortage||out.shortage===best.shortage&&s>best.surface)best=out;
  if(!out.shortage&&s>=baseSurface)break;
 }
 return best||result(p,baseSurface,0,'既存建物・駐車枠を守れる車道接続入口が不足');
}

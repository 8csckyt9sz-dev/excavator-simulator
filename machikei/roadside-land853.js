// Small, road-facing private lots on finished surface streets, including open-ended streets.
// Keep a coherent 1m-grid row, prioritizing existing infill over new road construction.
import {alignedFrontages} from './land-subdivision810.js?v=856';
import {roadsideDimensions856,frontageWidths856} from './height-envelope856.js?v=856';
import {createObstacleIndex,CONTRACTOR_RADIUS} from './contractor-auto.js?v=856';
const coord=(l)=>l.axis==='x'?'z':'x';
const hash=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;};
const near=(a,b)=>Math.abs(a-b)<.001;
const range=(p,c)=>Math.hypot(Math.abs(p.x-c.x)+p.w/2,Math.abs(p.z-c.z)+p.d/2)<=CONTRACTOR_RADIUS;
const lineDist=(l,c)=>Math.hypot(Math.max(0,l.lo-c[l.axis],c[l.axis]-l.hi),l.c-c[coord(l)]);
const sideName=(axis,side)=>axis==='x'?(side>0?'north':'south'):(side>0?'west':'east');
const turns={north:0,east:1,south:2,west:3};
function lot(l,lo,hi,side,depth){
 const off=side>0?Math.ceil(l.c+l.width/2-.0001):Math.floor(l.c-l.width/2+.0001);
 const across=off+side*depth/2,front=sideName(l.axis,side),along=(lo+hi)/2,span=hi-lo;
 const p=l.axis==='x'?{x:along,z:across,w:span,d:depth}:{x:across,z:along,w:depth,d:span};
 return {...p,id:'front853:'+l.axis+':'+l.c+':'+side+':'+lo+':'+hi+':'+depth,
  roadside853:true,frontage853:{axis:l.axis,c:l.c,lo,hi,side,off},front,turn:turns[front],frontOptions:[front],frontWidths:{[front]:l.width}};
}
export function roadsideLines853(edges){return alignedFrontages(edges);}
// Preserve purchases when roads are extended or resegmented; invalidate only if
// that actual frontage disappears or changes width/position.
export function roadsideFrontageValid853(p,lines){
 const f=p.frontage853;if(!p.roadside853||!f)return false;
 return lines.some(l=>l.axis===f.axis&&near(l.c,f.c)&&l.lo<=f.lo+.001&&l.hi>=f.hi-.001&&
  near(f.off,f.side>0?Math.ceil(l.c+l.width/2-.0001):Math.floor(l.c-l.width/2+.0001)));
}
export function surveyRoadside853({lines,company,obstacles=[],closed=[],max=4,allowed=()=>true}){
 const occupied=[...obstacles,...closed],idx=createObstacleIndex(occupied),out=[];
 for(const l of [...lines].filter(l=>lineDist(l,company)<=CONTRACTOR_RADIUS).sort((a,b)=>lineDist(a,company)-lineDist(b,company)).slice(0,100)){
  // Reserve 5m at open ends for road continuation / corners; no orphaned back lots.
  const lo=Math.ceil(l.lo+5),hi=Math.floor(l.hi-5);if(hi-lo<9)continue;
  const n=hash(l.axis+':'+l.c);
  for(const side of n%2?[1,-1]:[-1,1]){
   const {wide,depths}=roadsideDimensions856(l,side);
   for(const d of depths){
    const row=lot(l,lo,hi,side,d),ax=l.axis,off=coord(l),aw=ax==='x'?'w':'d',ow=ax==='x'?'d':'w';
    // Project occupied pieces onto this depth band, then divide the true gaps.
    // This keeps property lines tidy even where an older lot has an unusual width.
    const cuts=[...occupied,...out].filter(p=>Math.abs(p[off]-row[off])<(p[ow]+row[ow])/2-.001)
     .map(p=>[Math.max(lo,Math.floor(p[ax]-p[aw]/2+.0001)),Math.min(hi,Math.ceil(p[ax]+p[aw]/2-.0001))])
     .filter(([a,b])=>b>a).sort((a,b)=>a[0]-b[0]);
    const gaps=[];let at=lo;
    for(const [a,b] of cuts){if(a>at)gaps.push([at,a]);at=Math.max(at,b);}
    if(at<hi)gaps.push([at,hi]);
    const spans=[];
    for(const [a,b] of gaps){
     const len=b-a;if(len<9)continue;let at=a;
     for(const width of frontageWidths856(len,wide,l.axis+':'+l.c+':'+side+':'+a,9,65)){spans.push([at,at+width]);at+=width;}
    }
    spans.sort((a,b)=>Math.abs((a[0]+a[1])/2-company[ax])-Math.abs((b[0]+b[1])/2-company[ax]));
    for(const [a,b] of spans){
     const p=lot(l,a,b,side,d);
     if(!range(p,company)||idx.blocked(p)||!allowed(p))continue;
     idx.add(p);out.push(p);
     if(out.length>=max)return out;
    }
   }
  }
 }
 return out;
}
// Use a growing reserve of genuinely usable block lots, not a hard eight-parcel
// stop. Roadside infill is not a replacement for approval-led district expansion.
export function planInventory853(inventory,demand,usable){
 const needed=Math.min(28,8+Math.ceil(Math.max(0,(demand.housing||0)+(demand.retail||0)+(demand.office||0))/4));
 const suitable=inventory.filter(p=>!p.roadside853&&(p.status==='sold'||usable(p))).length;
 return {needed,suitable,wait:suitable>=needed};
}
// Staffed contractors may field independent crews; at least one crew when the
// company is operational, up to four when enough staff are available.
export function crewCapacity854(workers=0){return Math.max(1,Math.min(4,Math.floor(Math.max(0,workers)/8)));}
export function plotArea854(plots){
 if(!plots?.length)return null;
 const l=Math.min(...plots.map(p=>p.x-p.w/2)),r=Math.max(...plots.map(p=>p.x+p.w/2)),t=Math.min(...plots.map(p=>p.z-p.d/2)),b=Math.max(...plots.map(p=>p.z+p.d/2));
 return {x:(l+r)/2,z:(t+b)/2,w:r-l,d:b-t};
}

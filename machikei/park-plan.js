import {playZones} from './park-play.js?v=776';
import {rectangles} from './layout.js?v=760';

export const parkCatalog={
 slide:{name:'すべり台',code:'滑',w:5,d:8,color:'#d87b54'},
 swings:{name:'ブランコ',code:'揺',w:7,d:8,color:'#6a9eac'},
 sand:{name:'砂場',code:'砂',w:4,d:4,color:'#d9af69'},
 spinner:{name:'回転遊具',code:'回',w:5,d:5,color:'#a396c8'},
 seesaw:{name:'シーソー',code:'板',w:7,d:4,color:'#d77973'},
 climber:{name:'ジャングルジム',code:'登',w:5,d:5,color:'#73b2a2'},
 spring:{name:'スプリング遊具',code:'跳',w:3,d:4,color:'#e1a568'},
 balance:{name:'平均台',code:'渡',w:6,d:3,color:'#afad68'}
};
export const MAX_PLAY=24;
export const parkBounds=q=>{
 const m=parkCatalog[q?.kind],t=q?.turn===1;
 return m?{w:t?m.d:m.w,d:t?m.w:m.d}:null;
};
export const hasParkPlan=p=>Array.isArray(p?.parkPlay776);
const overlap=(a,b,pad=0)=>a.x<b.x+b.w+pad&&b.x<a.x+a.w+pad&&a.z<b.z+b.d+pad&&b.z<a.z+a.d+pad;
export function parkCheck(p,q,others=[]){
 const b=parkBounds(q);
 if(!b||!Number.isInteger(q.x)||!Number.isInteger(q.z)||q.x<0||q.z<0||q.x+b.w>p.w||q.z+b.d>p.d)return '敷地の外には置けません。';
 for(let z=q.z;z<q.z+b.d;z++)for(let x=q.x;x<q.x+b.w;x++)if(p.cells[z*p.w+x]!=='G')return '遊具は緑地の上に置いてください。';
 const box={...q,...b};
 if(others.some(a=>{const r=parkBounds(a);return r&&overlap(box,{...a,...r});}))return 'ほかの遊具と重なっています。';
 return '';
}
export function parkItemAt(p,x,z){
 return (p.parkPlay776||[]).find(q=>{const b=parkBounds(q);return b&&x>=q.x&&x<q.x+b.w&&z>=q.z&&z<q.z+b.d;});
}
export function parkMark(kind,cell,turn=0){
 const q={kind,turn:turn===1?1:0},b=parkBounds(q);
 return b?{...q,x:cell.x-Math.floor(b.w/2),z:cell.z-Math.floor(b.d/2)}:null;
}
export function parkSeed(p,legacy=false){
 if(hasParkPlan(p))return p;
 const marks=[];
 for(const q of playZones(p.w,p.d,legacy?null:rectangles(p,'G'))){
  const x=Math.round(q.x+p.w/2-q.w/2),z=Math.round(q.z+p.d/2-q.d/2);
  const candidates=[[0,0],[1,0],[-1,0],[0,1],[0,-1]];
  for(const [dx,dz] of candidates){const a={kind:q.kind,x:x+dx,z:z+dz,turn:0};if(!parkCheck(p,a,marks)){marks.push(a);break;}}
 }
 return {...p,parkPlay776:marks};
}
export function parkInvalid(p){
 return hasParkPlan(p)&&p.parkPlay776.some((q,i,a)=>!!parkCheck(p,q,a.filter((_,k)=>i!==k)));
}
export function parkReframe(before,after,dx=0,dz=0){
 if(!hasParkPlan(before))return after;
 return {...after,parkPlay776:(!dx&&!dz)?before.parkPlay776:before.parkPlay776.map(q=>({...q,x:q.x-dx,z:q.z-dz}))};
}
export function parkRotate(before,after){
 if(!hasParkPlan(before))return after;
 return {...after,parkPlay776:before.parkPlay776.map(q=>({...q,x:before.d-q.z-parkBounds(q).d,z:q.x,turn:q.turn===1?0:1,yaw:((q.yaw??q.turn??0)+1)%4}))};
}
export function renderParkZones(p){
 if(!hasParkPlan(p))return playZones(p.w,p.d,rectangles(p,'G'));
 return p.parkPlay776.slice(0,MAX_PLAY).filter(q=>!parkCheck(p,q)).map(q=>{
  const {w,d}=parkBounds(q),m=parkCatalog[q.kind];
  return {kind:q.kind,x:q.x+w/2-p.w/2,z:q.z+d/2-p.d/2,w,d,
   baseW:m.w,baseD:m.d,turn:q.yaw??q.turn??0};
 });
}

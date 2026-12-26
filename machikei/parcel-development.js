import {createLayout,paintRect,rotateLayout,addParkingBay,parkingSpots} from './layout.js?v=760';
// Front is z=0; the final rotation matches the road frontage.
export function developParcel(type,w,d,turn,serial=0){
 const home=type==='house',large=['supermarket790','homeCenter790','hotel790','mansion','danchi','office','tower','factory','warehouse'].includes(type);
 let mode=(serial%3+3)%3;
 if(w<17||d<21)mode=0;
 let p=createLayout(w,d,'G');
 const paint=(x0,z0,x1,z1,k)=>{if(x0<=x1&&z0<=z1)p=paintRect(p,{x:x0,z:z0},{x:x1,z:z1},k);};
 function bay(x,z,angle=0){const bw=angle?5:3,bd=angle?3:5;if(x<0||z<0||x+bw>w||z+bd>d)return;p=addParkingBay(p,{x:x+bw/2,z:z+bd/2,w:bw,d:bd,angle:angle?Math.PI/2:0})||p;}
 if(mode===0){
  const depth=home?5:(d>=21&&w>=14?11:Math.max(3,Math.min(6,d-9)));
  paint(0,0,w-1,depth-1,'S');
  paint(1,depth,w-2,d-2,'B');
  if(home||depth>=11)for(let x=1;x+3<=w-3;x+=3){if(home&&x>4)break;bay(x,home?0:6);}
 }else if(mode===1){
  // Side courtyard: 6m longitudinal aisle and a row of 5m-deep spaces.
  const side=serial%2===0?'left':'right',left=side==='left',split=11;
  paint(left?0:w-split,0,left?split-1:w-1,d-1,'S');
  paint(left?split:1,2,left?w-2:w-split-1,d-2,'B');
  paint(left?split:1,0,left?w-2:w-split-1,1,'S');
  for(let z=1;z+3<=d-1;z+=3)bay(left?0:w-5,z,1);
 }else{
  // Rear yard: side driveway reaches the separate manoeuvring lane and rear bays.
  const left=serial%2===0,drive=4,back=11,ground=d-back;
  paint(left?0:w-drive,0,left?drive-1:w-1,d-1,'S');
  paint(0,ground,w-1,d-1,'S');
  paint(left?drive+1:1,2,left?w-2:w-drive-2,ground-1,'B');
  paint(left?drive:0,0,left?w-1:w-drive-1,1,'S');
  for(let x=left?drive+1:1;x+3<=(left?w-1:w-drive-1);x+=3)bay(x,d-5);
 }
 // For larger sites the entrance apron and paved route remain unobstructed.
 if(large&&mode===0&&w>=26)paint(w-3,0,w-1,d-1,'S');
 for(let i=0;i<turn;i++)p=rotateLayout(p);
 return {...p,autoExterior790:mode};
}

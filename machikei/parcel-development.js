// Procedural site plans, in local frontage coordinates (+z inland). Every
// reservation is made before a building is drawn: parking, vehicle aisles,
// footway, loading court, planting and actual building footprint never overlap.
import {rotateLayout} from './layout.js?v=760';
import {footprintEnvelope856} from './height-envelope856.js?v=856';
const randint=(rng,lo,hi)=>hi<=lo?lo:lo+Math.floor(rng()*(hi-lo+1));
function rngFor(key){
 let h=2166136261;for(const c of String(key))h=Math.imul(h^c.charCodeAt(0),16777619);
 return ()=>{h+=0x6D2B79F5;let t=h;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296;};
}
const residential=new Set(['house','apartment','danchi','mansion','highMansion','superMansion']);
const freight=new Set(['factory','warehouse','repair790','homeCenter790','supermarket790']);
export function developParcel(type,w,d,turn,serial=0,def=null,plotId=serial){
 w=Math.round(w);d=Math.round(d);
 const rng=rngFor([type,w,d,serial]),house=type==='house',home=residential.has(type),truck=freight.has(type);
 const shape=def?footprintEnvelope856(type,def,w,d,plotId):footprintEnvelope856(type,null,w,d,plotId);
 const minimumW=Math.min(house?5:Math.max(6,Math.floor((def?.[4]||w)*.37)),w);
 const minimumD=Math.min(house?6:Math.max(6,Math.floor((def?.[5]||d)*.36)),d);
 // Find feasible combinations of setbacks; no mode is selected before testing
 // the dimensions. Offsets, courtyard width, depth and stall counts vary per lot.
 const plans=[];
 const recessed=!house&&!['tower','superMansion','highMansion'].includes(type)&&rng()<.48;
 const samples=w*d>=7200?10:w*d>=3500?16:24;
 for(let i=0;i<samples;i++){
  const side=randint(rng,0,1),other=1-side;
  const flags=i%12===0?0:randint(rng,1,7); // combinations of front, side, rear courts
  const sideRoom=(flags&2)?(house?8:11):((flags&4)?(house?4:6):0);
  const frontRoom=(flags&1)?(house?6:(d>=21?11:6)):randint(rng,1,Math.min(5,Math.max(1,d-minimumD)));
  const rearRoom=(flags&4)?(house?8:11):randint(rng,1,Math.min(5,Math.max(1,d-minimumD)));
  const margins=[0,0];margins[side]=sideRoom||randint(rng,0,2);margins[other]=randint(rng,0,3);
  const availableW=w-margins[0]-margins[1],availableD=d-frontRoom-rearRoom;
  if(availableW<minimumW||availableD<minimumD)continue;
  const widthCap=Math.min(shape.w,availableW),depthCap=Math.min(shape.d,availableD);
  if(widthCap<minimumW||depthCap<minimumD)continue;
  const bw=randint(rng,Math.max(minimumW,Math.ceil(widthCap*(house?.65:.77))),widthCap);
  const bd=randint(rng,Math.max(minimumD,Math.ceil(depthCap*(house?.70:.76))),depthCap);
  const x=randint(rng,margins[0],margins[0]+availableW-bw),z=randint(rng,frontRoom,frontRoom+(flags&4?availableD-bd:Math.floor((availableD-bd)*.75)));
  const cells=Array(w*d).fill('G'),marks=[];
  const fill=(x0,z0,ww,dd,k)=>{
   for(let zz=z0;zz<z0+dd;zz++)for(let xx=x0;xx<x0+ww;xx++)if(xx>=0&&xx<w&&zz>=0&&zz<d)cells[zz*w+xx]=k;
  };
  const clear=(x0,z0,ww,dd)=>{
   if(x0<0||z0<0||x0+ww>w||z0+dd>d)return false;
   for(let zz=z0;zz<z0+dd;zz++)for(let xx=x0;xx<x0+ww;xx++)if(cells[zz*w+xx]==='B'||cells[zz*w+xx]==='P')return false;
   return true;
  };
  const reserve=(x0,z0,ww,dd)=>{if(!clear(x0,z0,ww,dd))return false;fill(x0,z0,ww,dd,'S');return true;};
  const bay=(xx,zz,horizontal=false)=>{
   const ww=horizontal?5:3,dd=horizontal?3:5;if(!clear(xx,zz,ww,dd))return false;
   fill(xx,zz,ww,dd,'P');marks.push({x:xx+ww/2,z:zz+dd/2,w:ww,d:dd,angle:horizontal?Math.PI/2:0});return true;
  };
  fill(x,z,bw,bd,'B');
  // Recess a corner at the rear of sufficiently wide low/mid-rise sites.
  // A continuous front facade and both wings are at least 6 m wide; rear
  // notch becomes green courtyard or paved service space, never a second lot.
  if(recessed&&bw>=15&&bd>=15){
   const nw=randint(rng,4,Math.min(10,Math.floor(bw*.35))),nd=randint(rng,4,Math.min(10,Math.floor(bd*.35)));
   fill(side===0?x:x+bw-nw,z+bd-nd,nw,nd,truck?'S':'G');
  }
  const pathWidth=Math.min(home?1:2,bw);
  // Separate straight pedestrian approach is reserved before parking; the
  // front setbacks need not become a monolithic paved area.
  const pathX=x+randint(rng,0,bw-pathWidth);
  reserve(pathX,0,pathWidth,z);
  const target=house?randint(rng,1,Math.min(3,Math.max(1,Math.floor(w*d/130)))):Math.min(35,Math.max(2,Math.round(w*d/(home?65:truck?48:52))));
  const preferredLeft=side===0,sideWidth=preferredLeft?x:w-x-bw,sideStart=preferredLeft?0:w-sideWidth;
  const lane=house?3:6;
  // Side street driveway and optional perpendicular side parking.
  if((flags&6)&&sideWidth>=lane){
   const laneX=preferredLeft?sideStart+Math.max(0,sideWidth-lane):sideStart;
   reserve(laneX,0,lane,(flags&4)?d-5:z+bd);
   if(flags&2&&sideWidth>=lane+5){
    const sx=preferredLeft?laneX-5:laneX+lane;
    for(let zz=randint(rng,1,2);zz+3<=z+bd&&marks.length<target;zz+=3)bay(sx,zz,true);
   }
   if(flags&4&&d-z-bd>=5+lane){
    const az=d-5-lane;reserve(0,az,w,lane);
    const start=randint(rng,0,Math.min(2,w-3));
    // Commercial loading court: leave several clear metres of rear paving
    // instead of converting every square metre into a car space.
    const loading=truck&&w>=16?Math.min(7,Math.floor(w/3)):0;
    if(loading)reserve(preferredLeft?w-loading:0,az,loading,d-az);
    for(let xx=start+(preferredLeft?0:loading);xx+3<=w-(preferredLeft?loading:0)&&marks.length<target;xx+=3)bay(xx,d-5);
   }
  }
  if(flags&1&&marks.length<target){
   const deep=z>=11,aisle=deep?6:1,depth=5;
   // Front-facing stalls on a shallow residential site have a straight,
   // single-width access apron; larger lots use a turning aisle.
   const zz=deep?0:1;
   if(deep){
    const aisleClear=reserve(0,5,w,aisle);
    const entryX=preferredLeft?0:Math.max(0,w-lane);
    if(aisleClear&&reserve(entryX,0,Math.min(lane,w),5)){
     for(let xx=randint(rng,0,1);xx+3<=w&&marks.length<target;xx+=3){
      if(xx<entryX+lane&&xx+3>entryX||xx<pathX+pathWidth&&xx+3>pathX)continue;
      bay(xx,zz);
     }
    }
   }else if(z>=6){
    // The curb-facing apron must be continuous right up to the frontage.
    // Keep commercial shallow-front parking to a minimal short-stay row.
    const limited=house?target:Math.min(target,2);
    for(let xx=randint(rng,0,1);xx+3<=w&&marks.length<limited;xx+=3){
     if(xx<pathX+pathWidth&&xx+3>pathX)continue;
     if(reserve(xx,0,3,1))bay(xx,zz);
    }
   }
  }
  if(house&&marks.length===0&&z>=6){ // compact home: one straight driveway
   for(let xx=0;xx+3<=w;xx++){
    if(xx<pathX+pathWidth&&xx+3>pathX)continue;
    if(reserve(xx,0,3,1)&&bay(xx,1))break;
   }
  }
  // Private gardens remain connected; a small vegetable area is optional.
  if(house&&d-z-bd>=4&&w>=10&&rng()<.40){const fw=randint(rng,2,Math.min(5,bw)),fx=randint(rng,x,x+bw-fw),fz=z+bd+1;
   if(Array.from({length:2},(_,k)=>cells.slice((fz+k)*w+fx,(fz+k)*w+fx+fw)).every(r=>r.length===fw&&r.every(v=>v==='G')))fill(fx,fz,fw,2,'F');
  }
  const paved=cells.filter(v=>v==='S'||v==='P').length;
  const site={w,d,cells:cells.join(''),bayMarks:marks,parkingAuto:false,autoExterior790:4};
  const parkingScore=house?Math.min(2,marks.length)*.15:Math.min(1,marks.length/target)*.24;
  const score=bw*bd/Math.max(1,shape.w*shape.d)*.55+parkingScore+(house?1-paved/(w*d):0)*.13+rng()*.32;
  plans.push({site,score});
 }
 // Very constrained infill still has a usable street entrance, not false
 // parking. Purchase eligibility itself is checked by the land market.
 let p=plans.sort((a,b)=>b.score-a.score)[0]?.site;
 if(!p){
  const cells=Array(w*d).fill('G'),bw=Math.max(1,Math.min(shape.w,w)),bd=Math.max(1,Math.min(shape.d,d-1)),x=Math.floor((w-bw)/2);
  for(let zz=1;zz<1+bd;zz++)for(let xx=x;xx<x+bw;xx++)cells[zz*w+xx]='B';
  cells[Math.min(w-1,x+Math.floor(bw/2))]='S';p={w,d,cells:cells.join(''),bayMarks:[],parkingAuto:false,autoExterior790:4};
 }
 for(let i=0;i<((turn%4)+4)%4;i++)p=rotateLayout(p);
 return p;
}

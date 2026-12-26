import {HOME_FLOORS,housingType,nextHousingStage} from './housing-types.js?v=759';
import {SHOP_FLOORS856,isShop856,growthEconomy856} from './city-life856.js?v=857';
import {OFFICE_FLOORS856,siteFloorCap856,siteGrowthTarget856} from './height-envelope856.js?v=856';
export const canGrow=type=>housingType(type)||type==='office'||type==='tower'||isShop856(type);
export const growthCap856=type=>HOME_FLOORS[type]||OFFICE_FLOORS856[type]||SHOP_FLOORS856[type]||null;
export const firstFloors=(type,target,auto)=>housingType(type)||auto&&isShop856(type)?1:auto&&(type==='office'||type==='tower')?Math.min(target,3):target;
export function buildingJob(clock,from,to){
 return {start:clock,span:Math.min(80,(from?42:54)+Math.max(0,to-from-2)*3),from,to};
}
export const siteProgress=(job,now)=>Math.max(0,Math.min(1,(now-job.start)/job.span));
export const constructionPhase=(job,p)=>p<.22&&!job.from?'基礎工事':p<.76?'躯体工事':'外装・仕上げ';
export function chooseExterior(lots,type,options,x,z,random=Math.random){
 if(!options?.length)return '';
 const recent=lots.slice(-100).reverse().find(a=>a.type===type&&options.includes(a.exterior757));
 const nearby=lots.slice(-100).filter(a=>a.type===type&&options.includes(a.exterior757)&&Math.hypot(a.x-x,a.z-z)<120);
 const choices=options.filter(k=>options.length<=1||k!==recent?.exterior757);
 const weights=choices.map(k=>1/(1+nearby.filter(a=>a.exterior757===k).length*1.7));
 let t=random()*weights.reduce((a,b)=>a+b,0);
 for(let n=0;n<choices.length;n++)if((t-=weights[n])<=0)return choices[n];
 return choices.at(-1)||'';
}
export function growthReadiness784(lot,snapshot,capacity,road){
 const g=lot.growth758,shop=isShop856(lot.type),office=lot.type==='office'||lot.type==='tower',n=snapshot?.[office||shop?'workers':'residents']||0;
 const total=capacity?.[office||shop?'jobs':'residentCapacity']||0,required=Math.ceil(total*.84);
 const envelope=lot.w>0&&lot.d>0?siteFloorCap856(lot.type,lot):null, goal=envelope==null?g?.goal??null:siteGrowthTarget856(lot.type,lot,g?.goal??growthCap856(lot.type));
 const info={n,total,required,days:Math.max(0,Math.min(2,g?.ready||0)),goal,envelope,office,shop,economy:shop?growthEconomy856(snapshot?.economy856):null};
 const atLimit=(growthCap856(lot.type)&&lot.floors>=growthCap856(lot.type))||(envelope!=null&&lot.floors>=envelope);
 const status=!canGrow(lot.type)?'unsupported':lot.job758?'construction':atLimit?'goal':!g?'off':lot.floors>=goal?'goal':
  !road?'road':!total?'capacity':shop?(info.economy.ready?'waiting':'shop-demand'):n<required?'vacant':'waiting';
 return {...info,status};
}
export function considerGrowth(lot,snapshot,capacity,road,day){
 const g=lot.growth758;
 if(!g||lot.job758||lot.floors>=g.goal||g.lastDay===day)return 0;
 const progress=growthReadiness784(lot,snapshot,capacity,road);
 g.lastDay=day;
 g.ready=progress.status==='waiting'?(g.ready||0)+1:0;
 if(g.ready<2)return 0;
 g.ready=0;
 return Math.min(progress.goal??g.goal,lot.floors+(housingType(lot.type)?nextHousingStage(lot.type,lot.floors):1));
}

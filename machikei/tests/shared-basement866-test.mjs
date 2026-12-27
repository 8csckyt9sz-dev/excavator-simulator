import assert from 'node:assert/strict';
import {assignResidentParking,basementSharing866,parkingCandidates,SHARED_BASEMENT_MIN866} from '../parking-use.js';
import {createLayout,paintRect} from '../layout.js';
import {hostBays,edgeEntrance,setHostEntrance} from '../building-basement.js';
import {parkedCommute,walkingRoute,routeLength} from '../town-trips.js';
const road=(x,z=0)=>({x,z,edge:10}),r1=road(0),r2=road(10),r3=road(20),r4=road(30);
const rs=[r1,r2,r3,r4],neighbors=r=>rs.filter(q=>Math.abs(q.x-r.x)===10&&q.z===r.z);
const walk=r=>({road:r,curb:{...r,y:.16},local:[{x:r.x,y:.16,z:4}]});
const bay=(id,r,underground=false)=>({id,road:r,curb:{...r,y:.16},pos:{x:r.x,y:underground?-3:0,z:5},local:[{x:r.x,y:underground?-3:0,z:5}],underground,pedestrian:[{x:r.x,y:.16,z:5}],walkGate:walk(r)});
const apt=(n=10,type='mansion')=>{
 const o={id:20,type,x:10,z:5};
 const basementBays=Array.from({length:n},(_,i)=>bay('20:hostB1:'+i,r2,true));
 return {o,component:1,walk:walk(r2),bays:basementBays,basementBays};
};
const home={o:{id:1,type:'house',x:0,z:5},component:1,walk:walk(r1),bays:[]};
const dist=(a,b)=>routeLength(walkingRoute(a,b,neighbors));
const occupants=(hn,mn)=>id=>id===1?hn:id===20?mn:0;
const alloc=(a,hn,mn,locked=new Map(),blocked=new Set())=>assignResidentParking([home,a],occupants(hn,mn),dist,locked,blocked);
{
 const a=apt(10);const result=alloc(a,32,16);
 assert.equal(result.byHome.get(20).length,5,'home resident priority, despite later ID');
 assert.equal(result.byHome.get(1).length,5,'five surplus spaces shared');
 assert.equal(result.unserved.get(1),5);
 assert.deepEqual(basementSharing866(a,result.residents),{total:10,own:5,nearby:5,other:0,free:0,surplus:5,open:true});
 assert.equal(result.residents.size,10,'no duplicate bay');
}
{
 const a=apt(9);const result=alloc(a,32,16);
 assert.equal(result.byHome.get(20).length,5);
 assert.equal(result.byHome.get(1).length,0,'four surplus spaces stay private');
 assert.equal(basementSharing866(a,result.residents).open,false);
}
{
 const a=apt(10);const blocked=new Set([a.bays[0].id]);const result=alloc(a,32,16,new Map(),blocked);
 assert.equal(result.byHome.get(20).length,5);
 assert.equal(result.byHome.get(1).length,0,'already reserved bay not counted vacant');
 assert.equal(basementSharing866(a,result.residents,blocked).other,1);
}
{
 const a=apt(10);const locked=new Map([[a.bays[9].id,{home:1,bay:a.bays[9]}]]);
 const result=alloc(a,32,16,locked);
 assert.equal(result.residents.get(a.bays[9].id),locked.get(a.bays[9].id));
 assert.equal(result.byHome.get(1).length,5,'existing external contract preserved across day');
 assert.equal(result.byHome.get(20).length,5);
}
for(const type of ['office','house','shop']){
 const a=apt(20,type);assert.equal(alloc(a,32,0).byHome.get(1).length,0,'private facility not public');
}
{
 const a=apt(10);a.component=2;assert.equal(alloc(a,32,0).byHome.get(1).length,0,'disconnected road');
 a.component=1;a.walk=walk(road(1000));a.basementBays=a.bays=Array.from({length:10},(_,i)=>bay('20:hostB1:'+i,road(1000),true));
 assert.equal(alloc(a,32,0).byHome.get(1).length,0,'unreachable gate');
}
{
 let p=createLayout(34,38,'B');const q=edgeEntrance(p,{x:16,z:0});p=setHostEntrance(p,q,true).p;
 assert.ok(p);const o={id:20,type:'mansion',w:p.w,d:p.d,x:10,z:24,layout:p};
 const basementBays=hostBays(o,p,{r:r2,curb:{...r2,y:.17}});
 assert.ok(basementBays.length>=SHARED_BASEMENT_MIN866);
 const a={o,component:1,walk:walk(r2),bays:basementBays,basementBays};const result=alloc(a,10,0);
 const origin=result.byHome.get(1)[0].bay,destination=bay('30:0',r3);
 assert.ok(origin.underground&&origin.pos.y<0);
 const trip=parkedCommute(home.walk,walk(r3),origin,destination,neighbors,()=>true,175);
 assert.ok(trip&&trip.drive.some(p=>p.y<0)&&trip.driveBack.some(p=>p.y<0),'borrower can actually drive out and return through the underground entrance');
 assert.equal(parkingCandidates([home,a],home,new Set(),result.residents).length,0,'does not become generic public visitor parking');
}
console.log('shared basement threshold, owner priority, vacancy, locked cars, network and real basement commute PASS');
{
 const a=apt(5),locked=new Map(a.basementBays.map(b=>[b.id,{home:1,bay:b}]));
 const occupied=alloc(a,32,16,locked);
 assert.equal(occupied.byHome.get(20).length,0,'active external vehicles keep their return reservations');
 assert.equal(occupied.unserved.get(20),5);
 let returned=new Map(locked);returned.delete(a.basementBays[0].id);
 const partial=alloc(a,32,16,returned);
 assert.equal(partial.byHome.get(20).length,1,'released bay goes to the host');
 const after=alloc(a,32,16);
 assert.equal(after.byHome.get(20).length,5,'when external cars return, all five go to host');
 assert.equal(after.byHome.get(1).length,0);
}
console.log('Existing external trip locks are not revoked; released spaces go to own residents first PASS');

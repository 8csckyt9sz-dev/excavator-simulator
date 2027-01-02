import {bayPaint877,lanePaint877} from './parking-visual877.js?v=877';
import {StreetFleet877} from './street-fleet877.js?v=877';
import {planResidentialBasement875,surfaceLayout875} from './auto-basement875.js?v=877';
import {createCityStore871,validCity871,unpackCity871} from './city-save871.js?v=876';
import {frameRate871,pixelRatio871,framePacer871,simulationSteps871,visualRate874,visualGate874,shadowSize874} from './power871.js?v=874';
import {irregular868,area868,occupiedRects868,footprint868,containsLot868,connectedParcel868} from './irregular-lot868.js?v=868';
import {isDirectoryLot865,registerBuilding865,migrateBuildingNumbers865,buildingName865,directoryRows865,filterDirectory865} from './building-directory865.js?v=865';
import {districtCache864} from './district-cache864.js?v=864';
import {needFocuses860,residentDigest860,publicReserved860,sameParcel860,boundedReach860} from './resident-response860.js?v=860';
import {streetSurface857,curveStrips857,arcStrips857,roadsidePoint857} from './street-fixtures857.js?v=857';
import {routePreview857,maneuverPreview857} from './traffic-yield857.js?v=857';
import {trafficSpace855} from './traffic-space855.js?v=873';
import {roadsideLines853,roadsideFrontageValid853,surveyRoadside853,planInventory853,crewCapacity854,plotArea854} from './roadside-land853.js?v=859';
import {plotFront830} from './land-market830.js?v=860';
import {urbanPressure852,mergerAllowed852,withdrawPremature852,findRoadExtension852,compileExtension852,validateExtension852,extensionArea852} from './civic-development852.js?v=859';
import {facilityExpense851,infrastructureExpense851,financeTotals851} from './municipal-finance851.js?v=851';
import {buildSignalPlan842,signalColor842,signalStopMarker842,sampleSignalRoad842,compactSignalPath842,roadMarkingDistances858,signalMarkerFor858} from './traffic-signals842.js?v=858';
import {normalizeCity850,cityRadius850,cityArea850,cityContains850,citySizeLabel850,cityBarrierBoxes850,expandMunicipality850,municipalMaintenance850,mergeOption850,normalizeCivicPlans850,civicActive850,civicPending850,changeReview850,blockArea850,districtNeeds850} from './civic-plans850.js?v=851';
import {ARCHITECTURE_VERSION,freshArchitecture840,NON_BUILDING840,createArchitecture840,chooseArchitecture841} from './architecture840.js?v=877';
import {townView831,startView831,validView831} from './startup-view831.js?v=831';
import {roadPath as expressStreetPath830} from './town-trips.js?v=868';
import {normalizeHighway830,highwayWidth830,highwayBoxes830,highwayPathBoxes830,planHighway830,planRamp830,addHighwayPlan830,removeHighway830,pickHighway830,snapHighwayAnchor830,highwayGraph830,highwayRoute830,highwayJourneyPose830,measurePath830} from './highway-network.js?v=830';
import {createHighwayVisual830} from './highway-visual.js?v=830';
import {splineEdge830,roadCubic830,cubicSamples830,curvePose830,edgeLength830,snapRoad830,edgeParts830,intersectsBox830,planSpline830,splineConflict830} from './spline-roads.js?v=830';
import {closedBlocks,subdivideBlock,findAlignedBlock,compileAlignedBlock,validateAlignedBlock} from './land-subdivision810.js?v=864';
import {chooseBuyer830,makePurchasedLayout830,facingFor830,quoteLand830,LAND_BUY_INTERVAL830,nextMoveIn830} from './land-market830.js?v=860';
import {companyRoles790,newPlaces790,newRetail790,ROAD_PHASE790,roadJobStep790} from './city-companies.js?v=790';
import {findBlock,compileBlock,blockCorridors as legacyBlockCorridors,validateBlock,mergeFrontages,baseRoadExists} from './block-development.js?v=859';
import {developParcel} from './parcel-development.js?v=860';
import {CONTRACTOR_RADIUS,CONTRACTOR_INTERVAL,CONTRACTOR_KINDS,autoDemand,choicesFor,createObstacleIndex,findRoadParcel} from './contractor-auto.js?v=859';
import {collectVoices785} from './resident-voices.js?v=785';
import {storefrontWalk783} from './storefront-walk.js?v=783';
import {gridShoulder783,fixStoredRoadGrid783,metricShoulder783} from './road-grid.js?v=830';
import {resizeBySpace} from './parcel-resize.js?v=782';
import {turnDirection,turnPose,turnTheta} from './road-turn.js?v=781';
import {ENTRY778,hostCanPark,edgeEntrance,setHostEntrance,invalidHostEntry,entryProxy,freeEntrance870,hostEntranceGate870,rotateHostEntry,reframeHostEntry,basementPlan,hostSpaces,hostBays} from './building-basement.js?v=870';
import {workTypes,defaultFleetYard,fleetVisual,fleetSystem} from './work-fleet.js?v=861';
import {parkCatalog,MAX_PLAY,parkBounds,hasParkPlan,parkCheck,parkItemAt,parkMark,parkSeed,parkInvalid,parkReframe,parkRotate,renderParkZones} from './park-plan.js?v=776';
import {garageLayout,rotateGarage,garageCapacity,garageSpots,garageMarks,garageParking,garageAreas} from './garage-fit.js?v=775';
import {THEME_W,THEME_D,themeHours,themeCapacity,createThemePark,themeGateWalk} from './theme-park.js?v=784';
import {playZones,insidePlay,createParkPlay} from './park-play.js?v=776';
import {legacyRemoval773,roadStamp773} from './legacy-road-actions.js?v=773';
import {legacyRoadEdges,indexRoadEdges,driveRoadEdge,currentRoadArms,roadCollisionBox,planRoadMetres} from './road-metre.js?v=830';
import {fitParkingLayout} from './parking-fit.js?v=868';
import {WALK_STEP,walkSnap,walkBounds,walkGraph,planWalk,maxTwoLanes,arcadeBays,arcadeEntranceEnds} from './walkways.js?v=780';
import {advanceClock,atNight,clockLabel,cityPhase,workCanDepart,workCanLeave,normalizeMinute,CLOCK_SPEEDS,daylightProfile861} from './city-time.js?v=861';
import {assessNeeds,schoolPlaces759,education759} from './resident-needs.js?v=873';
import {profiles770,travel770,coverageGraph770} from './public-coverage.js?v=779';
import * as T from './vendor/three.module.js';
import {USES,createLayout,validLayout,useCounts,boundsOf,resizeLayout,rotateLayout,paintRect,paintLine,rectangles,perimeter,parkingSpots,bayAtCell,selectBay,addParkingBay,removeParkingBay} from './layout.js?v=877';
import {parkingLayout,fitSurfaceParking,rotateSurfaceParking,parkingAreaBreakdown,streetBudget,lotPeople,readActivity,migrateActivity,nextActivity,saveActivity,visitsForDay, GARAGE_MIN_SIZE, GARAGE_MIN_FLOORS, GARAGE_RAMP_W, GARAGE_FLOOR_H, garageFloors, garageRampCell} from './lot-activity.js?v=877';
import {lotAccess,tripPaths,walkingRoute,routeLength,parkedCommute,reconcileTrips856,tripCapacity856,mergeTripTickets856} from './town-trips.js?v=868';
import {HOME_FLOORS,housingType,multiHome,unitBasedApartment,APARTMENT_DEFAULT_ROOMS,MAX_APARTMENT_ROOMS,cleanRooms,apartmentEnvelope,nextHousingStage} from './housing-types.js?v=759';
import {canGrow,firstFloors,buildingJob,siteProgress,constructionPhase,chooseExterior,considerGrowth,growthReadiness784,growthCap856} from './site-growth.js?v=857';
import {siteFloorCap856,hasHeightEnvelope856,siteSizeCandidates856} from './height-envelope856.js?v=856';
import {FOOD856,SHOP_FLOORS856,isShop856,satisfaction856,satisfactionLabels856,shopEconomy856,localFoodPressure856,developmentStock856} from './city-life856.js?v=873';
import {UNDERGROUND_WIDTH,UNDERGROUND_LENGTH,MIN_PARKING_DEPTH,MAX_PARKING_DEPTH,DEFAULT_PARKING_DEPTH,parkingDepth,parkingBasements,undergroundSpaces,undergroundGate,undergroundAccess,UNDERGROUND_DIRECTIONS869,undergroundSide869,undergroundYaw869} from './underground-parking.js?v=869';
import {garageGroundPlan,garageActiveFloors,RAMP_LANE,DECK_LANE,RAMP_LANDING} from './garage-routes.js?v=754';
import {assignResidentParking,parkingCandidates,BAY_MAX_WALK,basementSharing866,SHARED_BASEMENT_MIN866} from './parking-use.js?v=875';
import {lotBounds,constrainedFreeLot,reframeLot} from './lot-fit.js?v=762';
// Reflector classes are written only inside the linear offscreen scene pass.
const reflectFlag610={value:0}, reflectMaterials610=new WeakMap();
function reflectMaterial610(m,kind){
 if(m.transparent||reflectMaterials610.get(m)===kind)return m;
 const old=m.onBeforeCompile,key=m.customProgramCacheKey();
 reflectMaterials610.set(m,kind);
 m.customProgramCacheKey=()=>key+'|reflect-class-610:'+kind;
 m.onBeforeCompile=shader=>{
  old.call(m,shader);shader.uniforms.machiReflectFlag610=reflectFlag610;
  if(kind===.23){
   const f=facadeRef610;
   Object.assign(shader.uniforms,{glass610Amt:f.amount,glass610Tex:f.map,glass610VP:f.matrix,glass610Plane:f.equation,
    glass610Center:f.center,glass610Width:f.bounds,glass610Right:f.right});
   shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vGlass610;')
    .replace('#include <project_vertex>',`#include <project_vertex>
      vec4 glass610World=vec4(transformed,1.);
      #ifdef USE_INSTANCING
       glass610World=instanceMatrix*glass610World;
      #endif
      vGlass610=(modelMatrix*glass610World).xyz;
    `);
   shader.fragmentShader=shader.fragmentShader
    .replace('#include <common>',`#include <common>
       uniform float machiReflectFlag610,glass610Amt;
       uniform sampler2D glass610Tex;
       uniform mat4 glass610VP;
       uniform vec4 glass610Plane;
       uniform vec3 glass610Center,glass610Right;
       uniform vec2 glass610Width;
       varying vec3 vGlass610;
     `)
    .replace('#include <opaque_fragment>',`
     float actualFacade=0.;
     if(glass610Amt>.01&&abs(dot(vec4(vGlass610,1.),glass610Plane))<.067&&
      abs(dot(vGlass610-glass610Center,glass610Right))<glass610Width.x&&
      abs(vGlass610.y-glass610Center.y)<glass610Width.y){
      vec4 mirrorScreen=glass610VP*vec4(vGlass610,1.);
      vec2 uv610=mirrorScreen.xy/max(.0001,mirrorScreen.w)*.5+.5;
      float margin610=min(min(uv610.x,uv610.y),min(1.-uv610.x,1.-uv610.y));
      vec3 look610=normalize(cameraPosition-vGlass610);
      float glassCos610=abs(dot(look610,glass610Plane.xyz));
      float fresnel610=pow(1.-glassCos610,2.0);
      actualFacade=glass610Amt*smoothstep(.002,.058,margin610)*(.24+.72*fresnel610)*step(.01,mirrorScreen.w);
      vec3 facadeColor=texture2D(glass610Tex,clamp(uv610,vec2(.001),vec2(.999))).rgb;
      outgoingLight=mix(outgoingLight,clamp(facadeColor,vec3(0.),vec3(5.))*.86,actualFacade);
     }
     #include <opaque_fragment>
     if(machiReflectFlag610>.5&&actualFacade<.12)gl_FragColor.a=.23;
    `);
  }else shader.fragmentShader=shader.fragmentShader
   .replace('#include <common>','#include <common>\nuniform float machiReflectFlag610;')
   .replace('#include <opaque_fragment>',`#include <opaque_fragment>
     if(machiReflectFlag610>.5)gl_FragColor.a=${kind.toFixed(2)};
   `);
 };
 return m;
}

function installSolarKernel610(){
 const src=T.ShaderChunk.shadowmap_pars_fragment;
 const signature='float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;';
 const start=src.indexOf(signature);
 const end=src.indexOf(') * 0.2;',start);
 if(start<0||end<0)return;
 // Stable weighted PCF; no animated screen-pixel noise on masonry and foliage.
 T.ShaderChunk.shadowmap_pars_fragment=src.slice(0,start)+`
   shadow = (
      4.0*texture( shadowMap, shadowCoord.xyz ) +
      2.0*texture( shadowMap, vec3( shadowCoord.xy + vec2( radius, .0 ), shadowCoord.z ) ) +
      2.0*texture( shadowMap, vec3( shadowCoord.xy + vec2( -radius, .0 ), shadowCoord.z ) ) +
      2.0*texture( shadowMap, vec3( shadowCoord.xy + vec2( .0, radius ), shadowCoord.z ) ) +
      2.0*texture( shadowMap, vec3( shadowCoord.xy + vec2( .0, -radius ), shadowCoord.z ) ) +
      texture( shadowMap, vec3( shadowCoord.xy + vec2( radius, radius )*.82, shadowCoord.z ) ) +
      texture( shadowMap, vec3( shadowCoord.xy + vec2( radius, -radius )*.82, shadowCoord.z ) ) +
      texture( shadowMap, vec3( shadowCoord.xy + vec2( -radius, radius )*.82, shadowCoord.z ) ) +
      texture( shadowMap, vec3( shadowCoord.xy + vec2( -radius, -radius )*.82, shadowCoord.z ) )
    ) * 0.0625;`+src.slice(end+8);
}
installSolarKernel610();

// One actual mirrored-camera pass for the closest well-framed glazed facade.
// Beyond that facade, raster SSR and the sky reflection still remain active.
const facadeRef610={amount:{value:0},map:{value:null},matrix:{value:new T.Matrix4()},equation:{value:new T.Vector4()},center:{value:new T.Vector3()},bounds:{value:new T.Vector2()},right:{value:new T.Vector3()}};
const facadeRefs610=new Set();
function registerFacade610(group,w,h,offset=-.213){
 if(w<5||h<2.3)return;
 facadeRefs610.add({group,w,h,offset,seen:false});
}
let facadeTarget610=null, facadeEye610=null, facadeDraw610=-Infinity, facadeLast610=null;
const tmpN610=new T.Vector3(),tmpCenter610=new T.Vector3(),tmpRight610=new T.Vector3(),tmpCheck610=new T.Vector3(),tmpDir610=new T.Vector3(),tmpUp610=new T.Vector3();
const facadePlane610=new T.Plane();
// A reflection held briefly while the camera pans, rather than abruptly
// replacing a whole window with unreflected glass at pointer down.
let facadeFadeAt691=-Infinity,facadeTargetGain691=0;
const lastFacadeDir691=new T.Vector3();
function easeFacade691(t,target) {
 const old=facadeRef610.amount.value,dt=Number.isFinite(facadeFadeAt691)?T.MathUtils.clamp(t-facadeFadeAt691,0,125):16;
 facadeFadeAt691=t;
 const value=old+(target-old)*(1-Math.exp(-dt/(target>old?90:67)));
 facadeRef610.amount.value=target===0&&value<.008?0:value;
 return facadeRef610.amount.value;
}
function drawFacade610(t){
 if(mode!=='street'||!contactPreference||debugRender610||!renderer.extensions.has('EXT_color_buffer_float')){
  facadeRef610.amount.value=0;facadeTargetGain691=0;facadeFadeAt691=t;facadeLast610=null;return;
 }
 // Very fast pivots can move the reflected camera completely off the valid
 // plane. Modest drags fade while the last valid projection is still available.
 if(!march610||motionRecent(t)&&firstFrameReady){
  camera.getWorldDirection(tmpDir610);
  const angular=lastFacadeDir691.dot(tmpDir610);
  if(angular<.64){facadeRef610.amount.value=0;facadeFadeAt691=t;}
  else easeFacade691(t,0);
  return;
 }
 if(t-facadeDraw610<(mobileRender?255:139)&&facadeTarget610){
  easeFacade691(t,facadeTargetGain691);return;
 }
 let chosen=null,rank=-1;
 for(const entry of facadeRefs610){
  const g=entry.group;
  let p=g,usable=true;
  while(p&&p!==scene){if(p.visible===false)usable=false;p=p.parent;}
  if(!p||!usable){if(entry.seen&&!p)facadeRefs610.delete(entry);continue;}
  entry.seen=true;
  g.updateWorldMatrix(true,false);
  const center=tmpCenter610.set(0,Math.min(3.15,entry.h*.45),entry.offset).applyMatrix4(g.matrixWorld);
  const dx=center.x-camera.position.x,dz=center.z-camera.position.z,dist=Math.hypot(dx,dz);
  if(dist>49)continue;
  const n=tmpN610.set(0,0,1).transformDirection(g.matrixWorld);
  const cos=-((n.x*dx+n.z*dz)/Math.max(.01,dist));if(cos<.15)continue;
  const pixel=tmpCheck610.copy(center).project(camera);
  if(pixel.z>1||Math.abs(pixel.x)>1.35+entry.w/Math.max(15,dist)||Math.abs(pixel.y)>1.1)continue;
  camera.getWorldDirection(tmpDir610);
  const facing=tmpDir610.x*dx+tmpDir610.z*dz;if(facing<-1.2)continue;
  const score=(4+Math.min(18,entry.w))*cos/(6+dist)/(1+.42*pixel.x*pixel.x);
  if(score>rank){
   rank=score;chosen={center:center.clone(),n:n.clone(),right:tmpRight610.set(1,0,0).transformDirection(g.matrixWorld).clone(),entry,dist};
  }
 }
 if(!chosen){facadeTargetGain691=0;easeFacade691(t,0);return;}
 const {center,n,right,entry,dist}=chosen;
 if(facadeLast610&&facadeLast610!==entry&&facadeRef610.amount.value>.055){
  facadeTargetGain691=0;easeFacade691(t,0);return;
 }
 if(facadeLast610!==entry)facadeRef610.amount.value=0;

 if(!facadeTarget610){
  facadeTarget610=new T.WebGLRenderTarget(mobileRender?288:620,mobileRender?180:388,{
   type:T.HalfFloatType,depthBuffer:true,magFilter:T.LinearFilter,minFilter:T.LinearFilter,generateMipmaps:false});
  facadeEye610=camera.clone();facadeRef610.map.value=facadeTarget610.texture;
 }
 const c=camera.position,dir=camera.getWorldDirection(tmpDir610),up=tmpUp610.copy(camera.up);
 lastFacadeDir691.copy(dir);const eye=facadeEye610;
 eye.projectionMatrix.copy(camera.projectionMatrix);eye.projectionMatrixInverse.copy(camera.projectionMatrixInverse);
 const separation=tmpCheck610.copy(c).sub(center).dot(n);
 eye.position.copy(c).addScaledVector(n,-2*separation);
 dir.reflect(n);up.reflect(n);eye.up.copy(up);
 eye.lookAt(eye.position.x+dir.x,eye.position.y+dir.y,eye.position.z+dir.z);eye.updateMatrixWorld();
 facadePlane610.setFromNormalAndCoplanarPoint(n,tmpCheck610.copy(center).addScaledVector(n,.08));
 const oldTarget=renderer.getRenderTarget(),oldClip=renderer.clippingPlanes,oldShadows=renderer.shadowMap.needsUpdate,oldRain=rainLines.visible;
 const oldWet=rainReflection.amount.value,oldFacade=facadeRef610.amount.value;
 try{
  renderer.clippingPlanes=[facadePlane610];renderer.shadowMap.needsUpdate=false;rainLines.visible=false;
  rainReflection.amount.value=0;
  facadeRef610.map.value=null;facadeRef610.amount.value=0;
  renderer.setRenderTarget(facadeTarget610);renderer.render(scene,eye);
  facadeRef610.matrix.value.multiplyMatrices(eye.projectionMatrix,eye.matrixWorldInverse);
  facadeRef610.equation.value.set(n.x,n.y,n.z,-n.dot(center));
  facadeRef610.right.value.copy(right);
  facadeRef610.center.value.copy(center);
  facadeRef610.bounds.value.set(entry.w*.52,entry.h);
  facadeTargetGain691=(state.night?.49:state.rain?.57:.74)*(1.-T.MathUtils.smoothstep(dist,30,49));
  facadeRef610.amount.value=oldFacade;easeFacade691(t,facadeTargetGain691);
  facadeDraw610=t;facadeLast610=entry;
 }finally{
  renderer.setRenderTarget(oldTarget);renderer.clippingPlanes=oldClip;
  renderer.shadowMap.needsUpdate=oldShadows;rainLines.visible=oldRain;
  facadeRef610.map.value=facadeTarget610.texture;
  rainReflection.amount.value=oldWet;
 }
}

const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], fmt=n=>Math.round(n).toLocaleString('ja-JP'), clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const defs={
 expressway830:['高速道路','高',3,800000,20,20,'road'],
 interchange830:['インターチェンジ','IC',3,520000,5,5,'road'],

 school:['小学校','学',1,5800000,36,32,'service'],
 middleSchool:['中学校','中',2,8300000,44,36,'service'],
 highSchool:['高校','高',3,11900000,54,44,'service'],
 university:['大学','大',4,22400000,64,54,'service'],
 cramSchool:['学習塾','塾',2,1950000,18,18,'business'],
 musicSchool:['音楽教室','♪',2,2150000,18,20,'business'],
 sportsSchool:['スポーツ教室','運',2,3300000,26,24,'business'],
 pharmacy:['薬局','薬',2,1700000,17,18,'business'],
 cityHall:['市役所','庁',4,28000000,30,40,'service'],
 hospital:['病院','医',3,16000000,40,40,'service'],
 produceShop:['八百屋','菜',1,930000,10,15,'business'],
 butcherShop:['精肉店','肉',1,1120000,10,15,'business'],
 fishShop:['鮮魚店','魚',1,1160000,10,15,'business'],
 bakeryShop:['パン屋','麦',1,1260000,10,15,'business'],
 themePark:['テーマパーク','🎡',4,42000000,THEME_W,THEME_D,'business'],
 bookShop776:['書店','本',1,1050000,12,16,'business'],
 teaShop776:['お茶屋','茶',1,980000,10,14,'business'],
 sweetsShop776:['和菓子屋','菓',1,1040000,10,14,'business'],
 dryShop776:['乾物屋','乾',1,920000,9,13,'business'],
 tofuShop776:['豆腐屋','豆',1,940000,9,14,'business'],
 deliShop776:['惣菜屋','菜',1,990000,10,14,'business'],
 clothesShop776:['衣料品店','服',1,1160000,12,16,'business'],
 coffeeShop776:['喫茶店','珈',1,1220000,12,15,'business'],
 postOffice:['郵便局','〒',2,2850000,21,23,'service'],
 bank:['銀行','行',2,4400000,24,22,'business'],
 gameShop:['ゲーム屋','🎮',2,2000000,18,19,'business'],
 arcade:['ゲームセンター','遊',3,3950000,26,25,'business'], warehouse:['物流センター','倉',2,4600000,32,28,'business'],
 road:['道路','╋',0,180000,10,10,'road'], walkway:['歩道','🚶',0,48000,5,5,'road'], avenue:['幹線道路','━',3,380000,12,12,'road'],
 house:['戸建て','🏠',1,1400000,12,16,'home'],
 apartment:['アパート','▦',2,4000000,24,28,'home'],
 danchi:['団地','▥',3,7200000,40,30,'home'],
 mansion:['マンション','▤',4,12000000,34,38,'home'],
 highMansion:['高層マンション','▧',5,36000000,42,40,'home'],
 superMansion:['超高層マンション','▩',6,88000000,48,48,'home'],
 shop:['コンビニ','🏪',2,2200000,20,24,'business'], petshop:['ペットショップ','🐾',2,2500000,22,24,'business'], restaurant:['飲食店','🍽',2,1800000,16,20,'business'], contractor:['建設会社','🏗',2,3500000,30,36,'business'], factory:['工場','🏭',3,7000000,40,45,'business'], office:['オフィス','▥',3,7000000,25,30,'business'], tower:['超高層ビル','▥',4,16000000,36,42,'business'],
 koban:['交番','警',2,3000000,12,20,'service',8,'police'], police:['警察署','警',4,18000000,45,50,'service',100,'police'], fire:['消防署','消',3,9000000,30,40,'service',45,'fire'], water:['浄水・配水施設','水',2,6500000,40,45,'service',72,'water'], sewage:['下水処理施設','下',3,7000000,45,50,'service',55,'sewage'], power:['変電所','電',2,5500000,35,40,'service',85,'power'],
 parkingUnderground:['地下駐車場','P↓',3,7200000,UNDERGROUND_WIDTH,UNDERGROUND_LENGTH,'parking'],
 parkingLot:['平面駐車場','🅿',1,520000,20,18,'parking'], parkingGarage:['立体駐車場','▤',1,4200000,26,26,'parking'],
 tree:['街路樹','🌳',1,50000,6,6,'nature'], park:['公園','🌿',1,450000,24,24,'nature'], field:['農地','▧',1,160000,30,40,'nature']
};
for(const [type,role] of Object.entries(companyRoles790)){
 defs[type]=[role.label,role.icon,2,3000000,30,32,'business'];
 workTypes[type]=[role.kind==='civil'||role.kind==='paving'||role.kind==='demolition'?'dump':'utility',2];
}
for(const [type,b] of Object.entries(newPlaces790))defs[type]=[b.label,b.icon,b.level,b.price,b.w,b.d,'business'];
workTypes.supermarket790=['delivery',2];workTypes.homeCenter790=['delivery',2];
const facilityNotes759={
 contractor:'半径20kmの道路沿いを民間開発。敷地情報で専門分野を設定できます。',
 themePark:'観覧車・メリーゴーランド。10:00〜19:00。道路に近い側が正面。',
 bookShop776:'書籍・雑誌。10:00〜19:00。アーケード対象。',
 teaShop776:'茶葉・茶器。09:00〜18:00。アーケード対象。',
 sweetsShop776:'団子・まんじゅう。09:00〜18:00。アーケード対象。',
 dryShop776:'昆布・椎茸・海苔。08:00〜17:00。アーケード対象。',
 tofuShop776:'豆腐・油揚げ。08:00〜18:00。アーケード対象。',
 deliShop776:'惣菜・弁当。10:00〜19:00。アーケード対象。',
 clothesShop776:'衣類・小物。10:00〜20:00。アーケード対象。',
 coffeeShop776:'珈琲・軽食。09:00〜20:00。アーケード対象。',
 cityHall:'窓口 08:30〜17:00。間口30m×奥行40m、地上5階。',
 middleSchool:'中学生の通学先。小学生、高校生の定員とは別。',
 highSchool:'高校生の通学先。中学校より広い道路網から通えます。',
 university:'大学生の通学先。校舎面積に応じて定員・教職員枠が増えます。',
 cramSchool:'放課後に通う学習塾。15:00〜20:30。',musicSchool:'楽器のレッスン。13:30〜20:00。',
 sportsSchool:'運動の教室。15:00〜21:00。',pharmacy:'薬や日用品の買い物。08:00〜21:00。',
 hospital:'外来 08:30〜17:00。診療の来院先になり、雇用が増えます。',
 produceShop:'野菜・果物。08:00〜18:00。アーケード対象。',butcherShop:'精肉・惣菜。09:00〜19:00。アーケード対象。',
 fishShop:'鮮魚・干物。07:00〜18:00。アーケード対象。',bakeryShop:'パン・焼き菓子。07:00〜19:00。アーケード対象。',
 postOffice:'郵便・荷物の窓口。09:00〜17:00。',bank:'預金や振込の窓口。09:00〜15:00。',
 gameShop:'ゲームソフト・周辺機器。10:00〜21:00。',arcade:'ゲーム機で遊べる施設。10:00〜22:00。'
};
Object.entries(companyRoles790).forEach(([id,v])=>facilityNotes759[id]=v.note);
const marketFlow776={bookShop776:[39,5.4],teaShop776:[38,5.4],sweetsShop776:[36,6.4],dryShop776:[35,5.8],tofuShop776:[41,6.8],deliShop776:[36,9.0],clothesShop776:[46,4.6],coffeeShop776:[39,7.2]};
const lessons759=new Set(['cramSchool','musicSchool','sportsSchool']);
const extraSmallShops790=new Set(['salon790','laundry790']);
const marketShops763=new Set(['produceShop','butcherShop','fishShop','bakeryShop',...Object.keys(marketFlow776)]);
const publicHours759={themePark:themeHours,bookShop776:[600,1140],teaShop776:[540,1080],sweetsShop776:[540,1080],dryShop776:[480,1020],tofuShop776:[480,1080],deliShop776:[600,1140],clothesShop776:[600,1200],coffeeShop776:[540,1200],hospital:[510,1020],produceShop:[480,1080],butcherShop:[540,1140],fishShop:[420,1080],bakeryShop:[420,1140],cityHall:[510,1020],cramSchool:[900,1230],musicSchool:[810,1200],sportsSchool:[900,1260],pharmacy:[480,1260],postOffice:[540,1020],bank:[540,900],gameShop:[600,1260],arcade:[600,1320]};
const visitOpen759=(type,minute)=>!publicHours759[type]||minute>=publicHours759[type][0]&&minute<publicHours759[type][1];
// Keep simulation categories intact; use the same eligibility for the shelf and the street.
const arcadeType786=type=>extraSmallShops790.has(type)||marketShops763.has(type)||/コンビニ|商店|ペットショップ|飲食店|薬局|ゲーム屋|ゲーム店|ゲームセンター/.test(defs[type]?.[0]||'');
const catalogType759=(type,tab,def)=>tab==='construction'?type==='contractor'||!!companyRoles790[type]:tab==='business'&&(type==='contractor'||companyRoles790[type])?false:tab==='education'?!!education759[type]||lessons759.has(type):
 tab==='shoppingStreet'?def[6]==='business'&&arcadeType786(type):
 def[6]===tab&&!lessons759.has(type)&&(!education759[type]||type==='school')&&(tab!=='business'||!arcadeType786(type));
const services={police:['警察',0x3d9edc],fire:['消防',0xf57858],water:['上水道',0x4de1df],sewage:['下水道',0xb995f2],power:['電力',0xf5d46e]};
const missionDefs=[
 ['街の基盤づくり',[['road',3,'新しい道路を整備'],['house',2,'戸建住宅を建設']],5000000],
 ['暮らしを支える街',[['shop',1,'コンビニを建設'],['contractor',1,'建設会社を誘致'],['water',1,'配水施設を整備']],9000000],
 ['産業と安全の街',[['office',1,'オフィスを建設'],['fire',1,'消防署を整備'],['power',1,'変電所を整備']],16000000],
 ['都市の中心をつくる',[['tower',1,'高層ビルを建設'],['police',1,'警察署を整備'],['mansion',1,'マンションを建設']],25000000],
 ['持続可能な開発',[['park',2,'公園を整備'],['sewage',1,'下水処理施設を建設'],['road',12,'道路を延伸']],18000000]
];
const ROAD_LANE_W=3,ROAD_SIDE=2;
performance.mark('machi-main');
const mobileRender=matchMedia('(pointer: coarse)').matches||innerWidth<740;
let firstFrameReady=false,lastCameraMotion=-Infinity;
let assetRunning=0;
const assetQueue=[],assetApply=[],priorityAsset877=[],priorityApply877=[];
function queueAsset(run,priority=false){(priority?priorityAsset877:assetQueue).push(run);}
function motionRecent(t=performance.now()){return t-lastCameraMotion<155;}
function applyAsset(fn,priority=false){(priority?priorityApply877:assetApply).push(fn);}
function pumpAssets(t){
 if(!firstFrameReady)return;
 // A single critical texture commit is allowed while the user explores.
 // Keep optional geometry work deferred while panning.
 if(priorityApply877.length)priorityApply877.shift()();
 const busy=motionRecent(t);
 if(!busy)for(let i=0;i<2&&assetApply.length;i++)assetApply.shift()();
 if(assetRunning>=3||(!priorityAsset877.length&&(busy||!assetQueue.length)))return;
 const run=priorityAsset877.shift()||assetQueue.shift();assetRunning++;
 let done=false;const release=()=>{if(!done){done=true;assetRunning--;}};
 try{run(release)}catch(e){release();console.warn('Optional asset failed',e);}
}
let gltfPromise;
function loadModel(path,ready,fail=()=>{}){
 queueAsset(done=>{(gltfPromise??=import('./vendor/GLTFLoader.js').then(({GLTFLoader})=>new GLTFLoader()))
  .then(loader=>loader.load(path,model=>{done();applyAsset(()=>ready(model));},undefined,()=>{done();applyAsset(fail);}))
  .catch(()=>{done();applyAsset(fail);});});
}
const MAP_MAJOR=10, MAP_HALF=5;
const mapMetre=n=>Math.floor(n+.5);
const mapLotCenter=(n,size)=>mapMetre(n-size/2)+size/2;
const streetPoint762=(x,z)=>({x:mapMetre(x),z:mapMetre(z)});
const walkAnchor765=n=>Math.floor(n)+.5;
let B=10000;const SAVE='machikei-real-v1', VIEW831=SAVE+'-view831';
let resetting831=false;
let state={money:95000000,level:1,xp:0,mission:0,counts:{},lots:[],roads:[],date:1,night:false,rain:false,taxRate:1,version:1};
let storage871;try{storage871=localStorage;}catch{}
const cityStore871=createCityStore871({storage:storage871,idb:globalThis.indexedDB,key:SAVE});
let saved=false;
function showSaveReadGuard876(local=null){
 const panel=$('#loading');
 panel.innerHTML='<h2>保存データを確認できません</h2><p>街を上書きしないよう停止しました。再読み込みして確認してください。</p><button id="retrySave876" type="button">もう一度読み込む</button>'+(local?'<p>端末内に残っているコピーをファイルに退避できます。最新版かどうかは未確認です。</p><button id="exportLocal876" type="button">残っているコピーを保存</button>':'');
 $('#retrySave876').onclick=()=>location.reload();
 const exportBtn=$('#exportLocal876');if(exportBtn)exportBtn.onclick=()=>{
  const url=URL.createObjectURL(new Blob([JSON.stringify(local)],{type:'application/json'})),a=document.createElement('a');
  a.href=url;a.download='machikei-recovery-'+new Date().toISOString().slice(0,10)+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
 };
}
let loaded876;
try{loaded876=await cityStore871.load()}catch(e){showSaveReadGuard876();throw e;}
if(loaded876.readOnly){showSaveReadGuard876(loaded876.state);throw Error('authoritative city read unavailable');}
if(loaded876.state){state=loaded876.state;saved=true}
state.city850=normalizeCity850(state.city850);
B=cityRadius850(state.city850);
state.civicPlans850=normalizeCivicPlans850(state.civicPlans850);
withdrawPremature852(state);
// Saved street centres and setbacks remain in place. New maps use a 10 m
// lattice, while a previously saved 12 m network keeps its original lattice.
const STEP=state.roadStep759===10?10:state.roadStep759===12||saved?12:10;
if(saved&&state.roadStep759==null)for(const r of state.roads){
 r.laneW??=3.25;r.side??=r.type==='avenue'?2:2.75;
}
state.roadStep759=STEP;
state.highway830=normalizeHighway830(state.highway830);

state.minute=normalizeMinute(state.minute??(state.night?1200:480));
state.clockRate=CLOCK_SPEEDS.includes(state.clockRate)?state.clockRate:1;
state.roadJobs790=Array.isArray(state.roadJobs790)?state.roadJobs790:[];
state.constructionClock758=Number.isFinite(state.constructionClock758)?Math.max(0,state.constructionClock758):0;
// v8.3: migrate private works without changing remaining durations.
if(!Number.isFinite(state.privateClock830)){
 state.privateClock830=state.constructionClock758;
 for(const lot of state.lots)if(lot.builtBy788!=null&&lot.job758)lot.job758.private830=true;
}
state.parcels830=Array.isArray(state.parcels830)?state.parcels830:[];
state.plannedBlocks830=Array.isArray(state.plannedBlocks830)?state.plannedBlocks830:[];
state.privateLandSales830=Number.isFinite(state.privateLandSales830)?state.privateLandSales830:0;
if(!state.frontageUpgrade853){
 for(const c of state.lots)if(c.type==='civil790'&&c.company790)c.company790.next=0;
 state.frontageUpgrade853=true;
}
if(!state.approvalUpgrade854){
 state.parcels830=state.parcels830.filter(p=>!(p.roadside853&&p.status==='available'&&!p.civicPlan850));
 for(const p of state.parcels830)if(p.status==='sold')p.readyAt=Math.min(p.readyAt??state.privateClock830,state.privateClock830);
 for(const c of state.lots){
  if(c.type==='civil790'&&c.company790)c.company790.next=0;
  if(c.type==='contractor'&&c.contractor788)c.contractor788.next=0;
 }
 state.nextSale830=0;state.approvalUpgrade854=true;
}
if(!state.marketUpgrade859){
 // Keep every approved parcel / purchase and building. Reset only stale
 // scheduler deadlines so previously blocked buyers can be reconsidered.
 state.nextSale830=0;
 for(const p of state.parcels830)if(p.status==='sold')p.readyAt=Math.min(p.readyAt??state.privateClock830,state.privateClock830);
 for(const c of state.lots){
  if(c.type==='contractor'&&c.contractor788)c.contractor788.next=0;
  if(c.type==='civil790'&&c.company790)c.company790.next=0;
 }
 state.marketUpgrade859=true;
}

state.night=atNight(state.minute);
state.shadows861=state.shadows861!==false;
state.economy871=typeof state.economy871==='boolean'?state.economy871:mobileRender;
const TOP_VIEW751=1.535;
// A parcel can be as wide as the map; guard only the working cell mask on
// this device, as exceptionally large dense masks are expensive to edit.
const editableCells751=Math.floor(Math.min(2600000,Math.max(600000,(navigator.deviceMemory||3)*390000)));
const sheetBudget751=p=>Math.max(editableCells751,p?.cells?.length||0);
function floorNumber751(value,fallback=1){
 const n=Number(value);return Math.max(1,Math.min(Number.MAX_SAFE_INTEGER,Number.isFinite(n)&&n>=1?Math.round(n):fallback));
}
const scene=new T.Scene();scene.background=new T.Color(0xb1c9d4);scene.fog=new T.FogExp2(0xc0d3d2,0.00023);
let renderer;try{renderer=new T.WebGLRenderer({canvas:$('#world'),antialias:true,powerPreference:mobileRender?'low-power':'default'});}catch{ $('#loading').innerHTML='<h2>3D表示に対応していません</h2><p>Safari・Chromeで開いてください。</p>';throw Error('WebGL unavailable')}
renderer.setPixelRatio(pixelRatio871(devicePixelRatio,mobileRender,state.economy871));renderer.shadowMap.enabled=state.shadows861;renderer.shadowMap.type=T.PCFShadowMap;renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.NeutralToneMapping;renderer.toneMappingExposure=1.02;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
const camera=new T.PerspectiveCamera(47,1,.4,40000), target=new T.Vector3(0,0,0);let az=0,elev=TOP_VIEW751,dist=240,mode='orbit',moveMode=false,touchMapRotate=false,touchMapUI=matchMedia('(pointer: coarse)').matches,streetPos=new T.Vector3(0,1.8,36),heading=Math.PI;
// Restore the view before constructing the scene, so initial road/lot work
// and the first frame are centered on the saved town rather than (0,0).
let storedView831=null;
try{storedView831=JSON.parse(localStorage.getItem(VIEW831)||'null')}catch{}
const initialView831=startView831(saved,storedView831||state.view831,state.lots,state.roads,B);
target.set(initialView831.x,0,initialView831.z);target.x=Math.max(state.city850.west,Math.min(state.city850.east,target.x));target.z=Math.max(state.city850.north,Math.min(state.city850.south,target.z));az=initialView831.az;dist=initialView831.dist;
let writtenView831=JSON.stringify(initialView831),viewWriteAt831=0;
function persistView831(force=false){
 if(civicPreview850)return;
 if(resetting831||!firstFrameReady)return;
 const now=performance.now();if(!force&&now-viewWriteAt831<1500)return;
 viewWriteAt831=now;
 // A street-level camera becomes an aerial view of that same location at launch.
 const p=mode==='street'?streetPos:target;
 const v=validView831({x:p.x,z:p.z,dist:mode==='street'?Math.min(dist,180):dist,az:mode==='street'?0:az},B);
 if(!v)return;
 state.view831=v;
 const str=JSON.stringify(v);
 if(str!==writtenView831){try{localStorage.setItem(VIEW831,str);writtenView831=str}catch{}}
}
const hemi=new T.HemisphereLight(0xd5e6f7,0x82887a,.86);scene.add(hemi);
const sun=new T.DirectionalLight(0xffefdb,2.95);sun.position.set(-260,239,205);sun.castShadow=true;
const shadowSize=shadowSize874(mobileRender,state.economy871);sun.shadow.mapSize.set(shadowSize,shadowSize);sun.shadow.camera.left=-180;sun.shadow.camera.right=180;sun.shadow.camera.top=180;sun.shadow.camera.bottom=-180;sun.shadow.camera.far=1100;sun.shadow.bias=-.000083;sun.shadow.normalBias=.047;sun.shadow.radius=1.45;scene.add(sun,sun.target);
const skyUniforms={night:{value:0},rain:{value:0},skyScan:{value:null},skyReady:{value:0},sunDir699:{value:new T.Vector3(-259,188,221).normalize()},afternoon699:{value:0}};
const sky=new T.Mesh(new T.SphereGeometry(27000,32,18),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,uniforms:skyUniforms,
 vertexShader:'varying vec3 vDir;void main(){vDir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
 fragmentShader:`
 varying vec3 vDir;
 uniform float night,rain; uniform sampler2D skyScan; uniform float skyReady,afternoon699; uniform vec3 sunDir699;
 float skyHash(vec2 p){return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453);}
 float skyNoise(vec2 p){
   vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
   return mix(mix(skyHash(i),skyHash(i+vec2(1.,0.)),f.x),mix(skyHash(i+vec2(0.,1.)),skyHash(i+vec2(1.,1.)),f.x),f.y);
 }
 float cloudField(vec2 p){
   mat2 swirl=mat2(.8,-.6,.6,.8);
   float f=.5*skyNoise(p);
   p=swirl*p*2.08+vec2(9.1,3.6);f+=.25*skyNoise(p);
   p=swirl*p*2.06+vec2(1.7,5.8);f+=.125*skyNoise(p);
   p=swirl*p*2.10+vec2(7.4,4.1);f+=.063*skyNoise(p);
   p=swirl*p*2.04;f+=.032*skyNoise(p);
   return f;
 }
 void main(){
   vec3 d=normalize(vDir);
   float rise=max(d.y,0.), zenith=pow(rise,.46);
   vec3 sunDir=normalize(sunDir699);
   float sunAngle=max(dot(d,sunDir),0.);
   vec3 col=mix(vec3(.735,.805,.835),vec3(.21,.43,.67),zenith);
   col+=vec3(.17,.12,.065)*pow(sunAngle,14.)*(1.-rain);
   col+=vec3(.92,.72,.41)*smoothstep(.99950,.99988,sunAngle)*(1.-rain);
   vec3 nightCol=vec3(0.);
   // Project two cloud decks; sunlight sampling across the density gives shaped,
   // articulated highlights instead of flat patches with identical color.
   vec2 base=d.xz/(rise+.17);
   vec2 layer=base*vec2(1.48,2.33)+vec2(3.1,-8.2);
   float curl=cloudField(layer*.54);
   layer+=vec2(curl*.52,curl*.34);
   float cloud=cloudField(layer);
   float cloudHi=cloudField(base*vec2(2.3,5.25)+vec2(-4.8,5.7));
   float high=smoothstep(.51,.72,cloudHi)*smoothstep(.05,.25,rise)*(1.-rain)*.24;
   col=mix(col,vec3(.84,.89,.91),high);
   float cover=smoothstep(mix(.46,.295,rain),mix(.66,.555,rain),cloud)*smoothstep(.022,.15,rise);
   float shift=cloudField(layer+normalize(sunDir.xz)*.23)-cloud;
   float glow=clamp(.49-shift*2.45+(cloud-.57)*1.72+sunAngle*.11,0.,1.);
   vec3 cloudColor=mix(vec3(.46,.57,.67),vec3(1.,.974,.903),glow);
   cloudColor=mix(cloudColor,mix(vec3(.30,.38,.48),vec3(.68,.74,.79),glow*.95),rain*.93);
   col=mix(col,cloudColor,cover*(.91+.075*rain));
   col=mix(col,mix(vec3(.57,.64,.69),vec3(.28,.36,.46),zenith),rain*.36);
   col=mix(col,vec3(.738,.802,.829),pow(1.-clamp(rise*1.85,0.,1.),5.)*.34*(1.-rain));
   {
     vec3 twilight=mix(vec3(.18,.24,.33),vec3(.045,.077,.145),zenith);
     float moonAngle=max(dot(d,normalize(vec3(.5,.50,-.51))),0.);
     twilight+=vec3(.15,.18,.25)*pow(moonAngle,96.)*(1.-rain);
     twilight+=vec3(.63,.69,.82)*smoothstep(.99963,.99979,moonAngle)*(1.-rain);
     vec2 starUV=vec2(atan(d.z,d.x),asin(clamp(d.y,-1.,1.)))*82.;
     float star=step(.994,skyHash(floor(starUV)))*(1.-smoothstep(.06,.15,length(fract(starUV)-.5)));
     twilight+=star*smoothstep(.12,.44,rise)*(1.-cover)*(1.-rain)*.33;
     nightCol=mix(twilight,vec3(.23,.28,.35),rain*.26+cover*.22);
   }
   if(skyReady>.5&&night<.999){
    // Match the sun in the panoramic scan to the directional light. Holding
    // the near-horizon crop fixed keeps cloud perspective continuous from
    // ground views to orbit and keeps the source photo's trees off the sky.
    float yaw=atan(d.z,d.x), solarYaw=atan(sunDir.z,sunDir.x);
    float u=fract((yaw-solarYaw)/6.2831853+.607);
    float tilt=asin(clamp(d.y,-1.,1.)), solarTilt=asin(clamp(sunDir.y,.17,.94));
    const float photoSolar=.823;
    float riseBelow=clamp((tilt-.072)/max(.10,solarTilt-.072),0.,1.);
    float riseAbove=clamp((tilt-solarTilt)/max(.10,1.570796-solarTilt),0.,1.);
    float photoTilt=tilt<solarTilt?mix(.245,photoSolar,riseBelow):mix(photoSolar,1.570796,riseAbove);
    float v=1.-(1.570796-photoTilt)/(3.14159265*.430);
    vec3 realSky=texture2D(skyScan,vec2(u,clamp(v,.002,.998))).rgb;
    float weight=smoothstep(.073,.213,rise)*(1.-rain)*.97;
    realSky=mix(realSky,realSky*vec3(1.11,1.052,.92),afternoon699*.64);
    col=mix(col,realSky,weight);
   }
   if(night<.999&&rain<.5){
    float horizon=pow(1.-clamp(rise,0.,1.),3.0);
    float glancing=pow(max(.0,dot(normalize(d.xz+vec2(.0001)),normalize(sunDir.xz))),1.8);
    vec3 sunAir=mix(vec3(.72,.72,.66),vec3(.97,.76,.51),glancing*.70);
    col=mix(col,sunAir,afternoon699*horizon*(.35+.20*glancing));
    col=mix(col,col*vec3(1.07,1.015,.94),afternoon699*(.26+cover*.30));
   }
   gl_FragColor=vec4(mix(col,nightCol,night),1.);
 }`
}));
// Still draws before transparent weather/glass, but opaque depth can mask
// the expensive cloud shading where the ground and buildings fill the view.
sky.frustumCulled=false;sky.renderOrder=1000;scene.add(sky);
let environmentReady=false;
queueAsset(done=>new T.TextureLoader().load('assets/kit/sky-summer.jpg',t=>{
 done();applyAsset(()=>{
  t.wrapS=T.RepeatWrapping;
  t.colorSpace=T.NoColorSpace;
  skyUniforms.skyScan.value=t;skyUniforms.skyReady.value=1;
 });
},undefined,done));
function loadEnvironment(){
 // Reflections are essential to the visual quality of all real glass and
 // vehicle paint. Load the small HDR independently after the first frame,
 // rather than behind dozens of optional props while the camera moves.
 import('./vendor/HDRLoader.js').then(({HDRLoader})=>new HDRLoader().load('assets/fleet877/rural-light-512.hdr',map=>{
  map.mapping=T.EquirectangularReflectionMapping;scene.environment=map;scene.environmentIntensity=daylightProfile861(state.minute,state.rain).environment;environmentReady=true;
 },undefined,()=>console.warn('City environment map unavailable'))).catch(()=>{});
}
function tex(base,spread,kind){const c=document.createElement('canvas');c.width=c.height=256;const ctx=c.getContext('2d');const img=ctx.createImageData(256,256);let col=new T.Color(base);const rgb=[col.r,col.g,col.b].map(v=>Math.round(255*(v<=.00313?12.92*v:1.055*Math.pow(v,1/2.4)-.055)));for(let y=0;y<256;y++)for(let x=0;x<256;x++){let n=(Math.random()-.5)*spread + Math.sin(x*.09)*Math.cos(y*.1)*spread*.25;let i=(y*256+x)*4;for(let k=0;k<3;k++)img.data[i+k]=clamp(rgb[k]+n,0,255);img.data[i+3]=255}ctx.putImageData(img,0,0);if(kind==='roof'){ctx.strokeStyle='#0004';ctx.lineWidth=1;for(let i=0;i<256;i+=16){ctx.beginPath();ctx.moveTo(0,i);ctx.lineTo(256,i);ctx.stroke();for(let x=(i/16%2)*12;x<256;x+=24){ctx.beginPath();ctx.moveTo(x,i);ctx.lineTo(x,i+16);ctx.stroke()}}}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t}
const imageLoader=new T.ImageLoader(),textureCache=new Map(),imageCache=new Map();
function placeholder(color){const c=document.createElement('canvas');c.width=c.height=1;const ctx=c.getContext('2d');ctx.fillStyle=color;ctx.fillRect(0,0,1,1);return c;}
const flatColor=placeholder('#ffffff'),flatNormal=placeholder('#8080ff'),draftTex=new Map();
function draftFacade(path){
 let src=draftTex.get(path);if(src)return src;
 src=document.createElement('canvas');src.width=128;src.height=96;
 const ctx=src.getContext('2d'), office=path.includes('office'),industrial=path.includes('industrial'), older=path.includes('older');
 const wall=office?'#a5adb0':industrial?'#a7a49a':older?'#b3a696':'#cbc8bc';
 ctx.fillStyle=wall;ctx.fillRect(0,0,128,96);ctx.fillStyle=office?'#696f73':'#ada89d';
 for(const y of [0,46,94])ctx.fillRect(0,y,128,3);
 for(let story=0;story<2;story++)for(let i=0;i<(office?5:3);i++){
  const w=office?17:26,x=(office?7:10)+i*(office?24:40),y=story*48+(industrial?14:9);
  ctx.fillStyle='#515e66';ctx.fillRect(x-1,y-1,w+2,26);
  const grad=ctx.createLinearGradient(x,y,x,y+25);grad.addColorStop(0,i%2?'#526f7d':'#6f8893');grad.addColorStop(1,i%2?'#364b53':'#41595f');
  ctx.fillStyle=grad;ctx.fillRect(x,y,w,24);
  ctx.fillStyle='#9faaa9';ctx.fillRect(x+w*.52,y,1,24);
  if(!office){ctx.fillStyle='#a4a7a1';ctx.fillRect(x-1,y+24,w+2,2);}
 }
 draftTex.set(path,src);return src;
}
function firstPaint(path,normal){
 if(normal)return flatNormal;
 if(path.startsWith('models/facade-'))return draftFacade(path);
 const palette=[['asphalt','#62666b'],['concrete','#9a9890'],['gravel','#ada087'],['aerial_grass','#8b975d'],['farm_soil','#9a8062'],['rice-paddy','#91a267'],['grass_ground','#a1aa72'],['metal-roof','#8f979a'],['kawara','#99928b']];
 const tint=palette.find(([name])=>path.includes(name))?.[1];
 if(!tint)return flatColor;if(!draftTex.has(tint))draftTex.set(tint,placeholder(tint));return draftTex.get(tint);
}
// A boot thumbnail and a full-size decoded surface require different GPU allocation.
// Keep the texture object that the materials already reference, but allocate a new
// GPU image/source. Projected façades, mipmaps, anisotropy and PBR channels then agree.
function commitFullTexture620(tex,image){
 tex.dispose();
 tex.source=new T.Source(image);
 tex.needsUpdate=true;
}
function priorityTexture877(path){return /^(asphalt_02|grass_ground|grey_roof_tiles|japanese-metal-roof|japanese-kawara|real-materials\/concrete_panels|real-materials\/concrete_wall_001|real-materials\/concrete-)/.test(path)}
function photo(path,repeat=1,normal=false){
 const key=path+':'+repeat+':'+normal;if(textureCache.has(key))return textureCache.get(key);
 const tex=new T.CanvasTexture(firstPaint(path,normal));tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(repeat,repeat);tex.colorSpace=normal?T.NoColorSpace:T.SRGBColorSpace;
 tex.anisotropy=Math.min(mobileRender?3:8,renderer.capabilities.getMaxAnisotropy());textureCache.set(key,tex);
 let entry=imageCache.get(path);if(!entry){
  entry={image:null,variants:[]};imageCache.set(path,entry);
  const essential=priorityTexture877(path);
  queueAsset(done=>imageLoader.load('assets/'+path,image=>{done();applyAsset(()=>{
   entry.image=image;for(const v of entry.variants)commitFullTexture620(v,image);entry.variants=[];
  },essential);},undefined,done),essential);
 }
 if(entry.image)commitFullTexture620(tex,entry.image);else entry.variants.push(tex);
 return tex;
}
const mat=(color,rough=.85,metal=0,map=null)=>new T.MeshStandardMaterial({color,roughness:rough,metalness:metal,map});
function scanned(name,repeat=1,color=0xffffff,rough=.85,bump=.55){let m=mat(color,rough,0,photo(name+'-diff.jpg',repeat));m.normalMap=photo(name+'-nor_gl.jpg',repeat,true);m.normalScale.set(bump,bump);return m}
function customMat(name,rep=1,color=0xffffff,rough=.85,bump=.4){let m=mat(color,rough,0,photo(name+'.jpg',rep));m.normalMap=photo(name+'-normal.jpg',rep,true);m.normalScale.set(bump,bump);return m}
const grass=scanned('grass_ground',4600,0xb4c7b0,.95,.22);
// The region is buildable and physically flat, but the open ground is not a
// single repeating green sheet: dry fields, low wet banks and shade use
// continuous world-space cues at different scales.
const grassPrior694=grass.onBeforeCompile,grassKey694=grass.customProgramCacheKey();
grass.customProgramCacheKey=()=>grassKey694+'|ground-mosaic-708';
grass.onBeforeCompile=src=>{
 grassPrior694.call(grass,src);
 src.vertexShader=src.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 grassWorld694;')
 .replace('#include <begin_vertex>','#include <begin_vertex>\ngrassWorld694=(modelMatrix*vec4(position,1.)).xz;');
 src.fragmentShader=src.fragmentShader.replace('#include <common>',`#include <common>
 varying vec2 grassWorld694;
 float grassHash694(vec2 p) {
  return fract(sin(dot(p,vec2(117.32,271.67)))*43758.5453);
 }
 float grassNoise694(vec2 p) {
  vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(grassHash694(i),grassHash694(i+vec2(1,0)),f.x),mix(grassHash694(i+vec2(0,1)),grassHash694(i+vec2(1)),f.x),f.y);
 }
 `).replace('#include <color_fragment>',`#include <color_fragment>
 vec2 t=grassWorld694;
 float regions=grassNoise694(t*.0051+vec2(3.1,9.7))*.65+grassNoise694(t*.019+27.)*.35;
 float dry=smoothstep(.37,.76,regions);
 float bank=285.+24.*sin(t.y/120.)+18.*sin(t.y/63.);
 float moist=(1.-smoothstep(8.2,101.,abs(t.x-bank)))*(1.-smoothstep(1450.,1806.,abs(t.y)));
 float soils=smoothstep(.27,.67,grassNoise694(t*.083));
 vec3 groundTone=mix(vec3(.81,.94,.84),vec3(1.10,1.018,.84),dry);
 // Regional subdivisions are ground colour and furrows, not new roads or
 // obstacles. A slow drift breaks the rectangle grid while rows still align.
 vec2 field=vec2(t.x+.235*t.y,t.y-.235*t.x);
 field.x+=14.*sin(field.y*.0108);
 field.y+=11.*sin(field.x*.0086);
 vec2 rows=field/vec2(114.,71.);
 vec2 lot=floor(rows);
 vec2 local=fract(rows);
 float parcel=grassHash694(lot+vec2(167.,47.));
 float rim=clamp(min(min(local.x,1.-local.x)*114.,min(local.y,1.-local.y)*71.),0.,6.);
 float inside=smoothstep(.65,4.2,rim);
 float coverage=smoothstep(158.,330.,max(abs(t.x)*.97,abs(t.y)*1.16));
 coverage*=smoothstep(.38,.58,regions+.15*grassHash694(floor(lot*.25)+51.))*(1.-moist*.83);
 vec3 harvest=mix(vec3(1.23,1.14,.88),vec3(.82,1.11,.92),smoothstep(.20,.83,parcel));
 float furrowPhase=local.y*(42.+9.*grassHash694(lot+5.));
 float fblur=clamp(1.-fwidth(furrowPhase)*1.05,0.,1.);
 float furrow=1.+sin(furrowPhase*6.283)*(.08*fblur);
 vec3 cultivated=mix(vec3(.84,.93,.78),harvest*furrow,inside);
 float patterned=coverage*mix(.58,.84,parcel);
 diffuseColor.rgb*=mix(mix(groundTone,vec3(.76,.94,.77),moist*.58),cultivated,patterned)*mix(.87,1.12,soils);
 `).replace('#include <fog_fragment>',`
 #ifdef USE_FOG
   #ifdef FOG_EXP2
     float d714=max(0.,vFogDepth);
     float s714=d714*fogDensity;
     float fog714=1.-exp(-s714*s714);
     // Blend with the lower mountain air at the outer buildable plain, not
     // a second nearly white horizon drawn as a horizontal line.
     vec3 basinMist714=fogColor*vec3(.76,.79,.78);
     gl_FragColor.rgb=mix(gl_FragColor.rgb,basinMist714,fog714);
   #endif
 #endif
 `);
};
// CC0 physical material scans with metre-based UVs: the same block size on every surface.
// Existing resident/city data is independent of this rendering layer.
const scanBundles=new Map();
function realScan(id){
 if(scanBundles.has(id))return scanBundles.get(id);
 const name='real-materials/'+id;
 const set={a:photo(name+'-albedo.webp'),n:photo(name+'-normal.webp',1,true),s:photo(name+'-surface.webp',1,true)};
 scanBundles.set(id,set);return set;
}
function scannedSurface(material,id,metres,strength,saturation=1){
 const maps=realScan(id),before=material.onBeforeCompile, priorKey=material.customProgramCacheKey();
 // These maps are sampled with world-projected UVs, including InstancedMesh.
 material.map=null;material.normalMap=null;
 material.customProgramCacheKey=()=>priorKey+'|surveyscan-'+id+'-'+metres+'-'+strength+'-'+saturation;
 material.onBeforeCompile=src=>{
  before.call(material,src);
  src.uniforms.scanAlbedo={value:maps.a};src.uniforms.scanNormal={value:maps.n};src.uniforms.scanARM={value:maps.s};
  src.vertexShader=src.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vSurveyPoint;')
   .replace('#include <project_vertex>',`#include <project_vertex>
   vec4 surveyP=vec4(transformed,1.);
   #ifdef USE_INSTANCING
    surveyP=instanceMatrix*surveyP;
   #endif
   vSurveyPoint=(modelMatrix*surveyP).xyz;`);
  src.fragmentShader=src.fragmentShader.replace('#include <common>',`#include <common>
   varying vec3 vSurveyPoint; uniform sampler2D scanAlbedo,scanNormal,scanARM;
   mat3 surveyBasis(vec3 position,vec3 N,vec2 tex){
    vec3 dp1=dFdx(position), dp2=dFdy(position); vec2 dt1=dFdx(tex),dt2=dFdy(tex);
    vec3 dp2p=cross(dp2,N), dp1p=cross(N,dp1);
    vec3 T=dp2p*dt1.x+dp1p*dt2.x, B=dp2p*dt1.y+dp1p*dt2.y;
    float inv=inversesqrt(max(.00000000001,max(dot(T,T),dot(B,B))));
    return mat3(T*inv,B*inv,N);
   }`)
  .replace('#include <map_fragment>',`
   vec3 scanAxis=abs(cross(dFdx(vSurveyPoint),dFdy(vSurveyPoint)));
   vec2 scanUV;
   if(scanAxis.y>=max(scanAxis.x,scanAxis.z))scanUV=vSurveyPoint.xz;
   else if(scanAxis.x>scanAxis.z)scanUV=vSurveyPoint.zy;
   else scanUV=vSurveyPoint.xy;
   scanUV/=${metres.toFixed(3)};
   vec3 scanRGB=texture2D(scanAlbedo,scanUV).rgb;
   vec3 scanSV=vec3(dot(scanRGB,vec3(.2126,.7152,.0722)));
   diffuseColor.rgb*=mix(scanSV,scanRGB,${saturation.toFixed(3)})*1.24;
   vec3 scanPacked=texture2D(scanARM,scanUV).rgb;
  `).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   vec3 scanBump=texture2D(scanNormal,scanUV).xyz*2.-1.;
   scanBump.xy*=${strength.toFixed(3)};
   normal=normalize(surveyBasis(-vViewPosition,normal,scanUV)*scanBump);
  `).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
   roughnessFactor=mix(roughnessFactor,clamp(scanPacked.g,.12,1.),.55);
  `).replace('#include <aomap_fragment>',`#include <aomap_fragment>
   reflectedLight.indirectDiffuse*=mix(.66,1.,scanPacked.r);
  `);
 };
 return material;
}

const asphalt=scanned('asphalt_02',4,0xd5d3cf,.92,.31),concrete=scanned('concrete_pavement',3,0xded9d0,.88,.31),grassy=scanned('grass_ground',4,0xd0dfb7,.94,.45),white=mat(0xe5e5dc,.75),dark=mat(0x303538,.75),windowmat=new T.MeshPhysicalMaterial({color:0x657782,roughness:.22,metalness:.32,clearcoat:1,clearcoatRoughness:.14,envMapIntensity:1.25}),glass=new T.MeshPhysicalMaterial({color:0x7395a4,roughness:.13,metalness:.45,clearcoat:1,clearcoatRoughness:.1,envMapIntensity:1.35}),yellow=mat(0xe3b45c,.76);
const trunk=mat(0x6c5141),leafMats=[0x60764b,0x3e5a3b,0x8a9b5b,0x597248,0x74874e].map(c=>customMat('hedge-leaves',2,c,.98,.22));
// World-space weathering reads as metres of material instead of repeating per road tile.
const rainReflection={image:{value:null},matrix:{value:new T.Matrix4()},amount:{value:0}};
const weatherUniforms={wet:{value:0},dark:{value:0}};
function surfaceDetail(material,kind){
 const previousShade=material.onBeforeCompile,previousKey=material.customProgramCacheKey();
 material.customProgramCacheKey=()=>previousKey+'|machi-surface-'+kind;
 material.onBeforeCompile=shader=>{
  // Preserve the terrain material's crop texture and distance-fog shader.
  // Before this composition the lawn detail overwrote both, so the flat
  // ground still used default fog next to the styled mountain foothills.
  previousShade.call(material,shader);
  shader.uniforms.machiWet=weatherUniforms.wet;
  if(kind==='asphalt'){shader.uniforms.wetImage=rainReflection.image;shader.uniforms.wetMatrix=rainReflection.matrix;shader.uniforms.wetAmount=rainReflection.amount;}
  shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vStreetSurface;')
   .replace('#include <project_vertex>',`#include <project_vertex>
    vec4 mw=vec4(transformed,1.);
    #ifdef USE_INSTANCING
      mw=instanceMatrix*mw;
    #endif
    vStreetSurface=(modelMatrix*mw).xyz;
   `);
  shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>
    varying vec3 vStreetSurface;
    uniform float machiWet;
    ${kind==='asphalt'?'uniform sampler2D wetImage; uniform mat4 wetMatrix; uniform float wetAmount;':''}
    float townHash(vec2 uv){
      vec3 p3=fract(vec3(uv.xyx)*.1031);
      p3+=dot(p3,p3.yzx+33.33);
      return fract((p3.x+p3.y)*p3.z);
    }
    float townNoise(vec2 p){
      vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
      return mix(mix(townHash(i),townHash(i+vec2(1.,0.)),f.x),
                 mix(townHash(i+vec2(0.,1.)),townHash(i+vec2(1.,1.)),f.x),f.y);
    }
   `).replace('#include <color_fragment>',`#include <color_fragment>
    vec2 mp=vStreetSurface.xz;
    float broad=sin(mp.x*.163+sin(mp.y*.22))*sin(mp.y*.148+cos(mp.x*.20));
    float mid=sin(mp.x*.82+mp.y*.30)*cos(mp.y*.96-mp.x*.25);
    float grit=0.6*broad+0.4*mid;
    float wetNoise=sin(mp.x*.350+cos(mp.y*.263))*sin(mp.y*.287+sin(mp.x*.130));
    float damp=machiWet*smoothstep(-.32,.63,(grit+wetNoise)*.57);
    vec3 fNormal=cross(dFdx(vStreetSurface),dFdy(vStreetSurface));
    float flatness=abs(fNormal.y)/max(length(fNormal),.000001);
    float speedAA=max(length(dFdx(mp)),length(dFdy(mp)));
    float gritFine=(townHash(floor(mp*32.))-.5)*(1.-smoothstep(.018,.059,speedAA));
    float gritCoarse=(townNoise(mp*6.8)-.5)*(1.-smoothstep(.09,.24,speedAA));
    ${kind==='asphalt'?`float repairs=smoothstep(.42,.65,wetNoise+broad*.34);
    float speck=gritFine*.27+gritCoarse*.22;
    float anti=1.-smoothstep(.035,.17,speedAA);
    vec2 joints=vec2(mp.x*.041+sin(mp.y*.72)*.008,mp.y*.086+.014*sin(mp.x*.67));
    float seam=(1.-smoothstep(.001,.004,min(abs(fract(joints.x)-.5),abs(fract(joints.y)-.5))))*.068*anti;
    diffuseColor.rgb*=(.98+broad*.15+mid*.060-repairs*.106+speck-seam)*(1.-damp*.38*flatness);
    vec3 asphaltTint=vec3(.075,.069,.061);
    diffuseColor.rgb=mix(diffuseColor.rgb,asphaltTint,.31*(1.-machiWet));
    diffuseColor.rgb*=.97+townNoise(mp*2.35)*.07;`:
    kind==='sidewalk'?`vec2 joints=abs(fract(mp*.5+.5)-.5);
    float gap=1.-smoothstep(.007,.017,min(joints.x,joints.y));
    float aa=1.-smoothstep(.018,.09,max(fwidth(mp.x),fwidth(mp.y)));
    float panelVariation=townHash(floor(mp*.5))-.5;
    diffuseColor.rgb*=(.98+broad*.12-mid*.037+gritFine*.13+gritCoarse*.17+panelVariation*.054)*(1.-gap*aa*.26*flatness)*(1.-damp*.21);`:
    kind==='lawn'?`
    float sward=townNoise(mp*.22)*.67+townNoise(mp*.93)*.33;
    float landMix=townNoise(mp*.072)*.43+townNoise(mp*.27)*.35+townNoise(mp*.75)*.22;
    float bleached=smoothstep(.56,.76,landMix);
    float mottle=.78+landMix*.28+gritCoarse*.33+gritFine*.29;
    vec3 greeneryTone=mix(vec3(.64,.76,.55),vec3(.87,.88,.68),bleached);
    diffuseColor.rgb*=greeneryTone*mottle*(1.-damp*.18);
    `:
    `diffuseColor.rgb*=.91+broad*.104+mid*.075;`}
   `).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
    ${kind==='asphalt'?'roughnessFactor=mix(roughnessFactor,.18,damp*flatness*.82);':''}
   `);
  if(kind==='asphalt')shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
   if(wetAmount>.0&&flatness>.98&&damp>.18){
    vec4 reflectionAt=wetMatrix*vec4(vStreetSurface,1.);
    vec2 wetUV=reflectionAt.xy/max(reflectionAt.w,.0001)*.5+.5;
    float within=step(.008,wetUV.x)*step(wetUV.x,.992)*step(.008,wetUV.y)*step(wetUV.y,.992);
    float fresnel=pow(1.-abs(normalize(vViewPosition).y),2.);
    vec3 splashed=texture2D(wetImage,wetUV+vec2(mid,broad)*.00175).rgb;
    outgoingLight=mix(outgoingLight,splashed,within*wetAmount*clamp((damp-.12)*1.34,0.,.82)*(.21+.79*fresnel));
   }
   #include <opaque_fragment>
  `);

 };
 return material;
}
surfaceDetail(asphalt,'asphalt');surfaceDetail(concrete,'sidewalk');surfaceDetail(grass,'lawn');surfaceDetail(grassy,'lawn');
const curbmat=scanned('concrete_wall_008',2,0xd1cdc0,.78,.45),gravelmat=customMat('garden-gravel',4,0xe2dfd4,.9,.45),riceMat=customMat('rice-paddy',8,0xa8bc9a,.97,.32),soilMat=scanned('farm_soil',3,0xc5b596,.99,.45),metalSiding=scanned('box_profile_metal_sheet',3,0xc6cbd0,.64,.4);
const frameMat=mat(0x41494b,.38,.35),silver=mat(0xaeb8b5,.38,.45),offWhite=mat(0xd8dbd2,.85),brickmat=customMat('japanese-brick',3,0xc7c8c4,.92,.44),foundation=scanned('concrete_wall_008',2,0xd5d4cd,.92,.38),timber=customMat('dark-timber',3,0xafa398,.85,.45);
const windowVariants=[0x344b5c,0x8c9e9e,0x566873,0x47616e,0xb9c6bd].map(c=>new T.MeshPhysicalMaterial({color:c,roughness:.23,metalness:.25,clearcoat:1,envMapIntensity:1.4}));
const defaultFloors={...Object.fromEntries(Object.entries(newPlaces790).map(([id,b])=>[id,b.floors])),...Object.fromEntries(Object.keys(companyRoles790).map(id=>[id,1])),bookShop776:1,teaShop776:1,sweetsShop776:1,dryShop776:1,tofuShop776:1,deliShop776:1,clothesShop776:1,coffeeShop776:1,cityHall:5,hospital:4,produceShop:1,butcherShop:1,fishShop:1,bakeryShop:1,school:2,middleSchool:3,highSchool:3,university:4,cramSchool:2,musicSchool:2,sportsSchool:1,pharmacy:1,postOffice:2,bank:2,gameShop:1,arcade:2,warehouse:1,parkingGarage:3,house:2,apartment:4,danchi:6,mansion:10,highMansion:50,superMansion:150,office:7,tower:26,shop:1,petshop:1,restaurant:1,contractor:1,factory:1,koban:1,police:3,fire:1,water:1,sewage:1,power:1};
const boxGeo=new T.BoxGeometry(1,1,1),ballGeo=new T.IcosahedronGeometry(1,2),cylGeo=new T.CylinderGeometry(.5,.5,1,14),roofMat=new Map();
const wallMats=[customMat('japanese-siding',2,0xe9e3d5,.85,.48),customMat('beige-stucco',3,0xf1e4d5,.92,.35),scanned('white_plaster_rough_01',3,0xdbddcf,.89,.42),customMat('japanese-siding',2,0xc2ccce,.87,.48),customMat('japanese-brick',2,0xe5dfd5,.82,.42),scanned('concrete_tile_facade',2,0xcbd1cf,.85,.32)];
function mesh(g,m,p,x,y,z,sx,sy,sz,shadow=true){const o=new T.Mesh(g,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=shadow;o.receiveShadow=true;p.add(o);return o}
function batch(g){const buckets=new Map();for(const o of g.children){if(!o.isMesh||o.isInstancedMesh)continue;const k=o.geometry.uuid+o.material.uuid+o.castShadow+'|'+o.layers.mask;let a=buckets.get(k)||[];a.push(o);buckets.set(k,a)}for(const a of buckets.values()){if(a.length<4)continue;const f=a[0],inst=new T.InstancedMesh(f.geometry,f.material,a.length);inst.castShadow=f.castShadow;inst.receiveShadow=true;inst.layers.mask=f.layers.mask;for(let i=0;i<a.length;i++){a[i].updateMatrix();inst.setMatrixAt(i,a[i].matrix);g.remove(a[i])}inst.computeBoundingSphere();g.add(inst)}}
function bx(p,m,x,y,z,w,h,d,shadow=true){return mesh(boxGeo,m,p,x,y,z,w,h,d,shadow)}
function artRandom(seed){
 let s=seed>>>0;
 return ()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296);
}
function makeLeaves(kind){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=192;
 const ctx=canvas.getContext('2d'),r=artRandom(1159+kind*751);
 const swatches=kind===2?['#657458','#495943','#49614b','#71816a','#566550','#899473']:
               kind===1?['#50633b','#607645','#6e8253','#7e8e62','#475e39','#788d55']:
                        ['#496344','#586e40','#6c8050','#7d8e54','#45593d','#838e5b'];
 for(let i=0;i<590;i++){
  const a=r()*Math.PI*2,f=Math.sqrt(r()),l=.82+.18*Math.cos(a*5);
  const x=96+Math.cos(a)*84*f*l,y=99+Math.sin(a)*80*f*l;
  const k=Math.floor(r()*swatches.length);
  ctx.save();ctx.translate(x,y);ctx.rotate(a+(r()-.5)*1.9);
  ctx.fillStyle=swatches[k];ctx.beginPath();ctx.ellipse(0,0,2+r()*4.6,.85+r()*2.2,0,0,Math.PI*2);ctx.fill();ctx.restore();
 }
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=2;
 queueAsset(done=>imageLoader.load('assets/imported/canopy-'+kind+'.webp',img=>{done();applyAsset(()=>commitFullTexture620(tex,img),true);},undefined,done),true);
 return tex;
}
const bark=mat(0xc2bfb1,.94,.0,photo('imported/bark-albedo.webp'));
const treeKits=[];
function buildTreeKit(kind){
 const r=artRandom(8847+kind*1009),leafMat=new T.MeshStandardMaterial({map:makeLeaves(kind),side:T.DoubleSide,alphaTest:.42,roughness:.96,vertexColors:true,envMapIntensity:.68});
 const barkArms=[],treeWidth=[2.12,1.77,1.52][kind],height=[6.10,6.55,7.22][kind];
 function branch(a,b,radius,tip){
  const p=new T.Vector3(...a),q=new T.Vector3(...b),length=p.distanceTo(q);
  const cylinder=new T.CylinderGeometry(tip,radius,length,7);
  const orientation=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),q.clone().sub(p).normalize());
  cylinder.applyQuaternion(orientation);cylinder.translate(...p.add(q).multiplyScalar(.5).toArray());
  const unindexed=cylinder.toNonIndexed();barkArms.push(...unindexed.attributes.position.array);unindexed.dispose();cylinder.dispose();
 }
 const list=[];
 for(let n=0;n<12;n++){
  const theta=n*2.39996+kind*.7,outer=n>7?.22+r()*.49:(.69+r()*.25),Y=height*(.47+.041*n)+(r()-.5)*.32;
  const ax=Math.cos(theta)*outer*treeWidth,az=Math.sin(theta)*outer*treeWidth;
  branch([.03,Y*.53,0],[ax*.59,Y-.49,az*.64],.103-n*.006,.035);
  branch([ax*.59,Y-.49,az*.64],[ax,Y,az],.041,.017);
  list.push([ax,Y,az,1.33+r()*.52]);
 }
 branch([0,0,0],[.10,height*.59,-.09],.224,.103);
 branch([.10,height*.59,-.09],[-.13,height*.93,.105],.103,.023);
 const trunk=new T.BufferGeometry();trunk.setAttribute('position',new T.Float32BufferAttribute(barkArms,3));trunk.computeVertexNormals();
 function cards(detail){
  const pts=[],uv=[],cols=[],ids=[];
  for(const [cx,cy,cz,size] of list){
   const layers=detail?15:9;
   for(let i=0;i<layers;i++){
    const a=i*2.39996+r()*.32,x=cx+(r()-.5)*size,y=cy+(r()-.43)*size,z=cz+(r()-.5)*size;
    const u=new T.Vector3(Math.cos(a),0,Math.sin(a)),tilt=i%3===0?.91:i%3===1?.53:-.37;
    const v=new T.Vector3(-Math.sin(a)*tilt,Math.sqrt(1-tilt*tilt),Math.cos(a)*tilt);
    const P=new T.Vector3(x,y,z),w=size*(.52+r()*.27),h=size*(.53+r()*.25),start=pts.length/3;
    const tone=.83+r()*.29+(y/height)*.13;
    for(const [j,k] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
     const p=P.clone().addScaledVector(u,j*w).addScaledVector(v,k*h);
     pts.push(p.x,p.y,p.z);uv.push(j*.5+.5,k*.5+.5);cols.push(tone,tone,tone);
    }
    ids.push(start,start+1,start+2,start,start+2,start+3);
   }
  }
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));geo.setAttribute('color',new T.Float32BufferAttribute(cols,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ids);geo.computeVertexNormals();return geo;
 }
 return {trunk,near:cards(true),far:cards(false),leafMat};
}
function tree(p,x,z,s=1){
 let root=new T.Group();root.position.set(x,.098,z);
 const gx=x+p.position.x,gz=z+p.position.z,seed=Math.abs(Math.round(gx*871+gz*311));
 root.scale.set(s*(.82+(seed%17)*.014),s*(.85+(seed%11)*.024),s*(.83+(seed%19)*.014));
 root.rotation.y=(seed%6283)*.001;
 const type=(seed+(s>1.16?2:0))%3,K=treeKits[type]??(treeKits[type]=buildTreeKit(type)),lod=new T.LOD();
 const close=new T.Group(),far=new T.Group();
 mesh(K.trunk,bark,close,0,0,0,1,1,1);mesh(K.near,K.leafMat,close,0,0,0,1,1,1);
 mesh(K.trunk,bark,far,0,0,0,1,1,1,false);mesh(K.far,K.leafMat,far,0,0,0,1,1,1,false);
 lod.addLevel(close,0);lod.addLevel(far,185,.15);
 root.add(lod);p.add(root);return root;
}
function softDecal(){let cv=document.createElement('canvas');cv.width=cv.height=64;let cx=cv.getContext('2d');let grad=cx.createRadialGradient(32,32,5,32,32,32);grad.addColorStop(0,'rgba(32,40,35,.46)');grad.addColorStop(.62,'rgba(32,40,35,.28)');grad.addColorStop(1,'rgba(32,40,35,0)');cx.fillStyle=grad;cx.fillRect(0,0,64,64);return new T.CanvasTexture(cv)}
const shadowDecal=new T.MeshBasicMaterial({map:softDecal(),transparent:true,depthWrite:false,color:0x202823,opacity:.7});
const groundOcclusion=(()=>{
 const c=document.createElement('canvas');c.width=c.height=96;const ctx=c.getContext('2d');
 const data=ctx.createImageData(96,96);
 for(let y=0;y<96;y++)for(let x=0;x<96;x++){
  const d=Math.max(Math.abs(x-47.5),Math.abs(y-47.5))/47.5;
  const fade=Math.max(0,1-d*d*d*d);
  const a=(x+y*96)*4;data.data[a]=28;data.data[a+1]=32;data.data[a+2]=30;data.data[a+3]=Math.round(fade*108);
 }
 ctx.putImageData(data,0,0);
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
 return new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,toneMapped:false,opacity:.65,polygonOffset:true,polygonOffsetFactor:-.1});
})();
const groundOcclusionGeo=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2);
function grounding(g,x,z,w,d){
 const o=new T.Mesh(groundOcclusionGeo,groundOcclusion);o.position.set(x,.196,z);o.scale.set(w,1,d);g.add(o);
}
// Local ambient occlusion belongs to the actual built footprint. The
// ordinary grid does not need a diffuse square painted under a long or
// L-shaped property. Each exposed paved/green cell shares one material.
const floorContact736=new T.MeshBasicMaterial({
 color:0x242725,transparent:true,opacity:.62,depthWrite:false,
 toneMapped:false,polygonOffset:true,polygonOffsetFactor:-.36,polygonOffsetUnits:-2
});
floorContact736.customProgramCacheKey=()=>'masked-footprints-v736';
floorContact736.onBeforeCompile=shader=>{
 shader.vertexShader=shader.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 wallCell736; attribute float wallMask736; varying vec2 vWallCell736; varying float vWallMask736;')
  .replace('#include <begin_vertex>','#include <begin_vertex>\nvWallCell736=wallCell736;vWallMask736=wallMask736;');
 shader.fragmentShader=shader.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vWallCell736; varying float vWallMask736;')
  .replace('#include <color_fragment>',`#include <color_fragment>
    vec2 c736=clamp(vWallCell736,0.0,1.0);
    float m736=floor(vWallMask736+.25);
    vec4 f736=mod(floor(m736/vec4(1.,2.,4.,8.)),2.);
    vec4 g736=mod(floor(m736/vec4(16.,32.,64.,128.)),2.);
    vec4 wallD736=mix(vec4(2.),vec4(c736.x,1.-c736.x,c736.y,1.-c736.y),f736);
    vec4 cornerD736=mix(vec4(2.),vec4(length(c736),length(vec2(1.-c736.x,c736.y)),length(vec2(c736.x,1.-c736.y)),length(1.-c736)),g736);
    float d736=min(min(min(wallD736.x,wallD736.y),min(wallD736.z,wallD736.w)),min(min(cornerD736.x,cornerD736.y),min(cornerD736.z,cornerD736.w)));
    float blend736=1.-smoothstep(.045,.97,d736);
    diffuseColor.a*=blend736*(.54+.46*blend736);
   `);
};
function fittedGroundContact736(g,p){
 const a=[],uv=[],oc=[],idx=[],limit=[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1],[-1,1],[1,1]];
 const use=(x,z)=>x>=0&&z>=0&&x<p.w&&z<p.d?p.cells[z*p.w+x]:null;
 for(let z=0;z<p.d;z++)for(let x=0;x<p.w;x++){
  const cell=use(x,z);
  if(cell!=='G'&&cell!=='S')continue;
  let mask=0;
  for(let i=0;i<8;i++)if(use(x+limit[i][0],z+limit[i][1])==='B')mask|=1<<i;
  if(!mask)continue;
  const v=a.length/3,cx=x-p.w*.5,cz=z-p.d*.5;
  for(const [u,w] of [[0,0],[0,1],[1,1],[1,0]]){
   a.push(cx+u,.154,cz+w);uv.push(u,w);oc.push(mask);
  }
  idx.push(v,v+1,v+2,v,v+2,v+3);
 }
 if(!idx.length)return;
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(a,3));
 geo.setAttribute('wallCell736',new T.Float32BufferAttribute(uv,2));
 geo.setAttribute('wallMask736',new T.Float32BufferAttribute(oc,1));
 geo.setIndex(idx);geo.computeBoundingSphere();
 const visual=new T.Mesh(geo,floorContact736);visual.name='fitted-shadow-736';
 visual.userData.contactCells736=idx.length/6;g.add(visual);
}
function contact(g,x,z,w,d,y=.13){let p=new T.Mesh(new T.PlaneGeometry(1,1),shadowDecal);p.position.set(x,y,z);p.rotation.x=-Math.PI/2;p.scale.set(w,d,1);g.add(p)}
// A loose living hedge instead of one smooth opaque green ball.
let hedgeCrown,hedgeMaterial;
function hedge(g,x,z,w,d,h=.85){
 if(!hedgeCrown){
  const r=artRandom(1742),verts=[],uv=[],colors=[],ids=[];
  for(let k=0;k<38;k++){
   const a=k*2.399963,rd=.19+r()*.37,ctr=new T.Vector3(Math.cos(a)*rd,r()*.72,Math.sin(a)*rd);
   const u=new T.Vector3(Math.cos(a),0,Math.sin(a)),yy=.39+r()*.52,v=new T.Vector3(-Math.sin(a)*yy,Math.sqrt(1-yy*yy),Math.cos(a)*yy);
   const sw=.17+r()*.13,sh=.19+r()*.11,offset=verts.length/3,c=.75+r()*.22;
   for(const [j,i] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
    const p=ctr.clone().addScaledVector(u,j*sw).addScaledVector(v,i*sh);
    verts.push(p.x,p.y,p.z);uv.push(j*.5+.5,i*.5+.5);colors.push(c*.92,c,c*.85);
   }
   ids.push(offset,offset+1,offset+2,offset,offset+2,offset+3);
  }
  hedgeCrown=new T.BufferGeometry();hedgeCrown.setAttribute('position',new T.Float32BufferAttribute(verts,3));hedgeCrown.setAttribute('uv',new T.Float32BufferAttribute(uv,2));hedgeCrown.setAttribute('color',new T.Float32BufferAttribute(colors,3));hedgeCrown.setIndex(ids);hedgeCrown.computeVertexNormals();
  hedgeMaterial=new T.MeshStandardMaterial({color:0xcbdabd,vertexColors:true,map:makeLeaves(1),side:T.DoubleSide,alphaTest:.39,roughness:.97});
 }
 const o=mesh(hedgeCrown,hedgeMaterial,g,x,.12,z,w,h,d,false);
 o.rotation.y=(Math.round(x*119+z*563)%19)*.056;return o;
}
// Very broad decorative ground planes must fall behind built lanes at
// shallow viewing angles. A small depth bias is applied to their own
// material copies only. It neither lowers the terrain nor lifts roads.
const underlayMats731=new Map();
function terrainUnderlay731(material){
 let layer=underlayMats731.get(material);
 if(layer)return layer;
 layer=material.clone();
 layer.onBeforeCompile=(shader,renderer)=>material.onBeforeCompile.call(material,shader,renderer);
 layer.customProgramCacheKey=()=>material.customProgramCacheKey();
 layer.polygonOffset=true;
 layer.polygonOffsetFactor=6;
 layer.polygonOffsetUnits=48;
 underlayMats731.set(material,layer);
 return layer;
}
const land=mesh(new T.PlaneGeometry(state.city850.east-state.city850.west,state.city850.south-state.city850.north),terrainUnderlay731(grass),scene,(state.city850.east+state.city850.west)/2,-.08,(state.city850.south+state.city850.north)/2,1,1,1,false);land.rotation.x=-Math.PI/2;
const riverMat=new T.MeshStandardMaterial({color:0x438c9d,roughness:.24,metalness:.28});const river=bx(scene,riverMat,-8200,-.01,(state.city850.south+state.city850.north)/2,400,.1,state.city850.south-state.city850.north,false);
const nature=new T.Group();scene.add(nature);let randseed=62521;function rng(){randseed=(randseed*1664525+1013904223)>>>0;return randseed/4294967296}

const hillmat=scanned('aerial_grass_rock',76,0xc1d3b5,.97,.30),hillGeo=new T.PlaneGeometry(68000,68000,276,276);
hillmat.vertexColors=true;
const hillBefore650=hillmat.onBeforeCompile,hillKey650=hillmat.customProgramCacheKey();
hillmat.customProgramCacheKey=()=>hillKey650+'|layered-range-715';
hillmat.onBeforeCompile=src=>{
 hillBefore650.call(hillmat,src);
 src.uniforms.hazeTime711=skyUniforms.afternoon699;
 src.vertexShader=src.vertexShader.replace('#include <common>','#include <common>\nvarying float hillHeight650;')
 .replace('#include <begin_vertex>','#include <begin_vertex>\nhillHeight650=position.y;');
 src.fragmentShader=src.fragmentShader.replace('#include <common>','#include <common>\nvarying float hillHeight650;uniform float hazeTime711;')
 .replace('#include <fog_fragment>',`
 #ifdef USE_FOG
   #ifdef FOG_EXP2
     float uplift711=smoothstep(50.,1480.,hillHeight650);
     float ridgeDepth711=smoothstep(6500.,25000.,vFogDepth);
     // The near slope is the continuation of the lowland. Both use the
     // same extinction at zero height; only a higher ridge rises out of it.
     float terrainRise715=smoothstep(32.,860.,max(0.,hillHeight650));
     float dist650=max(0.,vFogDepth)*fogDensity*mix(1.,.31,terrainRise715);
     float haze650=1.-exp(-dist650*dist650);
     vec3 upperAir711=mix(vec3(.32,.44,.55),vec3(.53,.47,.41),hazeTime711*.57);
     vec3 basinMist714=fogColor*vec3(.76,.79,.78);
     vec3 altitudeMist711=mix(basinMist714,upperAir711,uplift711*(.33+.18*ridgeDepth711));
     gl_FragColor.rgb=mix(gl_FragColor.rgb,altitudeMist711,haze650);
   #endif
 #endif`);
};
hillGeo.rotateX(-Math.PI/2);const hp=hillGeo.attributes.position;
const hillrgb=new Float32Array(hp.count*3),nearSlope=new T.Color(0x7c8e70),colluvium=new T.Color(0x9fa08f),peakShade=new T.Color(0x858c85),sampleHill=new T.Color();
function rebuildMunicipalHills850(){
const city=state.city850;
for(let i=0;i<hp.count;i++){
 const x=hp.getX(i),z=hp.getZ(i),edge=Math.max(x-city.east,city.west-x,z-city.south,city.north-z);
 const f=clamp(edge/3250,0,1),twist=Math.sin(z*.000173)*1.9+Math.cos(x*.000172)*.65;
 const base=.60+.24*Math.sin(x*.000423+twist)+.25*Math.cos(z*.000456+x*.00012)+.16*Math.sin(x*.00141+z*.00067);
 const section=Math.pow(Math.max(0,base),1.55);
 const fract=Math.sin(x*.0035+z*.0041)*Math.cos(z*.00312-x*.0019);
 const fold=Math.abs(Math.sin(x*.00153-z*.00194+twist*.89));
 const highFold=(.68+.32*fold)*section;
 let alt=f*(176+1190*highFold+295*Math.sin(x*.000117+z*.00015)**2+92*Math.sin(x*.00116+z*.00181)*Math.cos(z*.0013)+76*fract);
 const rock=clamp((alt-590)/740,0,.76)*(.65+.35*fold);
 sampleHill.copy(nearSlope).lerp(colluvium,rock).lerp(peakShade,Math.max(0,-fract)*.38).multiplyScalar(.94+.15*fold);
 hp.setY(i,edge<0?-4:alt-4); sampleHill.toArray(hillrgb,i*3);
}
hillGeo.setAttribute('color',new T.BufferAttribute(hillrgb,3));
hillGeo.computeVertexNormals();hp.needsUpdate=true;hillGeo.attributes.color.needsUpdate=true;hillGeo.computeBoundingSphere();
}
rebuildMunicipalHills850();mesh(hillGeo,hillmat,nature,0,-.2,0,1,1,1,false);
function refreshMunicipalTerrain850(){
 const c=state.city850;B=cityRadius850(c);
 const g=land.geometry;land.geometry=new T.PlaneGeometry(c.east-c.west,c.south-c.north);g.dispose();
 land.position.x=(c.west+c.east)/2;land.position.z=(c.north+c.south)/2;
 river.scale.z=c.south-c.north;river.position.z=(c.south+c.north)/2;
 rebuildMunicipalHills850();renderer.shadowMap.needsUpdate=true;
 landDirty830=true;
}
// Landscape surfaces reach one common low-altitude haze color. The
// extinction already varies with depth; scheduling a second bright-to-dark
// fog tint by depth made a false luminous stripe in medium-height views.
function useBasinFog721(m){
 if(m.userData.basinFog721)return;
 m.userData.basinFog721=true;
 const before=m.onBeforeCompile,key=m.customProgramCacheKey();
 m.customProgramCacheKey=()=>key+'|basin-fog-721';
 m.onBeforeCompile=src=>{
  before.call(m,src);
  src.fragmentShader=src.fragmentShader.replace('#include <fog_fragment>',`
   #ifdef USE_FOG
    #ifdef FOG_EXP2
     float density721=max(0.,vFogDepth)*fogDensity;
     gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor*vec3(.76,.79,.78),1.-exp(-density721*density721));
    #else
     gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,smoothstep(fogNear,fogFar,vFogDepth));
    #endif
   #endif
   `);
 };
}
useBasinFog721(grassy);useBasinFog721(riverMat);
// Distant agricultural landscape: real-meter parcels, contrasting crop textures.
const fieldMats=[riceMat,scanned('farm_soil',6,0xa7987d,.96),customMat('rice-paddy',7,0xc3bda4,.96),scanned('grass_ground',7,0x9aab6b,.96),riceMat];fieldMats.forEach(useBasinFog721);const fields=new T.InstancedMesh(boxGeo,terrainUnderlay731(grassy),255);const dummy=new T.Object3D();let fi=0;
 for(let ix=-8;ix<=8;ix++)for(let iz=-7;iz<=7;iz++){
  if(Math.abs(ix)<=1&&Math.abs(iz)<=1)continue;
  const x=ix*525+(rng()-.5)*28,z=iz*465+(rng()-.5)*22;
  dummy.position.set(x,-.02,z);dummy.scale.set(318+rng()*150,.10,270+rng()*125);dummy.updateMatrix();
  fields.setMatrixAt(fi,dummy.matrix);
  fields.setColorAt(fi++,new T.Color([0x9cab66,0x7c964f,0xc2a981,0x8ab487,0xa6b573][Math.floor(rng()*5)]));
 }
 fields.count=fi;scene.add(fields);
// Ground-level agricultural parcels and hedgerows enrich the approach to the town.
const landscape=new T.Group();scene.add(landscape);const fieldPaths=scanned('gravel_ground_01',5,0xcfc8b2,.98,.35),ditchmat=mat(0x79928c,.38,.12);
useBasinFog721(fieldPaths);useBasinFog721(ditchmat);
const patchQuad=new T.PlaneGeometry(1,1), patchRows=new Map();
function terrainPatch(x,z,w,d,m,y=-.045){let a=patchRows.get(m);if(!a)patchRows.set(m,a=[]);a.push([x,y,z,w,d]);}
function finalizeFields(){
 const pose=new T.Object3D();pose.rotation.x=-Math.PI/2;
 for(const [m,a] of patchRows){const ins=new T.InstancedMesh(patchQuad,terrainUnderlay731(m),a.length);ins.receiveShadow=true;
 a.forEach(([x,y,z,w,d],i)=>{pose.position.set(x,y,z);pose.scale.set(w,d,1);pose.updateMatrix();ins.setMatrixAt(i,pose.matrix);});
 ins.computeBoundingSphere();landscape.add(ins);}
 patchRows.clear();
}
for(let x=-360;x<=360;x+=72)for(let z=-360;z<=300;z+=58){if(x>-180&&x<180&&z>-125&&z<155)continue;if(x>125&&x<220&&z>-165&&z<165)continue;let n=Math.abs(Math.round(x/72)+Math.round(z/58))%5;const ps=(1+Math.sin(x*.132+z*.071))*3.1, pt=(1+Math.cos(x*.08-z*.04))*2.1;
 terrainPatch(x-ps*.3,z-pt*.7,68-ps,53-pt,fieldMats[n]);terrainPatch(x-ps*.3,z+27.5-pt,68-ps,1.55,fieldPaths,-.038);if(n===0||n===4)terrainPatch(x+34.9-ps,z,1.4,53-pt,ditchmat,-.034)}
finalizeFields();

const streamMat=new T.MeshPhysicalMaterial({color:0x517e83,roughness:.24,metalness:.29,clearcoat:.78,clearcoatRoughness:.17,normalMap:photo('river-stones-normal.jpg',13,true),envMapIntensity:1.27});streamMat.normalScale.set(.31,.31);
const waterTime={value:0};
streamMat.onBeforeCompile=sh=>{
 sh.uniforms.waterTime=waterTime;
 sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vStreamAt; varying vec2 vStreamUv;').replace('#include <begin_vertex>','#include <begin_vertex>\nvStreamAt=(modelMatrix*vec4(position,1.)).xyz;vStreamUv=uv;');
 sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vStreamAt; varying vec2 vStreamUv; uniform float waterTime;')
 .replace('#include <color_fragment>',`#include <color_fragment>
  float edge=1.-abs(vStreamUv.x*2.-1.);
  float wav1=sin(vStreamAt.x*2.87+vStreamAt.z*.86-waterTime*.66);
  float wav2=sin(vStreamAt.z*1.72+vStreamAt.x*.96-waterTime*.57);
  float rip=smoothstep(.59,.97,wav1*wav2);
  float shallows=1.-smoothstep(.035,.32,edge+.055*sin(vStreamAt.z*.87));
  float foam=(1.-smoothstep(.014,.088,edge+.018*sin(vStreamAt.z*2.17-waterTime*.51)))*smoothstep(.3,.94,wav1*.48+wav2*.42)*.42;
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.18,.25,.155),shallows*.45);
  diffuseColor.rgb*=.94+rip*.22;
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.37,.48,.42),foam);
 `);
};
// Graded soil, silt, and gravel bands follow the same channel centerline and water width.
const wetBank=scanned('gravel_ground_01',7,0x9c9a75,.92,.50);
const riverSilt=mat(0x535b40,.92,0,photo('farm_soil-diff.jpg',6));
function riverBend(z){return 285+24*Math.sin(z/120)+18*Math.sin(z/63);}
function riparianStrip(offsets,levels,matl,ragged){
 const p=[],uv=[],faces=[],N=360,m=offsets.length;
 for(let i=0;i<=N;i++){
  const z=-1800+i*10,c=riverBend(z),jitter=(.27*Math.sin(z*.39)+.38*Math.sin(z*.13)+.79*Math.sin(z*.056))*ragged;
  for(let j=0;j<m;j++){
   const o=offsets[j],u=j/(m-1);
   p.push(c+o+jitter*Math.sign(o)*Math.min(1,Math.max(0,(Math.abs(o)-6.1)/3.25)),levels[j],z);uv.push(u,i*.42);
   if(i&&j){const a=i*m+j;faces.push(a-m-1,a-1,a-m,a-m,a-1,a);}
  }
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(faces);g.computeVertexNormals();
 const mesh=new T.Mesh(g,matl===streamMat?matl:terrainUnderlay731(matl));mesh.receiveShadow=true;landscape.add(mesh);
}
riparianStrip([-7.53,7.53],[-.027,-.027],streamMat,0);
riparianStrip([7.22,7.78,8.87,10.45],[-.065,-.014,.047,.047],wetBank,.8);
riparianStrip([-10.45,-8.87,-7.78,-7.22],[.047,.047,-.014,-.065],wetBank,.8);
riparianStrip([9.92,11.36,14.10,16.7],[.036,.094,.012,-.092],riverSilt,1);
riparianStrip([-16.7,-14.10,-11.36,-9.92],[-.092,.012,.094,.036],riverSilt,1);
riparianStrip([11.87,13.50,16.5,19.0],[.058,.046,-.075,-.092],grassy,.84);
riparianStrip([-19.0,-16.5,-13.50,-11.87],[-.092,-.075,.046,.058],grassy,.84);
const ambientTrees=[];for(let i=0;i<50;i++){let angle=i*2.399,rad=220+(i%11)*23,x=Math.sin(angle)*rad,z=Math.cos(angle)*rad;if(Math.abs(x)<175&&Math.abs(z)<175)continue;const t=tree(nature,x,z,.9+(i%5)*.27);ambientTrees.push({t,x,z})}

for(let i=0;i<34;i++){let z=-440+i*27,x=285+24*Math.sin(z/120)+18*Math.sin(z/63)+(i%2?-17:17);const t=tree(nature,x,z,.84+(i%5)*.17);ambientTrees.push({t,x,z});}
// Farmland windbreaks remain outside the opening street grid. Existing
// scenery invalidation hides an individual tree when a road/parcel takes its location.
for(const [cx,cz,dx,dz,count] of [[-186,-136,9.4,-.8,9],[166,-132,9.7,1.1,8],[167,157,10.1,1.2,8],[-196,151,-6.6,4.5,8],[-164,167,11,1.3,10],[-215,-38,-4.7,7.9,8]]){
 for(let i=0;i<count;i++){
  const x=cx+dx*i+Math.sin(i*2.7+cx)*2.1,z=cz+dz*i+Math.cos(i*2.1+cz)*2.6;
  const t=tree(nature,x,z,.74+(i%5)*.12);
  ambientTrees.push({t,x,z});
 }
}
// Mature shelterbelts make the horizon continuous. Reuse foliage/trunk meshes
// instead of drawing hundreds of additional scene nodes. Occlusion through the
// normal lot/road scenery hook is per-instance rather than per belt.
{
 const r=artRandom(4128), groups=[[],[],[]], wheel=new T.Object3D();
 for(const [x0,z0,x1,z1,L] of [
  [-330,-224,-222,-247,33],[-208,-207,-112,-228,26],
  [138,-195,236,-230,29],[197,-192,228,-136,18],
  [-259,142,-223,244,29],[-169,173,-69,228,30],[-48,205,109,241,40],
  [171,202,261,248,26],[256,-190,216,-82,24],
  [289,155,326,264,22],[334,-82,371,-4,24]
 ]){
  for(let i=0;i<L;i++){
   const t=(i+.4+r()*.2)/L, spread=(i%2?1:-1)*(2.8+r()*5.6),
   x=x0+(x1-x0)*t+spread+r()*4.6,z=z0+(z1-z0)*t+(r()-.5)*9,
   size=.88+r()*.64;groups[i%3].push([x,z,size,r()*6.283,r()]);
  }
 }
 const hiddenMatrix=new T.Matrix4().makeScale(0,0,0);
 for(let k=0;k<3;k++){
  const a=groups[k], kit=treeKits[k]??(treeKits[k]=buildTreeKit(k));
  const barkBatch=new T.InstancedMesh(kit.trunk,bark,a.length);
  const leafBatch=new T.InstancedMesh(kit.far,kit.leafMat,a.length);
  barkBatch.receiveShadow=true;leafBatch.receiveShadow=true;
  for(let i=0;i<a.length;i++){
   const [x,z,h,turn,tint]=a[i],width=h*(.87+tint*.30);
   wheel.position.set(x,.004,z);wheel.rotation.y=turn;wheel.scale.set(width,h,width);wheel.updateMatrix();
   const world=wheel.matrix.clone();
   barkBatch.setMatrixAt(i,world);leafBatch.setMatrixAt(i,world);
   leafBatch.setColorAt(i,new T.Color().setHSL(.27+tint*.105,.21+tint*.30,.35+tint*.16).lerp(new T.Color(0xe3edc9),.59));
   let visible=true;
   ambientTrees.push({x,z,t:{get visible(){return visible;},set visible(v){
    if(v===visible)return;visible=v;
    barkBatch.setMatrixAt(i,v?world:hiddenMatrix);leafBatch.setMatrixAt(i,v?world:hiddenMatrix);
    barkBatch.instanceMatrix.needsUpdate=leafBatch.instanceMatrix.needsUpdate=true;
   }}});
  }
  barkBatch.computeBoundingSphere();leafBatch.computeBoundingSphere();nature.add(barkBatch,leafBatch);
 }
}
// Woodland uses a deliberately different model from the high-detail planted street
// trees. Instances are kept in small view-cullable cells. These are scenery only.
const woodlandBark650=new T.MeshStandardMaterial({color:0x777465,roughness:.96});
const woodlandStem650=new T.CylinderGeometry(.105,.23,1,6);
const woodGroups650=new Map(), woodsGrid650=new Map(), woodlandRand650=artRandom(512732);
const woodlandCell650=64, woodlandMeshCell650=224;
function plotWood650(x,z,h){
 if(Math.abs(x-riverBend(z))<14&&Math.abs(z)<1800)return;
 if(Math.abs(x)<174&&Math.abs(z)<166)return;
 const k=Math.floor(woodlandRand650()*3), key=[Math.floor(x/woodlandMeshCell650),Math.floor(z/woodlandMeshCell650),k].join('|');
 let arr=woodGroups650.get(key);if(!arr)woodGroups650.set(key,arr=[]);
 arr.push({x,z,k,h,twist:woodlandRand650()*6.283,kind:woodlandRand650()});
}
function woodCopse650(x,z,a,b,count,direction){
 const c=Math.cos(direction),s=Math.sin(direction);
 for(let i=0;i<count;i++){
  const angle=woodlandRand650()*6.283,rad=Math.sqrt(woodlandRand650());
  const dx=rad*Math.cos(angle)*a,dz=rad*Math.sin(angle)*b;
  let u=x+c*dx-s*dz,v=z+s*dx+c*dz;
  plotWood650(u,v,.90+woodlandRand650()*.74);
 }
}
// River gallery and irregular shelterbelts between open agricultural parcels.
for(let i=-9;i<=9;i++){
 if(i===-1||i===3||i===7)continue;
 const z=i*104+17*Math.sin(i*2.3),x=riverBend(z)+((i%4+4)%4<2?-1:1)*(30+11*Math.cos(i*1.7));
 woodCopse650(x,z,20+(i%2?3:0),51,24,Math.cos(i*.77)*.2);
}
for(const [x,z,a,b,n,turn] of [
 [-480,-310,150,48,79,.48],[-576,54,76,141,70,.13],[-380,495,135,62,85,-.51],
 [-28,583,172,54,87,-.21],[73,-605,133,43,72,.16],[512,-475,103,85,74,-.47],
 [782,-119,120,53,74,.28],[822,473,134,67,85,.67],[437,765,190,38,82,-.06],
 [-620,870,175,83,89,.25],[1030,936,220,70,93,-.55],[1069,-650,200,87,83,.41],
 [-1070,-626,208,79,86,-.09],[-1010,453,163,105,83,.24],[5,1120,212,81,89,.17],
 [511,-1107,210,78,72,.49],[-940,1160,245,80,83,.27],[1336,62,230,131,98,.57]
 ]) woodCopse650(x,z,a,b,n,turn);
const woodLods650=[0,1,2].map(i=>treeKits[i]??(treeKits[i]=buildTreeKit(i))),woodPose650=new T.Object3D(),voidWood650=new T.Matrix4().makeScale(0,0,0);
// Under-forest occlusion stays attached to each removable tree instance.
const foliageContact708=new T.MeshBasicMaterial({map:shadowDecal.map,color:0x243226,
 transparent:true,depthWrite:false,opacity:.26,polygonOffset:true,polygonOffsetFactor:-1});
for(const a of woodGroups650.values()){
 const kit=woodLods650[a[0].k];
 const canopy=new T.InstancedMesh(kit.far,kit.leafMat,a.length),
  stem=new T.InstancedMesh(woodlandStem650,woodlandBark650,a.length), ground=new T.InstancedMesh(groundOcclusionGeo,foliageContact708,a.length);
 // Tree clusters only need to receive shadows. Detailed street trees cast them.
 canopy.receiveShadow=true;stem.receiveShadow=true;
 canopy.instanceMatrix.setUsage(T.DynamicDrawUsage);stem.instanceMatrix.setUsage(T.DynamicDrawUsage);
 a.forEach((v,i)=>{
  const spread=v.h*(1.03+v.kind*.39);
  woodPose650.position.set(v.x,.002,v.z);woodPose650.rotation.y=v.twist;woodPose650.scale.set(spread,v.h,spread);woodPose650.updateMatrix();
  const m=woodPose650.matrix.clone();canopy.setMatrixAt(i,m);
  canopy.setColorAt(i,new T.Color().setHSL(.245+v.kind*.112,.31+v.kind*.14,.31+v.kind*.19).lerp(new T.Color(0xd1dfbb),.52));
  woodPose650.position.y=1.96*v.h;woodPose650.scale.set(v.h,3.92*v.h,v.h);woodPose650.updateMatrix();
  const b=woodPose650.matrix.clone();stem.setMatrixAt(i,b);
  woodPose650.position.set(v.x+.65*v.h,-.036,v.z-.63*v.h);
  woodPose650.scale.set(v.h*(6.3+v.kind*.8),1,5.75*v.h);woodPose650.updateMatrix();
  const shade=woodPose650.matrix.clone();ground.setMatrixAt(i,shade);
  const key=[Math.floor(v.x/woodlandCell650),Math.floor(v.z/woodlandCell650)].join('|');
  let cell=woodsGrid650.get(key);if(!cell)woodsGrid650.set(key,cell=[]);
  let prev=true;cell.push({...v,set visible(show){if(show===prev)return;prev=show;
    canopy.setMatrixAt(i,show?m:voidWood650);stem.setMatrixAt(i,show?b:voidWood650);ground.setMatrixAt(i,show?shade:voidWood650);canopy.instanceMatrix.needsUpdate=stem.instanceMatrix.needsUpdate=ground.instanceMatrix.needsUpdate=true;
  },get visible(){return prev;}});
 });
 canopy.computeBoundingSphere();stem.computeBoundingSphere();ground.computeBoundingSphere();nature.add(canopy,stem,ground);
}
woodGroups650.clear();
function clipWoods650(x,z,hw,hd){
 const pad=4.3;
 for(let i=Math.floor((x-hw-pad)/woodlandCell650);i<=Math.floor((x+hw+pad)/woodlandCell650);i++)
 for(let j=Math.floor((z-hd-pad)/woodlandCell650);j<=Math.floor((z+hd+pad)/woodlandCell650);j++){
  for(const v of woodsGrid650.get(i+'|'+j)||[]){
    if(Math.abs(x-v.x)<hw+pad&&Math.abs(z-v.z)<hd+pad)v.visible=false;
  }
 }
}

const roadGroup=new T.Group(),lotGroup=new T.Group(),zoneGroup=new T.Group(),markGroup=new T.Group(),roadWorkGroup790=new T.Group(),electricNetwork790=new T.Group(),landGroup830=new T.Group();scene.add(roadGroup,lotGroup,zoneGroup,markGroup,roadWorkGroup790,electricNetwork790,landGroup830);
const civicPreviewGroup850=new T.Group();scene.add(civicPreviewGroup850);
let civicPreview850=null,civicPreviousView850=null;
const roadMeshes=new Map(),lotMeshes=new Map(),roads=new Map();
let roadIndex760=null,roadIndexSize760=-1,roadIndexSource760=null;
function roadEdges760(){return Array.isArray(state.roadEdges760)?state.roadEdges760:legacyRoadEdges(roads,STEP,roadWidth);}
function roadGraph760(){
 const source=state.roadEdges760;
 if(roadIndex760&&roadIndexSize760===roads.size&&source===roadIndexSource760)return roadIndex760;
 roadIndexSize760=roads.size;roadIndexSource760=source;return roadIndex760=indexRoadEdges(roadEdges760(),roads);
}
const roadNeighbours760=r=>roadGraph760().links.get(key(r.x,r.z))||[];
const splineNode830=r=>roadNeighbours760(r).some(([q,e])=>splineEdge830(r,q,e));
const edgePair830=(a,b)=>{const x=key(a.x,a.z),y=key(b.x,b.z);return roadGraph760().pairs.get(x<y?x+'|'+y:y+'|'+x)};
function splineFootprints830(r){
 return roadNeighbours760(r).flatMap(([q,e])=>{const f=e[0]===key(r.x,r.z);return edgeParts830(f?r:q,f?q:r,e,f?0:.5,f?.5:1);});
}
const needsGraphArt766=r=>r.meter760||roadNeighbours760(r).some(([b,e])=>e[2]!=null||Math.abs(b.x-r.x)+Math.abs(b.z-r.z)!==STEP);
const gridCap762=(r,arm)=>({...arm,sign:-arm.sign,len:MAP_HALF,
 x:r.x-(arm.axis==='x'?arm.sign*MAP_HALF/2:0),z:r.z-(arm.axis==='z'?arm.sign*MAP_HALF/2:0),
 w:arm.axis==='x'?MAP_HALF:arm.width,d:arm.axis==='z'?MAP_HALF:arm.width});
const junctionArms762=arms=>arms.some(a=>a.axis==='x')&&arms.some(a=>a.axis==='z')||arms.length>=3&&arms.some(a=>a.axis==='curve');
function bendSpec764(arms){
 if(arms.length!==2||!junctionArms762(arms))return null;
 const x=arms.find(a=>a.axis==='x'),z=arms.find(a=>a.axis==='z');
 const h=x.width/2;
 return Math.abs(x.width-z.width)<.01?{h,x:x.sign,z:z.sign}:null;
}
function clipArmSlice768(r,a,lo,hi){
 const len=Math.max(0,hi-lo),offset=a.sign*(hi+lo)*.5;
 return {...a,len,x:r.x+(a.axis==='x'?offset:0),z:r.z+(a.axis==='z'?offset:0),
  w:a.axis==='x'?len:a.width,d:a.axis==='z'?len:a.width};
}
function bendBoxes764(r,b){
 const out=[],R=2*b.h,N=20;
 for(let i=0;i<N;i++){
  const a=R*i/N,c=R*(i+1)/N,v=Math.sqrt(R*R-a*a);
  out.push({x:r.x+b.x*(b.h-(a+c)/2),z:r.z+b.z*(b.h-v/2),w:c-a,d:v});
 }
 return out;
}
const roadArms760=r=>{
 const arms=currentRoadArms(r,roadNeighbours760(r),roadWidth(r));
 return (r.grid762||!r.meter760)&&arms.length===1?[...arms,gridCap762(r,arms[0])]:arms;
};
let curveSource768=null,curveCache768=null;
const directedRoad781=(a,b)=>key(a.x,a.z)+'>'+key(b.x,b.z);
const armId768=(r,axis,sign)=>key(r.x,r.z)+'|'+axis+'|'+sign;
function streetCurves768(){
 const graph=roadGraph760();if(curveSource768===graph)return curveCache768;
 const cuts=new Map(),turns=new Map(),travel781=new Map(),terminal=[],updated=new Set();
 curveSource768=graph;curveCache768={cuts,turns,terminal,updated,travel781};
 for(const [k,r] of roads){
  const links=graph.links.get(k)||[];
  if(links.some(([q,e])=>splineEdge830(r,q,e)))continue;
  if(links.length===1){
   const [q,e]=links[0],axis=q.x===r.x?'z':'x',width=e[3]||roadWidth(r);
   terminal.push({r,axis,sign:Math.sign(r[axis]-q[axis]),width,cap:r.grid762||!r.meter760?MAP_HALF:0});
  }
  if(links.length!==2)continue;
  const a=currentRoadArms(r,links,roadWidth(r)),b=bendSpec764(a);if(!b)continue;
  const pending=[],travel=[];
  const reach=(arm)=>{
   const {axis,sign}=arm;
   const other=axis==='x'?'z':'x';
   let u=r,prev=null,left=b.h;
   while(left>.001){
    const next=(graph.links.get(key(u.x,u.z))||[]).find(([q,e])=>!splineEdge830(u,q,e)&&q!==prev&&q[other]===u[other]&&Math.sign(q[axis]-u[axis])===sign);
    if(!next){
     const cap=(u.grid762||!u.meter760)&&(graph.links.get(key(u.x,u.z))||[]).length===1?MAP_HALF:0;
     if(left>cap+.001)return false;
     pending.push([u,axis,sign,0,left]);return true;
    }
    const [q,e]=next;if(Math.abs((e[3]||arm.width)-arm.width)>.01)return false;
    const L=Math.abs(q[axis]-u[axis]),take=Math.min(left,L);
    travel.push({near:u,far:q,axis,d:b.h-left,len:L});
    pending.push([u,axis,sign,0,Math.min(take,L/2)]);
    if(take>L/2)pending.push([q,axis,-sign,L-take,L/2]);
    left-=take;
    if(left<=.001)return true;
    const onward=graph.links.get(key(q.x,q.z))||[];
    if(onward.length>1&&(onward.length!==2||onward.some(([peer])=>peer[other]!==q[other])))return false;
    prev=u;u=q;
   }
   return true;
  };
  if(!a.every(reach))continue;
  const [rx]=links.find(([u])=>u.x!==r.x),[rz]=links.find(([u])=>u.z!==r.z);
  b.flow781=turnDirection(canDrive(rx,r),canDrive(r,rx),canDrive(rz,r),canDrive(r,rz));
  if(b.flow781)for(const leg of travel){
   const inward=b.flow781===1?leg.axis==='x':leg.axis==='z';
   const from=inward?leg.far:leg.near,to=inward?leg.near:leg.far;
   if(!canDrive(from,to)||canDrive(to,from))continue;
   const tag=directedRoad781(from,to);
   const arcs=travel781.get(tag)??[];
   arcs.push({...leg,b,r,inward});travel781.set(tag,arcs);
  }
  turns.set(k,b);updated.add(k);
  for(const [o,axis,sign,lo,hi] of pending){
   const tag=armId768(o,axis,sign);if(!cuts.has(tag))cuts.set(tag,[]);
   cuts.get(tag).push([lo,hi]);updated.add(key(o.x,o.z));
  }
 }
 return curveCache768;
}
function curveArms768(r,a){
 const curve=streetCurves768();
 return a.flatMap(s=>{
  const cut=curve.cuts.get(armId768(r,s.axis,s.sign));if(!cut)return [s];
  let lo=0;const out=[];
  for(const [l,h] of cut.slice().sort((m,n)=>m[0]-n[0])){
   if(l>lo+.001)out.push(clipArmSlice768(r,s,lo,l));
   lo=Math.max(lo,h);
  }
  if(lo<s.len-.001)out.push(clipArmSlice768(r,s,lo,s.len));
  return out;
 });
}
// Crosswalks and kerbs belong to the physical approach, not to a single short road node.
let junctionSource771=null,junctionCache771=null;
const decorateKey771=(r,axis,sign,band)=>armId768(r,axis,sign)+'|'+band;
function junctionDecor771(){
 const graph=roadGraph760();
 if(graph===junctionSource771)return junctionCache771;
 junctionSource771=graph;
 const inset=new Map(),zebras=new Map(),changed=new Set();
 junctionCache771={inset,zebras,changed};
 function trim(r,axis,sign,band,lo,hi){
  if(hi-lo<.008)return;
  const k=decorateKey771(r,axis,sign,band),line=inset.get(k)||[];
  line.push([lo,hi]);inset.set(k,line);changed.add(key(r.x,r.z));
 }
 function route(r,arm,limit){
  const axis=arm.axis,dir=arm.sign,side=axis==='x'?'z':'x',parts=[];
  let from=r,last=null,reach=0;
  while(reach<limit){
   const options=graph.links.get(key(from.x,from.z))||[];
   if(last&&(options.length!==2||options.some(([q])=>q[side]!==from[side])))break;
   const next=options.find(([q,e])=>!splineEdge830(from,q,e)&&q!==last&&q[side]===from[side]&&Math.sign(q[axis]-from[axis])===dir);
   if(!next)break;
   const [to,e]=next;
   // A widened/narrowed approach gets no stripe across the transition.
   if(Math.abs((e[3]||arm.width)-arm.width)>.03)break;
   const length=Math.abs(to[axis]-from[axis]);
   parts.push({from,to,length});reach+=length;last=from;from=to;
  }
  return {parts,reach,end:from};
 }
 function mark(r,arm,run,distance,band){
  const {axis,sign}=arm;
  let left=distance;
  for(const {from,to,length:L} of run.parts){
   if(left<=.008)break;
   const take=Math.min(left,L);
   trim(from,axis,sign,band,0,Math.min(take,L/2));
   if(take>L/2)trim(to,axis,-sign,band,L-take,L/2);
   left-=take;
  }
  // Even a short dead end has a drawn terminal cap; trim its markings if the mouth reaches it.
  if(left>.008&&(graph.links.get(key(run.end.x,run.end.z))||[]).length===1&&run.end!==r&&
    (run.end.grid762||!run.end.meter760))trim(run.end,axis,sign,band,0,Math.min(MAP_HALF,left));
 }
 for(const [k,r] of roads){
  const links=graph.links.get(k)||[];
  if(links.length<3||links.some(([q,e])=>splineEdge830(r,q,e)))continue;
  const a=currentRoadArms(r,links,roadWidth(r));if(!junctionArms762(a))continue;
  changed.add(k);
  const crossings=[];
  for(const arm of a){
   const cross=a.filter(u=>u.axis!==arm.axis);
   const edge=cross.reduce((n,u)=>Math.max(n,u.width/2),0);
   const width=arm.width,side=metricShoulder783(width,laneWidth(r),r.side??ROAD_SIDE,!!edgeDirection781(r,arm)),asph=width-2*side;
   const marks=roadMarkingDistances858(edge),{stripe,zebra:at,trim:far}=marks;
   const run=route(r,arm,marks.stop+.18);
   for(const direction of [-1,1]){
    const mouth=cross.filter(u=>u.sign===direction).reduce((n,u)=>Math.max(n,u.width/2),0);
    if(mouth)mark(r,arm,run,mouth+.12,direction);
   }
   const paint=run.reach>=marks.stop+.18&&asph>=2.4;
   mark(r,arm,run,paint?far:edge+.23,0);
   if(paint)crossings.push({along:arm.axis==='x',at:arm.sign*at,stripe,asph});
  }
  if(crossings.length)zebras.set(k,crossings);
 }
 return junctionCache771;
}
function decorateSlices771(r,a,cuts){
 if(!cuts?.length)return [a];
 const c=a.axis==='x'?a.x-r.x:a.z-r.z;
 let lo=a.sign*c-a.len/2;const hi=lo+a.len,out=[];
 for(const [l,h] of cuts.slice().sort((m,n)=>m[0]-n[0])){
  if(h<=lo||l>=hi)continue;
  if(l>lo+.012)out.push(clipArmSlice768(r,a,lo,l));
  lo=Math.max(lo,h);
 }
 if(hi-lo>.012)out.push(clipArmSlice768(r,a,lo,hi));
 return out;
}
function pickRoad760(x,z){
 let best=null,dist=Infinity;
 for(const r of roads.values()){
  if(Math.abs(x-r.x)>28||Math.abs(z-r.z)>28)continue;
  const footprints=roadFootprints762(r);
  for(const b of footprints)if(intersectsBox830(x,z,.06,.06,b,0)){
   const d=Math.hypot(x-r.x,z-r.z);
   if(d<dist){dist=d;best=r;}
  }
 }
 return best;
}let nextid=1;const key=(x,z)=>x+','+z;const snap=n=>Math.round(n/STEP)*STEP;const rkey=(x,z)=>key(snap(x),snap(z));
const walkMap759=new Map(),walkLayer759=new T.Group(),arcadeLayer759=new T.Group();
state.walkways=(Array.isArray(state.walkways)?state.walkways:[]).filter(t=>t&&(t.axis==='x'||t.axis==='z')&&Number.isFinite(t.x)&&Number.isFinite(t.z)&&walkAnchor765(t.x)===t.x&&walkAnchor765(t.z)===t.z);
for(const t of state.walkways)walkMap759.set(key(t.x,t.z),t);
scene.add(walkLayer759,arcadeLayer759);
const walkPavement759=mat(0xa1947c,.90),walkBand759=mat(0x786953,.85),arcadeStructure759=mat(0xe0e6e2,.58,.21),arcadeFloor776=mat(0x715240,.83),arcadeFloorAlt776=mat(0x82624c,.83),arcadeGlazing759=new T.MeshPhysicalMaterial({color:0xb9dfdc,transparent:true,opacity:.64,roughness:.35,metalness:.04,side:T.DoubleSide,depthWrite:false});
let walkNetwork759={links:new Map(),connectors:[],joints:new Map()},walkGeometryKey759='';
const arcadeShop759=o=>!unfinished758(o)&&arcadeType786(o.type);
const entrancePanel780=makeLabel('商 店 街','#244854','#fff2cf',320),entrancePlane780=new T.PlaneGeometry(1,1),
 entranceTrim780=mat(0xaf884d,.7,.26),entranceBase780=mat(0x354e55,.77,.13);
function arcadeEntranceVisual780(e){
 const g=localBoxGroup(arcadeLayer759,e.x,e.z,e.yaw),span=e.span-.36;
 g.name='arcade-entrance-sign';g.userData.arcadeEnd780={axis:e.axis,dir:e.dir};
 const w=Math.min(span-.58,4.8),y=4.48;
 bx(g,arcadeStructure759,0,4.23,0,span,.16,.25);
 bx(g,entranceBase780,0,y,0,w+.23,.66,.19,false);
 for(const side of [-1,1]){
  bx(g,entranceBase780,side*(span/2-.09),.28,0,.27,.25,.28,false);
  bx(g,arcadeStructure759,side*(span/2-.09),2.20,0,.14,4.02,.18);
  bx(g,entranceTrim780,side*(w/2+.07),y,0,.053,.61,.207,false);
  bx(g,entranceTrim780,0,y+side*.304,0,w+.17,.035,.21,false);
  const face=new T.Mesh(entrancePlane780,entrancePanel780);face.scale.set(w,.49,1);face.position.set(0,y,side*.106);
  face.rotation.y=side>0?0:Math.PI;g.add(face);
 }
 batch(g);
}
function updateWalkGeometry759(){
 const roofs=arcadeBays(walkMap759,state.lots,arcadeShop759),bridges=walkNetwork759.connectors;
 const stamp=JSON.stringify([state.walkways,roofs,bridges]);if(stamp===walkGeometryKey759)return;walkGeometryKey759=stamp;
 for(const g of [walkLayer759,arcadeLayer759]){for(const v of g.children)v.dispose?.();g.clear();}
 for(const t of walkMap759.values()){
  bx(walkLayer759,walkPavement759,t.x,.132,t.z,WALK_STEP-.014,.075,WALK_STEP-.014,false);
  for(const dir of [-1,1]){const at=dir*(WALK_STEP/2-.35),along=t.axis==='x';bx(walkLayer759,walkBand759,t.x+(along?0:at),.174,t.z+(along?at:0),along?WALK_STEP-.015:.067,.014,along?.067:WALK_STEP-.015,false);}
 }
 for(const b of bridges)bx(walkLayer759,walkPavement759,b.x,.134,b.z,b.w,.077,b.d,false);
 for(const b of roofs){
  const along=b.axis==='x',span=b.span-.17,n=12,eave=4.42,rise=b.span>WALK_STEP?1.91:1.41;
  const wp=(u,y,v=0)=>[b.x+(along?v:u),y,b.z+(along?u:v)];
  for(let i=0;i<8;i++){
   const [x,y,z]=wp(0,.18,(i+.5-4)*WALK_STEP/8),plank=WALK_STEP/8-.019;
   bx(arcadeLayer759,i%3===0?arcadeFloorAlt776:arcadeFloor776,x,y,z,along?plank:span,.020,along?span:plank,false);
  }
  for(const k of [-1,1]){const [x,y,z]=wp(k*(span/2-.097),eave/2,-WALK_STEP/2+.16);bx(arcadeLayer759,arcadeStructure759,x,y+.19,z,.131,eave-.30,.131);bx(arcadeLayer759,walkBand759,x,.29,z,.32,.27,.32,false);}
  for(let j=0;j<n;j++){
   const u0=(j/n-.5)*span,u1=((j+1)/n-.5)*span,p0=wp(u0,eave+rise*(1-(u0*2/span)**2)),p1=wp(u1,eave+rise*(1-(u1*2/span)**2));
   const [x,y,z]=p0.map((v,i)=>(v+p1[i])*.5),theta=Math.atan2(p1[1]-p0[1],u1-u0),len=Math.hypot(p1[1]-p0[1],u1-u0)+.017;
   const roof=bx(arcadeLayer759,arcadeGlazing759,x,y,z,along?WALK_STEP-.018:len,.054,along?len:WALK_STEP-.018,false);
   if(along)roof.rotation.x=-theta;else roof.rotation.z=theta;
   const s0=[p0[0]-(along?WALK_STEP*.485:0),p0[1],p0[2]-(along?0:WALK_STEP*.485)],s1=[p1[0]-(along?WALK_STEP*.485:0),p1[1],p1[2]-(along?0:WALK_STEP*.485)];
   beam(arcadeLayer759,arcadeStructure759,s0,s1,.075);
   if(j%3===0)beam(arcadeLayer759,arcadeStructure759,wp(u0,p0[1],-WALK_STEP/2),wp(u0,p0[1],WALK_STEP/2),.051);
  }
 }
 for(const e of arcadeEntranceEnds(roofs))arcadeEntranceVisual780(e);
 batch(walkLayer759);batch(arcadeLayer759);renderer.shadowMap.needsUpdate=true;
}
function walkwayFacing759(o){
 if(!arcadeShop759(o))return null;
 return arcadeFrontage786(o);
}
function arcadeFrontage786(o){
 let best=null,gap=1.09;
 for(const t of walkMap759.values()){
  const dx=t.x-o.x,dz=t.z-o.z,h=WALK_STEP/2,ax=Math.abs(dx)-o.w/2-h,az=Math.abs(dz)-o.d/2-h;
  if(ax>=-.10&&ax<gap&&az< -1.0){gap=ax;best=Math.sign(dx)*Math.PI/2;}
  if(az>=-.10&&az<gap&&ax< -1.0){gap=az;best=dz<0?Math.PI:0;}
 }
 return best;
}
function reorientWalkShops759(tiles){
 for(const o of state.lots){
  if(!arcadeShop759(o)||!tiles.some(t=>Math.abs(t.x-o.x)<=o.w/2+3.6&&Math.abs(t.z-o.z)<=o.d/2+3.6))continue;
  const old=lotMeshes.get(o.id);if(!old)continue;
  forgetLotVisual717(old);old.removeFromParent();buildLot(o);
 }
}
function inspectWalk759(t){
 inspectedLot=null;$('#inspectActions').hidden=true;$('#inspect').hidden=false;$('#inspectname').textContent='歩道';$('#inspectdata').textContent='幅5m・歩行者専用。両側に商店が並ぶとアーケードになり、屋根の両端に入口看板が立ちます。';
}

const serviceMat={police:mat(0x92a9b8),fire:mat(0xb45b48),water:mat(0x6fa6ad),sewage:mat(0x8a8b99),power:mat(0xb2ad85)};
const buildings=new Map();const roofColors=[0xe0e0e2,0x9eafbd,0xb3b7b3,0x887b73];
function roofm(n){let k=n%4;if(!roofMat.has(k)){let m=k===1?customMat('japanese-metal-roof',1,0xd4dfe7,.63,.4):customMat('japanese-kawara',1,roofColors[k],.88,.65);m.side=T.DoubleSide;roofMat.set(k,m)}return roofMat.get(k)}
function polygon(g,points,uv,material){let p=[],t=[];for(let i=1;i<points.length-1;i++){for(let j of [0,i,i+1]){p.push(...points[j]);t.push(...uv[j])}}const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('uv',new T.Float32BufferAttribute(t,2));geo.computeVertexNormals();let o=new T.Mesh(geo,material);o.castShadow=true;o.receiveShadow=true;g.add(o);return o}
function beam(g,m,a,b,w=.12){const va=new T.Vector3(...a),vb=new T.Vector3(...b),o=mesh(boxGeo,m,g,...va.clone().add(vb).multiplyScalar(.5).toArray(),w,va.distanceTo(vb),w);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),vb.sub(va).normalize());return o}
function pitchedRoof(g,W,D,h,style,n,base){let ex=W/2+.48,ez=D/2+.48,hi=Math.min(3.7,W*.27+0.15);let ridge=style===0?Math.max(.15,ez-ex*.62):ez;let ridgeY=h+hi;const M=roofm(n);
 const left=[[-ex,h,-ez],[-ex,h,ez],[0,ridgeY,ridge],[0,ridgeY,-ridge]],right=[[ex,h,ez],[ex,h,-ez],[0,ridgeY,-ridge],[0,ridgeY,ridge]];
 const len=ez*2,sl=Math.hypot(ex,hi);polygon(g,left,[[0,0],[len/.92,0],[(ez+ridge)/.92,sl/.92],[(ez-ridge)/.92,sl/.92]],M);polygon(g,right,[[0,0],[len/.92,0],[(ez+ridge)/.92,sl/.92],[(ez-ridge)/.92,sl/.92]],M);
 for(let sign of [-1,1]){if(style===0)polygon(g,[[-ex,h,sign*ez],[0,ridgeY,sign*ridge],[ex,h,sign*ez]],[[0,0],[ex/.92,sl/.92],[2*ex/.92,0]],M);else {let pts=[[-W/2,h,sign*D/2],[0,ridgeY-.1,sign*D/2],[W/2,h,sign*D/2]];if(sign>0)pts.reverse();polygon(g,pts,[[0,0],[.5,1],[1,0]],base);}beam(g,frameMat,[-ex,h-.06,sign*ez],[ex,h-.06,sign*ez],.13)}
 beam(g,M,[0,ridgeY+.033,-ridge],[0,ridgeY+.033,ridge],.24);
 for(let sg of [-1,1]){beam(g,frameMat,[sg*ex,h-.05,-ez],[sg*ex,h-.05,ez],.15);bx(g,frameMat,sg*(W/2+.13),h*.49,ez-.36,.085,h,.085);if(style===0){beam(g,M,[sg*ex,h,ez],[0,ridgeY,ridge],.15);beam(g,M,[sg*ex,h,-ez],[0,ridgeY,-ridge],.15)}}
}
function win(g,x,y,z,w,h,side=0,variant=0,slider=true){const depth=.09;let wg=new T.Group();wg.position.set(x,y,z);wg.rotation.y=side;bx(wg,frameMat,0,0,0,w+.12,h+.12,.09,false);bx(wg,windowVariants[variant%windowVariants.length],0,0,.061,w,h,.035,false);for(let a of [-1,1]){bx(wg,silver,a*w*.5,0,.095,.045,h+.04,.04,false);bx(wg,silver,0,a*h*.5,.095,w+.025,.038,.04,false)}if(slider)bx(wg,frameMat,0,0,.093,.052,h,.065,false);bx(wg,foundation,0,-h/2-.07,.12,w+.19,.075,.24,false);g.add(wg)}
function acUnit(g,x,z,y=.7){bx(g,offWhite,x,y,z,.88,.62,.39);let f=mesh(cylGeo,frameMat,g,x,y,z+.215,.43,.055,.43);f.rotation.x=Math.PI/2;for(let i=-2;i<=2;i++)bx(g,silver,x,y+i*.077,z+.25,.38,.018,.025,false);bx(g,foundation,x,y-.36,z,1.02,.09,.5,false)}
function lowFence(g,w,d,front=true){for(let sg of [-1,1]){bx(g,foundation,sg*(w/2-.10),.23,0,.18,.46,d-.5);for(let z=-d/2+.8;z<d/2-.6;z+=2.6)bx(g,frameMat,sg*(w/2-.1),.73,z,.08,.92,.08);bx(g,frameMat,sg*(w/2-.10),1.05,0,.06,.06,d-1);bx(g,frameMat,sg*(w/2-.10),.60,0,.06,.055,d-1)}if(front){bx(g,foundation,-w*.32,.30,d/2-.1,w*.34,.60,.2);bx(g,frameMat,-w*.32,.68,d/2-.1,w*.34,.06,.14)}}
function rooftop(g,W,D,h,n){const units=Math.max(1,Math.min(5,Math.floor(W/5)));for(let i=0;i<units;i++){let x=-W*.37+i*W*.72/Math.max(1,units-1);bx(g,offWhite,x,h+.6,-D*.29,1.45,1.05,1.15);for(let j=0;j<2;j++){let f=mesh(cylGeo,frameMat,g,x-.37+j*.73,h+1.16,-D*.29,.52,.05,.52);}}bx(g,foundation,W*.11,h+1.3,D*.06,W*.23,2.6,D*.24);bx(g,asphalt,W*.11,h+2.64,D*.06,W*.25,.12,D*.26);beam(g,frameMat,[-W*.4,h+.66,-D*.4],[-W*.4,h+3.4,-D*.4],.08);beam(g,frameMat,[-W*.4-.55,h+2.9,-D*.4],[-W*.4+.55,h+2.9,-D*.4],.045)}
function makeLabel(text,bg='#15343a',fg='#fff',width=256){let c=document.createElement('canvas');c.width=width;c.height=65;let cx=c.getContext('2d');cx.fillStyle=bg;cx.fillRect(0,0,width,65);cx.fillStyle=fg;cx.font='bold 32px sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(text,width/2,33,width-12);let tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;return new T.MeshBasicMaterial({map:tx,side:T.DoubleSide})}
const labelMats={shop:makeLabel('さくらマート','#2a7180'),petshop:makeLabel('ペットハウス','#4b8069'),restaurant:makeLabel('食堂 さくら','#944b32'),contractor:makeLabel('桜川建設','#33435b'),police:makeLabel('警察署','#2f5472'),koban:makeLabel('交番','#2f5472'),fire:makeLabel('消防署','#a34333'),water:makeLabel('配水施設','#3b7b83'),sewage:makeLabel('下水処理場','#4c566a'),power:makeLabel('変電所','#857442')};
function sign(g,type,w,y,z){let m=labelMats[type];if(!m)return;let o=new T.Mesh(new T.PlaneGeometry(Math.min(w*.84,12),1.6),m);o.position.set(0,y,z+.02);g.add(o)}

const facadeMats=new Map(),houseModels=new Map(),newArchitecture=new Set();

function photoFacade(name,glazed=false){
 let key=name+glazed;if(facadeMats.has(key))return facadeMats.get(key);
 const tx=photo('models/facade-'+name+'.jpg',1);const m=new T.MeshStandardMaterial({map:tx,color:0xffffff,roughness:glazed?.34:.82,metalness:glazed?.30:.025,envMapIntensity:glazed?.83:.48});facadeMats.set(key,m);newArchitecture.add(m);return m;
}
const warmGlass=new Map();
function finishGlazing(){
 for(const [mat,glow] of warmGlass){mat.emissive.set(glow.color);mat.emissiveIntensity=weatherUniforms.dark.value*glow.strength;}
}
function warmWindow(mat,color,strength){warmGlass.set(mat,{color,strength});mat.emissive.set(color);mat.emissiveIntensity=weatherUniforms.dark.value*strength;}
windowVariants.forEach((m,i)=>warmWindow(m,i===4?0xffdfaa:0xe5c7a0,[.025,.34,.075,.02,.51][i]));
function facadePlane(g,name,w,h,x,y,z,angle,rx,ry,glazed=false){
 const geom=new T.PlaneGeometry(w,h);const uv=geom.attributes.uv;
 for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*rx,uv.getY(i)*ry);
 const ob=new T.Mesh(geom,photoFacade(name,glazed));ob.position.set(x,y,z);ob.rotation.y=angle;ob.receiveShadow=true;g.add(ob);return ob;
}
function facadeWrap(g,name,w,d,h,b,cx=0,cz=0,glazed=false){
 const rx=Math.max(1,Math.round(w/(glazed?10:7.4))),rz=Math.max(1,Math.round(d/(glazed?10:7.4))),ry=Math.max(.5,h/6.2);
 facadePlane(g,name,w,h,cx,b+h/2,cz+d/2+.014,0,rx,ry,glazed);
 facadePlane(g,name,w,h,cx,b+h/2,cz-d/2-.014,Math.PI,rx,ry,glazed);
 facadePlane(g,name,d,h,cx+w/2+.014,b+h/2,cz,Math.PI/2,rz,ry,glazed);
 facadePlane(g,name,d,h,cx-w/2-.014,b+h/2,cz,-Math.PI/2,rz,ry,glazed);
}
function streetFacing(o){if(Number.isFinite(o.facing769))return o.facing769;const foot=walkwayFacing759(o);if(foot!==null)return foot;let best=Infinity,angle=0;for(const r of roads.values()){const dx=r.x-o.x,dz=r.z-o.z,dis=Math.hypot(Math.max(0,Math.abs(dx)-o.w/2),Math.max(0,Math.abs(dz)-o.d/2));if(dis<best){best=dis;angle=Math.abs(dx)/(o.w||1)>Math.abs(dz)/(o.d||1)?Math.sign(dx)*Math.PI/2:(dz<0?Math.PI:0)}}return angle}
function houseAsset(g,o,W,D,floors,style,startIndex){
 const fallback=new T.Group();fallback.userData.noLotBatch=true;let old=g.children.slice(startIndex);for(const ch of old){g.remove(ch);fallback.add(ch)}g.add(fallback);
 const name='house-'+style+'-'+floors;let a=houseModels.get(name);
 function install(model){if(!g.parent)return;const root=model.clone(true),angle=streetFacing(o);root.rotation.y=angle;const side=Math.abs(Math.sin(angle))>.5;root.scale.set((side?D:W)/8.4,1,(side?W:D)/10.8);g.remove(fallback);g.add(root);renderer.shadowMap.needsUpdate=true;}
 if(!a){a={model:null,callbacks:[]};houseModels.set(name,a);loadModel('assets/models/'+name+'.glb',gltf=>{
   const model=gltf.scene;model.traverse(obj=>{if(!obj.isMesh)return;obj.castShadow=true;obj.receiveShadow=true;const mats=Array.isArray(obj.material)?obj.material:[obj.material];for(let m of mats){if(m.name==='Curtain'||m.name==='Window glass'||m.name==='Recessed glass'){m.map=photo('models/'+(m.name==='Curtain'?'curtain':m.name==='Recessed glass'?'blinds':'glass-reflection')+'.jpg');m.map.flipY=false;m.map.needsUpdate=true;m.color.set(0xd7dce0);m.roughness=.30;m.metalness=.26;m.envMapIntensity=1.1;if(m.name==='Curtain')warmWindow(m,0xf9d29b,.31);}if(m.map&&m.map.colorSpace===T.SRGBColorSpace)m.map.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());}});
   a.model=model;for(const cb of a.callbacks)applyAsset(()=>cb(model));a.callbacks=[];
 },()=>{a.callbacks=[]});}
 if(a.model){queueMicrotask(()=>install(a.model))}else a.callbacks.push(install);
}
const facadeConcrete=mat(0xceccc4,.84),facadeMetal=mat(0x9ba7ac,.43,.58),darkGlass=mat(0x4b6472,.26,.47),recessMat=mat(0x51595a,.85),roofMembrane=scanned('concrete_pavement',2,0x9faaa9,.88,.23);
function massFloor(g,w,d,y,cx=0,cz=0,th=.17,m=facadeConcrete){bx(g,m,cx,y,cz,w+.13,th,d+.13,false)}
const urbanTints=[mat(0x889194,.76),mat(0xada99b,.84),mat(0x767a75,.79),mat(0xc1b5a4,.83)];
const rooftopPanels=mat(0x293d52,.40,.26), roofGarden=mat(0x5b6f4c,.93);
const skylineGlass=[0x5a707d,0x647079,0x627e87,0x706f68].map((c,i)=>{
 const m=new T.MeshPhysicalMaterial({color:c,roughness:.26,metalness:.28,clearcoat:.78,clearcoatRoughness:.14,envMapIntensity:1.05});
 m.customProgramCacheKey=()=> 'machikei520-skyline-'+i;
 m.onBeforeCompile=shader=>{
  shader.uniforms.towerNight=weatherUniforms.dark;
  shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vTowerUV; varying vec3 vTowerPos;')
   .replace('#include <project_vertex>',`#include <project_vertex>
   vTowerUV=uv;vTowerPos=(modelMatrix*vec4(transformed,1.)).xyz;`);
  shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>
   varying vec2 vTowerUV;varying vec3 vTowerPos;uniform float towerNight;
   float towerRand(vec3 p){
    p=fract(p*.1031);p+=dot(p,p.yzx+31.32);return fract((p.x+p.y)*p.z);
   }`).replace('#include <color_fragment>',`#include <color_fragment>
   vec2 cell=fract(vTowerUV);
   vec2 halfWindow=abs(cell-.5);
   float tame=smoothstep(.17,.84,cell.y);
   float pane=(1.-smoothstep(.377,.414,halfWindow.x))*(1.-smoothstep(.358,.406,halfWindow.y));
   float tier=towerRand(vec3(floor(vTowerUV),floor(vTowerPos.x*.054+vTowerPos.z*.033)));
   float reveal=(1.-smoothstep(.288,.365,halfWindow.x))*.42+.58;
   vec3 paneColor=mix(vec3(.29,.35,.39),vec3(.72,.87,1.15),tame);
   paneColor*=reveal*(.79+tier*.44);
   vec3 mullion=vec3(${i%2?'1.35,1.30,1.19':'1.14,1.23,1.25'});
   diffuseColor.rgb*=mix(mullion,paneColor,pane);
  `).replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
   float towerOccupied=smoothstep(.67,.78,tier);
   float floorLine=smoothstep(.11,.40,cell.y)*(1.-smoothstep(.80,.94,cell.y));
   vec3 amber=mix(vec3(.57,.70,.99),vec3(1.,.83,.61),fract(tier*13.72));
   totalEmissiveRadiance+=amber*towerOccupied*pane*floorLine*towerNight*.40;
  `);
 };
 return m;
});
function towerWrap(g,w,d,hh,y,cx,cz,style,levels){
 const mw=Math.max(2,Math.round(w/(style%2?3.3:2.64))),md=Math.max(2,Math.round(d/3.3));
 for(const [width,x,z,rot,N] of [[w,cx,cz+d/2+.019,0,mw],[w,cx,cz-d/2-.019,Math.PI,mw],[d,cx+w/2+.019,cz,Math.PI/2,md],[d,cx-w/2-.019,cz,-Math.PI/2,md]]){
  const geo=new T.PlaneGeometry(width,hh),uv=geo.attributes.uv;
  for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*N,uv.getY(i)*levels);
  const face=new T.Mesh(geo,skylineGlass[style]);face.position.set(x,y+hh/2,z);face.rotation.y=rot;face.receiveShadow=true;g.add(face);
 }
}
function skylineDetails(g,o,w,d,h,style){
 const guard=urbanTints[style], rim=.13;
 bx(g,roofMembrane,0,h+.07,0,w,.14,d,false);
 for(const sg of [-1,1]){
  bx(g,guard,sg*(w/2-rim/2),h+.34,0,rim,.53,d);
  bx(g,guard,0,h+.34,sg*(d/2-rim/2),w-rim*2,.53,rim);
 }
 const roofX=w*.23,roofZ=-d*.22;
 if(o.type==='office'&&w>=8&&d>=8){
  for(const k of [-1,0,1]){
   const xx=w*.19*k, zz=-d*.19;
   bx(g,solarGrid,xx,h+.23,zz,.92,.23,1.25,false);
   bx(g,slateSolar,xx,h+.365,zz,.89,.055,1.22,false);
  }
 }
 if(o.type==='tower'&&w>=9&&d>=9){
  bx(g,slateSolar,-w*.17,h+1.27,-d*.23,w*.20,2.41,d*.16);
  bx(g,localLamp,-w*.17,h+2.52,-d*.23,.12,.13,.12,false);
  bx(g,silver,-w*.17,h+3.09,-d*.23,.07,1.1,.073,false);
  bx(g,silver,-w*.17,h+3.52,-d*.23,.72,.07,.07,false);
 }
 bx(g,guard,roofX,h+1.3,roofZ,w*.26,2.6,d*.30);
 bx(g,roofMembrane,roofX,h+2.66,roofZ,w*.27,.12,d*.31,false);
 for(let i=0;i<Math.min(6,Math.max(1,Math.floor(w*.23)));i++){
  const x=-w*.37+i*1.24;let p=bx(g,rooftopPanels,x,h+.47,d*.20,1.13,.095,Math.min(1.65,d*.24),false);p.rotation.x=-.28;
  bx(g,frameMat,x,h+.22,d*.25,.94,.39,.1,false);
 }
 if(style%2===0&&d>=9){
  bx(g,guard,0,h+.18,d*.37,w*.63,.32,d*.16,false);
  bx(g,roofGarden,0,h+.38,d*.37,w*.61,.11,d*.145,false);
  for(let i=0;i<4;i++)hedge(g,(i-1.5)*w*.143,d*.37,w*.10,Math.min(1.3,d*.12),.58).position.y=h+.65;
 }
}

// Tower footprints retain their painted lot; all setbacks and furniture are internal.
const skylineFrames=[mat(0xa4afb0,.46,.40),mat(0x898475,.52,.19),mat(0x536367,.42,.42),mat(0xa5aeb6,.45,.38)];
const skylineStone=mat(0xbbbab1,.92);
scannedSurface(skylineStone,'concrete_wall_001',2,.38,.22);
function skylineCorners(W,D,c=0){
 let x=W/2,z=D/2;
 return c>0?[[-x+c,z],[x-c,z],[x,z-c],[x,-z+c],[x-c,-z],[-x+c,-z],[-x,-z+c],[-x,z-c]]:[[-x,z],[x,z],[x,-z],[-x,-z]];
}
function skylineSlab(g,ring,X,Z,y,height,material){
 const path=new T.Shape();
 ring.forEach(([x,z],n)=>n?path.lineTo(x,-z):path.moveTo(x,-z));path.closePath();
 const ob=new T.Mesh(new T.ExtrudeGeometry(path,{depth:height,bevelEnabled:false,steps:1}),material);
 ob.rotation.x=-Math.PI/2;ob.position.set(X,y,Z);ob.castShadow=true;ob.receiveShadow=true;g.add(ob);
}
function skylineFace(g,a,b,X,Z,y,H,style,levels,frame,podium=false){
 const dx=b[0]-a[0],dz=b[1]-a[1],width=Math.hypot(dx,dz),angle=Math.atan2(-dz,dx);
 const side=localBoxGroup(g,X+(a[0]+b[0])/2,Z+(a[1]+b[1])/2,angle);
 const bays=Math.max(1,Math.round(width/(podium?3.65:[2.25,2.83,3.16,2.72][style]))),pitch=width/bays;
 const rect=new T.PlaneGeometry(width-.045,H-.06),uv=rect.attributes.uv;
 for(let k=0;k<uv.count;k++)uv.setXY(k,uv.getX(k)*bays,uv.getY(k)*levels);
 const face=new T.Mesh(rect,skylineGlass[style]);face.position.set(0,y+H*.5,-.14);face.receiveShadow=true;side.add(face);
 const rib=podium?.31:style===1?.32:style===2?.24:.13;
 for(let k=0;k<=bays;k++){
  const at=Math.max(-width/2+rib*.56,Math.min(width/2-rib*.56,(-.5+k/bays)*width));
  bx(side,frame,at,y+H*.5,-.077,rib,H,podium?.39:.26,false);
 }
 const band=podium?.41:style===2?.38:style===3?.27:.13;
 for(let k=0;k<=levels;k++){
  if(!podium&&style===1&&k%2&&k!==levels)continue;
  const at=y+Math.max(band/2,Math.min(H-band/2,(k/levels)*H));
  bx(side,frame,0,at,-.076,width-.028,band,.27,false);
 }
 if(podium&&angle===0&&width>5){
  const canopy=Math.min(5,width*.48);
  bx(side,skylineStone,0,y+.13,-.036,canopy,.24,.38,false);
  bx(side,frame,0,y+2.83,.052,canopy,.18,.45,false);
  bx(side,silver,0,y+2.71,.246,canopy,.065,.065,false);
  for(const x of [-canopy*.46,canopy*.46])bx(side,frame,x,y+1.42,.14,.13,2.7,.13,false);
  bx(side,darkGlass,-.51,y+1.37,.044,.98,2.36,.064,false);
  bx(side,darkGlass,.51,y+1.37,.044,.98,2.36,.064,false);
  bx(side,silver,0,y+1.37,.095,.047,2.4,.045,false);
 }
 batch(side);
}
function skylineEnvelope(g,o,w,d,floors){
 const isLegacy=g.userData.id!==undefined,look=isLegacy?streetFacing(o):0;
 g=localBoxGroup(g,0,0,0);

 const tower=o.type==='tower',style=Math.abs(o.id)%4,frame=skylineFrames[style],h=floors*3.1;
 const plinth=.18,base=Math.min(floors,tower?(floors>=15?3:2):1),podiumH=base*3.1;
 const W=w-.32,D=d-.32,C=Math.min(W,D)*(style===0?.085:style===2?.116:.036);
 const roof=(W,D,C,X,Z,H)=>{
  const ring=skylineCorners(W,D,C);skylineSlab(g,ring,X,Z,H-.13,.18,roofMembrane);
  for(let k=0;k<ring.length;k++){
   const a=ring[k],b=ring[(k+1)%ring.length];
   beam(g,frame,[X+a[0]*.986,H+.29,Z+a[1]*.986],[X+b[0]*.986,H+.29,Z+b[1]*.986],.15);
  }
 };
 const segment=(W,D,C,X,Z,ground,levels,podium=false)=>{
  if(levels<=0)return;
  const H=levels*3.1,outer=skylineCorners(W,D,C);
  skylineSlab(g,skylineCorners(W-.58,D-.58,Math.max(0,C-.07)),X,Z,ground,H,podium?skylineStone:recessMat);
  for(let k=0;k<outer.length;k++)skylineFace(g,outer[k],outer[(k+1)%outer.length],X,Z,ground,H,style,levels,frame,podium);
  roof(W,D,C,X,Z,ground+H);
 };
 skylineSlab(g,skylineCorners(W+.18,D+.18,C),0,0,0,plinth,skylineStone);
 segment(W,D,C,0,0,0,base,true);
 if(floors===base){roofService(W,D,0,0,h);return;}
 const r=floors-base,upperW=W*(tower?[.83,.67,.76,.88][style]:[.89,.95,.84,.91][style]),upperD=D*(tower?[.76,.84,.78,.66][style]:[.89,.88,.92,.83][style]);
 const offX=W*(style===1?.093:style===2?-.04:0),offZ=D*(style===3?-.135:style===0?.045:0);
 const cap=tower&&r>7?Math.min(7,Math.max(2,Math.floor(r*[.25,.28,.32,.19][style]))):(!tower&&r>5&&style%2===0?1:0);
 segment(upperW,upperD,C*.86,offX,offZ,podiumH,r-cap);
 let crownW=upperW,crownD=upperD,crownX=offX,crownZ=offZ;
 if(cap){
  crownW=upperW*[.78,.65,.88,.56][style];crownD=upperD*[.76,.84,.63,.90][style];
  crownX+=upperW*(style===1?-.11:style===3?.14:0);
  crownZ+=upperD*(style===0?-.09:style===2?.12:0);
  segment(crownW,crownD,C*.6,crownX,crownZ,h-cap*3.1,cap);
  if(W>=10&&D>=10){
   const rw=upperW*.41,rz=offZ-upperD*.37, ry=h-cap*3.1;
   bx(g,skylineStone,offX,ry+.19,rz,rw,.27,upperD*.12,false);
   bx(g,roofGarden,offX,ry+.354,rz,rw-.13,.085,upperD*.10,false);
   if(upperD>8)hedge(g,offX,rz,rw*.75,.75,.56).position.y=ry+.62;
  }
 }
 roofService(crownW,crownD,crownX,crownZ,h);
 batch(g);
 function roofService(W,D,X,Z,H){
  const large=tower&&floors>=8, enclosureW=W*(large?.54:.32),enclosureD=D*(large?.42:.26),top=large?Math.min(4.2,Math.max(1.9,D*.19)):1.72;
  const px=X-W*.106,pz=Z-D*.12;const roofKit=localBoxGroup(g,X,Z+D*.074,0);rooftopHardware(roofKit,o,W*.72,D*.63,H+.20,"tower");
  bx(g,frame,px,H+top*.48,pz,enclosureW,top,enclosureD);
  bx(g,roofMembrane,px,H+top+.075,pz,enclosureW+.17,.15,enclosureD+.18,false);
  const count=Math.min(8,Math.max(2,Math.floor(enclosureW/.65)));
  for(let k=0;k<count;k++)bx(g,recessMat,px+(k/(count-1)-.5)*enclosureW*.81,H+top*.56,pz+enclosureD*.5,.095,top*.49,.08,false);
  if(large&&style===3){
   const mastX=X+W*.13,mastZ=Z-D*.047,head=H+top+Math.min(11,Math.max(3,w*.35));
   beam(g,frame,[mastX,H+.04,mastZ],[mastX,head,mastZ],.17);
   beam(g,frame,[mastX-.75,head-1.4,mastZ],[mastX+.75,head-1.4,mastZ],.09);
   bx(g,localLamp,mastX,head,mastZ,.15,.17,.15,false);
  }
  if(W>5&&D>5)for(let t=0;t<Math.min(4,Math.floor(W*.25));t++){
   const xx=X-W*.29+t*Math.min(1.22,W*.135),zz=Z+D*.26;
   bx(g,frame,xx,H+.36,zz,.81,.53,.87,false);
   mesh(cylGeo,recessMat,g,xx,H+.635,zz,.52,.025,.52,false);
  }
 }
}
function highrise(g,o,W,D,n){
 if(['office','tower'].includes(o.type)&&W>8&&D>8){skylineEnvelope(g,o,W,D,o.floors||defaultFloors[o.type]);return;}
 const type=o.type,floors=Math.max(1,o.floors||defaultFloors[type]),h=floors*3.1,glazed=type==='office'||type==='tower',name=glazed?(n%2?'office-light':'office-dark'):(n%2?'apartment-modern':'apartment-older');
 let podiumFloors=type==='tower'?Math.min(4,Math.max(1,Math.floor(floors*.18))):Math.min(floors,1),baseH=podiumFloors*3.1;
 bx(g,facadeConcrete,0,baseH/2,0,W,baseH,D);facadeWrap(g,glazed?'retail':'civic',W,D,baseH,0,0,0,false);
 massFloor(g,W+.18,D+.18,baseH+.06);
 if(floors>podiumFloors){
   let w=type==='tower'?W*.82:W,d=type==='tower'?D*.80:D,rest=floors-podiumFloors,section=type==='tower'&&rest>10?Math.floor(rest*.72):rest;
   function sectionBody(b,count,w,d,cx,cz){
    let hh=count*3.1;bx(g,glazed?darkGlass:facadeConcrete,cx,b+hh/2,cz,w,hh,d);facadeWrap(g,name,w,d,hh,b,cx,cz,glazed);
    if(glazed){
     for(let f=0;f<=count;f++){let y=b+f*3.1;for(let sg of [-1,1]){bx(g,facadeMetal,cx,y,cz+sg*d/2,w+.05,.115,.115,false);bx(g,facadeMetal,cx+sg*w/2,y,cz,.115,.115,d+.05,false)}}
     let nx=Math.max(2,Math.round(w/3.1)),nz=Math.max(2,Math.round(d/3.1));for(let i=0;i<=nx;i++)for(let sg of [-1,1])bx(g,facadeMetal,cx-w/2+w*i/nx,b+hh/2,cz+sg*(d/2+.04),.075,hh,.125,false);for(let i=0;i<=nz;i++)for(let sg of [-1,1])bx(g,facadeMetal,cx+sg*(w/2+.04),b+hh/2,cz-d/2+d*i/nz,.125,hh,.075,false);
     for(let sx of [-1,1])for(let sz of [-1,1])bx(g,facadeConcrete,cx+sx*(w/2-.12),b+hh/2,cz+sz*(d/2-.12),.26,hh,.26,false);
    }else{
     for(let f=0;f<count;f++){let y=b+f*3.1+.15;for(let sg of [-1,1]){
      let seg=Math.max(2,Math.round(w/5.2));for(let i=0;i<seg;i++){let bw=w/seg-.15,x=cx-w/2+(i+.5)*w/seg;bx(g,facadeConcrete,x,y,cz+sg*(d/2+.68),bw,.23,1.35,false);bx(g,facadeMetal,x,y+1.0,cz+sg*(d/2+1.30),bw,.075,.07,false);
      for(let k=0;k<5;k++)bx(g,facadeMetal,x-bw/2+bw*k/4,y+.57,cz+sg*(d/2+1.30),.045,.89,.065,false);
      bx(g,facadeConcrete,x+bw*.44,y+.55,cz+sg*(d/2+.63),.11,.95,1.19,false);if((f+i+n)%3===0)acUnit(g,x-bw*.30,cz+sg*(d/2+.45),y+.40);
     }}}
    }
    massFloor(g,w,d,b+hh,cx,cz,.22,roofMembrane);return b+hh;
   }
   let top=sectionBody(baseH,section,w,d,0,0),upperW=w,upperD=d;
   if(rest>section){upperW=w*.83;upperD=d*.83;top=sectionBody(top,rest-section,upperW,upperD,0,0);for(const sg of [-1,1])bx(g,facadeConcrete,sg*(w/2-.15),baseH+section*3.1+.45,0,.18,.9,d)}
   for(const sg of [-1,1]){bx(g,facadeConcrete,sg*(upperW/2-.10),top+.48,0,.19,.84,upperD);bx(g,facadeConcrete,0,top+.48,sg*(upperD/2-.10),upperW,.84,.19)}
   rooftop(g,upperW,upperD,top,n);
   if(type==='tower'){bx(g,facadeConcrete,0,top+1.7,0,upperW*.57,3.0,upperD*.51);facadeWrap(g,'office-dark',upperW*.57,upperD*.51,3,top+.2,0,0,true);bx(g,roofMembrane,0,top+3.27,0,upperW*.59,.22,upperD*.53)}
 }else rooftop(g,W,D,h,n);
 const entryW=Math.min(W*.62,11);bx(g,frameMat,0,1.55,D/2+.10,entryW,2.95,.15);facadePlane(g,'retail',entryW,2.84,0,1.55,D/2+.185,0,1,1,false);bx(g,facadeMetal,0,3.10,D/2+.85,entryW+1,.18,1.65);
 for(let sx of [-1,1])bx(g,facadeMetal,sx*(entryW*.46),1.55,D/2+1.5,.13,3.10,.13);
 for(let sg of [-1,1])if(o.w-W>3){tree(g,sg*o.w*.42,-o.d*.38,.68);hedge(g,sg*o.w*.42,-o.d*.12,.78,o.d*.28,.65)}
}

// New construction uses the painted 1m land-use mask, never the old automatic setback.
function gridFace(g,p,e,y,h,materialName,glazed=false){
 const along=e.axis==='z',len=e.length,x=along?e.start+len/2-p.w/2:e.line-p.w/2+e.side*.006,z=along?e.line-p.d/2+e.side*.006:e.start+len/2-p.d/2,angle=along?(e.side===1?0:Math.PI):e.side*Math.PI/2;
 facadePlane(g,materialName,len,h,x,y+h/2,z,angle,Math.max(1,Math.round(len/(glazed?8.4:6.5))),Math.max(.5,h/6.2),glazed);
 return {x,z,len,along,angle};
}
function flatPlanRoof(g,p,rects,edges,h,n){
 for(const r of rects){let x=r.x+r.w/2-p.w/2,z=r.z+r.d/2-p.d/2;bx(g,roofMembrane,x,h+.09,z,r.w,.18,r.d,false);}
 // A parapet follows the inside of the footprint. No roof or balcony overhang enters other cells.
 for(const e of edges){let along=e.axis==='z',x=along?e.start+e.length/2-p.w/2:e.line-p.w/2-e.side*.07,z=along?e.line-p.d/2-e.side*.07:e.start+e.length/2-p.d/2;bx(g,facadeConcrete,x,h+.28,z,along?e.length:.14,.42,along?.14:e.length)}
 for(let i=0;i<rects.length;i++){const r=rects[i];if(r.w<5||r.d<5)continue;const x=r.x+r.w/2-p.w/2,z=r.z+r.d/2-p.d/2;bx(g,foundation,x,h+.68,z,Math.min(1.7,r.w*.22),1.04,Math.min(1.3,r.d*.22));mesh(cylGeo,frameMat,g,x,h+1.23,z,.42,.06,.42);}
}
function exactGable(g,p,b,h,n){
 const W=b.w,D=b.d,ox=b.x+W/2-p.w/2,oz=b.z+D/2-p.d/2,grp=new T.Group();grp.position.set(ox,0,oz);g.add(grp);
 const x=W/2,z=D/2,hi=Math.min(3.0,Math.min(W,D)*.26),m=roofm(n),wall=wallMats[n%6];
 // A roof of precisely the same projected perimeter as the painted rectangle.
 const longZ=D>=W,ex=longZ?x:z,ez=longZ?z:x;
 if(!longZ)grp.rotation.y=Math.PI/2;
 polygon(grp,[[-ex,h,-ez],[-ex,h,ez],[0,h+hi,ez],[0,h+hi,-ez]],[[0,0],[0,ez*2],[ex,ez*2],[ex,0]],m);
 polygon(grp,[[ex,h,ez],[ex,h,-ez],[0,h+hi,-ez],[0,h+hi,ez]],[[0,0],[0,ez*2],[ex,ez*2],[ex,0]],m);
 const endWall=wall.clone();endWall.side=T.DoubleSide;
 for(const s of [-1,1])polygon(grp,[[-ex,h,s*ez],[ex,h,s*ez],[0,h+hi,s*ez]],[[0,0],[1,0],[.5,1]],endWall);
 beam(grp,m,[0,h+hi+.015,-ez+.06],[0,h+hi+.015,ez-.06],.12);
}

// Model detail only: no new stalls, road links, entries, or collision boundaries.
const parkFrame=mat(0x52626a,.57,.24),parkEdge=mat(0xa9afb0,.85),
  parkConcrete=mat(0x929797,.92),parkYellow=mat(0xd0a04f,.72),
  parkRubber=mat(0x292d30,.87),parkLamp=mat(0xe4edf1,.44),parkSeam=mat(0x575c5d,.91);
warmWindow(parkLamp,0xe4f3ff,.88);
const parkSignFace=makeLabel('P','#254c66','#ffffff',128);
const parkDeckFaces=Array.from({length:12},(_,i)=>makeLabel(i===0?'1F  P':(i+1)+'F','#3c5862','#f6f4e8',160));
const parkWear=new T.MeshBasicMaterial({map:softDecal(),color:0x685f52,transparent:true,opacity:.11,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-.25});
const parkWearGeom=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2);
function parkPlate(g,x,y,z,w,h,rot,face){
 const o=new T.Mesh(new T.PlaneGeometry(w,h),face);o.position.set(x,y,z);o.rotation.y=rot;g.add(o);
}
const parkingNumbers877=new T.MeshBasicMaterial({map:(()=>{const c=document.createElement('canvas');c.width=c.height=512;const ctx=c.getContext('2d');ctx.font='bold 32px Arial';ctx.fillStyle='#edece4';ctx.textAlign='center';ctx.textBaseline='middle';for(let i=0;i<64;i++)ctx.fillText(String(i+1).padStart(2,'0'),(i%8+.5)*64,(Math.floor(i/8)+.5)*64);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t})(),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1});
const parkingNumberGeo877=Array.from({length:64},(_,i)=>{const g=new T.PlaneGeometry(.76,.76).rotateX(-Math.PI/2),u=g.attributes.uv;for(let j=0;j<u.count;j++)u.setXY(j,(i%8+u.getX(j))/8,(7-Math.floor(i/8)+u.getY(j))/8);return g});
const parkingArrowGeo877=(()=>{const q=new T.Shape();q.moveTo(-.14,-1.1);q.lineTo(.14,-1.1);q.lineTo(.14,.26);q.lineTo(.48,.26);q.lineTo(0,1.1);q.lineTo(-.48,.26);q.lineTo(-.14,.26);q.closePath();return new T.ShapeGeometry(q).rotateX(Math.PI/2)})();
const parkingArrowMat877=new T.MeshBasicMaterial({color:0xe8e6db,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1});
function parkingPaintDetail(g,spot,W,D,alt,layout=null,i=0){
 const q=layout?bayPaint877(layout,spot):null;
 const x=spot.x-W/2,z=spot.z-D/2,L=spot.angle?spot.w:spot.d;
 const toward=q?[-q.dx,-q.dz]:spot.angle?[1,0]:[0,1];
 for(const lane of [-1,1]){
  const ax=x+toward[0]*(L*.29)+toward[1]*lane*.41;
  const az=z+toward[1]*(L*.29)+toward[0]*lane*.41;
  const paint=alt?parkEdge:parkYellow;
  bx(g,paint,ax,.161,az,spot.angle?.075:.48,.006,spot.angle?.48:.075,false);
 }
 if(q&&i<64){const num=new T.Mesh(parkingNumberGeo877[i],parkingNumbers877);num.position.set(q.number.x-W/2,.167,q.number.z-D/2);num.rotation.y=q.number.angle;g.add(num);}
 if(alt)return;
 const wear=new T.Mesh(parkWearGeom,parkWear);
 wear.position.set(x+toward[0]*.27,.155,z+toward[1]*.27);
 wear.scale.set(spot.angle?1.66:1.03,1,spot.angle?1.03:1.66);
 g.add(wear);
}
function surfaceParkingDetail(g,o,p){
 const stalls=parkingSpots(p);
 for(let i=0;i<Math.min(68,stalls.length);i++)parkingPaintDetail(g,stalls[i],p.w,p.d,i%2!==0||i>=24,p,i);
 for(const q of lanePaint877(p,stalls)){const m=new T.Mesh(parkingArrowGeo877,parkingArrowMat877);m.position.set(q.x-p.w/2,.170,q.z-p.d/2);m.rotation.y=q.angle;g.add(m);}
 const angle=streetFacing(o),sx=Math.round(Math.sin(angle)),sz=Math.round(Math.cos(angle));
 // The sign and bollards sit in an existing edge green square, never a stall or drive aisle.
 const r=rectangles(p,'G').filter(r=>r.w>=1&&r.d>=1).sort((a,b)=>{
  const score=q=>(q.x+q.w/2-p.w/2)*sx+(q.z+q.d/2-p.d/2)*sz;
  return score(b)-score(a);
 })[0];
 if(r){
  const x=r.x+r.w/2-p.w/2,z=r.z+r.d/2-p.d/2;
  const xx=x+sx*(r.w/2-.51),zz=z+sz*(r.d/2-.51);
  bx(g,parkFrame,xx,1.115,zz,.086,2.08,.086,false);
  bx(g,parkEdge,xx,2.128,zz,sz?.58:.13,.51,sz?.13:.58,false);
  parkPlate(g,xx+sx*.074,2.13,zz+sz*.074,.49,.42,angle,parkSignFace);
  bx(g,parkConcrete,xx,.184,zz,.32,.145,.32,false);
 }else if(stalls.length){
  const q=stalls[0],o=new T.Mesh(new T.PlaneGeometry(.72,.72),parkSignFace);
  const x=q.x-p.w/2,z=q.z-p.d/2;
  o.position.set(x,.164,z);o.rotation.x=-Math.PI/2;
  g.add(o);
 }
}
function garageVisual(o,g){
 const p=o.layout,turn=p.garageTurn||0,sideways=turn%2===1,w=sideways?p.d:p.w,d=sideways?p.w:p.d;
 const deckW=w-GARAGE_RAMP_W+DECK_LANE,deckX=(deckW-w)/2,rampX=w/2-1.5,h=GARAGE_FLOOR_H,floors=garageFloors(o.floors);
 const shell=new T.Group();shell.rotation.y=-turn*Math.PI/2;g.add(shell);
 const marking=garageMarks(w,d,p);
 const modeled=garageActiveFloors(floors,marking.length);
 for(let level=0;level<modeled;level++){
  const y=level*h+.155;
  if(level){
   if(level>=12){
    bx(shell,foundation,deckX,y-.19,0,deckW,.33,d);
    bx(shell,asphalt,deckX,y-.023,0,deckW,.046,d,false);
    for(const side of [-1,1])bx(shell,parkFrame,deckX,y+.62,side*(d/2-.1),deckW,.11,.12,false);
   }else{
   bx(shell,foundation,deckX,y-.19,0,deckW,.33,d);
   bx(shell,asphalt,deckX,y-.023,0,deckW,.046,d,false);
   for(const side of [-1,1]){
    const z=side*(d/2-.101),rot=side>0?0:Math.PI;
    bx(shell,parkEdge,deckX,y-.172,z,deckW,.29,.152,true);
    bx(shell,parkFrame,deckX,y-.296,z,deckW,.061,.194,false);
    if(level<12)parkPlate(shell,-w/2+.66,y-.17,z+side*.087,.86,.224,rot,parkDeckFaces[level]);
    // Open rails and vertical grilles sit on the existing segment.
    bx(shell,parkFrame,deckX,y+.86,z,deckW,.093,.112,false);
    bx(shell,parkEdge,deckX,y+.13,z,deckW,.24,.123,false);
    for(let x=-w/2+.27;x< w/2-GARAGE_RAMP_W-.19;x+=.91)bx(shell,parkFrame,x,y+.479,z,.058,.70,.076,false);
   }
   const x=-w/2+.092;
   bx(shell,parkEdge,x,y-.17,0,.158,.287,d,true);
   bx(shell,parkFrame,x,y+.86,0,.11,.093,d,false);
   for(let z=-d/2+.28;z<d/2-.20;z+=1.11)bx(shell,parkFrame,x,y+.479,z,.077,.70,.058,false);
   }
  }
  for(const z of [-d/2+.2,d/2-.2])bx(shell,frameMat,deckX,y+.64,z,deckW,.13,.17,false);
  bx(shell,frameMat,-w/2+.19,y+.64,0,.16,.13,d,false);
  for(const z of [-d/2+1,0,d/2-1])for(const x of [-w/2+.24,w/2-GARAGE_RAMP_W-.24]){
   if(level<floors-1)bx(shell,foundation,x,y+h/2,z,.42,h,.42);
   bx(shell,silver,x,y+.46,z,.12,.92,.12,false);
   bx(shell,parkYellow,x,y+.58,z,.455,.24,.455,false);
   bx(shell,parkRubber,x,y+.26,z,.463,.35,.463,false);
  }
  if(level&&level<12)for(const spot of marking){
   const x=spot.x-w/2,z=spot.z-d/2;
   if(spot.x<7||spot.z<6)bx(shell,parkSeam,x,y+.007,z,spot.angle?1.12:.56,.008,spot.angle?.56:1.12,false);
   if(!spot.angle)for(const s of [-1,1])bx(shell,white,x+s*(spot.w/2-.045),y+.009,z,.09,.014,spot.d-.15,false);
   else for(const s of [-1,1])bx(shell,white,x,y+.009,z+s*(spot.d/2-.045),spot.w-.15,.014,.09,false);
  }
  if(level<modeled-1){
   const run=d-2*RAMP_LANDING,dir=level%2===0?1:-1;
   const ramp=bx(shell,foundation,rampX,y+h/2-.16,0,RAMP_LANE-.10,.30,Math.hypot(run,h));ramp.rotation.x=dir*Math.atan2(h,run);
   const surface=bx(shell,parkConcrete,rampX,y+h/2+.001,0,RAMP_LANE-.12,.020,Math.hypot(run,h)-.032,false);
   surface.rotation.x=ramp.rotation.x;
   const theta=ramp.rotation.x;
   for(const side of [-1,1]){
    const seam=bx(shell,parkSeam,rampX+side*(RAMP_LANE/2-.17),y+h/2+.015,0,.064,.010,Math.hypot(run,h)-.080,false);
    seam.rotation.x=theta;
   }
   for(const z of [-d*.27,0,d*.27]){
    bx(shell,parkFrame,deckX,y+h-.402,z,Math.min(3.4,deckW*.28),.089,.154,false);
    bx(shell,parkLamp,deckX,y+h-.454,z,Math.min(3.05,deckW*.25),.025,.10,false);
   }
   for(const s of [-1,1]){
    const rail=bx(shell,frameMat,rampX+s*(RAMP_LANE/2-.13),y+h/2+.4,0,.14,.14,Math.hypot(run,h),false);rail.rotation.x=ramp.rotation.x;
   }
   for(const sign of [-1,1]){
    const top=sign===-dir?h:0,z=sign*(d/2-RAMP_LANDING/2);
    bx(shell,foundation,rampX,y+top-.155,z,RAMP_LANE-.10,.30,RAMP_LANDING);
    for(const side of [-1,1])bx(shell,parkYellow,rampX+side*(RAMP_LANE/2-.18),y+top-.001,z,.082,.012,RAMP_LANDING-.22,false);
   }
  }
 }
 if(floors>modeled){
  const y=modeled*h,upper=(floors-modeled)*h,rects=[{x:0,z:0,w,d}];
  const p2={w,d},edges=[{axis:'z',line:0,side:-1,start:0,length:w},{axis:'z',line:d,side:1,start:0,length:w},{axis:'x',line:0,side:-1,start:0,length:d},{axis:'x',line:w,side:1,start:0,length:d}];
  const upperDeck=new T.Group();upperDeck.position.y=y;shell.add(upperDeck);
  stackedLot751(upperDeck,o,p2,edges,rects,upper,h);
 }
 batch(shell);
}

// Street-facing details use shared primitives and palettes rather than new downloads.
const marketBand={shop:mat(0x276a62,.53),petshop:mat(0x4e7778,.54),restaurant:mat(0x8a4437,.58)};
const awningWhite=mat(0xf0e5cb,.64),kioskCasing=mat(0xede5d6,.58),marketInside=mat(0xb2a695,.78),marketPanel=mat(0x2d3739,.69),entryMat=mat(0x626c6d,.71);
const shelfPaint=[0xab614a,0xe6ce78,0x5c8e82,0xbec4b8,0x735f87].map(c=>mat(c,.7));
const clearShopGlass=new T.MeshPhysicalMaterial({color:0x9cb9c3,roughness:.18,metalness:.09,clearcoat:.7,transparent:true,opacity:.29,depthWrite:false,envMapIntensity:1.07});
const localLamp=new T.MeshStandardMaterial({color:0xf1dfb4,emissiveIntensity:0,roughness:.62});
warmWindow(localLamp,0xffd490,.83);
const balconyMat=mat(0x778485,.69,.12),balconyGlass=new T.MeshPhysicalMaterial({color:0x89a7aa,roughness:.29,metalness:.16,transparent:true,opacity:.59,depthWrite:false});
const plantBed=mat(0x736859,.93),plantTrim=mat(0xac9c83,.79);
const cycleMarks=mat(0x83928d,.57,.29);
const slateSolar=mat(0x243756,.34,.35),solarGrid=mat(0x788996,.61,.35);
const noticeRed=mat(0xa54430,.69),noticeWhite=mat(0xddd5bf,.73),noticeBlue=mat(0x536b7f,.74);
const eaveCasing=mat(0x3f4548,.78),brickPaver=mat(0x9f987f,.87),stoneWet=mat(0x989991,.91);
surfaceDetail(brickPaver,'sidewalk');surfaceDetail(stoneWet,'sidewalk');
const entryPebble=customMat('garden-gravel',2,0xbab9a9,.96,.37);
function solarModule(g,x,y,z,width=1.05,deep=1.62,slope=-.22){
 const panel=new T.Group();panel.position.set(x,y,z);panel.rotation.x=slope;g.add(panel);
 bx(panel,solarGrid,0,0,0,width,.065,deep,false);bx(panel,slateSolar,0,.039,0,width-.059,.02,deep-.057,false);
 for(let i=-1;i<=1;i++)bx(panel,solarGrid,i*width*.245,.052,0,.009,.010,deep-.066,false);
 for(let i=-2;i<=2;i++)bx(panel,solarGrid,0,.053,i*deep*.17,width-.071,.008,.010,false);
 batch(panel);
}
function facadeProps(g,x,z,height,dir){
 const h=height??0,root=localBoxGroup(g,x,z,dir);
 bx(root,eaveCasing,0,h+.48,0,.055,.76,.07,false);
 bx(root,noticeBlue,0,h+.84,0,.25,.23,.104,false);
 bx(root,noticeWhite,0,h+.859,.058,.17,.017,.008,false);
 bx(root,noticeWhite,0,h+.815,.058,.1,.017,.008,false);
}
function residentialFrontage(g,o,w,d,W,D){
 const a=streetFacing(o),rot=Math.abs(Math.sin(a))>.5;
 const width=rot?d:w,depth=rot?w:d,wd=rot?D:W,dd=rot?W:D;
 const setback=(depth-dd)/2;
 if(setback<1.0||width<6)return;
 const root=localBoxGroup(g,0,0,a),front=dd/2;
 const pathX=wd*.21;
 bx(root,entryPebble,pathX,.141,front+setback*.50,1.59,.035,setback-.13,false);
 bx(root,brickPaver,pathX,.167,front+setback*.49,1.08,.036,setback-.18,false);
 for(const offset of [-.63,.63])bx(root,stoneWet,pathX+offset,.175,front+setback*.49,.075,.056,setback-.12,false);
 const xb=-width*.34,zb=front+setback*.73;
 facadeProps(root,xb,zb,.13,0);
 if(width>=10&&setback>=2.05){
  bx(root,stoneWet,xb+.8,.18,zb-.47,1.62,.19,.79,false);
  bx(root,plantBed,xb+.8,.289,zb-.47,1.48,.044,.68,false);
  for(const k of [-1,0,1])hedge(root,xb+.8+k*.44,zb-.47,.38,.56,.28).position.y=.44;
  bx(root,localLamp,pathX-.59,.35,front+Math.min(.68,setback*.43),.101,.26,.08,false);
 }
 if(width>=12&&setback>=2.30){
  const right=width*.36, z=front+setback*.48;
  bx(root,entryPebble,right,.16,z,Math.min(2.7,width*.22),.047,Math.min(1.76,setback*.55),false);
  const seed=(o.id*7)%5;
  const plant=tree(root,right,z,.46+seed*.037);
  plant.scale.x*=.81;plant.scale.z*=.85;
 } 
 batch(root);
}
function facilityWalls(g,o,w,d,h,z){
 const type=o.type,side=type==='factory'||type==='contractor'||type==='power';
 const trim=side?facadeMetal:facilityTrim;
 for(const sign of [-1,1]){
  bx(g,trim,sign*(w/2-.265),h*.48,z+d/2+.040,.225,h*.94,.09,false);
  bx(g,trim,sign*(w/2-.047),h*.48,z-d/2+.23,.089,h*.94,.22,false);
  bx(g,trim,sign*(w/2+.023),h*.83,z,.07,.16,d-.10,false);
 }
 if(type==='contractor'||type==='factory'){
  const count=clamp(Math.round(w/7),2,5);
  for(let i=0;i<count;i++){
   const x=(i+.5-count/2)*w/count;
   bx(g,shadeCanopy,x,Math.min(3.99,h*.82),z+d/2+.20,w/count*.41,.084,.42,false);
  }
 }
}
const facilityTrim=mat(0xb7b9ba,.84),shadeCanopy=mat(0x3b4a50,.82);
const salesNames={
 shop:[makeLabel('SAKURA MART','#276a62','#fff3db',512),makeLabel('さくらマート　｜　食品・日用品','#276a62','#fff3db',512)],
 restaurant:[makeLabel('食堂　さくら','#863b2d','#fff0cd',512),makeLabel('お食事処　桜川','#684035','#fff0cd',512)],
 petshop:[makeLabel('ペットハウス　こもれび','#4e7778','#fff3de',512),makeLabel('こもれび　PET & CARE','#4e7778','#fff3de',512)]
};
const retailType=t=>Object.hasOwn(salesNames,t);
function fixtureAnchor(root,group,x,y,z,weight=15,color=0xffe5c4){
 // Store local coordinates in the owning building; demolish/rebuild cannot leave phantom light.
 const v=new T.Vector3(x,y,z).applyAxisAngle(new T.Vector3(0,1,0),group.rotation.y).add(group.position);
 (root.userData.lightAnchors??=[]).push([v.x,v.y,v.z,weight,color]);
}
function localBoxGroup(g,x,z,angle){
 const block=new T.Group();block.position.set(x,0,z);block.rotation.y=angle;g.add(block);return block;
}
const shelfAtlas=(()=>{
 const c=document.createElement('canvas');c.width=512;c.height=192;const ctx=c.getContext('2d');
 const rng=artRandom(29817),tints=['#957760','#e6dfc4','#ba624b','#adc0a0','#7c94a5','#c8a35e','#e0d0a9','#b3a8ac','#745649'];
 ctx.fillStyle='#282d2c';ctx.fillRect(0,0,512,192);
 for(let row=0;row<4;row++){
  const top=48*row;let x=6;
  while(x<506){
   const w=12+Math.floor(rng()*17),h=17+Math.floor(rng()*22),y=top+42-h;
   const tint=tints[Math.floor(rng()*tints.length)];
   ctx.fillStyle=tint;ctx.fillRect(x,y,w,h);
   ctx.fillStyle='rgba(255,255,240,.39)';ctx.fillRect(x+2,y+3,w-4,h*.29);
   ctx.fillStyle='rgba(28,37,32,.38)';ctx.fillRect(x+2,y+h*.55,w-5,2);
   ctx.fillStyle='rgba(255,255,233,.25)';ctx.fillRect(x+2,y+h*.66,w-6,2);
   ctx.fillStyle='rgba(26,22,20,.39)';ctx.fillRect(x+w-3,y,3,h);
   x+=w+3+Math.floor(rng()*4);
  }
  ctx.fillStyle='#bdb8a8';ctx.fillRect(0,top+42,512,6);
  for(let a=1;a<512;a+=26){ctx.fillStyle='#e5dbb9';ctx.fillRect(a,top+43,11,3);}
 }
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;return tex;
})();
const shopShelves=new T.MeshStandardMaterial({map:shelfAtlas,color:0xd2cec0,roughness:.84,emissiveMap:shelfAtlas});
const shopFloor=mat(0xbfbab0,.75),freezerTrim=mat(0x537278,.43,.22),deskTop=mat(0x8d7260,.78);
surfaceDetail(shopFloor,'sidewalk');warmWindow(shopShelves,0xffe6cb,.24);warmWindow(shopFloor,0xf5dab6,.11);
const shopServiceDoor=mat(0x4f565a,.81),shopBaseCourse=mat(0x77746a,.88),shopSeam=mat(0xa7aa9e,.87);
const shopLitCeiling=mat(0xd6dad1,.85),shopLitInterior=mat(0x9a8d79,.85);
warmWindow(shopLitCeiling,0xffeac8,.15);warmWindow(shopLitInterior,0xffdaa7,.075);
// Use different silhouettes, colour bands and rooms rather than relabelling one storefront.
const stageDiningPendant=mat(0x303333,.83), displayAquarium=mat(0x378494,.26,.16), displayCoral=mat(0x679282,.83), shopFabric=mat(0x472e29,.94), shopWarmShade=mat(0xe1b17b,.67);
warmWindow(displayAquarium,0x56c3e1,.48);warmWindow(shopWarmShade,0xffc983,.72);
const archSiding=customMat('japanese-siding',3,0xbbb9ac,.85,.48);
const archCedar=customMat('dark-timber',2,0x8d6c53,.86,.43);
const archPlaster=scanned('white_plaster_rough_01',2,0xddded1,.90,.40);
const archStone=scanned('concrete_tile_facade',3,0x9a9c92,.86,.40);
const archShadow=mat(0x3a4243,.91),archTrim=mat(0x41494b,.69),archGutter=mat(0x8c9596,.72,.20);
const archTint=new T.MeshPhysicalMaterial({color:0xa8bcbd,roughness:.24,metalness:.18,opacity:.37,transparent:true,depthWrite:false});
const archRoom=mat(0xd8c9b3,.84),archCurtains=[mat(0xded3bc,.93),mat(0x858b81,.94),mat(0xaaa39a,.91)];
warmWindow(archRoom,0xffdeab,.25);
function pocketWall(g,m,x,y,z,w,h,slots,wall=.23,cast=false){
 // Non-overlapping solid wall segments leave actual apertures for the inward-set door/ glazing.
 let edge=x-w/2;
 for(const r of slots.slice().sort((a,b)=>a.x-b.x)){
  const from=r.x-r.w/2,to=r.x+r.w/2;
  if(from-edge>.025)bx(g,m,(edge+from)*.5,y+h*.5,z,from-edge,h,wall,cast);
  const bottom=r.y-y,top=(y+h)-(r.y+r.h);
  if(bottom>.025)bx(g,m,r.x,y+bottom*.5,z,r.w,bottom,wall,cast);
  if(top>.025)bx(g,m,r.x,y+h-top*.5,z,r.w,top,wall,cast);
  edge=to;
 }
 const end=x+w/2;
 if(end-edge>.025)bx(g,m,(end+edge)*.5,y+h*.5,z,end-edge,h,wall,cast);
}
function pocketWindow(g,x,y,z,w,h,variant,slide=true){
 const bottom=y-h/2,doorDepth=.24;
 // Opposite wall is light plaster; jambs & sash are independent recessed solids.
 bx(g,variant===0?archRoom:archCurtains[variant%3],x,y,z-doorDepth-.059,w,h,.043,false);
 bx(g,archTint,x,y,z-doorDepth,w-.075,h-.090,.036,false);
 for(const k of [-1,1]){
  bx(g,archShadow,x+k*(w/2-.027),y,z-.114,.053,h+.008,.277,false);
  bx(g,archTrim,x+k*(w/2-.041),y,z-doorDepth+.026,.058,h,.070,false);
  bx(g,archTrim,x,y+k*(h/2-.029),z-doorDepth+.026,w,.058,.069,false);
 }
 if(slide)bx(g,archTrim,x,y,z-doorDepth+.039,.053,h,.051,false);
 bx(g,archGutter,x,bottom-.020,z-.079,w+.125,.059,.309,false);
}

function detachedSilhouette(g,W,D,h,variant,seed){
 if(variant===2){pitchedRoof(g,W,D,h,seed%4===1?1:0,seed,archPlaster);return;}
 const e=W/2+.46,a=D/2+.46,run=Math.min(1.15,W*.16),y0=h-.04,y1=h+Math.min(2.55,W*.293),y2=h+Math.min(1.48,W*.186);
 const x=-e+run,M=roofm((seed%5===0)?1:seed%4),len=2*a;
 // Split Japanese mono pitches: raised daylight clerestory and a lower entrance-side shed.
 function plane(left,right,yl,yr,near,far){
  const slope=Math.hypot(yr-yl,right-left);
  polygon(g,[[left,yl,near],[right,yr,near],[right,yr,far],[left,yl,far]],[[0,0],[slope/.58,0],[slope/.58,(near-far)/.58],[0,(near-far)/.58]],M);
  for(const z of [near,far])beam(g,archGutter,[left,yl-.04,z],[right,yr-.04,z],.102);
 }
 plane(-e,x,y0,y2,a,-a);plane(x,e,y1,y0,a,-a);
 const topGap=y1-y2;
 bx(g,archCedar,x-.035,(y1+y2)/2,0,.13,topGap,D);
 for(const q of [-.32,-.12,.08,.28]){
  bx(g,archGutter,x-.112,(y1+y2)*.5,D*q,.065,topGap*.68,D*.158,false);
  bx(g,archTint,x-.153,(y1+y2)*.5,D*q,.040,topGap*.53,D*.142,false);
 }
 for(const z of [-D/2,D/2]){
  const zz=z>0?z+.003:z-.003;
  for(const [u,v,l,r] of [[-W/2,x,h,y2],[x,W/2,y1,h]]){
   const p=[[u,h-.09,zz],[v,h-.09,zz],[v,r,zz],[u,l,zz]],u0=[[0,0],[1,0],[1,1],[0,1]];
   if(z<0){p.reverse();u0.reverse();}
   polygon(g,p,u0,archPlaster);
  }
 }
 for(const side of [-1,1]){
  bx(g,archGutter,side*(e-.02),h-.101,0,.115,.16,len);
  bx(g,archGutter,side*(W/2+.065),h*.5,-D*.40,.066,h,.066,false);
 }
}
function architecturalHouse(g,o,w,d,floors,cx,cz,angle){
 const f=localBoxGroup(g,cx,cz,angle),r=artRandom(o.id*13373+6229),variant=Math.floor(r()*5);
 const rh=2.78,baseY=.278,hw=w-.96,hd=d-.96,lotColor=wallMats[(o.id*7+2)%wallMats.length], front=hd/2;
 const pale=variant===1||variant===4?archPlaster:lotColor,lower=variant===2?archCedar:variant===3?archStone:pale;
 const trim=variant===2?archCedar:archGutter;
 bx(f,archStone,0,.17,0,w-.15,.27,d-.15);
 let last=null;
 for(let i=0;i<floors;i++){
  const y=baseY+i*rh,upper=i>0,
   width=upper?hw*(variant===4?.96:variant===2?.78:.87):hw,
   depth=upper?hd*(variant===0?.83:variant===1?.88:variant===2?.85:variant===3?.69:.93):hd;
  const X=upper?(variant===0?-1:variant%2===0?1:-1)*(hw-width)*.37:0;
  const Z=upper?-(hd-depth)*(variant===4?.20:variant===3?.43:.28):0;
  const level=new T.Group();level.position.set(X,y,Z);f.add(level);
  const base=upper?(variant===2?archPlaster:variant===3?archCedar:pale):lower;
  bx(level,archRoom,0,rh/2,0,width-.61,rh-.04,depth-.60,false);
  for(const [side,x,z,len,rot] of [[0,0,depth/2,width,0],[1,0,-depth/2,width,Math.PI],[2,width/2,0,depth,Math.PI/2],[3,-width/2,0,depth,-Math.PI/2]]){
   const b=localBoxGroup(level,x,z,rot);
   const q=(x,y,w,h,door=false)=>({x,y,w,h,door}),slots=[];
   const sgn=variant%2===0?1:-1;
   if(!upper&&side===0){
    slots.push(q(sgn*len*.263,.045,Math.min(1.19,len*.25),2.19,true));
    slots.push(q(-sgn*len*.19,variant===1?.73:.68,Math.min(2.20,len*.40),1.27));
   }else if(side===0&&variant===3&&len>4){
    slots.push(q(0,.29,Math.min(3.48,len*.66),1.75));
   }else if(side<2&&len>4.8){
    if(variant===4&&side===0)slots.push(q(-len*.20,.72,Math.min(2.4,len*.44),1.22));
    else for(const k of [-1,1])slots.push(q(k*len*.238,.73+(side&&k===1?.27:0),Math.min(1.72,len*.30),1.19));
   }else{
    slots.push(q(-len*.19,side===2?1.19:.98,Math.min(side===2?.82:1.34,len*.35),side===2?.65:.91));
    if(len>6.1&&side>1&&variant!==0)slots.push(q(len*.22,1.15,Math.min(1.13,len*.19),.72));
   }
   pocketWall(b,base,0,.02,-.10,len,rh-.02,slots);
   for(const z of slots){
    if(z.door){
     bx(b,archShadow,z.x,z.y+z.h*.5,-.282,z.w,z.h,.24,false);
     bx(b,archCedar,z.x-.07,z.y+z.h*.5,-.151,z.w-.20,z.h-.075,.061,false);
     bx(b,archTint,z.x+z.w*.40,z.y+z.h*.54,-.146,.122,z.h*.75,.042,false);
     bx(b,archGutter,z.x+.26,z.y+1.04,-.112,.045,.255,.042,false);
     bx(b,archStone,z.x,-.02,.11,z.w+.28,.19,.69,false);
     bx(b,archCedar,z.x,2.32,.28,z.w+.62,.11,.73,false);
     bx(b,localLamp,z.x-.68,1.72,.04,.103,.152,.14,false);
     for(const side of [-1,1])bx(b,trim,z.x+side*(z.w/2+.25),2.27,.39,.071,.21,.075,false);
    }else pocketWindow(b,z.x,z.y+z.h*.5,-.005,z.w,z.h,(o.id+i+side)%3);
   }
   for(const k of [-1,1])bx(b,trim,k*(len/2-.071),rh*.50,-.031,.083,rh,.071,false);
   if(side===2&&variant%2===0)bx(b,archGutter,len*.35,rh*.50,.048,.063,rh,.068,false);
   if(side===3&&!upper&&len>5.2){
    bx(b,roofPlate,len*.30,.356,.19,.83,.48,.39,false);
    mesh(cylGeo,roofShade,b,len*.29,.37,.405,.26,.022,.26,false).rotation.x=Math.PI/2;
    for(let j=-2;j<=2;j++)bx(b,roofAlum,len*.29,.37+j*.054,.431,.331,.022,.04,false);
   }
   batch(b);
  }
  bx(level,trim,0,rh+.041,0,width+.19,.13,depth+.22,false);
  if(i===0&&floors>1){
   const rem=Math.max(.15,hw*(1-(variant===2?.78:.87)));
   // Low setbacks and balconies are inside the original building outline, not a larger parcel.
   bx(f,variant===2?archCedar:roofMembrane,0,baseY+rh+.07,front-.45,hw+.041,.11,.91,false);
   const bw=Math.min(hw*(variant===3?.77:.48),4.65),x=variant===0?hw*.20:-hw*.13;
   if(variant!==1){
    bx(f,archStone,x,baseY+rh+.097,front+.12,bw,.14,.93,false);
    bx(f,trim,x,baseY+rh+.92,front+.54,bw,.061,.068,false);
    for(let kk=0;kk<=Math.floor(bw/.27);kk++)bx(f,trim,x-bw*.48+kk*bw*.96/Math.floor(bw/.27),baseY+rh+.535,front+.53,.024,.71,.034,false);
    for(const k of [-1,1])bx(f,trim,x+k*bw*.488,baseY+rh+.54,front+.16,.072,.78,.78,false);
   }
  }
  last={x:X,z:Z,w:width,d:depth,y:y+rh};
  batch(level);
 }
 const l=last,top=localBoxGroup(f,l.x,l.z,variant===4?Math.PI/2:0);
 const te=variant===4?{w:l.d,d:l.w}:l;
 if(variant===1){
  bx(top,roofMembrane,0,l.y+.082,0,te.w+.19,.16,te.d+.19,false);
  for(const s of [-1,1]){bx(top,archGutter,s*(te.w/2-.041),l.y+.245,0,.11,.23,te.d+.11,false);bx(top,archGutter,0,l.y+.245,s*(te.d/2-.041),te.w,.23,.11,false);}
  if(te.w>5.2&&te.d>5.3)for(let j=0;j<3;j++)solarModule(top,-te.w*.23+j*1.19,l.y+.347,-te.d*.145);
 }else{
  if(variant===0||variant===2)detachedSilhouette(top,te.w,te.d,l.y,variant,o.id);
  else pitchedRoof(top,te.w,te.d,l.y,variant===4?1:0,o.id+variant,pale);
  if(te.d>6&&te.w>6&&variant!==4){
   bx(top,roofPiping,-te.w*.25,l.y+1.44,-te.d*.22,.098,1.55,.094,false);
   for(let i=0;i<3;i++)bx(top,roofAlum,-te.w*.25,l.y+1.93+i*.164,-te.d*.22,1.11-i*.22,.035,.039,false);
  }
 }
 if(o.id%2===0&&w>7.6&&d>7.3){
  const plateX=(variant%2===0?1:-1)*hw*.402;
  bx(f,archStone,plateX,.171,front+.26,1.22,.1,.83,false);
  for(let j=0;j<3;j++)bx(f,archStone,plateX+(j-1)*.31,.236,front+.37+j*.16,.26,.078,.25,false);
 }
 batch(top);batch(f);

}
const lantern698=mat(0xefc7a6,.67),greenClerestory698=mat(0x729687,.44,.15),
 charcoalTile698=customMat('japanese-metal-roof',2.8,0x535959,.79,.40);
warmWindow(lantern698,0xffcb97,.60);
warmWindow(greenClerestory698,0xcfeaca,.28);
function retailRoof698(s,o,w,d,h,ground,roofTint){
 if(o.type==='restaurant'&&w>6&&d>5){
  const span=Math.min(w-.32,w*.82),depth=Math.min(d-.25,d*.78),x=-w*.025,z=-d*.055,
   L=x-span/2,R=x+span/2,F=z+depth/2,B=z-depth/2,y=h+.133,c=y+Math.min(1.84,span*.193);
  const tex=[[0,0],[1,0],[1,1],[0,1]];
  polygon(s,[[L,y,F],[x,c,F],[x,c,B],[L,y,B]],tex,charcoalTile698);
  polygon(s,[[x,c,F],[R,y,F],[R,y,B],[x,c,B]],tex,charcoalTile698);
  polygon(s,[[L,y,F],[R,y,F],[x,c,F]],tex,corridorTile);
  polygon(s,[[R,y,B],[L,y,B],[x,c,B]],tex,corridorTile);
  beam(s,roofAlum,[x,c+.035,F],[x,c+.035,B],.091);
  for(const u of [L,R])beam(s,roofAlum,[u,y,F],[u,y,B],.094);
  for(const r of [F+.03,B-.03]){
   beam(s,archCedar,[L,y,r],[x,c,r],.071);beam(s,archCedar,[x,c,r],[R,y,r],.071);
   if(span>4){
    bx(s,archCedar,x,y+.34,r,.79,.32,.039,false);
    for(let i=-2;i<=2;i++)bx(s,corridorFrame,x+i*.105,y+.34,r+Math.sign(r-z)*.027,.020,.242,.035,false);
   }
  }
  const zz=d*.5-.15,H=ground-.61;
  for(const k of [-1,1]){
   const xx=w*.31*k;
   plantPipe(s,[xx,H+.095,zz],[xx,H-.305,zz],.034,archTrim);
   mesh(ballGeo,lantern698,s,xx,H-.423,zz,.113,.147,.113,false);
   bx(s,archTrim,xx,H-.323,zz,.244,.041,.191,false);
  }
 }else if(o.type==='petshop'&&w>5.5&&d>4.4){
  const bw=Math.min(5.6,w*.41),bd=Math.min(3.05,d*.3),x=-w*.14,y=h+.13,z=d*.139;
  bx(s,offWhite,x,y+.373,z,bw,.746,bd,false);
  for(const k of [-1,1]){
   bx(s,greenClerestory698,x,y+.426,z+k*(bd/2+.025),bw-.22,.405,.064,false);
   for(let j=-2;j<=2;j++)bx(s,freezerTrim,x+j*bw*.162,y+.426,z+k*(bd/2+.066),.045,.451,.049,false);
   bx(s,freezerTrim,x+k*bw/2,y+.397,z,.089,.749,bd+.14,false);
  }
  bx(s,roofShade,x,y+.794,z,bw+.169,.176,bd+.168,false);
  bx(s,greenClerestory698,x,y+.893,z,bw*.87,.046,bd*.84,false);
 }else if(w>7&&d>4.4){
  const edge=d/2-.24;
  bx(s,awningWhite,0,h+.285,edge,w-.14,.184,.391,false);
  bx(s,roofTint,0,h+.282,edge+.193,w-.18,.073,.06,false);
  bx(s,roofShade,w*.36,h+.096,-d*.31,Math.min(w*.30,2.25),.09,Math.min(d*.25,1.72),false);
 }
}

function shopBuilding(g,o,w,d,h,cx,cz,angle){
 const s=localBoxGroup(g,cx,cz,angle), type=o.type, accent=marketBand[type], restaurant=type==='restaurant', pet=type==='petshop', base=wallMats[o.id%6],front=d/2;
 const ground=Math.min(3.37,h-.24), depth=Math.min(4.35,d*.55), glassZ=front-Math.min(restaurant?1.10:pet?.90:.82,depth*.46);
 const bodyD=Math.max(1.6,d-depth),backZ=-depth*.5;
 bx(s,base,0,ground/2,backZ,w,ground,bodyD);
 bx(s,shopFloor,0,.19,0,w,.11,d,false);
 bx(s,shopLitCeiling,0,ground-.08,(front+backZ+bodyD/2)*.5,w-.21,.095,Math.max(.20,front-(backZ+bodyD/2)),false);
 const rear=backZ+bodyD/2+.043;
 bx(s,shopLitInterior,0,ground*.5,rear,w-.48,ground-.19,.039,false);
 if(d>=7&&w>=7){
  if(restaurant){
   // A counter and tables can be seen through the front glazing.
   bx(s,marketPanel,-w*.14,1.0,rear+.32,w*.58,1.54,.55,false);
   bx(s,deskTop,-w*.14,1.77,rear+.32,w*.61,.105,.66,false);
   for(const off of [-1,1]){
    const tx=off*w*.27,tz=front-depth*.45;
    bx(s,deskTop,tx,.94,tz,1.21,.087,.80,false);
    bx(s,frameMat,tx,.57,tz,.11,.70,.11,false);
    for(const k of [-1,1]){
     bx(s,timber,tx+k*.76,.58,tz,.44,.083,.48,false);
     bx(s,shopFabric,tx+k*.93,.79,tz,.07,.49,.47,false);
    }
    bx(s,stageDiningPendant,tx,ground-0.28,tz,.032,.57,.032,false);
    mesh(cylGeo,shopWarmShade,s,tx,ground-.59,tz,.29,.17,.29,false);
    bx(s,kioskCasing,tx+.23,1.02,tz,.24,.039,.18,false);
   }
  }else if(pet){
   const rows=clamp(Math.round(w/3.2),2,5),span=w*.89/rows;
   for(let i=0;i<rows;i++){
    const x=(i+.5-rows/2)*span, tankZ=rear+.72, width=span*.81;
    bx(s,marketPanel,x,.68,tankZ,width,.92,.76,false);
    bx(s,kioskCasing,x,1.158,tankZ,width+.048,.052,.79,false);
    bx(s,displayAquarium,x,1.63,tankZ,width,.88,.74,false);
    bx(s,clearShopGlass,x,1.64,tankZ+.376,width-.062,.82,.034,false);
    bx(s,marketPanel,x,2.09,tankZ,width+.06,.083,.79,false);
    for(let j=0;j<4;j++){
     const dx=x+(j-1.5)*width*.19;
     bx(s,displayCoral,dx,1.31+(j%2)*.09,tankZ+.366,width*.09,.22+(j%2)*.14,.022,false);
    }
   }
  }else{
   const rows=Math.max(2,Math.min(8,Math.floor(w/2.1))),span=w*.86/rows;
   for(let i=0;i<rows;i++){
    const x=(i+.5-rows/2)*span;
    bx(s,marketPanel,x,1.22,rear+.20,span-.15,2.02,.35,false);
    bx(s,shopShelves,x,1.28,rear+.39,span-.23,1.82,.036,false);
    bx(s,i%3===0?freezerTrim:awningWhite,x,2.25,rear+.39,span-.17,.112,.107,false);
    if(i%3===0)bx(s,clearShopGlass,x,1.28,rear+.435,span-.19,1.82,.039,false);
   }
  }
  for(let j=0;j<Math.min(7,Math.ceil(w/2.7));j++){
   const count=Math.min(7,Math.ceil(w/2.7)),x=(j+.5-count/2)*w*.93/count;
   bx(s,localLamp,x,ground-.18,rear+(front-rear)*.48,.20,.073,Math.min(1.88,depth*.52),false);
  }
 }
 // Door and window bays are set behind the front edge: the canopy sits inside the painted footprint.
 const end=.31, sideLen=depth-.08, deck=w-2*end;
 for(const sign of [-1,1])bx(s,base,sign*(w/2-end/2),ground/2,front-depth/2,end,ground,sideLen);
 const piers=restaurant?archCedar:pet?archSiding:archStone;
 const columns=w>=13?5:w>=8?3:2;
 for(let j=0;j<columns;j++){
  // The restaurant’s entrance stays clear; column positions host the roof at the perimeter.
  const xx=(j/(columns-1)-.5)*(w-.42);
  if(restaurant&&Math.abs(xx)<w*.40)continue;
  bx(s,piers,xx,ground*.48,front-.14,restaurant?.19:.18,ground*.91,.17,false);
  bx(s,archStone,xx,.211,front-.14,.25,.13,.23,false);
 }
 const start=-deck/2,bays=clamp(Math.round(deck/2.35),2,10),dw=deck/bays;
 const doorIndex=restaurant?Math.max(0,bays-2):Math.floor(bays/2);
 for(let i=0;i<bays;i++){
  const x=start+(i+.5)*dw,isDoor=i===doorIndex,z=glassZ;
  const wh=isDoor?2.33:1.93,wy=isDoor?1.37:1.50;
  bx(s,clearShopGlass,x,wy,z,dw-.10,wh,.030,false);
  if(!isDoor&&restaurant){
   const tall=Math.max(.24,wh*.63);
   for(let k=-2;k<3;k++)bx(s,archCedar,x+k*dw*.138,wy-tall*.18,z+.075,.046,tall,.052,false);
   bx(s,archCedar,x,wy+.119,z+.077,dw-.11,.050,.054,false);
  }
  if(!isDoor&&pet)bx(s,freezerTrim,x,wy+.58,z+.052,dw-.12,.105,.050,false);
  bx(s,marketPanel,x,isDoor?.235:.424,z,dw-.03,isDoor?.11:.39,.09,false);
  bx(s,frameMat,x,wy+wh/2+.02,z,dw,.061,.077,false);
  bx(s,frameMat,x,wy-wh/2+.02,z,dw,.058,.081,false);
  bx(s,frameMat,x-dw/2,1.46,z,.057,2.48,.09,false);
  if(isDoor){
   bx(s,frameMat,x,1.42,z+.025,.052,2.38,.058,false);
   for(const sg of [-1,1])bx(s,silver,x+sg*.18,1.13,z+.06,.055,.25,.048,false);
   bx(s,entryMat,x,.23,(front+z)/2,dw-.14,.026,front-z-.05,false);
  }else if(!restaurant&&!pet&&(i%2===0||i===bays-1)){
   const shelfZ=z-1.02, shelfWidth=dw*.78;
   bx(s,shopLitCeiling,x,ground-.124,z-.09,shelfWidth*.82,.021,.19,false);
   bx(s,marketPanel,x,.765,shelfZ,shelfWidth,1.05,.41,false);
   for(let level=0;level<2;level++){
    const y=.69+level*.41;bx(s,kioskCasing,x,y,shelfZ,shelfWidth,.041,.49,false);
    for(let j=0;j<3;j++)bx(s,shelfPaint[(j+level+i+o.id)%5],x+(j-1)*shelfWidth*.28,y+.14,shelfZ+.12,shelfWidth*.18,.23,.20,false);
   }
  }
 }
 bx(s,frameMat,deck/2,1.46,glassZ,.061,2.49,.09,false);
 bx(s,localLamp,0,ground-.12,glassZ-.54,w*.86,.047,.11,false);
 if(w>5.0&&d>4.5){for(const k of [-1,1])fixtureAnchor(g,s,w*.23*k,ground-.32,glassZ-.40,11,restaurant?0xffd5a0:0xe6f3ff);}
 const bandY=ground-.33;
 bx(s,accent,0,bandY,front-.086,w,.68,.17);
 bx(s,awningWhite,0,bandY-.26,front-.01,w,.06,.070,false);
 const panel=new T.Mesh(new T.PlaneGeometry(Math.min(deck*.77,11.5),.56),salesNames[type][o.id%2]);
 panel.position.set(0,bandY+.015,front+.008);s.add(panel);
 bx(s,restaurant?accent:pet?freezerTrim:offWhite,0,ground-.66,front-.39,w,.12,.76);
 if(pet){for(let k=-1;k<=1;k+=2){
  bx(s,freezerTrim,k*w*.355,1.58,front-.029,Math.min(.24,w*.038),2.61,.075,false);
  bx(s,displayAquarium,k*w*.355,2.70,front-.025,Math.min(1.12,w*.15),.155,.062,false);
 }}
 if(restaurant){
  const norenW=Math.min(w*.48,3.6), nx=start+(doorIndex+.5)*dw;
  for(let k=-2;k<=2;k++)bx(s,shopFabric,clamp(nx+k*norenW*.171,-w/2+.25,w/2-.25),ground-.89,front-.15,norenW*.163,.51,.056,false);
  bx(s,stageDiningPendant,clamp(nx,-w/2+.8,w/2-.8),ground-.41,front-.21,Math.min(norenW,w*.77),.045,.074,false);
 }
 for(let x of [-w*.46,w*.46])bx(s,frameMat,x,1.40,front-.17,.104,2.30,.11,false);
 if(restaurant)for(let j=0;j<Math.min(10,Math.floor(w));j++){
  const x=-w/2+(j+.5)*w/Math.min(10,Math.floor(w));
  bx(s,j%2?awningWhite:accent,x,ground-.74,front-.06,w/Math.min(10,Math.floor(w))-.02,.16,.08,false);
 }
 if(h>ground+.60){const hi=h-ground;
  bx(s,base,0,ground+hi/2,0,w,hi,d);
  for(let y=ground+1.45;y<h-.38;y+=3.8)for(let x=-w/2+1.5;x<w/2-.8;x+=2.8)win(s,x,y,front+.005,1.35,1.24,0,o.id%5);
 }
 bx(s,roofMembrane,0,h+.075,0,w,.15,d,false);
 for(const k of [-1,1]){
  bx(s,foundation,k*(w/2-.10),h+.22,0,.19,.42,d);bx(s,foundation,0,h+.22,k*(d/2-.09),w,.42,.18);
  if(d>=6){
   bx(s,shopBaseCourse,k*(w/2+.008),.38,-.15,.057,.63,d-.22,false);
   const side=localBoxGroup(s,k*(w/2+.013),0,k*Math.PI/2);
   for(let j=-d/2+.68;j<d/2-.84;j+=2.68){
    bx(side,shopSeam,j,ground*.51,.018,.057,Math.max(.3,ground-.56),.037,false);
   }
   for(let i=0;i<3;i++)bx(side,shopSeam,0,ground*.23+i*.23,.020,d-.28,.033,.037,false);
   const doorX=k*(-d*.34);
   bx(side,frameMat,doorX,1.32,.049,1.14,2.25,.091,false);
   bx(side,shopServiceDoor,doorX,1.32,.102,1.01,2.14,.05,false);
   bx(side,silver,doorX+.34,1.09,.140,.114,.042,.048,false);
   bx(side,localLamp,doorX,2.57,.086,.29,.10,.15,false);
   bx(side,shadeCanopy,doorX,2.69,.056,1.34,.08,.179,false);
   for(let j=0;j<4;j++)bx(side,frameMat,doorX-k*1.35,2.72+j*.072,.052,.48,.029,.045,false);
   if(k===-1&&d>9){
    const pos=d*.10, boxW=Math.min(2.68,d*.15);
    bx(side,roofPiping,pos,2.11,.083,boxW,.35,.16,false);
    for(let j=0;j<8;j++)bx(side,roofAlum,pos,1.97+j*.037,.179,boxW-.16,.016,.047,false);
    bx(side,offWhite,pos+.54,.90,.164,.48,.57,.33,false);
    bx(side,roofFan,pos+.54,.94,.343,.30,.26,.052,false);
    for(let j=-3;j<=3;j++)bx(side,roofAlum,pos+.54,.94+j*.043,.382,.30,.014,.036,false);
    plantPipe(side,[pos+1.09,.27,.124],[pos+1.09,2.24,.124],.056,roofPiping);
    plantPipe(side,[pos+1.09,2.24,.124],[pos+1.56,2.24,.124],.056,roofPiping);
    bx(side,foundation,pos+.42,.22,.30,.77,.089,.55,false);
   }
   batch(side);
   bx(s,accent,k*(w/2+.015),bandY,front-1.27,.065,.43,2.54,false);
   bx(s,frameMat,k*(w/2+.026),1.91,-d*.27,.075,.94,1.13,false);
   bx(s,windowVariants[(o.id+1)%5],k*(w/2+.066),1.91,-d*.27,.028,.82,1.01,false);
  }
 }
 if(w>6&&d>5){bx(s,frameMat,w*.31,h+.31,-d*.28,1.32,.24,1.5,false);bx(s,kioskCasing,w*.31,h+.63,-d*.28,1.25,.46,1.40);bx(s,frameMat,w*.31,h+.875,-d*.28,.82,.04,.80,false);
  bx(s,kioskCasing,-w*.20,h+.37,-d*.26,w*.22,.42,.66,false);bx(s,frameMat,-w*.20,h+.59,-d*.26,w*.235,.06,.72,false);
  for(const x of [-1,1]){bx(s,kioskCasing,x*w*.18,h+.26,d*.15,.43,.28,.44,false);bx(s,frameMat,x*w*.18,h+.415,d*.15,.49,.05,.48,false);}
 }
 storeService(s,type,w,d,h,ground);
 retailRoof698(s,o,w,d,h,ground,accent);
 if(!restaurant)rooftopHardware(s,o,w,d,h+.13,"retail");
 batch(s);

 return s;
}
function facadeAxis(g,p,e){
 const along=e.axis==='z',x=along?e.start+e.length/2-p.w/2:e.line-p.w/2,z=along?e.line-p.d/2:e.start+e.length/2-p.d/2;
 return localBoxGroup(g,x,z,along?(e.side===1?0:Math.PI):e.side*Math.PI/2);
}
function frontWall(edges,o,min=2.4){
 const angle=streetFacing(o),x=Math.round(Math.sin(angle)),z=Math.round(Math.cos(angle));
 const axis=x?'x':'z',side=x||z;
 const aligned=edges.filter(e=>e.length>=min&&e.axis===axis&&e.side===side).sort((a,b)=>b.length-a.length);
 return aligned[0]||edges.filter(e=>e.length>=min).sort((a,b)=>b.length-a.length)[0]||null;
}
function homeFacade(g,o,p,e,floors,entrance){
 if(e.length<1.4)return;
 const f=facadeAxis(g,p,e), length=e.length, n=o.id%6;
 const columns=clamp(Math.round(length/3.45),1,9),bay=length/columns, main=Math.floor(columns/2);
 for(let j=0;j<columns;j++){
  const x=(j+.5)*bay-length/2;
  for(let floor=0;floor<floors;floor++){
   if(!floor&&entrance&&j===main){
    const w=Math.min(1.03,bay*.78);
    bx(f,frameMat,x,1.38,.017,w+.14,2.34,.081,false);
    bx(f,timber,x,1.39,.066,w,2.21,.052,false);
    bx(f,silver,x+w*.33,1.24,.104,.048,.24,.035,false);
    bx(f,foundation,x,.25,.069,w+.33,.095,.13,false);
    bx(f,awningWhite,x,2.70,.02,w+.36,.11,.28,false);
    bx(f,localLamp,x+w*.66,2.21,.065,.13,.32,.13,false);
    bx(f,noticeBlue,x-w*.64,1.44,.10,.192,.24,.108,false);
    bx(f,noticeWhite,x-w*.64,1.49,.158,.124,.017,.009,false);
    bx(f,entryMat,x,.291,.223,w*.82,.022,.31,false);
   }else{
    const wh= j%2?.98:1.27, w=clamp(bay*(j%2?.50:.62),.62,2.24);
    bx(f,frameMat,x,1.72+floor*2.9,.017,w+.10,wh+.09,.063,false);
    bx(f,windowVariants[(n+j+floor)%5],x,1.72+floor*2.9,.057,w,wh,.030,false);
    microBox719(f,silver,x,1.72+floor*2.9,.076,.033,wh,.034);
    bx(f,foundation,x,1.70+floor*2.9-wh/2,.040,w+.13,.088,.17,false);
    if(j%2===0&&floor===0&&entrance){
     for(let k=-2;k<=2;k++)microBox719(f,frameMat,x,1.71+k*wh*.16,.100,w*.88,.026,.04);
    }
   }
  }
 }
 bx(f,foundation,0,.37,.016,length,.31,.08,false);
 const corner=wallMats[(o.id+1)%6];for(const side of [-1,1])bx(f,corner,side*(length/2-.09),(floors*2.9+.30)*.5,.02,.16,floors*2.9,.10,false);
 if(floors>1)bx(f,corner,0,3.16,.016,length,.17,.092,false);
 batch(f);
}
const corridorBrick=mat(0x6d7279,.92), corridorFloor=mat(0xa5a39a,.89),corridorSoffit=mat(0xd6d5ce,.95),
      corridorTile=mat(0xaeb2ac,.87),corridorStone=mat(0x777a80,.91),corridorPier=mat(0x5d626a,.88),
      corridorReturn=mat(0xb8b9b4,.91),corridorFixture=mat(0xc4cdd2,.54),
      corridorFrame=mat(0x333a40,.62),corridorDoors=[mat(0x493c38,.79),mat(0x4d5157,.76),mat(0x595351,.80)],
      corridorMat=mat(0x383a3a,.99),corridorWindow=[mat(0x3c464b,.45),mat(0x595c57,.42),mat(0x78838a,.42),mat(0x5e5050,.47)];
warmWindow(corridorFixture,0xf1f5ff,1.7);
corridorWindow.forEach((m,i)=>warmWindow(m,[0xfce7bc,0xfbcf9b,0xdbe8fa,0xe5ac85][i],[.024,.27,.089,.13][i]));
// Surface light is baked into the repeating architectural modules, not point lights on every building.
function corridorSurface(material,id,tiled,glow){
 material.customProgramCacheKey=()=> 'machi513-apartment-'+id;
 material.onBeforeCompile=shader=>{
  shader.uniforms.apartmentNight=weatherUniforms.dark;
  shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vAptUV; varying vec3 vAptW;')
   .replace('#include <project_vertex>',`#include <project_vertex>
    vec4 aptP=vec4(transformed,1.);
    #ifdef USE_INSTANCING
      aptP=instanceMatrix*aptP;
    #endif
    vAptW=(modelMatrix*aptP).xyz;
    vAptUV=uv;`);
  shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>
    uniform float apartmentNight; varying vec2 vAptUV; varying vec3 vAptW;
    float brickSeed(vec2 aptCell){return fract(sin(dot(aptCell,vec2(133.71,297.13)))*29421.234);}
  `).replace('#include <color_fragment>',`#include <color_fragment>
    float aptTone=1.;
    ${tiled?`vec3 aptNormal=abs(cross(dFdx(vAptW),dFdy(vAptW)));
    vec2 aptPlane=aptNormal.y>max(aptNormal.x,aptNormal.z)?vAptW.xz:vec2(aptNormal.x>aptNormal.z?vAptW.z:vAptW.x,vAptW.y);
    vec2 aptGrid=aptPlane*vec2(4.5,9.0);
    aptGrid.x+=mod(floor(aptGrid.y),2.)*.5;
    vec2 aptGap=abs(fract(aptGrid)-.5);
    float aptAA=1.-smoothstep(.22,.63,max(fwidth(aptGrid.x),fwidth(aptGrid.y)));
    float aptJoint=(smoothstep(.432,.489,max(aptGap.x,aptGap.y)))*aptAA;
    aptTone=(.85+brickSeed(floor(aptGrid))*.25)*(1.-aptJoint*.24);
    `:`aptTone=.94+.045*sin(vAptW.x*7.13+vAptW.z*3.97)*cos(vAptW.y*8.53+vAptW.z*2.5);`}
    diffuseColor.rgb*=aptTone;
  `).replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
    vec2 aptD=(vAptUV-vec2(.5,${id==='floor'?'.52':'.84'}))*vec2(${id==='floor'?'2.5,1.9':'2.55,1.6'});
    float aptPool=exp(-dot(aptD,aptD)*2.35);
    totalEmissiveRadiance+=apartmentNight*(.005+aptPool*${(glow*.48).toFixed(3)})*aptTone*vec3(.79,.84,1.);
  `);
 };
}
corridorSurface(corridorTile,'wall',true,.27);corridorSurface(corridorBrick,'brick',true,.035);
corridorSurface(corridorFloor,'floor',false,.19);corridorSurface(corridorSoffit,'soffit',false,.14);
corridorSurface(corridorReturn,'return',true,.15);corridorSurface(corridorPier,'pier',true,.047);
corridorSurface(corridorStone,'steps',false,.12);
// Roof construction, not a new building use. The low apartment streets
// keep a mixture of flat buildings and three plausible low slopes. All
// roofs fit within the former rooftop-services height and the same plan.
const apartmentCoatings738=[
 customMat('japanese-metal-roof',1,0x57636b,.93,.36),
 customMat('japanese-kawara',1,0x71655b,.94,.38),
 customMat('japanese-metal-roof',1,0x4d6262,.94,.30),
];
for(const m of apartmentCoatings738){m.side=T.DoubleSide;exteriorFinish(m,'roof');}
const apartmentSeam738=mat(0x4b595c,.90,.04);
function apartmentRoof737(root,o,w,d,h,floors){
 const kind=o.id%4;
 if(o.type!=='apartment'||floors>6||w<8.4||d<7.7||kind===0)return false;
 const shell=localBoxGroup(root,0,0,0),eave=h+.092,height=h+Math.min(1.24,d*.115);
 const left=-w*.5+.165,right=w*.5-.165,back=-d*.5+.155,front=d*.5-.155;
 const xR=kind===2?w*.50-d*.22:right;
 const zR=kind===3?d*.153:0, ridgeX=Math.max(w*.214,xR);
 const skin=apartmentCoatings738[kind-1],flashing=kind===2?roofShade:apartmentSeam738;
 const fascia=kind===2?corridorPier:roofShade;
 shell.name='apartment-roof-737';shell.userData.roofForm737={kind,x:right,z:front,y:height+.064};
 const face=(v)=>{
  const a=v[0],b=v[1],c=v[2];
  if((b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2])<0)v.reverse();
  polygon(shell,v,v.map(([x,y,z])=>[x*.63,z*.63]),skin);
 };
 for(const sign of [-1,1]){
  const z=sign<0?back:front;
  face([[left,eave,z],[right,eave,z],[ridgeX,height,zR],[-ridgeX,height,zR]]);
  bx(shell,fascia,0,eave-.053,z,w-.31,.088,.247,false);
  // Two real gutters follow both eaves, staying inside the parcel.
  bx(shell,flashing,0,eave-.088,z+sign*.100,w-.41,.042,.093,false);
  if(kind!==2){
   for(let u=left+.30;u<right-.17;u+=kind===1?.54:.77){
    const seam=beam(shell,flashing,[u,eave+.018,z],[u,height+.018,zR],.026);
    seam.layers.set(2);
   }
  }
 }
 for(const sign of [-1,1]){
  const x=sign<0?left:right,r=sign*ridgeX;
  if(kind===2)face([[x,eave,back],[x,eave,front],[r,height,zR]]);
  else polygon(shell,[[x,eave,back],[x,height,zR],[x,eave,front]],[[0,0],[.5,.8],[1,0]],corridorTile);
  for(const z of [back,front])beam(shell,flashing,[x,eave,z],[r,height,zR],.061);
 }
 beam(shell,flashing,[-ridgeX,height+.026,zR],[ridgeX,height+.026,zR],.082);
 if(kind===3)for(const side of [-1,1]){
  const x=side*w*.22,z=front*.65+zR*.35;
  const y=eave+(height-eave)*.35;
  bx(shell,roofShade,x,y+.075,z,Math.min(w*.093,.96),.21,.37,false);
  bx(shell,flashing,x,y+.179,z,Math.min(w*.10,1.04),.055,.45,false);
 }
 batch(shell);
 return true;
}

function gardenApartment(g,o,w,d,h,cx,cz,angle,floors){
 const s=localBoxGroup(g,cx,cz,angle),front=d/2,depth=Math.min(2.72,d*.34),face=front-depth,unit=h/floors;
 const count=clamp(Math.round(w/3.55),2,13),bay=w/count;
 const hasStair=count>=3&&bay>=2.60&&depth>=2.02&&floors>=3&&floors<=12;
 const stairBay=o.id%2?0:count-1,stairSign=stairBay===0?1:-1;
 const rearSetback=Math.min(o.type==='mansion'?1.77:1.29,d*.245),rearWall=-front+rearSetback;
 const backDepth=d-depth-rearSetback, sideInset=.23, wallWidth=w-2*sideInset;
 // Small inner wall offset creates actual openings/reveals facing both corridors.
 bx(s,archShadow,0,h/2,(face+rearWall)/2,wallWidth-.35,h,backDepth-.67,false);
 for(const side of [-1,1])bx(s,corridorPier,side*(w/2-.105),h/2,front-depth/2,.20,h,depth);
 const edge=front-.12,mid=face+depth*.5;
 // Side walls hold service windows, inspection panels, and a rainwater stack.
 function sideElevation(side){
  const sideLength=backDepth,service=localBoxGroup(s,side*(w/2-sideInset),(face+rearWall)/2,side*Math.PI/2);
  const slots=clamp(Math.round(sideLength/3.28),1,7),bayWidth=sideLength/slots;
  for(let f=0;f<floors;f++){
   const y=f*unit,opens=[];
   for(let i=0;i<slots;i++){
    const x=(i+.5)*bayWidth-sideLength/2, serviceBay=slots>3&&i===(side>0?0:slots-1);
    if(serviceBay&&f===0)opens.push({x,y:y+.17,w:Math.min(1.05,bayWidth*.49),h:Math.min(2.07,unit-.37),door:true});
    else if(serviceBay)opens.push({x,y:y+unit*.47,w:Math.min(.88,bayWidth*.44),h:Math.min(.78,unit*.34),utility:true});
    else opens.push({x,y:y+unit*.33,w:Math.min((i+o.id)%3===0?1.79:1.49,bayWidth*.64),h:Math.min(1.33,unit*.49)});
   }
   pocketWall(service,f===0?corridorStone:corridorTile,0,y,-.018,sideLength,unit,opens,.23);
   bx(service,corridorStone,0,y+.165,.110,sideLength-.07,.090,.075,false);
   bx(service,corridorStone,0,y+unit-.084,.097,sideLength-.05,.070,.074,false);
   for(let i=0;i<opens.length;i++){
    const {x,w,h,y:z,door,utility}=opens[i],mid=z+h/2;
    if(door){
     bx(service,corridorFrame,x,mid,-.109,w+.066,h+.085,.064,false);
     bx(service,corridorDoors[(o.id+i)%3],x,mid,-.073,w-.047,h-.038,.043,false);
     bx(service,silver,x+w*.31,z+1.00,-.040,.056,.151,.053,false);
     bx(service,corridorStone,x,z+h+.057,.092,w+.38,.066,.25,false);
    }else if(utility){
     bx(service,corridorFrame,x,mid,-.102,w+.058,h+.059,.077,false);
     for(let j=-2;j<=2;j++)bx(service,silver,x,mid+j*h*.151,-.044,w*.88,.031,.065,false);
    }else{
     if(o.type==='apartment'&&f===1&&i===Math.floor(slots*.5)&&w>=.83)
      sashPart701(service,{x,y:z,w,h},w>1.45?o.id%2:2);
     else pocketWindow(service,x,mid,-.082,w,h,(i+f+o.id)%3);
     bx(service,corridorStone,x,z-.052,.097,w+.19,.08,.234,false);
     bx(service,corridorStone,x,z+h+.052,.075,w+.16,.061,.171,false);
     bx(service,corridorFrame,x,mid,-.031,.033,h+.046,.045,false);
     if(f>0&&(i+o.id+side)%4===0&&bayWidth>2.2){
      for(const k of [-1,1])bx(service,corridorFrame,x+w*.41,y+.62+k*.093,.090,.23,.023,.158,false);
      bx(service,kioskCasing,x+w*.41,y+.50,.092,.43,.33,.209,false);
      bx(service,shadeCanopy,x+w*.41,y+.50,.205,.32,.22,.023,false);
     }
    }
   }
  }
  for(const k of [-1,1]){
   const x=k*(sideLength/2-.20);
   bx(service,corridorFrame,x,h*.5,.089,.056,h-.11,.057,false);
   for(let y=.33;y<h;y+=unit)bx(service,silver,x,y,.098,.109,.040,.059,false);
  }
  batch(service);
 }
 if(backDepth>1.0)for(const side of [-1,1])sideElevation(side);
 // Courtyard end: recessed sliding doors and a physically separated rear balcony for each unit.
 const back=localBoxGroup(s,0,rearWall,Math.PI),reach=rearSetback-.18;
 const balconyCount=clamp(Math.round(w/(o.type==='mansion'?3.8:3.17)),2,13),backBay=w/balconyCount;
 for(let f=0;f<floors;f++){
  const y=f*unit;
  bx(back,corridorStone,0,y+.076,reach*.50,w-.125,.147,reach,false);
  bx(back,corridorSoffit,0,y+unit-.046,reach*.50,w-.13,.083,reach-.06,false);
  bx(back,corridorStone,0,y+.115,reach-.048,w-.125,.133,.076,false);
  for(let j=0;j<balconyCount;j++){
   const u=(j+.5)*backBay-w/2,ww=backBay*.66,doorH=1.79;
   pocketWall(back,corridorTile,u,y+.08,-.09,backBay-.010,unit-.11,[{x:u,y:y+1.131-doorH/2,w:ww,h:doorH}],.239);
   pocketWindow(back,u,y+1.131,.003,ww,doorH,(f*3+j+o.id+1)%3);
   bx(back,corridorStone,u,y+.256,.125,ww+.168,.057,.241,false);
   if(f>0){
    const z=reach-.06,parapet=o.type==='mansion'?freezerTrim:corridorBrick;
    bx(back,parapet,u,y+.605,z,backBay-.20,.628,.087,false);
    bx(back,corridorFrame,u,y+1.025,z,backBay-.20,.053,.064,false);
    for(const k of [-1,1])bx(back,corridorFrame,u+k*(backBay*.5-.105),y+.62,z,.051,.89,.067,false);
   }
   if(j+1<balconyCount){
    bx(back,corridorReturn,u+backBay/2,y+.982,reach*.51,.072,1.63,reach-.17,false);
    bx(back,corridorFrame,u+backBay/2,y+.982,reach-.087,.094,1.63,.096,false);
   }
   if((j+f)%2===0&&backBay>=2.2){
    const ac=u+backBay*.345;
    bx(back,kioskCasing,ac,y+.44,.31,.415,.503,.299,false);
    bx(back,shadeCanopy,ac,y+.447,.469,.306,.289,.028,false);
    for(let k=-1;k<=1;k++)bx(back,silver,ac,y+.447+k*.065,.491,.230,.022,.019,false);
   }
  }
  if(f===floors-1){
   bx(back,corridorFrame,0,y+unit-.085,reach*.35,w-.18,.075,.066,false);
  }
 }
 for(const k of [-1,1]){
  const x=k*(w/2-.135);
  bx(back,corridorFrame,x,h*.50,reach-.080,.062,h-.096,.059,false);
  for(let y=.41;y<h;y+=unit)bx(back,silver,x,y,reach-.085,.104,.038,.089,false);
  bx(back,corridorReturn,k*(w/2-.05),h*.5,reach*.49,.055,h,reach,false);
 }
 batch(back);
 function flight(x,y,z,sign,run,D){
  const N=8,step=run/N,rise=unit/(N*2);
  for(let i=0;i<N;i++){
   const px=x+sign*((i+.5)*step-run/2),top=y+(i+1)*rise;
   bx(s,corridorStone,px,top-.126,z,step+.006,.252,D);
   bx(s,corridorFrame,px+sign*(-step/2+.027),top+.009,z,.041,.021,D-.055,false);
  }
  for(const side of [-1,1]){
   const zz=z+side*(D/2-.047),x0=x-sign*run/2,x1=x+sign*run/2;
   const a=[x0,y+.055,zz],b=[x1,y+unit/2+.055,zz];
   beam(s,corridorBrick,a,b,.23);
   const topA=[a[0],a[1]+.91,zz],topB=[b[0],b[1]+.91,zz];
   beam(s,corridorFrame,topA,topB,.052);
   for(const t of [.04,.35,.67,.96])bx(s,corridorFrame,x0+(x1-x0)*t,y+unit*.5*t+.50,zz,.035,.91,.041,false);
  }
 }
 for(let f=0;f<floors;f++){
  const y=f*unit;
  for(let j=0;j<count;j++){
   const x=(j+.5)*bay-w/2;
   const stair=hasStair&&j===stairBay;
   if(stair)bx(s,corridorTile,x,y+unit/2,face-.075,bay-.017,unit-.10,.211,false);
   else{
    const dW=Math.min(.94,bay*.32),winW=bay*.318;
    pocketWall(s,corridorTile,x,y+.08,face-.09,bay-.014,unit-.11,
      [{x:x-bay*.23,y:y+.163,w:dW,h:2.05},{x:x+bay*.214,y:y+1.60-.431,w:winW,h:.862}],.212);
   }
   if(stair){
    const run=bay*.54,D=depth*.325,turn=bay*.24;
    const inner=x+stairSign*bay*.327,outer=x-stairSign*(bay/2-turn/2-.07);
    bx(s,corridorPier,x-stairSign*(bay/2-.119),y+unit/2,mid,.22,unit,depth-.25);
    if(f<floors-1){
     const a=x-stairSign*bay*.045;
     flight(a,y+.14,mid+depth*.226,-stairSign,run,D);
     flight(a,y+.14+unit*.5,mid-depth*.226,stairSign,run,D);
     bx(s,corridorStone,outer,y+.015+unit*.50,mid,turn,.25,depth-.23);
     bx(s,corridorBrick,outer,y+.52+unit*.50,edge,turn,.79,.125);
     bx(s,corridorFrame,outer,y+.94+unit*.50,edge,turn,.05,.153,false);
    }
    bx(s,corridorStone,inner,y+.042,mid,bay*.345,.20,depth-.13);
    bx(s,corridorBrick,inner,y+.61,edge,bay*.345,.86,.124);
    bx(s,corridorFixture,x,y+unit-.25,face+.39,.48,.082,.18,false);
    fixtureAnchor(g,s,x,y+unit-.38,face+.61,7.6,0xe4eeff);
    bx(s,corridorSoffit,x,y+unit-.13,face+.46,bay-.18,.16,.94,false);
    continue;
   }
   bx(s,corridorFloor,x,y+.075,mid,bay-.007,.15,depth-.025);
   bx(s,corridorSoffit,x,y+unit-.039,mid,bay-.011,.102,depth-.046,false);
   bx(s,corridorStone,x,y+.084,edge,bay-.015,.23,.19);
   if(f){
    bx(s,corridorBrick,x,y+.56,edge,bay-.11,.80,.171);
    bx(s,corridorStone,x,y+.98,edge,bay-.10,.087,.21);
   }
   if(j<count-1)bx(s,corridorPier,x+bay/2,y+unit*.5,edge,.136,unit-.11,.30);
   const doorX=x-bay*.23,doorW=Math.min(.94,bay*.32),doorH=2.05;
   bx(s,corridorFrame,doorX,y+.16+doorH/2,face-.198,doorW+.095,doorH+.105,.100,false);
   bx(s,archTrim,doorX,y+.16+doorH,face-.025,doorW+.14,.041,.190,false);
   bx(s,corridorDoors[(o.id+f+j)%3],doorX,y+.163+doorH/2,face-.141,doorW,doorH,.044,false);
   bx(s,silver,doorX+doorW*.34,y+1.11,face-.103,.075,.139,.042,false);
   bx(s,corridorStone,doorX,y+.155,face+.14,doorW+.14,.045,.24,false);
   bx(s,corridorMat,doorX,y+.156,face+.40,doorW*.86,.008,.324,false);
   bx(s,offWhite,doorX-doorW*.67,y+1.48,face+.066,.125,.198,.048,false);
   const wx=x+bay*.214,ww=bay*.318,wy=y+1.60;
   pocketWindow(s,wx,wy,face+.018,ww,.862,(o.id+f*3+j)%3);
   bx(s,corridorStone,wx,wy-.47,face+.094,ww+.17,.046,.15,false);
   bx(s,corridorFixture,x,y+unit-.107,face+depth*.36,.55,.085,.182,false);
   if(j%2===0)fixtureAnchor(g,s,x,y+unit-.24,face+depth*.45,4.7,0xe6eeff);
   if(o.type==='mansion'&&f>0){
    const q=x-bay*.27;
    bx(s,freezerTrim,q,y+.71,edge-.116,Math.min(1.07,bay*.34),.30,.065,false);
    bx(s,awningWhite,q,y+.889,edge-.124,Math.min(1.11,bay*.37),.051,.133,false);
   }else if(f>0&&(j+f)%3===0){
    bx(s,kioskCasing,x+bay*.36,y+.445,face+.33,.425,.49,.29,false);
    bx(s,shadeCanopy,x+bay*.36,y+.447,face+.481,.267,.291,.024,false);
    for(let k=-1;k<=1;k++)bx(s,silver,x+bay*.36,y+.447+k*.061,face+.496,.203,.020,.013,false);
   }
   if(o.type==='mansion'&&f===0&&j===Math.floor(count/2)&&bay>=2.5){
    bx(s,freezerTrim,x,y+unit-.254,mid,Math.min(bay*.91,3.3),.23,depth*.77,false);
    bx(s,displayAquarium,x,y+unit-.374,mid+.2,.70,.04,.22,false);
   }
   if(j%3===1)bx(s,silver,x+bay*.425,y+unit*.53,face+.091,.056,unit,.061,false);
  }
 }
 if(!apartmentRoof737(s,o,w,d,h,floors)){
  bx(s,roofMembrane,0,h+.09,0,w,.18,d,false);
  for(const side of [-1,1]){
   bx(s,corridorPier,side*(w/2-.10),h+.245,0,.198,.31,d);
   bx(s,corridorPier,0,h+.245,side*(d/2-.10),w,.31,.198);
  }
  if(w>9&&d>7){
   bx(s,corridorTile,w*.29,h+.68,-d*.27,w*.17,1.18,d*.17);
   bx(s,roofMembrane,w*.29,h+1.31,-d*.27,w*.18,.10,d*.18,false);
  }
 }
 batch(s);

}
function littlePlanter(g,x,z,w=1.2){
 const rim=.067,depth=.648;
 // Four masonry walls with a recessed bed. The growing stems begin above
 // the soil, rather than inside the planter where they were invisible.
 bx(g,plantTrim,x,.198,z,w,.127,depth,false);
 for(const side of [-1,1]){
  bx(g,siteStone,x,.29,z+side*(depth/2-rim*.5),w,.223,rim,false);
  bx(g,siteStone,x+side*(w/2-rim*.5),.29,z,rim,.223,depth-rim*2,false);
  bx(g,blockSill,x,.410,z+side*(depth/2-.044),w+.025,.079,.097,false);
  bx(g,blockSill,x+side*(w/2-.039),.410,z,.097,.079,depth-.09,false);
 }
 bx(g,siteSoil,x,.348,z,w-rim*1.9,.061,depth-rim*1.9,false);
 const r=artRandom(((x*439+z*1535)|0)+70713);
 for(let i=0;i<7;i++){
  const xx=x+((i+.46)/7-.5)*(w-.14),zz=z+(r()-.5)*.164;
  const f=hedge(g,xx,zz,w*.224,.33+r()*.16,.38+r()*.24);
  f.position.y=.370;
 }
}
function bench(g,x,z,w=1.66){
 bx(g,frameMat,x-w*.32,.35,z,.083,.39,.43,false);bx(g,frameMat,x+w*.32,.35,z,.083,.39,.43,false);
 bx(g,timber,x,.54,z,w,.075,.48,false);bx(g,timber,x,.80,z-.19,w,.33,.08,false);
}
function parcelProps(g,o,p,play=[]){
 if(!['shop','petshop','restaurant','park','apartment','mansion'].includes(o.type))return;
 const park=o.type==='park', planted=rectangles(p,'G').filter(r=>r.w>=2&&r.d>=2).sort((a,b)=>b.w*b.d-a.w*a.d);
 for(const r of planted.slice(0,park?4:2)){
  const x=r.x-p.w/2+Math.min(2,r.w/2),z=r.z-p.d/2+r.d-.65;
  if(!insidePlay(play,x,z,1.1))littlePlanter(g,x,z,Math.min(1.7,r.w-.18));if(park&&r.w>=4){const tx=r.x-p.w/2+r.w-1.05;if(!insidePlay(play,tx,z,1))littlePlanter(g,tx,z,1.55);if(r.d>4&&!insidePlay(play,x,z-1.42,1))bench(g,x,z-1.42,1.52);}
 }
 const paved=rectangles(p,'S').filter(r=>r.w>=4&&r.d>=3).sort((a,b)=>b.w*b.d-a.w*a.d)[0];
 if(!paved)return;
 const x=paved.x-p.w/2+1.12,z=paved.z-p.d/2+.56;
 if(park||o.type==='restaurant')bench(g,x,z);
 else {
  for(let k=0;k<3;k++){let v=x-.72+k*.72;bx(g,cycleMarks,v,.48,z,.059,.63,.096,false);bx(g,cycleMarks,v,.76,z+.23,.094,.061,.48,false);bx(g,cycleMarks,v,.48,z+.46,.059,.63,.096,false);}
 }
}

const plantPanel=[scanned('box_profile_metal_sheet',4,0xc7cdcc,.83,.6),scanned('box_profile_metal_sheet',4,0xa6b5b7,.81,.60),scanned('box_profile_metal_sheet',4,0xbab4a4,.87,.54)];
const plantRoof=[customMat('japanese-metal-roof',3,0x939eab,.67,.57),customMat('japanese-metal-roof',3,0x697985,.67,.57)];
const plantSteel=mat(0x5d6d72,.62,.40),plantZinc=mat(0xc4c9c0,.60,.45),plantCap=mat(0xb6c1c3,.73,.32),plantDark=mat(0x354247,.82,.21),
      plantGuard=mat(0xcba83e,.66,.20),plantStripe=mat(0xa2433c,.77),loadingFloor=mat(0x9c9a90,.91),plantRubber=mat(0x21272a,.96),
      plantGlass=mat(0x729dab,.29,.28),plantSodium=mat(0xffe9c5,.59),plantWorkLight=mat(0xdee8ee,.57),plantConcrete=mat(0xa6aaab,.90);
warmWindow(plantGlass,0xbddcfa,.17);
warmWindow(plantSodium,0xffd399,1.21);
warmWindow(plantWorkLight,0xd5ecff,1.05);
surfaceDetail(loadingFloor,'sidewalk');
const plantSiteSigns={
 factory:[makeLabel('桜川　精機工場','#405865','#f7f2e6',512),makeLabel('桜川　製造・出荷センター','#435859','#faf0db',512)],
 contractor:[makeLabel('桜川建設　車両整備庫','#3e515c','#fff1ce',512),makeLabel('桜川建設　機材センター','#424a57','#f5eed8',512)],
 water:[makeLabel('桜川浄水場','#2f5c61','#f0fbf7',512)],
 sewage:[makeLabel('桜川水再生センター','#345a62','#e3f4f2',512)],
 power:[makeLabel('桜川変電所','#50576a','#f3e9cc',512)]
};
const plantDockNumbers=Array.from({length:6},(_,i)=>makeLabel(String(i+1).padStart(2,'0'),'#3d555b','#f8eacd',96));
function plantSign(g,type,x,y,z,w,id){
 const list=plantSiteSigns[type];if(!list||w<2.45)return;
 bx(g,plantZinc,x,y,z-.024,w+.10,.51,.076,false);
 const s=new T.Mesh(new T.PlaneGeometry(w,.435),list[id%list.length]);s.position.set(x,y,z+.019);g.add(s);
}
function plantPipe(g,a,b,r,m=plantZinc){
 const v=new T.Vector3(...a),e=new T.Vector3(...b),delta=e.clone().sub(v);
 const ob=mesh(cylGeo,m,g,...v.clone().lerp(e,.5).toArray(),r,delta.length(),r,false);
 ob.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize());return ob;
}
function plantFinials(g,x,y,z,width){
 for(let i=0;i<5;i++){
  const r=width*.44*(1-.06*i);
  mesh(cylGeo,plantZinc,g,x,y+i*.151,z,r,.076,r,false);
 }
}
// Photogrammetric shutters are lazy-loaded and share their geometry/materials across yards.
const dockModels=[],dockQueue=[];
function mountPhotoDock(g,face,x,y,z,w,h,variant){
 if(!dockModels.length){dockQueue.push([g,face,x,y,z,w,h,variant]);return;}
 const picked=dockModels[Math.abs(variant)%dockModels.length],obj=picked.node.clone(true);
 const angle=picked.zAxis?0:Math.PI/2;
 const rot=new T.Group();rot.rotation.y=angle;rot.add(obj);
 const axes=picked.dim;
 obj.position.copy(picked.center).multiplyScalar(-1);
 const holder=new T.Group();holder.position.set(x,y+h*.5,z+.015);
 holder.scale.set(w/(angle?axes.z:axes.x),h/axes.y,.13/Math.max(.04,angle?axes.x:axes.z));holder.add(rot);
 if(face.parent===g)g.remove(face);g.add(holder);renderer.shadowMap.needsUpdate=true;
}
loadModel('assets/imported/factory-docks.glb',result=>{
 for(const src of result.scene.children){
  const bounds=new T.Box3().setFromObject(src),dim=bounds.getSize(new T.Vector3());
  if(dim.y<.3||Math.max(dim.z,dim.x)<.3)continue;
  const center=bounds.getCenter(new T.Vector3());
  src.traverse(o=>{if(o.isMesh){o.castShadow=false;o.receiveShadow=true;}});
  dockModels.push({node:src,dim,center,zAxis:dim.x>=dim.z});
 }
 if(dockModels.length)for(const p of dockQueue.splice(0))mountPhotoDock(...p);
 else dockQueue.length=0;
},()=>{dockQueue.length=0;});
function loadingBay(g,x,y,z,w,h,n){
 bx(g,plantDark,x,y+h*.5,z-.105,w+.23,h+.20,.18);
 const shutters=new T.Group();shutters.userData.noLotBatch=true;g.add(shutters);
 bx(shutters,plantPanel[n%3],x,y+h*.49,z-.048,w-.10,h-.09,.072,false);
 for(let row=.18;row<h-.14;row+=.17)bx(shutters,plantSteel,x,y+row,z-.001,w-.134,.025,.065,false);
 batch(shutters);mountPhotoDock(g,shutters,x,y+.04,z+.03,w-.10,h-.10,n);
 for(const sg of [-1,1]){
  bx(g,plantDark,x+sg*(w*.5+.064),y+h*.47,z+.075,.16,h*.96,.19,false);
  bx(g,plantRubber,x+sg*(w*.31),y+.21,z+.113,.20,.28,.17,false);
  mesh(cylGeo,plantGuard,g,x+sg*(w*.53),y+.46,z+.37,.14,.89,.14,false);
 }
 bx(g,plantZinc,x,y+h+.18,z+.24,w+.34,.105,.62);
 bx(g,plantWorkLight,x,y+h+.09,z+.30,.49,.069,.109,false);
}
function roofAssembly(g,w,d,H,style){
 const r=plantRoof[style%2];r.side=T.DoubleSide;
 if(w>9&&d>9&&style!==1){
  // Repeated asymmetric monitor roofs. Closed gable faces, individual ridges, glazed vertical monitors.
  const count=Math.min(5,Math.max(2,Math.round(d/7.6))),pitch=d/count,rise=Math.min(2.35,pitch*.44);
  for(let i=0;i<count;i++){
   const z0=-d/2+i*pitch, z1=z0+pitch;
   polygon(g,[[-w/2,H,z0],[w/2,H,z0],[w/2,H+rise,z1],[-w/2,H+rise,z1]],[[0,0],[w/3,0],[w/3,pitch/3],[0,pitch/3]],r);
   for(const k of [-1,1]){
    const x=k*(w/2-.014),q=[[x,H,z0],[x,H,z1],[x,H+rise,z1]];if(k<0)q.reverse();
    polygon(g,q,[[0,0],[pitch/3,0],[pitch/3,1]],r);
    plantPipe(g,[x,H,z0],[x,H+rise,z1],.125,plantSteel);
   }
   bx(g,plantGlass,0,H+rise*.50,z1-.047,w-.204,rise,.14,false);
   bx(g,plantZinc,0,H+rise-.035,z1-.033,w,.107,.118,false);
   bx(g,plantSteel,0,H+.051,z1-.033,w,.106,.120,false);
   for(let x=-w*.46;x<w*.49;x+=1.74)bx(g,plantSteel,x,H+rise*.51,z1+.033,.089,rise,.084,false);
  }
 }else{
  bx(g,r,0,H+.072,0,w,.144,d);
  for(const k of [-1,1]){
   bx(g,plantSteel,k*(w/2-.080),H+.175,0,.14,.25,d);
   bx(g,plantSteel,0,H+.175,k*(d/2-.076),w,.25,.14);
  }
  for(let i=-1;i<=1;i++)bx(g,plantGlass,i*w*.23,H+.16,-d*.07,Math.min(1.22,w*.13),.10,d*.48,false);
 }
}
// Dual-bay factory shell. The center monitor is glazed on both sides;
 // yard paths, working area, utilities and gameplay extents below are unchanged.
function factoryClerestory743(g,w,d,h){
 const shell=localBoxGroup(g,0,0,0),metal=plantRoof[1],flash=plantZinc;
 const a=w*.5-.035, b=d*.5-.035, lightWidth=Math.min(1.63,w*.11);
 const shoulder=.91, peak=1.49;
 shell.userData.clerestory743={w,d,increase:peak};
 function skin(v,m){
  const u=v.map(([x,y,z])=>[(x+z*.04)*.325,z*.30+y*.12]);
  polygon(shell,v,u,m);
 }
 function segments(x0,y0,x1,y1){
  skin([[x0,y0,b],[x1,y1,b],[x1,y1,-b],[x0,y0,-b]],metal);
  for(const z of [-b,b]){
   plantPipe(shell,[x0,y0,z],[x1,y1,z],.084,flash);
   const q=[[x0,h,z],[x0,y0,z],[x1,y1,z],[x1,h,z]];
   if(z>0)q.reverse();
   skin(q,metal);
  }
 }
 segments(-a,h+.12,-lightWidth,h+shoulder);
 segments(-lightWidth,h+peak,0,h+peak+.13);
 segments(0,h+peak+.13,lightWidth,h+peak);
 segments(lightWidth,h+shoulder,a,h+.12);
 for(const side of [-1,1]){
  const x=side*lightWidth;
  bx(shell,plantGlass,x,h+(shoulder+peak)*.5,0,.089,peak-shoulder,d-.15,false);
  for(const y of [h+shoulder+.023,h+peak-.027])bx(shell,plantSteel,x,y,0,.12,.071,d-.08,false);
  const n=Math.floor(d/2.25);
  for(let j=1;j<n;j++)bx(shell,flash,x,h+(shoulder+peak)*.5,-b+2*b*j/n,.121,peak-shoulder,.072,false);
  for(const z of [-b,b]){
   bx(shell,flash,x,h+(shoulder+peak)*.5,z,.15,peak-shoulder+.12,.094,false);
   bx(shell,plantSteel,side*a,h+.083,z,.11,.11,.10,false);
  }
  plantPipe(shell,[side*a,h+.04,-b],[side*a,h+.04,b],.15,plantSteel);
  for(const z of [-b+.44,b-.44])plantPipe(shell,[side*a,h+.03,z],[side*a,h*.22,z],.088,flash);
 }
 bx(shell,flash,0,h+peak+.147,0,.14,.057,d-.038,false);
 batch(shell);
}
function exhaustPlant(g,w,d,H,style){
 if(w<9||d<8)return;
 const x=w*.33,z=-d*.30,e=style===1?1.7:2.7;
 bx(g,plantSteel,x,H+.29,z,Math.min(2.7,w*.37),.32,2.05);
 for(let i=0;i<2;i++){
  const px=x+(i-.5)*.92,pz=z+.28;
  mesh(cylGeo,plantCap,g,px,H+1.13+i*.19,pz,.62,1.38+i*.39,.62);
  mesh(cylGeo,plantDark,g,px,H+1.854+i*.38,pz,.70,.11,.70,false);
  plantPipe(g,[px,H+.56,pz+.10],[px,H+.56,pz+1.54],.28);
  plantPipe(g,[px,H+.56,pz+1.54],[px,H+e+.40,pz+1.54],.34);
  mesh(cylGeo,plantDark,g,px,H+e+.42,pz+1.54,.43,.09,.43,false);
 }
}
const serviceDoor690=mat(0x52666d,.69,.21),industrialStone690=scannedSurface(mat(0xc6c1af,.95),'concrete_wall_001',3.4,.37,.39);
function serviceElevation690(g,o,w,d,H){
 const small=o.type==='contractor',hLine=Math.min(H*.57,3.92),gear=plantPanel[(o.id+1)%3];
 for(const side of [-1,1]){
  const group=localBoxGroup(g,side*w/2,-.07,side*Math.PI/2);
  const length=d-.27,sections=Math.max(2,Math.min(7,Math.floor(length/3.40))),pitch=length/sections;
  bx(group,industrialStone690,0,.55,.079,length,.84,.101,false);
  bx(group,plantZinc,0,.966,.140,length,.056,.051,false);
  bx(group,plantSteel,0,H-.289,.095,length,.142,.144,false);
  for(let k=0;k<sections;k++){
   const x=(k+.5-sections*.5)*pitch,w0=Math.min(pitch*.69,2.26);
   let unit=(k+o.id+(side>0?1:0))%4;
   if(unit===1||unit===3){
    const y=hLine+(unit===3?.21:0);
    bx(group,plantSteel,x,y,.093,w0+.15,.758,.123,false);
    bx(group,plantGlass,x,y,.160,w0,.635,.025,false);
    bx(group,plantZinc,x,y-.352,.110,w0+.32,.083,.218,false);
    for(let j=-1;j<=1;j++)bx(group,plantSteel,x+j*w0/3,y,.185,.037,.663,.031,false);
   }else{
    bx(group,gear,x,hLine,.099,w0*.66,.73,.10,false);
    for(let j=-2;j<=2;j++)bx(group,plantSteel,x,hLine+j*.105,.175,w0*.60,.031,.064,false);
   }
   if(k===Math.floor(sections*.5)&&(side>0||small)){
    const x0=x-(pitch*.13),doorW=Math.min(1.14,pitch*.55);
    bx(group,plantSteel,x0,1.43,.087,doorW+.15,2.19,.158,false);
    bx(group,serviceDoor690,x0,1.44,.169,doorW,2.065,.038,false);
    bx(group,plantGlass,x0,1.89,.199,doorW*.63,.536,.027,false);
    bx(group,plantZinc,x0+doorW*.34,1.275,.208,.078,.123,.037,false);
    bx(group,plantZinc,x0,2.57,.204,doorW+.29,.099,.405,false);
    bx(group,plantWorkLight,x0,2.49,.261,.29,.033,.143,false);
    bx(group,plantConcrete,x0,.171,.233,doorW+.35,.152,.417,false);
    for(const s of [-1,1])mesh(cylGeo,plantGuard,group,x0+s*(doorW*.59),.480,.348,.071,.66,.071,false);
   }
  }
  const edge=(o.id%2?1:-1)*(length*.5-.69);
  plantPipe(group,[edge,.45,.142],[edge,H-.24,.139],.073,plantZinc);
  plantPipe(group,[edge,H-.23,.144],[edge-sign690(edge)*.63,H-.23,.144],.065,plantZinc);
  for(let y=.76;y<H-.25;y+=1.23)bx(group,plantSteel,edge,y,.115,.16,.061,.19,false);
  batch(group);
 }
}
const sign690=n=>n<0?-1:1;

function industrialShell(g,o,w,d,h,cx,cz,angle){
 const s=localBoxGroup(g,cx,cz,angle),isFactory=o.type==='factory',style=isFactory?o.id%3:1,
       panel=plantPanel[o.id%plantPanel.length],fz=d/2,
       H=Math.max(3.74,isFactory?h:Math.max(4.2,h)),recess=Math.min(1.13,d*.167),
       doorH=Math.min(3.68,H*.67);
 bx(s,plantConcrete,0,.27,0,w,.43,d);
 bx(s,panel,0,H*.50,-recess*.5,w,H,d-recess);
 bx(s,panel,0,H-.52,fz-recess/2,w,1.05,recess);
 const bays=clamp(Math.floor(w/(isFactory?5.3:4.8)),1,6),pitch=w/bays;
 for(let i=0;i<bays;i++){
  const x=(i+.5)*pitch-w/2,isOffice=!isFactory&&i===0&&bays>=2,
       width=Math.min(3.8,pitch*.66), z=fz-recess*.73;
  bx(s,loadingFloor,x,.29,fz-recess*.55,pitch-.085,.096,recess*.87);
  bx(s,plantSteel,x-pitch/2+.096,H*.5,fz-recess*.12,.152,H,.166);
  if(isOffice){
   bx(s,plantConcrete,x,1.39,z,width,2.12,.083);
   for(let k=-1;k<=1;k++)win(s,x+k*width*.30,1.79,z+.06,width*.24,1.23,0,(o.id+i+k+4)%5);
   bx(s,plantWorkLight,x,2.92,fz-.27,.54,.09,.143,false);
  }else{
   loadingBay(s,x,.36,z+.008,width,doorH,o.id+i);
   const text=plantDockNumbers[i];
   const mark=new T.Mesh(new T.PlaneGeometry(.34,.20),text);mark.position.set(x+width*.39,doorH+.60,z+.029);s.add(mark);
  }
 }
 if(w>5.9&&o.type==='warehouse'){
  const b=new T.Mesh(new T.PlaneGeometry(Math.min(4.8,w*.55),.53),warehouseSign747);
  b.position.set(0,H-.55,fz+.033);s.add(b);
 }else if(w>5.9)plantSign(s,o.type,-w*.09,H-.53,fz+.028,Math.min(8.1,w*.61),o.id);
 serviceElevation690(s,o,w,d,H);
 for(let x=-w/2+1.20;x<w/2-.66;x+=3.08)win(s,x,H*.61,-d/2-.051,Math.min(1.45,w*.20),.85,Math.PI,o.id%5);
 const clerestory=isFactory&&style===1&&w>=11.8&&d>=11.7;
 if(clerestory)factoryClerestory743(s,w,d,H);else roofAssembly(s,w,d,H,style);
 exhaustPlant(s,w,d,H+(style!==1?.35:0),style);
 if(style===1&&!clerestory)rooftopHardware(s,o,w,d,H+.13,"industrial");
 batch(s);
 return s;
}
function pallet(g,x,z){
 for(let i=-1;i<=1;i++)bx(g,timber,x+i*.31,.28,z,.16,.16,.72,false);
 for(let i=-2;i<=2;i++)bx(g,timber,x,.389,z+i*.143,1.06,.072,.112,false);
 for(let i of [-1,1])bx(g,noticeWhite,x+i*.22,.59,z,.40,.337,.62,false);
 bx(g,plantGuard,x,.777,z,.079,.03,.62,false);
}
function container(g,x,z,style){
 const body=[plantStripe,plantSteel,plantPanel[2]][style%3];
 bx(g,body,x,1.56,z,2.44,2.56,5.78);bx(g,plantDark,x,.30,z,2.48,.25,5.84);
 for(const sg of [-1,1]){
  bx(g,plantDark,x+sg*1.19,2.82,z,.12,.14,5.82,false);
  for(let k=-4;k<=4;k++)bx(g,body,x+sg*1.235,1.56,z+k*.543,.095,2.35,.146,false);
  bx(g,plantZinc,x+sg*.49,1.56,z+2.917,.031,2.33,.034,false);
 }
}
function parkedDigger(g,x,z){
 const s=localBoxGroup(g,x,z,.14), yellowPaint=yellow;
 for(const sg of [-1,1]){
  const dx=sg*.85;
  bx(s,plantRubber,dx,.40,0,.46,.60,2.63);
  for(const dz of [-.89,-.43,.02,.47,.90]){const o=mesh(cylGeo,plantDark,s,dx+sg*.23,.39,dz,.40,.076,.40,false);o.rotation.z=Math.PI/2;}
  for(let j=-5;j<=5;j++)bx(s,plantSteel,dx,.708,j*.219,.463,.028,.084,false);
 }
 mesh(cylGeo,plantDark,s,0,.76,-.16,1.52,.24,1.52);
 bx(s,yellowPaint,0,1.06,-.22,2.08,.52,1.94);
 bx(s,yellowPaint,-.53,1.79,.17,.89,1.03,.98);
 bx(s,plantDark,-.53,1.94,.675,.74,.72,.045,false);
 bx(s,plantGlass,-.991,1.93,.18,.042,.71,.75,false);
 bx(s,plantDark,-.53,2.39,.16,.98,.11,1.045);
 for(let j=-2;j<=2;j++)bx(s,plantDark,.51+j*.10,1.23,-1.193,.048,.18,.027,false);
 const a=[.46,1.20,.64],b=[.47,2.86,1.48],c=[.47,1.77,2.03],d=[.47,.63,2.36];
 beam(s,yellowPaint,a,b,.206);beam(s,yellowPaint,b,c,.194);beam(s,yellowPaint,c,d,.172);
 plantPipe(s,[.56,1.4,.77],[.56,2.74,1.44],.095,plantZinc);
 plantPipe(s,[.61,2.66,1.63],[.61,1.86,1.983],.083,plantSteel);
 bx(s,plantDark,.47,.43,2.43,.72,.43,.68);
 for(let j=-2;j<=2;j++)bx(s,plantSteel,.47+j*.121,.25,2.77,.047,.153,.20,false);
 batch(s);
}
function stagingApron(g,o,w,d,wB,dB){
 const angle=streetFacing(o),rot=Math.abs(Math.sin(angle))>.5,
  W=rot?d:w,D=rot?w:d,B=rot?dB:wB,L=rot?wB:dB,gap=(D-L)/2;
 if(gap<1.55||W<6)return;
 const s=localBoxGroup(g,0,0,angle),face=L/2,band=Math.min(gap-.11,6.4);
 bx(s,loadingFloor,0,.17,face+band*.50,W-.55,.14,band,false);
 for(let i=-1;i<=1;i++){
  const x=i*Math.min(3.78,B*.30);
  for(const k of [-1,1])bx(s,roadPaint,x+k*.97,.25,face+band*.5,.064,.012,band*.80,false);
 }
 if(band>3.5){
  pallet(s,-W*.34,face+band*.52);
  if(W>14)pallet(s,-W*.34+1.24,face+band*.56);
 }
 if(o.type==='contractor'&&W-B>6.6&&D>14){
  container(s,-W/2+1.57,-L*.18,o.id);
  parkedDigger(s,W/2-1.62,-L*.18);
 }
 batch(s);
}
// Water surfaces of modeled utilities should read as water from above,
// without a scene-sized planar mirror or expensive per-basin simulation.
function basinSurface722(tone,turbid){
 const m=new T.MeshPhysicalMaterial({color:tone,roughness:turbid?.39:.19,metalness:.05,clearcoat:turbid?.34:.77,clearcoatRoughness:.28,envMapIntensity:turbid?.78:1.13});
 m.customProgramCacheKey=()=> 'utility-water-722|'+turbid;
 m.onBeforeCompile=sh=>{
  sh.uniforms.basinTime722=waterTime;
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vBasin722;')
    .replace('#include <project_vertex>',`#include <project_vertex>
     vec4 basinP722=vec4(transformed,1.0);
     #ifdef USE_INSTANCING
     basinP722=instanceMatrix*basinP722;
     #endif
     vBasin722=(modelMatrix*basinP722).xyz;
    `);
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vBasin722;uniform float basinTime722;')
    .replace('#include <color_fragment>',`#include <color_fragment>
     vec2 atBasin722=vBasin722.xz;
     float t722=basinTime722*0.76;
     float rBasin722=sin(atBasin722.x*9.1+atBasin722.y*2.3+t722)*.49+
       sin(atBasin722.x*2.21-atBasin722.y*12.0-t722*.64)*.28+
       sin(atBasin722.x*3.1+atBasin722.y*1.23+t722*.35)*.23;
     float aaBasin722=1.-smoothstep(.030,.17,max(length(dFdx(atBasin722)),length(dFdy(atBasin722))));
     diffuseColor.rgb*=1.+rBasin722*aaBasin722*${turbid?'.075':'.108'};
    `).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
      vec3 nBase722=inverseTransformDirection(normal,viewMatrix);
      float high722=smoothstep(.70,.99,nBase722.y)*aaBasin722;
      vec3 tilted722=normalize(nBase722+vec3(cos(atBasin722.x*6.2+atBasin722.y*.7+t722),0.,cos(atBasin722.y*8.3-atBasin722.x*.81-t722*.89))*high722*${turbid?'.026':'.062'});
      normal=normalize(mat3(viewMatrix)*tilted722);
    `);
 };
 return m;
}
const waterTile697=scannedSurface(mat(0xbfc9bd,.86),'concrete_wall_001',3.8,.57,.48);
const waterBlue697=basinSurface722(0x557e88,false),sewageOlive697=basinSurface722(0x64756b,true),
 walkMetal697=mat(0x717a76,.73,.34),bufferZinc697=mat(0xb4bab4,.61,.43),
 brickStation697=scannedSurface(mat(0xa66b56,.95),'red_brick_03',1.79,.37,.47);
function rim697(g,x,z,y,w,d,th,material=plantConcrete){
 for(const side of [-1,1]){
  bx(g,material,x,y,z+side*(d/2-th/2),w,.21,th,false);
  bx(g,material,x+side*(w/2-th/2),y,z,th,.21,d-.1,false);
 }
}
function railing697(g,x,y,z,w,d){
 for(const side of [-1,1]){
  const xx=x+side*(w/2-.074);
  for(const zz of [-d*.38,0,d*.38])bx(g,walkMetal697,xx,y+.38,z+zz,.037,.71,.044,false);
  bx(g,bufferZinc697,xx,y+.72,z,.043,.045,d*.86,false);
  bx(g,walkMetal697,xx,y+.37,z,.037,.037,d*.86,false);
 }
}
function utilityYard(g,o,w,d,cx,cz,angle){
 const s=localBoxGroup(g,cx,cz,angle),type=o.type;
 s.userData.utilityForm697=type;
 bx(s,loadingFloor,0,.119,0,w,.22,d,false);
 if(type==='water'){
  const n=w>=8?2:1,p=w/n,D=Math.min(d*.74,11.6),bw=Math.min(p*.74,6.9),z=-d*.050;
  for(let i=0;i<n;i++){
   const x=(i+.5-n*.5)*p;
   bx(s,waterTile697,x,.298,z,bw+.21,.210,D+.19);
   rim697(s,x,z,.797,bw,D,.159,waterTile697);
   bx(s,waterBlue697,x,.625,z,bw-.30,.039,D-.30,false);
   for(const side of [-1,1]){
    bx(s,waterTile697,x+side*(bw/2-.17),.52,z,.113,.49,D-.23,false);
    bx(s,waterTile697,x,.535,z+side*(D/2-.161),bw-.21,.47,.135,false);
   }
   for(let k=-1;k<=1;k++){
    bx(s,waterTile697,x+k*bw*.225,.657,z,.073,.12,D*.86,false);
    for(let j=-1;j<=1;j++)bx(s,bufferZinc697,x+k*bw*.225,.738,z+j*D*.28,.058,.041,.21,false);
   }
   const cross=bw+.19,zm=z+D*.368;
   bx(s,walkMetal697,x,.891,zm,cross,.067,.53,false);
   const q=localBoxGroup(s,x,zm,Math.PI/2);
   railing697(q,0,.92,0,.51,cross);
   plantPipe(s,[x,.39,z-D*.505],[x,.98,z-D*.505],.116,plantSteel);
   mesh(cylGeo,plantSteel,s,x+.42,.789,z-D*.51,.251,.26,.251,false);
  }
  if(w>9&&d>8)plantPipe(s,[-w*.39,.22,d*.43],[w*.39,.22,d*.43],.102,bufferZinc697);
 }else if(type==='sewage'){
  const n=w>=9.15?2:1,p=w/n,D=Math.min(p*.75,d*.66,8.9),z=-d*.055;
  for(let i=0;i<n;i++){
   const x=(i+.5-n*.5)*p,rr=D*.50;
   mesh(cylGeo,plantConcrete,s,x,.67,z,D,1.08,D);
   mesh(cylGeo,sewageOlive697,s,x,1.24,z,D-.19,.045,D-.19,false);
   const border=new T.TorusGeometry(rr-.042,.065,6,26);
   const ring=new T.Mesh(border,bufferZinc697);ring.rotation.x=Math.PI/2;ring.position.set(x,1.279,z);s.add(ring);
   const bridge=localBoxGroup(s,x,z,i?.23:-.18);
   bx(bridge,plantSteel,0,1.443,0,D*.89,.120,.46,false);
   bx(bridge,bufferZinc697,0,1.541,0,D*.86,.075,.42,false);
   mesh(cylGeo,plantZinc,s,x,1.438,z,.46,.56,.46,false);
   mesh(cylGeo,plantSteel,s,x,1.777,z,.35,.125,.35,false);
   const left=localBoxGroup(bridge,0,0,Math.PI/2);
   railing697(left,0,1.566,0,.41,D*.86);
   for(let j=0;j<4;j++){
    const off=(j-1.5)*D*.172;
    bx(bridge,plantSteel,off,1.445,.30,.054,.43,.049,false);
   }
   plantPipe(s,[x+rr*.77,.31,z+rr*.65],[x+rr*.77,1.02,z+rr*.65],.139,plantSteel);
  }
  if(d>D+2.1&&w>7){
   const z0=d*.361,d0=Math.min(d*.175,2.3);
   bx(s,waterTile697,0,.28,z0,w*.71,.29,d0,false);
   bx(s,sewageOlive697,0,.445,z0,w*.65,.035,d0*.77,false);
   for(let k=-2;k<=2;k++)bx(s,bufferZinc697,k*w*.12,.494,z0,.06,.095,d0*.78,false);
  }
 }else{
  const n=Math.min(4,Math.max(1,Math.floor(w/3.4))),p=w/n;
  const tr=Math.min(d*.37,1.75);
  for(let i=0;i<n;i++){
   const x=(i+.5-n*.5)*p,z=d*.070;
   bx(s,industrialStone690,x,.325,z,p*.69,.27,Math.min(d*.65,2.92));
   bx(s,plantSteel,x,1.32,z,p*.54,1.47,tr);
   const cap=mesh(cylGeo,plantDark,s,x,2.13,z,p*.44,.21,p*.44,false);cap.scale.z=Math.min(tr,p*.44);
   for(const sg of [-1,1])for(let q=-2;q<=2;q++)bx(s,plantDark,x+q*p*.085,1.28,z+sg*tr*.50,.059,1.15,.137,false);
   for(let q=-1;q<=1;q++){
    const u=x+q*p*.142;plantFinials(s,u,2.37,z-.19,.34);
    plantPipe(s,[u,2.51,z-.19],[u,2.73,z-.59],.057,bufferZinc697);
   }
  }
  if(d>=5&&w>=6){
   for(const j of [-1,1]){
    const zz=d*j*.33,H=j>0?3.76:4.47;
    for(const k of [-1,1]){
     const x=k*w*.41;
     bx(s,plantSteel,x,H*.5,zz,.116,H,.126,false);
     beam(s,bufferZinc697,[x-.39,H-.75,zz],[x,H-.10,zz],.063);
     beam(s,bufferZinc697,[x+.39,H-.75,zz],[x,H-.10,zz],.063);
    }
    bx(s,plantSteel,0,H,zz,w*.88,.115,.19,false);
    for(let i=-1;i<=1;i++)plantFinials(s,i*w*.225,H+.17,zz,.271);
   }
   for(let i=-1;i<=1;i++)beam(s,plantDark,[i*w*.225,3.93,d*.33],[i*w*.225,4.64,-d*.33],.033);
  }
 }
 batch(s);
}
function utilityCompound(g,o,w,d,cx,cz,angle){
 const s=localBoxGroup(g,cx,cz,angle),t=o.type;
 if(d<5.6||w<5.8){utilityYard(s,o,w,d,0,0,0);return s;}
 const back=d*(t==='power'?.30:t==='sewage'?.29:.32),lead=d-back,bz=-d/2+back/2;
 const base=t==='power'?plantPanel[1]:t==='sewage'?brickStation697:waterTile697,H=t==='power'?3.38:t==='sewage'?3.06:2.91;
 utilityYard(s,o,w,lead,0,-d/2+back+lead/2,0);
 // The equipment building has a recessed envelope, not a painted box.
 // Machinery functions are recognizable from every side of the same lot.
 const shed=localBoxGroup(s,0,bz,0);shed.userData.utilityEnvelope724=t;
 const sideDepth=Math.max(1.05,back);
 bx(shed,blockJoint,0,H/2,0,w-.59,H-.13,sideDepth-.53);
 bx(shed,plantConcrete,0,.20,0,w,.24,sideDepth,false);
 for(const [rotation,x,z,span,yard] of [[0,0,sideDepth/2,w,true],[Math.PI,0,-sideDepth/2,w,false],[Math.PI/2,w/2,0,sideDepth,false],[-Math.PI/2,-w/2,0,sideDepth,false]]){
  const face=localBoxGroup(shed,x,z,rotation),count=Math.max(1,Math.min(6,Math.round(span/(t==='sewage'?3.5:3.05)))),pitch=(span-.16)/count;
  const slots=[];
  for(let j=0;j<count;j++){
   const center=(j+.5-count/2)*pitch,door=yard&&j===Math.floor(count/2),
    vent=t==='power'||t==='sewage'&&(j+count)%2===0;
   const width=door?Math.min(1.17,pitch*.72):Math.min(pitch*.57,vent?1.53:1.8);
   const sill=door?.20:vent?1.42:1.06,h=door?Math.min(2.10,H-.47):vent?.74:1.14;
   slots.push({x:center,w:Math.max(.32,width),y:sill,h,door,vent});
  }
  pocketWall(face,base,0,0,-.07,span,H,slots,.14);
  for(const slot of slots){
   const midY=slot.y+slot.h*.5;
   if(slot.door){
    const door=t==='sewage'?plantDark:plantPanel[0];
    bx(face,door,slot.x,midY,-.176,slot.w-.041,slot.h-.038,.053,false);
    for(const k of [-1,1])bx(face,bufferZinc697,slot.x+k*slot.w*.478,midY,-.056,.040,slot.h,.07,false);
    bx(face,plantGlass,slot.x,slot.y+slot.h*.71,-.137,slot.w*.67,.41,.019,false);
    bx(face,walkMetal697,slot.x+slot.w*.33,midY-.11,-.075,.086,.047,.039,false);
    bx(face,plantConcrete,slot.x,.215,.062,slot.w+.099,.117,.235,false);
   }else if(slot.vent){
    bx(face,plantDark,slot.x,midY,-.195,slot.w,slot.h,.043,false);
    for(let b=0;b<5;b++){
     const y=slot.y+(b+.5)*slot.h/5;
     bx(face,bufferZinc697,slot.x,y,-.043,slot.w-.044,.052,.096,false);
    }
   }else{
    windowJack(face,slot.x,midY,slot.w,slot.h,2,(o.id+count+Math.floor(midY*10))%31,true);
    bx(face,bufferZinc697,slot.x,slot.y-.035,.051,slot.w+.11,.069,.173,false);
   }
  }
  bx(face,industrialStone690,0,.22,.014,span,.26,.071,false);
  bx(face,t==='sewage'?blockSill:bufferZinc697,0,H-.126,.027,span,.097,.104,false);
  const drain=span*.43;
  if(span>=2.5)plantPipe(face,[drain,.274,.095],[drain,H-.097,.095],.062,bufferZinc697);
  if(yard)plantSign(face,t,-w*.015,H-.43,.115,Math.min(w*.58,6.2),o.id);
  batch(face);
 }
 bx(shed,t==='power'?plantSteel:roofMembrane,0,H+.084,0,w+.10,.154,sideDepth+.10,false);
 rooftopHardware(s,o,w*.77,back*.71,H+.12,'industrial');
 batch(s);return s;
}
function plantSideTanks(g,o,w,d,W,D){
 const angle=streetFacing(o),rot=Math.abs(Math.sin(angle))>.5,
   width=rot?d:w,depth=rot?w:d,bw=rot?D:W,bd=rot?W:D;
 const gap=(width-bw)/2;
 if(gap<3.85||depth<14)return;
 const s=localBoxGroup(g,0,0,angle),x=-width*.5+gap*.50,r=Math.min(2.78,gap*.77);
 for(let j=0;j<2;j++){
  const z=-bd*.30+j*3.77,H=3.25+j*1.11;
  bx(s,plantConcrete,x,.29,z,r+.58,.24,r+.69);
  mesh(cylGeo,plantZinc,s,x,H*.5+.42,z,r,H,r);
  mesh(cylGeo,plantSteel,s,x,H+.46,z,r+.08,.17,r+.08);
  for(let y=1.05;y<H;y+=.97)mesh(cylGeo,plantCap,s,x,y,z,r+.034,.055,r+.034,false);
  plantPipe(s,[x,H+.40,z],[x,H+1.00,z],.18);
  plantPipe(s,[x,H+1.00,z],[x+r*.43,H+1.00,z],.19);
  plantPipe(s,[x+r*.43,H+1.00,z],[x+r*.43,.56,z],.19);
  for(const sg of [-1,1])bx(s,plantSteel,x+sg*r*.20,H*.50+.37,z+r*.51,.06,H,.073,false);
  for(let y=.56;y<H+.40;y+=.34)bx(s,plantSteel,x,y,z+r*.51,r*.40,.054,.06,false);
 }
 batch(s);
}
function gridIndustry(g,o,p,b,edges,rects,h,angle){
 const rotated=Math.abs(Math.sin(angle))>.5,w=rotated?b.d:b.w,d=rotated?b.w:b.d,
       x=b.x+b.w/2-p.w/2,z=b.z+b.d/2-p.d/2,make=['factory','contractor','warehouse'].includes(o.type);
 if(b.rectangular&&w>=6&&d>=5){
  if(make)industrialShell(g,o,w-.38,d-.38,h,x,z,angle);else utilityCompound(g,o,w-.42,d-.42,x,z,angle);
 }else if(make){
  // Keep L-shaped/painted footprints intact; one continuous body, detailed facing
  // only on outside edges, and small mechanical roof details inside painted cells.
  for(const r of rects){
   const cx=r.x+r.w/2-p.w/2,cz=r.z+r.d/2-p.d/2;
   bx(g,plantPanel[o.id%3],cx,h*.5,cz,r.w,h,r.d);
   if(r.w>=5.5&&r.d>=4){const s=localBoxGroup(g,cx,cz,0);roofAssembly(s,r.w-.14,r.d-.14,h,1);exhaustPlant(s,r.w-.24,r.d-.24,h,1);batch(s);}
  }
  const f=frontWall(edges,o);
  for(const e of edges){
   const along=e.axis==='z',X=along?e.start+e.length/2-p.w/2:e.line-p.w/2,Z=along?e.line-p.d/2:e.start+e.length/2-p.d/2;
   const facing=along?(e.side===1?0:Math.PI):e.side*Math.PI/2, s=localBoxGroup(g,X,Z,facing);
   const count=clamp(Math.round(e.length/3.9),1,8),distance=e.length/count;
   for(let i=0;i<count;i++){
    const dx=(i+.5)*distance-e.length/2;
    if(e===f&&distance>=2.3){
      const wh=Math.min(3.15,h*.58),bw=Math.min(3.12,distance*.64);
      bx(s,plantDark,dx,.23+wh*.5,.042,bw+.13,wh+.12,.080,false);
      bx(s,plantPanel[(o.id+i)%3],dx,.23+wh*.49,.087,bw-.067,wh-.10,.033,false);
      for(let y=.36;y<wh+.12;y+=.18)bx(s,plantSteel,dx,y,.113,bw-.10,.021,.030,false);
    }
    else if(distance>=1.45)win(s,dx,h*.62,.019,Math.min(distance*.52,1.55),.81,0,o.id%5);
   }
   if(e===f)plantSign(s,o.type,0,h-.61,.046,Math.min(e.length*.68,7.5),o.id);
   batch(s);
  }
 }else{
  for(const r of rects){
   const cx=r.x+r.w/2-p.w/2,cz=r.z+r.d/2-p.d/2;
   if(r.w>=4&&r.d>=3.65)utilityYard(g,o,r.w-.28,r.d-.26,cx,cz,0);
   else bx(g,plantConcrete,cx,.23,cz,r.w-.035,.15,r.d-.035,false);
  }
 }
}

const civicPanel=mat(0xb4bbc0,.86),civicDatum=mat(0x546171,.70),civicEntry=mat(0xa8b7bc,.67),
  civicService=mat(0x64767a,.71),civicAccent={koban:mat(0x275478,.71),police:mat(0x2c4666,.76),fire:mat(0xaa4438,.65)},
  civicBrick=customMat('japanese-brick',3,0xc1b5a3,.86,.28),
  stationGlow=mat(0xe9c7bd,.54),stationBeacon=mat(0xd33e37,.41,.06),apparatusRed=mat(0x9d342a,.44,.23),apparatusGlass=mat(0x536a78,.33,.19);
warmWindow(stationGlow,0xffddd1,1.19);warmWindow(stationBeacon,0xff281c,.43);
function civicSign(g,o,X,Y,Z,w){
 const m=labelMats[o.type];if(!m||w<1.0)return;
 const o2=new T.Mesh(new T.PlaneGeometry(w,.53),m);o2.position.set(X,Y,Z);g.add(o2);
}
function engineDisplay(g,x,z,w,scale){
 // A parked appliance in the station bay, not a simulated dispatched vehicle.
 const root=localBoxGroup(g,x,z,0);root.scale.setScalar(scale);
 bx(root,plantDark,0,.52,0,2.05,.54,4.72);
 for(const x of [-.95,.95])for(const z of [-1.56,1.46]){
  const i=mesh(cylGeo,plantRubber,root,x,.43,z,.74,.27,.74,false);i.rotation.z=Math.PI/2;
  const rim=mesh(cylGeo,plantZinc,root,x+Math.sign(x)*.15,.43,z,.40,.028,.40,false);rim.rotation.z=Math.PI/2;
 }
 bx(root,apparatusRed,0,1.38,1.24,2.06,1.48,1.97);
 bx(root,apparatusRed,0,1.49,-.97,2.10,1.88,2.61);
 bx(root,stationGlow,0,1.48,2.247,1.94,.096,.065,false);
 bx(root,plantDark,0,1.01,2.26,1.30,.284,.085,false);
 bx(root,apparatusGlass,0,1.91,2.243,1.84,.63,.058,false);
 bx(root,plantZinc,0,.71,2.273,2.12,.118,.125,false);
 for(const direction of [-1,1]){
  bx(root,apparatusGlass,direction*1.059,1.93,1.28,.037,.43,1.29,false);
  bx(root,plantZinc,direction*1.058,1.45,-.96,.042,1.21,1.91,false);
  for(let n=-4;n<=4;n++)bx(root,plantSteel,direction*1.086,1.45+n*.121,-.96,.027,.046,1.89,false);
  bx(root,stationBeacon,direction*.57,2.249,1.27,.38,.104,.132,false);
  bx(root,plantZinc,direction*.34,2.50,-.95,.047,.076,2.22,false);
 }
 for(let n=-5;n<=5;n++)bx(root,plantZinc,0,2.54,-.95+n*.147,.71,.039,.045,false);
 batch(root);
}
function civicDoor(g,w,H,y,z,accent){
 bx(g,civicDatum,0,y+1.40,z,w+.145,2.59,.16,false);
 bx(g,plantGlass,0,y+1.41,z+.07,w-.08,2.42,.061,false);
 bx(g,plantZinc,0,y+1.41,z+.112,.059,2.47,.062,false);
 for(const k of [-1,1]){
  bx(g,plantZinc,k*w*.23,y+1.14,z+.131,.125,.071,.043,false);
  bx(g,accent,k*(w/2+.16),y+1.39,z+.027,.082,2.6,.122,false);
 }
}
function civicStation(g,o,w,d,H,cx,cz,angle){
 const root=localBoxGroup(g,cx,cz,angle),type=o.type,front=d/2,accent=civicAccent[type],
       f=Math.max(1,o.floors||defaultFloors[type]||1),fire=type==='fire',
       recess=fire?Math.min(4.80,d*.47):Math.min(1.88,d*.30),
       style=type==='koban'?civicBrick:civicPanel,back=d-recess,
       lower=fire?Math.min(3.90,H*.68):Math.min(3.22,H*.81);
 bx(root,plantConcrete,0,.263,0,w,.25,d);
 bx(root,style,0,H*.50,-recess/2,w,H,back);
 bx(root,style,0,(H+lower)/2,front-recess/2,w,H-lower,recess);
 const bays=clamp(Math.floor(w/(fire?5.25:4.1)),1,5),width=w/bays;
 if(fire){
  for(let i=0;i<bays;i++){
   const x=(i+.5)*width-w/2,z=front-.31;
   bx(root,civicDatum,x-width/2+.08,lower*.50,z,.14,lower,.29,false);
   bx(root,apparatusRed,x,lower+.14,z,width-.16,.27,.25);
   bx(root,loadingFloor,x,.42,front-recess/2,width-.097,.054,recess-.19,false);
   bx(root,plantRubber,x,lower-.20,z-.15,width-.21,.88,.052,false);
   const showVehicle=i%2!==1&&width>=3.05&&recess>=3.45;
   if(!showVehicle)loadingBay(root,x,.42,z-.12,Math.min(3.47,width-.23),lower-.38,o.id+i);
   else{
    engineDisplay(root,x,front-recess*.535,Math.min(width-1,2.1),Math.min(.83,recess*.165));
    bx(root,plantWorkLight,x,lower-.04,front-recess*.58,width*.54,.106,.122,false);
    fixtureAnchor(g,root,x,lower-.30,front-recess*.49,12,0xf0f5ff);
    bx(root,plantSteel,x,lower-.11,z-.59,width-.285,.098,.64,false);
   }
  }
 }else{
  for(let i=0;i<bays;i++){
   const x=(i+.5)*width-w/2,z=front-recess*.74;
   bx(root,civicService,x-width*.5+.14,lower/2,front-.14,.23,lower,.262);
   const entry=i===Math.floor(bays*.51);
   if(entry){
    const face=localBoxGroup(root,x,z,0);civicDoor(face,Math.min(width*.78,2.38),H,.23,0,accent);
    bx(face,loadingFloor,0,.418,front-z-.37,Math.min(width*.89,2.64),.047,.65,false);
   }else{
    bx(root,style,x,lower*.50,z,width-.22,lower-.12,.099,false);
    win(root,x,1.88,z+.080,Math.min(2.53,width*.73),1.62,0,(o.id+i)%5);
   }
   bx(root,plantWorkLight,x,lower-.091,front-recess*.45,.50,.076,.154,false);
  }
 }
 const ribbon=fire?accent:civicDatum;
 bx(root,ribbon,0,lower+.40,front-.073,w,.51,.167);
 civicSign(root,o,0,lower+.414,front+.028,Math.min(w*.59,8.2));
 for(const side of [-1,1]){
  bx(root,style,side*(w/2-.102),lower*.50,front-recess*.5,.20,lower+.10,recess);
  bx(root,civicDatum,side*(w/2+.014),.53,-.065,.049,.55,d-.18,false);
  for(let z=-d/2+.90;z<front-recess-.44;z+=2.93){
   bx(root,plantSteel,side*(w/2+.02),H*.53,z,.059,H*.87,.052,false);
   for(let i=0;i<f;i++)win(root,side*(w/2+.051),1.80+i*H/f,z+.55,Math.min(1.45,d*.17),.97,side*Math.PI/2,(o.id+i+1)%5);
  }
 }
 for(let i=0;i<f;i++){
  const y=1.76+i*H/f;if(y>H-.64)break;
  for(let x=-w/2+.96;x<w/2-.48;x+=2.35)win(root,x,y,-d/2-.034,Math.min(1.36,w*.20),.96,Math.PI,(o.id+i+3)%5);
  if(y>lower+1.0)for(let x=-w/2+.96;x<w/2-.48;x+=2.35)win(root,x,y,front+.05,Math.min(1.42,w*.21),1.15,0,(o.id+i)%5);
 }
 bx(root,roofMembrane,0,H+.065,0,w,.13,d,false);rooftopHardware(root,o,w,d,H+.14,"civic");
 for(const side of [-1,1]){
  bx(root,civicDatum,side*(w/2-.091),H+.17,0,.165,.27,d);
  bx(root,civicDatum,0,H+.17,side*(d/2-.091),w,.27,.165);
 }
 if(w>=8&&d>=8){
  bx(root,style,w*.27,H+.56,-d*.24,w*.20,1.01,d*.21);
  bx(root,plantSteel,w*.27,H+1.11,-d*.24,w*.203,.108,d*.214,false);
  for(let i=-1;i<=1;i++)bx(root,plantGlass,i*w*.12,H+.185,-d*.02,.74,.15,Math.min(2.2,d*.34),false);
 }
 if(type==='koban'){
  mesh(cylGeo,stationBeacon,root,w*.30,Math.min(H-.27,lower+.19),front-.19,.32,.29,.32,false);
  bx(root,stationGlow,w*.30,lower-.20,front-.10,.11,.18,.063,false);
 }else if(type==='police'){
  const tx=w*.26,tz=front-.38;
  plantPipe(root,[tx,H+.13,tz],[tx,H+2.37,tz],.075,plantZinc);
  bx(root,civicAccent.police,tx+.32,H+2.08,tz,.64,.36,.048,false);
 }
 batch(root);

 return root;
}
// Compact Japanese school wing. The school and its rooms follow the user's
// painted lot, without adding a field, path, or land outside that footprint.
const schoolWall747=mat(0xd9cbb1,.88),schoolEdge747=mat(0x5e796d,.8),
 schoolSign747=makeLabel('小 学 校','#4c6864','#ffffff',256), warehouseSign747=makeLabel('物流センター','#37515e','#fff',256);
function schoolHouse747(root,o,w,d,x,z,yaw,floors){
 const g=localBoxGroup(root,x,z,yaw),step=3.5,h=floors*step;
 bx(g,ashlar630,0,.21,0,w,.30,d);
 bx(g,schoolWall747,0,h*.50+.18,0,w-.08,h,d-.08);
 for(const [a,u,v,len,front] of [[0,0,d/2,w,true],[Math.PI,0,-d/2,w,false],[Math.PI/2,w/2,0,d,false],[-Math.PI/2,-w/2,0,d,false]]){
  const face=localBoxGroup(g,u,v,a),bays=Math.max(1,Math.floor(len/3.3)),span=len/bays;
  for(let f=0;f<floors;f++){
   const y=f*step;
   bx(face,schoolEdge747,0,y+.45,-.033,len-.09,.238,.093,false);
   for(let i=0;i<bays;i++){
    const sx=(i+.5-bays/2)*span,door=front&&f===0&&i===Math.floor(bays/2);
    const ww=Math.min(span*.78,2.72),wh=door?2.18:front||a===Math.PI?1.39:1.07;
    const cy=y+(door?1.32:1.99);
    bx(face,schoolEdge747,sx,cy,.018,ww+.093,wh+.12,.083,false);
    for(let j=-1;j<=1;j++)bx(face,blockPane[(o.id+f+i)%4],sx+j*ww/3,cy,.068,ww*.30,wh,.028,false);
    const lip=door?.17:.106;
    bx(face,schoolWall747,sx,cy+wh/2+.08,.037,ww+.16,.066,lip,false);
    if(door&&span>=2.2)bx(face,schoolEdge747,sx,2.64,.055,ww+.12,.13,.21,false);
   }
  }
  if(front&&len>=5){
   const b=new T.Mesh(new T.PlaneGeometry(Math.min(len*.43,3.25),.51),schoolSign747);
   b.position.set(0,h-.39,.039);face.add(b);
  }
  for(const side of [-1,1])bx(face,schoolEdge747,side*(len/2-.105),h*.52,.026,.103,h,.095,false);
  batch(face);
 }
 bx(g,roofMembrane,0,h+.226,0,w+.06,.12,d+.06);
 for(const k of [-1,1]){
  bx(g,schoolWall747,k*(w/2-.071),h+.38,0,.14,.31,d);
  bx(g,schoolWall747,0,h+.38,k*(d/2-.071),w,.31,.14);
 }
 if(w>=12&&d>=8)rooftopHardware(g,o,w*.83,d*.78,h+.285,'civic');
 batch(g);
}
const civicBuilding=t=>t==='fire'||t==='police'||t==='koban';

// The modeled site follows the saved footprint. This is appearance only;
// grid occupancy, access, capacity and routing continue to use the original state.
const siteStone=customMat('japanese-brick',3,0xa7a39b,.93,.49),siteSoil=mat(0x443a2b,.96),
 siteMortar=mat(0x62635c,.88),siteWire=mat(0x747d77,.60,.24),
 sitePath=mat(0x9d9d8d,.94),sitePost=mat(0x4b504a,.62,.21),siteBed=mat(0x304d27,.92);
function siteBedRun(g,x,z,w,d,seeds,r,treeHeight=0){
 if(w<.68||d<.62)return;
 bx(g,siteStone,x,.187,z,w,.18,d,false);
 bx(g,siteSoil,x,.287,z,w-.15,.065,d-.15,false);
 if(treeHeight){
  const t=tree(g,x,z,treeHeight);
  if(treeHeight>.56&&treeHeight<.89&&r()<.50){
   const scale=6.35;
   installTownKit(t,'jkr',0,0,0,0,[scale*.78,scale*1.24,scale*.78],{tree:true,cast:true});
  }
 }
 for(let i=0;i<seeds;i++){
  const xx=x+(r()-.5)*(w-.43),zz=z+(r()-.5)*(d-.36),ss=.24+r()*.29;
  const tuft=hedge(g,xx,zz,ss*(1.25+r()),ss*1.27,ss*(.77+r()*.46));tuft.position.y=.291;
 }
}
function courtyard(g,o,p,w,d,W,D){
 const type=o.type,r=artRandom(o.id*3491+2703),face=streetFacing(o);
 if(['field','tree','parkingLot','parkingGarage','water','sewage','power'].includes(type))return;
 const rot=Math.abs(Math.sin(face))>.5,siteW=rot?d:w,siteD=rot?w:d,bw=rot?D:W,bd=rot?W:D;
 const plot=localBoxGroup(g,0,0,face),garden=type==='house'||type==='apartment'||type==='mansion',publicSite=['koban','police','fire'].includes(type),plant=['factory','contractor'].includes(type);
 const sx=(siteW-bw)/2, sz=(siteD-bd)/2,dirX=Math.round(Math.cos(face)),dirZ=Math.round(Math.sin(face));
 const clear=(x,z,hx,hz)=>{
  if(Math.abs(x)+hx>siteW/2-.018||Math.abs(z)+hz>siteD/2-.018)return false;
  if(!p)return Math.abs(x)-hx>=bw/2+.09||Math.abs(z)-hz>=bd/2+.09;
  const wx=x*dirX+z*dirZ,wz=z*dirX-x*dirZ, ex=Math.abs(dirX)*hx+Math.abs(dirZ)*hz,ez=Math.abs(dirZ)*hx+Math.abs(dirX)*hz;
  for(let k=Math.floor(wx-ex+p.w/2);k<=Math.floor(wx+ex+p.w/2);k++)
   for(let j=Math.floor(wz-ez+p.d/2);j<=Math.floor(wz+ez+p.d/2);j++)
    if(k<0||k>=p.w||j<0||j>=p.d||p.cells[j*p.w+k]!=='G')return false;
  return true;
 };
 if(garden){
  if(type==='house'&&!p&&sz>=.80){
   // The gate and walk lead to the actual entry of each house model.
   const vr=Math.floor(artRandom(o.id*13373+6229)()*5),x=(vr%2===0?1:-1)*(bw-.96)*.263;
   const streetEdge=siteD/2-.06,depth=sz-.04,start=bd/2+.015,z=(streetEdge+start)/2;
   bx(plot,siteStone,x,.171,z,1.19,.065,depth,false);
   for(let a=0;a<Math.floor(depth/.54);a++)
    bx(plot,concrete,x,.211,start+.30+a*.54,1.09,.017,.46,false);
   const postZ=streetEdge-.15;
   bx(plot,sitePost,x-.69,.45,postZ,.142,.68,.154,false);
   bx(plot,roofAlum,x-.69,.817,postZ+.062,.233,.10,.221,false);
   bx(plot,siteBed,x+1.12,.235,postZ-.49,.54,.16,.90,false);
  }
  // House plot gives the rear and the side an identity, not only the entrance.
  for(const s of [-1,1]){
   const x=s*(siteW/2-1.46),z=-siteD/2+2.26; 
   if(clear(x,z,1.10,1.03)){
    siteBedRun(plot,x,z,2.12,1.95,7,r,s===1?.66+r()*.27:(o.id%3===1?.62+r()*.18:0));
    if(type==='house'&&clear(x,z+2.4,.37,.75)&&o.id%3!==0){
     const a=z+2.4;
     for(let m=-1;m<=1;m++)bx(plot,sitePath,x,.167,a+m*.51,.57,.047,.38,false);
    }
   }
   const fenceX=s*(siteW/2-.49),fenceZ=-siteD/2+Math.min(4.2,siteD*.22);
   const length=Math.min(siteD*.35,6.9);
   if(defs[type][6]!=='home'&&clear(fenceX,fenceZ,.12,length/2)){
    bx(plot,siteStone,fenceX,.258,fenceZ,.20,.24,length,false);
    for(let j=0;j<Math.floor(length/.48);j++)bx(plot,siteWire,fenceX,.666,fenceZ-length*.47+j*.48,.065,.60,.043,false);
    for(let h of [.41,.91])bx(plot,sitePost,fenceX,h,fenceZ,.057,.065,length,false);
   }
  }
 }else if(type!=='park'){
  // Offices/civic and commercial frontage uses engineered tree pits rather than random grass.
  for(const s of [-1,1]){
   const w0=plant?1.24:Math.min(3.1,siteW*.21),dd=plant?Math.min(5,siteD*.30):1.48;
   const x=s*(siteW/2-w0/2-.38),z=(garden||publicSite||type==='office'||type==='tower')?siteD/2-dd/2-.48:-siteD/2+dd/2+.39;
   if(!clear(x,z,w0/2,dd/2))continue;
   siteBedRun(plot,x,z,w0,dd,plant?6:9,r,plant?0:(.75+r()*.37));
  }
  if(plant&&!p&&sx>1.25&&sz>1.05){
   const run=siteW-1.2,z=-siteD/2+.40;
   bx(plot,siteStone,0,.222,z,run,.24,.21,false);
   for(let i=0;i<Math.ceil(run/1.9);i++)bx(plot,sitePost,-run/2+i*1.86,1.06,z,.073,1.65,.073,false);
   for(let ht of [.55,1.68])bx(plot,siteWire,0,ht,z,run,.034,.041,false);
   for(let i=-(run/2)+.12;i<run/2;i+=.30)bx(plot,siteWire,i,1.08,z,.016,1.14,.023,false);
  }
 }
 batch(plot);
}

// Weather marks in metre-space, so resizing a lot does not stretch construction details.
function exteriorFinish(material,kind){
 const old=material.onBeforeCompile,key=material.customProgramCacheKey();
 material.customProgramCacheKey=()=>key+'|urban-finish:'+kind;
 material.onBeforeCompile=shader=>{
  old.call(material,shader);
  shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vTownFinish;')
   .replace('#include <project_vertex>',`#include <project_vertex>
    vec4 finishP=vec4(transformed,1.);
    #ifdef USE_INSTANCING
     finishP=instanceMatrix*finishP;
    #endif
    vTownFinish=(modelMatrix*finishP).xyz;`);
  shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>
   varying vec3 vTownFinish;
   float facHash(vec2 p){p=fract(p*vec2(.3183099,.3678794)+.27);p*=18.;return fract(p.x*p.y*(p.x+p.y));}
   float facNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
   return mix(mix(facHash(i),facHash(i+vec2(1,0)),f.x),mix(facHash(i+vec2(0,1)),facHash(i+vec2(1,1)),f.x),f.y);}
  `).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
   vec3 gradFac=normalize(cross(dFdx(vTownFinish),dFdy(vTownFinish))+vec3(1e-18));
   float vertical=1.-smoothstep(.24,.87,abs(gradFac.y));
   vec2 facadeXZ=vTownFinish.xz;float hFac=vTownFinish.y;
   float alongFac=abs(gradFac.x)>abs(gradFac.z)?facadeXZ.y:facadeXZ.x;
   float facLarge=facNoise(vec2(alongFac*.42,hFac*.63));
   float facGrime=facNoise(vec2(alongFac*5.3,hFac*.35)+facLarge*.30);
   float facBase=exp(-max(hFac-.17,0.)*2.15);
   float facMottle=facNoise(facadeXZ*.88);
   float facTone=1.;
   ${kind==='wall'?`
     facTone=(.90+facLarge*.17)-vertical*(facBase*.19+smoothstep(.57,.90,facGrime)*.16);
     diffuseColor.rgb*=mix(vec3(1.),vec3(.83,.86,.81),vertical*facBase*.62);
   `:kind==='roof'?`
     float plank=facadeXZ.x*3.25+facadeXZ.y*.08;
     float seam=(1.-smoothstep(.026,.09,abs(fract(plank)-.5)));
     float edgeFade=1.-smoothstep(.16,.48,fwidth(plank));
     facTone=(.86+facMottle*.27)-seam*edgeFade*.14*(1.-vertical);
   `:`
     facTone=(.93+facMottle*.19)-(1.-vertical)*smoothstep(.51,.89,facNoise(facadeXZ*3.9))*.21;
   `}
   diffuseColor.rgb*=facTone;
  `);
 };
}
for(const m of [...wallMats,archPlaster,archSiding,facadeConcrete,foundation,...plantPanel])exteriorFinish(m,'wall');
for(const m of [roofMembrane,...plantRoof,...[0,1,2,3].map(roofm)])exteriorFinish(m,'roof');
for(const m of [gravelmat,siteStone])exteriorFinish(m,'yard');

const roofPiping=mat(0x4f5555,.61,.27),roofPlate=mat(0x9b9d94,.86),
 roofShade=mat(0x383d3d,.79,.23),roofAlum=mat(0xaaaba1,.63,.32),
 roofFan=mat(0x5b6666,.78,.35);
function rooftopHardware(g,o,w,d,y,kind){
 if(w<7.4||d<6.6)return;
 const r=artRandom(9137+20983*o.id),size=kind==='industrial'?1.36:kind==='tower'?1.18:.86;
 const count=kind==='industrial'?Math.min(7,Math.floor(w/3.75)):kind==='tower'?4:kind==='retail'?2:3;
 const z=-d*.29,frontKind=kind==='retail';
 for(let k=0;k<count;k++){
  const x=(k-(count-1)*.5)*Math.min(w*.74/count,2.8)+(r()-.5)*.43;
  const zz=z+(r()-.5)*d*.045, h=(.37+r()*.35)*size;
  bx(g,roofPiping,x,y+.10,zz,size*1.43,.17,size*1.17,false);
  bx(g,roofAlum,x,y+.17+h/2,zz,size*1.32,h,size*1.08);
  bx(g,roofShade,x,y+.20+h/2,zz+size*.545,size*1.12,h*.69,.039,false);
  for(let i=1;i<=4;i++)bx(g,roofFan,x,y+.21+h*(i/6),zz+size*.583,size*1.14,.034,.030,false);
  bx(g,roofPlate,x,y+.17+h,zz,size*1.39,.062,size*1.12,false);
  const fanX=x+(k%2?.17:-.12)*size,fanY=y+h+.21;
  mesh(cylGeo,roofShade,g,fanX,fanY,zz,size*.63,.031,size*.63,false);
  for(let i=0;i<3;i++){
   const rotor=bx(g,roofFan,fanX,fanY+.026,zz,size*.49,.014,.045,false);
   rotor.rotation.y=i*Math.PI/3;
  }
  if(k<count-1)bx(g,roofPiping,x+Math.min(w*.74/count,2.8)*.45,y+.18,zz-size*.60,Math.min(w*.74/count,2.8)+.24,.056,.066,false);
 }
 if(frontKind&&d>9){
  const x=-w*.36, zz=d*.17;
  bx(g,roofPlate,x,y+.115,zz,1.26,.21,1.03,false);
  bx(g,roofAlum,x,y+.43,zz,.71,.55,.59,false);
  for(let k=0;k<3;k++){
   bx(g,roofShade,x,y+.52+k*.061,zz,.83,.041,.70,false);
   bx(g,roofAlum,x,y+.55+k*.061,zz,.89,.035,.76,false);
  }
 }
}
function storeService(g,type,w,d,h,bulk){
 const dock=type==='shop',r=type==='restaurant',wide=w>=9&&d>=8;
 if(!wide)return;
 // Separate rear service elevations: silhouette and materials belong to each business type.
 const rear=localBoxGroup(g,0,-d/2,Math.PI);
 const unitWidth=Math.min(w*.39,4.8),dr=unitWidth*.43;
 const doorX=dock?-w*.32:w*.27;
 bx(rear,foundation,0,.25,.037,w-.12,.30,.074,false);
 bx(rear,roofShade,doorX,1.37,.067,1.15,2.27,.098,false);
 bx(rear,shopServiceDoor,doorX,1.38,.137,1.04,2.12,.062,false);
 bx(rear,roofPlate,doorX+.36,1.18,.177,.14,.049,.06,false);
 bx(rear,shadeCanopy,doorX,2.64,.225,1.62,.12,.44,false);
 bx(rear,localLamp,doorX,2.56,.108,.31,.091,.11,false);
 for(let s of [-1,1]){
  const x=s*dr-.15;
  bx(rear,roofShade,x,Math.min(2.58,bulk*.78),.041,.66,.34,.06,false);
  for(let j=-2;j<=2;j++)bx(rear,roofAlum,x,Math.min(2.58,bulk*.78)+j*.055,.083,.56,.024,.035,false);
 }
 const x=-doorX*.58;
 if(dock){
  bx(rear,plantSteel,x,1.22,.18,unitWidth,2.1,.35,false);
  for(let j=0;j<17;j++)bx(rear,roofAlum,x,.234+j*.12,.373,unitWidth-.13,.037,.056,false);
  bx(rear,roofShade,x,2.40,.16,unitWidth+.28,.25,.36,false);
  bx(rear,siteStone,x,.22,.234,unitWidth+.22,.21,.47,false);
 }else if(r){
  bx(rear,archCedar,x,1.69,.043,unitWidth*.69,1.21,.084,false);
  for(let j=-4;j<=4;j++)bx(rear,archRoom,x+j*unitWidth*.071,1.69,.105,.051,1.13,.07,false);
  plantPipe(rear,[x+.78,2.02,.12],[x+.78,h+.32,.12],.212,roofAlum);
 }else{
  win(rear,x,1.69,.069,unitWidth*.85,.82,0,4);
  bx(rear,offWhite,x,.96,.12,unitWidth*.90,.11,.19,false);
 }
 batch(rear);
}

// Combine the immutable building details by material. Deletions/rebuilds still own one group;
// glass sorting, animated/async objects and LOD subtrees keep their original hierarchy.
// Static building details are already consolidated per lot below. Combine
// compatible buffers from adjacent lots without merging the actual buildings,
// their hit areas, lighting effects, or the locations stored in saves.
const lotSpan717=72,lotView717=new Map(),lotDirty717=new Set(),lotBatches717=new T.Group();
lotBatches717.name='static district architecture';
scene.add(lotBatches717);
const districtInverse717=new T.Matrix4(),districtSource717=new T.Matrix4(),
      districtInstance717=new T.Matrix4(),districtWorld717=new T.Matrix4();
function dirtyLotRange717(key){
 const row=lotView717.get(key);
 if(!row)return;
 if(row.visual){
  for(const item of row.hidden)item.visible=true;
  for(const pack of row.visual.children)pack.dispose();
  row.visual.removeFromParent();row.visual=null;row.hidden=[];
 }
 if(row.members.size)lotDirty717.add(key);
 else {lotDirty717.delete(key);lotView717.delete(key);}
}
function addLotVisual717(g){
 const ix=Math.floor(g.position.x/lotSpan717),iz=Math.floor(g.position.z/lotSpan717),key=ix+'|'+iz;
 let row=lotView717.get(key);
 if(!row){row={ix,iz,members:new Set(),visual:null,hidden:[]};lotView717.set(key,row);}
 row.members.add(g);g.userData.range717=key;dirtyLotRange717(key);
}
function forgetLotVisual717(g){
 g?.traverse(o=>{if(o.userData.stackedWall751)o.geometry.dispose();if(o.name==='architecture-840'&&o.isInstancedMesh)o.dispose();if(o.name==='840-sign')o.geometry.dispose();});
 const decal=g?.getObjectByName('fitted-shadow-736');
 if(decal)decal.geometry.dispose();
 const key=g?.userData.range717;if(!key)return;
 lotView717.get(key)?.members.delete(g);
 delete g.userData.range717;dirtyLotRange717(key);
}
function flushLots717(budget=1){
 for(const key of lotDirty717){
  lotDirty717.delete(key);
  const row=lotView717.get(key);
  if(!row||row.members.size<2)continue;
  const x=row.ix*lotSpan717,z=row.iz*lotSpan717;
  const visual=new T.Group();visual.position.set(x,0,z);
  visual.name='architecture-block-'+key;
  districtInverse717.makeTranslation(-x,0,-z);
  const list=new Map();
  for(const g of row.members){
   if(g.parent!==lotGroup||!g.visible)continue;
   g.updateMatrixWorld(true);
   function candidates(parent){
    for(const m of parent.children){
     if(!m.visible||m.isLOD||m.userData.noLotBatch)continue;
     if(!m.isMesh){candidates(m);continue;}
     if(!m.userData.clusterEligible717||m.material.transparent||m.instanceColor)continue;
     const k=[m.geometry.uuid,m.material.uuid,m.castShadow,m.receiveShadow,m.layers.mask].join('|');
     const a=list.get(k)??[];a.push(m);list.set(k,a);
    }
   }
   candidates(g);
  }
  for(const group of list.values()){
   if(group.length<2)continue;
   const shape=group[0],n=group.reduce((a,m)=>a+(m.isInstancedMesh?m.count:1),0),pack=new T.InstancedMesh(shape.geometry,shape.material,n);
   pack.layers.mask=shape.layers.mask;pack.castShadow=shape.castShadow;pack.receiveShadow=shape.receiveShadow;
   let i=0;
   for(const m of group){
    districtSource717.multiplyMatrices(districtInverse717,m.matrixWorld);
    if(m.isInstancedMesh)for(let j=0;j<m.count;j++){
     m.getMatrixAt(j,districtInstance717);
     pack.setMatrixAt(i++,districtWorld717.multiplyMatrices(districtSource717,districtInstance717));
    }else pack.setMatrixAt(i++,districtSource717);
    m.visible=false;row.hidden.push(m);
   }
   pack.computeBoundingSphere();visual.add(pack);
  }
  if(row.hidden.length){row.visual=visual;lotBatches717.add(visual);}
  if(--budget<1)break;
 }
}
const staticBoundsTypes=()=>[boxGeo,cylGeo,ballGeo];
function foldLotGeometry(g){
 if(g.parent!==lotGroup)return;
 g.updateMatrixWorld(true);
 const inv=g.matrixWorld.clone().invert(), buckets=new Map(),geos=staticBoundsTypes();
 function gather(p){
  for(const child of p.children){
   if(child.isLOD||!child.visible||child.userData.noLotBatch)continue;
   if(!child.isMesh){gather(child);continue;}
   if(!geos.includes(child.geometry)||Array.isArray(child.material)||child.material.transparent||child.instanceColor||child.renderOrder!==0)continue;
   const k=child.material.uuid+'|'+child.geometry.uuid+'|'+child.castShadow+'|'+child.receiveShadow+'|'+child.layers.mask;
   const mem=buckets.get(k)??[];
   mem.push(child);buckets.set(k,mem);
  }
 }
 gather(g);
 const local=new T.Matrix4(),raw=new T.Matrix4(),product=new T.Matrix4();
 for(const a of buckets.values()){
  const source=a[0],size=a.reduce((n,m)=>n+(m.isInstancedMesh?m.count:1),0);
  if(a.length<3||size<5){
   // Sparse static parts can share an instance group across addresses.
   // Preserve their actual nested positions until district batching, and
   // do not mark async kits, LOD branches, or transparent objects.
   for(const m of a)m.userData.clusterEligible717=true;
   continue;
  }
  const pack=new T.InstancedMesh(source.geometry,source.material,size);
  pack.castShadow=source.castShadow;pack.receiveShadow=source.receiveShadow;pack.layers.mask=source.layers.mask;
  pack.userData.clusterEligible717=true;
  let j=0;
  for(const m of a){
   local.multiplyMatrices(inv,m.matrixWorld);
   if(m.isInstancedMesh){
    for(let i=0;i<m.count;i++){m.getMatrixAt(i,raw);pack.setMatrixAt(j++,product.multiplyMatrices(local,raw));}
    m.dispose();
   }else pack.setMatrixAt(j++,local);
   m.removeFromParent();
  }
  pack.computeBoundingSphere();g.add(pack);
 }
 addLotVisual717(g);renderer.shadowMap.needsUpdate=true;
}

// Exterior assets use the visual footprint only. The authoritative game state is not changed.
const exteriorKits=new Map();
function installTownKit(slot,name,x,y,z,angle,fit,opts={}){
 const attach=record=>{
  let alive=slot;
  while(alive&&alive!==scene)alive=alive.parent;
  if(!alive)return;
  const [w,h,d]=fit,scaleX=w/record.size.x,scaleY=h/record.size.y,scaleZ=d/record.size.z;
  if(![scaleX,scaleY,scaleZ].every(a=>Number.isFinite(a)&&a>.23&&a<4))return;
  const m=record.scene.clone(true);
  const visual=new T.Group();visual.position.set(x,y,z);visual.rotation.y=angle;
  m.scale.set(scaleX,scaleY,scaleZ);visual.add(m);
  if(opts.tint){
   const colors=[0xf4eee1,0xeaedee,0xdce2da,0xf1e4cf,0xcdd8dc];
   m.traverse(ob=>{
    if(!ob.isMesh||!/(stucco|wall_cloth|siding_metal)/.test(ob.material.name))return;
    ob.material=ob.material.clone();ob.material.color.multiply(new T.Color(colors[opts.tint%5]));exteriorFinish(ob.material,"wall");
   });
  }
  if(opts.tree)visual.traverse(ob=>{if(ob.isMesh){ob.castShadow=opts.cast;if(ob.material.alphaTest>.01){ob.material.alphaTest=.43;ob.material.alphaToCoverage=true;}}});
  if(opts.vehicle)visual.traverse(ob=>{
   if(!ob.isMesh)return;
   ob.castShadow=false;
   const n=ob.material.name;
   if(/MAT_TX_sedan$|MAT_KC_white$/i.test(n)){
    const paint=[0xf1eeec,0xd1e1f2,0x9999aa,0xcb9282,0xd6d9d4,0xc3c6ce,0xe3c9a6][opts.paint%7];
    ob.material=ob.material.clone();ob.material.color.multiply(new T.Color(paint));reflectMaterial610(ob.material,.68);
   }
  });
  slot.clear();slot.add(visual);renderer.shadowMap.needsUpdate=true;
  if(opts.detail701)slot.userData.decorativeKit701=name;
  else if(!opts.tree)slot.userData.exteriorKit=name;
 };
 let r=exteriorKits.get(name);
 if(!r){
  r={record:null,waiting:[],failure:false};exteriorKits.set(name,r);
  loadModel('assets/kit/'+name+'.glb',file=>{
   const root=file.scene,size=new T.Box3().setFromObject(root).getSize(new T.Vector3());
   if(Math.min(size.x,size.y,size.z)<(opts.detail701?.019:.2)){r.failure=true;r.waiting=[];return;}
   root.traverse(o=>{
    if(!o.isMesh)return;
    const m=o.material,n=m.name.toLowerCase();
    if(name.startsWith('ph-sash')&&n.includes('objects'))m.color.multiplyScalar(1.15);
    o.castShadow=!m.transparent;o.receiveShadow=true;
    if(/(siding|concrete|stucco|_wall|panel|_stone)/.test(n)&&!m.transparent)exteriorFinish(m,'wall');
    if(m.map)m.map.anisotropy=Math.min(mobileRender?4:8,renderer.capabilities.getMaxAnisotropy());
    if(n.includes('glass')||n.includes('glazing')){
     if(!m.transparent)reflectMaterial610(m,.23);
     m.roughness=Math.min(m.roughness,.24);m.envMapIntensity=1.1;
     if(!m.transparent&&name.startsWith('apart'))warmWindow(m,0xf0cda0,.19);
    }else if(m.emissiveIntensity>1&&n.includes('emiss')){
     const value=Math.min(m.emissiveIntensity,2.4);
     warmWindow(m,m.emissive.getHex()||0xf6e7c5,value);
    }
   });
   r.record={scene:root,size};
   const installs=r.waiting.splice(0);
   for(let i=0;i<installs.length;i+=6)applyAsset(()=>installs.slice(i,i+6).forEach(fn=>fn(r.record)));
  },()=>{r.failure=true;r.waiting=[];});
 }
 if(r.record)applyAsset(()=>attach(r.record));else if(!r.failure)r.waiting.push(attach);
}
// Building facades are modeled in their own footprints. Use replacement kits
// only for foliage and vehicles, never to clear an authored lot slot.

// Mostly continuous masonry and curtain-wall bays, modeled on all four sides.
// All dimensions are local to the buildable part of the saved parcel.
function brickMeters610(color){
 const maps=realScan('red_brick_03');
 const material=new T.MeshStandardMaterial({color,roughness:.90,map:maps.a,normalMap:maps.n,roughnessMap:maps.s,aoMap:maps.s,aoMapIntensity:.75});
 material.normalScale.set(.76,.76);
 material.customProgramCacheKey=()=> 'brick-world-1m-v610';
 material.onBeforeCompile=src=>{
  src.vertexShader=src.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
   vec4 worldBlock=vec4(transformed,1.);
   vec3 axisBlock=normal;
   #ifdef USE_INSTANCING
    worldBlock=instanceMatrix*worldBlock;
    axisBlock=mat3(instanceMatrix)*axisBlock;
   #endif
   worldBlock=modelMatrix*worldBlock;
   axisBlock=abs(normalize(mat3(modelMatrix)*axisBlock));
   vec2 uvBlock = axisBlock.y>.7 ? worldBlock.xz : (axisBlock.x>axisBlock.z ? worldBlock.zy : worldBlock.xy);
   vMapUv=uvBlock;
   vNormalMapUv=uvBlock;
   vRoughnessMapUv=uvBlock;
   vAoMapUv=uvBlock;
  `);
 };
 return material;
}

const blockStone=scannedSurface(mat(0xeeeeea,.84),'sandstone_brick_wall_01',2.4,.62,.44),
 blockPaving=scannedSurface(mat(0x999389,.95),'concrete_tiles_02',1.85,.42,.24),
 blockRed=[0xfff6ef,0xf1e9df,0xffecdb].map(brickMeters610),
 blockGrey=scannedSurface(mat(0xe9e7dc,.80),'concrete_wall_001',2.10,.54,.40),
 blockCornice=mat(0xdad1bc,.83),blockDark=mat(0x49524d,.72),blockSill=mat(0xb7b3a3,.91),
 blockPane=[0x8b9c9f,0x64787e,0x9eaeac,0x506771].map(c=>new T.MeshPhysicalMaterial({color:c,roughness:.16,clearcoat:.65,clearcoatRoughness:.14,metalness:.24,envMapIntensity:1.22})),
 blockCurtain=[0xb9afa0,0x8d877e,0x99958a].map(c=>mat(c,.93)),
 blockTrim=mat(0xcac6b9,.65,.23),blockFrame=mat(0x444646,.49,.36),blockJoint=mat(0x38433f,.76),
 blockShade=mat(0x313335,.88),plantBronze=mat(0x636960,.64,.33);
blockPane.forEach((m,i)=>{opticalWindow(m,i%2,.83+i*.063);warmWindow(m,i%2?0xffd197:0xedf2fa,.19+i*.04);reflectMaterial610(m,.23);});
function sashPart701(face,box,variant) {
 const name=variant===0?'ph-sash-tall':variant===1?'ph-sash-double':variant===2?'ph-sash-narrow':'ph-entry';
 const slot=localBoxGroup(face,box.x,0,0),w=box.w,h=box.h;slot.position.y=box.y;
 windowJack(slot,0,h*.5,w,h,0,variant+1,variant===3);
 if(variant===3)entrance630(slot,{x:0,y:0,w,h},0,1,'brick');
 installTownKit(slot,name,0,-.025,-.096,0,[w+.071,h+.058,.31],{detail701:true});
 return slot;
}
function buildingCornice702(face,len,y,material) {
 const bays=Math.max(2,Math.round(len/2.6)),bw=len/bays;
 for(let i=0;i<bays;i++){
  const x=(i+.5-bays*.5)*bw,slot=localBoxGroup(face,x,.097,0);slot.position.y=y;
  bx(slot,material,0,.076,0,bw+.03,.14,.156,false);
  installTownKit(slot,'ph-cornice',0,.002,.01,0,[bw+.020,.187,.124],{detail701:true});
 }
}

function windowJack(g,x,y,w,h,kind,seed,glazed=false){
 const mullion=glazed?blockFrame:blockTrim,lintel=glazed?blockDark:blockCornice;
 const top=y+h/2;
 bx(g,blockShade,x,y,-.36,w+.045,h+.045,.052,false);
 const sides=1+((seed+kind)%3===0?1:0);
 const panes=glazed?2:sides+1;
 bx(g,blockPane[seed%4],x,y,-.224,w-.064,h-.059,.023,false);
 if(kind!==2){
  bx(g,lintel,x,top+.076,.075,w+.21,.126,.235,false);
  bx(g,blockSill,x,y-h/2-.046,.057,w+.18,.086,.235,false);
 }
 for(let k=0;k<=panes;k++){
  const a=x+w*(k/panes-.5);
  microBox719(g,mullion,a,y,-.194,.047,h+.048,.067);
  if((k===0||k===panes)&&kind!==2)microBox719(g,blockSill,a+Math.sign(k-.5)*.048,y-.024,.018,.067,h+.16,.19);
 }
 const rows=glazed?1:seed%4===0?2:3;
 for(let k=0;k<=rows;k++)microBox719(g,mullion,x,y+h*(k/rows-.5),-.191,w+.046,.041,.064);
 if(!glazed&&seed%6===0&&w>=1.35){
  bx(g,roofAlum,x+w*.30,y-h*.385,-.057,.37,.245,.27,false);
  bx(g,roofShade,x+w*.30,y-h*.385,.092,.28,.145,.026,false);
  for(let j=0;j<3;j++)microBox719(g,blockTrim,x+w*.30,y-h*.42+j*.03,.108,.29,.014,.04);
 }
}
function blockRoof(g,w,d,h,tone,seed){
 const rr=artRandom(seed*831+774);
 bx(g,roofMembrane,0,h+.05,0,w,.10,d,false);
 for(const s of [-1,1]){
  bx(g,tone,0,h+.225,s*(d*.5-.10),w,.39,.20);
  bx(g,tone,s*(w*.5-.10),h+.225,0,.20,.39,d);
  bx(g,blockCornice,0,h+.445,s*(d*.5-.10),w+.028,.065,.24,false);
  bx(g,blockCornice,s*(w*.5-.10),h+.445,0,.24,.065,d,false);
 }
 rooftopHardware(g,{id:seed},w*.82,d*.82,h+.08,seed%2?'civic':'tower');
 if(w>9&&d>8){
  const px=w*(rr()*.32-.16),pz=d*(rr()*.21+.02),a=Math.min(w*.27,4.0),b=Math.min(d*.25,3.25),hh=1.35+rr()*.77;
  bx(g,tone,px,h+hh*.5+.07,pz,a,hh,b);
  bx(g,roofShade,px,h+hh+.12,pz,a+.24,.11,b+.28,false);
  bx(g,blockDark,px+a*.16,h+.74,pz+b*.504,.67,1.36,.051,false);
  for(let i=0;i<2;i++)plantPipe(g,[px-a*.5-.25,h+.19,pz+b*(i-.5)*.48],[px-a*.5-.25,h+hh*.84,pz+b*(i-.5)*.48],.087,plantBronze);
 }
 if(w>11&&d>10&&seed%3===0){
  plantPipe(g,[-w*.32,h+.10,d*.24],[-w*.32,h+3.64,d*.24],.059,blockTrim);
  for(let q=0;q<3;q++)bx(g,roofAlum,-w*.32,h+2.67+q*.37,d*.24,1.75-q*.2,.049,.052,false);
 }
}
// Character at the scale of a person: the base, door and upper floors do not
// share a single module. Details are geometry and stay attached to edited lots.
const arch630=[0x51635a,0x474943,0x6b4b43,0x3d575c].map(c=>mat(c,.68,.13));
const ashlar630=scannedSurface(mat(0xe8e2d4,.85),'concrete_panels',2.6,.50,.42);
const iron630=mat(0x414544,.76,.21), bronze630=mat(0x9d9176,.43,.41);
function entrance630(g,b,datum,seed,mode){
 const x=b.x,head=b.y+b.h,m=arch630[seed%4],edge=b.w*.5+.14;
 const storefront=mode==='commercial', modern=mode==='glass';
 const sill=storefront?ashlar630:blockSill;
 bx(g,m,x,b.y+.116,-.139,b.w-.097,.185,.042,false);
 bx(g,m,x,head-.198,-.138,b.w-.095,.068,.047,false);
 for(const s of [-1,1]){
  bx(g,m,x+s*(edge-.04),b.y+b.h*.46,-.021,.108,b.h*.95,.108,false);
  bx(g,bronze630,x+s*.148,b.y+1.025,-.106,.196,.025,.048,false);
  bx(g,iron630,x+s*(edge+.18),b.y+1.48,.084,.06,.173,.11,false);
  bx(g,localLamp,x+s*(edge+.18),b.y+1.48,.142,.030,.127,.031,false);
 }
 const cap=bx(g,modern?m:sill,x,head+.14,.202,b.w+.33,.073,.38,false);
 if(storefront)cap.rotation.x=-.15;
 bx(g,sill,x,.111,.262,b.w+.28,.115,.49,false);
 bx(g,sill,x,.163,.155,b.w+.16,.081,.33,false);
}
function streetBay630(g,b,i,seed,mode,isFront){
 const w=b.w,x=b.x,head=b.y+b.h,part=(seed+i*5)%7;
 if(b.entry){entrance630(g,b,0,seed,mode);return;}
 if(mode==='glass'||mode==='commercial'){
  if(!isFront)return;
  const m=arch630[(seed+Math.floor(i/2))%4];
  // Paired shop windows have different recessed view, face trim and sill.
  bx(g,m,x,b.y+.030,-.077,w+.04,.091,.092,false);
  bx(g,m,x,b.y+.41,-.084,w-.063,.036,.053,false);
  for(const s of [-1,1])bx(g,m,x+s*(w*.5+.048),b.y+b.h*.5,-.038,.082,b.h+.14,.119,false);
  if(part%2===0){
   const canopy=bx(g,m,x,head+.065,.157,w+.13,.069,.31,false);canopy.rotation.x=-.16;
   bx(g,bronze630,x,head+.041,.299,w+.13,.064,.033,false);
  }
 }else{
  bx(g,ashlar630,x,b.y-.105,.071,w+.31,.12,.174,false);
  bx(g,ashlar630,x,head+.091,.048,w+.27,.131,.155,false);
  for(const s of [-1,1])bx(g,ashlar630,x+s*(w*.5+.047),b.y+b.h*.5,.036,.103,b.h+.12,.14,false);
  if(isFront&&part%3!==0){
   const z=.105,y=b.y+.343;
   for(let k=-2;k<=2;k++)bx(g,iron630,x+k*w*.17,y-.107,z,.024,.42,.023,false);
   bx(g,iron630,x,y+.108,z,w*.91,.031,.039,false);
   bx(g,iron630,x,y-.29,z,w*.91,.029,.029,false);
  }
 }
}

const lobbyStone670=scannedSurface(mat(0xd9d1c4,.84),'concrete_panels',4.3,.24,.48);
const lobbyGlaze670=new T.MeshPhysicalMaterial({color:0x99b7bd,roughness:.17,transparent:true,opacity:.17,
 clearcoat:.65,clearcoatRoughness:.17,metalness:.10,depthWrite:false,envMapIntensity:1.34});
const lobbyLining670=new T.MeshStandardMaterial({color:0xc9beb0,roughness:.86,emissive:0x8b7762,emissiveIntensity:.21}),lobbyWood670=mat(0x705541,.83),
 lobbyBronze670=mat(0x9a8263,.53,.34),lobbyEntry670=mat(0x3a4848,.56,.24);
const diningCloth670=[0x454f43,0x7e5440,0x354d57,0x746451].map(c=>mat(c,.89));
const lobbySeal670={
 mansion:makeLabel('エントランス','#394743','#e9e0d2',256),
 office:makeLabel('OFFICE  •  ENTRANCE','#3c4d4f','#ece4d7',256),
 restaurant:makeLabel('喫茶と食事','#553d32','#f5e8cd',256),
 police:makeLabel('玄 関','#344450','#f1ecdf',256),
};
function developedBay670(face,o,b,i,seed,front,step,mode){
 const type=o.type,entry=b.entry,office=type==='office'||type==='tower',
  house=type==='mansion'||type==='apartment',cafe=type==='restaurant', civic=type==='police';
 if(!entry&&(!front||!office&&!cafe||(!cafe&&(i+seed)%3!==2)))return false;
 const x=b.x,w=b.w,y=b.y,h=b.h,end=y+h,door=entry&&house?lobbyWood670:lobbyEntry670;
 // Façade remains solid between apertures. Occupied rooms are modeled at real
 // depth behind glass rather than using the same dark opaque plane for every bay.
 bx(face,lobbyLining670,x,y+h/2,-.805,w+.11,h,.068,false);
 bx(face,lobbyStone670,x,y-.022,-.512,w+.10,.048,.64,false);
 bx(face,cafe?lobbyWood670:lobbyLining670,x,end-.025,-.513,w+.10,.05,.64,false);
 for(const side of [-1,1]){
  bx(face,house?lobbyWood670:lobbyLining670,x+side*(w*.5+.023),y+h*.5,-.50,.053,h,.64,false);
  bx(face,door,x+side*(w*.5-.025),y+h*.5,-.217,.085,h,.067,false);
 }
 bx(face,lobbyGlaze670,x,y+h*.5,-.262,w-.10,h-.10,.020,false);
 bx(face,door,x,y+.035,-.209,w,.067,.077,false);
 bx(face,door,x,end-.035,-.209,w,.062,.077,false);
 if(entry){
  bx(face,door,x,y+h*.48,-.208,.055,h,.073,false);
  bx(face,door,x,y+h*.72,-.208,w,.033,.065,false);
  bx(face,door,x,y+.29,-.207,w-.078,.127,.062,false);
  for(const s of [-1,1]){
   bx(face,lobbyBronze670,x+s*.132,y+1.016,-.157,.031,.247,.069,false);
   bx(face,house?lobbyWood670:lobbyStone670,x+s*(w*.5+.14),y+h*.48,.035,.168,h+.18,.155,false);
   bx(face,localLamp,x+s*(w*.42),end-.035,-.311,.185,.034,.221,false);
  }
  const t=house?.14:office?.085:.114,ww=w+.64;
  bx(face,house?lobbyWood670:civic?lobbyStone670:lobbyEntry670,x,end+.142,.192,ww,.115,.505,false);
  bx(face,house?door:lobbyBronze670,x,end+.119,.447,ww,.051,.025,false);
  bx(face,lobbyStone670,x,t-.042,.091,ww,.107,.43,false);
  if(office){
   bx(face,lobbyWood670,x+w*.233,y+.55,-.622,w*.36,.69,.162,false);
   bx(face,lobbyStone670,x+w*.233,y+.92,-.622,w*.40,.087,.204,false);
  }else if(house){
   for(let j=0;j<5;j++)bx(face,lobbyWood670,x+w*.28,y+.55+j*.29,-.736,w*.12,.088,.071,false);
   bx(face,lobbyBronze670,x-w*.27,y+1.17,-.723,.12,.165,.059,false);
  }
  const plaque=lobbySeal670[type]||lobbySeal670.office;
  const label=new T.Mesh(new T.PlaneGeometry(Math.min(1.41,w*.79),.279),plaque);
  label.position.set(x,end+.31,.10);face.add(label);
 }else {
  const m=cafe?diningCloth670[(seed+i)%4]:lobbyEntry670;
  bx(face,m,x,y+h*.57,-.20,.034,h*.82,.049,false);
  if(cafe){
   const aw=bx(face,m,x,end+.015,.183,w+.24,.056,.43,false);aw.rotation.x=-.25;
   bx(face,m,x,end-.06,.391,w+.24,.144,.036,false);
   bx(face,lobbyWood670,x,y+.48,-.557,w*.79,.074,.39,false);
   for(const k of [-1,0,1])bx(face,lobbyLining670,x+k*w*.235,y+.61,-.517,.095,.19,.095,false);
  }else{
   bx(face,lobbyWood670,x,y+.38,-.557,w*.73,.083,.38,false);
   bx(face,localLamp,x,y+h*.91,-.515,w*.69,.024,.156,false);
   for(const s of [-1,1])bx(face,lobbyBronze670,x+s*w*.34,y+.44,-.499,.172,.104,.172,false);
  }
 }
 return true;
}

// A façade rhythm belongs to one address, not to a global asset swap.
// Keep it consistent around side elevations and across setback roofs.
const facadeSand718=scannedSurface(mat(0xe9d1b1,.88),'sandstone_brick_wall_01',2.65,.39,.53),
 facadeIvory718=scannedSurface(mat(0xe8e2d2,.87),'concrete_panels',2.1,.44,.40),
 facadeSlate718=scannedSurface(mat(0xa6b3b4,.85),'concrete_wall_001',2.3,.40,.37),
 facadeClay718=brickMeters610(0xf5ba9f),
 facadeBronze718=mat(0x584d41,.50,.36),facadeRecess718=mat(0x333637,.76),
 facadePanel718=mat(0xa6a4a0,.72,.15);
const exteriorOptions757={
 home:[['','標準','従来どおり自動で外観が決まる'],['brick','赤レンガ','赤レンガと黒い鉄柵、窓まわりに白い石'],['glass','ガラスバルコニー','明るい外壁に青いガラス手すり'],['terrace','段々テラス','上階に植栽付きのテラス']],
 office:[['','標準','従来どおり自動で外観が決まる'],['brick','石張り','白い石柱と小割りの窓'],['glass','ガラスカーテンウォール','青いガラスと細い縦フレーム'],['terrace','段々オフィス','上階を後退させた屋上テラス']]
};
const exteriorGroup757=t=>multiHome(t)?'home':t==='office'?'office':null;
const exteriorType757=(t,key)=>exteriorOptions757[exteriorGroup757(t)]?.find(v=>v[0]===key)||null;
const exterior757=o=>exteriorType757(o.type,o.exterior757)?.[0]||'';
const exteriorRed757=brickMeters610(0xbd6a58);
const exteriorBalconyGlass757=new T.MeshPhysicalMaterial({color:0x648c9a,transparent:true,opacity:.72,roughness:.27,metalness:.11,clearcoat:.72});
const exteriorPreview757={
 '':['M5 29V10h38v19z','M9 15h30m-30 6h30m-30 5h30','#899a9e'],
 brick:['M5 29V8h38v21z','M9 14h30m-30 6h30m-30 6h30 M15 11v17m9-17v17m9-17v17','#ac6c56'],
 glass:['M5 29V8h38v21z','M7 13h34m-34 6h34m-34 6h34 M13 8v21m8-21v21m8-21v21m8-21v21','#72a8b9'],
 terrace:['M5 29V17h10v-5h10V6h17v23z','M9 22h29m-29 4h29M19 17h19m-9-5h9','#849869']
};
let draftExterior757='',currentExterior757='',openingLayout757=null,currentAuto758=false;
function updateExteriorControl757(t){
 const group=exteriorGroup757(t),menu=$('#planExteriorSelect'),show=$('#planExterior');
 show.hidden=!group;if(!group){menu.replaceChildren();return;}
 menu.replaceChildren(...(!editingLot?[new Option('おまかせ（ランダム）','random')]:[]),...exteriorOptions757[group].map(([key,label])=>new Option(label,key)));
 menu.value=draftExterior757;
 syncExteriorPreview757(t);
}
function syncExteriorPreview757(t){
 const [shape,grid,tint]=exteriorPreview757[draftExterior757]||exteriorPreview757[''];
 $('#exteriorShape').setAttribute('d',shape);$('#exteriorShape').setAttribute('fill',tint);
 $('#exteriorGrid').setAttribute('d',grid);
 $('#exteriorNote').textContent=draftExterior757==='random'?'建てるたびに外観がおまかせで決まる':exteriorType757(t,draftExterior757)?.[2]||'';
}
function exteriorFittings757(g,o,style,len,step,count,isFront,isUpper){
 if(!style||len<2.2)return;
 const res=exteriorGroup757(o.type)==='home';
 const rowHeight=count*step;
 if(style==='glass'){
  // Balcony slabs and glass returns wrap the elevations; offices get mullions instead of balconies.
  if(!res){for(let x=-len*.5+.28;x<len*.5-.16;x+=Math.max(1.0,len/15))bx(g,roofAlum,x,rowHeight*.5,.103,.068,rowHeight-.045,.106,false);return;}
  for(let f=isUpper?0:1;f<count;f++){
   const y=f*step+.16,n=Math.max(1,Math.min(10,Math.floor(len/2.85))),unit=(len-.28)/n;
   for(let j=0;j<n;j++){
    const x=(j+.5-n*.5)*unit,w=unit-.10;
    bx(g,facadeIvory718,x,y-.072,.30,w,.16,.57,true);
    bx(g,exteriorBalconyGlass757,x,y+.39,.552,w-.07,.69,.034,false);
    bx(g,roofAlum,x,y+.75,.552,w,.044,.067,false);
    for(const side of [-1,1]){
     bx(g,exteriorBalconyGlass757,x+side*(w*.5-.04),y+.39,.357,.032,.69,.36,false);
     bx(g,roofAlum,x+side*(w*.5-.04),y+.43,.558,.032,.68,.043,false);
    }
   }
  }
 }else if(style==='brick'){
  for(let f=1;f<count;f++)bx(g,res?facadeSand718:facadeIvory718,0,f*step+.014,.139,len,.092,.122,false);
  const n=Math.min(14,Math.max(2,Math.round(len/3.2)));
  for(let j=1;j<n;j++){
   const x=(j/n-.5)*len;
   bx(g,res?blockRed[1]:facadeIvory718,x,rowHeight*.5,.097,res?.18:.27,rowHeight-.058,res?.16:.20,false);
  }
  if(res&&len>4)for(let f=1;f<count;f+=2)for(let j=0;j<n;j+=2){
   const y=f*step+.18,x=((j+.5)/n-.5)*len,w=Math.min(1.61,len/n-.30);
   bx(g,blockStone,x,y,.221,w,.14,.41,false);
   bx(g,iron630,x,y+.55,.396,w,.049,.047,false);
   for(let k=-2;k<=2;k++)bx(g,iron630,x+k*w*.211,y+.28,.392,.026,.54,.035,false);
  }
 }else if(style==='terrace'){
  // Deep horizontal slab edges and planter boxes distinguish the setback family even on narrow plots.
  for(let f=1;f<count;f++){
   bx(g,facadeIvory718,0,f*step+.062,.12,len,.20,.25,false);
   if(!res||len<4||f%2!==1)continue;
   for(let j=0;j<Math.min(5,Math.max(2,Math.floor(len/4)));j++){
    const x=((j+.5)/Math.min(5,Math.max(2,Math.floor(len/4)))-.5)*(len-.32);
    bx(g,terrace640,x,f*step+.192,.216,.76,.26,.38,false);
    const plant=hedge(g,x,.215,.27,.37,.18);plant.position.y=f*step+.27;
   }
  }
 }
}

function buildingFamily718(o){
 const style=exterior757(o);
 if(style)return o.type==='office'?(style==='brick'?5:style==='glass'?4:1):style==='brick'?0:style==='glass'?1:5;
 return (Math.imul(o.id,97)+Math.floor(o.w/3)*7+Math.floor(o.d/4)*11+(o.type==='office'?3:0))%6;
}
// Only the thinnest ornamental fins and joints move to this layer.
// Continuous shade rails and broad lintels still draw at every distance.
function microBox719(g,m,x,y,z,w,h,d){
 const o=bx(g,m,x,y,z,w,h,d,false);o.layers.set(2);return o;
}
function addressTrim718(g,a,family,id,floor,bay,size){
 const centre=a.x,bottom=a.y,head=a.y+a.h,w=a.w;
 if(w<1.21)return;
 if(family===1||family===4){
  // A recessed modern opening, with a brass shade rail and layered
  // shadows instead of a dark picture drawn flat onto the wall.
  const frame=family===1?facadeBronze718:blockFrame;
  for(const d of [-1,1]){
   bx(g,frame,centre+d*(w/2+.039),bottom+a.h/2,.075,.088,a.h+.18,.135,false);
   for(let i=0;i<3;i++){
    const x=centre+d*(w*.49-i*.076);
    microBox719(g,facadePanel718,x,bottom+a.h*.77,.112,.021,a.h*.36,.096);
   }
  }
  bx(g,frame,centre,head+.056,.143,w+.164,.056,.263,false);
 }else if(family===2||family===5){
  // Narrow sills and a masonry lintel on terracotta/stone buildings.
  const tone=family===2?facadeIvory718:facadeSand718;
  bx(g,tone,centre,head+.065,.114,w+.245,.139,.145,false);
  let span=w/7;
  for(let i=0;i<7;i++){
   let x=centre+(i-3)*span,h=.102+(3-Math.abs(i-3))*.021;
   microBox719(g,i===3?blockSill:tone,x,head+.075+h*.5,.145,span-.006,h,.097);
  }
  bx(g,tone,centre,bottom-.074,.112,w+.18,.07,.255,false);
  if((id+floor+bay)%5===0&&size>=2.5){
   bx(g,facadeRecess718,centre,bottom-.178,.117,w*.56,.094,.149,false);
   bx(g,blockSill,centre,bottom-.234,.117,w*.74,.044,.19,false);
  }
 }
}
// Recessed balconies read as three-dimensional columns on two elevations.
// All of the structure stays within the drawn envelope of the site.
function loggia742(face,b,datum,step,body,seed){
 const a=localBoxGroup(face,b.x,0,0);a.position.y=datum;a.userData.recess742=true;
 const width=b.w;
 const trim=seed%2?facadeBronze718:blockFrame;
 bx(a,body,0,.125,-.59,width+.034,.183,1.02,true);
 bx(a,ashlar630,0,.221,-.59,width-.04,.040,1.00,false);
 bx(a,body,0,step-.332,-.59,width+.026,.141,1.02,true);
 for(const side of [-1,1]){
  bx(a,body,side*(width/2-.048),step*.50,-.59,.116,step-.37,.98,true);
  bx(a,trim,side*(width/2-.166),.703,-.147,.046,.969,.05,false);
 }
 const sight=b.h-.103;
 wallGlass742(a,width-.235,sight,b.y-datum+.5*b.h,-1.056,trim,seed);
 // A solid low guard has a readable silhouette in orbit; handrails still
 // show true depth without filling the whole opening with busy pickets.
 bx(a,blockGrey,0,.484,-.178,width-.212,.467,.154,false);
 bx(a,trim,0,1.166,-.148,width-.175,.047,.051,false);
 bx(a,trim,0,.726,-.147,width-.212,.036,.043,false);
 for(let i=-2;i<=2;i++)microBox719(a,trim,i*(width-.235)*.152,.94,-.147,.042,.442,.042);
}
function wallGlass742(g,w,h,y,z,trim,seed){
 bx(g,blockShade,0,y,z-.029,w+.108,h+.10,.083,false);
 bx(g,blockPane[seed%blockPane.length],0,y,z,w,h,.035,false);
 for(const d of [-1,1])bx(g,trim,d*w*.495,y,z+.021,.064,h+.052,.047,false);
 for(const d of [-1,1])bx(g,trim,0,y+d*h*.482,z+.021,w,.057,.044,false);
 microBox719(g,trim,0,y,z+.023,.05,h,.048);
}
function blockFacade(g,len,levels,step,seed,mode,stone,upper,front,isUpper=false,o,loggia=false){
 const awning=!isUpper&&front&&mode==='commercial',glass=mode==='glass',civic=o.type==='police',office=o.type==='office';
 const family=buildingFamily718(o),bayStep=civic?(front?3.92:3.23):office&&glass?3.12:[2.93,3.35,2.62,3.44,2.78,3.13][family];
 const bays=clamp(Math.round(len/(awning?3.15:bayStep)),3,14);
 const unit=(len-.62)/bays, loggiaCol=seed%2===0?1:Math.max(1,bays-3);
 for(let f=0;f<levels;f++){
  const datum=f*step;
  const ground=f===0&&!isUpper,body=civic?(ground?facadeSlate718:upper):ground&&!glass?(family===1?facadeIvory718:family===2?facadeSand718:ashlar630):ground?stone:upper;
  const h0=ground?Math.min(2.63,step-.45):civic?1.40:office&&glass?Math.min(2.36,step*.73):Math.min([1.68,1.88,1.52,1.72,1.82,1.49][family],step*.61);
  const apertures=[];
  for(let bay=0;bay<bays;bay++){
   const center=(bay+.5-bays*.5)*unit,entry=ground&&front&&bay===Math.floor(bays*.5);
   if(loggia&&f>0&&bays>=4&&(bay===loggiaCol||bays>=7&&bay===loggiaCol+1)){
    apertures.push({x:center,w:unit*.81,y:datum+.245,h:step-.63,entry:false,loggia:true});continue;
   }
   const width=entry?Math.min(unit*.80,2.12):civic?Math.min(unit*(front?.63:.47),front?2.21:1.53):
    Math.min(unit*(glass?.92:ground?.73:[.64,.75,.56,.69,.71,.60][family]),ground?2.57:office&&glass?2.76:2.12);
   const air=h0-(entry?0:ground?(glass||awning?.26:.64):0);
   apertures.push({x:center,w:width,y:datum+(entry?.14:ground?(civic?.77:glass||awning?.40:.59):civic?.91:office&&glass?.43:.71),h:civic&&ground&&!entry?air-.33:air,entry});
  }
  pocketWall(g,body,0,datum,-.15,len,step,apertures,.37);
  if(civic){
   // Sunlit precast structural fins replace the apartment's ornament,
   // returning past the aperture wall for a visible side-elevation depth.
   for(let k=1;k<bays;k++){
    const x=(k-bays*.5)*unit;
    bx(g,facadeIvory718,x,datum+step*.50,.091,.21,step-.054,.216,true);
   }
   bx(g,facadeSlate718,0,datum+.215,.073,len,.21,.209,false);
  }else if(office&&glass){
   // Uninterrupted horizontal spandrels and black metal top rails, with
   // original boxed-in lobby model behind the glass below.
   bx(g,facadeSlate718,0,datum+.201,.065,len,.27,.203,false);
   bx(g,roofAlum,0,datum+step-.272,.088,len,.067,.287,false);
  }
  for(let i=0;i<apertures.length;i++){
   const b=apertures[i],mid=b.y+b.h/2;
   if(b.loggia){loggia742(g,b,datum,step,body,seed+i);continue;}
   if(b.entry&&front&&!isUpper)g.userData.realEntrance720={x:b.x,w:b.w};
   const heritageEntry=ground&&b.entry&&front&&o.type==='mansion'&&b.w>1.23;
   const used=!heritageEntry&&ground&&developedBay670(g,o,b,i,seed,front,step,mode);
   const feature=!used&&!glass&&!ground&&front&&!isUpper&&o.type==='mansion'&&f===1&&(bays<=4||Math.abs(i-(bays-1)*.5)<=1.01)&&b.w>.82;
   if(heritageEntry){sashPart701(g,b,3);bx(g,lobbyStone670,b.x,.108,.127,b.w+.49,.111,.39,false);}
   else if(feature)sashPart701(g,b,b.w>1.51?(i===0||i===bays-1?0:o.id%2):2);
   else if(!used){windowJack(g,b.x,mid,b.w,b.h,glass?2:ground?1:0,seed+i+f*3,glass||b.entry||awning&&ground);
    if(ground)streetBay630(g,b,i,seed,mode,front);}
   if(!feature&&!ground&&!glass&&!civic)addressTrim718(g,b,family,o.id,f,i,unit);
   if(office&&glass){
    // A continuous storefront/curtain wall needs physical joining at
    // heads and sills. Align jambs to each slab joint rather than hanging
    // random dark sticks in front of the center of the glass.
    const lintel=b.y+b.h,lo=b.y;
    for(const side of [-1,1]){
     const xx=b.x+side*(b.w*.49+.044);
     microBox719(g,facadePanel718,xx,(lo+lintel)*.5,.103,.032,b.h+.076,.079);
    }
    if(!ground){
     // Separated anodized top rail with two anchored brackets and an
     // inset sealing line. It creates one continuous, narrow shadow band.
     bx(g,roofAlum,b.x,lintel+.094,.088,b.w+.102,.051,.240,false);
     microBox719(g,blockShade,b.x,lintel+.057,.132,b.w+.067,.019,.109);
     if(b.w>1.18)for(const side of [-1,1]){
      const xx=b.x+side*b.w*.379;
      microBox719(g,blockFrame,xx,lintel+.038,.081,.029,.118,.177);
     }
     microBox719(g,blockTrim,b.x,lo-.047,.073,b.w+.086,.041,.168);
    }
   }
   if(!ground&&!glass&&!civic&&front&&f%3===1&&i%3===(seed%3)){
    const ww=b.w+.20, z=.115, y=b.y-.097;
    bx(g,ashlar630,b.x,y,z,ww,.092,.28,false);
    for(let k=-2;k<=2;k++)bx(g,iron630,b.x+k*ww*.20,y+.227,z+.123,.019,.38,.020,false);
    bx(g,iron630,b.x,y+.409,z+.127,ww,.041,.034,false);
   }
   if(!civic&&i<bays-1&&(glass||(!ground&&i%2===0)||(ground&&front))){
    const xx=b.x+unit/2;
    bx(g,glass?blockFrame:body,xx,datum+step/2,.012,glass?.09:.283,step,.24,false);
   }
  }
  if(ground||f===levels-1||(!glass&&f%3===0)){
   bx(g,stone,0,datum+step-.14,.052,len,.222,.28,false);
   if(!glass&&!isUpper&&front&&o.type==='mansion'&&ground&&len>11)buildingCornice702(g,len,datum+step-.046,blockCornice);
   else bx(g,glass?blockTrim:blockCornice,0,datum+step+.017,.076,len,.081,.30,false);
  }
 }
 if(awning)bx(g,arch630[seed%4],0,step-.31,.098,len-.64,.22,.113,false);
 for(const s of [-1,1]){
  const xx=s*(len/2-.203);
  bx(g,stone,xx,levels*step/2,.048,.339,levels*step,.256,false);
 }
 batch(g);
}
const terrace640=scannedSurface(mat(0xb3aca0,.88),'concrete_tiles_02',3.2,.39,.50);
function terraceDeck640(g,w,d,y,mat0,seed){
 bx(g,terrace640,0,y+.038,0,w,.08,d,false);
 for(const sign of [-1,1]){
  for(const [x,z,ww,dd,along] of [[0,sign*(d/2-.105),w,.21,true],[sign*(w/2-.105),0,.21,d,false]]){
   bx(g,mat0,x,y+.21,z,ww,.39,dd,false);
   bx(g,blockSill,x,y+.425,z,ww+(along?0:.08),.078,dd+(along?.08:0),false);
   const len=along?ww:dd,n=Math.floor(len/1.33);
   for(let i=0;i<n;i++){
    const a=(i+.5-n*.5)*1.33;
    bx(g,iron630,x+(along?a:0),y+.635,z+(along?0:a),.048,.44,.052,false);
   }
   bx(g,iron630,x,y+.849,z,along?len:.055,.039,along?.055:len,false);
  }
 }
}
function roofScreen640(g,w,d,y,seed){
 const until=Math.min(w*.34,5.4),x=(seed%2?1:-1)*w*.20,z=d*.20;
 for(let i=0;i<9;i++){
  const u=(i-4)*until/9;
  bx(g,blockFrame,x+u,y+1.02,z,.046,1.42,.086,false);
 }
 bx(g,blockSill,x,y+1.76,z,until,.109,.10,false);
 bx(g,roofShade,x,y+.74,z-.64,until*.96,1.39,1.146);
 bx(g,roofAlum,x,y+1.50,z-.64,until,.092,1.25,false);
}
function masterBlock(root,o,w,d,levels,cx,cz,angle,kind='brick'){
 const picked=exterior757(o);
 const family=buildingFamily718(o),civic=o.type==='police',office=o.type==='office';
 // Do not recycle the apartment's structural elevations for offices or
 // police: choose facade construction before creating all four faces.
 if(office)kind=family===5?'stone-office':'glass';
 if(picked&&exteriorGroup757(o.type)==='home')kind='brick';
 if(civic)kind='civic';
 const g=localBoxGroup(root,cx,cz,angle),style=o.id%5,step=kind==='commercial'?3.79:3.1,glazed=kind==='glass',
  masonry=kind==='brick'||kind==='commercial',
  topMat=picked==='brick'&&!office?exteriorRed757:civic?blockGrey:office?(glazed?facadeSlate718:facadeIvory718):masonry?[blockRed[0],facadeIvory718,facadeClay718,blockRed[1],facadeSlate718,facadeSand718][family]:[blockGrey,facadeIvory718,blockGrey,facadeSlate718,blockGrey,facadeSand718][family],
  border=civic?facadeIvory718:office?(glazed?blockFrame:facadeSlate718):family===1||family===4?facadeSlate718:style===3?blockGrey:blockStone;
 g.userData.addressPalette718=family;g.userData.visualCategory728=kind;
 const bodyInset=picked?(picked==='glass'?1.28:.94):.43,bw=w-bodyInset,bd=d-bodyInset;
 const shape=picked?(picked==='terrace'&&levels>=3&&bw>=8&&bd>=6?2:0):levels>=5&&bw>=12&&bd>=10&&['office','mansion'].includes(o.type)?o.id%6:0;
 // The widest residential blocks can use a split penthouse plan instead
 // of another centered rectangular cap. Both wings fit the original massing.
 const split=shape===5&&o.type==='mansion'&&bw>=16.4&&bd>=12.1&&levels>=7;
 const upper=split?2:shape===1||shape===2?Math.min(3,Math.max(1,Math.floor(levels*.31))):shape===3||shape===4?Math.min(2,Math.floor(levels*.28)):0;
 const lower=levels-upper,baseY=lower*step;
 bx(g,blockPaving,0,.136,0,w,.21,d,false);
 function layer(p,lw,ld,count,above,material=topMat){
  const rh=count*step;
  const recessed=!above&&o.type==='mansion'&&count>=3&&lw>=12&&ld>=9&&[1,4].includes(family);
  const coreInset=recessed?2.38:.72;
  if(!above){
   bx(p,blockJoint,0,step*.5+.035,0,lw-1.76,step-.08,ld-1.76);
   if(count>1)bx(p,blockJoint,0,(rh+step)*.5+.035,0,lw-coreInset,rh-step-.08,ld-coreInset);
  }else bx(p,blockJoint,0,rh*.5+.035,0,lw-.72,rh-.08,ld-.72);
  for(const [rot,x,z,span,isFront] of [[0,0,ld/2,lw,true],[Math.PI,0,-ld/2,lw,false],[Math.PI/2,lw/2,0,ld,false],[-Math.PI/2,-lw/2,0,ld,false]]){
   const face=localBoxGroup(p,x,z,rot);
   blockFacade(face,span,count,step,o.id+Math.abs(rot*13|0)+(above?7:0),glazed?'glass':kind,border,material,isFront,above,o,recessed&&(isFront||span>=11));
   if(picked){face.userData.customElevation757=picked;exteriorFittings757(face,o,picked,span,step,count,isFront,above);batch(face);}
   registerFacade610(face,span,rh);
   if(!isFront&&d>=8){
    const n=span*.37;
    plantPipe(face,[n,.30,.088],[n,rh+.09,.085],.066,plantBronze);
    if(!above){bx(face,blockSill,-span*.35,.8,.11,.40,.70,.27,false);bx(face,roofShade,span*.27,step*.79,.061,.54,.18,.064,false);}
   }
  }
 }
 layer(g,bw,bd,lower,false);
 const roofTone=picked==='glass'?facadeIvory718:picked==='terrace'?facadeSand718:style%2?blockGrey:topMat;
 if(split){
  terraceDeck640(g,bw,bd,baseY,roofTone,o.id);
  const flip=(Math.floor(o.id/6)%2)*2-1,pw=bw*.43,dw=bd*.78,sw=bw*.34,sd=bd*.57;
  const large=localBoxGroup(g,-flip*bw*.251,-bd*.05,0);
  large.position.y=baseY;large.userData.residentialWing741=true;
  layer(large,pw,dw,upper,true,topMat);
  blockRoof(large,pw,dw,upper*step+.045,roofTone,o.id);
  const small=localBoxGroup(g,flip*bw*.286,bd*.111,0);
  small.position.y=baseY;small.userData.residentialWing741=true;
  layer(small,sw,sd,upper-1,true,border);
  blockRoof(small,sw,sd,(upper-1)*step+.045,roofTone,o.id+19);
  const court=-bd*.344;
  for(let i=0;i<3;i++){
   const planter=localBoxGroup(g,flip*bw*(.12+i*.095),court,0);
   bx(planter,terrace640,0,baseY+.23,0,.88,.29,.71,false);
   bx(planter,soilDark640,0,baseY+.387,0,.73,.03,.56,false);
   const bush=hedge(planter,0,0,.27,.33,.23);bush.position.y=baseY+.40;
  }
  g.userData.splitResidential741=true;
 }else if(upper){
  terraceDeck640(g,bw,bd,baseY,roofTone,o.id);
  const x=shape===1||shape===3?bw*.095:shape===4?-bw*.088:0;
  const z=shape===2?-bd*.084:shape===4?bd*.084:-bd*.07;
  const uw=bw*(shape===3?.73:.76),ud=bd*(shape===4?.70:.76);
  const pavilion=localBoxGroup(g,x,z,0);pavilion.position.y=baseY;
  layer(pavilion,uw,ud,upper,true,shape===2?blockGrey:topMat);
  blockRoof(pavilion,uw,ud,upper*step+.045,roofTone,o.id);
  if(shape===1||shape===4)roofScreen640(pavilion,uw,ud,upper*step,o.id);
  else {
   const q=Math.min(bw*.43,8.2),front=bd*.40;
   bx(g,terrace640,0,baseY+.23,front,q,.28,.67,false);
   bx(g,soilDark640,0,baseY+.385,front,q-.16,.03,.48,false);
   for(let i=0;i<Math.min(5,Math.floor(q));i++)hedgeFill640(g,i,q,baseY,front);
  }
 }else blockRoof(g,bw,bd,baseY+.045,roofTone,o.id);
 if(o.type==='petshop'&&labelMats[o.type]){
  const plane=new T.Mesh(new T.PlaneGeometry(Math.min(5.4,bw*.43),.52),labelMats[o.type]);
  plane.position.set(0,step-.76,bd/2+.229);g.add(plane);
 }
 fixtureAnchor(root,g,0,step-.41,bd*.43,13,0xf6e1c6);batch(g);return g;
}
const soilDark640=mat(0x493a29,.99);
function hedgeFill640(g,i,q,y,z){
 const r=artRandom((i+7)*921),x=-q*.42+(i+.35)*q/5;
 for(let j=0;j<3;j++){const h=hedge(g,x+(r()-.5)*.29,z+(r()-.5)*.21,.38+r()*.26,.41+r()*.22,.29+r()*.15);h.position.y=y+.40;}
}



// Aperture tint along the skyline is a cheap analytical sky reflection:
 // moving orbit cameras expose shaded or warm facades without drawing another city.
function towerSky711(m,band){
 const old=m.onBeforeCompile,prior=m.customProgramCacheKey();
 m.customProgramCacheKey=()=>prior+'|tower-sky-'+band;
 m.onBeforeCompile=sh=>{
  old.call(m,sh);
  sh.uniforms.sun711=skyUniforms.sunDir699;sh.uniforms.afternoon711=skyUniforms.afternoon699;
  sh.uniforms.rain711=skyUniforms.rain;sh.uniforms.night711=skyUniforms.night;
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 sun711; uniform float afternoon711, rain711, night711;')
   .replace('#include <opaque_fragment>',`
    vec3 eye711=normalize(vViewPosition);
    vec3 reflect711=inverseTransformDirection(reflect(-eye711,normal),viewMatrix);
    float up711=smoothstep(-.39,.68,reflect711.y);
    float strength711=(.22+.43*pow(1.-abs(dot(eye711,normal)),2.))*(1.-night711*.94);
    vec3 skylight711=mix(vec3(.112,.167,.195),vec3(.393,.530,.613),up711);
    float solar711=pow(max(.0,dot(reflect711,normalize(sun711))),mix(21.,10.,afternoon711));
    skylight711=mix(skylight711,vec3(.72,.55,.31),afternoon711*(1.-up711)*.4);
    skylight711+=mix(vec3(.50,.43,.31),vec3(.79,.45,.20),afternoon711)*solar711*(1.-rain711*.95);
    outgoingLight=mix(outgoingLight,skylight711,strength711*${band.toFixed(2)}*(1.-rain711*.38));
    #include <opaque_fragment>
   `);
 };
 return m;
}
const towerCap=mat(0x777670,.82),towerDeck=mat(0x9ca6a9,.58,.28),towerBright695=mat(0xc2c7c3,.47,.42),
 towerStone695=scannedSurface(mat(0xd7d1bf,.85),'concrete_panels',5.6,.32,.48),
 towerBronze695=mat(0x7c6e5a,.57,.42),
 towerOuter=[
  [0x506774,0x738891,0x5f6a70],
  [0x6b858e,0x869a99,0x708491],
  [0x59636c,0x88837a,0x526474],
 ].map(row=>row.map((c,i)=>{
  const m=new T.MeshPhysicalMaterial({color:c,roughness:.17+i*.035,metalness:.47,clearcoat:.79,envMapIntensity:1.40,side:T.DoubleSide});
  warmWindow(m,0xe0cab0,.10);return towerSky711(reflectMaterial610(m,.23),.61+i*.16);
 }));
function towerStyle700(o,floors){return (o.id+Math.floor(floors/2))%3;}
function towerProfiles(g,o,w,d,floors){
 if(floors<12||Math.min(w,d)<12)return false;
 const style=towerStyle700(o,floors),rings=style===2?16:12,step=3.10,podium=3,h=floors*step;
 const curve=rad=>Math.sign(rad)*Math.pow(Math.abs(rad),style===0?.69:style===1?.32:.94);
 const root=localBoxGroup(g,0,0,0);root.userData.profile700=style;
 root.userData.skylineFamily723=['tapered-sail','terraced-core','elliptical-drum'][style];
 masterBlock(root,o,w*.99,d*.99,podium,0,0,0,style===0?'brick':'glass');
 const profile=(yy,k)=>{
  const u=clamp((yy-step*podium)/(h-step*podium),0,1),t=k/rings*Math.PI*2;
  let sx,sz,turn,dx,dz,rise=0;
  if(style===0){
   sx=.86-.32*u*u-.10*T.MathUtils.smoothstep(u,.75,1);
   sz=.79-.18*u*u;
   dx=w*.064*u;dz=-d*.038*u;turn=.10*u;
   rise=T.MathUtils.smoothstep(u,.87,1)*(Math.cos(t)-1)*.83;
  }else if(style===1){
   const middle=T.MathUtils.smoothstep(u,.45,.53),head=T.MathUtils.smoothstep(u,.77,.86);
   sx=.87-.15*middle-.19*head;
   sz=.79-.05*middle-.17*head;
   dx=w*(.034*middle+.074*head);dz=-d*.065*head;turn=0;
  }else{
   const shoulder=Math.sin(Math.PI*u)*.090,neck=T.MathUtils.smoothstep(u,.82,1)*.15;
   sx=.81+shoulder-neck;sz=.72+shoulder*.61-neck*.50;
   dx=-w*.034*u;dz=d*.041*u;turn=.105*u;
   rise=T.MathUtils.smoothstep(u,.84,1)*(Math.sin(t)-1)*.58;
  }
  const x0=curve(Math.cos(t))*w*.5*sx,z0=curve(Math.sin(t))*d*.5*sz;
  return [Math.cos(turn)*x0-Math.sin(turn)*z0+dx,yy+rise,Math.sin(turn)*x0+Math.cos(turn)*z0+dz];
 };
 // Verify the structural envelope, including its rotated corner, stays
 // inside the original 2D footprint. Store the size solely for visual QA.
 let envelopeX=0,envelopeZ=0;
 for(let k=0;k<rings;k++){
  for(let level=podium;level<=floors;level++){
   const p=profile(level*step,k);envelopeX=Math.max(envelopeX,Math.abs(p[0]));envelopeZ=Math.max(envelopeZ,Math.abs(p[2]));
  }
 }
 root.userData.skylineEnvelope723=[envelopeX,envelopeZ,w,d];
 const pointsByMat=[[],[],[],[]];
 for(let i=podium;i<floors;i++){
  const b=i*step+.13,top=(i+1)*step-.12;
  for(let j=0;j<rings;j++){
   const a=profile(b,j),b0=profile(b,j+1),c=profile(top,j+1),d0=profile(top,j);
   const opaque=style===2&&j%4===0&&i>podium+1;
   pointsByMat[opaque?3:(j%7===3?1:j%5===2?2:0)].push(...a,...d0,...b0,...b0,...d0,...c);
   const x=profile((i+1)*step-.02,j),y=profile((i+1)*step-.02,j+1);
   const metal=style===2?towerBronze695:style===1?towerBright695:towerDeck;
   beam(root,metal,x,y,i%5===0?.187:style===0?.082:.099);
   if(!opaque){
    const slots=style===2?2:3;
    for(let t=0;t<slots;t++){
     const l=t/slots,q=[a[0]*(1-l)+b0[0]*l,a[1]*(1-l)+b0[1]*l,a[2]*(1-l)+b0[2]*l],r=[d0[0]*(1-l)+c[0]*l,d0[1]*(1-l)+c[1]*l,d0[2]*(1-l)+c[2]*l];
     const major=t===0;
     beam(root,metal,q,r,major?(style===1?.165:.108):.050);
     if(style===1&&major&&j%3===0){
      const q2=[q[0]*1.019,q[1]+.02,q[2]*1.019],r2=[r[0]*1.019,r[1]-.02,r[2]*1.019];
      beam(root,towerBright695,q2,r2,.119);
     }
    }
   }
  }
 }
 for(let j=0;j<pointsByMat.length;j++){
  if(pointsByMat[j].length===0)continue;
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pointsByMat[j],3));geo.computeVertexNormals();
  const m=new T.Mesh(geo,j===3?towerStone695:towerOuter[style][j]);m.castShadow=true;m.receiveShadow=true;root.add(m);
 }
 const cap=Array.from({length:rings},(_,i)=>profile(h+.021,i)).reverse();polygon(root,cap,cap.map(x=>[x[0]*.3,x[2]*.3]),towerCap);
 // Boxed-in rooftop plant stays inside the rounded roof footprint.
 const ph=w*.18,pd=d*.23,
  cx=w*(style===1?.108:style===0?.064:-.034),cz=d*(style===1?-.065:style===0?-.038:.041),
  roofSeat=h-(style===0?.78:style===2?.52:0);
 bx(root,towerCap,cx,roofSeat+.70,cz,ph,1.55,pd);
 bx(root,towerDeck,cx,roofSeat+1.54,cz,ph+.13,.10,pd+.14,false);
 for(let i=-2;i<=2;i++)bx(root,blockShade,cx+i*ph*.15,roofSeat+.91,cz+pd*.51,.062,.68,.03,false);
 if(style===1){
  const y=h+2.1;bx(root,towerBright695,cx,y,cz,ph*.56,.87,pd*.74,false);
  plantPipe(root,[cx,y+.41,cz],[cx,h+6.9,cz],.093,towerDeck);
 }else if(style===2){
  for(const side of [-1,1]){
   const dx=cx+side*ph*.62;
   bx(root,towerStone695,dx,roofSeat+.87,cz,ph*.35,1.81,pd*.72);
   bx(root,towerBronze695,dx,roofSeat+1.8,cz,ph*.37,.08,pd*.77,false);
  }
 }
 batch(root);return true;
}

const streetPit=mat(0x565953,.91),streetGuard=mat(0x443d35,.66,.27),
 streetQuartz=scannedSurface(mat(0xc9c4b5,.87),'concrete_tiles_02',1.75,.36,.49);
function designTree(g,x,z,seed,rot,sw){
 const root=localBoxGroup(g,x,z,rot),size=seed%3===0?1.44:1.28;
 bx(root,curbmat,0,.264,0,1.80,.116,size,false);
 bx(root,streetPit,0,.328,0,1.66,.019,size-.13,false);
 for(let i=-4;i<=4;i++)bx(root,streetGuard,i*.174,.348,0,.024,.027,size-.193,false);
 const arb=tree(root,0,0,.92+(Math.abs(seed)%5)*.052);arb.position.y=.30;
 // The root already has a scale; fit the replacement in its unscaled coordinates.
 installTownKit(arb,seed%3===0?'ginkgo':'dogwood',0,0,0,0,[seed%3===0?6.45:6.90,seed%3===0?9.38:8.12,seed%3===0?5.95:5.85],{tree:true,cast:true});
 for(const j of [-1,1]){
  plantPipe(root,[.33*j,.346,.237],[.30*j,1.67,.29],.038,streetGuard);
  beam(root,streetGuard,[.34*j,1.53,.25],[.02,1.51,0],.049);
 }
 batch(root);
}
function streetscape(g,r,ns,ew,aw,sw,lanes){
 if(sw<1.63||ns===ew)return;
 const alongX=ew,t=(r.x-r.z)/STEP,se=(r.x+2*r.z)/STEP;
 if(!Number.isInteger(t))return;
 // Smaller repeated assembly leaves the clear sidewalk width and lane bounds unchanged.
 const pos=(a,c)=>alongX?[a,c]:[c,a];
 const verge=aw*.5+Math.min(sw-.51,sw*.79);
 for(const k of [-1,1]){
  const every=lanes>=4?3:4;
  if((Math.abs(t)+2+(k<0?1:0))%every!==0)continue;
  const [x,z]=pos(k<0?-2.47:2.75,k*verge);
  designTree(g,x,z,Math.abs(se*11+t*7+(k<0?1:5)),alongX?0:Math.PI/2,sw);
 }
 if((Math.abs(t)+1)%5===0&&sw>=2.18){
  const [x,z]=pos(.77,-verge);
  const p=localBoxGroup(g,x,z,alongX?0:Math.PI/2);
  bx(p,streetQuartz,0,.231,0,1.87,.027,.51,false);
  for(let i=0;i<2;i++)bx(p,blockDark,(i-.5)*1.02,.387,0,.058,.301,.33,false);
  bx(p,archCedar,0,.557,0,1.54,.079,.42,false);
  bx(p,archCedar,0,.803,-.213,1.54,.36,.060,false);
 }
}

// A usable forecourt at the scale of a person, within the original plot boundary.
// Only legacy automatic parcels use this fill; player-painted cells keep their existing use.
const frontConcrete=scannedSurface(mat(0xe6e1d5,.87),'concrete_tiles_02',2.38,.49,.36);
function streetCourt(g,o,w,d,W,D){
 const upright=['office','tower','police','fire','mansion','apartment'].includes(o.type);
 if(!upright||Math.min(w,d)<10||Math.min(w-W,d-D)<1.35)return;
 const angle=streetFacing(o),turn=Math.abs(Math.sin(angle))>.5,ww=turn?d:w,dd=turn?w:d,bw=turn?D:W,bd=turn?W:D;
 const root=localBoxGroup(g,0,0,angle),entry=bd/2,gap=(dd-bd)/2;
 if(gap<.63)return;
 const z=entry+gap/2;
 // 20mm granite setter strips and grates keep the transition visibly separate from the asphalt.
 bx(root,frontConcrete,0,.126,z,ww-.22,.116,gap-.09,false);
 bx(root,blockPaving,0,.193,z,Math.min(ww*.39,5.9),.018,gap-.09,false);
 for(const sign of [-1,1]){
  let x=sign*Math.min(ww*.212,3.22);
  if(gap>1.04){
   bx(root,streetGuard,x,.205,entry+gap*.34,.098,.022,Math.min(1.8,gap*.64),false);
   for(let i=0;i<3;i++)bx(root,roofAlum,x,.236,entry+gap*(.24+i*.13),.066,.016,.04,false);
  }
  if(gap>1.7&&ww>14&&o.type!=='fire'){
   const bz=dd*.5-.38,bx0=sign*Math.min(ww*.28,5.57),p=gap>3?3:2;
   for(let i=0;i<p;i++){
    mesh(cylGeo,blockStone,root,bx0+sign*.77*i,.432,bz,.164,.54,.164,false);
    mesh(cylGeo,blockTrim,root,bx0+sign*.77*i,.702,bz,.174,.083,.174,false);
   }
  }
 }
 if((o.type==='office'||o.type==='mansion')&&ww>=14&&gap>2.65){
  for(const s of [-1,1]){
   const pos=s*ww*.34,z0=entry+gap*.47;
   siteBedRun(root,pos,z0,Math.min(3.2,ww*.21),Math.min(1.64,gap*.49),8,artRandom(o.id*23+s*7));
  }
 }
 batch(root);
}

// A bay for a real loggia needs a rectangular patch of occupied plan
// behind it. Do not bridge notches or cut through one-cell return walls.
function roomInFootprint744(p,e,center,w){
 const along=e.axis==='z',dir=along?e.side:-e.side,base=e.start+e.length/2;
 const a=base+dir*(center-w/2-.1),b=base+dir*(center+w/2+.1);
 const c0=Math.floor(Math.min(a,b)),c1=Math.floor(Math.max(a,b));
 if(c0<e.start+2||c1>=e.start+e.length-2)return false;
 for(let k=c0;k<=c1;k++)for(let i=0;i<3;i++){
  const n=e.side>0?e.line-i-1:e.line+i,x=along?k:n,z=along?n:k;
  if(x<0||z<0||x>=p.w||z>=p.d||p.cells[z*p.w+x]!=='B')return false;
 }
 return true;
}

// Each exposed edge of a painted commercial or apartment footprint has its own
// facade axis. Build actual masonry/metal bays even around concave lots.
function fittedFacade705(g,o,p,e,h,floors,front){
 const root=facadeAxis(g,p,e),len=e.length,office=['tower','office'].includes(o.type),
 homes=multiHome(o.type),
 civic=['police','koban','fire'].includes(o.type),shop=retailType(o.type);
 root.name='fitted-face:'+e.axis+':'+e.line+':'+e.side+':'+e.start;
 const picked=exterior757(o);
 const stone=picked==='brick'?(office?facadeIvory718:exteriorRed757):picked==='glass'?facadeIvory718:picked==='terrace'?facadeSand718:office?blockGrey:homes?blockRed[o.id%blockRed.length]:civic?blockGrey:facadeConcrete;
 if(picked)root.userData.customElevation757=picked;
 if(len<1.7){
  bx(root,stone,0,h*.5,-.062,len+.006,h,.127,false);
  return;
 }
 const count=clamp(Math.round(len/(office?2.53:homes?2.85:3.75)),1,18);
 const unit=(len-.145)/count,step=h/floors;
 const balconies=homes&&floors>=3&&floors<=18&&count>=3;
 // Vary recess positions with actual edge depth rather than just paint.
 const inwardBays=[];
 if(balconies)for(let j=0;j<count;j++){
  const x=(j+.5-count*.5)*unit;
  if(roomInFootprint744(p,e,x,Math.min(2.4,unit*.76)))inwardBays.push(j);
 }
 inwardBays.sort((a,b)=>Math.abs(a-(count-1)*.5)-Math.abs(b-(count-1)*.5)||((o.id%2?b-a:a-b)));
 const mainBay=inwardBays[0], secondBay=len>=15?inwardBays.find(j=>Math.abs(j-mainBay)>=2):undefined;
 for(let floor=0;floor<floors;floor++){
  const y=step*floor,ground=floor===0;
  const wall=ground&&!office?ashlar630:stone;
  const slots=[];
  for(let j=0;j<count;j++){
   const x=(j+.5-count*.5)*unit, entry=ground&&front&&j===Math.floor((count-1)*.5);
   const width=Math.min(entry?2.35:office?2.27:shop?3.22:1.81,unit*(entry?.83:office?.85:.72));
   const sill=entry?.155:ground&&shop?.45:homes?.86:.54;
   if(!ground&&(j===mainBay||j===secondBay)){
    slots.push({x,w:Math.min(2.4,unit*.76),y:y+.245,h:step-.63,loggia:true});
   }else{
    slots.push({x,w:width,y:y+sill,h:Math.max(.45,Math.min(step-sill-.24,entry?2.54:ground&&shop?2.52:homes?1.66:2.16)),entry});
   }
  }
  pocketWall(root,wall,0,y,-.11,len,step,slots,.225,true);
  slots.forEach((b,j)=>{
   if(b.loggia){loggia742(root,b,y,step,wall,o.id+j);return;}
   if(b.entry){
    windowJack(root,b.x,b.y+b.h*.5,b.w,b.h,2,(o.id+j)%60,true);
    entrance630(root,b,y,o.id+j,shop?'commercial':office?'glass':'brick');
    if(civic||office)bx(root,blockTrim,b.x,b.y+b.h+.18,.152,b.w+.16,.10,.23,false);
   }else if(floors>20&&floor>1){
    bx(root,blockPane[(o.id+j)%4],b.x,b.y+b.h*.5,-.177,b.w,b.h,.051,false);
    microBox719(root,blockFrame,b.x,b.y+b.h*.5,-.139,.052,b.h,.045);
   }else {
    windowJack(root,b.x,b.y+b.h*.5,b.w,b.h,office?2:ground?1:0,(o.id+j+floor*7)%60,office||shop&&ground);
    if(homes&&floor&&b.w>1.25&&(floor+j+o.id)%3===0){
     microBox719(root,blockTrim,b.x,b.y-.07,.020,b.w+.08,.091,.18);
     microBox719(root,iron630,b.x,b.y+.26,.099,b.w,.037,.036);
     for(let k=-1;k<=1;k++)microBox719(root,iron630,b.x+b.w*.31*k,b.y+.13,.095,.025,.26,.026);
    }
   }
  });
  if(ground||floor===floors-1||homes&&floor%3===0)
   bx(root,ground?blockSill:wall,0,y+step-.104,.025,len,.142,.156,false);
  // Recessed facade profiles for painted footprints without a rectangular envelope.
  if(picked&&floor>0){
   if(picked==='glass')bx(root,exteriorBalconyGlass757,0,y+.401,.036,len-.11,.58,.028,false);
   else if(picked==='brick')bx(root,facadeSand718,0,y+.112,.035,len-.04,.12,.062,false);
   else bx(root,facadeIvory718,0,y+.079,.042,len-.05,.16,.086,false);
  }
 }
}
// Fit access texture and threshold to real paved cells, not parking bays,
// grass, the bounding rectangle or the road. Works with any cardinal face.
function pavedEntry705(g,o,p,e){
 if(!e || e.length<2.4)return;
 const count=clamp(Math.round(e.length/(['office','tower'].includes(o.type)?2.53:['apartment','mansion'].includes(o.type)?2.85:3.75)),1,18);
 const along=e.axis==='z',middle=e.start+e.length/2,tail=e.line+(e.side===1?0:-1);
 const cell=(x,z)=>x>=0&&x<p.w&&z>=0&&z<p.d?p.cells[z*p.w+x]:null;
 const offset=Math.floor((count-1)*.5)+.5-count*.5;
 const center=Math.floor(middle+offset*(e.length-.145)/count);
 const start=clamp(center,e.start,e.start+e.length-1),root=facadeAxis(g,p,e);
 root.name='paved-entry-705';
 for(let k=0;k<6;k++){
  const n=tail+k*e.side, x=along?start:n,z=along?n:start;
  if(cell(x,z)!=='S')break;
  const isAtSide=(along?cell(x+1,z):cell(x,z+1))==='S'&&start+1<e.start+e.length;
  const u=(start+.5-middle)*(along?e.side:-e.side);
  const shift=isAtSide?(along?e.side:-e.side)*.5:0;
  bx(root,blockPaving,u+shift,.162,k+.5,isAtSide?1.84:.88,.023,.981,false);
  if(!k){
   bx(root,ashlar630,u+shift,.203,.173,isAtSide?1.8:.82,.105,.32,false);
   bx(root,streetGuard,u+shift,.181,.46,isAtSide?1.8:.82,.021,.069,false);
  }
 }
}

// A building vestibule is tied to its own doorway and the player's paved
// squares. This never occupies a garden, parking bay, crop, or sidewalk
// outside the lot, and has no effect on the stored zoning or path rules.
// The entry forms are low, load-bearing-looking pieces of architecture,
 // not signs or extraneous street furniture. Their outer faces project onto
 // actual paved land and only the anchor overlaps the building footprint.
function portal727(court,o,opening,paint,start,end,width){
 const finish=o.type==='mansion'||o.type==='apartment'?'stone':o.type==='office'?'metal':o.type==='police'?'civic':null;
 if(!finish||end-start<.83||opening.w<1.30)return;
 const minZ=start+.037,maxZ=Math.min(end-.075,start+(finish==='stone'?1.37:1.74));
 let w=Math.min(3.9,opening.w+(finish==='metal'?1.64:1.45)),depth=maxZ-minZ;
 const fits=W=>{
  for(let x=-W*.5;x<W*.5+.17;x+=.15)
   for(let z=minZ;z<maxZ+.16;z+=.15)
    if(paint(Math.min(x,W*.5),Math.min(z,maxZ))!=='S')return false;
  return true;
 };
 while(w>opening.w+.38&&!fits(w+.07))w-=.18;
 if(w<=Math.max(opening.w+.37,width+.40)||!fits(w+.07))return;
 court=localBoxGroup(court,0,0,0);court.name='portico-727';
 const stone=finish==='civic'?facadeIvory718:blockStone, shade=finish==='metal'?blockShade:blockGrey;
 const trim=finish==='metal'?roofAlum:finish==='civic'?blockTrim:lobbyBronze670;
 const inner=finish==='metal'?blockFrame:finish==='civic'?ashlar630:lobbyLining670;
 const y=finish==='metal'?2.71:finish==='civic'?2.75:2.66;
 // The projected lantern/canopy creates a legible shadow across the doorway.
 const roofSpan=maxZ+.018,mid=maxZ*.5;
 bx(court,shade,0,y+.165,mid,w,.16,roofSpan);
 bx(court,trim,0,y+.213,maxZ-.05,w+.035,.073,.098);
 bx(court,inner,0,y+.041,mid,w-.14,.087,maxZ-.02,false);
 if(finish==='metal'){
  for(const k of [-1,1]){
   const x=k*(w*.5-.18);
   bx(court,trim,x,y+.266,mid,.09,.047,roofSpan,false);
   bx(court,blockFrame,x,y-.145,.260,.13,.33,.53,true);
   plantPipe(court,[x,y-.314,.085],[x,y+.052,maxZ-.185],.037,trim);
  }
  bx(court,roofAlum,0,y+.254,mid,w-.43,.026,Math.max(.11,depth-.1),false);
 }else{
  for(const k of [-1,1]){
   const x=k*(w*.5-.172),z=maxZ-.193;
   bx(court,stone,x,(y+.08)*.5,z,.237,y-.20,.246);
   bx(court,finish==='civic'?blockSill:ashlar630,x,.251,z,.344,.182,.34);
   bx(court,stone,x,y-.104,z,.337,.139,.338);
  }
  bx(court,stone,0,y+.358,maxZ-.121,w+.013,.228,.202);
  bx(court,stone,0,y+.496,maxZ-.095,w+.05,.066,.24);
 }
 bx(court,lobbyStone670,0,y-.006,Math.min(maxZ-.19,Math.max(minZ+.12,mid)),Math.min(.71,opening.w*.49),.026,.118,false);
 court.userData.portico727={width:w,start:minZ,end:maxZ,finish};
}

function fitFrontage720(g,o,p){
 const entrances=[];
 g.traverse(face=>{if(face.userData.realEntrance720)entrances.push(face);});
 if(!entrances.length)return;
 g.updateMatrixWorld(true);
 const sample=new T.Vector3();
 const outside=new T.Vector3(),east=new T.Vector3(),world=new T.Vector3();
 let built=0;
 for(const face of entrances){
  const opening=face.userData.realEntrance720;
  world.set(opening.x,0,0).applyMatrix4(face.matrixWorld);
  outside.set(0,0,1).transformDirection(face.matrixWorld);
  east.set(1,0,0).transformDirection(face.matrixWorld);
  const px=world.x-o.x,pz=world.z-o.z;
  const theta=Math.atan2(outside.x,outside.z);
  const paint=(x,z)=>{
   sample.set(px+east.x*x+outside.x*z,0,pz+east.z*x+outside.z*z);
   const col=Math.floor(sample.x+p.w*.5),row=Math.floor(sample.z+p.d*.5);
   if(col<0||col>=p.w||row<0||row>=p.d)return null;
   return p.cells[row*p.w+col];
  };
  let start=.28;
  while(start<.81&&paint(0,start)==='B')start+=.055;
  if(paint(0,start)!=='S')continue;
  let width=clamp(opening.w-.15,.70,1.72);
  const crossSection=(z,w)=>[-w/2,-w/4,0,w/4,w/2].every(x=>paint(x,z)==='S');
  while(width>.65&&!crossSection(start,width))width-=.08;
  if(width<.65)continue;
  let end=start;
  for(let t=start+.09;t<start+4.3;t+=.09){
   if(!crossSection(t,width))break;
   end=t;
  }
  if(end-start<.64)continue;
  const court=localBoxGroup(g,px,pz,theta);
  court.name='paved-frontage-720';court.userData.fit={width,start,end};
  // A shallow fitted vestibule and threshold; use one slope and an
  // inlaid drainage strip, not small blocks that look like a staircase.
  const travel=end-start,top=.236,bottom=.158,mid=(start+end)*.5;
  const panel=bx(court,blockPaving,0,(top+bottom)*.5-.012,mid,width-.045,.026,Math.hypot(travel,top-bottom),false);
  panel.rotation.x=Math.atan2(top-bottom,travel);
  for(let side of [-1,1]){
   const edge=bx(court,blockStone,side*(width*.5-.045),(top+bottom)*.5-.005,mid,.073,.028,travel,false);
   edge.rotation.x=panel.rotation.x;
  }
  bx(court,blockSill,0,top-.012,start+.09,width-.09,.031,.165,false);
  if(travel>1.1){
   const z=end-.18;
   bx(court,streetGuard,0,bottom-.006,z,width-.13,.024,.105,false);
   for(let i=1;i<=7;i++)microBox719(court,roofAlum,(i/8-.5)*(width-.18),bottom+.012,z,.018,.008,.067);
  }
  portal727(court,o,opening,paint,start,end,width);
  batch(court);built++;
 }
 if(built)g.userData.pavedFrontage720=built;
}
// Car parks and roads keep their own asphalt. These are only the
// pedestrian/service portions of a plotted lot already painted as paving.
function hardscape725(color,scan,scale,seamX,seamZ,bevel){
 const m=scannedSurface(mat(color,.88),scan,scale,.42,.48);
 const before=m.onBeforeCompile,key=m.customProgramCacheKey();
 m.customProgramCacheKey=()=>key+'|hardscape725-'+seamX+'-'+seamZ+'-'+bevel;
 m.onBeforeCompile=shader=>{
  before.call(m,shader);
  shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec2 hp=vSurveyPoint.xz;
   vec2 tile=hp / vec2(${seamX.toFixed(3)}, ${seamZ.toFixed(3)});
   // Stagger joints by a half stone on alternate rows, with derivatives to
   // make the mortar vanish gradually when a stone is subpixel.
   tile.x+=mod(floor(tile.y),2.)*${bevel.toFixed(2)};
   vec2 edge=.5-abs(fract(tile)-.5);
   vec2 worldEdge=edge*vec2(${seamX.toFixed(3)}, ${seamZ.toFixed(3)});
   float aa=max(length(dFdx(hp)),length(dFdy(hp)));
   float grout=(1.-smoothstep(.004,.018,min(worldEdge.x,worldEdge.y)))*(1.-smoothstep(.012,.084,aa));
   float tint=fract(sin(dot(floor(tile),vec2(18.44,67.135)))*22273.6);
   float shade=sin(hp.x*1.32+sin(hp.y*.75))*cos(hp.y*1.29);
   diffuseColor.rgb*=(.92+tint*.13+shade*.045)*(1.-grout*.32);
  `);
 };
 return m;
}
const hardscapeMaterials725={
 warm:hardscape725(0xdbcbbb,'concrete_panels',2.55,.47,.27,.5),
 cool:hardscape725(0xe9e8e4,'concrete_wall_001',2.85,1.8,.95,.5),
 public:hardscape725(0xf3ebdb,'concrete_wall_001',2.3,.72,.43,.5),
 service:hardscape725(0xdfded5,'concrete',2.7,2.1,1.65,0)
};
function pavingFor725(o){
 if(o.type==='parkingLot')return asphalt;
 return ['house','mansion','apartment'].includes(o.type)?hardscapeMaterials725.warm:
 ['office','tower'].includes(o.type)?hardscapeMaterials725.cool:
 ['factory','contractor','water','sewage','power','parkingGarage'].includes(o.type)?hardscapeMaterials725.service:
 hardscapeMaterials725.public;
}

// Distant upper levels use repeated façade materials instead of one mesh
// per window. Real footprint, floor count, and height are retained.
const stackMats751=new Map();
function stackedMaterial751(kind,style=''){
 const key=kind+':'+style;if(stackMats751.has(key))return stackMats751.get(key);
 const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');
 const palette=style==='brick'?['#945440','#344e53','#c99975']:style==='glass'?['#cedbda','#386474','#f1f3eb']:style==='terrace'?['#b3a68d','#526d61','#d4cfb7']:kind==='garage'?['#727a7a','#2a343b','#a5a9a6']:kind==='glass'?['#374a52','#506875','#96aaa9']:kind==='home'?['#968275','#3d5358','#c5b7a4']:['#a0a99e','#45606b','#d3d3c2'];
 x.fillStyle=palette[0];x.fillRect(0,0,128,128);
 x.fillStyle=palette[2];x.fillRect(0,15,128,7);x.fillRect(9,30,110,75);
 const a=x.createLinearGradient(13,31,112,99);a.addColorStop(0,palette[1]);a.addColorStop(1,kind==='garage'?'#172128':'#8da9aa');x.fillStyle=a;x.fillRect(14,35,100,65);
 x.fillStyle=palette[0];if(kind!=='garage')x.fillRect(62,34,4,70);
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.wrapS=T.RepeatWrapping;map.wrapT=T.RepeatWrapping;map.anisotropy=4;
 const material=new T.MeshStandardMaterial({map,roughness:kind==='glass'?.42:.88,metalness:kind==='glass'?.14:0,side:T.DoubleSide});
 stackMats751.set(key,material);return material;
}
function stackedLot751(g,o,p,edges,rects,h,step){
 const kind=o.type==='parkingGarage'?'garage':defs[o.type][6]==='home'?'home':['tower','office'].includes(o.type)?'glass':'service';
 const matte=stackedMaterial751(kind,exterior757(o));
 for(const e of edges){
  const f=facadeAxis(g,p,e),geo=new T.PlaneGeometry(e.length,h),uv=geo.attributes.uv;
  const nx=Math.max(1,Math.round(e.length/3.35)),ny=h/step;
  for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*nx,uv.getY(i)*ny);
  const face=new T.Mesh(geo,matte);face.position.set(0,h/2+.14,-.024);face.userData.stackedWall751=true;
  face.castShadow=true;face.receiveShadow=true;f.add(face);
 }
 for(const r of rects){
  const x=r.x+r.w/2-p.w/2,z=r.z+r.d/2-p.d/2;
  bx(g,foundation,x,.19,z,r.w,.25,r.d);
  bx(g,roofMembrane,x,h+.23,z,r.w,.18,r.d);
 }
}
// Physical pieces share geometry/materials. Only active construction sites animate.
const works758=new Map();
const siteOrange758=mat(0xe79425,.75),siteSteel758=mat(0x5b6572,.69,.13),
 siteFabric758=mat(0x517885,.91),siteUncured758=mat(0x8d8982,.93),siteMud758=mat(0x735746,.92);
const siteNet758=new T.MeshStandardMaterial({color:0x55797e,transparent:true,opacity:.78,roughness:.90,depthWrite:true});
const buildNow758=()=>state.constructionClock758||0;
const privateNow830=()=>state.privateClock830||0;
const companyHours830=()=>state.minute>=480&&state.minute<1020;
const jobNow830=job=>job?.private830?privateNow830():buildNow758();
const workersActive830=job=>!job?.private830||companyHours830();
const unfinished758=o=>!!o.job758&&o.job758.from===0;
// Small site crew and crawler excavator: foundations, framing and finishing.
const siteVest788=mat(0xefa73d,.85),siteHelmet788=mat(0xffd450,.66),siteWorkwear788=mat(0x334c62,.9),siteSkin788=mat(0xd2a17e,.9),siteTrack788=mat(0x32383a,.92);
function siteCrew788(site,r,p){
 const gx=r.x+r.w/2-p.w/2,gz=r.z+r.d/2-p.d/2;
 const crew=[];
 for(const side of [-1,1]){
  const person=new T.Group(),arms=[];
  person.position.set(gx+side*Math.min(r.w*.34,4),.15,gz+Math.min(r.d*.36,3));
  for(const x of [-.11,.11]){
   bx(person,siteWorkwear788,x,.43,0,.14,.74,.16,false);bx(person,siteTrack788,x,.09,.07,.18,.13,.29,false);
  }
  bx(person,siteVest788,0,1.02,0,.37,.58,.24,false);
  bx(person,offWhite,0,.99,.132,.37,.07,.023,false);
  mesh(ballGeo,siteSkin788,person,0,1.47,0,.24,.27,.23,false);
  mesh(ballGeo,siteHelmet788,person,0,1.59,0,.30,.16,.30,false);
  bx(person,siteHelmet788,0,1.54,.04,.33,.045,.36,false);
  for(const x of [-.24,.24]){
   const arm=new T.Group();arm.position.set(x,1.25,0);bx(arm,siteWorkwear788,0,-.22,.03,.13,.43,.13,false);bx(arm,siteSkin788,0,-.46,.04,.12,.15,.12,false);arm.rotation.z=x<0?-.16:.16;person.add(arm);arms.push(arm);
  }
  site.add(person);crew.push({person,arms,side});
 }
 let excavator=null;
 if(r.w>=7&&r.d>=7){
  const base=new T.Group(),upper=new T.Group(),boom=new T.Group(),stick=new T.Group();
  base.position.set(gx+Math.min(r.w*.25,2),.16,gz-Math.min(r.d*.21,2));site.add(base);
  for(const x of [-.68,.68]){
   bx(base,siteTrack788,x,.30,0,.42,.58,2.4,false);
   for(let j=0;j<6;j++)bx(base,siteSteel758,x,.59,-.99+j*.39,.43,.07,.065,false);
  }
  bx(base,siteSteel758,0,.55,0,1.5,.25,1.65,false);
  upper.position.y=.68;base.add(upper);bx(upper,siteOrange758,0,.33,-.3,1.68,.64,1.68,false);
  bx(upper,siteSteel758,-.43,1.03,.20,.68,.95,.82,false);bx(upper,siteOrange758,-.43,1.53,.20,.75,.12,.88,false);
  boom.position.set(.40,.50,.38);upper.add(boom);
  bx(boom,siteOrange758,0,.68,.60,.24,.22,1.7,false).rotation.x=-.84;
  stick.position.set(0,1.28,1.14);boom.add(stick);bx(stick,siteOrange758,0,-.55,.27,.20,1.21,.20,false).rotation.x=-.43;
  bx(stick,siteSteel758,0,-1.22,.57,.61,.29,.56,false);
  excavator={base,upper,boom,stick};
 }
 return {crew,excavator};
}
function makeWorks758(root,o,p){
 const job=o.job758;if(!job)return;
 const site=new T.Group(),ground=new T.Group(),rise=new T.Group();site.name='工事現場';root.add(site);site.add(ground,rise);
 let parts=rectangles(p,'B').sort((a,b)=>b.w*b.d-a.w*a.d).slice(0,26);
 if(!parts.length&&o.type==='parkingGarage')parts=[{x:0,z:0,w:p.w,d:p.d}];
 if(!parts.length)return;
 const baseH=job.from*(o.type==='parkingGarage'?GARAGE_FLOOR_H:o.type==='house'?2.9:3.1);
 const step=o.type==='parkingGarage'?GARAGE_FLOOR_H:o.type==='house'?2.9:3.1;
 const height=Math.max(2.6,(job.to-job.from)*step);
 rise.position.y=baseH;
 const girders=new T.Group(),finishing=new T.Group();rise.add(girders,finishing);
 for(const r of parts){
  const x=r.x+r.w/2-p.w/2,z=r.z+r.d/2-p.d/2,w=Math.max(.78,r.w-.18),d=Math.max(.78,r.d-.18);
  if(!job.from){
   bx(ground,siteMud758,x,.141,z,w,.065,d,false);
   bx(ground,siteUncured758,x,.249,z,w*.91,.30,d*.91);
   if(w>2.9&&d>2.8){
    for(const [xx,zz,ww,dd] of [[x,z+d*.46,w,.09],[x,z-d*.46,w,.09],[x+w*.46,z,.09,d],[x-w*.46,z,.09,d]]){
     bx(ground,siteFabric758,xx,.53,zz,ww,.66,dd,false);
     bx(ground,siteOrange758,xx,.91,zz,ww,.08,dd,false);
    }
   }
  }
  const nx=Math.min(4,Math.max(2,Math.ceil(w/5))),nz=Math.min(4,Math.max(2,Math.ceil(d/5))),rungs=Math.min(12,Math.max(1,job.to-job.from));
  for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
   if(i&&i<nx-1&&j&&j<nz-1)continue;
   bx(girders,siteSteel758,x+(i/(nx-1)-.5)*w*.87,height/2,z+(j/(nz-1)-.5)*d*.87,.15,height,.15,true);
  }
  for(let i=1;i<=rungs;i++){
   const y=i*height/rungs;
   bx(girders,siteUncured758,x,y-.09,z,w*.91,.18,d*.91);
   for(const side of [-1,1]){
    bx(girders,siteSteel758,x,y,z+side*d*.45,w*.91,.20,.15,false);
    bx(girders,siteSteel758,x+side*w*.45,y,z,.15,.20,d*.91,false);
   }
  }
  if(w>=3&&d>=3){
   bx(finishing,siteNet758,x-w*.45,height*.50,z,.09,height,d*.89,false);
   bx(finishing,siteNet758,x,height*.50,z+d*.45,w*.90,height,.09,false);
   for(const k of [-1,1])bx(finishing,siteFabric758,x,height*(k>0?.67:.34),z+d*.459,w*.90,.10,.062,false);
  }
 }
 // A small tower crane keeps its mast within the built footprint. The jib
 // slews and its load rises from the foundation rather than bobbing in place.
 const r=parts[0],cx=r.x+r.w*.34-p.w/2,cz=r.z+r.d*.36-p.d/2;
 const crane=new T.Group(),jib=new T.Group(),trolley=new T.Group(),load=new T.Group();
 site.add(crane);crane.add(jib);jib.add(trolley);trolley.add(load);
 crane.position.set(cx,baseH,cz);
 const main=Math.max(2.2,Math.min(15,Math.min(r.w,r.d)*.58)),mastH=height+Math.min(6,main*.62),leg=Math.min(.72,main*.25);
 for(const x of [-leg*.5,leg*.5])for(const z of [-leg*.5,leg*.5])bx(crane,siteOrange758,x,mastH*.5,z,.107,mastH,.11,false);
 const rungs=Math.min(20,Math.max(3,Math.ceil(mastH/1.5)));
 for(let k=0;k<rungs;k++){
  const y=k*mastH/rungs,y2=(k+1)*mastH/rungs;
  for(const z of [-leg/2,leg/2])beam(crane,siteOrange758,[-leg/2,y,z],[leg/2,y2,z],.059);
 }
 jib.position.y=mastH;
 bx(jib,siteOrange758,main*.27,0,0,main*1.47,.18,.28,false);
 bx(jib,siteOrange758,main*.27,.47,0,main*1.47,.071,.17,false);
 for(let k=0;k<8;k++)beam(jib,siteOrange758,[(k-2.4)*main/6.15,0,0],[(k-1.9)*main/6.15,.47,0],.053);
 bx(jib,siteSteel758,-main*.38,-.16,0,main*.21,.47,.55,false);
 const cable=bx(trolley,siteSteel758,0,-.5,0,.027,1,.027,false);
 bx(load,siteUncured758,0,0,0,Math.min(.96,main*.30),.235,.70,false);
 for(const grp of [ground,girders,finishing,crane,jib])batch(grp);
 const {crew,excavator}=siteCrew788(site,r,p);
 works758.set(o.id,{root,site,o,rise,finishing,crane,jib,trolley,cable,load,mastH,height,main,crew,excavator});
 poseWorks758(works758.get(o.id),siteProgress(job,jobNow830(job)));
}
function poseWorks758(v,q){
 const lift=clamp((q-.17)/.63,0,1);
 v.rise.visible=q>=.16||v.o.job758.from>0;v.rise.scale.y=Math.max(.035,lift);
 v.finishing.visible=q>=.68;v.finishing.scale.y=clamp((q-.64)/.33,.05,1);
 v.crane.visible=q>=.10||v.o.job758.from>0;
 v.jib.rotation.y=-.56+Math.sin(q*11)*.70+q*.6;
 v.trolley.position.x=v.main*(.47+.23*Math.sin(q*9+.5));
 const hang=Math.max(.65,v.mastH-v.height*(.12+lift*.83)+Math.sin(q*17)*.62);
 v.cable.position.y=-hang*.5;v.cable.scale.y=hang;v.load.position.y=-hang;
 for(const {person,arms,side} of v.crew||[]){
  person.visible=workersActive830(v.o.job758);person.rotation.y=side*.75+Math.sin(q*17+side)*.4;
  arms[0].rotation.x=-.32+.24*Math.sin(q*65+side);arms[1].rotation.x=-.20+.37*Math.cos(q*65+side);
 }
 if(v.excavator){const e=v.excavator;e.base.visible=workersActive830(v.o.job758)&&q<.27&&!v.o.job758.from;e.upper.rotation.y=Math.sin(q*19)*.9;e.boom.rotation.x=.13*Math.sin(q*40);e.stick.rotation.x=.24+.36*Math.sin(q*42);}
}
let constructionHud758=0;
function updateWorks758(dt){
 if(state.clockRate&&dt>0){const advance=dt*state.clockRate*6;state.constructionClock758=buildNow758()+advance;if(companyHours830())state.privateClock830=privateNow830()+advance;}
 if(!works758.size)return;
 let changed=false;
 for(const [id,v] of works758){
  const {o,root}=v;
  if(!o.job758||!root.parent){works758.delete(id);continue;}
  const q=siteProgress(o.job758,jobNow830(o.job758));
  if(q<1){poseWorks758(v,q);continue;}
  for(const cid of [o.job758.paintBy790,o.job758.exteriorBy790]){const c=state.lots.find(l=>l.id===cid);if(c){c.company790??={};c.company790.completed=(c.company790.completed||0)+1;}}
  const expanded=o.job758.from>0&&o.job758.private830;
  o.floors=o.job758.to;delete o.job758;works758.delete(id);
  if(expanded&&multiHome(o.type))installResidentialBasement875(o,Math.max(o.floors,Math.min(o.growth758?.goal??o.floors,o.floors+nextHousingStage(o.type,o.floors))));
  if(o.parcel830){const plot=state.parcels830.find(p=>p.id===o.parcel830);if(plot){plot.status='developed';plot.completedAt=buildNow758();}state.occupancy??={};state.occupancy[o.id]=nextMoveIn830(o,describeLot(o),state.occupancy[o.id],o.buyerGroup830);}

  forgetLotVisual717(root);root.removeFromParent();buildLot(o);changed=true;
 }
 if(changed){refreshZones();updateUI();}
 constructionHud758-=dt;
 if(constructionHud758<=0){
  const node=$('#buildProgress758'),o=inspectedLot;
  if(node&&o?.job758)node.textContent=buildingStatus758(o);
  constructionHud758=.23;
 }
}
const autoCompany788=o=>o?.type==='contractor'&&!o.demolition790;
function contractorPlan788(type,w,d,turn,serial=0){return developParcel(type,w,d,turn,serial);}
function contractorDemand788(component){
 const life=cityLife856(),score=life.score?.components?.get(component);
 const demand=autoDemand(state.lots.filter(o=>roadConnection(o)===component).map(o=>{
  const info=describeLot(o.job758?{...o,job758:null}:o),actual=state.occupancy?.[o.id]||{};
  return {...info,residents:Math.min(info.residentCapacity,actual.residents||0),retail:arcadeType786(o.type)||newRetail790.has(o.type)};
 }),score);
 const homes=life.homes;
 const waitingFood=[...state.lots.filter(o=>o.job758&&FOOD856.has(o.type)),...state.parcels830.filter(p=>p.status==='sold'&&FOOD856.has(p.buildingType))];
 const unmet=localFoodPressure856(homes.filter(h=>!waitingFood.some(o=>Math.hypot(h.x-o.x,h.z-o.z)<400)),component);
 demand.retail=Math.max(demand.retail,unmet/50);
 return demand;
}
let nextAutoCheck788=0;
// Plots are surveyed as a coherent block, sold privately, then built by a contractor.
let landDirty830=true,landDrawSig830='',nextLandCheck830=0,inspectedParcel830=null;
const landAvailable830=p=>p.status==='available'||p.status==='sold';
function plotComponent830(p){return roadConnection(p);}
function publicReservation860(p,except=null){return publicReserved860(state.civicPlans850,p.id,except);}
function contractorMatches859(c,p,group=p.buyerGroup){
 const kind=c.contractor788?.kind||'general';
 return (kind==='general'||kind===group)&&Math.hypot(p.x-c.x,p.z-c.z)<=CONTRACTOR_RADIUS;
}
function availableBuilders859(builders,pending){
 const slots=new Map(builders.map(c=>[c,Math.max(0,crewCapacity854(state.occupancy?.[c.id]?.workers)-state.lots.filter(o=>o.builtBy788===c.id&&o.job758).length)]));
 // Reserve crews for actual purchased jobs, preserving the specialized
 // companies' capacity instead of using a network-wide aggregate queue.
 for(const p of [...pending].sort((a,b)=>(a.soldAt||0)-(b.soldAt||0))){
  const c=builders.filter(c=>slots.get(c)>0&&contractorMatches859(c,p)).sort((a,b)=>
   ((a.contractor788?.kind||'general')==='general'?1:0)-((b.contractor788?.kind||'general')==='general'?1:0)||
   Math.hypot(a.x-p.x,a.z-p.z)-Math.hypot(b.x-p.x,b.z-p.z))[0];
  if(c)slots.set(c,slots.get(c)-1);
 }
 return builders.filter(c=>slots.get(c)>0);
}
function plotPurchaseReason859(p){
 if(!state.clockRate)return '時間停止中';
 if(!companyHours830())return '営業時間外（8時〜17時に再開）';
 if(selected||!planner.hidden||!modal.hidden)return '設置・計画画面を閉じると購入処理を再開';
 const comp=plotComponent830(p);if(comp==null)return '道路未接続';
 const builders=state.lots.filter(o=>autoCompany788(o)&&!o.job758&&roadConnection(o)===comp&&Math.hypot(p.x-o.x,p.z-o.z)<=CONTRACTOR_RADIUS);
 if(!builders.length)return '施工範囲内に完成済み・道路接続済みの建設会社がない';
 if(publicReservation860(p))return '住民要望による公共施設計画の審査待ち';
 if(p.publicType856)return p.publicCost856>state.money?'市の予算不足':builders.some(c=>contractorMatches859(c,p,'public'))?'公共工事の施工班待ち':'総合建設会社が必要';
 if(p.status==='sold')return builders.some(c=>contractorMatches859(c,p))?'対応する建設班の着工待ち':'購入用途に対応する建設会社が必要';
 const demand=contractorDemand788(comp),choices=choicesFor('general',demand,state.level,defs),fits=choices.filter(v=>plotFront830(p,v.type,defs)!=null);
 if(!choices.length)return '住宅・商業・業務の新規購入需要なし（転入・稼働状況を監視中）';
 if(!fits.length)return '現在の購入希望用途に対して区画の広さが不足';
 const served=fits.filter(v=>builders.some(c=>contractorMatches859(c,p,v.group)));
 if(!served.length)return '購入希望用途に対応する専門会社が施工範囲内にない';
 const pending=state.parcels830.filter(q=>q.status==='sold'&&plotComponent830(q)===comp&&(!q.publicType856||q.publicCost856<=state.money));
 const free=availableBuilders859(builders,pending);
 return '購入候補：'+served.slice(0,4).map(v=>defs[v.type][0]).join('・')+(served.some(v=>free.some(c=>contractorMatches859(c,p,v.group)))?'。購入手続き中':'。対応する建設班が作業中');
}
function pruneParcels830(){
 if(!state.parcels830.some(landAvailable830))return;
 const {land,street}=roadBlockObstacles790();
 const boxes=createObstacleIndex([...land,...street]);
 let changed=false;
 for(const p of state.parcels830)if(landAvailable830(p)&&boxes.blocked(p)){p.status='withdrawn';changed=true;}
 if(changed)redrawParcels830();
}
function releaseApprovedPlots854(p){
 if(!p||p.status!=='started'||p.completedDay==null||p.plotsReleased854)return;
 const {land,street}=roadBlockObstacles790(),idx=createObstacleIndex([...land,...street,...state.parcels830.filter(landAvailable830)]);
 for(const q of p.plots||[]){
  if(!q.id||state.parcels830.some(v=>v.id===q.id)||idx.blocked(q)||!free(q.x,q.z,q.w,q.d)||plotComponent830(q)==null)continue;
  const plot={...q,status:'available',approved854:true,listPrice:q.publicType856?0:quoteLand830(q,'housing'),preferredGroup850:p.preferredGroup,civicPlan850:p.id};
  state.parcels830.push(plot);idx.add(plot);
  if(q.blockId&&!state.plannedBlocks830.includes(q.blockId))state.plannedBlocks830.push(q.blockId);
 }
 p.plotsReleased854=true;
}
function syncParcels830(){
 if(!landDirty830)return;landDirty830=false;
 const edges=roadEdges766(),blocks=closedBlocks(edges),live=new Set(blocks.map(b=>b.id)),lines=roadsideLines853(edges);
 state.parcels830=state.parcels830.filter(p=>!landAvailable830(p)||(p.roadside853?roadsideFrontageValid853(p,lines):p.approved854?plotComponent830(p)!=null:live.has(p.blockId))&&free(p.x,p.z,p.w,p.d));
 state.plannedBlocks830=state.plannedBlocks830.filter(id=>live.has(id));
 // An already approved road project carries its exact lot plan. An existing
 // street or closed block alone never creates new sale listings.
 for(const p of state.civicPlans850||[])if(p.kind==='block'&&p.completedDay!=null&&!p.plotsReleased854)releaseApprovedPlots854(p);
 redrawParcels830();save();
}
const forSaleLine830=new T.MeshBasicMaterial({color:0xd6c8a0,transparent:true,opacity:.76,depthWrite:false});
const soldLine830=new T.MeshBasicMaterial({color:0x83c7da,transparent:true,opacity:.78,depthWrite:false});
const plotSaleSign830=makeLabel('売地','#765a33','#fff8d5',256),plotSoldSign830=makeLabel('購入済','#34798a','#e8f9ff',256);
function redrawParcels830(){
 const plots=state.parcels830.filter(landAvailable830),sig=plots.map(p=>p.id+':'+p.status).join('|');
 if(sig===landDrawSig830)return;landDrawSig830=sig;landGroup830.clear();
 for(const p of plots){
  const m=p.status==='sold'?soldLine830:forSaleLine830;
  for(const sign of [-1,1]){
   bx(landGroup830,m,p.x+sign*(p.w/2-.10),.184,p.z,.16,.025,p.d,false);
   bx(landGroup830,m,p.x,.184,p.z+sign*(p.d/2-.10),p.w,.025,.16,false);
  }
  // A small street-facing listing board is visible only at close distance.
  const turn=p.turn??0,fx=turn===1?p.x+p.w/2-.7:turn===3?p.x-p.w/2+.7:p.x,
   fz=turn===2?p.z+p.d/2-.7:turn===0?p.z-p.d/2+.7:p.z;
  const g=localBoxGroup(landGroup830,fx,fz,facingFor830(turn));g.layers.set(2);
  const sign=new T.Mesh(new T.PlaneGeometry(1.6,.43),p.status==='sold'?plotSoldSign830:plotSaleSign830);sign.position.set(0,1.04,0);sign.layers.set(2);g.add(sign);
  const post=bx(g,sitePost,0,.52,0,.09,1.03,.09,false);post.layers.set(2);
 }
 batch(landGroup830);
}
function inspectParcel830(p){
 inspectedParcel830=p.id;inspectedLot=null;$('#inspectActions').hidden=true;$('#inspect').hidden=false;
 $('#inspectname').textContent=p.publicType856?'公共施設予定地：'+defs[p.publicType856][0]:p.status==='sold'?'購入済みの宅地':'売出し中の宅地';
 $('#inspectdata').innerHTML='敷地 '+p.w+'m × '+p.d+'m<br>面積 '+fmt(p.w*p.d)+'m²<br>価格 '+moneyFmt(p.publicType856?p.publicCost856:p.price||p.listPrice||quoteLand830(p,'housing'))+(p.publicType856?'<br>市長が承認済みの公共工事：'+moneyFmt(p.publicCost856)+'（着工時に市費支出）':'<br>民間取引・市の資金は変動しません')+(p.status==='sold'?'<br>購入先：'+(defs[p.buildingType]?.[0]||'事業者'):'')+'<br><b>購入・着工の状況：</b>'+plotPurchaseReason859(p)+'<br><button id="withdrawParcel830" type="button">この区画の開発を撤回</button>';
 $('#withdrawParcel830').onclick=()=>{p.status='withdrawn';landDirty830=true;inspectedParcel830=null;$('#inspect').hidden=true;redrawParcels830();save();};
}
function focusParcel830(status){
 const p=state.parcels830.find(v=>v.status===status);if(!p){toast(status==='sold'?'購入済みの土地がありません':'売出し中の土地がありません');return;}
 setMode('orbit');az=0;elev=TOP_VIEW751;dist=150;target.set(p.x,0,p.z);inspectParcel830(p);
}
function updateLandMarket830(){
 if(!state.clockRate||!companyHours830()||selected||!planner.hidden||!modal.hidden)return;
 const now=privateNow830();if(now<nextLandCheck830)return;nextLandCheck830=now+6;
 syncParcels830();
 if(now<(state.nextSale830||0))return;
 const companies=state.lots.filter(o=>autoCompany788(o)&&!o.job758);
 if(!companies.length)return;
 const comps=[...new Set(companies.map(roadConnection).filter(v=>v!=null))];
 let sold=false;
 for(const component of comps){
  const builders=companies.filter(c=>roadConnection(c)===component);
  const pending=state.parcels830.filter(p=>p.status==='sold'&&plotComponent830(p)===component&&builders.some(c=>contractorMatches859(c,p))&&(!p.publicType856||p.publicCost856<=state.money));
  const readyBuilders=availableBuilders859(builders,pending);
  if(!readyBuilders.length)continue;
  const publicPlot=state.parcels830.find(p=>p.status==='available'&&p.publicType856&&p.publicCost856<=state.money&&plotComponent830(p)===component&&readyBuilders.some(c=>contractorMatches859(c,p,'public')));
  if(publicPlot){Object.assign(publicPlot,{status:'sold',buyerGroup:'public',buildingType:publicPlot.publicType856,soldAt:now,readyAt:now});state.nextSale830=now+6;sold=true;break;}
  const vacant=state.parcels830.filter(p=>p.status==='available'&&!p.publicType856&&!publicReservation860(p)&&plotComponent830(p)===component&&readyBuilders.some(c=>Math.hypot(p.x-c.x,p.z-c.z)<=CONTRACTOR_RADIUS));
  const demand=contractorDemand788(component),choices=choicesFor('general',demand,state.level,defs).filter(v=>readyBuilders.some(c=>(c.contractor788?.kind||'general')==='general'||(c.contractor788?.kind||'general')===v.group));
  const reserved=state.parcels830.filter(p=>p.status==='sold'&&p.buildingType).map(p=>({...p,type:p.buildingType}));
  const life=cityLife856();
  const foodSites=[...state.lots,...reserved].filter(o=>FOOD856.has(o.type));
  const buyer=chooseBuyer830(vacant,choices,defs,state.lots.slice(-24).map(o=>o.type),now,[...state.lots,...reserved],(p,t)=>FOOD856.has(t)&&!foodSites.some(o=>Math.hypot(o.x-p.x,o.z-p.z)<300)?Math.min(3,localFoodPressure856(life.homes,component,p)/25):0,(p,t,group)=>readyBuilders.some(c=>contractorMatches859(c,p,group)));
  if(!buyer)continue;
  const p=state.parcels830.find(v=>v.id===buyer.id);Object.assign(p,buyer,{readyAt:now});
  state.privateLandSales830+=buyer.price;state.nextSale830=now+6;sold=true;
  if(inspectedParcel830===p.id&&!$('#inspect').hidden)inspectParcel830(p);
  toast('土地購入：'+defs[p.buildingType][0]+'の建設を予定');break;
 }
 if(sold){redrawParcels830();save();}
 else state.nextSale830=now+12;
}
function updateContractors788(){
 if(!state.clockRate||!companyHours830()||selected||!planner.hidden||!modal.hidden)return;
 const now=privateNow830();if(now<nextAutoCheck788)return;nextAutoCheck788=now+6;
 const companies=state.lots.filter(autoCompany788);
 if(!companies.length)return;
 for(const c of companies){c.contractor788??={kind:'general',next:now};delete c.contractor788.enabled;}
 const eligible=companies.filter(c=>!c.job758&&roadConnection(c)!=null&&now>=(c.contractor788.next||0)&&state.lots.filter(o=>o.builtBy788===c.id&&o.job758).length<crewCapacity854(state.occupancy?.[c.id]?.workers));
 if(!eligible.length)return;
 let c=null,plot=null;
 for(const builder of eligible.sort((a,b)=>(a.contractor788.next||0)-(b.contractor788.next||0)||a.id-b.id)){
  const comp=roadConnection(builder),cfg=builder.contractor788;
  const p=state.parcels830.filter(p=>p.status==='sold'&&(!p.publicType856||p.publicCost856<=state.money)&&now>=(p.readyAt??now)&&plotComponent830(p)===comp&&contractorMatches859(builder,p)).sort((a,b)=>a.soldAt-b.soldAt||Math.hypot(a.x-builder.x,a.z-builder.z)-Math.hypot(b.x-builder.x,b.z-builder.z))[0];
  if(p){c=builder;plot=p;break;}
  cfg.status='対応用途の土地購入・受注待ち';cfg.next=now+6;
  if(inspectedLot===builder&&!$('#inspect').hidden)inspect(builder);
 }
 if(!c||!plot)return;
 const cfg=c.contractor788;
 if(!free(plot.x,plot.z,plot.w,plot.d)){plot.status='withdrawn';landDirty830=true;redrawParcels830();save();return;}
 const type=plot.buildingType,def=defs[type],publicWork=!!plot.publicType856;
 const p=publicWork&&type==='parkingLot'?parkingLayout(plot.w,plot.d):publicWork&&type==='parkingGarage'?garageLayout(plot.w,plot.d):publicWork&&type==='park'?parkSeed(createLayout(plot.w,plot.d,'G'),true):makePurchasedLayout830(plot,defs);
 if(!p||!def){plot.status='withdrawn';redrawParcels830();save();return;}
 const b=boundsOf(p),auto=canGrow(type),floors=publicWork&&plot.publicFloors860?plot.publicFloors860:auto?(growthCap856(type)||defaultFloors[type]||1):defaultFloors[type]||1;
 const built=addLot(type,plot.x,plot.z,p.w,p.d,false,0,b?.w||0,b?.d||0,floors,p,'random',true,auto,facingFor830(plot.turn),true);
 built.builtBy788=c.id;built.parcel830=plot.id;built.landPrice830=plot.price;built.buyerGroup830=plot.buyerGroup;
 if(publicWork){state.money-=plot.publicCost856;built.municipalProject856=true;}
 plot.status=built.job758?'building':'developed';plot.lotId=built.id;
 cfg.status='購入済みの土地に着工：'+def[0];cfg.next=now;
 redrawParcels830();refreshZones();updateUI();if(inspectedParcel830===plot.id&&!$('#inspect').hidden)inspect(built);toast((CONTRACTOR_KINDS[cfg.kind]||CONTRACTOR_KINDS.general)+'：'+def[0]+'の建築工事を開始');
}
function contractorInspect788(o){
 const cfg=o.contractor788||{},kind=CONTRACTOR_KINDS[cfg.kind]?cfg.kind:'general';
 const active=state.lots.filter(l=>l.builtBy788===o.id&&l.job758).length,complete=state.lots.filter(l=>l.builtBy788===o.id&&!l.job758).length;
 const status=o.job758?'会社を建設中':state.civicPlans850.some(p=>p.civilId===o.id&&civicActive850(p))?'市政での審査待ち':!companyHours830()?'休業時間（8時〜17時）':active?'工事中':!closeRoad(o)?'道路未接続':cfg.status||'需要を確認中';
 return '<div class="contractor788" style="border-top:1px solid #6e8885;margin:10px 0;padding:8px 0"><b>'+CONTRACTOR_KINDS[kind]+'</b><br>施工範囲：半径 '+(CONTRACTOR_RADIUS/1000)+'km<br>民間開発（市の建設費負担なし）<br>施工中 '+active+'件 / 同時施工目安 '+crewCapacity854(state.occupancy?.[o.id]?.workers)+'件 / 完成 '+complete+'件<br>状況：'+status+'<br><label for="contractorKind788">専門分野</label> <select id="contractorKind788" style="max-width:100%;padding:7px;margin:4px 0;background:#27444b;color:white;border-radius:6px">'+Object.entries(CONTRACTOR_KINDS).map(([key,label])=>'<option value="'+key+'"'+(key===kind?' selected':'')+'>'+label+'</option>').join('')+'</select><br><small style="display:block">自動開発：常時稼働</small></div>';
}
function bindContractor788(o){
 if(o.type!=='contractor')return;
 const change=patch=>{o.contractor788={kind:'general',...o.contractor788,...patch,next:privateNow830()};delete o.contractor788.status;save();inspect(o);};
 $('#contractorKind788').onchange=e=>change({kind:e.target.value});
}
const blockCorridors=j=>j?.parcelOnly854?[]:j.aligned810?[...(j.roadParts810||[]),...(j.cornerBoxes810||[])]:legacyBlockCorridors(j);
const companyType790=(o,role)=>companyRoles790[o.type]?.kind===role&&!o.job758&&!o.demolition790;
function nearCompany790(o,role){
 const comp=roadConnection(o);if(comp==null)return null;
 let nearest=null,best=CONTRACTOR_RADIUS;
 for(const c of state.lots)if(companyType790(c,role)&&roadConnection(c)===comp){
  const distance=Math.hypot(c.x-o.x,c.z-o.z);
  if(distance<best){best=distance;nearest=c;}
 }
 return nearest;
}
function roadBlockObstacles790(exclude=null){
 const land=[...state.lots.flatMap(footprint868),...[...walkMap759.values()].map(walkBounds),...highwayObstacleBoxes830(),{x:-8200,z:(state.city850.north+state.city850.south)/2,w:400,d:state.city850.south-state.city850.north},...cityBarrierBoxes850(state.city850)];
 for(let z=-1800;z<=1800;z+=10)land.push({x:riverBend(z),z,w:25,d:11});
 const street=[];
 for(const r of roads.values())street.push(...roadFootprints762(r));
 for(const j of state.roadJobs790)if(j!==exclude)street.push(...blockCorridors(j));
 return {land,street};
}
function protectedRoadBoxes830(){
 const b=[...highwayObstacleBoxes830()];
 for(const [a,z,flow,w,m] of roadEdges766()){
  const edge=[key(a.x,a.z),key(z.x,z.z),flow,w,m];
  if(splineEdge830(a,z,edge))b.push(...edgeParts830(a,z,edge,0,1,4));
 }
 return b;
}
function alignedRoadArgs830(exclude=null){
 const {land}=roadBlockObstacles790(exclude);
 return {roadMap:roads,existing:roadEdges760(),settings:roadSettings790,lotBoxes:[...land,...state.parcels830.filter(landAvailable830)],pendingBoxes:state.roadJobs790.filter(j=>j!==exclude).flatMap(blockCorridors),protectedRoadBoxes:protectedRoadBoxes830(),bound:B,city:state.city850};
}
function parcelObstacles854(exclude=null){
 const {land,street}=roadBlockObstacles790();
 const reservations=state.civicPlans850.filter(p=>p.job!==exclude&&(civicActive850(p)||p.status==='rejected'&&state.date-(p.reviewedDay??p.date)<2)&&p.kind==='block')
  .flatMap(p=>[...blockCorridors(p.job),...(p.plots||[])]);
 return [...land,...street,...state.parcels830.filter(p=>landAvailable830(p)||p.status==='withdrawn'),...reservations];
}
function futureStreetBoxes864(edges){
 const nodes=new Map(),directions=[[1,0],[-1,0],[0,1],[0,-1]];
 // Respect the outgoing intersections of already reserved road proposals too.
 const proposed=state.civicPlans850.filter(p=>p.kind==='block'&&civicActive850(p)&&!p.job?.parcelOnly854).map(p=>p.job);
 const added=[...state.roadJobs790,...proposed].flatMap(j=>{const pts=j.points||[];return pts.slice(1).map((b,i)=>[pts[i],b,0,10]);});
 for(const [a,b,,w,m] of [...edges,...added]){
  if(m?.curve||m?.spline||m?.spline830||Math.abs(a.x-b.x)>.001&&Math.abs(a.z-b.z)>.001)continue;
  for(const [p,q] of [[a,b],[b,a]]){
   const k=key(p.x,p.z),row=nodes.get(k)||{p,dirs:new Set(),w:10};
   const dx=Math.sign(q.x-p.x),dz=Math.sign(q.z-p.z);row.dirs.add(dx+','+dz);row.w=Math.max(row.w,w||10);nodes.set(k,row);
  }
 }
 const out=[];
 for(const {p,dirs,w} of nodes.values()){
  let candidates=[];
  if(dirs.size===1){const [dx,dz]=[...dirs][0].split(',').map(Number);candidates=[[-dx,-dz]];}
  else if(dirs.size===2&&!(dirs.has('1,0')&&dirs.has('-1,0'))&&!(dirs.has('0,1')&&dirs.has('0,-1')))candidates=directions.filter(d=>!dirs.has(d.join(',')));
  else if(dirs.size===3)candidates=directions.filter(d=>!dirs.has(d.join(',')));
  for(const [dx,dz] of candidates){const len=56,width=Math.max(10,w),q={x:p.x+dx*(len/2),z:p.z+dz*(len/2),w:dx?len:width,d:dz?len:width};out.push(q);}
 }
 return out;
}
function surveyFit856(c,comp,edges,focus,w,d,extra={},accept=()=>true){
 const idx=createObstacleIndex([...parcelObstacles854(),...futureStreetBoxes864(edges)]),lines=roadsideLines853(edges);
 const continuous=lines.map(l=>l.axis==='x'?[{x:l.lo,z:l.c},{x:l.hi,z:l.c},0,l.width]:[{x:l.c,z:l.lo},{x:l.c,z:l.hi},0,l.width]);
 const frontage=q=>{
  const axis=q.turn%2?'z':'x',off=axis==='x'?'z':'x',side=q.turn===0||q.turn===3?1:-1,span=axis==='x'?q.w:q.d,depth=axis==='x'?q.d:q.w;
  const lo=q[axis]-span/2,hi=q[axis]+span/2,edge=q[off]-side*depth/2;
  const l=lines.find(l=>l.axis===axis&&l.lo<=lo+.001&&l.hi>=hi-.001&&Math.abs(edge-(side>0?Math.ceil(l.c+l.width/2-.0001):Math.floor(l.c-l.width/2+.0001)))<.001);
  return l?{axis,c:l.c,lo,hi,side,off:edge,width:l.width}:null;
 };
 const allowed=q=>!!frontage(q)&&free(q.x,q.z,q.w,q.d)&&plotComponent830(q)===comp&&Math.hypot(q.x-c.x,q.z-c.z)<=CONTRACTOR_RADIUS&&Math.hypot(q.x-focus.x,q.z-focus.z)<=(extra.maxDistance||1800)&&accept(q);
 const q=findRoadParcel({company:focus,edges:continuous,obstacles:idx,w,d,bound:B,maxAttempts:2400,allowed});
 if(!q)return null;
 const id='site856:'+q.x+':'+q.z+':'+q.w+':'+q.d,front=['north','east','south','west'][q.turn],f=frontage(q);
 return {...q,id,roadside853:true,frontage853:f,front,frontOptions:[front],frontWidths:{[front]:f.width},...extra};
}
function publicSiteFits860(type,p){
 const def=defs[type];if(!def)return false;
 const rotate=p.turn%2,front=rotate?p.d:p.w,depth=rotate?p.w:p.d;
 if(type==='parkingGarage')return Math.min(front,depth)>=GARAGE_MIN_SIZE&&garageSpots(garageLayout(p.w,p.d)).length>0;
 if(type==='parkingLot')return Math.min(front,depth)>=11&&Math.max(front,depth)>=16;
 if(type==='park')return Math.min(front,depth)>=12&&front*depth>=180;
 return front>=Math.ceil(def[4]*.85)&&depth>=Math.ceil(def[5]*.85)&&plotFront830(p,type,defs)!=null;
}
function publicSiteRoute860(focus,type,radius){
 if(!['park','parkingLot','parkingGarage','shop','produceShop','supermarket790'].includes(type))return q=>Math.hypot(q.x-focus.x,q.z-focus.z)<=radius;
 const home=state.lots.find(o=>o.id===focus.id);
 if(!home)return q=>Math.hypot(q.x-focus.x,q.z-focus.z)<=radius; // saved fixture / missing residence
 const gate=accessPoint770(home,'walk');if(!gate)return ()=>false;
 const graph=boundedReach860(gate,radius,k=>coverageHops770(k,{mode:'walk'}));
 // Hypothetical unsurveyed sites have no stable lot ID. Do not put them
 // into accessPoint's saved-lot cache or build a cell layout for every failed
 // candidate; project their planned street frontage onto the real walk graph.
 const nodes=[...graph].map(([k,cost])=>({row:coverageNodes770.get(k),cost})).filter(v=>v.row);
 return q=>{
  const turn=q.turn??0,horizontal=turn%2===1,sign=turn===0||turn===3?-1:1,axis=horizontal?'x':'z',along=horizontal?'z':'x';
  const depth=horizontal?q.w:q.d,span=horizontal?q.d:q.w,front=q[axis]+sign*depth/2;
  for(const {row,cost} of nodes){
   const b=row.box,side=horizontal?b.w:b.d,width=horizontal?b.d:b.w;
   if((b[axis]-front)*sign<-.01)continue;
   const gap=Math.abs(front-b[axis])-side/2;
   if(gap>1.25||Math.abs(b[along]-q[along])>(width+span)/2-.01)continue;
   const approach=Math.max(0,gap)+Math.max(0,Math.abs(row.node[along]-q[along])-span/2)+Math.abs(row.node[axis]-front);
   if(cost+approach+4<=radius)return true;
  }
  return false;
 };
}
function surveyPublic856(c,comp,edges){
 const life=cityLife856(),homes=life.homes.filter(h=>h.component===comp&&h.residents>0);
 if(!homes.length)return null;
 const candidates=[],add=(type,radius,impact,issue=type)=>{
  const focuses=needFocuses860(homes,impact,radius);if(focuses.length)candidates.push({type,radius,focuses,issue,n:focuses[0].cluster860});
 };
 add('park',350,h=>h.parks>350?h.residents:0,'parks');
 add('hospital',1600,h=>!h.health?h.residents:0,'health');
 const parkingNeed=homes.reduce((n,h)=>n+(h.parking||0),0);
 if(parkingNeed>0){
  // A large parking shortage deserves a multi-storey option, not a long
  // sequence of tiny surface lots. Keep a surface fallback when space is tight.
  if(parkingNeed>=24&&defs.parkingGarage)add('parkingGarage',BAY_MAX_WALK,h=>h.parking||0,'parking');
  add('parkingLot',BAY_MAX_WALK,h=>h.parking||0,'parking');
 }
 for(const [service,type] of [['water','water'],['sewage','sewage'],['power','power'],['police','koban'],['fire','fire']]){
  if(['water','sewage','power'].includes(service)&&state.lots.some(o=>o.type===type&&roadConnection(o)===comp))continue;
  add(type,service==='police'?1200:1800,h=>h.missingServices?.includes(service)?h.residents:0,service);
 }
 // Reconstruct unmet school seats by household, using the same cohort
 // rounding and actual assignment as the school report, not only its single
 // city-wide worst household.
 for(const [type,r] of Object.entries(life.schools.levels||{})){
  if(r.pupils<=r.assigned)continue;const missing=new Map();
  if(r.byHome)for(const [id,a] of Object.entries(r.byHome))missing.set(+id,Math.max(0,a.pupils-a.assigned));
  else if(r.learningFocus)missing.set(r.learningFocus.id,r.pupils-r.assigned);
  add(type,1500,h=>missing.get(h.id)||0,type);
 }
 const tasks=candidates.filter(v=>defs[v.type]?.[2]<=state.level).sort((a,b)=>b.n-a.n||(a.type==='parkingGarage'?-1:b.type==='parkingGarage'?1:0)).flatMap(a=>a.focuses.map(focus=>({a,focus})));
 if(!tasks.length)return null;
 c.company790??={};c.company790.proposalNeed861='住民の施設要望あり・既申請または徒歩圏で施工可能な用地を探索中';const start=(c.company790.publicScanCursor860||0)%tasks.length;
 // Bound each planning pass on mobile; rotate failed candidates so that a
 // full neighborhood doesn't starve a different district's real request.
 let scans=0;
 for(let i=0;i<tasks.length;i++){
  const {a,focus}=tasks[(start+i)%tasks.length];c.company790.publicScanCursor860=(start+i+1)%tasks.length;
  const def=defs[a.type],radius=a.radius;
  const sameIssue=type=>a.issue==='parking'?['parkingLot','parkingGarage','parkingUnderground'].includes(type):type===a.type;
   if(a.type==='parkingGarage'&&focus.cluster860<24)continue;
   const nearby=o=>o&&Math.hypot(o.x-focus.x,o.z-focus.z)<radius;
   // An outstanding or very recently completed reply in this catchment
   // prevents duplicate plans, but does not silence another neighborhood.
   if(state.civicPlans850.some(p=>sameIssue(p.job?.publicType856)&&(civicActive850(p)||p.completedDay!=null&&state.date-p.completedDay<2||p.status==='rejected'&&state.date-(p.reviewedDay??p.date)<2)&&nearby(p.area))||
    state.parcels830.some(p=>sameIssue(p.publicType856)&&['available','sold','building'].includes(p.status)&&nearby(p))||
    state.lots.some(o=>sameIssue(o.type)&&o.job758&&nearby(o)))continue;
   const accept=publicSiteRoute860(focus,a.type,radius);
   const existing=state.parcels830.filter(p=>p.status==='available'&&!p.publicType856&&!publicReservation860(p)&&plotComponent830(p)===comp&&nearby(p)&&publicSiteFits860(a.type,p)&&Math.hypot(p.x-c.x,p.z-c.z)<=CONTRACTOR_RADIUS&&free(p.x,p.z,p.w,p.d))
    .sort((x,y)=>Math.hypot(x.x-focus.x,x.z-focus.z)-Math.hypot(y.x-focus.x,y.z-focus.z)).slice(0,12).find(accept);
   let q=existing?{...existing}:null;
   if(!q&&scans<5){scans++;q=surveyFit856(c,comp,edges,focus,def[4],def[5],{maxDistance:radius,publicType856:a.type},accept);}
   if(!q&&a.type==='park'&&scans<5){scans++;q=surveyFit856(c,comp,edges,focus,16,16,{maxDistance:radius,publicType856:a.type},accept);}
   if(!q&&scans>=5)break;
   if(!q)continue;
   q.publicType856=a.type;q.needIssue860=a.issue;q.publicFloors860=a.type==='parkingGarage'?Math.min(8,Math.max(3,Math.ceil(focus.cluster860/Math.max(6,garageSpots(garageLayout(q.w,q.d)).length*.68)))):defaultFloors[a.type]||1;
   q.publicConstruction860=cost(a.type,q.w,q.d,q.publicFloors860);
   q.publicLand860=existing?(existing.listPrice||quoteLand830(existing,'housing')):0;
   q.publicCost856=q.publicConstruction860+q.publicLand860;
   // Permit a proposal when there is no company; approval is the mayor's
   // choice, and actual purchase is postponed until funds and a crew exist.
   return {parcelOnly854:true,aligned810:true,publicType856:a.type,reuseParcel860:existing?.id||null,needIssue860:a.issue,needCount860:focus.cluster860,needFocus860:focus.id,name:defs[a.type][0]+'整備',plots854:[q],roadParts810:[],cornerBoxes810:[]};
 }
 return null;
}
function surveyShopNeed860(c,comp,edges){
 const life=cityLife856(),homes=life.homes.filter(h=>h.component===comp&&h.residents>0);
 const choices=['shop','produceShop','supermarket790'].filter(t=>defs[t]?.[2]<=state.level);
 const ranked=needFocuses860(homes,h=>h.shops>450?h.residents:0,450,4);
 if(ranked.length&&c.company790?.proposalNeed861==='住民の要望を調査中')c.company790.proposalNeed861='買い物要望あり・既申請または徒歩圏で店舗用地を探索中';
 for(const h of ranked){
  const near=o=>Math.hypot(o.x-h.x,o.z-h.z)<400;
  if(state.lots.some(o=>FOOD856.has(o.type)&&o.job758&&near(o))||state.parcels830.some(p=>['available','sold'].includes(p.status)&&!p.publicType856&&!publicReservation860(p)&&near(p)&&(p.status==='sold'?FOOD856.has(p.buildingType):choices.some(t=>plotFront830(p,t,defs)!=null)))||
   state.civicPlans850.some(p=>civicActive850(p)&&p.job?.needIssue860==='shops'&&near(p.area)))continue;
  const accept=publicSiteRoute860(h,'shop',450);
  for(const t of choices){const d=defs[t],q=surveyFit856(c,comp,edges,h,d[4],d[5],{maxDistance:400},accept);
   if(q)return {parcelOnly854:true,aligned810:true,needIssue860:'shops',needCount860:h.cluster860,needFocus860:h.id,name:'買い物要望・店舗用地整備',plots854:[q],roadParts810:[],cornerBoxes810:[]};
  }
 }
 return null;
}
function surveyDemandPlot856(c,comp,edges,types,inventory){
 if(!types.length||inventory.some(p=>p.status==='available'&&!p.publicType856&&types.some(t=>plotFront830(p,t.type,defs)!==null)))return null;
 for(const t of types.slice(0,10)){
  const d=defs[t.type];
  for(const dim of siteSizeCandidates856(t.type,d,c.id+':'+(Math.floor(privateNow830()/120)))){const q=surveyFit856(c,comp,edges,c,dim.w,dim.d,{});
   if(q&&plotFront830(q,t.type,defs)!==null)return {parcelOnly854:true,aligned810:true,name:'購入需要に合う宅地造成',plots854:[q],roadParts810:[],cornerBoxes810:[]};}
 }
 return null;
}
function surveyExisting854(c,comp,edges,inventory,types=[],closedOnly=false){
 const stock=inventory.filter(landAvailable830).length;if(stock>=10)return null;
 const blocks=closedBlocks(edges),obstacles=[...parcelObstacles854(),...futureStreetBoxes864(edges)];
 const near=blocks.filter(b=>!state.plannedBlocks830.includes(b.id)).sort((a,b)=>Math.hypot((a.minX+a.maxX)/2-c.x,(a.minZ+a.maxZ)/2-c.z)-Math.hypot((b.minX+b.maxX)/2-c.x,(b.minZ+b.maxZ)/2-c.z));
 const allowed=p=>free(p.x,p.z,p.w,p.d)&&plotComponent830(p)===comp&&Math.hypot(Math.abs(p.x-c.x)+p.w/2,Math.abs(p.z-c.z)+p.d/2)<=CONTRACTOR_RADIUS&&(!types.length||types.some(t=>plotFront830(p,t.type,defs)!==null));
 for(const b of near.slice(0,24)){
  const plots=subdivideBlock(b,obstacles).filter(allowed).slice(0,12);
  if(plots.length)return {parcelOnly854:true,aligned810:true,name:'既設街区の宅地造成',plots854:plots,roadParts810:[],cornerBoxes810:[]};
 }
 if(closedOnly)return null;
 const closed=blocks.map(b=>({x:(b.minX+b.maxX)/2,z:(b.minZ+b.maxZ)/2,w:b.maxX-b.minX,d:b.maxZ-b.minZ}));
 const plots=surveyRoadside853({lines:roadsideLines853(edges),company:c,obstacles,closed,max:Math.min(6,10-stock),allowed});
 return plots.length?{parcelOnly854:true,aligned810:true,name:'道路沿いの宅地造成',plots854:plots,roadParts810:[],cornerBoxes810:[]}:null;
}
function parcelPlanValid854(job,c){
 const plots=job.plots854||[],lines=roadsideLines853(roadEdges766()),comp=roadConnection(c);
 if(comp==null||!plots.length)return false;
 if(job.reuseParcel860){
  const p=state.parcels830.find(q=>q.id===job.reuseParcel860);
  return sameParcel860(p,plots[0])&&p.status==='available'&&!p.publicType856&&!publicReservation860(p,job)&&plotComponent830(p)===comp&&free(p.x,p.z,p.w,p.d)&&(!p.roadside853||roadsideFrontageValid853(p,lines));
 }
 const idx=createObstacleIndex(parcelObstacles854(job));
 for(const p of plots){
  if(idx.blocked(p)||!free(p.x,p.z,p.w,p.d)||plotComponent830(p)!==comp||Math.hypot(Math.abs(p.x-c.x)+p.w/2,Math.abs(p.z-c.z)+p.d/2)>CONTRACTOR_RADIUS||p.roadside853&&!roadsideFrontageValid853(p,lines))return false;
  idx.add(p);
 }
 return true;
}
function blockStillValid790(job,c){
 if(job.parcelOnly854)return parcelPlanValid854(job,c);
 if(job.extension852)return validateExtension852(job,c,alignedRoadArgs830(job));
 if(job.aligned810)return validateAlignedBlock(job,c,alignedRoadArgs830(job));
 if(!baseRoadExists(job,roadEdges766()))return false;
 const {land,street}=roadBlockObstacles790(job);
 return validateBlock(job,c,B,createObstacleIndex(land),createObstacleIndex(street));
}
const roadbed790=mat(0x9f927e,.95),roadSoil790=mat(0x795f44,.94),coat790=mat(0x464849,.87);
const facilityRoofPipe790=mat(0x4b9cc7,.72),facilitySewerPipe790=mat(0x9b8f76,.83);
let roadWorkSig790='';
function redrawRoadWorks790(){
 const sig=String(companyHours830())+JSON.stringify(state.roadJobs790.map(j=>[j.id,j.phase,j.phase==='base'?100:Math.floor(clamp((privateNow830()-j.start)/Math.max(1,j.due-j.start),0,1)*6)]));
 if(sig===roadWorkSig790)return;roadWorkSig790=sig;roadWorkGroup790.clear();
 for(const j of state.roadJobs790){
  const corridors=j.aligned810?j.roadParts810:legacyBlockCorridors(j).slice(0,3),p=j.phase==='base'?1:clamp((privateNow830()-j.start)/Math.max(1,j.due-j.start),0,1);
  for(let i=0;i<corridors.length;i++){const r=corridors[i],horizontal=r.axis?r.axis==='x':r.w>r.d,progress=clamp(p*corridors.length-i,0,1);
   const material=j.phase==='earth'?roadSoil790:j.phase==='paint'?coat790:roadbed790;
   bx(roadWorkGroup790,material,r.x,.105,r.z,r.w,.13,r.d,false);
   if(j.phase==='pave'&&progress>0)bx(roadWorkGroup790,coat790,r.x,.18,r.z,horizontal?r.w*progress:r.w,.06,horizontal?r.d:r.d*progress,false);
   if(j.phase==='earth'&&progress>0)bx(roadWorkGroup790,roadbed790,r.x,.18,r.z,horizontal?r.w*progress:r.w,.06,horizontal?r.d:r.d*progress,false);
   for(const sign of [-1,1])bx(roadWorkGroup790,siteOrange758,r.x+(horizontal?0:sign*4.65),.22,r.z+(horizontal?sign*4.65:0),horizontal?r.w:.13,.20,horizontal?.13:r.d,false);
   if(j.phase==='pipes'){
    for(const [sg,pipe] of [[-1,facilityRoofPipe790],[1,facilitySewerPipe790]])bx(roadWorkGroup790,pipe,r.x+(horizontal?0:sg*.65),.24,r.z+(horizontal?sg*.65:0),horizontal?r.w:.36,.36,horizontal?.36:r.d,false);
   }
  }
  if(!corridors.length)continue;const r=corridors[Math.min(corridors.length-1,Math.floor(p*corridors.length))],equipment=new T.Group();equipment.position.set(r.x,0,r.z);roadWorkGroup790.add(equipment);
  if(j.phase==='earth'&&companyHours830()){
   const work=siteCrew788(equipment,{x:0,z:0,w:10,d:10},{w:10,d:10});if(work.excavator){work.excavator.upper.rotation.y=p*1.8;work.excavator.boom.rotation.x=.15*Math.sin(p*12);}
  }else if(j.phase==='pave'&&companyHours830()){
   const roller=new T.Group();equipment.add(roller);roller.rotation.y=r.w>r.d?Math.PI/2:0;
   bx(roller,siteOrange758,0,1.05,0,1.7,.58,1.95,false);bx(roller,siteSteel758,0,1.84,-.32,.98,1.15,.82,false);
   for(const z of [-.92,.92]){const drum=mesh(cylGeo,siteSteel758,roller,0,.46,z,.89,1.65,.89,false);drum.rotation.z=Math.PI/2;}
  }
 }batch(roadWorkGroup790);renderer.shadowMap.needsUpdate=true;
}
function removeBlockJob790(j,why){
 state.roadJobs790=state.roadJobs790.filter(v=>v!==j);roadWorkSig790='';redrawRoadWorks790();save();if(why)toast(why);
}
const roadSettings790={lanes:2,laneW:3,side:2,oneWay:false,reverse:false};
let nextCompanyCheck790=0,nextProposalCheck861=0,proposalCursor861=0;
function refreshPlanNotice861(){
 if(!modal.hidden&&typeof modalSec!=='undefined'&&modalSec.querySelector('#civicPlansSummary861')){
  const y=modalSec.scrollTop;renderCivicPlans850();modalSec.scrollTop=y;
 }
}
function surveyCivilProposals861(now){
 if(now<nextProposalCheck861)return false;nextProposalCheck861=now+12;
 // Unapproved proposals never enter roadJobs790 or the road graph.
 // Planning is a survey, not a construction crew. Public needs may be
 // assessed even while approved roads are under construction or sale stock is waiting.
 const civilCompanies=state.lots.filter(o=>companyType790(o,'civil'));
 const start=civilCompanies.length?proposalCursor861%civilCompanies.length:0;
 for(let i=0;i<civilCompanies.length;i++){
  const c=civilCompanies[(start+i)%civilCompanies.length];
  c.company790??={};const cs=c.company790;
  const comp=roadConnection(c);if(comp==null){cs.proposalNeed861='道路未接続';continue;}
  const pending=state.civicPlans850.filter(p=>p.kind==='block'&&p.civilId===c.id&&civicActive850(p));
  const backlog=pending.filter(p=>p.job?.needIssue860||p.job?.publicType856).length;
  if(backlog>=6){cs.proposalNeed861='住民要望の審査・着工待ち '+backlog+'件（上限6件）';continue;}
  if(now<(cs.needNext861||0))continue;
  cs.needNext861=now+36;
  const edges=roadEdges766().filter(e=>roadComponents.get(key(e[0].x,e[0].z))===comp);
  cs.proposalNeed861='住民の要望を調査中';
  const job=surveyPublic856(c,comp,edges)||surveyShopNeed860(c,comp,edges);
  proposalCursor861=(start+i+1)%civilCompanies.length;
  if(job){queueBlockProposal850(c,job,now);cs.proposalNeed861='住民要望を申請済み';save();syncCivicBadge850();toast('市民の要望に対応する計画が届きました');return true;}
  if(cs.proposalNeed861==='住民の要望を調査中')cs.proposalNeed861='新たな施設不足・店舗用地要望なし';
  // At most one potentially expensive failed need scan per scheduler tick.
  break;
 }
 let failedLocal852=[],localWaiting852=false,localProposed852=false;
 if(withdrawPremature852(state)){syncCivicBadge850();save();}
 for(const c of state.lots.filter(o=>companyType790(o,'civil'))){
  c.company790??={};
  const pending=state.civicPlans850.filter(p=>p.kind==='block'&&p.civilId===c.id&&civicActive850(p));
  if(now<(c.company790.next||0)){localWaiting852=true;continue;}
  const comp=roadConnection(c);if(comp==null){c.company790.status='道路未接続';c.company790.next=now+60;continue;}
  const compEdges=roadEdges766().filter(e=>roadComponents.get(key(e[0].x,e[0].z))===comp);
  const inventory=state.parcels830.filter(p=>landAvailable830(p)&&plotComponent830(p)===comp&&Math.hypot(c.x-p.x,c.z-p.z)<=CONTRACTOR_RADIUS);
  const demand=contractorDemand788(comp),types=choicesFor('general',demand,state.level,defs);
  const general=p=>p.kind==='block'&&!p.job?.needIssue860&&!p.job?.publicType856;
  const connected=p=>p.civilId===c.id||state.lots.some(v=>v.id===p.civilId&&roadConnection(v)===comp);
  const future=state.civicPlans850.filter(p=>general(p)&&connected(p)&&(civicActive850(p)||p.status==='started'&&!p.plotsReleased854));
  const ordinaryPending=future.filter(p=>p.civilId===c.id&&civicActive850(p));
  // Forecast approved/pending private supply separately from an actual sale;
  // a second block is only considered if real demand still exceeds it.
  const planned=future.flatMap(p=>p.plots||[]).map(p=>({...p,status:'planned'}));
  const privatePlots=[...inventory.filter(p=>!p.publicType856&&!publicReservation860(p)),...planned];
  const usable=p=>types.some(t=>plotFront830(p,t.type,defs)!==null),stock=developmentStock856(privatePlots,demand,usable);
  // Existing isolated frontage inventory must not indefinitely prevent a
  // street network from growing. With actual demand, permit one complete
  // street block where no viable block stock or road plan exists; never
  // flood a city with more standalone parcels or speculative extensions.
  const districtStock=privatePlots.filter(p=>!p.roadside853&&(p.status==='sold'||usable(p))).length;
  const roadPlanExists=future.some(p=>!p.job?.parcelOnly854)||state.roadJobs790.some(j=>j.civilId===c.id);
  const blockOnly=stock.wait&&types.length>0&&districtStock===0&&!roadPlanExists;
  if(stock.wait&&!blockOnly){localWaiting852=true;c.company790.status=types.length?'売地・造成予定 '+stock.suitable+'区画（需要目安 '+stock.needed+'区画）・購入待ち':'新規の購入需要を待機中';c.company790.next=now+60;continue;}
  if(ordinaryPending.some(p=>!p.job?.parcelOnly854)){localWaiting852=true;c.company790.status='道路・街区計画の審査／着工待ち';c.company790.next=now+36;continue;}
  const args=alignedRoadArgs830(),proposed=state.civicPlans850.filter(p=>p.kind==='block'&&(civicActive850(p)||p.status==='started'&&!p.plotsReleased854||p.status==='rejected'&&state.date-(p.reviewedDay??state.date)<2));
  args.pendingBoxes.push(...proposed.flatMap(p=>[...blockCorridors(p.job),...(p.plots||[])]));
  // A road-enclosed neighborhood is the development objective. Choose a
  // candidate only if subdivision leaves real buildable supply for the unmet
  // uses; an unusable first candidate must not stop the remaining search.
  let job=findAlignedBlock({company:c,edges:compEdges,...args,serial:(c.company790.completed||0)+c.id,accept: candidate=>plannedParcels850(candidate).some(q=>types.some(t=>plotFront830(q,t.type,defs)!==null))});
  // Already enclosed, undeveloped land can still be used without unnecessary
  // asphalt. When no block is possible, protect the next street connection
  // and make the road extension before filling in isolated roadside plots.
  if(!job&&blockOnly){localWaiting852=true;c.company790.status='沿道売地あり・新街区の接続用地を探索中';c.company790.next=now+60;continue;}
  if(!job&&!ordinaryPending.length)job=surveyExisting854(c,comp,compEdges,inventory,types,true);
  if(!job&&!state.roadJobs790.some(j=>j.civilId===c.id))job=findRoadExtension852({company:c,edges:compEdges,...args});
  if(!job&&!ordinaryPending.length)job=surveyExisting854(c,comp,compEdges,inventory,types)||surveyDemandPlot856(c,comp,compEdges,types,inventory);
  c.company790.next=now+48;
  if(!job){failedLocal852.push(c);c.company790.status='新街区・将来の道路接続・沿道補助区画の候補地を探索中';continue;}
  queueBlockProposal850(c,job,now);localProposed852=true;c.company790.status='市政での審査待ち';save();syncCivicBadge850();toast(job.extension852?'市政に道路延伸計画が届きました':'市政に新しい造成計画が届きました');break;
 }
 if(!localProposed852&&!localWaiting852&&failedLocal852.length)maybeMergeProposal850(failedLocal852[0],now);
 return localProposed852;
 }

function updateSpecialCompanies790(){
 redrawRoadWorks790();
 if(!state.clockRate||selected||!planner.hidden||(typeof civicPreview850!=='undefined'&&civicPreview850))return;
 if(!modal.hidden){
  // Civic tabs remain open while citizens / plans are read. Only survey;
  // never release land, start works, or mutate the road network here.
  if(companyHours830()&&typeof modalSec!=='undefined'&&modalSec.querySelector('.civic-tabs')&&surveyCivilProposals861(privateNow830()))refreshPlanNotice861();
  return;
 }
 for(const o of state.lots.slice())if(o.demolition790&&buildNow758()>=o.demolition790.due){const c=state.lots.find(v=>v.id===o.demolition790.by);if(c){c.company790??={};c.company790.completed=(c.company790.completed||0)+1;}removeLot790(o);refreshZones();updateUI();toast('解体工事が完了');}
 if(!companyHours830())return;
 const now=privateNow830();if(now<nextCompanyCheck790)return;nextCompanyCheck790=now+12;
 const jobs=state.roadJobs790;
 // Existing roads stay intact, and no automobile uses an unfinished gravel bed.
 for(const j of [...jobs]){
  const civil=state.lots.find(o=>o.id===j.civilId),anchor={...j.points[0],w:1,d:1};
  const paver=nearCompany790(anchor,'paving');
  if(j.phase==='earth'&&!civil){removeBlockJob790(j,'土木会社がなくなったため造成を中止');continue;}
  if(!blockStillValid790(j,civil||anchor)){removeBlockJob790(j,'現地の道路・敷地が変わったため工事を中止');continue;}
  const step=roadJobStep790(j,now,paver);
  if(j.phase==='earth'&&step==='base'){
   j.phase='base';j.start=now;j.due=now;civil.company790??={};civil.company790.completed=(civil.company790.completed||0)+1;
   toast('土木会社：路盤完成。舗装会社の着工待ち');save();continue;
  }
  if(j.phase==='pipes'&&step==='base'){j.phase='base';j.pipesDone=true;j.start=now;j.due=now;save();continue;}
  if(j.phase==='base'&&!j.pipesDone){
   j.waterId=nearCompany790(anchor,'water')?.id;j.sewerId=nearCompany790(anchor,'sewer')?.id;
   if(j.waterId||j.sewerId){j.phase='pipes';j.start=now;j.due=now+42;save();toast('上下水道会社：舗装前の配管を開始');continue;}
   if(paver)j.pipesDone=true;
  }
  if(j.phase==='base'&&step==='pave'){
   j.phase='pave';j.pavingId=paver.id;j.start=now;j.due=now+66;
   j.paintId=nearCompany790(anchor,'paint')?.id;j.electricId=nearCompany790(anchor,'electric')?.id;save();toast('舗装会社：完成した路盤の舗装を開始');continue;
  }
  if(j.phase==='pave'&&!state.lots.some(o=>o.id===j.pavingId&&companyType790(o,'paving'))){j.phase='base';delete j.pavingId;j.due=now;save();continue;}
  if(j.phase==='pave'&&step==='paint'){j.phase='paint';j.start=now;j.due=now+24;save();toast('塗装会社：区画線と仕上げ工事を開始');continue;}
  if(step==='complete'){
   const plan=j.extension852?compileExtension852(j,roads,roadEdges760(),roadSettings790):j.aligned810?compileAlignedBlock(j,roads,roadEdges760(),roadSettings790):compileBlock(j,roads,roadEdges760(),roadSettings790);
   if(!plan||!plan.parts.every(r=>free(r.x,r.z,r.w,r.d,true))){removeBlockJob790(j,'道路の接続が変わったため工事を中止');continue;}
   // Only completed paved roads are inserted into the live road graph.
   removeBlockJob790(j,null);connectRoadPlan760(plan);
   if(j.civicPlan850){const p=state.civicPlans850.find(v=>v.id===j.civicPlan850);if(p)p.completedDay=state.date;}
   for(const v of plan.nodes){const r=roads.get(key(v.x,v.z));if(!r)continue;
    if(j.waterId)r.waterPipe790=true;if(j.sewerId)r.sewerPipe790=true;if(j.electricId)r.electric790=true;
   }
   for(const id of [j.pavingId,j.waterId,j.sewerId,j.paintId,j.electricId]){const c=state.lots.find(o=>o.id===id);if(c){c.company790??={};c.company790.completed=(c.company790.completed||0)+1;}}
   refreshZones();updateUI();toast((j.extension852?'道路完成：':'街区完成：')+j.name+' '+Math.round(plan.metres)+'m');continue;
  }
 }
 // Review starts are authorized only by the mayor. Approved road plans
 // wait for business hours; old already-executing jobs keep their phases.
 for(const p of state.civicPlans850.filter(p=>p.kind==='block'&&p.status==='approved')){
  const civil=state.lots.find(o=>o.id===p.civilId&&companyType790(o,'civil'));
  if(!civil||!blockStillValid790(p.job,civil)){changeReview850(p,'invalid',now,state.date);save();syncCivicBadge850();toast('承認済み計画は現地変更により失効');continue;}
  if(p.job.reuseParcel860){
   const q=state.parcels830.find(v=>v.id===p.job.reuseParcel860),plan=p.plots[0];
   Object.assign(q,{publicType856:plan.publicType856,publicCost856:plan.publicCost856,publicFloors860:plan.publicFloors860,publicConstruction860:plan.publicConstruction860,publicLand860:plan.publicLand860,needIssue860:plan.needIssue860,civicPlan850:p.id});
   changeReview850(p,'started',now,state.date);p.completedDay=state.date;p.plotsReleased854=true;state.nextSale830=0;
   civil.company790??={};civil.company790.status='承認済み公共施設用地・着工待ち';redrawParcels830();save();syncCivicBadge850();toast('既設の土地を公共施設用地として手配');continue;
  }
  if(state.roadJobs790.some(j=>j.civilId===civil.id))continue;
  if(p.job.parcelOnly854){
   if(p.prepareDue854==null){if(state.civicPlans850.some(other=>other!==p&&other.civilId===p.civilId&&other.status==='approved'&&other.prepareDue854!=null&&!other.job?.reuseParcel860))continue;p.prepareDue854=now+24;civil.company790??={};civil.company790.status='承認済み区画の造成中';save();continue;}
   if(now<p.prepareDue854)continue;
   changeReview850(p,'started',now,state.date);p.completedDay=state.date;releaseApprovedPlots854(p);
   civil.company790??={};civil.company790.completed=(civil.company790.completed||0)+1;civil.company790.status='宅地造成完了';
   redrawParcels830();save();syncCivicBadge850();toast('宅地造成完了：'+p.plots.length+'区画を売り出しました');continue;
  }
  const job={...p.job,id:p.id,civilId:civil.id,phase:'earth',start:now,due:now+96,civicPlan850:p.id};
  state.roadJobs790.push(job);changeReview850(p,'started',now,state.date);
  civil.company790??={};civil.company790.status='造成・路盤工事';save();syncCivicBadge850();toast('土木会社：承認された造成・路盤工事を開始');break;
 }
 if(surveyCivilProposals861(now))refreshPlanNotice861();
 // Utility firms lay actual route metadata along the finished, connected street network.
 for(const c of state.lots.filter(o=>['water','sewer','electric'].some(role=>companyType790(o,role)))){
  c.company790??={};if(now<(c.company790.serviceNext||0))continue;c.company790.serviceNext=now+35;
  const role=companyRoles790[c.type].kind,comp=roadConnection(c);if(comp==null)continue;
  const prop=role==='water'?'waterPipe790':role==='sewer'?'sewerPipe790':'electric790';
  const queue=[...roads.values()].filter(r=>(!r[prop]||role==='electric'&&!r.signal790&&roadNeighbours760(r).length>=3)&&roadComponents.get(key(r.x,r.z))===comp&&Math.hypot(r.x-c.x,r.z-c.z)<=CONTRACTOR_RADIUS).sort((a,b)=>Math.hypot(a.x-c.x,a.z-c.z)-Math.hypot(b.x-c.x,b.z-c.z));
  let n=0;
  for(const r of queue.slice(0,8)){
   r[prop]=true;n++;
   if(role==='electric'){if(roadNeighbours760(r).length>=3){r.signal790=true;roadVisual(r);}else if((Math.abs(r.x*13+r.z*17)%11)<3){r.light790=true;roadVisual(r);}}
  }
  if(n){c.company790.completed=(c.company790.completed||0)+n;save();if(role==='electric')electricSig790='';}
  c.company790.status=n?'道路設備を整備中':'施工可能な設備は整備済み';
 }
 
 if(inspectedLot&&companyRoles790[inspectedLot.type]&&!$('#inspect').hidden&&document.activeElement?.tagName!=='SELECT')inspect(inspectedLot);
 redrawRoadWorks790();refreshElectricNetwork790();
}
function companyInspect790(o){
 const role=companyRoles790[o.type],c=o.company790||{};
 const job=state.roadJobs790.find(j=>[j.civilId,j.pavingId,j.waterId,j.sewerId,j.paintId,j.electricId].includes(o.id));
 const assigned=state.lots.filter(l=>l.job758&&(l.job758.paintBy790===o.id||l.job758.exteriorBy790===o.id)||l.demolition790?.by===o.id).length;
 const status=o.job758?'会社を建設中':state.civicPlans850.some(p=>p.civilId===o.id&&civicActive850(p))?'市政での審査待ち':!companyHours830()?'休業時間（8時〜17時）':job?ROAD_PHASE790[job.phase]:assigned?'担当工事 '+assigned+'件':!closeRoad(o)?'道路未接続':c.status||'受注待ち';
 return '<div style="border-top:1px solid #688;margin-top:8px;padding-top:8px"><strong>'+role.label+'</strong><br>'+role.note+'<br>施工範囲：半径20km<br>状況：'+status+'<br>完了 '+(c.completed||0)+'件'+(job?'<br>計画街区：'+job.name+([job.civilId,job.pavingId].includes(o.id)?'<br><button id="cancelBlock790" type="button">進行中の街区計画を取消</button>':''):'')+'</div>';
}
function bindCompany790(o){
 if(!companyRoles790[o.type])return;const b=$('#cancelBlock790');
 if(b)b.onclick=()=>{const j=state.roadJobs790.find(x=>x.civilId===o.id||x.pavingId===o.id);if(j)removeBlockJob790(j,'街区計画を取り消しました');inspect(o);};
}
function removeLot790(o){
 if(o.parcel830){const p=state.parcels830.find(v=>v.id===o.parcel830);if(p)p.status='withdrawn';}
 const old=lotMeshes.get(o.id);forgetLotVisual717(old);old?.removeFromParent();lotMeshes.delete(o.id);
 state.lots=state.lots.filter(v=>v!==o);if(state.lotVisitors)delete state.lotVisitors[o.id];if(state.arrivals)delete state.arrivals[o.id];
}
function startDemolition790(o){
 if(o.demolition790){toast('既に解体工事中です');return;}
 const c=nearCompany790(o,'demolition');
 if(!c||c===o){removeLot790(o);toast('撤去した');return;}
 o.demolition790={by:c.id,due:buildNow758()+48};save();inspect(o);toast('解体会社：解体工事を受注');
}
let fixtureGraph857=null,fixtureSurface857=null;
function fixtureRoadSurface857(){
 const graph=roadGraph760();if(fixtureGraph857===graph&&fixtureSurface857)return fixtureSurface857;
 fixtureGraph857=graph;const parts=[];
 const sideWidth=(r,w,one)=>w-2*metricShoulder783(w,laneWidth(r),r.side??ROAD_SIDE,one);
 const bendMap=streetCurves768().turns;
 for(const [k,r] of roads){
  const links=roadNeighbours760(r);
  if(splineNode830(r)){
   for(const [q,e] of links){const f=e[0]===k,w=e[3]||roadWidth(r),asph=sideWidth(r,w,!!e[2]);parts.push(...curveStrips857(f?r:q,f?q:r,e,w,asph,f?0:.5,f?.5:1));}
   if(links.length>=3){const w=Math.max(...links.map(([q,e])=>e[3]||roadWidth(r)));parts.push({a:r,b:r,width:w,asphalt:w});}
   continue;
  }
  for(const a of curveArms768(r,roadArms760(r))){
   const span=a.len/2,along=a.axis==='x',w=a.width;
   parts.push({a:{x:a.x-(along?span:0),z:a.z-(along?0:span)},b:{x:a.x+(along?span:0),z:a.z+(along?0:span)},width:w,asphalt:sideWidth(r,w,!!edgeDirection781(r,a))});
  }
  const bend=bendMap.get(k);if(bend)parts.push(...arcStrips857(r,bend,sideWidth(r,bend.h*2,!!bend.flow781)));
  if(!links.length){const w=roadWidth(r),along=!r.outDz,span=STEP/2;parts.push({a:{x:r.x-(along?span:0),z:r.z-(along?0:span)},b:{x:r.x+(along?span:0),z:r.z+(along?0:span)},width:w,asphalt:laneCount(r)*laneWidth(r)});}
 }
 return fixtureSurface857=streetSurface857(parts);
}
function streetLamp857(g,r,along,width,center=0){
 const surface=fixtureRoadSurface857();
 for(const off of [0,1,-1,2,-2])for(const sign of [1,-1])for(const inset of [.38,.52,.75,1.05]){
  const x=along?center+off:sign*(width/2-inset),z=along?sign*(width/2-inset):center+off;
  if(!surface.safe({x:r.x+x,z:r.z+z}))continue;
  pole(g,x,z,!along,sign);return;
 }
}
let electricSig790='',electricSurface857=null;
const electricWire790=mat(0x30383a,.86);
function refreshElectricNetwork790(){
 const edges=roadEdges766().filter(([a,b])=>a.electric790&&b.electric790),surface=fixtureRoadSurface857();
 const sig=JSON.stringify(edges.map(e=>[key(e[0].x,e[0].z),key(e[1].x,e[1].z),e[3],e[4]]));if(sig===electricSig790&&electricSurface857===surface)return;
 electricSig790=sig;electricSurface857=surface;electricNetwork790.clear();const endpoints=[];
 const pointBins=new Map(),binKey=(x,z)=>x+','+z;
 const occupied=p=>{const x=Math.floor(p.x/2),z=Math.floor(p.z/2);for(let a=x-1;a<=x+1;a++)for(let b=z-1;b<=z+1;b++)if((pointBins.get(binKey(a,b))||[]).some(q=>Math.hypot(p.x-q.x,p.z-q.z)<1.1))return true;return false;};
 const remember=q=>{const k=binKey(Math.floor(q.x/2),Math.floor(q.z/2));if(!pointBins.has(k))pointBins.set(k,[]);pointBins.get(k).push(q);};
 function connect(a,b){
  const dist=Math.hypot(a.x-b.x,a.z-b.z);if(dist<1||dist>46)return;
  for(const offset of [-.4,0,.4]){
   const ax=Math.cos(a.angle)*offset,az=-Math.sin(a.angle)*offset,bx0=Math.cos(b.angle)*offset,bz0=-Math.sin(b.angle)*offset;
   let prev=[a.x+ax,8.13,a.z+az];
   for(let i=1;i<=6;i++){const t=i/6,point=[a.x+(b.x-a.x)*t+ax*(1-t)+bx0*t,8.13-Math.min(.8,dist*.016)*Math.sin(t*Math.PI),a.z+(b.z-a.z)*t+az*(1-t)+bz0*t];beam(electricNetwork790,electricWire790,prev,point,.023);prev=point;}
  }
 }
 function run(points){
  const unique=points.filter(Boolean);
  for(const p of unique){const g=localBoxGroup(electricNetwork790,p.x,p.z,p.angle);utility(g,0,0,true);}
  for(let i=1;i<unique.length;i++)connect(unique[i-1],unique[i]);
  for(const p of [unique[0],unique.at(-1)])if(p){for(const e of endpoints)if(Math.hypot(e.x-p.x,e.z-p.z)<14)connect(e,p);endpoints.push(p);}
 }
 function place(pose,w,len){
  if(len<3)return;
  const n=Math.max(1,Math.ceil(len/32)),points=[];
  for(let i=0;i<=n;i++){
   const p=roadsidePoint857(surface,pose,w,len*i/n,.4,len-.4,1,occupied);
   if(p){const q={...p,angle:p.heading};remember(q);points.push(q);}
  }
  run(points.sort((a,b)=>a.s-b.s));
 }
 const classic=edges.filter(([a,b,f,w,m])=>!splineEdge830(a,b,[key(a.x,a.z),key(b.x,b.z),f,w,m]));
 for(const l of mergeFrontages(classic)){
  const ns=l.axis==='z';
  place((s,off)=>({x:ns?l.c+off:l.lo+s,z:ns?l.lo+s:l.c+off,heading:ns?0:Math.PI/2}),l.width,l.hi-l.lo);
 }
 for(const [a,b,f,w,m] of edges){
  const e=[key(a.x,a.z),key(b.x,b.z),f,w,m];if(!splineEdge830(a,b,e))continue;
  const len=edgeLength830(a,b,e);if(len<3)continue;place((s,off)=>curvePose830(a,b,e,s/len,off),w,len);
 }
 batch(electricNetwork790);
}
function buildingStatus758(o){
 const job=o.job758,q=siteProgress(job,jobNow830(job));
 return (job.from?'増築':'建設')+' '+job.to+'階 ・ '+constructionPhase(job,q)+' '+Math.floor(q*100)+'%'+(job.private830&&!companyHours830()?'（休工・8時再開）':'');
}
function updateBuildingGrowth758(){
 let changed=false;
 for(const o of state.lots){
  if((isShop856(o.type)||o.type==='tower')&&o.growthInit856!==true){o.growthInit856=true;o.floors??=defaultFloors[o.type]||1;if(!o.growth758&&o.floors<growthCap856(o.type))o.growth758={goal:growthCap856(o.type),ready:0};}
  if(!o.growth758||o.job758||o.floors>=o.growth758.goal)continue;
  const snapshot={...state.occupancy?.[o.id],economy856:cityLife856().economy.get(o.id)};
  const next=considerGrowth(o,snapshot,describeLot(o),roadConnection(o)!=null,state.date);
  if(!next)continue;
  o.job758={...buildingJob(privateNow830(),o.floors,next),private830:true};
  const old=lotMeshes.get(o.id);
  forgetLotVisual717(old);old?.removeFromParent();buildLot(o);changed=true;
 }
 if(changed)tripWorldDirty=true;
}

// Facility massing is keyed by the service, not randomized by lot ID.
const facilityProfiles759={
 ...Object.fromEntries(Object.entries(newPlaces790).map(([id,b])=>[id,[b.sign,b.kind,b.wall,b.color,b.kind==='hotel'?3.15:b.kind==='homecenter'?5.0:3.8]])),
 ...Object.fromEntries(Object.entries(companyRoles790).map(([id,b])=>[id,[b.label,b.kind,b.wall,b.color,4.9]])),

 bookShop776:['桜文堂','books',0xc2af90,0x294e59,3.55],
 teaShop776:['若葉茶舗','tea',0xd3cfaa,0x52704d,3.55],
 sweetsShop776:['桜餅処 こはる','sweets',0xe6d3bd,0x944b4a,3.55],
 dryShop776:['乾物 山吹','dry',0xc7b99e,0x674c3e,3.55],
 tofuShop776:['桜川とうふ店','tofu',0xcacfd0,0x416780,3.55],
 deliShop776:['おかず 小町','deli',0xe3c6ad,0xa25139,3.55],
 clothesShop776:['桜川 衣料店','clothes',0xcfd0d4,0x5c5272,3.55],
 coffeeShop776:['喫茶 雨音','coffee',0xbca38e,0x59443a,3.55],
 cityHall:['市役所','civic',0xcfcac0,0x4c6a7e,3.85],
 hospital:['桜川病院','med',0xe2e3db,0x357477,3.90],
 produceShop:['青果 みのり','produce',0xd5cbb0,0x477149,3.60],
 butcherShop:['桜川精肉店','butcher',0xe1cfbe,0xa73d45,3.55],
 fishShop:['鮮魚 さくら','fish',0xcbd5d6,0x2b6190,3.60],
 bakeryShop:['麦の香 パン店','bakery',0xd9b189,0x71402a,3.60],
 middleSchool:['中学校','school',0xe1d6bd,0x527c76,3.5],
 highSchool:['高等学校','high',0xd7b9a0,0x895c58,3.6],
 university:['大学','campus',0xc8c5b7,0x4e6472,3.85],
 cramSchool:['学習塾','academy',0xdedcce,0x445e91,3.35],
 musicSchool:['音楽教室','music',0x9b6854,0x3d4860,3.55],
 sportsSchool:['スポーツ教室','gym',0xc5d1d1,0x317e75,4.6],
 pharmacy:['薬局','pharm',0xe8e9df,0x32846b,3.6],
 postOffice:['郵便局','post',0xd9d3c7,0xb83739,3.65],
 bank:['銀行','bank',0xc1b8a2,0x404e67,3.9],
 gameShop:['ゲームショップ','games',0xc6d0d0,0x2c607f,3.55],
 arcade:['ゲームセンター','arcade',0x4d5262,0x6c427d,4.35]
};
const facilityLooks759=new Map();
const facilityTrim759=mat(0x404c51,.69,.18), facilityLight759=mat(0xe6dfcf,.86),
 facilityConcrete759=scanned('concrete_pavement',2,0xa9adab,.88,.2), facilityPaleGlass759=mat(0x68858f,.31,.29),
 facilityCourt759=mat(0x4e8275,.87), facilitySportLine759=mat(0xeae3cb,.79), facilitySky759=mat(0x4ccdd3,.35,.28),
 facilityPink759=mat(0xf27ab4,.37,.28), facilityAmber759=mat(0xf0c676,.60,.12);
function facilityLook759(id){
 if(facilityLooks759.has(id))return facilityLooks759.get(id);
 const [title,kind,wall,color,step]=facilityProfiles759[id], u=new T.Color(color);
 const shade='#'+u.getHexString(), back=new T.Color(wall).multiplyScalar(.78);
 const look={kind,step,wall:mat(wall,.87),back:mat(back,.91),color:mat(color,.70,.17),
  sign:makeLabel(title,shade,'#ffffff',512)};
 if(kind==='arcade')warmWindow(look.color,0x975cb0,.24);
 facilityLooks759.set(id,look);return look;
}
function facilityPlate759(g,m,x,y,z,w,h){
 if(Math.min(w,h)<.06)return;
 const ob=new T.Mesh(new T.PlaneGeometry(w,h),m);
 ob.position.set(x,y,z);g.add(ob);return ob;
}
function facilitySportCourt759(g,w,d,x,z,y=.205){
 if(w<6.0||d<9.0)return;
 bx(g,facilityCourt759,x,y,z,w,.056,d,false);
 const whiteLine=(a,b,W,D)=>bx(g,facilitySportLine759,x+a,y+.033,z+b,W,.007,D,false);
 for(const t of [-1,1]){whiteLine(t*w*.46,0,.075,d*.92);whiteLine(0,t*d*.46,w*.92,.075);}
 whiteLine(0,0,w*.92,.072);
 for(const t of [-1,1]){
  whiteLine(t*w*.225,0,.066,d*.92);
  bx(g,facilityTrim759,x+t*w*.46,y+.54,z,.058,1.02,.058,false);
 }
 bx(g,facilityTrim759,x,y+.79,z,w*.89,.027,.030,false);
 bx(g,facilityPaleGlass759,x,y+.515,z,w*.89,.53,.035,false);
}
function facilityGymRoof759(g,w,d,y,pal){
 if(w<4||d<4)return;
 const rise=Math.min(1.33,w*.16),half=w*.5;
 polygon(g,[[-half,y,-d/2],[-half,y,d/2],[0,y+rise,d/2],[0,y+rise,-d/2]],[[0,0],[0,d],[w/2,d],[w/2,0]],roofm(1));
 polygon(g,[[half,y,d/2],[half,y,-d/2],[0,y+rise,-d/2],[0,y+rise,d/2]],[[0,0],[0,d],[w/2,d],[w/2,0]],roofm(1));
 for(const side of [-1,1]){
  polygon(g,[[-half,y,side*(d/2-.012)],[0,y+rise,side*(d/2-.012)],[half,y,side*(d/2-.012)]],[[0,0],[.5,1],[1,0]],roofm(1));
  beam(g,pal.color,[-half,y,side*d/2],[0,y+rise,side*d/2],.10);
  beam(g,pal.color,[0,y+rise,side*d/2],[half,y,side*d/2],.10);
 }
 for(let n=1;n<=5;n++){
  const z=(n/6-.5)*d;
  beam(g,facilityPaleGlass759,[-half+.11,y+.03,z],[0,y+rise+.024,z],.065);
  beam(g,facilityPaleGlass759,[0,y+rise+.024,z],[half-.11,y+.03,z],.065);
 }
}
const marketWood776=mat(0x6b4936,.86),marketCloth776=mat(0xe3d8c7,.91),marketCeramic776=mat(0xf5ead7,.72),marketInk776=mat(0x202b2c,.85);
const bespokeMarkets776=new Set(['books','tea','sweets','dry','tofu','deli','clothes','coffee']);
function marketWindow776(face,k,x,w,pal){
 const box=(m,dx,y,z,W,H,D)=>bx(face,m,x+dx,y,z,W,H,D,false);
 const timber=(y,z=.285)=>box(marketWood776,0,y,z,w,.085,.37);
 const good=(n)=>shopGoods763[(n+6)%6];
 const round=(m,dx,y,z,W,H,D)=>mesh(cylGeo,m,face,x+dx,y,z,W,H,D,false);
 if(k==='books'||k==='dry'){
  for(let r=0;r<3;r++){
   const y=.48+r*.48;timber(y);
   for(let j=0;j<6;j++){
    const a=(j-2.5)*w*.135,h=.19+(j%3)*.044;
    box(k==='dry'?j%2?shopCream763:marketCloth776:good(j+r),a,y+.052+h/2,.25,w*.107,h,.19);
    if(k==='dry')box(marketWood776,a,y+h+.062,.252,w*.07,.025,.16);
   }
  }
  for(const side of [-1,1])box(marketWood776,w*.47*side,.96,.25,.068,1.14,.36);
 }else if(k==='tea'){
  for(let r=0;r<2;r++){let y=.64+r*.46;timber(y);
   for(let j=0;j<4;j++){const a=(j-1.5)*w*.22;round(j%2?pal.color:marketCeramic776,a,y+.19,.275,w*.165,.28,.22);round(marketInk776,a,y+.334,.275,w*.167,.032,.224);}
  }
 }else if(k==='clothes'){
  box(marketInk776,0,1.38,.26,w,.05,.05);
  for(const side of [-1,1])box(marketInk776,w*.45*side,.79,.27,.04,1.24,.09);
  for(let j=0;j<5;j++){
   const a=(j-2)*w*.17,h=.35+(j%2)*.15;
   box(good(j+1),a,1.29-h/2,.31,w*.136,h,.09);
   box(good(j+1),a,1.22,.31,w*.165,.14,.104);
  }
 }else if(k==='coffee'){
  round(marketWood776,0,.65,.30,w*.63,.065,.46);
  box(marketInk776,0,.43,.30,.06,.38,.06);
  for(const side of [-1,1]){box(pal.color,w*.40*side,.44,.30,w*.19,.08,.29);box(marketInk776,w*.40*side,.33,.30,.045,.21,.11);}
  for(const side of [-1,1])round(marketCeramic776,w*.12*side,.735,.32,.11,.10,.11);
 }else{
  box(k==='tofu'?facilityTrim759:marketWood776,0,.50,.27,w,.55,.43);
  box(k==='tofu'?facilityPaleGlass759:marketCeramic776,0,.797,.29,w*.96,.064,.40);
  for(let j=0;j<4;j++){
   const a=(j-1.5)*w*.226;
   box(k==='tofu'?marketCeramic776:k==='deli'?marketInk776:good(j+1),a,.867,.31,w*.183,.075,.217);
   if(k==='deli')for(let n=-1;n<=1;n++)box(good(j+n+1),a+n*w*.041,.926,.324,w*.038,.058,.095);
  }
  if(k!=='tofu')box(facilityPaleGlass759,0,.98,.127,w*.98,.31,.037);
 }
}
const shopTimber763=mat(0x886447,.88),shopCream763=mat(0xeedcaa,.83),
 shopGoods763=[0x51954a,0xef8c3f,0xc75045,0xf3cf68,0x8cadbc,0x526c7e].map(c=>mat(c,.81)),
 medicalWhite763=mat(0xeeeae1,.71),medicalGlaze763=mat(0x81b6b8,.36,.19);
function marketFacade763(face,len,step,pal){
 const k=pal.kind,span=Math.min(len*.87,12.8),segments=Math.max(5,Math.floor(span/.46)),stripe=span/segments;
 if(bespokeMarkets776.has(k)){
  if(['tea','sweets','dry','tofu','deli'].includes(k)){
   for(const side of [-1,1])for(let j=0;j<3;j++)bx(face,(j+1)%3===0?marketCloth776:pal.color,side*span*(.18+j*.09),step-.96,.215,span*.081,.30,.037,false);
   bx(face,marketWood776,0,step-.80,.219,span*.85,.050,.066,false);
  }else{
   bx(face,k==='books'?marketWood776:pal.color,0,step-.71,.23,span,.117,.34,false);
   if(k==='coffee')bx(face,marketCloth776,0,step-.79,.370,span,.11,.050,false);
  }
  for(const side of [-1,1])marketWindow776(face,k,side*span*.33,Math.min(1.48,span*.245),pal);
  return;
 }
 // The little awning projects beyond the glass, but never beyond the shop's plot.
 for(let i=0;i<segments;i++){
  const v=bx(face,i%2?shopCream763:pal.color,(i+.5-segments/2)*stripe,step-.70,.188,stripe,.045,.36,false);
  v.rotation.x=.22;
  bx(face,i%2?shopCream763:pal.color,(i+.5-segments/2)*stripe,step-.80,.356,stripe,.19,.039,false);
 }
 for(const side of [-1,1]){
  const x=side*span*.34;
  if(k==='produce'){
   const w=Math.min(1.35,span*.24);
   bx(face,shopTimber763,x,.44,.37,w,.42,.63,false);
   for(let j=0;j<6;j++)bx(face,shopGoods763[(j+3*side+6)%4],x+(j%3-1)*w*.285,.71,.23+Math.floor(j/3)*.25,w*.23,.15,.2,false);
  }else if(k==='fish'){
   bx(face,facilityTrim759,x,.49,.28,span*.24,.42,.48,false);
   bx(face,shopGoods763[4],x,.72,.29,span*.22,.045,.42,false);
   for(let j=-1;j<=1;j++)bx(face,shopGoods763[5],x+j*span*.055,.757,.28,span*.043,.045,.18,false);
  }else if(k==='butcher'){
   bx(face,facilityLight759,x,.54,.23,span*.24,.60,.36,false);
   bx(face,shopGoods763[2],x,.79,.30,span*.205,.08,.25,false);
   bx(face,facilityPaleGlass759,x,.94,.275,span*.237,.25,.34,false);
  }else{
   bx(face,shopTimber763,x,.54,.23,span*.21,.50,.29,false);
   for(let j=-1;j<=1;j++)bx(face,shopGoods763[3],x+j*span*.052,.83,.31,span*.042,.12,.18,false);
  }
 }
}
function facilityEnvelope759(root,o,w,d,floors,pal){
 const {kind,step}=pal, H=step*floors;
 bx(root,facilityConcrete759,0,.225,0,w+.13,.27,d+.13);
 bx(root,pal.wall,0,H*.5+.23,0,w-.045,H,d-.045);
 for(const [r,x,z,len,front] of [[0,0,d/2,w,true],[Math.PI,0,-d/2,w,false],[Math.PI/2,w/2,0,d,false],[-Math.PI/2,-w/2,0,d,false]]){
  const face=localBoxGroup(root,x,z,r), market=marketShops763.has(o.type),art=['bank','campus','med'].includes(kind), hasGlass=market||['academy','games','pharm','post','bank','arcade','med','supermarket','salon','laundry','familyrestaurant','clinic','hotel'].includes(kind);
  const tall=kind==='gym'||kind==='high', narrow=kind==='music';
  const bays=Math.max(1,Math.min(14,Math.floor(len/(narrow?2.7:art?3.8:2.95)))), bay=len/bays, width=Math.min(2.75,bay*(art?.67:hasGlass?.85:.76));
  for(let f=0,limit=Math.min(floors,11);f<limit;f++){
   const pitch=H/limit,y=.23+pitch*f, ground=f===0, last=f===limit-1;
   if(art||tall||kind==='school')bx(face,pal.color,0,y+.295,.028,len-.06,.20,.088,false);
   else if(ground||last)bx(face,pal.color,0,y+pitch-.29,.024,len-.06,.31,.103,false);
   for(let i=0;i<bays;i++){
    const xx=(i+.5-bays*.5)*bay,door=front&&ground&&i===Math.floor(bays*.5);
    const ww=door?Math.min(2.3,width):narrow?width*.62:width,wh=door?Math.min(2.44,pitch-.62):
     ground&&hasGlass&&front?Math.min(2.42,pitch-.87):narrow?Math.min(.85,pitch*.31):tall?Math.min(1.24,pitch*.34):Math.min(1.69,pitch*.46);
    const cy=y+(door?wh/2-.06:ground&&hasGlass&&front?wh/2+.45:tall?pitch*.64:pitch*.57);
    bx(face,facilityTrim759,xx,cy,.035,ww+.085,wh+.085,.08,false);
    const pane=blockPane[(o.id+i*3+f)%4];
    for(let j=-1;j<=1;j++)bx(face,pane,xx+ww*.333*j,cy,.084,ww*.303,wh-.045,.034,false);
    if(!door&&!narrow&&(kind!=='arcade'||!front))bx(face,facilityLight759,xx,cy-wh*.5-.033,.059,ww+.09,.067,.135,false);
    if(art&&i<bays-1)bx(face,facilityLight759,xx+bay*.5,y+pitch*.49,.081,Math.min(.26,bay*.13),pitch*.95,.18,false);
    if(door){
     face.userData.realEntrance720={x:xx,w:ww};
     bx(face,facilityConcrete759,xx,.286,.113,ww+.34,.13,.225);
     bx(face,facilityLight759,xx,cy+wh*.5+.11,.123,ww+.33,.112,.35);
    }
   }
  }
  if(front&&len>=4){
   const top=y=>Math.min(H+.142,y), signY=['school','high','campus'].includes(kind)?H+.13:top(step-.16);
   const signW=Math.min(len*.70,kind==='arcade'||kind==='games'?6.4:kind==='campus'?5.6:4.5);
   bx(face,pal.color,0,signY,.079,signW+.30,.69,.18);
   facilityPlate759(face,pal.sign,0,signY,.181,signW,.57);
   if(market)marketFacade763(face,len,step,pal);
   if(kind==='med'){
    const at=-Math.min(len*.36,6);
    bx(face,pal.color,at,step-.17,.155,1.18,1.18,.19,false);
    bx(face,medicalWhite763,at,step-.17,.263,.24,.83,.065,false);
    bx(face,medicalWhite763,at,step-.17,.272,.83,.24,.065,false);
   }else if(kind==='pharm'){
    const u=-len*.36;
    bx(face,facilityLight759,u,step-.17,.153,.22,.87,.106,false);
    bx(face,facilityLight759,u,step-.17,.164,.87,.22,.104,false);
   }else if(kind==='post'){
    const u=-len*.34;
    bx(face,pal.color,u,.85,.134,.48,1.11,.30);
    bx(face,facilityTrim759,u,1.09,.292,.34,.060,.039,false);
    bx(face,facilityLight759,u,1.316,.294,.22,.105,.040,false);
   }else if(kind==='bank'){
    const u=-len*.34;
    bx(face,facilityTrim759,u,1.27,.13,.83,1.84,.34);
    bx(face,facilityPaleGlass759,u,1.53,.312,.61,.37,.040,false);
    bx(face,facilityLight759,u,1.12,.318,.56,.16,.061,false);
   }else if(kind==='games'||kind==='arcade'){
    const u=-len*.33;
    for(const j of [-1,0,1])bx(face,j===0?facilitySky759:facilityPink759,u+j*.35,step-.86,.174,.21,.28,.069,false);
    if(kind==='arcade')for(const edge of [-1,1]){
     bx(face,edge===1?facilityPink759:facilitySky759,len*.45*edge,H*.53,.127,.15,H*.84,.099,false);
     bx(face,facilityAmber759,len*.42*edge,step+.04,.120,.072,.89,.095,false);
    }
   }else if(kind==='music'){
    const u=len*.35;
    for(let j=0;j<5;j++)bx(face,facilityAmber759,u+j*.064,step-.91+.057*j,.086,.034,.22+.063*j,.105,false);
   }
  }
  batch(face);
 }
 bx(root,roofMembrane,0,H+.25,0,w+.045,.13,d+.045);
 for(const q of [-1,1]){
  bx(root,pal.back,q*(w*.5-.057),H+.414,0,.115,.32,d);
  bx(root,pal.back,0,H+.414,q*(d*.5-.057),w,.32,.115);
 }
 const roofW=Math.max(.7,Math.min(w*.19,2.2)),roofD=Math.max(.56,Math.min(d*.21,2.65));
 bx(root,pal.back,w*.23,H+.60,-d*.23,roofW,.68,roofD);
 bx(root,facilityLight759,w*.23,H+1.0,-d*.23,roofW+.15,.13,roofD+.15);
 for(let j=0;j<Math.min(3,Math.floor(w/3));j++){
  bx(root,facilityTrim759,-w*.28+j*1.02,H+.44,-d*.24,.76,.25,.57);
  bx(root,facilityLight759,-w*.28+j*1.02,H+.582,-d*.24,.71,.041,.52,false);
 }
}
const civicFlagWhite759=mat(0xf4efe5,.73),civicFlagRed759=mat(0xb63341,.74);
civicFlagWhite759.side=civicFlagRed759.side=T.DoubleSide;
function civicCityHall759(g,o,w,d,floors,pal){
 const hallW=w*.89,hallD=d*.65,hallZ=-d*.125,pitch=pal.step,front=hallZ+hallD/2;
 const hall=localBoxGroup(g,0,hallZ,0);
 facilityEnvelope759(hall,o,hallW,hallD,floors,pal);
 // Set back the main volume to make a visible entrance plaza and flag court.
 bx(g,facilityConcrete759,0,.201,d*.335,w*.91,.051,d*.248,false);
 bx(g,pal.back,0,.27,front+d*.11,w*.62,.149,d*.198,false);
 bx(g,facilityPaleGlass759,0,pitch*1.51,front+.088,hallW*.377,pitch*2.99,.21,false);
 for(const i of [-2,-1,0,1,2])bx(g,facilityLight759,i*hallW*.077,pitch*1.51,front+.24,.22,pitch*2.99,.22,false);
 for(let f=1;f<=3;f++)bx(g,facilityTrim759,0,pitch*f,front+.21,hallW*.378,.11,.15,false);
 const canopyDepth=Math.min(2.9,d*.12);
 bx(g,pal.color,0,pitch+.025,front+canopyDepth*.47,hallW*.65,.34,canopyDepth);
 bx(g,facilityLight759,0,pitch+.224,front+canopyDepth*.47,hallW*.66,.107,canopyDepth+.13,false);
 for(const i of [-2,-1,1,2])bx(g,facilityLight759,i*hallW*.133,pitch*.52,front+canopyDepth*.83,.28,pitch*.97,.38);
 bx(g,pal.color,0,pitch+.72,front+.245,5.8,.82,.18,false);
 facilityPlate759(g,pal.sign,0,pitch+.72,front+.35,5.49,.68);
 // Steps and a shallow barrier-free apron both lead to the entrance.
 for(let k=0;k<3;k++)bx(g,facilityConcrete759,-hallW*.095,.28+.11*k,front+1.48-.42*k,hallW*.32,.13,.48,false);
 bx(g,pal.back,hallW*.165,.273,front+1.82,Math.min(2.5,w*.14),.11,3.51,false);
 const plazaZ=d*.392,flagX=-w*.345,flagY=6.65;
 bx(g,facilityConcrete759,flagX,.24,plazaZ,.91,.18,.91,false);
 bx(g,facilityTrim759,flagX,flagY*.52,plazaZ,.09,flagY,.09);
 polygon(g,[[flagX+.06,flagY,plazaZ],[flagX+1.75,flagY-.18,plazaZ+.11],[flagX+1.75,flagY-1.2,plazaZ+.11],[flagX+.06,flagY-1.04,plazaZ]],[[0,1],[1,1],[1,0],[0,0]],civicFlagWhite759);
 for(const z of [plazaZ+.066,plazaZ+.041]){
  const pts=[[flagX+.903,flagY-.60,z]];
  for(let j=0;j<=12;j++){const a=j*Math.PI/6;pts.push([flagX+.903+Math.cos(a)*.23,flagY-.60+Math.sin(a)*.23,z]);}
  for(let j=1;j<=12;j++)polygon(g,[pts[0],pts[j],pts[j+1]],[[0,0],[0,1],[1,1]],civicFlagRed759);
 }
 const y=pitch*floors;
 bx(g,pal.color,w*.26,y+.78,-d*.28,w*.17,.96,d*.14);
 bx(g,facilityLight759,w*.26,y+1.31,-d*.28,w*.19,.13,d*.16,false);
 for(let j=0;j<4;j++)bx(g,facilityPaleGlass759,w*.13-j*1.03,y+.47,-d*.25,.89,.15,1.8,false);
}
function hospitalBuilding763(root,o,w,d,floors,pal){
 if(w<13||d<12){facilityEnvelope759(root,o,w,d,floors,pal);return;}
 const bw=w*.87,bd=d*.74,z=-d*.105,H=pal.step*floors;
 const main=localBoxGroup(root,0,z,0);facilityEnvelope759(main,o,bw,bd,floors,pal);
 const front=z+bd/2, canopy=Math.min(3.8,d*.17),line=Math.min(bw*.60,16);
 bx(root,facilityConcrete759,0,.16,front+canopy*.49,line+.82,.16,canopy,false);
 bx(root,medicalGlaze763,0,1.46,front+.205,line*.82,2.74,.19,false);
 for(let j=-2;j<=2;j++)bx(root,facilityTrim759,j*line*.18,1.47,front+.31,.09,2.72,.095,false);
 bx(root,medicalWhite763,0,3.09,front+canopy*.50,line,.20,canopy);
 for(const k of [-1,1])bx(root,pal.color,k*line*.46,1.53,front+canopy*.90,.18,3.02,.18);
 bx(root,pal.back,bw*.21,H+.48,-d*.18,bw*.39,.47,bd*.29);
 for(let i=-1;i<=1;i++)bx(root,medicalGlaze763,bw*.21+i*bw*.095,H+.73,-d*.18,bw*.081,.10,bd*.20,false);
}
function neighborhoodBuilding790(g,o,w,d,floors,pal){
 const kind=pal.kind,H=pal.step*floors;
 if(kind==='hotel'&&w>=10&&d>=12){
  const plinth=localBoxGroup(g,0,0,0);facilityEnvelope759(plinth,o,w,d,1,pal);
  if(floors>1){const tower=localBoxGroup(g,0,-d*.064,0);tower.position.y=pal.step;facilityEnvelope759(tower,o,w*.79,d*.82,floors-1,pal);}
  const front=d/2-.12,canopy=Math.min(2.5,d*.13);
  bx(g,facilityTrim759,0,3.05,front+canopy*.25,w*.54,.21,canopy);
  for(const k of [-1,1])bx(g,facilityLight759,k*w*.23,1.55,front+canopy*.58,.19,2.95,.19);
  facilityPlate759(g,pal.sign,0,3.40,front+.15,Math.min(w*.6,8),.7);
  return;
 }
 if(kind==='clinic'){hospitalBuilding763(g,o,w,d,floors,pal);return;}
 const industrial=!!companyRoles790[o.type]||kind==='repair'||kind==='homecenter',broad=kind==='supermarket'||kind==='familyrestaurant'||kind==='homecenter';
 facilityEnvelope759(g,o,w,d,floors,pal);
 const front=d/2+.015;
 if(industrial){
  const bay=Math.max(2.7,Math.min(4.8,w/3.3)),height=Math.min(H-.75,3.6);
  for(let i=0;i<Math.max(1,Math.min(4,Math.floor(w/(bay+.45))));i++){
   const count=Math.max(1,Math.min(4,Math.floor(w/(bay+.45)))),x=(i+.5-count/2)*(bay+.45);
   bx(g,facilityTrim759,x,height/2+.22,front+.035,bay,height,.13);
   bx(g,pal.back,x,height*.49+.22,front+.113,bay-.18,height-.14,.055,false);
   for(let y=.38;y<height;y+=.24)bx(g,facilityLight759,x,y,front+.148,bay-.23,.035,.025,false);
  }
  bx(g,pal.color,0,H-.38,front+.16,Math.min(w*.84,15),.55,.20);
  facilityPlate759(g,pal.sign,0,H-.38,front+.275,Math.min(w*.8,14.7),.48);
 }else if(broad){
  const aw=Math.min(w*.92,22);
  bx(g,pal.color,0,3.02,front+.18,aw,.26,.59);
  for(const x of [-aw*.46,aw*.46])bx(g,facilityLight759,x,1.60,front+.35,.16,2.95,.16);
  bx(g,facilityPaleGlass759,0,1.52,front+.11,aw*.7,2.32,.055,false);
  for(let j=-2;j<=2;j++)bx(g,facilityTrim759,j*aw*.14,1.52,front+.175,.075,2.34,.07,false);
  if(kind==='familyrestaurant')for(let i=-2;i<=2;i++)bx(g,shopTimber763,i*aw*.14,.86,front+.22,aw*.10,.09,.22,false);
  if(kind==='supermarket')for(let j=-2;j<=2;j++)bx(g,facilityAmber759,j*aw*.12,.75,front+.20,aw*.09,.27,.10,false);
 }else if(kind==='salon'){
  const x=-w*.37;
  bx(g,facilityTrim759,x,1.63,front+.30,.26,1.25,.27,false);
  for(let i=0;i<6;i++)bx(g,i%2?facilityPink759:facilityLight759,x,1.13+i*.185,front+.46,.27,.17,.035,false).rotation.z=.35;
  bx(g,pal.color,0,2.85,front+.21,w*.86,.22,.62);
 }else if(kind==='laundry'){
  for(const x of [-w*.34,-w*.20,w*.20,w*.34]){
   bx(g,facilityLight759,x,.88,front+.10,Math.min(1.1,w*.13),1.24,.15,false);
   mesh(ballGeo,facilityTrim759,g,x,.86,front+.22,.56,.56,.095,false);
   mesh(ballGeo,facilitySky759,g,x,.86,front+.29,.43,.43,.058,false);
  }
  bx(g,pal.color,0,2.95,front+.22,w*.86,.23,.68);
 }
 if(industrial||kind==='supermarket')for(let j=-1;j<=1;j++){
  bx(g,facilityTrim759,j*w*.22,H+.53,-d*.16,Math.min(1.8,w*.15),.48,Math.min(2.6,d*.19),false);
  bx(g,facilityLight759,j*w*.22,H+.80,-d*.16,Math.min(1.67,w*.14),.075,Math.min(2.45,d*.17),false);
 }
}
function facilityBuilding759(parent,o,w,d,x,z,yaw,floors){
 const pal=facilityLook759(o.type),kind=pal.kind, g=localBoxGroup(parent,x,z,yaw);
 // Trim any exterior fittings inside the painted building rectangle.
 w-=.72;d-=.76;
 const body=localBoxGroup(g,0,0,0);
 g.name='facility-art:'+o.type;g.userData.facilityArt759=o.type;
 const education=['school','high','campus'].includes(kind);
 if(newPlaces790[o.type]||companyRoles790[o.type])neighborhoodBuilding790(g,o,w,d,floors,pal);
 else if(kind==='civic')civicCityHall759(g,o,w,d,floors,pal);
 else if(kind==='med')hospitalBuilding763(g,o,w,d,floors,pal);
 else if(education&&w>=14&&d>=15){
  const buildingDepth=d*(kind==='campus'?.74:.61),frontZ=(d-buildingDepth)*.5;
  const sideW=w*(kind==='campus'?.35:kind==='high'?.30:.26),nextW=w-sideW-.24;
  const wing=localBoxGroup(body,-w/2+nextW*.5,frontZ,0),annex=localBoxGroup(body,w/2-sideW*.5,-d*.055,0);
  facilityEnvelope759(wing,o,nextW,buildingDepth,floors,pal);
  const annD=d*(kind==='school'?.79:.87),levels=Math.max(1,kind==='campus'?floors-1:Math.min(2,floors));
  facilityEnvelope759(annex,o,sideW,annD,levels,pal);
  if(kind==='high')facilityGymRoof759(annex,sideW,annD,pal.step*levels+.55,pal);
  if(kind==='campus'){
   const h=pal.step*floors;
   bx(wing,pal.back,0,h+.67,0,nextW*.67,.75,buildingDepth*.68);
   const gallery=bx(wing,facilityPaleGlass759,0,h+1.14,0,nextW*.57,.24,buildingDepth*.57,false);
   gallery.rotation.z=.08;
  }else{
   const cw=w-sideW-1.0,cd=d-buildingDepth-.38;
   facilitySportCourt759(g,cw,cd,-sideW*.5,-d*.5+cd*.5+.12);
  }
 }else{
  facilityEnvelope759(body,o,w,d,floors,pal);
  if(kind==='gym')facilityGymRoof759(body,w,d,pal.step*floors+.55,pal);
  if(kind==='arcade'){
   const h=pal.step*floors;
   bx(body,pal.color,w*.19,h+.625,d*.205,w*.31,.52,d*.40);
   bx(body,facilityPink759,w*.19,h+.9,d*.38,w*.30,.09,.14,false);
   bx(body,facilitySky759,w*.31,h+.922,d*.17,.087,.076,d*.39,false);
  }
 }
 fixtureAnchor(parent,g,0,2.36,Math.max(.2,d*.40),kind==='arcade'?9:6,kind==='arcade'?0xa99cdd:0xf4e2c1);
 batch(g);
 return g;
}


// Affordable geometry for residential supertalls: articulated podiums,
// occupied balcony bands, stepped crowns, and textured repeating floors.
const estateStone759=mat(0xbdc9bb,.83),estateFrame759=mat(0x626e68,.64,.16),
 tallWarm759=mat(0xb3a292,.70),tallCool759=mat(0x819599,.55,.19);
function tallHome759(root,o,w,d,floors,cx,cz,rot){
 const g=localBoxGroup(root,cx,cz,rot),superTall=o.type==='superMansion',ex=exterior757(o),h=floors*3.1;
 g.name=superTall?'超高層住宅':'高層住宅';
 g.userData.housingStyle759=o.type;
 const podiumFloors=Math.min(floors,superTall?4:3),podium=podiumFloors*3.1;
 masterBlock(g,o,w,d,podiumFloors,0,0,0,superTall?'gray':'brick');
 if(floors<=podiumFloors)return;
 const hh=h-podium,W=w*(superTall?.78:.87),D=d*(superTall?.77:.91);
 const tops=superTall&&floors>=30?[{n:.52,x:0,z:0,w:W,d:D},{n:.32,x:W*.018,z:-D*.028,w:W*.87,d:D*.86},{n:.16,x:W*.067,z:-D*.060,w:W*.68,d:D*.73}]:[{n:1,x:0,z:0,w:W,d:D}];
 const paint=stackedMaterial751('home',ex),edge=ex==='brick'?blockStone:superTall?tallCool759:tallWarm759;
 let bottom=podium;
 for(const [index,seg] of tops.entries()){
  const sw=seg.w,sd=seg.d,rise=index===tops.length-1?h-bottom:hh*seg.n;
  const b=localBoxGroup(g,seg.x,seg.z,0);b.position.y=bottom;
  bx(b,blockJoint,0,rise*.50,0,sw-.19,rise,sd-.19,false);
  for(const [theta,x,z,span] of [[0,0,sd/2,sw],[Math.PI,0,-sd/2,sw],[Math.PI/2,sw/2,0,sd],[-Math.PI/2,-sw/2,0,sd]]){
   const f=localBoxGroup(b,x,z,theta),geo=new T.PlaneGeometry(span,rise),uv=geo.attributes.uv;
   for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*Math.max(2,Math.round(span/2.96)),uv.getY(i)*Math.max(1,rise/3.1));
   const panel=new T.Mesh(geo,paint);panel.position.y=rise*.5;panel.castShadow=true;panel.receiveShadow=true;f.add(panel);
   for(let i=0;i<=(superTall?4:3);i++)bx(f,edge,(i/(superTall?4:3)-.5)*(span-.34),rise*.5,.155,superTall?.22:.35,rise,.32,false);
   const stride=(superTall?6:4)*3.1;
   for(let y=.37;y<rise;y+=stride)bx(f,edge,0,y,.18,span+.16,superTall?.28:.22,.41,false);
   batch(f);
  }
  bx(b,roofMembrane,0,rise+.07,0,sw,.18,sd,false);
  if(index+1<tops.length&&sw>6&&sd>6){
   terraceDeck640(b,sw,sd,rise+.07,edge,o.id+index);
   for(let n=0;n<3;n++){
    const x=(n-1)*sw*.21,z=sd*.40;
    bx(b,terrace640,x,rise+.25,z,1.25,.31,.68,false);
    const leaf=hedge(b,x,z,.43,.38,.25);leaf.position.y=rise+.42;
   }
  }else{
   blockRoof(b,sw,sd,rise+.15,edge,o.id);
   if(superTall&&floors>=30){
    bx(b,edge,-sw*.12,rise+1.15,0,Math.min(4,sw*.25),1.88,Math.min(3.76,sd*.31));
    bx(b,exteriorBalconyGlass757,-sw*.12,rise+2.23,0,Math.min(4.2,sw*.28),.28,Math.min(1.75,sd*.26),false);
   }
  }
  bottom+=rise;batch(b);
 }
}

const undergroundRamp760=mat(0x282d32,.95),undergroundVoid760=mat(0x101418,.98),
 undergroundBand760=mat(0x234a65,.69,.15),undergroundYellow760=mat(0xd7a841,.76),undergroundLamp760=mat(0xdedac2,.48);
const undergroundSign760=makeLabel('P  地下駐車場','#214a66','#ffffff',384);
function roadRects760(o,legacy=false){
 const out=[];
 for(const r of roads.values()){
  const b=roadBounds(r);
  // Keep the actual road node coordinates and only inspect nearby surfaces.
  if(Math.abs(b.x-o.x)>(b.w+o.w)/2+3||Math.abs(b.z-o.z)>(b.d+o.d)/2+3)continue;
  out.push({...r,parkingRoadXP760:b.x,parkingRoadZP760:b.z,parkingRoadW:b.w,parkingRoadD:b.d,...(legacy?{}:{parkingFaces767:parkingFaces767(r)})});
 }
 return out;
}
const clearUnderground760=(o,r)=>!state.lots.some(v=>v!==o&&v.id!==o.id&&intersects(r.x,r.z,r.w,r.d,v))&&![...walkMap759.values()].some(t=>intersects(r.x,r.z,r.w,r.d,walkBounds(t)));
function installResidentialBasement875(o,forecastFloors,newBuild=false){
 if(!multiHome(o.type)||!validLayout(o.layout,o.w,o.d))return;
 const roadsHere=roadRects760(o).map(r=>({...r,edge:roadWidth(r)})),clear=r=>clearUnderground760(o,r);
 const result=planResidentialBasement875(o,o.layout,{roads:roadsHere,clear,newBuild,
  capacityFor:p=>housingPeople759({...o,floors:forecastFloors,layout:p},'home',useCounts(p).B,0).residentCapacity,
  measureSurface:p=>lotAccess(o,surfaceLayout875(p),roadsHere,parkingSpots(p),p.bayMarks?.some(b=>Number.isInteger(b.entry760))?{blockers:parkingBlockers767(p,o.x,o.z,o)}:{}).bays.length});
 if(!result)return;
 const {layout,...summary}=result;
 o.parkingPlan875={...summary,floors:forecastFloors};
 if(layout!==o.layout)o.layout=layout;
}
function getUndergroundGate760(o,streets,legacy=false){
 return undergroundGate(o,streets||roadRects760(o,legacy),r=>clearUnderground760(o,r),legacy);
}
function undergroundRoadFacing760(o,legacy=false){
 if(Number.isFinite(o.facing769))return o.facing769;
 const dock=getUndergroundGate760(o,null,legacy);if(dock)return dock.yaw;
 let best=Infinity,angle=0;
 for(const r of roads.values()){
  const dx=r.x-o.x,dz=r.z-o.z;
  const dis=Math.hypot(Math.max(0,Math.abs(dx)-o.w/2),Math.max(0,Math.abs(dz)-o.d/2));
  if(dis>=best)continue;
  best=dis;
  angle=Math.abs(dx)/o.w>Math.abs(dz)/o.d?(dx<0?-Math.PI/2:Math.PI/2):(dz<0?Math.PI:0);
 }
 return angle;
}
function undergroundParkingVisual760(o,g,p){
 const yaw=undergroundRoadFacing760(o),turn=Math.abs(Math.sin(yaw))>.5;
 const w=turn?p.d:p.w,d=turn?p.w:p.d;
 const portal=localBoxGroup(g,0,0,yaw);
 portal.name='地下駐車場・入口';
 portal.userData.undergroundEntrance760=true;
 // Landscaping remains at grade; no surface stalls or above-ground storeys.
 bx(portal,o.hostEntrance870?facilityConcrete759:grassy,0,.096,0,w,.095,d,false);
 if(w<3||d<4)return;
 const fw=Math.min(6.4,w-.36),lip=d*.5-.04,mouth=lip-Math.min(d*.16,1.54);
 const tail=mouth-Math.min(d*.65,7.9),run=mouth-tail,h=2.68,edge=fw*.5;
 const rise=.25,highY=.16+rise,lowY=.156;
 bx(portal,facilityConcrete759,0,.103,(lip+tail)/2,Math.min(fw+1.32,w-.08),.094,lip-tail,false);
 const ramp=bx(portal,undergroundRamp760,0,(highY+lowY)*.5,(mouth+tail)*.5,fw,.026,Math.hypot(run,rise),false);
 ramp.rotation.x=-Math.atan2(highY-lowY,run);
 const apron=bx(portal,asphalt,0,(.159+highY)*.5,(mouth+lip)*.5,fw,.027,Math.hypot(lip-mouth,highY-.159),false);
 apron.rotation.x=Math.atan2(highY-.159,lip-mouth);
 bx(portal,undergroundVoid760,0,h*.49,tail,fw-.04,h-.09,.12,false);
 bx(portal,facilityConcrete759,0,h+.15,(mouth+tail)*.5,fw+.26,.33,run+.19);
 bx(portal,undergroundBand760,0,h+.15,mouth+.115,fw+.08,.42,.15,false);
 facilityPlate759(portal,undergroundSign760,0,h+.155,mouth+.198,Math.min(fw*.7,4.0),.35);
 for(const side of [-1,1]){
  const x=side*(edge-.095);
  bx(portal,facilityConcrete759,x,(h+.16)*.5,(mouth+tail)*.5,.19,h-.16,run+.075);
  bx(portal,facilityLight759,x,h*.49,mouth+.025,.27,h-.04,.18);
  for(let i=0;i<4;i++)bx(portal,undergroundYellow760,x,.46+i*.208,mouth+.126,.24,.098,.036,false);
  for(let j=1;j<=3;j++){
   const z=mouth-run*j*.25,y=highY-rise*j*.25+.019;
   const line=bx(portal,white,side*edge*.72,y,z,.072,.009,run*.16,false);
   line.rotation.x=ramp.rotation.x;
  }
 }
 bx(portal,undergroundLamp760,0,h-.015,mouth-.42,Math.min(1.24,fw*.34),.05,.23,false);
 const forward=(mouth+lip)*.5,span=Math.min(.42,(lip-mouth)*.45);
 if(span>.18&&fw>=3.8){
  for(const side of [-1,1]){
   const x=side*edge*.38;
   beam(portal,white,[x,.05+(.159+highY)*.5,forward-span],[x,.025+(.159+highY)*.5,forward+span],.085);
   const head=forward+span*side;
   for(const dx of [-.19,.19])beam(portal,white,[x,.04+(.159+highY)*.5,head],[x+dx,.04+(.159+highY)*.5,head-span*.76*side],.075);
  }
 }
 batch(portal);
}
let playground774;
function parkSystem774(){return playground774??=createParkPlay({T,mat,bx,mesh,ballGeo,cylGeo,beam,batch});}
function hostEntryVisual778(o,g,p){
 const e=entryProxy(o,p);if(!e)return;
 const host=new T.Group();host.position.set(e.x-o.x,0,e.z-o.z);
 host.name='建物下の地下駐車場入口';g.add(host);
 undergroundParkingVisual760({...e,hostEntrance870:true},host,{w:ENTRY778,d:ENTRY778});
}
let themeRender784;
let architectureRenderer840;
const architectureLabels840=new Map();
const facadeMaterial877Cache=new Map(),roofMaterial877Cache=new Map(),glassMaterial877Cache=new Map();
function facadeMaterial877(c,kind){
 const k=c+':'+kind;if(facadeMaterial877Cache.has(k))return facadeMaterial877Cache.get(k);
 const m=kind==='residential'?scannedSurface(mat(c,.87),'concrete_panels',2.1,.52,0):kind==='roof'?scannedSurface(mat(c,.92),'concrete',2.5,.47,0):scannedSurface(mat(c,.90),kind==='commercial'?'concrete_wall_001':'concrete_panels',kind==='commercial'?3.1:2.7,.54,.15);
 facadeMaterial877Cache.set(k,m);return m;
}
function roofMaterial877(c,kind){
 const k=c+':'+kind;if(roofMaterial877Cache.has(k))return roofMaterial877Cache.get(k);
 const col=new T.Color(c).lerp(new T.Color(0xd2d5d4),.26);
 const m=kind==='tile'?scanned('grey_roof_tiles',1,col,.87,.44):customMat('japanese-metal-roof',1,col,.67,.42);
 m.side=T.DoubleSide;roofMaterial877Cache.set(k,m);return m;
}
function glassMaterial877(c){
 if(glassMaterial877Cache.has(c))return glassMaterial877Cache.get(c);
 const m=reflectMaterial610(new T.MeshPhysicalMaterial({color:c,roughness:.16,metalness:.29,clearcoat:.85,clearcoatRoughness:.13,envMapIntensity:1.39}),.23);
 glassMaterial877Cache.set(c,m);return m;
}
function freshRenderer840(){
 return architectureRenderer840??=createArchitecture840(T,{boxGeometry:boxGeo,labelFor:type=>{if(!defs[type])return null;if(!architectureLabels840.has(type))architectureLabels840.set(type,makeLabel(defs[type][0],type==='parkingGarage'?'#315c75':'#354e52'));return architectureLabels840.get(type);},lightWindow:warmWindow,facadeMaterial:facadeMaterial877,roofMaterial:roofMaterial877,glassMaterial:glassMaterial877});
}
function drawFreshLot840(g,o,p,b,rects,width,depth,frontX,frontZ,angle,floors){
 const render=freshRenderer840();
 if(b.rectangular)return render(g,o,width,depth,frontX,frontZ,angle,floors);
 // Use the exact grid decomposition; each wing stays within the B cells.
 const turned=Math.abs(Math.sin(angle))>.5;
 for(const r of rects)render(g,o,turned?r.d:r.w,turned?r.w:r.d,r.x+r.w/2-p.w/2,r.z+r.d/2-p.d/2,angle,floors);
}
function garageFresh840(o,g,p){
 const turn=p.garageTurn||0,sideways=turn%2===1,w=sideways?p.d:p.w,d=sideways?p.w:p.d;
 const floors=garageFloors(o.floors),marks=garageMarks(w,d,p);
 return freshRenderer840().garage(g,o,{w,d,turn,floors,marks,deckWidth:w-GARAGE_RAMP_W+DECK_LANE,rampWidth:RAMP_LANE,landing:RAMP_LANDING,step:GARAGE_FLOOR_H});
}
function buildGridLot(o,p=o.layout){
 const g=new T.Group(),n=o.id%6;g.position.set(o.x,0,o.z);g.userData.id=o.id;
 const isNature=['nature','parking'].includes(defs[o.type][6]),c=useCounts(p),b=boundsOf(p),rects=rectangles(p,'B'),edges=perimeter(p),glazed=['office','tower'].includes(o.type),home=o.type==='house';
 if(o.type==='parkingUnderground'){
  if(!Number.isFinite(o.facing769))o.facing769=undergroundRoadFacing760(o,true);
  undergroundParkingVisual760(o,g,p);
  clipWoods650(o.x,o.z,o.w/2,o.d/2);for(const a of ambientTrees){if(Math.abs(o.x-a.x)<o.w/2+2&&Math.abs(o.z-a.z)<o.d/2+2)a.t.visible=false}
  batch(g);lotGroup.add(g);lotMeshes.set(o.id,g);buildings.set(o.id,o);applyAsset(()=>foldLotGeometry(g));renderer.shadowMap.needsUpdate=true;return g;
 }
 if(o.type==='themePark'){
  (themeRender784??=createThemePark({T,mat,bx,mesh,cylGeo,ballGeo,beam,batch,makeLabel})).add(g,o,streetFacing(o));
  clipWoods650(o.x,o.z,o.w/2,o.d/2);
  for(const a of ambientTrees)if(Math.abs(o.x-a.x)<o.w/2+2&&Math.abs(o.z-a.z)<o.d/2+2)a.t.visible=false;
  lotGroup.add(g);lotMeshes.set(o.id,g);buildings.set(o.id,o);applyAsset(()=>foldLotGeometry(g));renderer.shadowMap.needsUpdate=true;return g;
 }
 const play=o.type==='park'?renderParkZones(p):[];
 // A parking lot is one real paving surface, not a checkerboard of
 // independently shaded rectangles. UVs remain continuous across every wing.
 if(o.type==='parkingLot'){
  const paved={...p,cells:p.cells.replaceAll('P','S')};
  for(const r of rectangles(paved,'S')){
   const x=r.x+r.w/2-p.w/2,z=r.z+r.d/2-p.d/2;
   bx(g,asphalt,x,.10,z,r.w,.10,r.d,false);
   const geo=new T.PlaneGeometry(r.w,r.d).rotateX(-Math.PI/2),v=geo.attributes.position,u=geo.attributes.uv;
   for(let j=0;j<u.count;j++)u.setXY(j,(x+v.getX(j)+o.x)/16,(z+v.getZ(j)+o.z)/16);
   const ob=new T.Mesh(geo,asphalt);ob.position.set(x,.151,z);ob.receiveShadow=true;g.add(ob);
  }
 }
 // A continuous base is the parcel; all four land uses cover the exact grid area.
 for(const r of occupiedRects868(p))bx(g,gravelmat,r.x+r.w/2-p.w/2,.012,r.z+r.d/2-p.d/2,r.w,.10,r.d,false);
 for(const kind of (o.type==='parkingLot'?['G','F']:['G','P','F','S']))for(const r of rectangles(p,kind)){
 const x=r.x+r.w/2-p.w/2,z=r.z+r.d/2-p.d/2,material=kind==='G'?grassy:kind==='P'?asphalt:kind==='F'?fieldMats[1]:pavingFor725(o);
 bx(g,material,x,.10,z,r.w,.10,r.d,false);
 if(kind==='F'){
   // Soil occupies every painted metre; crop rows remain completely inside the farm cells.
   const crop=fieldMats[0];
   for(let row=.5;row<r.w;row+=1)bx(g,crop,r.x+row-p.w/2,.23,z,.42,.20,Math.max(.22,r.d-.20),false);
 }
 if(kind==='G'&&(!unfinished758(o)||p.autoExterior790==null)&&!['field','parkingUnderground'].includes(o.type)&&r.w>=4&&r.d>=4){
  const step=o.type==='park'||o.type==='tree'?6:10;
  for(let xx=2;xx<=r.w-2;xx+=step)for(let zz=2;zz<=r.d-2;zz+=step){const px=r.x+xx-p.w/2,pz=r.z+zz-p.d/2;if(!insidePlay(play,px,pz,3.35))tree(g,px,pz,.43+(n%3)*.04);}
 }
 }
 for(const spot of (o.type==='parkingGarage'?garageSpots(p):parkingSpots(p))){let x=spot.x-p.w/2,z=spot.z-p.d/2;
   if(o.type!=='parkingGarage'){for(const line of bayPaint877(p,spot).lines)bx(g,white,line.x-p.w/2,.166,line.z-p.d/2,line.w,.015,line.d,false);}
   else if(spot.angle===0){for(const s of [-1,1])bx(g,white,x+s*(spot.w/2-.045),.166,z,.09,.015,spot.d-.15,false);bx(g,white,x,.166,z-spot.d/2+.045,spot.w-.08,.015,.09,false)}
   else{for(const s of [-1,1])bx(g,white,x,.166,z+s*(spot.d/2-.045),spot.w-.15,.015,.09,false);bx(g,white,x-spot.w/2+.045,.166,z,.09,.015,spot.d-.08,false)}
 }
 if(o.type==='parkingGarage'){if(freshArchitecture840(o))garageFresh840(o,g,p);else garageVisual(o,g);}
 if(o.type==='parkingLot')surfaceParkingDetail(g,o,p);
 if(!unfinished758(o)||p.autoExterior790==null){
  parcelProps(g,o,p,play);
  if(p.autoExterior790!=null){
   const grass=rectangles(p,'G').filter(r=>r.w>=1&&r.d>=1);
   for(const r of grass.slice(0,10)){
    const x=r.x+r.w/2-p.w/2,z=r.z+r.d/2-p.d/2;
    if(Math.max(r.w,r.d)>=3&&Math.min(r.w,r.d)<=2){
     bx(g,siteStone,x,.20,z,Math.max(.35,r.w-.25),.14,Math.max(.35,r.d-.25),false);
     const span=Math.max(r.w,r.d),n=Math.min(12,Math.floor(span/.8));
     for(let i=0;i<n;i++)mesh(ballGeo,fieldMats[0],g,x+(r.w>r.d?(i+.5-n/2)*span/n:0),.48,z+(r.d>=r.w?(i+.5-n/2)*span/n:0),Math.min(.77,r.w*.61),.44,Math.min(.77,r.d*.61),false);
    }else if(r.w>=3&&r.d>=3)littlePlanter(g,x,z,Math.min(1.7,r.w-.18));
   }
  }
 }
 if(p.basement778)hostEntryVisual778(o,g,p);
 if(play.length)parkSystem774().add(g,play,o.id);
 if(b&&(!unfinished758(o)||p.autoExterior790==null))courtyard(g,o,p,p.w,p.d,b.w,b.d);
 if(b&&!isNature&&!unfinished758(o)){
  fittedGroundContact736(g,p);
  const floors=floorNumber751(o.floors,defaultFloors[o.type]||1);
  const h=home?floors*2.9+.30:o.type==='factory'?Math.max(6.5,floors*4.2):o.type==='fire'?Math.max(5.8,floors*3.4):floors*(glazed||multiHome(o.type)?3.1:3.8);
  const angle=streetFacing(o), turned=Math.abs(Math.sin(angle))>.5,width=turned?b.d:b.w,depth=turned?b.w:b.d;
  const frontX=b.x+b.w/2-p.w/2,frontZ=b.z+b.d/2-p.d/2;
  if(freshArchitecture840(o)&&!NON_BUILDING840.has(o.type))drawFreshLot840(g,o,p,b,rects,width,depth,frontX,frontZ,angle,floors);
  else if(facilityProfiles759[o.type]&&b.rectangular&&width>=4.2&&depth>=3.8)facilityBuilding759(g,o,width,depth,frontX,frontZ,angle,floors);
  else if(b.rectangular&&width>=9&&depth>=8&&['highMansion','superMansion'].includes(o.type))tallHome759(g,o,width,depth,floors,frontX,frontZ,angle);
  else if(exterior757(o)&&floors>32||floors>(home?3:glazed||multiHome(o.type)?60:4))stackedLot751(g,o,p,edges,rects,h,h/floors);
  else if(exterior757(o)&&b.rectangular&&width>=7&&depth>=6&&floors<=32)masterBlock(g,o,width,depth,floors,frontX,frontZ,angle,'brick');
  else if(b.rectangular&&width>=9&&depth>=8&&o.type==='police'&&floors>=2)masterBlock(g,o,width,depth,floors,frontX,frontZ,angle,'brick');
  else if(b.rectangular&&width>=13&&depth>=8&&o.type==='mansion'&&floors<=18)masterBlock(g,o,width,depth,floors,frontX,frontZ,angle,n%3===0?'gray':'brick');
  else if(b.rectangular&&width>=11&&depth>=8&&o.type==='restaurant'&&floors>=2)masterBlock(g,o,width,depth,floors,frontX,frontZ,angle,'commercial');
  else if(o.type==='school'&&b.rectangular&&width>=6&&depth>=4)schoolHouse747(g,o,width-.24,depth-.24,frontX,frontZ,angle,floors);
  else if(['factory','contractor','warehouse','water','sewage','power'].includes(o.type))gridIndustry(g,o,p,b,edges,rects,h,angle);
  else if(b.rectangular&&width>=4.6&&depth>=4.15&&civicBuilding(o.type))civicStation(g,o,width-.33,depth-.34,h,frontX,frontZ,angle);
  else if(b.rectangular&&width>=5.5&&depth>=5.0&&home)architecturalHouse(g,o,width,depth,floors,frontX,frontZ,angle);
  else if(b.rectangular&&width>=5&&depth>=4&&retailType(o.type))shopBuilding(g,o,width-.13,depth-.065,h,frontX,frontZ,angle);
  else if(b.rectangular&&width>=8&&depth>=5&&floors<=18&&multiHome(o.type))gardenApartment(g,o,width,depth,h,frontX,frontZ,angle,floors);
  else if(b.rectangular&&width>=9&&depth>=9&&glazed){
   const core=localBoxGroup(g,frontX,frontZ,angle);
   if(o.type==='tower'){
    if(!towerProfiles(core,o,width-.11,depth-.11,floors))skylineEnvelope(core,o,width-.19,depth-.19,floors);
   }else if(floors>=3&&floors<=16)masterBlock(core,o,width-.06,depth-.06,floors,0,0,0,o.id%3===1?'brick':'glass');
   else skylineEnvelope(core,o,width-.19,depth-.19,floors);
   batch(core);
  }
  else{
  // L-shaped and one-cell lot wings share the roof, not a stretched facade photo.
  for(const r of rects){const x=r.x+r.w/2-p.w/2,z=r.z+r.d/2-p.d/2;
   bx(g,foundation,x,.16,z,r.w,.27,r.d);
   if(home)bx(g,wallMats[n],x,h/2+.13,z,r.w,h-.26,r.d);
   else if(r.w>=3&&r.d>=3){
    // The building is not an empty colonnade. Keep the opaque rooms
    // back from exterior recesses, but prevent daylight going THROUGH
    // opposite pane openings and drawing a false window grid on ground.
    const rooms=bx(g,blockShade,x,h/2+.08,z,r.w-2.25,h-.26,r.d-2.25);
    rooms.receiveShadow=false;
   }
  }
  const front=frontWall(edges,o);
  for(const e of edges){
   if(home)homeFacade(g,o,p,e,floors,e===front);
   else fittedFacade705(g,o,p,e,h,floors,e===front);
  }
  if(!home)pavedEntry705(g,o,p,front);
  if(b.rectangular&&b.w>=3&&b.d>=3&&(home&&n%3!==1||o.type==='factory'))exactGable(g,p,b,h,n);else{
   flatPlanRoof(g,p,rects,edges,h,n);
   if(b.rectangular&&b.w>=6.4&&b.d>=6.3&&home&&o.id%2===0){
    for(let i=-1;i<=1;i++)solarModule(g,frontX+i*1.23,h+.40,frontZ-b.d*.23);
   }
  }
  if(front&&labelMats[o.type]){const along=front.axis==='z',x=along?front.start+front.length/2-p.w/2:front.line-p.w/2+front.side*.025,z=along?front.line-p.d/2+front.side*.025:front.start+front.length/2-p.d/2,ob=new T.Mesh(new T.PlaneGeometry(Math.min(front.length*.82,12),Math.min(.85,h*.20)),labelMats[o.type]);ob.rotation.y=along?(front.side===1?0:Math.PI):front.side*Math.PI/2;ob.position.set(x,h-.62,z);g.add(ob)}
  }
 }
 if(b&&!isNature&&!unfinished758(o))fitFrontage720(g,o,p);
 if(o.job758)makeWorks758(g,o,p);
 for(const r of footprint868(o)){clipWoods650(r.x,r.z,r.w/2,r.d/2);for(const a of ambientTrees){if(Math.abs(r.x-a.x)<r.w/2+2&&Math.abs(r.z-a.z)<r.d/2+2)a.t.visible=false}}
 batch(g);lotGroup.add(g);lotMeshes.set(o.id,g);buildings.set(o.id,o);applyAsset(()=>foldLotGeometry(g));renderer.shadowMap.needsUpdate=true;return g;
}

function buildLot(o){if(freshArchitecture840(o)&&!NON_BUILDING840.has(o.type)&&!validLayout(o.layout,o.w,o.d))return buildGridLot(o,legacyTripLayout(o));if(o.type==='themePark')return buildGridLot(o,validLayout(o.layout,o.w,o.d)?o.layout:createLayout(o.w,o.d,'S'));if(o.type==='parkingUnderground')return buildGridLot(o,validLayout(o.layout,o.w,o.d)?o.layout:createLayout(o.w,o.d,'S'));if(validLayout(o.layout,o.w,o.d))return buildGridLot(o);if(exterior757(o))return buildGridLot(o,legacyTripLayout(o));if(o.type==='parkingLot')return buildGridLot(o,parkingLayout(o.w,o.d));if(o.type!=='parkingGarage'&&floorNumber751(o.floors)>(o.type==='house'?3:['apartment','mansion','office','tower'].includes(o.type)?60:4))return buildGridLot(o,legacyTripLayout(o));let g=new T.Group();g.position.set(o.x,0,o.z);g.userData.id=o.id;const {w,d,type}=o,n=o.id%6;const W=Math.max(3,Math.min(w-.5,o.bw||w*.7)),D=Math.max(3,Math.min(d-.5,o.bd||d*.69));let base=wallMats[n];const isGreen=['tree','park','field'].includes(type);
 courtyard(g,o,null,w,d,W,D);streetCourt(g,o,w,d,W,D);
 if(!isGreen&&!['parkingLot','parkingGarage'].includes(type))grounding(g,0,0,Math.min(w-.1,W+2.0),Math.min(d-.1,D+2.0));
 bx(g,type==='parkingLot'?asphalt:isGreen||type==='house'?grassy:gravelmat,0,.015,0,w,.12,d,false);
 if(!isGreen&&type!=='parkingLot'){contact(g,0,0,W+4,D+4,.10);bx(g,foundation,0,.24,0,W+.08,.35,D+.08)}
 if(type==='parkingLot'){
  const angle=streetFacing(o),dx=Math.round(Math.sin(angle)),dz=Math.round(Math.cos(angle));
  const x=dx*(w/2-.45)+dz*(w/2-.48),z=dz*(d/2-.45)+dx*(d/2-.48);
  bx(g,parkFrame,x,1.025,z,.083,1.86,.083,false);
  parkPlate(g,x+dx*.063,1.98,z+dz*.063,.50,.39,angle,parkSignFace);
 }
 else if(type==='tree'){tree(g,0,0,1.1)}
 else if(type==='park'){
  const play=playZones(w,d);
  bx(g,grassy,0,.11,0,w,.12,d,false);bx(g,concrete,0,.18,0,w*.15,.07,d);bx(g,concrete,0,.181,0,w,.07,d*.12);
  for(const x of [-1,1])for(const z of [-1,1]){
   if(!insidePlay(play,x*w*.33,z*d*.33,2.4))tree(g,x*w*.33,z*d*.33,.95+(x*z+1)*.14);
   if(!insidePlay(play,x*w*.3,z*d*.44,w*.16))hedge(g,x*w*.3,z*d*.44,w*.32,.95,.65);
  }
  for(const z of [-d*.27,d*.27])if(!insidePlay(play,w*.12,z,1.25))bench(g,w*.12,z,1.85);
  if(play.length)parkSystem774().add(g,play,o.id);
 }
 else if(type==='field'){bx(g,fieldMats[n%5],0,.11,0,w,.12,d,false);for(let x=-w*.43;x<w*.46;x+=3)bx(g,fieldMats[(n+1)%5],x,.175,0,1.1,.08,d*.90,false);bx(g,fieldPaths,0,.16,d*.47,w,.06,d*.07)}
 else if(type==='house'&&Math.min(W,D)>=5.5){
  const face=streetFacing(o),rot=Math.abs(Math.sin(face))>.5;
  architecturalHouse(g,o,rot?D:W,rot?W:D,clamp(Math.round(o.floors||2),1,3),0,0,face);
 }else if(type==='house'){const startIndex=g.children.length;const fl=clamp(Math.round(o.floors||2),1,3),h=fl*2.9+.35,sty=n%3;bx(g,base,0,h/2+.12,0,W,h-.25,D);bx(g,foundation,0,.33,0,W+.10,.42,D+.10);
  if(sty===2){bx(g,asphalt,0,h+.12,0,W+.45,.24,D+.45);for(let sg of [-1,1]){bx(g,frameMat,sg*(W/2+.14),h+.24,0,.12,.28,D+.25);bx(g,frameMat,0,h+.24,sg*(D/2+.14),W+.25,.28,.12)}bx(g,base,-W*.26,h-.14,D*.12,W*.35,.34,D*.38)}else pitchedRoof(g,W,D,h,sty,n,base);
  for(let f=0;f<fl;f++){let y=.35+1.5+f*2.9;for(let sg of [-1,1]){if(f||sg===-1)win(g,sg*W*.24,y,D/2+.055,Math.max(.72,W*.24),f===0?1.38:1.26,0,n+f+sg+2);win(g,sg*W*.24,y,-D/2-.055,Math.max(.65,W*.20),1.25,Math.PI,n+f+sg+4);win(g,sg*(W/2+.055),y,-D*.18,Math.max(.7,D*.22),1.22,sg*Math.PI/2,n+f+3)}}
  const doorx=W*.26;bx(g,frameMat,doorx,1.42,D/2+.08,1.04,2.35,.14);bx(g,timber,doorx,1.42,D/2+.16,.89,2.16,.085);bx(g,silver,doorx+.32,1.29,D/2+.22,.045,.28,.055);
  bx(g,foundation,doorx,.24,D/2+.62,1.7,.24,1.08);bx(g,foundation,doorx,.11,D/2+1.08,1.85,.18,.5);bx(g,roofm(1),doorx,2.97,D/2+.72,1.85,.12,1.45);beam(g,frameMat,[doorx-.83,.25,D/2+1.25],[doorx-.83,2.9,D/2+1.25],.07);
  if(fl>1&&sty!==0){let balW=W*.56;bx(g,foundation,-W*.12,3.31,D/2+.52,balW,.24,1.22);bx(g,mat(0x798789,.32,.45),-W*.12,3.95,D/2+1.08,balW,.98,.055);for(let a=-balW/2;a<=balW/2+.02;a+=.7)bx(g,frameMat,-W*.12+a,3.92,D/2+1.10,.055,1.08,.06,false);bx(g,silver,-W*.12,4.45,D/2+1.10,balW,.07,.08)}
  houseAsset(g,o,W,D,fl,sty,startIndex);if(d>D+2&&w>8){let driveZ=(D+d)/4;bx(g,concrete,-w*.23,.13,driveZ,w*.40,.09,Math.max(.4,(d-D)/2),false);bx(g,grassy,w*.32,.12,driveZ,w*.29,.08,Math.max(.5,(d-D)/2),false);if(d-D>5&&n%2===0)hedge(g,w*.31,d/2-.72,w*.29,.75,.7)}
  residentialFrontage(g,o,w,d,W,D);
  if(w-W>1.5){acUnit(g,-W/2-.5,-D*.29);acUnit(g,W/2-.8,-D/2-.35)}if(w>10&&d>12)tree(g,w*.38,-d*.32,.61+n*.032);if(n%3===0)bx(g,frameMat,-w*.32,.83,d/2-.35,.36,1.35,.34)
 }
 else if(type==='mansion'&&Math.min(W,D)>=12&&(o.floors||defaultFloors[type])<=18){
  const angle=streetFacing(o),turn=Math.abs(Math.sin(angle))>.5,f=o.floors||defaultFloors[type];
  masterBlock(g,o,turn?D:W,turn?W:D,f,0,0,angle,o.id%3===0?'gray':'brick');
 }
 else if(type==='police'&&Math.min(W,D)>=9&&(o.floors||defaultFloors[type])>=2){
  const angle=streetFacing(o),turn=Math.abs(Math.sin(angle))>.5;
  masterBlock(g,o,turn?D:W,turn?W:D,o.floors||defaultFloors[type],0,0,angle,'brick');
 }
 else if(type==='tower'&&Math.min(W,D)>=12&&(o.floors||defaultFloors[type])>=12){
  const angle=streetFacing(o),turn=Math.abs(Math.sin(angle))>.5;
  towerProfiles(localBoxGroup(g,0,0,angle),o,turn?D:W,turn?W:D,o.floors||defaultFloors[type]);
 }
 else if(type==='office'&&Math.min(W,D)>=9&&(o.floors||defaultFloors[type])>=3&&(o.floors||defaultFloors[type])<=16){
  const angle=streetFacing(o),turn=Math.abs(Math.sin(angle))>.5;
  masterBlock(g,o,turn?D:W,turn?W:D,o.floors||defaultFloors[type],0,0,angle,o.id%3===1?'brick':'glass');
 }
 else if(['apartment','mansion'].includes(type)&&(o.floors||defaultFloors[type])<=18&&Math.min(W,D)>=8){
  const angle=streetFacing(o),turn=Math.abs(Math.sin(angle))>.5,floors=o.floors||defaultFloors[type];
  gardenApartment(g,o,turn?D:W,turn?W:D,floors*3.10,0,0,angle,floors);
 }
 else if(['apartment','mansion','office','tower'].includes(type)){highrise(g,o,W,D,n)}
 else if(retailType(type)&&Math.min(W,D)>=5){
  const angle=streetFacing(o),turn=Math.abs(Math.sin(angle))>.5,h=(o.floors||1)*4.2;
  shopBuilding(g,o,turn?D:W,turn?W:D,h,0,0,angle);
  const court=localBoxGroup(g,0,0,angle),width=turn?d:w,depth=turn?w:d,bd=turn?W:D;
  const spare=(depth-bd)/2;
  if(spare>1.2){
   const storeFace=bd/2;
   bx(court,concrete,0,.113,storeFace+spare/2,width-.35,.091,spare,false);
   if(width>8){littlePlanter(court,-width*.37,storeFace+.61,1.43);littlePlanter(court,width*.37,storeFace+.61,1.43);}
   if(spare>3.8){
    bx(court,asphalt,0,.159,storeFace+spare*.64,width*.91,.045,spare*.62,false);
    for(let i=-width*.35;i<width*.39;i+=2.7)bx(court,roadPaint,i,.186,storeFace+spare*.65,.079,.012,spare*.55,false);
   }
  }
  batch(court);
 }
 else if(type==='school'){const a=streetFacing(o),turn=Math.abs(Math.sin(a))>.5;schoolHouse747(g,o,turn?D:W,turn?W:D,0,0,a,o.floors||2);}
 else if(['factory','contractor','warehouse'].includes(type)){
  const angle=streetFacing(o),turned=Math.abs(Math.sin(angle))>.5,floors=o.floors||1;
  industrialShell(g,o,turned?D:W,turned?W:D,Math.max(type==='factory'?6.5:4.2,floors*4.2),0,0,angle);
  stagingApron(g,o,w,d,W,D);if(type==='factory')plantSideTanks(g,o,w,d,W,D);
 }
 else if(['water','sewage','power'].includes(type)){
  const angle=streetFacing(o),turned=Math.abs(Math.sin(angle))>.5;
  utilityCompound(g,o,turned?D:W,turned?W:D,0,0,angle);
 }
 else if(civicBuilding(type)){
  const a=streetFacing(o),turn=Math.abs(Math.sin(a))>.5,h=type==='fire'?Math.max(5.8,(o.floors||1)*3.4):(o.floors||defaultFloors[type]||1)*3.4;
  civicStation(g,o,turn?D:W,turn?W:D,h,0,0,a);
 }
 else {let h=type==='fire'?6:(o.floors||defaultFloors[type]||1)*3.4;let sm=serviceMat[defs[type]?.[8]]||base,z=-Math.min((d-D)/2,d*.08),bd=D;
  bx(g,wallMats[5],0,h/2,z,W,h,bd);if(type!=='fire')facadeWrap(g,type==='power'?'industrial':'civic',W,bd,h,0,0,z,false);facilityWalls(g,o,W,bd,h,z);bx(g,asphalt,0,h+.14,z,W+.35,.28,bd+.4);
  if(type==='fire'){for(let i=-1;i<=1;i++){bx(g,frameMat,i*W*.3,2,z+bd/2+.08,W*.25,3.9,.12);bx(g,metalSiding,i*W*.30,2,z+bd/2+.15,W*.23,3.6,.08);bx(g,sm,i*W*.30,4.25,z+bd/2+.14,W*.28,.76,.25)}}else for(let i=-1;i<=1;i++)win(g,i*W*.27,1.68,z+bd/2+.08,W*.22,2.5,0,n+i+2);
  bx(g,sm,0,h-.63,z+bd/2+.13,W,.84,.21);sign(g,type,W,h-.63,z+bd/2+.25);rooftop(g,W,bd,h,n)
 }
 // Sparse ambient trees are suppressed when an actual lot or road is built there.
 clipWoods650(o.x,o.z,o.w/2,o.d/2);for(let a of ambientTrees){if(Math.abs(o.x-a.x)<o.w/2+2&&Math.abs(o.z-a.z)<o.d/2+2)a.t.visible=false}
 batch(g);lotGroup.add(g);lotMeshes.set(o.id,g);buildings.set(o.id,o);applyAsset(()=>foldLotGeometry(g));renderer.shadowMap.needsUpdate=true;return g}
// Material groups shared by legacy and user-painted buildings, assigned once before the first frame.
scannedSurface(concrete,'concrete_tiles_02',1.8,.58,.60);
scannedSurface(corridorTile,'concrete_wall_001',1.5,.46,.47);
scannedSurface(corridorReturn,'concrete_wall_001',1.5,.47,.54);
scannedSurface(corridorBrick,'concrete_panels',2.7,.55,.41);
scannedSurface(corridorPier,'concrete',4.0,.45,.48);
scannedSurface(foundation,'concrete',4.0,.58,.52);
scannedSurface(roofMembrane,'concrete',4.0,.48,.48);
scannedSurface(civicPanel,'concrete_wall_001',1.5,.48,.42);
scannedSurface(plantConcrete,'concrete',4.0,.57,.46);
scannedSurface(loadingFloor,'concrete_tiles_02',1.8,.54,.62);
// Interior mapping: real view-dependent room depth, never baked camera geometry.
function opticalWindow(material,group,shade){
 const prior=material.onBeforeCompile, key=material.customProgramCacheKey();
 material.customProgramCacheKey=()=>key+'-room550-'+group+'-'+shade;
 material.onBeforeCompile=src=>{
  prior.call(material,src);
  src.uniforms.opticalNight=weatherUniforms.dark;
  src.vertexShader=src.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vOpticalUV; varying vec3 vRoomID;').replace('#include <project_vertex>',`#include <project_vertex>
   vOpticalUV=uv;
   vec4 center=vec4(0.,0.,0.,1.);
   #ifdef USE_INSTANCING
   center=instanceMatrix*center;
   #endif
   vRoomID=(modelMatrix*center).xyz;
  `);
  src.fragmentShader=src.fragmentShader.replace('#include <common>',`#include <common>
   uniform float opticalNight; varying vec2 vOpticalUV; varying vec3 vRoomID;
   float roomHash(vec3 p){p=fract(p*.1031+.13);p+=dot(p,p.yzx+31.32);return fract((p.x+p.y)*p.z);}
  `).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   float roomSelect=roomHash(round(vRoomID*7.0));
   vec3 viewRay=normalize(-vViewPosition);
   vec3 roomN=normalize(normal);
   vec3 dPdx=dFdx(-vViewPosition),dPdy=dFdy(-vViewPosition);
   vec2 dux=dFdx(vOpticalUV),duy=dFdy(vOpticalUV);
   vec3 wA=cross(dPdy,roomN), wB=cross(roomN,dPdx);
   vec3 roomTx=wA*dux.x+wB*duy.x, roomTy=wA*dux.y+wB*duy.y;
   roomTx/=max(.00001,length(roomTx));roomTy/=max(.00001,length(roomTy));
   float straight=abs(dot(roomN,viewRay));
   vec2 origin=clamp(vOpticalUV,vec2(.006),vec2(.994));
   vec3 ray=vec3(dot(viewRay,roomTx)*1.15,dot(viewRay,roomTy)*1.58,max(.025,straight));
   vec2 sides=step(vec2(0.),ray.xy);
   vec2 xyDistance=(sides-origin)/(ray.xy+vec2(.0003));
   xyDistance=mix(vec2(1e4),xyDistance,step(vec2(.0009),abs(ray.xy)));
   float backDistance=.77/ray.z;
   float hitT=min(min(xyDistance.x,xyDistance.y),backDistance);
   vec2 hit=origin+ray.xy*hitT;
   float depth=ray.z*hitT;
   float floorHit=step(xyDistance.y,min(backDistance,xyDistance.x))*(1.-sides.y);
   float ceilingHit=step(xyDistance.y,min(backDistance,xyDistance.x))*sides.y;
   float backHit=step(backDistance,min(xyDistance.x,xyDistance.y));
   // Thin slab geometry stays in the shader; texture is in the scoped room behind this opening.
   float typeRoom=step(.5,roomSelect);
   float vFloor=1.-smoothstep(.48,.98,hit.y);
   vec3 roomTone=mix(vec3(.259,.210,.175),vec3(.264,.309,.320),typeRoom);
   roomTone=mix(roomTone,vec3(.139,.101,.073),floorHit*.93);
   roomTone=mix(roomTone,vec3(.46,.43,.391),ceilingHit*.98);
   float lightPool=exp(-dot(hit-vec2(.53,.77),hit-vec2(.53,.77))*3.33)*(.54+.46*smoothstep(.0,.9,depth));
   float overhead=ceilingHit*(1.-smoothstep(.028,.071,abs(hit.x-.53)))*smoothstep(.12,.27,hit.y)*(1.-smoothstep(.76,.92,hit.y));
   float floorTile=floorHit*step(.04,fract(hit.x*4.))*step(.04,fract(hit.y*8.));
   float worn=(.83+.16*lightPool)*(.89+.083*sin(hit.x*41.+roomSelect*12.));
   float blindPack=1.-smoothstep(.47,.88,hit.x);
   float blindStrip=(.69+.18*sin(hit.y*201.))*blindPack;
   float curtain=backHit*smoothstep(.42,.75,roomSelect)*(1.-smoothstep(.075,.43,abs(hit.x-.36)));
   float edgeOcclusion=smoothstep(.008,.21,hit.x)*smoothstep(.012,.22,1.-hit.x)*smoothstep(.02,.16,hit.y);
   vec3 interior=roomTone*worn*(.27+lightPool*.88)*(.48+edgeOcclusion*.52);
   interior*=1.-floorTile*.099;
   interior=mix(interior,vec3(.36,.31,.25)*blindStrip,curtain*.51);
   interior+=overhead*vec3(.38,.40,.36)*(.17+opticalNight*.42);
   // A row of counters is seen through the glazing as a silhouette, not painted on the glass.
   float lowerFurniture=backHit*(1.-smoothstep(.248,.266,hit.y))*
       smoothstep(.08,.11,fract(hit.x*2.6+roomSelect))*(1.-smoothstep(.58,.65,fract(hit.x*2.6+roomSelect)));
   interior=mix(interior,mix(vec3(.102,.072,.06),vec3(.09,.122,.129),typeRoom),lowerFurniture*.66);
   float glassInside=mix(.12,.79,pow(straight,2.4))*${shade.toFixed(3)};
   diffuseColor.rgb=mix(diffuseColor.rgb,interior,glassInside);
  `).replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>`).replace('#include <opaque_fragment>',`
   float switched=smoothstep(.53,.71,roomSelect);
   vec3 roomWarm=mix(vec3(.86,.64,.40),vec3(.65,.76,1.),fract(roomSelect*10.7));
   outgoingLight+=interior*roomWarm*opticalNight*switched*glassInside*.74;
   #include <opaque_fragment>
  `);
 };
}

windowVariants.forEach((m,i)=>{opticalWindow(m,0,.85+i*.025);reflectMaterial610(m,.23);});
corridorWindow.forEach((m,i)=>{opticalWindow(m,1,.95+i*.035);reflectMaterial610(m,.23);});
function laneCount(r){return r.lanes||(r.type==='avenue'?4:2)}
function laneWidth(r){return r.laneW||ROAD_LANE_W}
function roadWidth(r){return laneCount(r)*laneWidth(r)+2*(r.side??(r.type==='avenue'?2:ROAD_SIDE))}
function roadBounds(r,has=(x,z)=>roads.has(key(x,z))){
 if(splineNode830(r))return roadCollisionBox(splineFootprints830(r),r,roadWidth(r));
 const arms=roadArms760(r);
 if(needsGraphArt766(r)||junctionArms762(arms))return roadCollisionBox(arms,r,roadWidth(r));
 let ns=has(r.x,r.z-STEP)||has(r.x,r.z+STEP),ew=has(r.x-STEP,r.z)||has(r.x+STEP,r.z);
 if(!ns&&!ew){ns=!!r.outDz;ew=!ns}
 const rw=roadWidth(r);return {x:r.x,z:r.z,w:ns?Math.max(rw,ew?STEP:0):STEP,d:ew?Math.max(rw,ns?STEP:0):STEP}
}
function roadFootprints762(r){
 if(splineNode830(r))return splineFootprints830(r);
 const a=roadArms760(r),curves=streetCurves768(),k=key(r.x,r.z),bend=curves.turns.get(k);
 if(curves.updated.has(k))return curveArms768(r,a).concat(bend?bendBoxes764(r,bend):[]);
 return a.length&&(needsGraphArt766(r)||junctionArms762(a))?a:[roadBounds(r)];
}
function roadSettingsForCell(path,i,settings,reverse=false){
 const cur=path[i],before=path[i-1],after=path[i+1];
 const singleNeighbor=!before&&!after?[[STEP,0],[-STEP,0],[0,STEP],[0,-STEP]].find(([dx,dz])=>roads.has(key(cur.x+dx,cur.z+dz))):null;
 const incoming=before?{x:Math.sign(cur.x-before.x),z:Math.sign(cur.z-before.z)}:after?{x:Math.sign(after.x-cur.x),z:Math.sign(after.z-cur.z)}:singleNeighbor?{x:-Math.sign(singleNeighbor[0]),z:-Math.sign(singleNeighbor[1])}:{x:1,z:0};
 const outgoing=after?{x:Math.sign(after.x-cur.x),z:Math.sign(after.z-cur.z)}:incoming;
 let flowIn=reverse?{x:-outgoing.x,z:-outgoing.z}:incoming,flowOut=reverse?{x:-incoming.x,z:-incoming.z}:outgoing;
 return {lanes:settings.lanes,laneW:ROAD_LANE_W,side:gridShoulder783(settings.lanes,ROAD_LANE_W,ROAD_SIDE,settings.oneWay),oneWay:!!settings.oneWay,inDx:flowIn.x,inDz:flowIn.z,outDx:flowOut.x,outDz:flowOut.z}
}
function canDrive(a,b){return driveRoadEdge(roadGraph760(),a,b,canDriveLegacy760);}
function canDriveLegacy760(a,b){
 const dx=Math.sign(b.x-a.x),dz=Math.sign(b.z-a.z);
 if(a.oneWay&&dx===-a.inDx&&dz===-a.inDz)return false;
 if(b.oneWay&&dx===-b.outDx&&dz===-b.outDz)return false;
 return true;
}
const roadPaint=mat(0xdcdcd0,.88),roadYellow=mat(0xd4aa58,.82),drainMat=mat(0x484d4b,.69,.3),signalBody=mat(0x5d6867,.75),signalRed=new T.MeshStandardMaterial({color:0xa63b28,emissive:0xb7241c,emissiveIntensity:.7}),signalGreen=new T.MeshStandardMaterial({color:0x4dbe99,emissive:0x4bc28a,emissiveIntensity:.7});

function utility(g,x,z,ns){
 const poleMat=curbmat;
 mesh(cylGeo,poleMat,g,x,4.11,z,.224,8.22,.224);
 bx(g,frameMat,x,7.83,z,ns?1.05:.10,.094,ns?.10:1.05);
 for(let i=-1;i<=1;i++)mesh(cylGeo,offWhite,g,x+(ns?i*.40:0),8.08,z+(ns?0:i*.40),.119,.21,.119,false);
 const xx=x+(ns?.18:0),zz=z+(ns?0:.18);
 mesh(cylGeo,facadeMetal,g,xx,6.77,zz,.276,.59,.276,false);
 beam(g,frameMat,[xx,6.59,zz],[xx,1.45,zz],.030);
}
const lampGlowTexture=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),r=x.createRadialGradient(32,32,1,32,32,32);r.addColorStop(0,'rgba(255,242,202,.95)');r.addColorStop(.15,'rgba(255,224,167,.62)');r.addColorStop(.45,'rgba(255,197,129,.17)');r.addColorStop(1,'rgba(255,183,100,0)');x.fillStyle=r;x.fillRect(0,0,64,64);return new T.CanvasTexture(c);})();
lampGlowTexture.colorSpace=T.SRGBColorSpace;
const lampGlass=new T.MeshStandardMaterial({color:0xd9d4c8,roughness:.51,emissive:0xffdda0,emissiveIntensity:0});
const lampHalo=new T.SpriteMaterial({map:lampGlowTexture,color:0xffe8bd,opacity:.76,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:true});
const lampPoolMaterial=new T.MeshBasicMaterial({map:lampGlowTexture,color:0xf5c082,transparent:true,opacity:.44,depthWrite:false,blending:T.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-1});
const lampPoolGeo=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2);
const lamps=new Map(),closeStreetLights=[];
function setStreetLighting(){
 if(!state.night){
  for(const light of closeStreetLights)if(light.parent)scene.remove(light);
  return;
 }
 const cap=mobileRender?(state.economy871?(mode==='street'?3:2):5):8,view=mode==='street'?streetPos:dist<130?camera.position:target;
 for(let i=cap;i<closeStreetLights.length;i++)if(closeStreetLights[i]?.parent)scene.remove(closeStreetLights[i]);
 const enabled=mode==='street'||dist<450;
 const src=[];
 if(enabled){
  for(const l of lamps.values()){
   const dx=l.hx-view.x,dz=l.hz-view.z,d=Math.hypot(dx,dz);
   if(d<188)src.push([d+18,l.hx,6.91,l.hz,state.rain?101:89,0xffead3,18]);
  }
  if(mode==='street'||dist<125){
   for(const g of lotMeshes.values()){
    const lights=g.userData.lightAnchors;
    if(!lights||Math.hypot(view.x-g.position.x,view.z-g.position.z)>105)continue;
    for(const [x,y,z,w,c] of lights){
     const px=x+g.position.x,pz=z+g.position.z, d=Math.hypot(px-view.x,pz-view.z,(y-view.y)*.53);
     if(d<83)src.push([d+8,px,y,pz,w,c,w<8?6.5:9.5]);
    }
   }
  }
  src.sort((a,b)=>a[0]-b[0]);
 }
 for(let i=0;i<cap;i++){
  const lamp=closeStreetLights[i]??(closeStreetLights[i]=new T.PointLight(0xffead3,0,18,2));
  if(!lamp.parent)scene.add(lamp);
  if(i>=src.length){lamp.intensity=0;continue;}
  const [,x,y,z,power,c,range]=src[i];lamp.position.set(x,y,z);lamp.intensity=power;lamp.distance=range;lamp.color.setHex(c);
 }
}
function pole(g,x,z,ns,side=1){
 mesh(cylGeo,curbmat,g,x,3.9,z,.24,7.8,.24);
 const hx=x+(ns?-1.46*side:0),hz=z+(ns?0:-1.46*side);
 beam(g,silver,[x,7.35,z],[hx,7.35,hz],.10);
 bx(g,frameMat,hx,7.34,hz,.44,.22,.76);bx(g,lampGlass,hx,7.19,hz,.35,.085,.60,false);
 const halo=new T.Sprite(lampHalo);halo.scale.set(2.1,2.1,1);halo.position.set(hx,7.15,hz);g.add(halo);
 const pool=new T.Mesh(lampPoolGeo,lampPoolMaterial);pool.scale.set(ns?5.3:7.8,1,ns?7.8:5.3);
 pool.position.set(hx+(ns?-.65*side:0),.148,hz+(ns?0:-.65*side));g.add(pool);
 halo.visible=pool.visible=false;
 lamps.set(g,{halo,pool,x:g.position.x,z:g.position.z,hx:g.position.x+hx,hz:g.position.z+hz});
}
function updateLamps(){
 lampGlass.emissiveIntensity=state.night?1.6:0;
 lampPoolMaterial.opacity=state.rain?.25:.18;setStreetLighting();
 const view=mode==='street'?streetPos:target;
 for(const item of lamps.values()){
  const near=state.night&&(mode==='street'||dist<480)&&Math.hypot(view.x-item.x,view.z-item.z)<265;
  item.halo.visible=item.pool.visible=near;
 }
}
surfaceDetail(roadPaint,'paint');surfaceDetail(roadYellow,'paint');
const roadArrowShape=new T.Shape();roadArrowShape.moveTo(-.14,1.45);roadArrowShape.lineTo(.14,1.45);roadArrowShape.lineTo(.14,-.35);roadArrowShape.lineTo(.55,-.35);roadArrowShape.lineTo(0,-1.45);roadArrowShape.lineTo(-.55,-.35);roadArrowShape.lineTo(-.14,-.35);roadArrowShape.closePath();
const roadArrowGeo=new T.ShapeGeometry(roadArrowShape);roadArrowGeo.rotateX(-Math.PI/2);
function drawRoadArrows(g,r,lanes,lw){
 if(!r.oneWay)return;const dx=r.outDx||0,dz=r.outDz||0;if(!dx&&!dz)return;
 for(let i=0;i<lanes;i++){const lateral=(i-(lanes-1)/2)*lw;const ob=new T.Mesh(roadArrowGeo,roadPaint);ob.position.set(lateral*dz,.151,-lateral*dx);ob.rotation.y=Math.atan2(dx,dz);g.add(ob)}
}
const markerBack=mat(0x949e9d,.71,.19),
 crossYell=mat(0xceb05b,.78), curbBlack=mat(0x515856,.76);
const crossingBoard=makeLabel('横断歩道','#2c5069','#fff',192);
function crossingDetails(g,aw,rw,n,s,e,w){
 if(rw-aw<1.7)return;
 for(const edge of [-1,1]){
  const x=edge*(aw*.5+(rw-aw)*.23),z=-edge*(aw*.5+(rw-aw)*.23);
  if(rw>18||rw<9)continue;
  for(let k=0;k<3;k++)for(let j=0;j<2;j++){
   const ob=mesh(cylGeo,crossYell,g,x+(k-1)*.19,.29,z+(j-.5)*.17,.058,.017,.058,false);ob.rotation.y=(k+j)*1.4;
  }
  if(edge===1&&aw<11&&n&&s&&e&&w){
   const post=x+.43,off=z+.17;
   mesh(cylGeo,markerBack,g,post,1.23,off,.071,2.01,.071,false);
   bx(g,markerBack,post,2.31,off,.63,.32,.072,false);
   const board=new T.Mesh(new T.PlaneGeometry(.59,.28),crossingBoard);board.position.set(post,2.31,off+.044);g.add(board);
  }
 }
}
const bitumenPatch=mat(0x494951,.91),asphaltAggregate=mat(0x53565a,.92),inspectionLid=mat(0x565b5a,.57,.26);
surfaceDetail(bitumenPatch,'asphalt');surfaceDetail(asphaltAggregate,'asphalt');
function resurfacing(g,r,axis,aw,lw){
 if(aw<3.25)return;
 const side=(Math.abs(r.x*7+r.z*3)/STEP)%2===0?-1:1;
 const slide=side*Math.min(aw*.19,1.17);
 const alongX=axis==='x', x=alongX?.75:slide,z=alongX?slide:.75;
 const length=2.1+(Math.abs(r.x+r.z)/STEP)%4*.36,width=Math.min(.93,lw*.38);
 bx(g,bitumenPatch,x,.111,z,alongX?length:width,.004,alongX?width:length,false);
 bx(g,asphaltAggregate,x,.114,z,alongX?length-.074:width-.071,.003,alongX?width-.071:length-.074,false);
}
// Shared street ribbons: scaled along and across the road while heights stay in metres.
const urbanRibbonCache=new Map();
const gutterStone=scanned('concrete_wall_008',2,0xaeb5ae,.88,.43);
const vergeLoam=mat(0x656147,.97);
const vergeGrass=scanned('grass_ground',2,0x759268,.96,.45);
const grassClumps=new T.MeshStandardMaterial({color:0x8da96e,roughness:.96,side:T.DoubleSide,vertexColors:true});
const urbanClumpGeo=(()=>{
 const pts=[],colors=[];
 for(let j=0;j<11;j++){
  const t=j*2.399963,r=.038+j*.006,x=Math.cos(t)*r,z=Math.sin(t)*r,
        w=.012+(j%4)*.004,h=.11+(j%5)*.035,dx=Math.cos(t)*.072,dz=Math.sin(t)*.072;
  const perpX=Math.sin(t)*w,perpZ=-Math.cos(t)*w,
        a=[x-perpX,0,z-perpZ],b=[x+perpX,0,z+perpZ],
        c=[x+dx*.42+perpX*.6,h*.56,z+dz*.42+perpZ*.6],
        d=[x+dx*.42-perpX*.6,h*.56,z+dz*.42-perpZ*.6],e=[x+dx,h,z+dz];
  const tint=(j%3)*.055;
  for(const [v,f] of [[a,.53],[b,.55],[d,.81],[b,.55],[c,.80],[d,.81],[d,.81],[c,.80],[e,1.]]){pts.push(...v);colors.push(f*.96+tint,f+tint,f*.87+tint);}
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts,3));
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals();return g;
})();
surfaceDetail(gutterStone,'sidewalk');
surfaceDetail(vergeLoam,'lawn');
surfaceDetail(vergeGrass,'lawn');
function roadRibbon(g,alongX,mid,cross,len,width,profile,kind,mat){
 if(len<.06||width<.04)return;
 const key=kind+':'+Math.round(len*1000)+':'+Math.round(width*1000);
 let geo=urbanRibbonCache.get(key);
 if(!geo){
  const v=[],uv=[],f=[];
  for(let i=0;i<profile.length-1;i++){
   const a=profile[i],b=profile[i+1],j=v.length/3;
   v.push(-len/2,a[1],a[0]*width,len/2,a[1],a[0]*width,len/2,b[1],b[0]*width,-len/2,b[1],b[0]*width);
   uv.push(0,a[0]*width,len*.42,a[0]*width,len*.42,b[0]*width,0,b[0]*width);
   f.push(j,j+2,j+1,j,j+3,j+2);
  }
  geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(v,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geo.setIndex(f);geo.computeVertexNormals();
  urbanRibbonCache.set(key,geo);
 }
 const m=new T.Mesh(geo,mat);
 m.receiveShadow=true;
 m.position.set(alongX?mid:cross,0,alongX?cross:mid);
 if(!alongX)m.rotation.y=Math.PI/2;
 g.add(m);
}
function streetShoulder(g,alongX,center,len,sg,aw,sw,atJunction){
 if(sw<.44||len<.18)return;
 const inner=aw/2,outer=inner+sw,verge=sw>=1.50?Math.min(.94,sw*.38):0;
 const face=sg*(inner+.090), curbWidth=.18;
 const kerb=sg>0?[[-.5,.11],[-.5,.161],[-.26,.233],[.5,.233]]:[[-.5,.233],[.26,.233],[.5,.161],[.5,.11]];
 roadRibbon(g,alongX,center,face,len,curbWidth,kerb,'kerb'+sg,curbmat);
 const slab=sw-curbWidth-verge;
 roadRibbon(g,alongX,center,sg*(inner+curbWidth+slab/2),len,slab,[[-.50,.233],[.50,.233]],'pavement',concrete);
 const margin=Math.min(.24,Math.max(0,inner-.05));
 if(margin>0)roadRibbon(g,alongX,center,sg*(inner-margin/2),len,margin,[[-.50,.115],[.50,.115]],'gutter',gutterStone);
 if(verge){
  const vw0=outer-verge;
  // Physical profile: sidewalk edge into shallow grass swale and back to underlying terrain.
  const bank=sg>0?[[-.5,.231],[-.38,.206],[-.08,.068],[.26,.020],[.50,-.069]]:[[-.5,-.069],[-.26,.020],[.08,.068],[.38,.206],[.50,.231]];
  roadRibbon(g,alongX,center,sg*(vw0+verge*.50),len,verge,bank,'verge'+sg,vergeGrass);
  const soil=sg>0?[[-.50,.232],[.5,.217]]:[[-.50,.217],[.5,.232]];
  roadRibbon(g,alongX,center,sg*(vw0+.056),len,.118,soil,'dust'+sg,vergeLoam);
  if(!atJunction&&len>=7){
   const t=new T.InstancedMesh(urbanClumpGeo,grassClumps,16),m=new T.Matrix4(),q=new T.Quaternion();
   const pos=new T.Vector3(),size=new T.Vector3();
   for(let i=0;i<16;i++){
    const a=i*71.37+g.position.x*.09+g.position.z*.041, f=.38+.22*Math.sin(a),grade=f<.42?.206-(f-.12)*.46:.068-(f-.42)*.142;
    const z0=center+len*(i+.5+.30*Math.sin(a*2.13))/16-len*.50,s0=sg*(vw0+verge*f);
    m.compose(pos.set(alongX?z0:s0,grade-.007,alongX?s0:z0),q.setFromAxisAngle(new T.Vector3(0,1,0),i*2.4),size.set(.65+(i%4)*.13,.48+(i%3)*.15,.74));
    t.setMatrixAt(i,m);
   }
   t.receiveShadow=true;t.computeBoundingSphere();g.add(t);
  }
 }
}
// Microscopic paint loss exposes the pavement at real-world scales.
function paintedRoadSurface620(m,color){
 const prev=m.onBeforeCompile,key=m.customProgramCacheKey(),bare=new T.Color(color);
 m.customProgramCacheKey=()=>key+'|surface-paint-620-'+color;
 m.onBeforeCompile=src=>{
  prev.call(m,src);src.uniforms.roadBare620={value:bare};
  src.vertexShader=src.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vRoadPaint620;')
   .replace('#include <project_vertex>',`#include <project_vertex>
    vec4 r620=vec4(transformed,1.);
    #ifdef USE_INSTANCING
     r620=instanceMatrix*r620;
    #endif
    vRoadPaint620=(modelMatrix*r620).xyz;`);
  src.fragmentShader=src.fragmentShader.replace('#include <common>',`#include <common>
   uniform vec3 roadBare620;varying vec3 vRoadPaint620;
   float roadNoise620(vec2 p){p=fract(p*vec2(.1031,.0947));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.y);}
  `).replace('#include <color_fragment>',`#include <color_fragment>
   vec2 meters620=vRoadPaint620.xz;
   float pixel620=max(length(dFdx(meters620)),length(dFdy(meters620)));
   float grain620=roadNoise620(floor(meters620*73.0));
   float spall620=smoothstep(.75,.98,grain620)*.43*(1.-smoothstep(.011,.043,pixel620));
   float age620=(sin(meters620.x*3.08)*sin(meters620.y*2.15+meters620.x*1.10)*.5+.5)*.12;
   diffuseColor.rgb=mix(diffuseColor.rgb,roadBare620,.08+spall620+age620);
  `);
 };
}
function addStreetTrim620(g,r,NS,EW,C,S,Ns,Ss,Es,Ws){
 if(S<1.12)return;
 const isCross=NS&&EW, outer=C/2+S, inside=C/2;
 if(isCross){
  // Flush curb crossings only on tile corners actually supported by both road arms.
  // Width, count, pathing and the build grid remain exactly the same.
  for(const xsg of [-1,1])for(const zsg of [-1,1]){
   if(!(xsg>0?Es:Ws)||!(zsg>0?Ss:Ns))continue;
   if(outer>12||inside>9.4)continue;
   const x=xsg*(inside+Math.min(.76,S*.39)),z=zsg*(inside+Math.min(.76,S*.39));
   const sl=.30,run=Math.min(.93,S*.48),back=Math.min(.45,S*.24);
   const vertices=[
    [x-xsg*run,.150,z-zsg*sl],
    [x-xsg*run,.150,z+zsg*sl],
    [x+xsg*back,.228,z+zsg*sl],
    [x+xsg*back,.228,z-zsg*sl]
   ];
   if(xsg*zsg<0)vertices.reverse();
   const m=blockPaving;
   polygon(g,vertices,[[0,0],[0,1],[1,1],[1,0]],m);
   const root=localBoxGroup(g,x+xsg*.23,z+zsg*.11,0);
   const platform=concrete;
   bx(root,platform,0,.159,0,.49,.11,.46,false);
   for(const side of [-1,1]){
    const zz=side*.16;
    mesh(cylGeo,blockTrim,root,.13,.514,zz,.085,.62,.085,false);
    mesh(cylGeo,blockDark,root,.13,.825,zz,.097,.10,.097,false);
    if(C>=9)bx(root,roadYellow,.13,.651,zz,.092,.075,.092,false);
   }
  }
  if(C>=8.75){
   const reach=Math.min(5.76,inside+.74);
   for(const sign of [-1,1]){
    const half=Math.max(.80,inside-.42);
    if(sign>0?Ss:Ns)bx(g,roadPaint,-half*.51,.145,sign*reach,half,.017,.158,false);
    if(sign>0?Es:Ws)bx(g,roadPaint,sign*reach,half*.51,.147,.158,.018,half,false);
   }
  }
 }else{
  const alongX=EW;
  const east=(x,z)=>alongX?[x,z]:[z,x];
  const xz=r.x/STEP+r.z/STEP;
  if(Math.abs(xz)%5===2&&S>=1.55){
   for(const sg of [-1,1]){
    const [x,z]=east(.82+(sg<0?1.41:.0),sg*(inside-.32));
    const rot=alongX?0:Math.PI/2,drain=localBoxGroup(g,x,z,rot);
    bx(drain,blockJoint,0,.121,0,.63,.012,.342,false);
    for(let i=-3;i<=3;i++)bx(drain,plantBronze,i*.081,.135,0,.027,.009,.293,false);
   }
  }
 }
}

paintedRoadSurface620(roadPaint,0x625e56);paintedRoadSurface620(roadYellow,0x665d4d);
const signalAmber670=new T.MeshStandardMaterial({color:0xf5ba3f,emissive:0xf7a62e,emissiveIntensity:1.0});
const inactiveSignal670=[mat(0x23342e,.66),mat(0x3b3025,.66),mat(0x392626,.63)];
const signalLit670=[signalGreen,signalAmber670,signalRed];
const junctionSignals670=new Map(),signalApproachEdges858=new Map();
function removeSignal858(k){
 const item=junctionSignals670.get(k);
 if(item)for(const a of item.plan.approaches){
  const e=(a.stopEdgeFrom||a.fromKey)+'>'+(a.stopEdgeTo||a.toKey),ref=signalApproachEdges858.get(e);
  if(ref?.toKey===k)signalApproachEdges858.delete(e);
 }
 junctionSignals670.delete(k);
}
function clearSignal858(){junctionSignals670.clear();signalApproachEdges858.clear();}
// Walk upstream along a continuous approach. A stop marker may belong to the
// preceding metre-grid segment, not to the immediate intersection edge.
function signalApproachRun858(node,q,e){
 const out=[];let last=node,at=q,length=edgeLength830(q,node,e)||1,w=e[3]||roadWidth(q);
 while(length<45){
  const links=roadNeighbours760(at);if(links.length!==2)break;
  const next=links.find(([r,edge])=>key(r.x,r.z)!==key(last.x,last.z)&&canDrive(r,at)&&Math.abs((edge[3]||roadWidth(at))-w)<.03);
  if(!next)break;const [from,edge]=next;
  const dx=at.x-last.x,dz=at.z-last.z,nx=from.x-at.x,nz=from.z-at.z;
  if((dx*nx+dz*nz)/(Math.hypot(dx,dz)*Math.hypot(nx,nz)||1)<.86)break;
  const span=edgeLength830(from,at,edge)||0;if(span<.001)break;
  out.push({from,to:at,e:edge,length:span});length+=span;last=at;at=from;
 }
 return out;
}
function actualCrosswalk858(node,q,e){
 if(splineEdge830(node,q,e))return null;
 const along=q.z===node.z,sign=Math.sign(along?q.x-node.x:q.z-node.z);
 return (junctionDecor771().zebras.get(key(node.x,node.z))||[]).find(z=>z.along===along&&Math.sign(z.at)===sign)||null;
}
function drawStopLine858(g,a){
 if(!a.line)return;
 const line=a.line,stop=bx(g,roadPaint,line.x,.184,line.z,line.width,.021,.17,false);stop.rotation.y=line.heading;stop.name='signal-stop-line-842';
}
let roadClock670=0;
function signalPhase670(r,axis){
 const offset=(Math.abs(Math.round(r.x/STEP)*3+Math.round(r.z/STEP)*5)%6)*.34;
 const t=(roadClock670+offset)%33;
 if(axis==='x')return t<13?0:t<15?1:2;
 return t>=16&&t<30?0:t>=30&&t<32?1:2;
}
function signalOffset842(r){
 return (Math.abs(Math.round(r.x/STEP)*3+Math.round(r.z/STEP)*5)%6)*.34;
}
function stopAtSignal670(a){return !!a.from&&!!a.to&&markerRed842(routeSignal842(a.from,a.to));}
function routeSignal842(from,to){return signalStopMarker842(junctionSignals670,from,to,signalApproachEdges858);}
function markerRed842(marker){
 if(!marker)return false;
 const item=junctionSignals670.get(marker.toKey),a=item?.byFrom?.get(marker.fromKey);
 return !!a&&signalColor842(item.plan,a.group,roadClock670,signalOffset842(item.r))!==0;
}
function signalHead670(g,r,a){
 if(!a.pole){drawStopLine858(g,a);return {lenses:[],axis:a.axis,group:a.group,r,g,last:-1};}
 const pole=localBoxGroup(g,a.pole.x,a.pole.z,a.angle),metal=signalBody,span=a.reach,mid=span*.55;
 if(!a.sharedMast857)mesh(cylGeo,metal,pole,0,2.72,0,.154,5.44,.154,false);
 // Pole on the sidewalk; cantilever points IN toward actual inbound lanes.
 beam(pole,metal,[0,5.23,0],[mid,5.46,0],.087);
 beam(pole,metal,[mid,5.46,0],[span,5.46,0],.081);
 bx(pole,frameMat,span,5.26,0,1.04,.342,.216,false);
 const lenses=[];
 for(let i=0;i<3;i++){
  const u=span+(i-1)*.292;
  const lit=mesh(cylGeo,inactiveSignal670[i],pole,u,5.26,.127,.181,.045,.181,false);lit.rotation.x=Math.PI/2;
  bx(pole,frameMat,u,5.361,.167,.235,.058,.12,false);lenses.push(lit);
 }
 const top=bx(pole,signalLit670[0],span,5.465,0,.24,.045,.19,false);
 drawStopLine858(g,a);
 return {lenses,top,axis:a.axis,group:a.group,r,g,last:-1};
}
function drawSignals842(g,r,k){
 if(!r.signal790)return;
 const plan=buildSignalPlan842(r,roadNeighbours760(r),{roadWidth,laneWidth,laneCount,canDrive,surface:fixtureRoadSurface857(),approachRun:signalApproachRun858,crosswalkFor:actualCrosswalk858,asphaltWidth:(q,n,e)=>{const w=e[3]||roadWidth(q);return w-2*metricShoulder783(w,laneWidth(q),q.side??ROAD_SIDE,!!e[2]);}});
 if(!plan)return;
 const heads=plan.approaches.map(a=>signalHead670(g,r,a));
 const byFrom=new Map(plan.approaches.map(a=>[a.fromKey,a]));
 junctionSignals670.set(k,{g,heads,plan,byFrom,r});
 for(const a of plan.approaches)signalApproachEdges858.set(a.stopEdgeFrom+'>'+a.stopEdgeTo,signalMarkerFor858(a));
}
function refreshSignals670(dt){
 roadClock670+=dt;
 for(const [k,item] of junctionSignals670){
  if(!roads.has(k)||roadMeshes.get(k)!==item.g){removeSignal858(k);continue;}
  for(const h of item.heads){
   const next=signalColor842(item.plan,h.group,roadClock670,signalOffset842(item.r));
   if(next!==h.last){h.last=next;for(let i=0;i<h.lenses.length;i++)h.lenses[i].material=i===next?signalLit670[i]:inactiveSignal670[i];if(h.top)h.top.material=signalLit670[next];}
  }
 }
}

// Draw static street parts by material and geometry across a handful of
// neighboring tiles. Signals, lamps, moving objects and foliage retain
// independent pivots. No data, hit testing, road shapes or shaders change.
const roadBatchSpan713=5*STEP,roadBatch713=new Map(),dirtyRoadBatch713=new Map(),
 cellPack713=new T.Matrix4(),sourcePack713=new T.Matrix4(),workPack713=new T.Matrix4(),pinPack713=new T.Matrix4();
const bucketRoadNodes760=new Map();
function registerRoadVisual760(x,z,remove=false){
 const name=Math.floor(x/roadBatchSpan713)+'|'+Math.floor(z/roadBatchSpan713),k=key(x,z);
 if(remove){const bucket=bucketRoadNodes760.get(name);bucket?.delete(k);if(bucket&&!bucket.size)bucketRoadNodes760.delete(name);return;}
 if(!bucketRoadNodes760.has(name))bucketRoadNodes760.set(name,new Map());
 bucketRoadNodes760.get(name).set(k,[x,z]);
}
function dirtyRoadVisual713(x,z){
 const i=Math.floor(x/roadBatchSpan713),j=Math.floor(z/roadBatchSpan713),name=i+'|'+j;
 if(dirtyRoadBatch713.has(name))return;
 const stale=roadBatch713.get(name);
 if(stale){
  for(const part of stale.parts)part.visible=true;
  for(const m of stale.group.children)m.dispose();
  stale.group.removeFromParent();
  roadBatch713.delete(name);
 }
 dirtyRoadBatch713.set(name,[i,j]);
}
function packStreetBatch713(name,i,j){
 const x=i*roadBatchSpan713,z=j*roadBatchSpan713,buckets=new Map(),parts=[],group=new T.Group();
 group.position.set(x,0,z);group.name='street-batch:'+name;
 for(const [sx,sz] of bucketRoadNodes760.get(name)?.values()||[]){
  const road=roadMeshes.get(key(sx,sz));if(!road)continue;
  for(const m of road.children){
   if(!m.isMesh||!m.visible||m.material?.transparent||Array.isArray(m.material)||m.isSkinnedMesh||m.renderOrder!==0||m.instanceColor||m.material?.wireframe||m.userData?.noRoadBatch)continue;
   if(!m.material||!m.geometry||m.geometry.groups.length>1&&Array.isArray(m.material))continue;
   const signature=[m.geometry.uuid,m.material.uuid,m.castShadow,m.receiveShadow,m.layers.mask].join('|');
   let list=buckets.get(signature);if(!list)buckets.set(signature,list=[]);
   list.push([m,sx-x,sz-z]);
  }
 }
 for(const list of buckets.values()){
  if(list.length<3)continue;
  const count=list.reduce((n,[m])=>n+(m.isInstancedMesh?m.count:1),0);
  const model=list[0][0],pack=new T.InstancedMesh(model.geometry,model.material,count);
  pack.castShadow=model.castShadow;pack.receiveShadow=model.receiveShadow;pack.layers.mask=model.layers.mask;
  let at=0;
  for(const [m,dx,dz] of list){
   m.updateMatrix();
   cellPack713.makeTranslation(dx,0,dz);
   sourcePack713.multiplyMatrices(cellPack713,m.matrix);
   if(m.isInstancedMesh){
    for(let k=0;k<m.count;k++){m.getMatrixAt(k,workPack713);
     pack.setMatrixAt(at++,pinPack713.multiplyMatrices(sourcePack713,workPack713));}
   }else pack.setMatrixAt(at++,sourcePack713);
   m.visible=false;parts.push(m);
  }
  pack.computeBoundingSphere();group.add(pack);
 }
 if(parts.length){roadGroup.add(group);roadBatch713.set(name,{group,parts});}
}
function flushRoadVisual713(limit=2){
 for(const [name,[i,j]] of dirtyRoadBatch713){
  dirtyRoadBatch713.delete(name);packStreetBatch713(name,i,j);
  if(--limit<1)break;
 }
}
function roadVisual(r){
 registerRoadVisual760(r.x,r.z);dirtyRoadVisual713(r.x,r.z);
 if(splineNode830(r))return metricSplineVisual830(r);
 if(needsGraphArt766(r)||junctionArms762(roadArms760(r))||streetCurves768().updated.has(key(r.x,r.z))||junctionDecor771().changed.has(key(r.x,r.z)))return metricVisual760(r);let k=key(r.x,r.z);let old=roadMeshes.get(k);if(old){roadGroup.remove(old);lamps.delete(old);}removeSignal858(k);let g=new T.Group();g.position.set(r.x,0,r.z);let n=roads.has(key(r.x,r.z-STEP)),s=roads.has(key(r.x,r.z+STEP)),e=roads.has(key(r.x+STEP,r.z)),w=roads.has(key(r.x-STEP,r.z));if(!n&&!s&&!e&&!w){if(r.outDz)n=s=true;else e=w=true}let ns=n||s,ew=e||w,lanes=laneCount(r),lw=laneWidth(r),rw=roadWidth(r),aw=lanes*lw;let sw=(rw-aw)/2;

 const strip=(alongX)=>{
  const span=ns&&ew?Math.max(0,(STEP-aw)/2):STEP;
  if(ns&&ew){for(const sign of [-1,1])if(span>.01){const shift=sign*(STEP-span)/2;bx(g,asphalt,alongX?shift:0,.045,alongX?0:shift,alongX?span:aw,.13,alongX?aw:span,false);}}
  else{
   // Keep the lane coordinates unchanged. The travelled surface now sheds water toward the gutters.
   bx(g,asphalt,0,.023,0,alongX?STEP:aw,.064,alongX?aw:STEP,false);
   roadRibbon(g,alongX,0,0,STEP,aw,[[-.50,.100],[-.33,.109],[0,.117],[.33,.109],[.50,.100]],'roadcrown',asphalt);
  }
  if(sw<=.03)return;
  const across=ns&&ew?Math.min(STEP,aw):0;
  const pieces=across>0?[[(-STEP-across)/4,(STEP-across)/2],[(STEP+across)/4,(STEP-across)/2]]:[[0,STEP]];
  for(const [center,len] of pieces){if(len<.07)continue;for(let sg of [-1,1]){
   let side=sg*(aw/2+sw/2),curb=sg*(aw/2+.075);
   if(sw>=.44)streetShoulder(g,alongX,center,len,sg,aw,sw,ns&&ew);
   else{
    bx(g,concrete,alongX?center:side,.115,alongX?side:center,alongX?len:sw,.23,alongX?sw:len,false);
    bx(g,curbmat,alongX?center:curb,.135,alongX?curb:center,alongX?len:.15,.26,alongX?.15:len,false);
   }
  }}
  if(!(ns&&ew)&&sw>.75)for(let sg of [-1,1]){let dr=sg*(aw/2-.28);bx(g,drainMat,alongX?0:dr,.113,alongX?dr:0,alongX?.55:.34,.025,alongX?.34:.55,false);for(let i=-2;i<=2;i++)bx(g,silver,(alongX?i*.085:dr),.128,(alongX?dr:i*.085),alongX?.025:.30,.016,alongX?.30:.025,false);}
 };
 if(ew)strip(true);if(ns)strip(false);addStreetTrim620(g,r,ns,ew,aw,sw,n,s,e,w);
 // The planted threshold breaks up long grey avenues without obstructing the roadway.
 if(!(ns&&ew)&&sw>=1.65&&(Math.abs(r.x/STEP+2*r.z/STEP)%4===1)){
  const side=-(aw/2+sw*.70),alongX=ew;
  const x=alongX?0:side,z=alongX?side:0;
  bx(g,curbmat,x,.256,z,alongX?4.4:.86,.12,alongX?.86:4.4,false);
  bx(g,soilMat,x,.324,z,alongX?4.22:.70,.047,alongX?.70:4.22,false);
  for(const offset of [-1.35,0,1.35]){
   const sh=hedge(g,x+(alongX?offset:0),z+(alongX?0:offset),alongX?1.17:.65,alongX?.65:1.17,.51);sh.position.y+=.32;
  }
 }
 if(ns&&ew){
  drawSignals842(g,r,k);
  crossingDetails(g,aw,rw,n,s,e,w);bx(g,asphalt,0,.053,0,aw,.13,aw,false);for(let sg of [-1,1]){let cp=sg*Math.min(aw/2+1.0,6.4);for(let i=-aw/2+.45;i<aw/2;i+=1.05){if(sg===1?s:n)bx(g,roadPaint,i,.181,cp,.49,.016,1.8,false);if(sg===1?e:w)bx(g,roadPaint,cp,.181,i,1.8,.016,.49,false)}
  if(sw>=1&&aw<17){let side=sg*(aw/2+sw*.58);for(let b of [-1,1]){bx(g,roadYellow,side,.271,b*(aw/2+.57),.78,.04,.56,false);bx(g,roadYellow,b*(aw/2+.57),.271,side,.56,.04,.78,false)}}

 }}
 else {
  for(let i=0;i<=lanes;i++){let p=-aw/2+i*lw,edge=i===0||i===lanes,center=!r.oneWay&&i===lanes/2&&lanes>1,m=center?roadYellow:roadPaint;let length=edge||center?STEP:5;if(ew)bx(g,m,0,.127,p,length,.015,.12,false);if(ns)bx(g,m,p,.127,0,.12,.015,length,false)}
  drawRoadArrows(g,r,lanes,lw);
  if(!r.oneWay&&(Math.abs(r.x/STEP-3*r.z/STEP)%5===1))resurfacing(g,r,ew?'x':'z',aw,lw);
  if(Math.abs(r.x+r.z)/STEP%5===0)streetLamp857(g,r,ew,rw);
  streetscape(g,r,ns,ew,aw,sw,lanes);
  if((Math.abs(r.x+r.z)/STEP)%3===0){
   const hx=ns?aw*.23:0,hz=ew?aw*.23:0;
   mesh(cylGeo,drainMat,g,hx,.115,hz,.69,.010,.69,false);
   mesh(cylGeo,inspectionLid,g,hx,.124,hz,.60,.010,.60,false);
   for(let n=-1;n<=1;n++)bx(g,drainMat,hx+n*.123,.133,hz,.025,.009,.34,false);
  }
 }
 clipWoods650(r.x,r.z,Math.max(STEP,rw)/2,Math.max(STEP,rw)/2);for(let a of ambientTrees){if(Math.abs(a.x-r.x)<rw/2+2&&Math.abs(a.z-r.z)<rw/2+2)a.t.visible=false}
 clearLegacyJunctionMouth761(g,r); batch(g);roadGroup.add(g);roadMeshes.set(k,g);renderer.shadowMap.needsUpdate=true;}
// Half of each metred link is drawn from each end. Old 10/12m tiles are retained as-is.
// An older sidewalk used to remain drawn across a newly connected T.
function clearLegacyJunctionMouth761(g,r){
 const links=roadNeighbours760(r),legacy=links.filter(([,e])=>e[2]==null),newer=links.filter(([,e])=>e[2]!=null);
 for(const [peer,e] of newer){
  const along=peer.x!==r.x;
  const sideWidths=legacy.filter(([p])=>(p.x!==r.x)!==along).map(([p,b])=>b[3]||roadWidth(p));
  if(!sideWidths.length)continue;
  const edge=Math.max(...sideWidths)/2,sg=Math.sign(along?peer.x-r.x:peer.z-r.z),width=Math.max(2.8,e[3]-2*(r.side??ROAD_SIDE));
  const reach=Math.min(Math.hypot(peer.x-r.x,peer.z-r.z),edge+.33),mid=(reach-.12)*sg/2;
  bx(g,asphalt,along?mid:0,.222,along?0:mid,along?reach+.12:width,.049,along?width:reach+.12,false);
  if(reach>=edge-.12)for(let x=-width/2+.48;x<width/2-.22;x+=.84)
   bx(g,roadPaint,along?sg*(edge-.68):x,.251,along?x:sg*(edge-.68),along?1.01:.40,.012,along?.40:1.01,false);
 }
}
const bendGeoCache764=new Map();
function renderBendBand764(g,bend,r0,r1,y,material){
 if(r1-r0<.015)return;
 const {h,x,z}=bend,k=[h,x,z,r0,r1,y].join(':');
 let geo=bendGeoCache764.get(k);
 if(!geo){
  const p=[],uv=[],idx=[],n=22;
  for(let i=0;i<=n;i++){
   const a=i/n*Math.PI*.5;
   for(const r of [r0,r1]){
    const xx=x*(h-Math.sin(a)*r),zz=z*(h-Math.cos(a)*r);
    p.push(xx,y,zz);uv.push(xx*.39,zz*.39);
   }
   if(i){const a=2*i-2,b=a+1,c=a+2,d=a+3;
    if(x*z>0)idx.push(a,b,c,c,b,d);else idx.push(a,c,b,c,d,b);
   }
  }
  geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();bendGeoCache764.set(k,geo);
 }
 const m=new T.Mesh(geo,material);m.receiveShadow=true;g.add(m);
}
function edgeDirection781(r,arm){
 const links=roadNeighbours760(r),other=arm.axis==='x'?'z':'x';
 const peer=links.find(([p])=>p[other]===r[other]&&Math.sign(p[arm.axis]-r[arm.axis])===arm.sign)
  ??links.find(([p])=>p[other]===r[other]);
 if(!peer)return 0;
 const [q]=peer,away=canDrive(r,q),inward=canDrive(q,r);
 return away===inward?0:Math.sign(q[arm.axis]-r[arm.axis])*(away?1:-1);
}
function paintRoadArrow781(g,x,z,yaw,scale=1){
 const m=new T.Mesh(roadArrowGeo,roadPaint);m.name='one-way-arrow';m.position.set(x,.168,z);m.rotation.y=yaw;
 m.scale.set(scale,1,scale);g.add(m);
}
function renderBend764(g,r,bend,side){
 const width=bend.h*2,shoulder=metricShoulder783(width,laneWidth(r),side,!!bend.flow781),asph=width-2*shoulder;
 renderBendBand764(g,bend,0,width,.135,asphalt);
 if(shoulder>.02){
  for(const inner of [true,false]){
   const from=inner?0:width-shoulder,to=inner?shoulder:width;
   renderBendBand764(g,bend,from,to,.233,concrete);
   const border=inner?to:from;
   renderBendBand764(g,bend,border-.075,border+.075,.239,curbmat);
  }
 }
 const lanes=Math.max(1,Math.round(asph/laneWidth(r)));
 for(let i=0;i<=lanes;i++){
  const q=shoulder+.03+(asph-.06)*i/lanes,center=i*2===lanes&&!bend.flow781&&!r.oneWay;
  renderBendBand764(g,bend,Math.max(shoulder,q-.048),Math.min(width-shoulder,q+.048),.148,center?roadYellow:roadPaint);
 }
 if(bend.flow781){
  for(let i=0;i<lanes;i++){
   const lateral=(i-(lanes-1)/2)*asph/lanes,p=turnPose(bend,Math.PI/4,lateral);
   const radius=bend.h-bend.x*bend.z*bend.flow781*lateral;
   paintRoadArrow781(g,p.x,p.z,p.heading,Math.min(.91,radius*.32));
  }
 }
}
function splineBand830(g,points,offset,width,y,material){
 if(points.length<2||width<=.001)return;
 const positions=[],uvs=[],indices=[];
 let dist=0;
 for(let i=0;i<points.length;i++){
  const v=points[i];if(i)dist+=Math.hypot(v.x-points[i-1].x,v.z-points[i-1].z);
  for(const side of [-1,1]){const w=offset+side*width/2;positions.push(v.x-g.position.x+v.dz*w,y,v.z-g.position.z-v.dx*w);uvs.push(side===-1?0:1,dist/5);}
  if(i){const a=2*i-2,b=a+1,c=a+2,d=a+3;indices.push(a,d,b,a,c,d);}
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));geo.setIndex(indices);geo.computeVertexNormals();
 const mesh=new T.Mesh(geo,material);mesh.receiveShadow=true;g.add(mesh);
}
function metricSplineVisual830(r){
 const k=key(r.x,r.z),old=roadMeshes.get(k);if(old){old.removeFromParent();lamps.delete(old);}
 removeSignal858(k);
 const g=new T.Group();g.position.set(r.x,0,r.z);
 const links=roadNeighbours760(r),junction=links.length>=3;
 for(const [q,e] of links){
  const f=e[0]===k,a=f?r:q,b=f?q:r,c=roadCubic830(a,b,e),points=cubicSamples830(c,f?0:1,.5,.85);
  const w=e[3]||roadWidth(r),lw=laneWidth(r),flow=e[2]?(f?e[2]:-e[2]):0,side=metricShoulder783(w,lw,r.side??ROAD_SIDE,!!flow),asph=w-2*side,lanes=Math.max(1,Math.round(asph/lw));
  splineBand830(g,points,0,w,.075,asphalt);
  const marked=junction?points.filter(v=>Math.hypot(v.x-r.x,v.z-r.z)>w/2+.18):points;
  for(const sign of [-1,1]){
   splineBand830(g,marked,sign*(asph/2+side/2),side,.145,concrete);
   splineBand830(g,marked,sign*(asph/2+.055),.11,.157,curbmat);
  }
  for(let i=0;i<=lanes;i++){
   const p=-asph/2+i*asph/lanes,center=lanes%2===0&&i===lanes/2&&!flow;
   splineBand830(g,marked,p,.105,.17,center?roadYellow:roadPaint);
  }
  if(flow&&marked.length>3){
   const v=marked[Math.floor(marked.length/2)],yaw=Math.atan2(v.dx*flow,v.dz*flow);
   for(let i=0;i<lanes;i++){const off=(i-(lanes-1)/2)*asph/lanes;paintRoadArrow781(g,v.x-r.x+v.dz*off,v.z-r.z-v.dx*off,yaw,.78);}
  }
 }
 if(junction){
  const radius=Math.max(...links.map(([q,e])=>(e[3]||roadWidth(r))/2));
  const mesh=new T.Mesh(new T.CircleGeometry(radius,48).rotateX(-Math.PI/2),asphalt);mesh.position.y=.088;mesh.receiveShadow=true;g.add(mesh);
 }
 if(junction)drawSignals842(g,r,k);
 for(const a of splineFootprints830(r))clipWoods650(a.x,a.z,a.w/2,a.d/2);
 batch(g);roadGroup.add(g);roadMeshes.set(k,g);renderer.shadowMap.needsUpdate=true;
}

function metricVisual760(r){
 const k=key(r.x,r.z),old=roadMeshes.get(k);if(old){old.removeFromParent();lamps.delete(old);}
 removeSignal858(k);
 const g=new T.Group();g.position.set(r.x,0,r.z);
 const all=roadArms760(r),bend=streetCurves768().turns.get(k),arms=curveArms768(r,all);
 const decor=junctionDecor771(),nearJunction=decor.changed.has(k);
 const baseSide=(r.side??ROAD_SIDE),paintAt=(along,at,y,offset,len,wide,material)=>{
  if(len<=.03)return;
  return bx(g,material,along?at:offset,y,along?offset:at,along?len:wide,.021,along?wide:len,false);
 };
 for(const a of arms){
  if(a.len<.009)continue;
  const along=a.axis==='x',w=a.width;
  const flow=edgeDirection781(r,a),lw=laneWidth(r),side=metricShoulder783(w,lw,baseSide,!!flow),asph=w-2*side,lanes=Math.max(1,Math.round(asph/lw));
  bx(g,asphalt,a.x-r.x,.075,a.z-r.z,a.w,.119,a.d,false);
  for(const sign of [-1,1])for(const s of decorateSlices771(r,a,decor.inset.get(decorateKey771(r,a.axis,a.sign,sign)))){
   const at=along?s.x-r.x:s.z-r.z;
   if(side>=.44)streetShoulder(g,along,at,s.len,sign,asph,side,nearJunction);
   else paintAt(along,at,.16,sign*(asph/2+side/2),s.len,side,concrete);
  }
  for(const s of decorateSlices771(r,a,decor.inset.get(decorateKey771(r,a.axis,a.sign,0)))){
   const at=along?s.x-r.x:s.z-r.z;
   for(let i=0;i<=lanes;i++){
    const edge=i===0||i===lanes,center=lanes%2===0&&i===lanes/2&&!flow,p=-asph/2+i*asph/lanes;
    const mark=edge||center?s.len:Math.min(3.4,s.len*.73);
    paintAt(along,at,.15,p,mark,.105,center?roadYellow:roadPaint);
   }
   if(flow&&s.len>=2.75){
    const yaw=along?flow*Math.PI/2:flow>0?0:Math.PI;
    for(let i=0;i<lanes;i++){
     const l=(i-(lanes-1)/2)*asph/lanes;
     paintRoadArrow781(g,along?at:l,along?l:at,yaw,Math.min(1,s.len/3.5));
    }
   }
  }
 }
 for(const {along,at,stripe,asph} of decor.zebras.get(k)||[]){
  const n=Math.max(2,Math.round((asph-.65)/1.05));
  for(let i=0;i<n;i++)paintAt(along,at,.175,(i-(n-1)/2)*1.05,stripe,.43,roadPaint);
 }
 // A two-arm corner is a curve, not an intersection and needs no crosswalk.
 if(bend)renderBend764(g,r,bend,baseSide);
 if(all.length>=3&&junctionArms762(all))drawSignals842(g,r,k);
 if(!nearJunction&&arms.some(a=>a.len>=4)&&(r.light790||((Math.abs(r.x*13+r.z*17)%37)<6))){
  const a=arms.find(a=>a.len>=4),along=a.axis==='x';
  streetLamp857(g,r,along,a.width,along?a.x-r.x:a.z-r.z);
 }
 for(const a of bend?roadFootprints762(r):arms)clipWoods650(a.x,a.z,a.w/2,a.d/2);
 batch(g);roadGroup.add(g);roadMeshes.set(k,g);renderer.shadowMap.needsUpdate=true;
}
function addRoad(x,z,type='road',seed=false,settings={}){x=snap(x);z=snap(z);let k=key(x,z);if(roads.has(k))return false;let r={x,z,type,...settings};roads.set(k,r);state.roads.push(r);if(seed)return true;state.counts.road=(state.counts.road||0)+1;roadVisual(r);for(const [a,b] of [[STEP,0],[-STEP,0],[0,STEP],[0,-STEP]]){let p=roads.get(key(x+a,z+b));if(p)roadVisual(p)}return true}
function addLot(type,x,z,w,d,seed=false,zone,bw,bd,floors,layout,design='',staging=false,auto=false,facing=null,privateWork=false){
 if(type==='cityHall'){w=bw=30;d=bd=40;floors=5;layout=createLayout(30,40,'B');}
 if(type==='parkingUnderground'){
  w=UNDERGROUND_WIDTH;d=UNDERGROUND_LENGTH;bw=bd=0;floors=1;
  layout={...createLayout(w,d,'G'),undergroundDepth760:parkingDepth(layout?.undergroundDepth760)};
 }
 let o={id:nextid++,type,x,z,w,d,bw,bd,floors,zone:zone||defs[type][7]||0,architectureVersion:ARCHITECTURE_VERSION};
 if(Number.isFinite(facing))o.facing769=facing;
 if(design==='random')design='';
 if(exteriorType757(type,design)?.[0])o.exterior757=design;
 if(!NON_BUILDING840.has(type)||type==='parkingGarage')o.architectureChoice841=chooseArchitecture841(o,state.lots);
 if(validLayout(layout,w,d))o.layout={...layout};
 if(type==='contractor')o.contractor788={kind:'general',next:privateNow830()};
 if(type!=='themePark'&&staging&&o.layout&&(!natureType(type)||type==='parkingGarage')){
  const target=Math.min(floorNumber751(floors,defaultFloors[type]||1),siteFloorCap856(type,{w,d,layout,bw,bd})??Number.MAX_SAFE_INTEGER);
  o.floors=firstFloors(type,target,auto);
  if(privateWork&&multiHome(type))installResidentialBasement875(o,Math.min(target,o.floors+nextHousingStage(type,o.floors)),true);
  o.job758=buildingJob(privateWork?privateNow830():buildNow758(),0,o.floors);if(privateWork)o.job758.private830=true;
  if(!companyRoles790[type]&&type!=='contractor'){
   const paint=nearCompany790(o,'paint'),exterior=nearCompany790(o,'exterior');
   if(paint){o.job758.paintBy790=paint.id;o.job758.span=Math.max(28,o.job758.span-5);}
   if(exterior){o.job758.exteriorBy790=exterior.id;o.job758.span=Math.max(24,o.job758.span-5);}
  }
  if(auto&&canGrow(type))o.growth758={goal:Math.min(growthCap856(type)??target,target),ready:0};
  if(isShop856(type)||type==='tower')o.growthInit856=true;
 }registerBuilding865(state,o,defs);state.lots.push(o);buildLot(o);if(!seed)state.counts[type]=(state.counts[type]||0)+1;return o}
function seedTown(){for(let x=-120;x<=140;x+=STEP){addRoad(x,0,'road',true);addRoad(x,70,'road',true)}for(let z=-70;z<=120;z+=STEP){addRoad(-90,z,'road',true);addRoad(30,z,'avenue',true);addRoad(130,z,'avenue',true)}
 for(let x=-68;x<=12;x+=20){addLot('house',x,19,16,22,true);addLot('house',x,53,16,22,true);if(x<0)addLot('house',x,-20,16,24,true)}
 addLot('shop',59,22,28,28,true);addLot('contractor',99,22,36,28,true);addLot('office',58,-25,26,36,true);addLot('tower',99,-28,39,40,true);addLot('mansion',96,53,46,24,true);addLot('park',57,53,24,24,true);addLot('apartment',-110,22,32,30,true);addLot('field',-130,-50,60,70,true);addLot('water',-111,78,34,34,true);addLot('koban',14,-20,16,24,true);addLot('power',-36,-52,28,30,true);}
if(saved){const rs=state.roads.slice(),ls=state.lots.slice();const fixedEdges=fixStoredRoadGrid783(rs,state.roadEdges760,ROAD_LANE_W,ROAD_SIDE);if(fixedEdges)state.roadEdges760=fixedEdges;state.roads=[];state.lots=[];for(let r of rs){let k=key(r.x,r.z);roads.set(k,r);state.roads.push(r)}for(let r of rs)roadVisual(r);for(let o of ls){state.lots.push(o);nextid=Math.max(nextid,o.id+1);buildLot(o)}}else {seedTown();for(const road of roads.values())roadVisual(road);}
migrateBuildingNumbers865(state,defs);
// Grade-separated expressway state is not part of the street node graph.
let highwayLanes830=4,highwayMesh830=null,highwayBoxesCache830=null,expressGraph830=null,expressRevision830=0;
function highwayTool830(){return selected==='expressway830'||selected==='interchange830';}
function highwayObstacleBoxes830(){return highwayBoxesCache830||(highwayBoxesCache830=highwayBoxes830(state.highway830));}
function highwayBlock830(b){return !cityContains850(state.city850,b.x,b.z,b.w,b.d)||state.lots.some(o=>intersects(b.x,b.z,b.w,b.d,o))||state.roadJobs790.some(j=>blockCorridors(j).some(o=>intersects(b.x,b.z,b.w,b.d,o)));}
function expressPlan830(a,b){
 const ground=[...roads.values()],opts={bound:B,blocked:highwayBlock830,lowRoadBlocked:box=>ground.some(r=>roadFootprints762(r).some(o=>intersects(box.x,box.z,box.w,box.d,o)))};
 const p=selected==='interchange830'?planRamp830(state.highway830,a,b,ground,opts):planHighway830(state.highway830,a,b,highwayLanes830,opts);
 return Object.assign(p.parts.map(bounds=>({bounds})),p,{highway830:true,blocked:!p.ok});
}
function redrawHighway830(){
 highwayBoxesCache830=null;expressGraph830=highwayGraph830(state.highway830);expressRevision830++;
 if(highwayMesh830){scene.remove(highwayMesh830);const mats=new Set();highwayMesh830.traverse(m=>{m.geometry?.dispose();if(m.material)mats.add(m.material);});for(const m of mats){m.map?.dispose();m.dispose();}}
 highwayMesh830=createHighwayVisual830(T,state.highway830,(x,z,w,d)=>free(x,z,w,d,true)&&![...roads.values()].some(r=>roadFootprints762(r).some(b=>intersects(x,z,w,d,b))));
 scene.add(highwayMesh830);
}
function inspectExpressway830(h){
 inspectedParcel830=null;inspectedLot=null;$('#coverageLot770').hidden=true;$('#inspectActions').hidden=true;$('#inspect').hidden=false;const s=h.item,r=h.kind==='ramp';
 $('#inspectname').textContent=r?'インターチェンジ':'高速道路（高架）';
 const connected=roads.get(key(s.street?.x,s.street?.z));
 $('#inspectdata').innerHTML=(r?'流入・流出 1車線ずつ<br>制限速度 40km/h<br>一般道接続：'+(connected?'あり':'なし')+'<br>本線への接続：'+(s.dir>0?'順方向':'逆方向'):'道路幅 '+highwayWidth830(s.lanes)+'m<br>対面・全 '+s.lanes+' 車線<br>延長 '+fmt(measurePath830(s.path).length)+'m<br>制限速度 90km/h<br>高さ 7.5m<br>一般道へはICのみ接続<br>IC '+state.highway830.ramps.filter(r=>r.segmentId===s.id).length+'箇所')+'<br><button type="button" id="removeExpress830">この'+(r?'IC':'高速区間')+'を撤去</button>';
 $('#removeExpress830').onclick=()=>{if(!confirm(r?'このICを撤去しますか？':'この高速区間と接続ICを撤去しますか？（一般道は残ります）'))return;removeHighway830(state.highway830,s.id);redrawHighway830();$('#inspect').hidden=true;refreshZones();updateUI();};
}
function tryEnterHighway830(a){
 if(!expressGraph830||state.highway830.ramps.length<2||a.expressCooldown830>0||Math.random()>.65)return false;
 const node=a.to,entry=state.highway830.ramps.find(r=>Math.hypot(r.street.x-node.x,r.street.z-node.z)<.2);
 if(!entry)return false;
 let choices=[];
 for(const exit of state.highway830.ramps){if(!roads.has(key(exit.street.x,exit.street.z)))continue;const route=highwayRoute830(expressGraph830,entry.id,exit.id,a.idx%2);if(route)choices.push(route);}
 if(!choices.length)return false;
 const route=choices[Math.floor(Math.random()*choices.length)],start=flowingPose660(a.prev660,a.from,a.to,1,a.idx||0,false,{x:0,z:0,heading:0});
 route.path.unshift({x:start.x,z:start.z,y:0,speed:6});Object.assign(route,measurePath830(route.path));
 a.expressRoute830=route;a.expressS830=0;a.expressSpeed830=a.v692||6;a.expressRev830=expressRevision830;a.from=a.to=null;return true;
}
function moveExpresswayVehicle830(a,dt){
 const route=a.expressRoute830;
 if(a.expressRev830!==expressRevision830){a.expressRoute830=null;a.expressCooldown830=20;startTraffic(a,a.idx||0);return;}
 let p=highwayJourneyPose830(route,a.expressS830);if(!p){a.expressRoute830=null;return;}
 let want=p.speed;
 // Car follows its lane, including slowing for the ramp and for vehicles ahead.
 for(const b of cars){if(b===a||b.expressRoute830?.fromId!==route.fromId||b.expressRoute830?.toId!==route.toId||b.idx%2!==a.idx%2)continue;const delta=b.expressS830-a.expressS830;if(delta>0&&delta<35)want=Math.min(want,Math.max(0,(delta-6)/1.5));}
 a.expressSpeed830+=clamp(want-a.expressSpeed830,-dt*4,dt*2.5);
 const nextS=Math.min(route.length,a.expressS830+Math.max(0,a.expressSpeed830)*dt),nextPose=highwayJourneyPose830(route,nextS);
 if(!nextPose){a.expressSpeed830=0;return;}
 const q={...nextPose,y:nextPose.y+.13},d=dims855(a.g);let preview=null;
 if(roadSpace855.needsPreview(a,q,d)){const points=[q];for(let m=nextS+.9;m<Math.min(route.length,nextS+28);m+=.9){const v=highwayJourneyPose830(route,m);if(v)points.push({...v,y:v.y+.13});}
  const exit=roads.get(key(route.exit.x,route.exit.z)),next=exit&&(a.rampNext857||pickNext(exit,null));if(next){a.rampNext857=next;for(let i=0;i<=12;i++){const v=flowingPose660(null,exit,next,i/12,a.idx||0,false,{});points.push({...v,y:.13});}}
  preview={points,maneuver:false};
 }
 if(!onRoad855(a,a.g,q,dt,false,preview)){a.expressSpeed830=0;return;}
 a.expressS830=nextS;
 if(a.expressS830>=route.length){a.g.position.set(nextPose.x,nextPose.y+.13,nextPose.z);a.g.rotation.y=nextPose.heading;const n=roads.get(key(route.exit.x,route.exit.z));a.expressRoute830=null;a.expressCooldown830=35;a.from=n||null;a.to=n?(a.rampNext857||pickNext(n,null)):null;a.rampNext857=null;a.future857=[];a.prev660=null;a.t=0;a.v692=Math.min(7,a.expressSpeed830);if(!a.to)startTraffic(a,a.idx||0);return;}
 p=highwayJourneyPose830(route,a.expressS830);a.g.position.set(p.x,p.y+.13,p.z);a.g.rotation.y=p.heading;a.g.visible=trafficVisible660(p.x,p.z,420,true);
}

let roadSettings={lanes:2,laneW:ROAD_LANE_W,side:ROAD_SIDE,oneWay:false,reverse:false};let selected=null,category='road',zoneMode=null,roadStart=null,lotW=12,lotD=16,zoneSize=0,preview=null,hover=new T.Vector3(),hovered=false,ghost=new T.Mesh(boxGeo,new T.MeshBasicMaterial({color:0xa7eaaa,transparent:true,opacity:.45,depthWrite:false}));ghost.visible=false;ghost.position.y=.22;scene.add(ghost);
const roadPreview=new T.Group();roadPreview.visible=false;scene.add(roadPreview);
const placingRoad=()=>defs[selected]?.[6]==='road'&&mode==='orbit';
const placingVehicleRoad766=()=>placingRoad()&&selected!=='walkway';
let roadPick766=null,roadEnd766=null,roadEndReady766=false,roadAlign768=null,roadCurveControl830=null;
 const roadShape830=()=>highwayTool830()?'grid':roadSettings.shape||'grid';
function resetRoadDraft766(){
 roadPick766=roadStart=roadEnd766=roadAlign768=roadCurveControl830=null;roadEndReady766=false;roadPreviewKey='';
}
function pickRoadStart767(p){
 if(!p||roadStart)return;
 const q=touchRoadAnchor766(p);if(roadPick766?.x===q.x&&roadPick766?.z===q.z)return;
 roadPick766=q;roadPreviewKey='';refreshRoadPreview();
}
function touchRoadAnchor766(p){
 if(highwayTool830())return snapHighwayAnchor830(state.highway830,p,selected,roads.values());
return snapRoad830(p,roadEdges766());}
let cached766=null,cachedRoadSource766=null;
function roadEdges766(){
 const edges=roadGraph760();
 if(edges===cachedRoadSource766)return cached766;
 cachedRoadSource766=edges;cached766=[];
 for(const [k,a] of roads)for(const [b,e] of edges.links.get(k)||[])if(k===e[0])cached766.push([a,b,e[2],e[3]||roadWidth(a),e[4]]);
 return cached766;
}
function dragRoad766(p,g){
 if(highwayTool830()){if(p&&roadStart&&g){roadEnd766=touchRoadAnchor766(p);roadAlign768=null;roadPreviewKey="";}return;}

 if(!roadStart||!g||!p)return;
 if(roadShape830()!=='grid'){
  if(Math.hypot(p.x-g.down.x,p.z-g.down.z)<1.1&&!g.axis)return;
  g.axis='free';roadAlign768=null;roadEnd766=roadShape830()==='curve'&&!roadCurveControl830?streetPoint762(p.x,p.z):touchRoadAnchor766(p);roadPreviewKey='';return;
 }
 const dx=p.x-g.down.x,dz=p.z-g.down.z;
 if(!g.axis){
  const ax=Math.abs(dx),az=Math.abs(dz);
  if(Math.max(ax,az)<1.15)return;
  // Lock the axis once the movement clearly leaves the start point.
  if(Math.abs(ax-az)<.45&&Math.max(ax,az)<3.5)return;
  g.axis=ax>=az?'x':'z';
 }
 const axis=g.axis,across=axis==='x'?'z':'x',from=roadStart[axis],raw=mapMetre(p[axis]);
 let at=raw,best=Infinity;
 for(const [a,b,f,w,m] of roadEdges766()){
  if(m?.spline830||a[axis]!==b[axis])continue;
  if(roadStart[across]<Math.min(a[across],b[across])||roadStart[across]>Math.max(a[across],b[across]))continue;
  const gap=Math.abs(a[axis]-p[axis]);
  if(gap>w/2+.30||gap>=best||Math.sign(a[axis]-from)!==Math.sign(raw-from))continue;
  at=a[axis];best=gap;
 }
 let terminal=null;
 for(const t of streetCurves768().terminal){
  if(t.axis!==axis||Math.sign(from-t.r[axis])!==t.sign||Math.abs(p[axis]-t.r[axis])>t.cap+.85)continue;
  const offset=t.r[across]-roadStart[across],gap=Math.hypot(p[axis]-t.r[axis],offset);
  if(Math.abs(offset)>t.width/2+.12||Math.abs(p[across]-t.r[across])>t.width/2+.75||gap>=best)continue;
  terminal=t;best=gap;at=t.r[axis];
 }
 const q={...roadStart,[axis]:at};
 const align=terminal&&terminal.r[across]!==roadStart[across]?{axis,from:{...roadStart,[across]:terminal.r[across]},to:{x:terminal.r.x,z:terminal.r.z}}:null;
 if(JSON.stringify(roadAlign768)!==JSON.stringify(align)){roadAlign768=align;roadPreviewKey='';}
 if(!roadEnd766||roadEnd766.x!==q.x||roadEnd766.z!==q.z){roadEnd766=q;roadPreviewKey='';}
}
function roadBack766(){
 if(!placingVehicleRoad766()||!roadStart)return;
 if(roadEnd766){roadEnd766=roadAlign768=null;roadEndReady766=false;}
 else if(roadCurveControl830){roadCurveControl830=null;}else {roadPick766=roadStart;roadStart=null;}
 roadPreviewKey='';refreshRoadPreview();
}
function alignRoad768(){
 if(!placingVehicleRoad766()||moveMode||!roadEndReady766||!roadAlign768)return;
 roadStart=roadAlign768.from;roadPick766=roadStart;roadEnd766=roadAlign768.to;roadAlign768=null;
 roadPreviewKey='';refreshRoadPreview();
}
function roadPrice766(plan){if(plan.highway830)return plan.price||0;return Math.round(plan.metres/10*defs.road[3]*roadWidth(roadSettings)/10)}
function roadOK766(plan){return !!(plan?.metres&&canBuildRoad(plan)&&roadPrice766(plan)<=state.money)}
function roadAction766(){
 if(!placingVehicleRoad766()||moveMode)return;
 if(!roadStart){
  if(!roadPick766)return;
  roadStart={...roadPick766};roadEnd766=null;roadEndReady766=false;roadPreviewKey='';refreshRoadPreview();return;
 }
 if(!roadEnd766||!roadEndReady766||roadAlign768)return;
 if(!highwayTool830()&&roadShape830()==='curve'&&!roadCurveControl830){roadCurveControl830={...roadEnd766};roadEnd766=null;roadEndReady766=false;roadPreviewKey='';refreshRoadPreview();return;}
 const plan=roadPlan(roadStart,roadEnd766);
 if(!roadOK766(plan)){roadPreviewKey='';refreshRoadPreview();return;}
 if(plan.highway830){addHighwayPlan830(state.highway830,plan);state.money-=roadPrice766(plan);resetRoadDraft766();hovered=false;redrawHighway830();refreshZones();updateUI();refreshRoadPreview();toast(plan.message+" を整備");return;}
 connectRoadPlan760(plan);state.money-=roadPrice766(plan);
 resetRoadDraft766();hovered=false;refreshZones();updateUI();refreshRoadPreview();toast(plan.metres+'mの道路を整備');
}
function makeRoadPin(color,inner,outer){
 const material=new T.MeshBasicMaterial({color,transparent:true,opacity:.96,depthWrite:false,depthTest:false,toneMapped:false});
 const pin=new T.Mesh(new T.RingGeometry(inner,outer,32),material);
 pin.rotation.x=-Math.PI/2;pin.renderOrder=1004;pin.visible=false;scene.add(pin);return pin;
}
const roadOriginPin=makeRoadPin(0xffda90,1.95,2.65),roadTargetPin=makeRoadPin(0xc8ef9b,1.35,1.87);
const roadControlPin830=makeRoadPin(0xc7a6ff,1.45,2.05);
function syncRoadProgress(plan,footBlocked=false){
 if(highwayTool830()){
 const p=$('#roadGridStatus'),a=$('#roadCommit766'),b=$('#roadBack766');$('#roadAlign768').hidden=true;
 a.textContent=roadStart?'設置を確定':'始点を決定';a.disabled=moveMode||(roadStart?!roadEndReady766||!roadOK766(plan):!roadPick766);b.disabled=moveMode||!roadStart;
 p.textContent=moveMode?'地図移動中':!roadStart?selected==='interchange830'?'① 一般道か高速道路を選び、始点を決定':'① 始点を選択して決定':!roadEndReady766?'② 始点から終点までドラッグ':!plan?.ok?(plan?.message||'接続点を選んでください'):roadPrice766(plan)>state.money?'資金不足':plan.message+' ・ '+moneyFmt(plan.price);return;
 }

 if(selected==='walkway'){
  const p=$('#roadGridStatus');if(!p)return;
  p.textContent=moveMode?'地図移動中':!roadStart?'① 歩道の始点をタップ':!plan?'② 終点をタップ':footBlocked?'最大2列、または他の敷地と重なっています':plan.length?'② 終点をタップで確定 ・ '+plan.length*WALK_STEP+'m':'新しく敷けるマスなし';return;
 }
 const progress=$('#roadGridStatus');if(!progress)return;
 const action=$('#roadCommit766'),back=$('#roadBack766'),align=$('#roadAlign768');
 align.hidden=!roadAlign768||!roadEndReady766||moveMode;
 const control=roadStart&&roadShape830()==='curve'&&!roadCurveControl830;
 action.textContent=control?'曲がる位置を決定':roadStart?'道路を設置':'始点を決定';
 action.disabled=moveMode||(roadStart?!roadEndReady766||!!roadAlign768||(!control&&!roadOK766(plan)):!roadPick766);
 back.disabled=moveMode||!roadStart;
 const msg=moveMode?'地図移動中':!roadStart?roadPick766?'① 始点を確認して「始点を決定」':'① タップかドラッグで始点を選ぶ':
  control?'② 曲がる位置までドラッグして決定':!roadEnd766?(roadCurveControl830?'③ 紫の点から終点へドラッグ':'② 黄色の始点から指で伸ばす'):roadAlign768?'既設道路の芯とずれています。「芯を合わせる」で補正':!plan?.metres?(plan?.reason||'新しく敷ける区間がありません'):
  !canBuildRoad(plan)?'この区間は道路・歩道・敷地と重なっています':roadPrice766(plan)>state.money?'資金が不足しています':
  (roadEndReady766?'③ 道路を設置 ・ ':'② 指を離すと終点 ・ ')+plan.metres+'m';
 if(progress.textContent!==msg)progress.textContent=msg;
}

const roadPreviewPlane762=new T.PlaneGeometry(1,1);roadPreviewPlane762.rotateX(-Math.PI/2);
const previewRoadMat=new T.MeshBasicMaterial({color:0xc8f592,transparent:true,opacity:.56,depthWrite:false,depthTest:false,toneMapped:false});
const previewRoadBad=new T.MeshBasicMaterial({color:0xff796b,transparent:true,opacity:.62,depthWrite:false,depthTest:false,toneMapped:false});
const roadPreviewEdge762=new T.LineSegments(new T.EdgesGeometry(roadPreviewPlane762),new T.LineBasicMaterial({color:0xe6ffc2,depthTest:false,depthWrite:false,toneMapped:false}));
roadPreviewEdge762.visible=false;roadPreviewEdge762.renderOrder=998;scene.add(roadPreviewEdge762);
let roadPreviewKey='';
function refreshRoadPreview(){
 const gridOn=placingRoad(),active=gridOn&&!moveMode;
 roadOriginPin.visible=gridOn&&!!roadStart;
 roadControlPin830.visible=active&&!!roadCurveControl830;if(roadControlPin830.visible)roadControlPin830.position.set(roadCurveControl830.x,.46,roadCurveControl830.z);
 if(roadOriginPin.visible)roadOriginPin.position.set(roadStart.x,.44,roadStart.z);
 roadTargetPin.visible=active;
 roadPreview.visible=roadPreviewEdge762.visible=active;ghost.visible=false;if(!active){if(roadPreviewKey)roadPreviewKey='';if(gridOn&&selected!=='walkway')syncRoadProgress();return}
 const footMode=selected==='walkway';
 const cursor=hovered?hover:target;
 let end=footMode?{x:walkAnchor765(cursor.x),z:walkAnchor765(cursor.z)}:roadStart?(roadEnd766||roadStart):(roadPick766||streetPoint762(cursor.x,cursor.z));const start=roadStart||end;
 const foot=footMode?planWalk(start,end,walkMap759):null;
 if(foot)end=foot.end;
 roadTargetPin.position.set(end.x,.44,end.z);
 const cacheKey=JSON.stringify([selected,!!roadStart,!!roadPick766,roadEndReady766,!!roadAlign768,start,end,roadCurveControl830,roadSettings,roads.size,walkMap759.size,state.lots.length]);
 if(cacheKey===roadPreviewKey)return;roadPreviewKey=cacheKey;for(const old of roadPreview.children)old.dispose?.();roadPreview.clear();
 const plan=foot?foot.additions.map(v=>({v,bounds:walkBounds(v)})):roadPlan(start,end);
 const waiting=!!roadStart&&end.x===start.x&&end.z===start.z;
 const w=footMode?WALK_STEP:highwayTool830()?(selected==='interchange830'?5:highwayWidth830(highwayLanes830)):roadWidth(roadSettings),goal={...end,w,d:w};
 const valid=foot?canBuildWalk759(foot.additions):(highwayTool830()&&roadStart&&!waiting)?roadOK766(plan):plan.metres?!roadAlign768&&roadOK766(plan):free(end.x,end.z,w,w,true);
 roadTargetPin.material.color.set(valid?0xc8ef9b:0xff7967);
 if(foot&&waiting)syncRoadProgress();else syncRoadProgress(plan,!!foot&&!valid);
 roadPreviewEdge762.position.set(goal.x,.33,goal.z);roadPreviewEdge762.scale.set(w,1,w);
 roadPreviewEdge762.material.color.set(valid?0xe6ffc2:0xffa194);
 const parts=plan.length?plan:[{bounds:goal}];
 const previews=new T.InstancedMesh(roadPreviewPlane762,valid?previewRoadMat:previewRoadBad,parts.length),o=new T.Object3D();
 previews.renderOrder=997;
 for(let i=0;i<parts.length;i++){const b=parts[i].bounds;o.position.set(b.x,.29,b.z);o.rotation.y=b.obb?.heading||0;o.scale.set(b.obb?.width??b.w,1,b.obb?.span??b.d);o.updateMatrix();previews.setMatrixAt(i,o.matrix)}
 previews.computeBoundingSphere();roadPreview.add(previews);
}
syncCivicBadge850();
const assignments=new Map(),coverageNear770=new Map();
let zoneLot770=null,coverageNodes770=new Map(),coverageStreets770=[];
const coverageKey770=o=>defs[o.type]?.[8]|| (profiles770[o.type]?o.type:null);
const coverageState770=o=>!unfinished758(o);
function speed770(r){return laneCount(r)>=4?50:30}
function accessPoint770(o,mode){
 const walk=mode==='walk',ck=(walk?'walk':'road')+o.id;
 if(coverageNear770.has(ck)){
  const cached=coverageNear770.get(ck);
  return cached?{key:cached.key,access:walk?cached.m:mode==='drive'?travel770(cached.m,15):0}:null;
 }
 if(walk){
  const p=validLayout(o.layout,o.w,o.d)?o.layout:legacyTripLayout(o);
  const route=o.type==='themePark'?themeGateWalk(o,coverageStreets770,streetFacing(o)):lotAccess(o,p,coverageStreets770,[]).walk,gate=route?.road;
  const m=route?route.local.reduce((n,v,i)=>{const a=i?route.local[i-1]:route.curb;return n+Math.hypot(v.x-a.x,v.z-a.z);},Math.hypot(route.curb.x-gate.x,route.curb.z-gate.z)):0;
  const linked=route?{key:key(gate.x,gate.z),m}:null;coverageNear770.set(ck,linked);
  return linked?{key:linked.key,access:m}:null;
 }
 let best=null,score=Infinity;
 for(const [k,row] of coverageNodes770){
  if(row.walk&&!walk)continue;
  const r=row.node,b=row.box,dx=Math.max(0,Math.abs(b.x-o.x)-(b.w+o.w)/2),dz=Math.max(0,Math.abs(b.z-o.z)-(b.d+o.d)/2),gap=Math.hypot(dx,dz);
  if(gap>(row.walk?1.25:14))continue;
  // Do not jump over a neighbouring property to reach a parallel road.
  if(gap>.11){
   const horizontal=dx>dz,axis=horizontal?'x':'z',side=horizontal?'z':'x',u=horizontal?'w':'d',v=horizontal?'d':'w';
   const lo=Math.max(o[side]-o[v]/2,b[side]-b[v]/2),hi=Math.min(o[side]+o[v]/2,b[side]+b[v]/2);
   if(hi<lo-.01)continue;
   const sign=Math.sign(b[axis]-o[axis]),start=o[axis]+sign*o[u]/2,at=(lo+hi)/2;
   const path={x:0,z:0,w:horizontal?gap:1,d:horizontal?1:gap,[axis]:start+sign*gap/2,[side]:at};
   if(state.lots.some(v=>v!==o&&intersects(path.x,path.z,path.w,path.d,v)))continue;
  }
  const tie=Math.hypot(Math.max(0,Math.abs(r.x-o.x)-o.w/2),Math.max(0,Math.abs(r.z-o.z)-o.d/2));
  const n=gap+tie*.02;if(n<score){score=n;best={key:k,m:tie};}
 }
 coverageNear770.set(ck,best);
 return best?{key:best.key,access:walk?best.m:mode==='drive'?travel770(best.m,15):0}:null;
}
// Buried pipes and cables follow the existing road/pedestrian network. A
// property may have more than one frontage; a dead-end alley cannot prevent
// a real feed from the road on its other side.
function utilityAccess779(o){
 const ck='utility:'+o.id;
 if(coverageNear770.has(ck))return coverageNear770.get(ck);
 const out=[];
 for(const [k,row] of coverageNodes770){
  const b=row.box,bx=(o.w+b.w)/2,bz=(o.d+b.d)/2;
  const xgap=Math.abs(b.x-o.x)-bx,zgap=Math.abs(b.z-o.z)-bz;
  const dx=Math.max(0,xgap),dz=Math.max(0,zgap),gap=Math.hypot(dx,dz);
  if(gap>(row.walk?1.25:14))continue;
  const horizontal=xgap>=zgap,axis=horizontal?'x':'z',side=horizontal?'z':'x',u=horizontal?'w':'d',v=horizontal?'d':'w';
  const lo=Math.max(o[side]-o[v]/2,b[side]-b[v]/2),hi=Math.min(o[side]+o[v]/2,b[side]+b[v]/2);
  if(hi-lo<(row.walk?.45:-.01))continue; // no corner-only supply across diagonals
  if(gap>.11){
   const sign=Math.sign(b[axis]-o[axis]),start=o[axis]+sign*o[u]/2,at=(lo+hi)/2;
   const trench={x:0,z:0,w:horizontal?gap:Math.min(1,hi-lo+.02),d:horizontal?Math.min(1,hi-lo+.02):gap,[axis]:start+sign*gap/2,[side]:at};
   if(state.lots.some(v=>v!==o&&intersects(trench.x,trench.z,trench.w,trench.d,v)))continue;
  }
  const metre=Math.hypot(Math.max(0,Math.abs(row.node.x-o.x)-o.w/2),Math.max(0,Math.abs(row.node.z-o.z)-o.d/2));
  out.push({key:k,access:Math.max(gap,metre)});
 }
 coverageNear770.set(ck,out);return out;
}
function coverageHops770(k,profile){
 const row=coverageNodes770.get(k);if(!row)return [];
 const a=row.node,mode=profile.mode;
 const ids=mode!=='drive'?networkNeighbors759(a):adjacent(a).map(b=>key(b.x,b.z));
 const out=[];
 for(const id of ids){
  const b=coverageNodes770.get(id)?.node;if(!b)continue;
  if(mode==='drive'&&!(profile.reverse?canDrive(b,a):canDrive(a,b)))continue;
  const length=Math.hypot(a.x-b.x,a.z-b.z);
  out.push({key:id,cost:mode==='drive'?travel770(length,Math.min(speed770(a),speed770(b))):length});
 }
 return out;
}
function coverageSites770(svc,id=null){return state.lots.filter(o=>coverageKey770(o)===svc&&(id==null||o.id===id)&&coverageState770(o))}
function reach770(svc,id=null){
 const p=profiles770[svc];
 return p?coverageGraph770(coverageSites770(svc,id),p,coverageHops770,p.mode==='network'?utilityAccess779:accessPoint770):new Map();
}
function lotReach770(o,svc,reach=assignments.get(svc)){
 const p=profiles770[svc];
 if(p?.mode==='network'){
  let best=null;
  for(const a of utilityAccess779(o)){
   const at=reach?.get(a.key);if(!at)continue;
   const cost=at.cost+a.access;
   if(!best||cost<best.cost||cost===best.cost&&at.site.id<best.site.id)best={...at,cost};
  }
  return best;
 }
 const a=p&&accessPoint770(o,p.mode);
 const at=a&&reach?.get(a.key);return at?{...at,cost:at.cost+a.access}:null;
}
let roadComponents=new Map(),zoneGraphInput864=null,zoneGraphOutput864=null,coverageSources864=new Map(),roadConnectionCache864=new WeakMap();
const coverageDistrict864=districtCache864();
function networkNeighbors759(r){
 const k=key(r.x,r.z),more=walkNetwork759.links.get(k)||[];
 return roads.has(k)?[...adjacent(r).map(v=>key(v.x,v.z)),...more]:more;
}
function computeNetwork(){
 walkNetwork759=walkGraph(walkMap759,roads,roadBounds,STEP,b=>!state.lots.some(o=>intersects(b.x,b.z,b.w,b.d,o)));
 roadComponents.clear();let comp=0;
 for(const [k] of [...roads,...walkMap759]){
  if(roadComponents.has(k))continue;
  const q=[k];roadComponents.set(k,++comp);
  for(let i=0;i<q.length;i++)for(const n of networkNeighbors759(roads.get(q[i])||walkMap759.get(q[i])))if(!roadComponents.has(n)){q.push(n);roadComponents.set(n,comp);}
 }
}
function roadConnection(o){
 const signature=[o.x,o.z,o.w,o.d,o.type==='parkingUnderground'?o.facing769:null].join('|'),old=roadConnectionCache864.get(o);
 if(old?.signature===signature&&old.layout===o.layout)return old.value;
 const value=roadConnectionUncached864(o);roadConnectionCache864.set(o,{signature,value,layout:o.layout});return value;
}
function roadConnectionUncached864(o){
 if(o.type==='parkingUnderground'){const dock=getUndergroundGate760(o);return dock?roadComponents.get(key(dock.r.x,dock.r.z))??null:null;}
 let best=null,dd=Infinity;const parts=footprint868(o);
 const distanceTo=b=>{let best=Infinity;for(const p of parts){best=Math.min(best,Math.hypot(Math.max(0,Math.abs(b.x-p.x)-p.w/2-b.w/2),Math.max(0,Math.abs(b.z-p.z)-p.d/2-b.d/2)));if(!best)break;}return best;};
 for(const r of roads.values()){
  const broad=roadBounds(r),bx=Math.max(0,Math.abs(broad.x-o.x)-o.w/2-broad.w/2),bz=Math.max(0,Math.abs(broad.z-o.z)-o.d/2-broad.d/2);
  if(Math.hypot(bx,bz)>14)continue;
  // A curved roadway's broad bounding rectangle is not road frontage.
  const boxes=splineNode830(r)?roadFootprints762(r):[broad];
  for(const b of boxes){
   const d=distanceTo(b);
   if(d<=14&&d<dd){dd=d;best=roadComponents.get(key(r.x,r.z))??null;}
  }
 }
 for(const t of walkMap759.values()){
  const d=distanceTo({x:t.x,z:t.z,w:WALK_STEP,d:WALK_STEP});
  if(d<1.25&&d<=dd){dd=d;best=roadComponents.get(key(t.x,t.z))??null;}
 }
 return best;
}
const closeRoad=o=>roadConnection(o)!==null;
function computeZones(){
 const input=roadStamp773(state.roads,roadEdges760())+'|'+JSON.stringify(state.walkways);
 // Walkway bridges may be obstructed by an edited lot. Revalidate their
 // graph when present; ordinary road-only neighbourhoods keep the graph.
 if(input!==zoneGraphInput864||walkMap759.size){computeNetwork();zoneGraphInput864=input;}
 const output=input+'|'+JSON.stringify([...walkNetwork759.links].map(([k,v])=>[k,[...v].sort()]).sort())+'|'+JSON.stringify(walkNetwork759.connectors);
 const changed=output!==zoneGraphOutput864;zoneGraphOutput864=output;
 const diff=coverageDistrict864.update(state.lots,output);
 if(changed){
  roadConnectionCache864=new WeakMap();coverageNear770.clear();assignments.clear();coverageSources864.clear();
  coverageNodes770=new Map([...roads].map(([k,node])=>[k,{node,box:roadBounds(node),walk:false}]));
  for(const [k,node] of walkMap759)coverageNodes770.set(k,{node,box:walkBounds(node),walk:true});
  coverageStreets770=[...coverageNodes770.values()].map(({node,walk})=>({...node,edge:walk?WALK_STEP:roadWidth(node),walkOnly:walk}));
 }else {for(const id of diff.dirty){coverageNear770.delete('walk'+id);coverageNear770.delete('road'+id);coverageNear770.delete('utility:'+id);}
  for(const o of state.lots)if(o.type==='parkingUnderground'&&diff.dirty.has(o.id))roadConnectionCache864.delete(o);
 }
 for(const svc of Object.keys(services)){
  const sites=coverageSites770(svc).map(o=>o.id),prev=coverageSources864.get(svc)||[];
  if(!assignments.has(svc)||prev.length!==sites.length||sites.some((id,i)=>id!==prev[i]||diff.dirty.has(id))){
   assignments.set(svc,reach770(svc));coverageSources864.set(svc,sites);
  }
 }
}
function coverageFor(o,svc){return lotReach770(o,svc)?.site||null}
function housingPeople759(o,category,area,parkingCapacity){
 const base=lotPeople(o,category,area,parkingCapacity),type=o.type;
 if(type==='themePark')return themeCapacity({...o,w:o.layout?.w||o.w,d:o.layout?.d||o.d});
 const newPlace=newPlaces790[type];
 if(newPlace&&base.floorArea>0){const jobs=Math.max(1,Math.round(base.floorArea/newPlace.area));return {...base,jobs,visitCapacity:Math.round(jobs*newPlace.visit)};}
 if(companyRoles790[type]&&base.floorArea>0)return {...base,jobs:Math.max(1,Math.round(base.floorArea/52)),visitCapacity:0};
 const trade=marketFlow776[type];
 if(trade&&base.floorArea>0){const jobs=Math.max(1,Math.round(base.floorArea/trade[0]));return {...base,jobs,visitCapacity:Math.round(jobs*trade[1])};}
 const floors=Math.max(1,o.floors||1);
 if(type==='apartment'&&o.layout?.roomPlan759&&area>0){
  const rooms=Math.min(cleanRooms(o.layout.roomPlan759),Math.floor(area/30));
  return {...base,residentCapacity:rooms*floors*2};
 }
 const extra=type==='danchi'?39:type==='highMansion'?35:type==='superMansion'?38:0;
 return extra?{...base,residentCapacity:area>0?Math.max(1,Math.round(area*floors/extra)):0}:base;
}
function describeLot(o){const p=validLayout(o.layout,o.w,o.d)?o.layout:null,bw=clamp(Math.round(o.bw||o.w*.7),1,o.w),bd=clamp(Math.round(o.bd||o.d*.69),1,o.d);
 if(unfinished758(o))return {floorArea:0,residentCapacity:0,jobs:0,visitCapacity:0};
 if(o.type==='parkingUnderground'){const slots=undergroundSpaces(o);return {floorArea:o.w*o.d*parkingBasements(p?.undergroundDepth760),residentCapacity:0,jobs:0,visitCapacity:Math.round(slots*1.5)};}
 const floors=o.floors||defaultFloors[o.type]||1;
 return housingPeople759({...o,floors},defs[o.type][6],p?useCounts(p).B:bw*bd,p?(o.type==='parkingGarage'?garageCapacity(p,floors):parkingSpots(p).length):0);
}
function metrics(){
 let pop=0,jobs=0,jobCapacity=0,resident=0,asset=0,business=0,num=0,cov=0;
 const facilities=[];
 for(const o of state.lots){
  const a=area868(o.layout,o.w,o.d),d=defs[o.type];if(!d)continue;
  const info=lotActivity.get(o.id)||describeLot(o),{residents:p=0,workers:j=0,jobs:cap=0}=info;
  pop+=p;jobs+=j;jobCapacity+=cap;resident+=p*12000;asset+=d[3]*.008*a/(d[4]*d[5]);business+=(d[6]==='business'?j:0)*18000;
  if(d[6]==='service'||d[6]==='nature')facilities.push(facilityExpense851({type:o.type,category:d[6],area:a,floorArea:info.floorArea??describeLot(o).floorArea,workers:j,unfinished:!!(o.job758&&o.job758.from===0)}));
  if(p||(j&&d[6]==='business')){num+=5;for(const svc of Object.keys(services))if(coverageFor(o,svc))cov++}
 }
 const annexMaintenance=municipalMaintenance850(state.city850);
 const costs=financeTotals851(facilities,infrastructureExpense851({edges:roadEdges766(),nodes:roads.values(),walkArea:walkMap759.size*WALK_STEP*WALK_STEP,highway:state.highway830,pop,annexMaintenance,isolatedLength:STEP}));
 const maintenance=costs.total;
 return {pop,jobs,jobCapacity,resident,asset,business,maintenance,annexMaintenance,costs,cov:num?Math.round(cov/num*100):0,net:Math.round((resident+asset+business)*state.taxRate)-maintenance};
}
function clearCoverageVisual770(){
 for(const obj of zoneGroup.children){obj.dispose?.();obj.material?.dispose?.();}
 zoneGroup.clear();
}
function paintCoverage770(){
 clearCoverageVisual770();
 $('#coverageLegend770').hidden=!zoneMode||mode==='street';
 if(!zoneMode||mode==='street')return;
 const svc=zoneMode,profile=profiles770[svc];
 if(!profile)return;
 if(zoneLot770!=null&&!state.lots.some(o=>o.id===zoneLot770)){zoneLot770=null;zoneMode=null;$('#coverageLegend770').hidden=true;return;}
 const reach=zoneLot770==null?(assignments.get(svc)||reach770(svc)):reach770(svc,zoneLot770);
 const origin=zoneLot770==null?null:state.lots.find(o=>o.id===zoneLot770),rects=[],seen=new Set();
 for(const [k,at] of reach){
  const a=coverageNodes770.get(k)?.node;if(!a)continue;
  for(const e of coverageHops770(k,profile)){
   if(!reach.has(e.key))continue;
   const ek=k<e.key?k+'|'+e.key:e.key+'|'+k;if(seen.has(ek))continue;seen.add(ek);
   const b=coverageNodes770.get(e.key)?.node,len=Math.hypot(a.x-b.x,a.z-b.z);
   if(len>.025)rects.push({x:(a.x+b.x)/2,z:(a.z+b.z)/2,w:Math.max(4,(a.axis?WALK_STEP:roadWidth(a))*.48),d:len,angle:Math.atan2(b.x-a.x,b.z-a.z),slow:!!profile.fast&&Math.min(at.cost,reach.get(e.key).cost)+e.cost>profile.fast});
  }
 }
 const occupied=state.lots.filter(o=>coverageState770(o)&&['home','business','service','education'].includes(defs[o.type][6]));
 let covered=0,residents=0,rapid=0;
 for(const o of occupied){
  const row=lotReach770(o,svc,reach);if(!row)continue;
  const slow=!!profile.fast&&row.cost>profile.fast;
  covered++;if(!slow)rapid++;residents+=lotActivity.get(o.id)?.residents||0;
  rects.push({x:o.x,z:o.z,w:o.w,d:o.d,angle:0,plot:true,slow});
 }
 if(origin)rects.push({x:origin.x,z:origin.z,w:origin.w+4,d:origin.d+4,angle:0,plot:true});
 for(const plot of [false,true])for(const slow of [true,false]){
  const cases=rects.filter(r=>!!r.plot===plot&&!!r.slow===slow);if(!cases.length)continue;
  const f=new T.InstancedMesh(roadPreviewPlane762,new T.MeshBasicMaterial({color:profile.color,transparent:true,opacity:slow?(plot?.16:.40):(plot?.27:.81),depthTest:false,depthWrite:false,toneMapped:false}),cases.length);
  const dummy=new T.Object3D();f.renderOrder=slow?981:982;
  cases.forEach((r,i)=>{dummy.position.set(r.x,.32,r.z);dummy.rotation.y=r.angle;dummy.scale.set(r.w,1,r.d);dummy.updateMatrix();f.setMatrixAt(i,dummy.matrix);});
  f.computeBoundingSphere();zoneGroup.add(f);
 }
 $('#coverageName770').textContent=(origin?defs[origin.type][0]:profile.label)+(profile.fast&&profile.mode==='drive'?'の管轄と到着目安':'の有効範囲');
 $('#coverageStat770').textContent=profile.fast?'対応できる敷地 '+fmt(covered)+'件（うち'+(profile.mode==='walk'?'距離の目安以内 ':'早く着ける ')+fmt(rapid)+'件）':fmt(covered)+'敷地・住民 '+fmt(residents)+'人';
 $('#coverageNote770').textContent=reach.size?profile.note:'稼働・接続した施設がなく、表示できる範囲がまだありません。 '+profile.note;
}
function openCoverage770(svc,lot=null){
 if(!profiles770[svc])return;
 if(mode!=='orbit')setMode('orbit');
 cancelPlacement();zoneMode=svc;zoneLot770=lot?.id??null;$('#inspect').hidden=true;paintCoverage770();showCatalog();
}
function closeCoverage770(){zoneMode=null;zoneLot770=null;paintCoverage770();showCatalog();}
function refreshZones(){life856Cache=null;landDirty830=true;computeZones();updateWalkGeometry759();tripWorldDirty=true;paintCoverage770();pruneParcels830();}
const moneyFmt=n=>'¥'+fmt(n);function toast(s){$('#toast').textContent=s;$('#toast').classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('#toast').classList.remove('show'),2500)}
let saveTimer871=0,saveSeq871=0,saveWarn871=0;
function commitCity871(silent=true){
 if(resetting831)return Promise.resolve(false);
 clearTimeout(saveTimer871);saveTimer871=0;persistView831(true);
 const seq=++saveSeq871,b=$('#save');
 if(!silent){b.textContent='保存中…';b.disabled=true;}
 // Synchronous compact fallback is attempted before yielding when the page
 // is hidden, then the large transactional database is written as well.
 return cityStore871.write(state,{syncLocal:!silent||document.hidden||seq%4===1}).then(r=>{
  if(seq===saveSeq871){b.disabled=false;b.textContent=r.ok?'保存':'保存失敗';b.classList.toggle('new-civic850',!r.ok);}
  if(!r.ok&&(!silent||Date.now()-saveWarn871>30000)){saveWarn871=Date.now();toast(r.reason==='superseded'?'別の画面に新しい保存があります。この街を閉じず、設定 → バックアップへ。':'保存できません。閉じないで設定 → バックアップから保存してください。');}
  else if(!silent&&r.ok)toast('この端末に保存しました');
  return r.ok;
 });
}
function save(silent=true,immediate=false){
 if(resetting831)return Promise.resolve(false);
 if(!silent||immediate)return commitCity871(silent);
 if(!saveTimer871)saveTimer871=setTimeout(()=>commitCity871(true),650);
}
window.machiSaveBeforeUpdate871=()=>commitCity871(false);
// HUD preference stays separate from city saves and mission progress.
const MISSION_PREF='machikei-mission-hidden';
let missionHidden=false;try{missionHidden=localStorage.getItem(MISSION_PREF)==='1'}catch{}
function setMissionHidden(hidden,persist=true){
 missionHidden=!!hidden;$('#missionBody').hidden=missionHidden;
 $('#mission').classList.toggle('collapsed',missionHidden);
 $('#missionToggle').setAttribute('aria-expanded',String(!missionHidden));
 $('#missionToggle').title=missionHidden?'ミッションを表示':'ミッションを隠す';
 $('#missionArrow').textContent=missionHidden?'+':'−';
 if(persist)try{localStorage.setItem(MISSION_PREF,missionHidden?'1':'0')}catch{}
}
$('#missionToggle').onclick=()=>setMissionHidden(!missionHidden);
setMissionHidden(missionHidden,false);
function mission(){return missionDefs[Math.min(state.mission,missionDefs.length-1)]}
function updateUI(){if(!state.occupancy)state.occupancy=migrateActivity(state.lots,describeLot,roadConnection,lot=>({category:defs[lot.type][6],area:validLayout(lot.layout,lot.w,lot.d)?useCounts(lot.layout).B:lot.w*lot.d}));lotActivity=readActivity(state.lots,describeLot,state.occupancy);state.occupancy=saveActivity(lotActivity);if(inspectedLot&&!$('#inspect').hidden){if(state.lots.includes(inspectedLot))inspect(inspectedLot);else{inspectedLot=null;$('#inspect').hidden=true;}}let m=metrics();trafficBudget=streetBudget(m.pop);$('#money').textContent=moneyFmt(state.money);$('#pop').textContent=fmt(m.pop)+' 人';$('#coverage').textContent=m.cov+'%';$('#level').textContent='Lv.'+state.level;$('#xpbar').style.width=state.xp%100+'%';$('#xptext').textContent=(state.xp%100)+' / 100 XP';let [title,tasks,reward]=mission();$('#missionnum').textContent=(state.mission+1)+' / '+missionDefs.length;$('#missiontitle').textContent=state.mission>=missionDefs.length?'自由開発':title;$('#missiontasks').replaceChildren();let all=true;for(let [k,n,label] of tasks){let count=state.counts[k]||0;all&&=count>=n;let div=document.createElement('div');div.className='task'+(count>=n?' done':'');div.innerHTML='<span>'+label+'</span><b>'+Math.min(count,n)+'/'+n+'</b>';let bar=document.createElement('div');bar.className='taskbar';bar.innerHTML='<i style="width:'+Math.min(100,count/n*100)+'%"></i>';$('#missiontasks').append(div,bar)}$('#reward').textContent='報酬 '+moneyFmt(reward)+' · 100 XP';$('#claim').disabled=!all||state.mission>=missionDefs.length;renderClock751();save();if(!$('#modal').hidden&&$('#directoryRows865')&&typeof directoryUpdate865==='function')directoryUpdate865();}

const legacyBackupKey773=SAVE+'-legacy-road-undo';
let legacyPreview773=null;
const legacyHighlight773=new T.Group();legacyHighlight773.visible=false;scene.add(legacyHighlight773);
const legacyMat773=new T.MeshBasicMaterial({color:0xff6b64,transparent:true,opacity:.54,depthTest:false,depthWrite:false,toneMapped:false});
function legacyClose773(){
 legacyPreview773=null;legacyHighlight773.visible=false;
 for(const o of legacyHighlight773.children)o.dispose?.();
 legacyHighlight773.clear();$('#legacyPanel773').hidden=true;
}
function legacyMapStamp773(){
 return JSON.stringify([state.lots.map(o=>[o.id,o.x,o.z,o.w,o.d]),state.walkways.map(t=>[t.x,t.z,t.axis])]);
}
function legacyCanUndo773(b){
 return roadStamp773(state.roads,roadEdges760())===b.expected&&legacyMapStamp773()===b.land;
}
function legacyUndoRecord773(){
 try{
  const b=JSON.parse(localStorage.getItem(legacyBackupKey773)||'null');
  return b&&Array.isArray(b.roads)&&Array.isArray(b.edges)&&typeof b.expected==='string'?b:null;
 }catch{return null}
}
function swapRoadSnapshot773(rs,edges){
 for(const r of roads.values()){registerRoadVisual760(r.x,r.z,true);dirtyRoadVisual713(r.x,r.z);}
 for(const mesh of roadMeshes.values()){mesh.removeFromParent();lamps.delete(mesh);}
 roadMeshes.clear();clearSignal858();roads.clear();
 state.roads=rs;state.roadEdges760=edges;
 for(const r of rs)roads.set(key(r.x,r.z),r);
 for(const r of rs)roadVisual(r);
 refreshZones();updateUI();renderer.shadowMap.needsUpdate=true;
}
function legacyOpen773(){
 legacyClose773();selected=null;zoneMode=null;zoneLot770=null;paintCoverage770();
 if(mode!=='orbit')setMode('orbit');
 const edges=roadEdges760(),draft=legacyRemoval773(state.roads,edges);
 if(!draft.removedEdges.length&&!draft.removedRoads.length){toast('撤去できる旧仕様の道路はありません');showCatalog();return;}
 const rects=[],incident=new Map();
 for(const e of draft.removedEdges){
  const a=roads.get(e[0]),b=roads.get(e[1]);if(!a||!b)continue;
  incident.set(e[0],(incident.get(e[0])||0)+1);incident.set(e[1],(incident.get(e[1])||0)+1);
  const w=e[3]||Math.min(roadWidth(a),roadWidth(b)),horizontal=a.z===b.z;
  rects.push({x:(a.x+b.x)/2,z:(a.z+b.z)/2,w:horizontal?Math.abs(a.x-b.x):w,d:horizontal?w:Math.abs(a.z-b.z)});
 }
 for(const r of draft.removedRoads){
  const n=incident.get(key(r.x,r.z))||0;
  if(!n)rects.push(roadBounds(r));
  else if(n===1){
   const a=roadArms760(r),e=a[0],f=a[1];
   if(e&&f&&e.axis===f.axis&&e.sign!==f.sign&&Math.abs(f.len-MAP_HALF)<.001)rects.push(f);
  }
 }
 if(rects.length){
  const m=new T.InstancedMesh(roadPreviewPlane762,legacyMat773,rects.length),o=new T.Object3D();m.renderOrder=997;
  rects.forEach((r,i)=>{o.position.set(r.x,.35,r.z);o.scale.set(r.w,1,r.d);o.updateMatrix();m.setMatrixAt(i,o.matrix);});
  m.computeBoundingSphere();legacyHighlight773.add(m);legacyHighlight773.visible=true;
 }
 legacyPreview773={draft,edges,stamp:roadStamp773(state.roads,edges)};
 const metre=draft.removedEdges.reduce((n,e)=>{const a=roads.get(e[0]),b=roads.get(e[1]);return n+(a&&b?Math.hypot(a.x-b.x,a.z-b.z):0);},0)+draft.removedRoads.filter(r=>!incident.has(key(r.x,r.z))).length*STEP;
 $('#legacyCount773').textContent='撤去対象：旧道 約'+fmt(metre)+'m';
 showCatalog();
}
async function legacyApply773(){
 const plan=legacyPreview773;if(!plan)return;
 const {draft,edges,stamp}=plan;
 if(stamp!==roadStamp773(state.roads,roadEdges760())){legacyClose773();showCatalog();toast('道路が変わったので、対象を確認し直してください');return;}
 const backup={roads:state.roads,edges,expected:roadStamp773(draft.keptRoads,draft.keptEdges),land:legacyMapStamp773()};
 try{
  localStorage.setItem(legacyBackupKey773,JSON.stringify(backup));
  if(!(await cityStore871.write({...state,roads:draft.keptRoads,roadEdges760:draft.keptEdges})).ok)throw Error('save failed');
 }catch{toast('保存できなかったので、道路は撤去していません');return;}
 legacyClose773();swapRoadSnapshot773(draft.keptRoads,draft.keptEdges);showCatalog();
 toast('旧仕様の道路だけを撤去しました');
}
async function legacyUndo773(){
 const b=legacyUndoRecord773();
 if(!b)return;
 if(!legacyCanUndo773(b)){toast('撤去後に道路や敷地が変わったため、上書きせず中止しました');return;}
 try{if(!(await cityStore871.write({...state,roads:b.roads,roadEdges760:b.edges})).ok)throw Error('save failed');}
 catch{toast('保存できなかったので、道路は変更していません');return;}
 try{localStorage.removeItem(legacyBackupKey773);}catch{}
 legacyClose773();swapRoadSnapshot773(b.roads,b.edges);showCatalog();toast('旧道を撤去前に戻しました');
}
$('#legacyConfirm773').onclick=legacyApply773;
$('#legacyCancel773').onclick=()=>{legacyClose773();showCatalog();};
let constructionOpen868=false;
function setConstructionOpen868(open){
 constructionOpen868=!!open;
 $('#constructionFooter868').hidden=!constructionOpen868;
 $('#game').classList.toggle('construction-collapsed868',!constructionOpen868);
 const toggle=$('#constructionToggle868');
 toggle.classList.toggle('active',constructionOpen868);toggle.setAttribute('aria-expanded',String(constructionOpen868));
}
function showCatalog(){if(selected||relocatingLot752||legacyPreview773)setConstructionOpen868(true);syncMapMode748();let cat=$('#catalog');cat.replaceChildren();$$('#categories button').forEach(x=>x.classList.toggle('active',x.dataset.cat===category));$('#lotsettings').hidden=true;$('#roadsettings').hidden=true;$('#districtsettings').hidden=category!=='district';cat.hidden=!!relocatingLot752;$('#arcadeCatalogHint786').hidden=category!=='shoppingStreet'||placingLot();
 if(relocatingLot752){$('#lotsettings').hidden=false;updatePlacementUI();return;}
 if(category==='land'){
  const summary=document.createElement('button');summary.innerHTML='<b>売地 '+state.parcels830.filter(p=>p.status==="available").length+'件</b><small>購入済 '+state.parcels830.filter(p=>p.status==="sold").length+'件</small><small>民間土地取引 '+moneyFmt(state.privateLandSales830)+'</small>';summary.onclick=()=>focusParcel830('available');cat.append(summary);
  const b=document.createElement('button');b.textContent='購入済みの土地へ';b.onclick=()=>focusParcel830('sold');cat.append(b);return;
 }
 if(category==='district'){for(const [id,p] of Object.entries(profiles770)){
  const b=document.createElement('button');b.className=zoneMode===id&&zoneLot770==null?'active':'';
  b.innerHTML='<span class="ico" style="background:#'+p.color.toString(16)+'55">▧</span><span class="label">'+p.label+'</span>';
  b.dataset.coverage770=id;b.onclick=()=>openCoverage770(id);cat.append(b);
 }updatePlacementUI();return}
 if(category==='delete'){
  const add=(id,label,action,disabled=false,active=false)=>{
   const b=document.createElement('button');b.id=id;b.textContent=label;b.disabled=disabled;if(active)b.classList.add('active');b.onclick=action;cat.append(b);
  };
  add('normalDelete773','▧ 敷地・道路を撤去',()=>{legacyClose773();selected=selected==='delete'?null:'delete';currentLayout=null;showCatalog();toast('撤去する敷地か道路をタップ')},false,selected==='delete');
  add('legacyOpen773','旧道だけ撤去',legacyOpen773,false,!!legacyPreview773);
  const b=legacyUndoRecord773();
  if(b)add('legacyUndo773','旧道の撤去を戻す',legacyUndo773,!legacyCanUndo773(b));
  $('#legacyPanel773').hidden=!legacyPreview773;updatePlacementUI();return;
 }
 for(let [id,d] of Object.entries(defs)){if(id==='avenue'||!catalogType759(id,category,d))continue;let b=document.createElement('button'),locked=d[2]>state.level;b.className=(selected===id?'active ':'')+(locked?'locked':'');if(facilityNotes759[id])b.title=facilityNotes759[id];b.innerHTML='<span class="ico">'+d[1]+'</span><span class="label">'+d[0]+'<small>'+(locked?'Lv.'+d[2]+'で解放':id==='expressway830'?'高架・90km/h':id==='interchange830'?'一般道との専用ランプ':id==='walkway'?'幅5m・商店街のアーケードに対応':d[6]==='road'?'車線数・通行方向を設定':moneyFmt(d[3]))+'</small>'+(category==='shoppingStreet'?'<small><strong>アーケード対応</strong></small>':'')+'</span>';b.dataset.catalogType=id;b.onclick=()=>{if(locked){toast('Lv.'+d[2]+'で解放される');return}if(selected===id){if(placingLot())openPlanner();else cancelPlacement();return}beginConstruction(id)};cat.append(b)}
 if(placingRoad()){$('#roadsettings').hidden=false;updateRoadSettings();syncRoadProgress()}
 if(placingLot())$('#lotsettings').hidden=false;updatePlacementUI();
}
const roadPanel=document.createElement('div');roadPanel.id='roadsettings';roadPanel.hidden=true;
roadPanel.innerHTML='<div id="roadLaneControl"><button id="laneMinus" aria-label="車線を減らす">−</button><div><strong id="laneCount"></strong><small>車線数（合計）</small></div><button id="lanePlus" aria-label="車線を増やす">＋</button></div><div id="roadDirection" role="group" aria-label="通行方向"><button id="twoWay" aria-pressed="true">対面通行</button><button id="oneWay" aria-pressed="false">一方通行</button></div><button id="roadReverse" hidden aria-label="一方通行の方向反転">始点 → 終点</button><div id="roadShape830" role="group" aria-label="道路の形"><button data-roadshape="grid" class="active">直角</button><button data-roadshape="straight">斜め直線</button><button data-roadshape="curve">曲線</button></div><div id="roadMeasure"><b id="roadtotal"></b><small id="roadDetail"></small></div><div id="roadActions766"><button id="roadAlign768" type="button" hidden>芯を合わせる</button><button id="roadBack766" type="button">戻る</button><button id="cancelroad" type="button">取消</button><button id="roadCommit766" class="primary" type="button" disabled>始点を決定</button></div><p id="roadGridStatus" aria-live="polite">① タップかドラッグで始点を選ぶ</p>';
$('#lotsettings').before(roadPanel);
function updateRoadSettings(){
 if(highwayTool830()){
 const ic=selected==='interchange830';$('#roadLaneControl').hidden=ic;$('#roadDirection').hidden=$('#roadReverse').hidden=$('#roadAlign768').hidden=true;$('#roadBack766').hidden=$('#roadCommit766').hidden=false;
 if($('#roadShape830'))$('#roadShape830').hidden=true;
 $('#laneCount').textContent=highwayLanes830;$('#laneMinus').disabled=highwayLanes830<=4;$('#lanePlus').disabled=highwayLanes830>=8;
 $('#roadtotal').textContent=ic?'流入・流出ランプ':'高架・幅 '+highwayWidth830(highwayLanes830)+'m';$('#roadDetail').textContent=ic?'一般道から本線へ片方向IC（反対側にも設置可）':'片側 '+highwayLanes830/2+' 車線｜90km/h｜高架7.5m';roadPreviewKey='';return;
 }
 if($('#roadShape830'))$('#roadShape830').hidden=false;

 const foot=selected==='walkway';$('#roadShape830').hidden=foot;$('#roadLaneControl').hidden=$('#roadDirection').hidden=$('#roadBack766').hidden=$('#roadCommit766').hidden=foot;
 if(foot){$('#roadReverse').hidden=$('#roadAlign768').hidden=true;$('#roadtotal').textContent='幅 '+WALK_STEP+'m';$('#roadDetail').textContent='歩行者専用 ・ 横に最大2列';return;}
 const one=roadSettings.oneWay;
 roadSettings.lanes=one?clamp(Math.round(roadSettings.lanes),1,8):clamp(Math.round(roadSettings.lanes/2)*2,2,8);
 roadSettings.laneW=ROAD_LANE_W;roadSettings.side=gridShoulder783(roadSettings.lanes,ROAD_LANE_W,ROAD_SIDE,one);
 $('#laneCount').textContent=roadSettings.lanes;
 $('#laneMinus').disabled=roadSettings.lanes<=(one?1:2);$('#lanePlus').disabled=roadSettings.lanes>=8;
 for(const [id,active] of [['#twoWay',!one],['#oneWay',one]]){$(id).classList.toggle('active',active);$(id).setAttribute('aria-pressed',String(active))}
 $('#roadReverse').hidden=!one;$('#roadReverse').textContent=roadSettings.reverse?'終点 → 始点':'始点 → 終点';
 $('#roadtotal').textContent='道路幅 '+roadWidth(roadSettings).toFixed(2).replace(/0$/,'').replace(/\.$/,'')+'m';
 $('#roadDetail').textContent=(one?'一方 '+roadSettings.lanes+'車線':'片側 '+roadSettings.lanes/2+'車線')+'｜1マス1m ・ 10マスごとに太線 ・ 1車線3m';
}
$$('#roadShape830 button').forEach(btn=>{btn.onclick=()=>{roadSettings.shape=btn.dataset.roadshape;$$('#roadShape830 button').forEach(b=>b.classList.toggle('active',b===btn));resetRoadDraft766();refreshRoadPreview();};});
$('#laneMinus').onclick=()=>{if(highwayTool830()){highwayLanes830=Math.max(4,highwayLanes830-2);updateRoadSettings();return;}roadSettings.lanes-=roadSettings.oneWay?1:2;updateRoadSettings()};$('#lanePlus').onclick=()=>{if(highwayTool830()){highwayLanes830=Math.min(8,highwayLanes830+2);updateRoadSettings();return;}roadSettings.lanes+=roadSettings.oneWay?1:2;updateRoadSettings()};
$('#twoWay').onclick=()=>{roadSettings.oneWay=false;roadSettings.reverse=false;updateRoadSettings()};$('#oneWay').onclick=()=>{roadSettings.oneWay=true;updateRoadSettings()};
$('#roadReverse').onclick=()=>{roadSettings.reverse=!roadSettings.reverse;updateRoadSettings()};$('#cancelroad').onclick=()=>cancelPlacement();$('#roadBack766').onclick=roadBack766;$('#roadAlign768').onclick=alignRoad768;$('#roadCommit766').onclick=roadAction766;
// v5 plot editor: a persistent 1m mask, separate from map camera and from placement confirmation.
let relocateTurn769=0,relocateBaseLayout769=null,relocateBaseYaw769=0,currentEntranceYaw869=null;
function placementUnderground869(x,z,p){
 const o={x,z,w:p.w,d:p.d,facing769:currentEntranceYaw869};
 return {...o,facing769:undergroundRoadFacing760(o)};
}
const relocateArrowGeo769=new T.BufferGeometry();
relocateArrowGeo769.setAttribute('position',new T.Float32BufferAttribute([-1.35,0,-1,1.35,0,-1,0,0,1.37],3));
const relocateArrow769=new T.Mesh(relocateArrowGeo769,new T.MeshBasicMaterial({color:0xe0f49e,side:T.DoubleSide,depthTest:false,depthWrite:false,toneMapped:false}));
relocateArrow769.visible=false;relocateArrow769.renderOrder=1006;scene.add(relocateArrow769);
const relocateCanFace769=t=>t==='parkingUnderground'||!natureType(t);
const relocatedFacing769=()=>((Math.round(relocateBaseYaw769/(Math.PI/2))-relocateTurn769+8)%4)*(Math.PI/2);
function relocationPreview769(o,p){
 const yaw=relocateTurn769?relocatedFacing769():o.facing769;
 return {...o,x:hover.x,z:hover.z,w:p.w,d:p.d,layout:p,facing769:yaw};
}
let currentLayout=null,currentFloors=1,currentZone=0,draftLayout=null,draftFloors=1,draftZone=0,editingLot=null,inspectedLot=null,relocatingLot752=null,initialPlan=false;
let planBrush='B',paintMode='rect',planHistory=[],gridZoom=1,gridDrag=null;
let bayTurn750=0,baySelected750=null,bayNotice750='';const gridPointers=new Map();
const planner=$('#planner'),planCanvas=$('#planGrid'),planViewport=$('#planGridViewport'),planCtx=planCanvas.getContext('2d');
const planTextureCanvas=document.createElement('canvas'),planTexture=new T.CanvasTexture(planTextureCanvas);planTexture.colorSpace=T.SRGBColorSpace;planTexture.magFilter=T.NearestFilter;planTexture.minFilter=T.NearestFilter;planTexture.generateMipmaps=false;
const planOverlay=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:planTexture,transparent:true,opacity:.78,depthWrite:false,depthTest:false,side:T.DoubleSide,toneMapped:false}));planOverlay.rotation.x=-Math.PI/2;planOverlay.visible=false;planOverlay.renderOrder=1000;scene.add(planOverlay);
const planOutline=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(1,.04,1)),new T.LineBasicMaterial({color:0xf1f7ed,depthTest:false,transparent:true,opacity:1}));planOutline.renderOrder=1002;planOutline.visible=false;scene.add(planOutline);
// Real positions use one metre. Major lines are visual guides every ten cells.
const placementGrid=new T.Group();
function mapGridLines765(step,half,color,skipMajor){
 const v=[];
 for(let i=-half;i<=half;i+=step){
  if(skipMajor&&i%MAP_MAJOR===0)continue;
  v.push(i,0,-half,i,0,half,-half,0,i,half,0,i);
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(v,3));
 const lines=new T.LineSegments(geo,new T.LineBasicMaterial({color,transparent:true,depthTest:false,depthWrite:false,toneMapped:false}));
 lines.renderOrder=step===1?993:995;lines.frustumCulled=false;placementGrid.add(lines);return lines;
}
const metreLines765=mapGridLines765(1,210,0xd2e9ec,true),gridGuide762=mapGridLines765(MAP_MAJOR,600,0xe3f6f4,false);
const groupGridMat765=new T.MeshBasicMaterial({color:0xe3f6f4,transparent:true,opacity:.30,depthTest:false,depthWrite:false,toneMapped:false,side:T.DoubleSide});
const groupGridVerts765=[];for(let i=-220;i<=220;i+=MAP_MAJOR){
 const a=i-.10,b=i+.10,h=220;
 groupGridVerts765.push(a,0,-h,b,0,-h,b,0,h,a,0,-h,b,0,h,a,0,h,-h,0,a,h,0,a,h,0,b,-h,0,a,h,0,b,-h,0,b);
}
const groupGridGeo765=new T.BufferGeometry();
groupGridGeo765.setAttribute('position',new T.Float32BufferAttribute(groupGridVerts765,3));
const groupGrid765=new T.Mesh(groupGridGeo765,groupGridMat765);
groupGrid765.renderOrder=994;groupGrid765.frustumCulled=false;placementGrid.add(groupGrid765);
placementGrid.visible=false;scene.add(placementGrid);
let placementView=null;
function updateWorldGrid(){
 placementGrid.visible=planner.hidden&&(placingRoad()||placingLot()&&hovered);
 if(!placementGrid.visible)return;
 placementGrid.position.set(Math.round(target.x/MAP_MAJOR)*MAP_MAJOR,.32,Math.round(target.z/MAP_MAJOR)*MAP_MAJOR);
 // Distant fine lines can shimmer below one pixel; leave the 10m lines visible.
 metreLines765.material.opacity=.28*clamp((380-dist)/180,0,1);
 metreLines765.visible=metreLines765.material.opacity>.005;
 groupGridMat765.opacity=.30*clamp((380-dist)/220,0,1);groupGrid765.visible=groupGridMat765.opacity>.005;
 gridGuide762.material.opacity=.64*clamp((1650-dist)/350,0,1);
}
function restorePlacementView(){if(placementView){az=placementView.az;elev=placementView.elev;placementView=null}}
const natureType=t=>['nature','parking'].includes(defs[t]?.[6]);
const defaultUse=t=>t==='parkingLot'?'P':t==='field'?'F':natureType(t)?'G':'B';
const placingLot=()=>!!(selected&&selected!=='delete'&&defs[selected]?.[6]!=='road'&&currentLayout&&mode==='orbit');
function planUndoPush(p=draftLayout){if(!p)return;let last=planHistory.at(-1);if(last&&last.w===p.w&&last.d===p.d&&last.cells===p.cells&&last.basement778===p.basement778&&last.parkPlay776===p.parkPlay776&&last.bayMarks===p.bayMarks&&last.parkingAuto===p.parkingAuto&&last.originX===p.originX&&last.originZ===p.originZ)return;planHistory.push({...p});if(planHistory.length>30)planHistory.shift()}
let parkTool776='',parkTurn776=0,parkNote776='';
const activePark776=()=>!!draftLayout&&(editingLot?.type||selected)==='park';
function selectPark776(kind){
 if(!activePark776())return;
 parkTool776=kind;parkTurn776=0;parkNote776='';
 if(kind)paintMode='play';else if(paintMode==='play')paintMode='rect';
 refreshPaintButtons();drawPlan();
}
function drawPark776(ctx,p,cell){
 const draw=(q,ghost=false)=>{
  const m=parkCatalog[q.kind],b=parkBounds(q);if(!m||!b)return;
  const bad=parkCheck(p,q,ghost?p.parkPlay776:p.parkPlay776.filter(x=>x!==q));
  const {x,z}=q;
  ctx.fillStyle=bad?'#ca665a':m.color;ctx.globalAlpha=ghost?.58:.88;
  ctx.fillRect(x+.09,z+.09,b.w-.18,b.d-.18);
  ctx.globalAlpha=1;ctx.strokeStyle=bad?'#ffb1a0':'#f4eee6';ctx.lineWidth=.12;
  ctx.strokeRect(x+.09,z+.09,b.w-.18,b.d-.18);
  if(cell>=4){
   ctx.fillStyle='#142a32';ctx.font='800 1.35px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';
   ctx.fillText(m.code,x+b.w/2,z+b.d/2);
  }
 };
 for(const q of p.parkPlay776||[])draw(q);
 if(gridDrag?.play&&parkCatalog[parkTool776])draw(parkMark(parkTool776,gridDrag.play,parkTurn776),true);
}
function changePark776(cell){
 const p=draftLayout,list=p.parkPlay776||[];
 if(parkTool776==='erase'){
  const item=parkItemAt(p,cell.x,cell.z);
  if(!item){parkNote776='外したい遊具をタップしてください。';drawPlan();return;}
  parkNote776=parkCatalog[item.kind].name+'を外しました。';setDraft({...p,parkPlay776:list.filter(q=>q!==item)});return;
 }
 const q=parkMark(parkTool776,cell,parkTurn776);if(!q)return;
 const problem=list.length>=MAX_PLAY?'この公園は遊具を'+MAX_PLAY+'個まで置けます。':parkCheck(p,q,list);
 if(problem){parkNote776=problem;drawPlan();return;}
 parkNote776=parkCatalog[q.kind].name+'を配置しました。';setDraft({...p,parkPlay776:[...list,q]});
}
for(const [kind,entry] of Object.entries(parkCatalog)){
 const b=document.createElement('button');b.type='button';b.dataset.parkToy=kind;
 b.setAttribute('aria-pressed','false');b.title=entry.w+'m × '+entry.d+'m';
 const dot=document.createElement('i');dot.style.backgroundColor=entry.color;dot.setAttribute('aria-hidden','true');
 b.append(dot,entry.name);b.onclick=()=>selectPark776(kind);$('#parkToys776').append(b);
}
$('#parkErase776').onclick=()=>selectPark776(parkTool776==='erase'?'':'erase');
$('#parkRotate776').onclick=()=>{if(!parkCatalog[parkTool776])return;parkTurn776=1-parkTurn776;parkNote776='置く向きを回転しました。';drawPlan();};
let belowMode778=false,belowNote778='',belowSide870=2;
const belowAllowed778=t=>t!=='themePark'&&hostCanPark(t,defs[t]?.[6]);
function belowDraw778(ctx,p,cell){
 const draw=(q,ghost)=>{
  if(!q)return;
  const bad=!ghost&&invalidHostEntry(p);
  ctx.fillStyle=bad?'#cf6259':ghost?'rgba(144,209,245,.45)':'#5489a7';
  ctx.fillRect(q.x+.05,q.z+.05,ENTRY778-.1,ENTRY778-.1);
  ctx.strokeStyle=bad?'#ffbb9f':'#bde6ff';ctx.lineWidth=.16;
  ctx.strokeRect(q.x+.05,q.z+.05,ENTRY778-.1,ENTRY778-.1);
  if(cell>=3){ctx.fillStyle='#f8fbff';ctx.font='bold 1.25px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(['↑','→','↓','←'][q.side]+' B',q.x+ENTRY778/2,q.z+ENTRY778/2);}
 };
 draw(p.basement778,false);
 if(gridDrag?.below)draw(freeEntrance870(p,gridDrag.below,belowSide870),true);
}
function belowPut778(cell){
 const q=freeEntrance870(draftLayout,cell,belowSide870);
 if(!q){belowNote778='敷地内の入口を置きたい位置をタップしてください。';drawPlan();return;}
 const r=setHostEntrance(draftLayout,{...q,depth:parkingDepth($('#belowDepth778').value)},$('#belowCarve778').checked);
 if(r.err){belowNote778=r.err;drawPlan();return;}
 belowNote778='入口を配置しました。道路または道路につながる舗装があれば利用できます。変更確定まで街には反映されません。';setDraft(r.p);
}
$('#belowPick778').onclick=()=>{
 if(!draftLayout||!belowAllowed778(editingLot?.type||selected))return;
 belowMode778=!belowMode778;parkTool776='';parkNote776='';
 paintMode=belowMode778?'below':'rect';belowNote778='';
 refreshPaintButtons();drawPlan();
};
for(const b of $$('[data-below-side870]'))b.onclick=()=>{
 belowSide870=Number(b.dataset.belowSide870);
 if(draftLayout?.basement778){
  belowNote778='入口の向きを変更しました。';
  setDraft({...draftLayout,basement778:{...draftLayout.basement778,side:belowSide870}});
 }else drawPlan();
};
$('#belowRemove778').onclick=()=>{
 if(!draftLayout?.basement778)return;
 const {basement778,...p}=draftLayout;belowNote778='地下駐車場を外しました。変更確定までは元に戻せます。';setDraft(p);
};
function belowDepthChange778(delta=0){
 const box=$('#belowDepth778'),depth=parkingDepth((Number(box.value)||DEFAULT_PARKING_DEPTH)+delta);box.value=depth;
 if(draftLayout?.basement778&&draftLayout.basement778.depth!==depth){
  belowNote778='地下の深さを更新しました。';setDraft({...draftLayout,basement778:{...draftLayout.basement778,depth}});
 }
}
$('#belowDepth778').onchange=()=>belowDepthChange778();
$('#belowMinus778').onclick=()=>belowDepthChange778(-3.2);
$('#belowPlus778').onclick=()=>belowDepthChange778(3.2);
function hostBasementSummary778(o){
 const access=townAccess.find(v=>v.o===o),a=access?.basementBays??[];
 const c=parkedCount779(o.id);
 const sharing=access?basementSharing866(access,parking749.residents,reservedBays):null;
 const detail=sharing?.total?' <br>自棟割当 '+fmt(sharing.own)+'台 ・ 近隣割当 '+fmt(sharing.nearby)+'台 ・ 空き '+fmt(sharing.free)+'台<br>近隣開放：'+((parking749.unserved.get(o.id)||0)?'自棟優先・空き待ち':!sharing.free?'満車':sharing.open?'対象（空き枠まで利用可）':'対象外（自棟優先・余剰'+SHARED_BASEMENT_MIN866+'台未満）'):'';
 return '地下駐車場：B'+parkingBasements(o.layout.basement778.depth)+' ・ '+c+' / 進入可 '+fmt(a.length)+'台（計画 '+fmt(hostSpaces(o.layout))+'台）'+
  (a.length?detail:'<br>入口は配置済み・車道未接続。敷地を再設計し、入口の正面から道路まで幅3mの舗装でつないでください。');
}
function parkedCount779(id){return [...lotParkedBays754(id).keys()].filter(k=>k.startsWith(id+':hostB')).length;}
function refreshPaintButtons(){
 for(const b of $$('[data-use]')){let kind=b.dataset.use;b.classList.toggle('active',kind===planBrush);b.disabled=kind==='B'&&natureType(editingLot?.type||selected)}
 $('#rectPaint').classList.toggle('active',paintMode==='rect');$('#brushPaint').classList.toggle('active',paintMode==='brush');$('#gridPan').classList.toggle('active',paintMode==='pan');planCanvas.style.cursor=paintMode==='pan'?'grab':'crosshair';
}
function parkingTool750(){const t=editingLot?.type||selected;return planBrush==='P'&&paintMode!=='pan'&&!!t&&t!=='parkingGarage'&&defs[t]?.[6]!=='nature';}
function selectedBay750(spots){
 return baySelected750&&spots.find(b=>b.x===baySelected750.x&&b.z===baySelected750.z&&b.angle===baySelected750.angle)||null;
}
function changeBay750(cell){
 const found=selectBay(draftLayout,cell);
 if(found){baySelected750=found;bayNotice750='駐車枠を選択中';drawPlan();return;}
 const b=bayAtCell(draftLayout,cell,bayTurn750),next=addParkingBay(draftLayout,b);
 if(!next){bayNotice750=b?'ほかの枠と重なっています。位置か向きを変えてください。':'敷地に3m × 5mの空きが必要です。';drawPlan();return;}
 baySelected750=b;bayNotice750='駐車枠を1台追加しました';setDraft(next);
}
function planDimLimits(id){
 const t=editingLot?.type||selected,limit=(draftLayout?siteFloorCap856(t,draftLayout):null)??growthCap856(t);
 if(t==='themePark'){const n={width:editingLot?.w??THEME_W,depth:editingLot?.d??THEME_D,floors:1}[id];if(n)return [n,n];}
 if(t==='cityHall'){const n={width:editingLot?.w??30,depth:editingLot?.d??40,floors:5}[id];if(n)return [n,n];}
 if(t==='parkingUnderground'){const n={width:editingLot?.w??UNDERGROUND_WIDTH,depth:editingLot?.d??UNDERGROUND_LENGTH,floors:1}[id];if(n)return [n,n];}
 if(id==='undergroundDepth760')return [MIN_PARKING_DEPTH,MAX_PARKING_DEPTH];
 // An already built legacy skyscraper is not silently demolished by an update.
 const cap=limit?Math.max(limit,editingLot?.floors||0):Number.MAX_SAFE_INTEGER;
 return id==='floors'?[t==='parkingGarage'?GARAGE_MIN_FLOORS:1,cap]:id==='rooms759'?[1,MAX_APARTMENT_ROOMS]:[t==='parkingGarage'?GARAGE_MIN_SIZE:1,2*B];
}
function apartmentLayout759(value){
 const {rooms,columns,w,d}=apartmentEnvelope(value);
 const cells=Array(w*d).fill('G');
 for(let z=1;z<d-1;z++)cells.fill('S',z*w+1,z*w+w-1);
 for(let n=0;n<rooms;n++){
  const x=2+(n%columns)*5,z=2+Math.floor(n/columns)*6;
  for(let row=z;row<z+6;row++)cells.fill('B',row*w+x,row*w+x+5);
 }
 return {w,d,cells:cells.join(''),roomPlan759:rooms};
}
function syncApartmentRoomInput759(){
 const p=draftLayout,t=editingLot?.type||selected;
 if(!p||!unitBasedApartment(t))return;
 $('#rooms759').value=p.roomPlan759??Math.max(1,Math.floor(useCounts(p).B/30));
}
function rebuildApartmentRooms759(){
 if(!draftLayout||!unitBasedApartment(editingLot?.type||selected))return;
 const n=cleanRooms($('#rooms759').value);
 if(n===(draftLayout.roomPlan759??Math.max(1,Math.floor(useCounts(draftLayout).B/30)))){syncApartmentRoomInput759();return;}
 setDraft(apartmentLayout759(n));
}
function syncDimSteppers(){
 for(const id of ['width','depth','floors','rooms759','undergroundDepth760']){const field=$('#'+id),[min,max]=planDimLimits(id),v=+field.value;
 $('#'+id+'Minus').disabled=field.disabled||v<=min;$('#'+id+'Plus').disabled=field.disabled||v>=max;}
}
function stepPlanDimension(id,delta){
 const el=$('#'+id);if(!draftLayout||el.disabled)return;const [min,max]=planDimLimits(id);
 if(id==='undergroundDepth760'){
  el.value=parkingDepth(Number(el.value)+delta);applyParkingDepth760();return;
 }
 el.value=clamp(Math.round(Number(el.value)||min)+delta,min,max);
 if(id==='width'||id==='depth')resizeDraft();else if(id==='rooms759')rebuildApartmentRooms759();else drawPlan();
}
for(const id of ['width','depth','floors','rooms759','undergroundDepth760']){for(const [suffix,delta] of [['Minus',-1],['Plus',1]])$('#'+id+suffix).onclick=()=>stepPlanDimension(id,delta)}
function drawPlan(){
 if(!draftLayout)return;$('#width').disabled=$('#depth').disabled=irregular868(draftLayout)||['cityHall','parkingUnderground','themePark'].includes(editingLot?.type||selected);const [minF,maxF]=planDimLimits('floors'),floorInput=$('#floors');floorInput.max=maxF;if(+floorInput.value>maxF)floorInput.value=maxF;syncGrowthForm758();syncDimSteppers();const p=draftLayout,t=editingLot?.type||selected,isGarage=t==='parkingGarage',viewportW=Math.max(70,(planViewport.clientWidth||350)-16),viewportH=Math.max(70,(planViewport.clientHeight||420)-16),fixed=t==='cityHall'||t==='parkingUnderground'||t==='themePark';
 const base=Math.max(.025,Math.min(24,viewportW/p.w,viewportH/p.d));const cell=base*gridZoom;
 const cssW=Math.max(1,Math.round(p.w*cell)),cssH=Math.max(1,Math.round(p.d*cell)),ratio=Math.min(devicePixelRatio||1,2);
 const pixelScale=Math.min(ratio,2048/cssW,2048/cssH);const width=Math.max(1,Math.round(cssW*pixelScale)),height=Math.max(1,Math.round(cssH*pixelScale));if(planCanvas.width!==width)planCanvas.width=width;if(planCanvas.height!==height)planCanvas.height=height;
 planCanvas.style.width=cssW+'px';planCanvas.style.height=cssH+'px';const ctx=planCtx;ctx.setTransform(width/p.w,0,0,height/p.d,0,0);ctx.fillStyle='#25353b';ctx.fillRect(0,0,p.w,p.d);
  if(p.cells.length>20000&&!isGarage){
  for(const type of ['B','G','P','F','S']){ctx.fillStyle=USES[type].color;for(const r of rectangles(p,type))ctx.fillRect(r.x,r.z,r.w+.01,r.d+.01);}
 }else for(let z=0;z<p.d;z++)for(let x=0;x<p.w;x++){ctx.fillStyle=isGarage&&garageRampCell(p,x,z)?'#c28f52':(USES[p.cells[z*p.w+x]]?.color||'#25353b');ctx.fillRect(x,z,1.01,1.01)}
 ctx.beginPath();ctx.strokeStyle='rgba(21,39,42,.52)';ctx.lineWidth=Math.min(.24,1/Math.max(1,cell));for(let x=0;x<=p.w;x++){ctx.moveTo(x,0);ctx.lineTo(x,p.d)}for(let z=0;z<=p.d;z++){ctx.moveTo(0,z);ctx.lineTo(p.w,z)}ctx.stroke();
 // Every 5 m uses a stronger guide so small screens remain legible.
 ctx.beginPath();ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=Math.min(.25,1.5/Math.max(1,cell));for(let x=0;x<=p.w;x+=5){ctx.moveTo(x,0);ctx.lineTo(x,p.d)}for(let z=0;z<=p.d;z+=5){ctx.moveTo(0,z);ctx.lineTo(p.w,z)}ctx.stroke();
 const c=useCounts(p),levels=isGarage?garageFloors($('#floors').value):Math.max(1,+$('#floors').value||1);
 $('#planArea').textContent=fmt(area868(p))+' m²';$('#planBuildArea').textContent=t==='parkingUnderground'?'地上は入口のみ':isGarage?'茶色：スロープ帯':'建築面積 '+fmt(c.B)+' m²';
 const spots=isGarage?garageSpots(p):parkingSpots(p),chosen=selectedBay750(spots),parking=parkingTool750(),isPark=t==='park';
 for(const k of Object.keys(c))$('#count'+k).textContent=k==='P'?fmt(spots.length)+'台':fmt(c[k])+'m²';
 $('#bayTools').hidden=!parking;$('#bayTurn').textContent=chosen?'選んだ枠を回転':'向き：'+(bayTurn750?'横':'縦')+' ↻';
 $('#bayRemove').disabled=!chosen;
 $('#planFill').hidden=isGarage||parking||fixed;
 $('#rectPaint').hidden=$('#brushPaint').hidden=isGarage||parking||fixed;
 const outline=(b,highlight=false,preview=false)=>{
  const l=b.x-b.w/2,t=b.z-b.d/2;
  ctx.lineWidth=highlight?.17:.10;
  ctx.strokeStyle=highlight?'#fff2a9':'rgba(248,255,255,.92)';
  if(preview){ctx.fillStyle='rgba(226,247,181,.50)';ctx.fillRect(l+.05,t+.05,b.w-.10,b.d-.10)}
  ctx.strokeRect(l+.13,t+.13,b.w-.26,b.d-.26);
  if(cell>=5){ctx.fillStyle=highlight?'#fffbd8':'#f6fbfa';ctx.font='700 .9px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('P',b.x,b.z);}
 };
 for(const b of spots)outline(b,b===chosen);
 if(isPark)drawPark776(ctx,p,cell);
 if(belowAllowed778(t))belowDraw778(ctx,p,cell);
 if(parking&&gridDrag?.slot){
  const ghost=bayAtCell(p,gridDrag.slot,bayTurn750);
  if(ghost&&!selectBay(p,gridDrag.slot))outline(ghost,true,true);
 }
 const bays=spots.length, breakdown=isGarage?garageAreas(p,levels):null, cap=housingPeople759({type:t,w:p.w,d:p.d,floors:levels,layout:p},defs[t][6],c.B,bays);
 $('#planCapacity').textContent=isGarage?levels+'階 × '+bays+'台 = '+garageCapacity(p,levels)+'台（道路接続時）':[cap.floorArea?'延べ '+fmt(cap.floorArea)+'m²':'',cap.residentCapacity?'入居定員 '+fmt(cap.residentCapacity)+'人':cap.jobs?'就業定員 '+fmt(cap.jobs)+'人':'',c.P||t==='parkingLot'?'駐車 '+bays+'台':''].filter(Boolean).join(' ・ ');
 if(t==='themePark')$('#planCapacity').textContent='就業定員 '+fmt(cap.jobs)+'人 ・ 来園受入目安 '+fmt(cap.visitCapacity)+'人/日';
 if(t==='parkingUnderground')$('#planCapacity').textContent='地下'+parkingBasements(p.undergroundDepth760)+'階・計 '+undergroundSpaces({layout:p})+'台（道路接続時）';
 if(isGarage||t==='parkingLot'){
  const b=isGarage?breakdown:parkingAreaBreakdown(p);
  $('#planCapacity').textContent+=' ｜ 枠 '+fmt(b.bayArea)+'m²'+(isGarage?'・スロープ '+fmt(b.rampArea)+'m²・通路ほか '+fmt(b.extraArea)+'m²':b.laneArea!=null?'・車路 '+fmt(b.laneArea)+'m²・余り '+fmt(b.extraArea)+'m²':'・枠以外 '+fmt(b.extraArea)+'m²');
 }
 const extra=editingLot?editCost(t,p,levels):0, blocked=editingLot&&!free(p.originX+p.w/2,p.originZ+p.d/2,p.w,p.d,false,editingLot,p);
 $('#planCost').textContent=editingLot?(extra?'増築 '+moneyFmt(extra):'配置変更'):moneyFmt(cost(t,p.w,p.d,levels,p));
 $('#planUndo').disabled=!planHistory.length;$('#planApply').disabled=!!blocked||extra>state.money||(t==='parkingLot'?!parkingSpots(p).length&&!p.autoPlace760:t!=='themePark'&&!natureType(t)&&c.B===0)||t==='apartment'&&p.roomPlan759&&c.B<30;
 $('#planMessage').textContent=blocked?'道路・隣の敷地と重なっています。寸法を小さくしてください。':extra>state.money?'拡張・増築の資金が不足しています。':t==='parkingUnderground'?'道路や舗装がなくても建設できます。建設後に入口の向きを指定してください。':p.autoPlace760?'置き場所を選んだら道路に合わせて自動配置します':isGarage?(p.garagePlan775?'車路とスロープを残し、縦列と直角枠を自動配置。':'旧配置。「枠を自動配置」で新しい配置を確認できます。'):$('#planApply').disabled?(t==='parkingLot'?'駐車枠を1台置くか「自動配置」を押してください。':'建物のマスを1つ以上指定してください。'):paintMode==='pan'?'ドラッグで図面を移動。塗るには色か範囲を選択。':parking?(bayNotice750||'タップで1台置く。道路か、道路につながる舗装に枠を接してください。'):'タップ・ドラッグで塗る。2本指で拡大・移動。';
 if(isPark){
  const bad=parkInvalid(p), m=parkCatalog[parkTool776], b=parkBounds({kind:parkTool776,turn:parkTurn776});
  for(const toy of $$('[data-park-toy]')){
   const on=toy.dataset.parkToy===parkTool776;toy.classList.toggle('active',on);toy.setAttribute('aria-pressed',String(on));
  }
  $('#parkErase776').classList.toggle('active',parkTool776==='erase');$('#parkErase776').setAttribute('aria-pressed',String(parkTool776==='erase'));
  $('#parkRotate776').disabled=!m;$('#parkCount776').textContent=(p.parkPlay776?.length||0)+'個';
  $('#planCapacity').textContent=m?m.name+' '+b.w+'m × '+b.d+'m':'遊具 '+(p.parkPlay776?.length||0)+'個';
  if(bad){$('#planApply').disabled=true;$('#planMessage').textContent='赤い遊具は敷地外か緑地外です。遊具を外すか、敷地・緑地を直してください。';}
  else if(!blocked)$('#planMessage').textContent=parkNote776||(m?'緑地で遊具の中心をタップ。':'遊具を選ぶと置けます。「遊具を外す」で撤去。');
 }

 if(belowAllowed778(t)){
  const bad=invalidHostEntry(p), q=p.basement778;
  $('#belowPick778').classList.toggle('active',belowMode778);
  $('#belowPick778').setAttribute('aria-pressed',String(belowMode778));
  $('#belowRemove778').hidden=!q;
  $('#belowData778').hidden=!belowMode778&&!q;
  for(const b of $$('[data-below-side870]')){const active=Number(b.dataset.belowSide870)===(q?.side??belowSide870);b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));}
  $('#belowStatus778').textContent=q?'B'+parkingBasements(q.depth)+' ・ '+fmt(hostSpaces(p))+'台':'入口 5×5m';
  if(bad){$('#planApply').disabled=true;$('#planMessage').textContent='地下入口が建物などと重なっているか敷地外です。入口を置き直すか外してください。';}
  else if(!blocked&&(belowMode778||belowNote778))$('#planMessage').textContent=belowNote778||'敷地内の好きな位置をタップ。矢印で入口の向きを選択。道路まで幅3mの舗装をつなげてください。';
 }

}
function setDraft(p,record=true){if(record)planUndoPush();if(editingLot&&p.originX==null)p={...p,originX:draftLayout.originX,originZ:draftLayout.originZ};draftLayout=p;$('#width').value=p.w;$('#depth').value=p.d;syncApartmentRoomInput759();drawPlan()}
function editCost(type,p,floors){const o=editingLot;return Math.max(0,cost(type,p.w,p.d,type==='parkingGarage'?floors:undefined,p)-cost(type,o.w,o.d,type==='parkingGarage'?o.floors:undefined,o.layout))}
function applyParkingDepth760(){
 if(!draftLayout||(editingLot?.type||selected)!=='parkingUnderground')return;
 const val=parkingDepth($('#undergroundDepth760').value);
 $('#undergroundDepth760').value=val;
 if(draftLayout.undergroundDepth760!==val)setDraft({...draftLayout,undergroundDepth760:val});else drawPlan();
}
$('#undergroundDepth760').onchange=applyParkingDepth760;
const expansionFill=t=>t==='field'?'F':defs[t]?.[6]==='nature'?'G':'S';
function resizedParcel(p,q,t,fill){
 const w=Math.round(q.right-q.left),d=Math.round(q.bottom-q.top);
 let layout=t==='parkingGarage'?garageLayout(w,d,p.garageTurn):reframeLot(p,p.originX,p.originZ,q.left,q.top,w,d,fill);
 if(t==='park')layout=parkReframe(p,layout,q.left-p.originX,q.top-p.originZ);
 if(p.basement778)layout=reframeHostEntry(p,layout,q.left-p.originX,q.top-p.originZ);
 if(t==='parkingLot'&&p.parkingAuto!==false&&!p.bayMarks?.some(b=>Number.isInteger(b.entry760)))layout=fitSurfaceParking(layout,p.parkingTurn||0);
 return {...layout,originX:q.left,originZ:q.top};
}
function parcelObstacles782(p,ignore){
 const obstacles=[...state.lots.filter(o=>o!==ignore).flatMap(footprint868),...cityBarrierBoxes850(state.city850)].map(o=>lotBounds(o.x,o.z,o.w,o.d));
 for(const r of roads.values()){
  if(Math.abs(r.x-p.originX)>B*2||Math.abs(r.z-p.originZ)>B*2)continue;
  for(const q of roadFootprints762(r))obstacles.push(lotBounds(q.x,q.z,q.w,q.d));
 }
 for(const t of walkMap759.values())obstacles.push(lotBounds(t.x,t.z,WALK_STEP,WALK_STEP));
 return obstacles;
}
function fitConnectedParcel868(p,t,ignore){
 const obstacles=state.lots.filter(o=>o!==ignore).flatMap(footprint868);
 obstacles.push({x:-8200,z:(state.city850.north+state.city850.south)/2,w:400,d:state.city850.south-state.city850.north});
 for(let z=-1800;z<=1800;z+=10)obstacles.push({x:riverBend(z),z,w:25,d:11});
 for(const p of state.civicPlans850||[])if(civicActive850(p))obstacles.push(...(p.plots||[]),...(p.job?blockCorridors(p.job):[]));
 obstacles.push(...highwayObstacleBoxes830(),...state.roadJobs790.flatMap(blockCorridors),...[...walkMap759.values()].map(walkBounds));
 for(const r of roads.values())if(Math.abs(r.x-p.originX-p.w/2)<p.w/2+240&&Math.abs(r.z-p.originZ-p.d/2)<p.d/2+240)obstacles.push(...roadFootprints762(r));
 for(const plot of state.parcels830||[])if(['available','sale','sold','reserved','forSale','listed','planned'].includes(plot.status)&&plot.id!==ignore?.parcel830)obstacles.push(plot);
 const q=connectedParcel868(p,obstacles,state.city850,t==='park'?'G':'S',{intersects,limit:400});
 if(!q||area868(q)<=0){toast('つながる空き地がありません');return null;}
 if(ignore&&area868(q)<area868(p)||ignore&&q.w===p.w&&q.d===p.d&&q.cells===p.cells){toast('これ以上広げられる空きがありません');return null;}
 let next={...p,...q};
 if(t==='park')next=parkReframe(p,next,q.originX-p.originX,q.originZ-p.originZ);
 if(t==='parkingLot'){delete next.bayMarks;next={...next,cells:next.cells.replaceAll('P','S'),parkingAuto:false,autoPlace760:true};}
 if(q.limited868)toast('空き地が広いため、今回の調査範囲は最大400m四方です');
 return next;
}
function fitParcel(p,t,ignore=null){
 if(t==='park'||t==='parkingLot')return fitConnectedParcel868(p,t,ignore);
 const s={left:p.originX,right:p.originX+p.w,top:p.originZ,bottom:p.originZ+p.d};
 const q=constrainedFreeLot(s,parcelObstacles782(p,ignore),B,sheetBudget751(p));
 if(!q){toast('先に重なりを解消してください');return null}
 if(q.right-q.left===p.w&&q.bottom-q.top===p.d){toast('この位置ではこれ以上広げられません');return null}
 return resizedParcel(p,q,t,ignore?expansionFill(t):t==='parkingLot'?'S':defaultUse(t));
}
function resizeDraft(){
 if(!draftLayout)return;
 const [minW,maxW]=planDimLimits('width'),[minD,maxD]=planDimLimits('depth'),t=editingLot?.type||selected;
 const w=clamp(Math.round(Number($('#width').value)||draftLayout.w),minW,maxW),d=clamp(Math.round(Number($('#depth').value)||draftLayout.d),minD,maxD);
 if(w*d>sheetBudget751(draftLayout)){$('#width').value=draftLayout.w;$('#depth').value=draftLayout.d;drawPlan();$('#planMessage').textContent='この端末で編集できる敷地データ量を超えます。間口か奥行を調整してください。';return false;}
 if(irregular868(draftLayout)&& (w!==draftLayout.w||d!==draftLayout.d)){$('#width').value=draftLayout.w;$('#depth').value=draftLayout.d;drawPlan();$('#planMessage').textContent='不整形敷地は「空きいっぱい」で拡張できます。';return false;}
 if(w===draftLayout.w&&d===draftLayout.d){$('#width').value=w;$('#depth').value=d;drawPlan();return}
 if(editingLot){
  const p=draftLayout,{originX:left,originZ:top}=p;
  const q=resizeBySpace({left,top,right:left+p.w,bottom:top+p.d},w,d,parcelObstacles782(p,editingLot),B,sheetBudget751(p));
  if(!q){
   $('#width').value=p.w;$('#depth').value=p.d;drawPlan();
   $('#planSubtitle').textContent='隣の敷地や道路と重なっています。寸法を小さくしてください。';return false;
  }
  const aw=q.right-q.left,ad=q.bottom-q.top;
  if(aw===p.w&&ad===p.d){
   $('#width').value=p.w;$('#depth').value=p.d;drawPlan();
   $('#planSubtitle').textContent='周りにこれ以上広げられる空きがありません。';return;
  }
  setDraft(resizedParcel(p,q,t,expansionFill(t)));
  const more=[[q.right-left-p.w,'右'],[q.bottom-top-p.d,'下'],[left-q.left,'左'],[top-q.top,'上']].filter(([n])=>n>.01).map(([n,k])=>k+'へ'+Math.round(n)+'m');
  const part=aw<w||ad<d;
  $('#planSubtitle').textContent=more.length?'拡張：'+more.join('・')+(part?'（空いている範囲まで）':''):'寸法を変更。既存の配置は元の場所に維持します。';
 }
 else setDraft(t==='parkingGarage'?garageLayout(w,d,draftLayout.garageTurn):t==='parkingLot'&&draftLayout.parkingAuto!==false&&!draftLayout.bayMarks?.some(b=>Number.isInteger(b.entry760))?fitSurfaceParking(resizeLayout(draftLayout,w,d,'S'),draftLayout.parkingTurn||0):resizeLayout(draftLayout,w,d,defaultUse(t)));
}
function openPlanner(edit=null,initial=false){
 if(relocatingLot752)return;
 if(edit?.demolition790){toast('解体を取り消してから再設計してください');return;}
 if(edit?.job758){toast('工事が終わると再設計できます');return;}
 initialPlan=initial;editingLot=edit;const t=edit?.type||selected;if(!t||t==='delete'||defs[t][6]==='road')return;
 if(edit){const w=Math.round(edit.w),d=Math.round(edit.d);if(validLayout(edit.layout,w,d))draftLayout={...edit.layout};else{draftLayout=t==='parkingLot'?parkingLayout(w,d):createLayout(w,d,t==='field'?'F':'G');if(!natureType(t)){let bw=clamp(Math.round(edit.bw||edit.w*.7),1,w),bd=clamp(Math.round(edit.bd||edit.d*.69),1,d),x=Math.floor((w-bw)/2),z=Math.floor((d-bd)/2);draftLayout=paintRect(draftLayout,{x,z},{x:x+bw-1,z:z+bd-1},'B')}}draftLayout.originX=edit.x-edit.w/2;draftLayout.originZ=edit.z-edit.d/2;draftFloors=edit.growth758?.goal||edit.floors||defaultFloors[t]||1;draftZone=edit.zone||defs[t][7]||1}
 else{draftLayout={...currentLayout,...(parkingTemplate760?{autoPlace760:true}:{})};draftFloors=currentFloors;draftZone=currentZone||defs[t][7]||1}
 $('#parkTools776').hidden=t!=='park';parkTool776='';parkTurn776=0;parkNote776='';
 $('#belowTools778').hidden=!belowAllowed778(t);belowMode778=false;belowNote778='';belowSide870=draftLayout.basement778?.side??2;$('#belowCarve778').checked=false;$('#belowDepth778').value=parkingDepth(draftLayout.basement778?.depth);
 if(t==='park')draftLayout=parkSeed(draftLayout,!!edit&&!validLayout(edit.layout,edit.w,edit.d));
 openingLayout757={...draftLayout};draftExterior757=edit?exterior757(edit):currentExterior757;updateExteriorControl757(t);
 $('#planAutoGrowRow').hidden=!canGrow(t);$('#planAutoGrow').checked=edit?!!edit.growth758:currentAuto758;$('#planAutoGrow').disabled=!edit&&housingType(t);
 $('#apartmentRooms759').hidden=!unitBasedApartment(t);syncApartmentRoomInput759();
 $('#undergroundDepthRow760').hidden=t!=='parkingUnderground';$('#undergroundDepth760').value=parkingDepth(draftLayout.undergroundDepth760);
 syncGrowthForm758();
 planBrush=defaultUse(t);paintMode='rect';gridZoom=1;planHistory=[];gridDrag=null;gridPointers.clear();bayTurn750=0;baySelected750=null;bayNotice750='';
 $('#planTitle').textContent=(edit?'再設計：':'敷地設計：')+defs[t][0];$('#planSubtitle').textContent=t==='parkingUnderground'?'地上に入口のみ・地下の深さを指定':t==='themePark'?'間口 '+draftLayout.w+'m × 奥行 '+draftLayout.d+'m ・ 観覧車とメリーゴーランド':t==='cityHall'?draftLayout.w+'m × '+draftLayout.d+'m ・ 地上5階（固定）':edit?'1マス＝1m × 1m ・ 右・下を優先。空きがなければ左・上へ':'1マス＝1m × 1m ・ 外周まで建設可能';
 const isGarage=t==='parkingGarage',fixed=t==='cityHall'||t==='parkingUnderground'||t==='themePark';$('#paintTools').hidden=isGarage||fixed;$('#rectPaint').hidden=$('#brushPaint').hidden=$('#planFill').hidden=$('#planUndo').hidden=isGarage||fixed;if(isGarage||fixed)paintMode='pan';
 $('#width').min=$('#depth').min=planDimLimits('width')[0];$('#width').value=draftLayout.w;$('#depth').value=draftLayout.d;$('#width').max=planDimLimits('width')[1];$('#depth').max=planDimLimits('depth')[1];$('#width').disabled=$('#depth').disabled=fixed||irregular868(draftLayout);$('#floors').disabled=fixed;$('#planMaxFit').hidden=!edit||fixed;$('#planParkFit').hidden=fixed||(!isGarage&&defs[t][6]==='nature');$('#planParkFit').title=isGarage?'車路を残して立駐の駐車枠を引き直す':'建物・緑地・農地を残し、舗装面に駐車枠を引き直す';
 $('#floors').value=draftFloors;$('#floors').min=planDimLimits('floors')[0];$('#floors').max=planDimLimits('floors')[1];$('#floorWrap').hidden=(natureType(t)&&!isGarage)||t==='themePark';
 $('#planApply').textContent=edit?'変更を確定':'配置へ進む';planner.hidden=false;refreshPaintButtons();drawPlan();planViewport.scrollLeft=0;planViewport.scrollTop=0;requestAnimationFrame(()=>{if(!planner.hidden)drawPlan()});
}
$('#planExteriorSelect').onchange=e=>{const t=editingLot?.type||selected;draftExterior757=!editingLot&&e.target.value==='random'?'random':exteriorType757(t,e.target.value)?.[0]||'';syncExteriorPreview757(t);};
function syncGrowthForm758(){
 const auto=$('#planAutoGrow').checked;
 $('#floorWrap label').textContent=auto?'目標階数':'階数';
 const t=editingLot?.type||selected,cap=HOME_FLOORS[t];
 if(draftLayout&&hasHeightEnvelope856(t)){const site=siteFloorCap856(t,draftLayout),old=editingLot?.floors||0;$('#planAutoHint').textContent='敷地と建築面積のバランス：上限 '+site+'階'+(old>site?'（既設 '+old+'階は維持）':'')+(auto?'・入居／就業に応じて増築':'');return;}
 if(isShop856(t)){$('#planAutoHint').textContent='来店需要・従業員・推定収益に応じて最大 '+SHOP_FLOORS856[t]+'階まで増築';return;}
 $('#planAutoHint').textContent=cap?(!editingLot?'1階から入居に合わせて増築・最大 ':auto?'入居に合わせて増築・最大 ':'住宅の上限 ')+cap+'階':auto?'入居・就業が増えたら目標階数まで増築':'指定した階数で建設';
}
$('#planAutoGrow').onchange=()=>{
 if(!$('#planAutoGrow').checked&&editingLot?.growth758&&+$('#floors').value===editingLot.growth758.goal)$('#floors').value=editingLot.floors;
 syncGrowthForm758();drawPlan();
};
function closePlanner(){const cancel=initialPlan;initialPlan=false;planner.hidden=true;editingLot=null;draftLayout=null;gridDrag=null;gridPointers.clear();if(cancel)cancelPlacement();else showCatalog()}
function updatePreviewTexture(){
 if(!currentLayout)return;const p=currentLayout,k=Math.min(6,2048/p.w,2048/p.d);planTextureCanvas.width=Math.max(1,Math.round(p.w*k));planTextureCanvas.height=Math.max(1,Math.round(p.d*k));const ctx=planTextureCanvas.getContext('2d');
 for(const use of ['B','G','P','F','S']){ctx.fillStyle=USES[use].world;for(const r of rectangles(p,use))ctx.fillRect(r.x*k,r.z*k,r.w*k+.2,r.d*k+.2)}
 planTexture.needsUpdate=true;
}
// Keep a small drag margin around the shared cell boundary.
function dragPlacementAnchor755(x,z){
 if(!hovered){setPlacementAnchor(x,z);return;}
 setPlacementAnchor(Math.abs(x-hover.x)<.64?hover.x:x,Math.abs(z-hover.z)<.64?hover.z:z);
}
function setPlacementAnchor(x,z){if(!placingLot())return;const nx=mapLotCenter(x,currentLayout.w),nz=mapLotCenter(z,currentLayout.d);if(hovered&&hover.x===nx&&hover.z===nz)return;hover.set(nx,0,nz);hovered=true;if(parkingTemplate760)queueParkingFit760();updatePlacementUI()}
function configurePlacementCamera(){
 if(!placementView)placementView={az,elev};setMode('orbit');moveMode=false;$('#pan').classList.remove('active');
 az=0;elev=1.535;dist=Math.min(dist,Math.max(50,Math.max(currentLayout.w,currentLayout.d)*3.4));hovered=false;
 $('#hint').textContent='1マス1m ・ 10マスごとに太線';
}
function commitPlanner(){
 if(!draftLayout)return;
 if(resizeDraft()===false)return;
 const t=editingLot?.type||selected;if(t==='parkingUnderground')applyParkingDepth760();if(t==='parkingLot'&&!parkingSpots(draftLayout).length&&!draftLayout.autoPlace760){toast('駐車区画を指定してください');return}if(t!=='themePark'&&!natureType(t)&&!useCounts(draftLayout).B){toast('建物のマスを指定してください');return}
 if(t==='park'&&parkInvalid(draftLayout)||belowAllowed778(t)&&invalidHostEntry(draftLayout)){drawPlan();return;}
 const [minFloors,maxFloors]=planDimLimits('floors');
 draftFloors=clamp(floorNumber751($('#floors').value,defaultFloors[t]||1),minFloors,maxFloors);
 if(parkingFitBusy760){toast('車路と駐車枠を計算中です');return;}
 const auto=!editingLot&&housingType(t)||canGrow(t)&&$('#planAutoGrow').checked;
 const actual=editingLot?(editingLot.floors||defaultFloors[t]||1):draftFloors;
 const growth=editingLot&&auto?{goal:Math.max(actual,draftFloors),ready:editingLot.growth758?.ready||0}:null;
 const fixedTarget=auto?actual:draftFloors;
 if(editingLot&&fixedTarget===actual&&
  ['w','d','originX','originZ','cells','bayMarks','basement778','parkPlay776','garagePlan775','garageTurn','roomPlan759','undergroundDepth760'].every(k=>draftLayout[k]===openingLayout757[k])){
  const o=editingLot,old=lotMeshes.get(o.id);
  const changed=draftExterior757!==exterior757(o);
  if(growth){if(o.growth758?.goal!==growth.goal)o.growth758=growth;}else delete o.growth758;
  if(changed){
   if(draftExterior757)o.exterior757=draftExterior757;else delete o.exterior757;
   forgetLotVisual717(old);old?.removeFromParent();buildLot(o);
  }
  planner.hidden=true;editingLot=null;draftLayout=null;initialPlan=false;gridDrag=null;gridPointers.clear();
  inspect(o);save();toast(changed?'外観を変更した':'建物の設定を更新した');return;
 }
 if(editingLot){const o=editingLot,old=lotMeshes.get(o.id);const {originX,originZ,...layout}=draftLayout,x=originX+layout.w/2,z=originZ+layout.d/2;const extra=editCost(t,layout,draftFloors);if(!free(x,z,layout.w,layout.d,false,o,layout)){toast('道路や隣の敷地と重なっています');return}if(extra>state.money){toast('拡張の資金が不足しています');return}state.money-=extra;forgetLotVisual717(old);lotGroup.remove(old);const b=boundsOf(layout);Object.assign(o,{x,z,w:layout.w,d:layout.d,layout});o.bw=b?.w||0;o.bd=b?.d||0;o.floors=Math.min(actual,fixedTarget);if(fixedTarget>actual)o.job758=buildingJob(buildNow758(),actual,fixedTarget);if(growth)o.growth758=growth;else delete o.growth758;if(draftExterior757)o.exterior757=draftExterior757;else delete o.exterior757;if(defs[t][7])o.zone=draftZone;buildLot(o);planner.hidden=true;editingLot=null;draftLayout=null;refreshZones();updateUI();inspect(o);toast('敷地の配置を更新した');return}
 currentAuto758=auto;currentExterior757=draftExterior757;currentLayout={...draftLayout};
 parkingTemplate760=draftLayout.autoPlace760?{...draftLayout}:null;
 parkingPosition760='';parkingPlacementNotice760='';lotW=currentLayout.w;lotD=currentLayout.d;currentFloors=draftFloors;currentZone=draftZone;zoneSize=currentZone;
 planner.hidden=true;initialPlan=false;draftLayout=null;gridPointers.clear();gridDrag=null;updatePreviewTexture();if(!hovered){configurePlacementCamera();setPlacementAnchor(target.x,target.z)}else setPlacementAnchor(hover.x,hover.z);queueParkingFit760();showCatalog();updatePlacementUI();
}
function updatePlacementUI(){
 let active=placingLot();$('#game').classList.toggle('placing',active);if(!active){planOverlay.visible=false;planOutline.visible=false;placementGrid.visible=false;relocateArrow769.visible=false;return}
 const p=currentLayout,c=useCounts(p),moving=relocatingLot752,price=moving?0:cost(selected,p.w,p.d,currentFloors,p);lotW=p.w;lotD=p.d;
 const overlapFree=hovered&&free(hover.x,hover.z,p.w,p.d,false,moving,p);
 const changed=!moving||relocateTurn769!==0||Math.abs(hover.x-moving.x)>.001||Math.abs(hover.z-moving.z)>.001;
 $('#area').textContent=moving?defs[moving.type][0]+'の移設 ・ '+p.w+'×'+p.d+'m ・ 費用なし':p.w+'×'+p.d+'m ・ '+fmt(area868(p))+'m² / '+(selected==='parkingUnderground'?'深さ '+parkingDepth(p.undergroundDepth760)+'m・'+undergroundSpaces({layout:p})+'台':selected==='parkingGarage'?currentFloors+'階・'+garageCapacity(p,currentFloors)+'台':selected==='themePark'?'観覧車・メリーゴーランド':'建物 '+fmt(c.B)+'m²')+' / '+moneyFmt(price);
 let valid=overlapFree&&changed&&(!parkingTemplate760||parkingPosition760===hover.x+','+hover.z)&&(moving?state.lots.includes(moving):state.money>=price&&(selected==='parkingLot'?parkingSpots(p).length>0:selected==='themePark'||natureType(selected)||c.B>0));
 const status=$('#placeStatus'),relocation=moving&&hovered?relocationPreview769(moving,p):null;
 const portal=selected==='parkingUnderground'&&hovered?(relocation||placementUnderground869(hover.x,hover.z,p)):null;
 const dock=portal?getUndergroundGate760(portal):null;
 relocateArrow769.visible=!!portal||!!relocation&&relocateCanFace769(selected);
 if(relocateArrow769.visible){
  const yaw=portal?undergroundRoadFacing760(portal):streetFacing(relocation);
  const sin=Math.sin(yaw),cos=Math.cos(yaw),dist=Math.max(.2,(Math.abs(sin)>.5?p.w:p.d)/2-1.6);
  relocateArrow769.position.set(hover.x+sin*dist,.34,hover.z+cos*dist);relocateArrow769.rotation.y=yaw;
  relocateArrow769.scale.setScalar(Math.min(1,Math.min(p.w,p.d)*.25));
 }
 status.textContent=!hovered?(moving?'地図をタップして移す場所を選ぶ':'地図をタップして建てる場所を選ぶ'):!overlapFree?'道路・他の敷地と重複、またはマップの外です':!changed?'移設先を選ぶか「90°回転」。確定までは元の場所のまま':state.money<price?'資金不足':moveMode?'地図移動中：移動ボタンでもどる':moving?(selected==='parkingUnderground'&&!dock?'入口が道路につながっていません':relocateTurn769?relocateTurn769*90+'°回転 ・ 確定まで元の建物はそのまま':'移設可能 ・ 確定で敷地ごと移動'):parkingTemplate760&&parkingPlacementNotice760?parkingPlacementNotice760:selected==='parkingUnderground'&&!dock?'設置可能・建設後に入口の向きを変更できます（未接続）':'設置可能 ・ 矢印で1m調整';
 const hint=$('#arcadePlacement786');
 hint.hidden=!arcadeType786(selected);
 if(!hint.hidden){
  const frontage=hovered&&overlapFree&&arcadeFrontage786({x:hover.x,z:hover.z,w:p.w,d:p.d})!=null;
  hint.textContent=frontage?'アーケード対応：歩道に面しています':'アーケード対応：歩道沿いに置けます';
 }
 status.classList.toggle('invalid',hovered&&!overlapFree);
 $('#planEdit').hidden=!!moving;
 $('#placeMaxFit').hidden=!!moving||['cityHall','parkingUnderground','themePark'].includes(selected);
 $('#rotate').hidden=!moving&&['cityHall','themePark'].includes(selected);
 $('#rotate').textContent=portal&&!moving?'入口 ↻ '+UNDERGROUND_DIRECTIONS869[undergroundSide869(portal.facing769)].name:moving&&relocateTurn769?'90°回転（'+relocateTurn769*90+'°）':'90°回転';
 $('#placeMaxFit').disabled=!hovered;$('#placeConfirm').disabled=!valid;$('#placeConfirm').textContent=moving?'ここへ移設':'ここに建設';
 for(const id of ['#nudgeLeft','#nudgeRight','#nudgeUp','#nudgeDown'])$(id).disabled=!hovered;updateWorldGrid();
 planOverlay.visible=hovered;planOutline.visible=hovered&&!irregular868(p);planOverlay.position.set(hover.x,.30,hover.z);planOverlay.scale.set(p.w,p.d,1);planOverlay.material.color.set(valid?0xffffff:0xffa49a);
 planOutline.position.set(hover.x,.35,hover.z);planOutline.scale.set(p.w,1,p.d);planOutline.material.color.set(valid?0xf0ffe7:0xff4545);planOverlay.material.opacity=valid?.78:.85;
}
function confirmPlacement(){if(!placingLot()||!hovered){toast('先に敷地の位置を選んでください');return}if(relocatingLot752){commitRelocation752();return;}place(hover.x,hover.z);updatePlacementUI()}
function beginRelocation752(o){
 if(!o||!state.lots.includes(o))return;
 if(o.demolition790){toast('解体を取り消してから移設してください');return;}
 cancelPlacement();relocatingLot752=o;selected=o.type;category=defs[o.type][6];zoneMode=null;zoneGroup.clear();
 currentLayout=validLayout(o.layout,o.w,o.d)?o.layout:o.type==='park'?parkSeed(createLayout(o.w,o.d,'G'),true):o.type==='parkingLot'?parkingLayout(o.w,o.d):legacyTripLayout(o);
 relocateBaseLayout769=currentLayout;relocateTurn769=0;relocateBaseYaw769=o.type==='parkingUnderground'?undergroundRoadFacing760(o):streetFacing(o);
 currentFloors=o.floors||defaultFloors[o.type]||1;currentZone=o.zone||0;
 inspectedLot=null;$('#inspect').hidden=true;
 configurePlacementCamera();target.set(o.x,0,o.z);hover.set(o.x,0,o.z);hovered=true;
 updatePreviewTexture();showCatalog();updatePlacementUI();
}
function commitRelocation752(){
 const o=relocatingLot752;
 if(!o||!state.lots.includes(o)||!hovered)return false;
 const p=currentLayout,x=mapLotCenter(hover.x,p.w),z=mapLotCenter(hover.z,p.d),turn=relocateTurn769;
 if(!turn&&Math.abs(hover.x-o.x)<.001&&Math.abs(hover.z-o.z)<.001){toast('移設先を選ぶか、敷地を回転してください');return false;}
 if(!free(x,z,p.w,p.d,false,o,p)){toast('道路や他の敷地と重なっているため移せません');return false;}
 const old=lotMeshes.get(o.id);if(old){forgetLotVisual717(old);old.removeFromParent();}
 if(o.parcel830&&(x!==o.x||z!==o.z)){const p=state.parcels830.find(v=>v.id===o.parcel830);if(p)p.status='withdrawn';delete o.parcel830;delete o.landPrice830;delete o.buyerGroup830;}
 o.x=x;o.z=z;
 if(turn){
  const b=boundsOf(p);Object.assign(o,{w:p.w,d:p.d,layout:{...p},bw:b?.w||0,bd:b?.d||0});
  if(relocateCanFace769(o.type))o.facing769=relocatedFacing769();
 }
 buildLot(o);
 cancelPlacement();refreshZones();updateUI();inspect(o);toast(defs[o.type][0]+(turn?'を回転して配置した':'を移設した'));return true;
}
function nudgePlacement(dx,dz){if(!placingLot()||!hovered)return;setPlacementAnchor(hover.x+dx,hover.z+dz)}
 for(const [id,x,z] of [['#nudgeLeft',-1,0],['#nudgeRight',1,0],['#nudgeUp',0,-1],['#nudgeDown',0,1]])$(id).onclick=()=>nudgePlacement(x,z);
 function rotatePlacement(){
 if(!placingLot()||!relocatingLot752&&['cityHall','themePark'].includes(selected))return;
 if(selected==='parkingUnderground'&&!relocatingLot752){
  const old=placementUnderground869(hovered?hover.x:target.x,hovered?hover.z:target.z,currentLayout).facing769;
  currentEntranceYaw869=undergroundYaw869((undergroundSide869(old)+3)%4);updatePlacementUI();return;
 }
 if(relocatingLot752)relocateTurn769=(relocateTurn769+1)%4;
 currentLayout=relocatingLot752&&!relocateTurn769?relocateBaseLayout769:
  selected==='parkingGarage'?rotateGarage(currentLayout):selected==='parkingLot'?rotateSurfaceParking(currentLayout):selected==='park'?parkRotate(currentLayout,rotateLayout(currentLayout)):rotateHostEntry(currentLayout,rotateLayout(currentLayout));if(parkingTemplate760){parkingTemplate760=rotateLayout(parkingTemplate760);parkingPosition760='';if(hovered)queueParkingFit760();}lotW=currentLayout.w;lotD=currentLayout.d;updatePreviewTexture();if(hovered)setPlacementAnchor(hover.x,hover.z);updatePlacementUI()}
function beginConstruction(id){
 currentEntranceYaw869=null;closeCivicPreview850();if(relocatingLot752)cancelPlacement();parkingTemplate760=null;parkingPosition760='';clearTimeout(parkingFitTimer760);currentExterior757=exteriorGroup757(id)?'random':'';currentAuto758=canGrow(id);selected=id;resetRoadDraft766();zoneMode=null;refreshZones();const def=defs[id];moveMode=false;$('#pan').classList.remove('active');hovered=false;
 if(def[6]==='road'){currentLayout=null;if(!placementView)placementView={az,elev};setMode('orbit');az=0;elev=1.535;dist=Math.min(dist,id==='expressway830'||id==='interchange830'?680:260);showCatalog();updateWorldGrid();return}
 currentLayout=id==='themePark'?createLayout(def[4],def[5],'S'):id==='parkingUnderground'?{...createLayout(def[4],def[5],'G'),undergroundDepth760:DEFAULT_PARKING_DEPTH}:id==='parkingGarage'?garageLayout(def[4],def[5]):id==='parkingLot'?{...createLayout(def[4],def[5],'S'),parkingAuto:false}:createLayout(def[4],def[5],defaultUse(id));if(education759[id])currentLayout=paintRect(paintRect(createLayout(def[4],def[5],'G'),{x:3,z:3},{x:def[4]-4,z:def[5]-4},'S'),{x:6,z:6},{x:def[4]-7,z:id==='school'?17:Math.max(17,Math.floor(def[5]*.58))},'B');if(id==='apartment')currentLayout=apartmentLayout759(APARTMENT_DEFAULT_ROOMS);if(id==='danchi'){
  const yard=paintRect(createLayout(def[4],def[5],'G'),{x:2,z:1},{x:def[4]-3,z:def[5]-2},'S');
  currentLayout=paintRect(paintRect(yard,{x:4,z:3},{x:def[4]-5,z:11},'B'),{x:4,z:17},{x:def[4]-5,z:def[5]-5},'B');
 }if(workTypes[id])currentLayout=defaultFleetYard(id,currentLayout);currentFloors=growthCap856(id)||defaultFloors[id]||1;currentZone=def[7]||0;lotW=currentLayout.w;lotD=currentLayout.d;zoneSize=currentZone;configurePlacementCamera();updatePreviewTexture();showCatalog();openPlanner(null,true);
}
function cancelPlacement(){currentEntranceYaw869=null;closeCivicPreview850();legacyClose773();parkingTemplate760=null;parkingPosition760='';clearTimeout(parkingFitTimer760);restorePlacementView();relocatingLot752=null;relocateTurn769=0;relocateBaseLayout769=null;relocateArrow769.visible=false;roadPreviewEdge762.visible=roadPreview.visible=placementGrid.visible=roadOriginPin.visible=roadTargetPin.visible=false;selected=null;currentLayout=null;hovered=false;resetRoadDraft766();ghost.visible=false;planOverlay.visible=planOutline.visible=false;moveMode=false;$('#pan').classList.remove('active');showCatalog()}
function gridCell(e){const r=planCanvas.getBoundingClientRect();return {x:clamp(Math.floor((e.clientX-r.left)/r.width*draftLayout.w),0,draftLayout.w-1),z:clamp(Math.floor((e.clientY-r.top)/r.height*draftLayout.d),0,draftLayout.d-1)}}
function gridPair(){const [a,b]=[...gridPointers.values()];return {cx:(a.x+b.x)/2,cy:(a.y+b.y)/2,d:Math.max(8,Math.hypot(a.x-b.x,a.y-b.y))}}
planCanvas.addEventListener('pointerdown',e=>{
 if(!draftLayout)return;e.preventDefault();planCanvas.setPointerCapture(e.pointerId);gridPointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(gridPointers.size>1){
   if(gridDrag?.base){draftLayout=gridDrag.base;planHistory=gridDrag.history;}
   gridDrag={multi:true,pair:gridPair()};drawPlan();return
 }
 if(paintMode==='pan'){gridDrag={id:e.pointerId,pan:true,x:e.clientX,y:e.clientY,l:planViewport.scrollLeft,t:planViewport.scrollTop};return}
 const a=gridCell(e);if(paintMode==='below'&&belowMode778){gridDrag={id:e.pointerId,below:a,x:e.clientX,y:e.clientY};drawPlan();return;}if(paintMode==='play'&&activePark776()){gridDrag={id:e.pointerId,play:a,x:e.clientX,y:e.clientY};drawPlan();return;}if(parkingTool750()){gridDrag={id:e.pointerId,slot:a,x:e.clientX,y:e.clientY};drawPlan();return;}
 gridDrag={id:e.pointerId,start:a,x:e.clientX,y:e.clientY,slop:e.pointerType==='touch'?5:1};
});
function paintPlanGesture755(d,cell){
 if(!d.base){d.history=planHistory.slice();planUndoPush();d.base={...draftLayout};d.last=d.start;}
 draftLayout=paintMode==='rect'?paintRect(d.base,d.start,cell,planBrush):paintLine(draftLayout,d.last,cell,planBrush);
 if((editingLot?.type||selected)==='parkingLot')draftLayout.parkingAuto=false;
 d.last=cell;drawPlan();
}
planCanvas.addEventListener('pointermove',e=>{
 if(!gridDrag||!gridPointers.has(e.pointerId))return;e.preventDefault();gridPointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(gridPointers.size>=2){
   const old=gridDrag.pair||gridPair(),next=gridPair(),r=planCanvas.getBoundingClientRect(),ux=(old.cx-r.left)/r.width,uz=(old.cy-r.top)/r.height;
   gridZoom=clamp(gridZoom*next.d/old.d,1,5);drawPlan();const nr=planCanvas.getBoundingClientRect();
   planViewport.scrollLeft+=nr.left+ux*nr.width-next.cx;planViewport.scrollTop+=nr.top+uz*nr.height-next.cy;gridDrag={multi:true,pair:next};return
 }
 if(gridDrag.multi||gridDrag.id!==e.pointerId)return;
 if(gridDrag.pan){planViewport.scrollLeft=gridDrag.l-(e.clientX-gridDrag.x);planViewport.scrollTop=gridDrag.t-(e.clientY-gridDrag.y);return}
 if(Math.hypot(e.clientX-gridDrag.x,e.clientY-gridDrag.y)<(gridDrag.slop??5)&&!gridDrag.last)return;
 const cell=gridCell(e);if(gridDrag.below){if(cell.x!==gridDrag.below.x||cell.z!==gridDrag.below.z){gridDrag.below=cell;drawPlan();}return;}if(gridDrag.play){if(cell.x!==gridDrag.play.x||cell.z!==gridDrag.play.z){gridDrag.play=cell;drawPlan();}return;}if(gridDrag.slot){
  if(cell.x!==gridDrag.slot.x||cell.z!==gridDrag.slot.z){gridDrag.slot=cell;drawPlan();}return;
 }
 const last=gridDrag.last||gridDrag.start;
 if(cell.x===last.x&&cell.z===last.z)return;
 paintPlanGesture755(gridDrag,cell);
});
for(const ev of ['pointerup','pointercancel','lostpointercapture'])planCanvas.addEventListener(ev,e=>{
 const d=gridDrag,one=gridPointers.size===1&&gridPointers.has(e.pointerId)&&d?.id===e.pointerId;
 if(one&&ev==='pointerup'&&d.start&&!d.base)paintPlanGesture755(d,d.start);
 const bounds=one&&(d.slot||d.play||d.below)?planCanvas.getBoundingClientRect():null;
 const slot=bounds&&ev==='pointerup'&&e.clientX>=bounds.left&&e.clientX<bounds.right&&e.clientY>=bounds.top&&e.clientY<bounds.bottom?(d.play||d.below?gridCell(e):d.slot):null;
 gridPointers.delete(e.pointerId);if(!gridPointers.size)gridDrag=null;else if(gridPointers.size>=2&&gridDrag?.multi)gridDrag.pair=gridPair();
 if(slot){if(d.below)belowPut778(slot);else if(d.play)changePark776(slot);else changeBay750(slot);}else if(bounds)drawPlan();
});
$$('[data-use]').forEach(b=>b.onclick=()=>{if(b.disabled)return;planBrush=b.dataset.use;bayNotice750='';parkTool776='';parkNote776='';belowMode778=false;belowNote778='';if(paintMode==='pan'||paintMode==='play'||paintMode==='below')paintMode='rect';refreshPaintButtons();drawPlan()});
for(const [id,m] of [['#rectPaint','rect'],['#brushPaint','brush'],['#gridPan','pan']])$(id).onclick=()=>{paintMode=m;parkTool776='';parkNote776='';belowMode778=false;belowNote778='';refreshPaintButtons();drawPlan()};
$('#gridPlus').onclick=()=>{gridZoom=Math.min(5,gridZoom*1.4);drawPlan()};$('#gridMinus').onclick=()=>{gridZoom=Math.max(1,gridZoom/1.4);drawPlan()};
$('#planUndo').onclick=()=>{if(planHistory.length){baySelected750=null;bayNotice750='';parkNote776='';belowNote778='';const pp=planHistory.pop();$('#belowDepth778').value=parkingDepth(pp.basement778?.depth);belowSide870=pp.basement778?.side??belowSide870;setDraft(pp,false)}};$('#planFill').onclick=()=>{const q=irregular868(draftLayout)?{...createLayout(draftLayout.w,draftLayout.d,planBrush),cells:draftLayout.cells.replace(/[^X]/g,planBrush)}:createLayout(draftLayout.w,draftLayout.d,planBrush);setDraft(activePark776()?parkReframe(draftLayout,q):{...q,basement778:draftLayout.basement778});};
$('#rooms759').onchange=rebuildApartmentRooms759;$('#width').onchange=$('#depth').onchange=resizeDraft;for(const id of ['floors'])$('#'+id).onchange=()=>{const [min,max]=planDimLimits(id);$('#'+id).value=clamp(Math.round(+$('#'+id).value||min),min,max);drawPlan()};
let parkingTemplate760=null,parkingPosition760='',parkingPlacementNotice760='',parkingFitTimer760=0,parkingFitBusy760=false;
const parkingFitMessage760=result=>result.count?'進入できる枠 '+result.count+'台 ・ 車路 '+result.laneArea+'m²確保':
 result.reason==='noRoad'?'幅3mの入口が取れる、道路沿いの場所を選んでください':
 result.reason==='noPavement'?'先に「舗装」か「駐車枠」で使う範囲を指定してください':
 result.reason==='tooLarge'?'広い敷地のため自動計算の範囲外です。手動で枠を置けます':
 '出入りできる枠がありません。舗装と車の転回スペースを広げてください';
function nearParking767(o,x,z,w,d,padding){
 return Math.abs(o.x-x)<(w+o.w)/2+padding&&Math.abs(o.z-z)<(d+o.d)/2+padding;
}
function parkingBlockers767(p,x,z,ignore=null){
 return [...state.lots.filter(o=>o!==ignore&&nearParking767(o,x,z,p.w,p.d,2.2)).flatMap(footprint868),
  ...[...walkMap759.values()].map(walkBounds).filter(o=>nearParking767(o,x,z,p.w,p.d,2.2))]
  .map(({x,z,w,d})=>({x,z,w,d}));
}
function parkingFaces767(r){
 return roadFootprints762(r).map(({x,z,w,d,obb})=>({x,z,w,d,...(obb?{obb}: {})}));
}
function parkingSite760(p,x,z,ignore=null){
 const frontage=[];
 for(const r of roads.values()){
  if(Math.abs(r.x-x)>p.w/2+45||Math.abs(r.z-z)>p.d/2+45)continue;
  const faces=parkingFaces767(r).filter(o=>nearParking767(o,x,z,p.w,p.d,2.2));
  if(faces.length)frontage.push({x:r.x,z:r.z,parkingFaces767:faces});
 }
 return {x,z,roads:frontage,blockers:parkingBlockers767(p,x,z,ignore)};
}
function solveParking760(p,site){
 if(p.cells.length<3000||typeof Worker==='undefined')return Promise.resolve().then(()=>fitParkingLayout(p,site));
 return new Promise(resolve=>{
  let worker=null,settled=false,timer=null;
  const finish=data=>{if(settled)return;settled=true;clearTimeout(timer);worker?.terminate();resolve(data);};
  const useLocal=()=>{if(!settled)finish(fitParkingLayout(p,site));};
  try{
   worker=new Worker(new URL('./parking-fit-worker868.js?v=868',import.meta.url),{type:'module'});
   worker.onmessage=e=>finish(e.data);
   worker.onerror=useLocal;worker.onmessageerror=useLocal;
   timer=setTimeout(useLocal,9000);worker.postMessage({layout:p,site});
  }catch{useLocal();}
 });
}
function queueParkingFit760(){
 clearTimeout(parkingFitTimer760);
 if(!parkingTemplate760||!hovered)return;
 const template=parkingTemplate760,x=hover.x,z=hover.z,key=x+','+z;
 parkingPlacementNotice760='車路と駐車枠を確認中…';
 parkingFitTimer760=setTimeout(async()=>{
  if(!placingLot()||parkingTemplate760!==template||key!==hover.x+','+hover.z)return;
  const result=await solveParking760(template,parkingSite760(template,x,z));
  if(!placingLot()||parkingTemplate760!==template||key!==hover.x+','+hover.z)return;
  currentLayout=result.count?result.layout:template;parkingPosition760=key;
  parkingPlacementNotice760=parkingFitMessage760(result);
  updatePreviewTexture();updatePlacementUI();
 },200);
}
$('#planParkFit').onclick=async()=>{
 if(!draftLayout||parkingFitBusy760)return;
 const original=draftLayout,o=editingLot;
 if((o?.type||selected)==='parkingGarage'){
  const before=garageSpots(original).length,next=garageLayout(original.w,original.d,original.garageTurn||0);
  setDraft(next);$('#planMessage').textContent='1階あたり '+before+'台 → '+garageSpots(next).length+'台。変更を確定するまでは反映されません。';return;
 }
 if(!/[PS]/.test(original.cells)){$('#planMessage').textContent=parkingFitMessage760({reason:'noPavement'});return;}
 const pos=o?{x:original.originX+original.w/2,z:original.originZ+original.d/2}:hovered?{x:hover.x,z:hover.z}:null;
 baySelected750=null;
 if(!pos){
  setDraft({...draftLayout,autoPlace760:true});$('#planMessage').textContent='置き場所を選んだら道路に合わせて自動配置します';
  return;
 }
 parkingFitBusy760=true;$('#planParkFit').disabled=true;$('#planMessage').textContent='車路と駐車枠を計算中…';
 try{
  await new Promise(ok=>setTimeout(ok,24));
  const result=await solveParking760(original,parkingSite760(original,pos.x,pos.z,o));
  if(draftLayout!==original||planner.hidden)return;
  const msg=parkingFitMessage760(result);
  if(result.count){bayNotice750=msg;setDraft(o?result.layout:{...result.layout,autoPlace760:true});}
  $('#planMessage').textContent=msg;
 } finally {parkingFitBusy760=false;$('#planParkFit').disabled=false;}
};
$('#bayTurn').onclick=()=>{
 if(!draftLayout)return;const chosen=selectedBay750(parkingSpots(draftLayout));
 if(!chosen){bayTurn750=1-bayTurn750;bayNotice750='次の枠の向きを変更しました';drawPlan();return;}
 const w=chosen.d,d=chosen.w,q={
  x:clamp(chosen.x,w/2,draftLayout.w-w/2),z:clamp(chosen.z,d/2,draftLayout.d-d/2),
  w,d,angle:chosen.angle?0:Math.PI/2};
 const next=addParkingBay(removeParkingBay(draftLayout,chosen),q);
 if(!next){bayNotice750='枠を回す余裕がありません。';drawPlan();return;}
 bayTurn750=q.angle?1:0;baySelected750=q;bayNotice750='選んだ枠を回転しました';setDraft(next);
};
$('#bayRemove').onclick=()=>{if(!draftLayout)return;const b=selectedBay750(parkingSpots(draftLayout));if(b){baySelected750=null;bayNotice750='駐車枠を外して舗装に戻しました';setDraft(removeParkingBay(draftLayout,b));}};

$('#planMaxFit').onclick=async()=>{
 if(!editingLot||!draftLayout||editingLot.type==='cityHall'||parkingFitBusy760)return;
 const original=draftLayout,o=editingLot,fitted=fitParcel(original,o.type,o);if(!fitted)return;
 if(o.type!=='parkingLot'){setDraft(fitted);return;}
 parkingFitBusy760=true;$('#planMaxFit').disabled=true;$('#planMessage').textContent='不整形の敷地と車路を計算中…';
 try{const result=await solveParking760(fitted,parkingSite760(fitted,fitted.originX+fitted.w/2,fitted.originZ+fitted.d/2,o));
  if(draftLayout!==original||planner.hidden)return;
  if(result.count){const {autoPlace760,...layout}=result.layout;setDraft(layout);}
  else $('#planMessage').textContent=parkingFitMessage760(result);
 }finally{parkingFitBusy760=false;$('#planMaxFit').disabled=false;}
};
$('#placeMaxFit').onclick=()=>{if(!placingLot()||!hovered||['cityHall','parkingUnderground','themePark'].includes(selected))return;const fitted=fitParcel({...currentLayout,originX:hover.x-currentLayout.w/2,originZ:hover.z-currentLayout.d/2},selected);if(!fitted)return;const {originX,originZ,...layout}=fitted;currentLayout=layout;if(parkingTemplate760||selected==='parkingLot'){parkingTemplate760={...layout};parkingPosition760='';}updatePreviewTexture();setPlacementAnchor(originX+layout.w/2,originZ+layout.d/2);if(parkingTemplate760)queueParkingFit760();updatePlacementUI()};
$('#planClose').onclick=closePlanner;$('#planApply').onclick=commitPlanner;$('#planEdit').onclick=()=>openPlanner();$('#placeConfirm').onclick=confirmPlacement;$('#editlot').onclick=()=>{if(inspectedLot)openPlanner(inspectedLot)};$('#movelot').onclick=()=>beginRelocation752(inspectedLot);

function cost(type,w,d,floors=defaultFloors[type]||1,layout=null){let def=defs[type];return Math.round(def[3]*area868(layout,w,d)/(def[4]*def[5])*(type==='parkingUnderground'?(parkingBasements(layout?.undergroundDepth760)+1)/4:type==='parkingGarage'?garageFloors(floors)/3:1)/1000)*1000}
function intersects(x,z,w,d,o){if(irregular868(o.layout))return Math.abs(x-o.x)<(w+o.w)/2-.1&&Math.abs(z-o.z)<(d+o.d)/2-.1&&footprint868(o).some(b=>intersects(x,z,w,d,b));if(o.obb)return intersectsBox830(x,z,w,d,o);return Math.abs(x-o.x)<(w+o.w)/2-.1&&Math.abs(z-o.z)<(d+o.d)/2-.1}
function free(x,z,w,d,road=false,ignore=null,layout=null){if(irregular868(layout))return footprint868({x,z,w,d,layout}).every(b=>free(b.x,b.z,b.w,b.d,road,ignore));if(!road&&highwayObstacleBoxes830().some(b=>intersects(x,z,w,d,b)))return false;if(!road&&state.roadJobs790.some(j=>blockCorridors(j).some(b=>intersects(x,z,w,d,b))))return false;for(const t of walkMap759.values())if(intersects(x,z,w,d,walkBounds(t)))return false;if(!cityContains850(state.city850,x,z,w,d))return false;for(let o of state.lots)if(o!==ignore&&intersects(x,z,w,d,o))return false;if(!road)for(let r of roads.values())if(roadFootprints762(r).some(b=>intersects(x,z,w,d,b)))return false;return true}
function roadGraphPoint762(k){const [x,z]=k.split(',').map(Number);return {x,z}}
function roadPlan(a,b){
 if(highwayTool830())return expressPlan830(a,b);

 const flow=roadSettings.oneWay?(roadSettings.reverse?-1:1):0;
 if(roadShape830()!=='grid'||splineConflict830(a,b,roads,roadEdges760(),roadWidth(roadSettings))||(!Number.isInteger(a.x)||!Number.isInteger(a.z)||!Number.isInteger(b.x)||!Number.isInteger(b.z))){
  const p=planSpline830(a,b,roads,roadEdges760(),roadWidth(roadSettings),flow,roadCurveControl830,roadSettings);
  return Object.assign(p.parts.map(bounds=>({bounds})),p);
 }
 const plan=planRoadMetres(a,b,roads,roadEdges760(),roadWidth(roadSettings),flow,false);
 const preview=plan.parts.map(bounds=>({bounds}));
 const addedNodes=new Map(plan.nodes.map(p=>[key(p.x,p.z),p]));
 const degree=new Map();
 for(const e of plan.edges)for(const k of [e[0],e[1]]){const list=degree.get(k);if(list)list.push(e);else degree.set(k,[e]);}
 for(const k of plan.changed){
  const e=degree.get(k),node=addedNodes.get(k),r=roads.get(k)||node;
  if(!r||!e)continue;
  const arms=currentRoadArms(r,e.map(edge=>[roadGraphPoint762(edge[0]===k?edge[1]:edge[0]),edge]),roadWidth(roadSettings));
  const bend=bendSpec764(arms);
  if(bend)for(const bounds of bendBoxes764(r,bend))preview.push({bounds});
  if(e.length===1&&(roads.has(k)?r.grid762:!node.base))preview.push({bounds:gridCap762(r,arms[0])});
 }
 return Object.assign(preview,plan);
}
function connectRoadPlan760(plan){
 const old=roads;
 for(const p of plan.nodes){
  const k=key(p.x,p.z);if(old.has(k))continue;
  const fit=p.base||plan.settings||roadSettings,edge=plan.added.find(e=>e[0]===k||e[1]===k);
  const other=edge?.[0]===k?edge[1]:edge?.[0],coords=other?.split(',').map(Number);
  const turn=edge?.[2]?(edge[0]===k?edge[2]:-edge[2]):1,dx=coords?Math.sign(coords[0]-p.x)*turn:0,dz=coords?Math.sign(coords[1]-p.z)*turn:0;
  const r={x:p.x,z:p.z,type:'road',meter760:true,grid762:!p.base&&!plan.spline830,lanes:fit.lanes||laneCount(fit),laneW:fit.laneW||laneWidth(fit),side:fit.side??ROAD_SIDE,
   oneWay:!!fit.oneWay,inDx:fit.inDx??dx,inDz:fit.inDz??dz,outDx:fit.outDx??dx,outDz:fit.outDz??dz,waterPipe790:!!p.base?.waterPipe790,sewerPipe790:!!p.base?.sewerPipe790,electric790:!!p.base?.electric790};
  old.set(k,r);state.roads.push(r);
 }
 state.roadEdges760=plan.edges;
 state.counts.road=(state.counts.road||0)+Math.max(1,Math.ceil(plan.metres/10));
 redrawRoadArea768([...plan.changed].map(roadGraphPoint762));
}
function redrawRoadArea768(points){
 const nearby=new Set();
 for(const {x,z} of points){
  const u=Math.floor(x/roadBatchSpan713),v=Math.floor(z/roadBatchSpan713);
  nearby.add(key(x,z));
  for(let i=u-1;i<=u+1;i++)for(let j=v-1;j<=v+1;j++){
   for(const [k,[a,b]] of bucketRoadNodes760.get(i+'|'+j)||[])
    if(Math.abs(a-x)<22&&Math.abs(b-z)<22)nearby.add(k);
  }
 }
 for(const k of nearby){const r=roads.get(k);if(r)roadVisual(r);}
 refreshElectricNetwork790();
}
function removeRoadMetre760(r){
 const k=key(r.x,r.z),neighbors=adjacent(r),edges=roadEdges760();
 state.roadEdges760=edges.filter(e=>e[0]!==k&&e[1]!==k);
 registerRoadVisual760(r.x,r.z,true);dirtyRoadVisual713(r.x,r.z);roads.delete(k);
 const mesh=roadMeshes.get(k);if(mesh){mesh.removeFromParent();lamps.delete(mesh);}
 roadMeshes.delete(k);removeSignal858(k);state.roads=state.roads.filter(v=>v!==r);
 for(const n of neighbors){
  // A metred cap is no longer part of a street when all its links disappear.
  if(n.meter760&&!adjacent(n).length){const p=key(n.x,n.z),m=roadMeshes.get(p);registerRoadVisual760(n.x,n.z,true);dirtyRoadVisual713(n.x,n.z);m?.removeFromParent();lamps.delete(m);roadMeshes.delete(p);removeSignal858(p);roads.delete(p);state.roads=state.roads.filter(v=>v!==n);}
 }
 redrawRoadArea768([r,...neighbors]);refreshElectricNetwork790();
}
function canBuildWalk759(tiles){
 return maxTwoLanes(tiles,walkMap759)&&tiles.every(t=>free(t.x,t.z,WALK_STEP,WALK_STEP));
}
function placeWalk759(x,z){
 const t={x:walkAnchor765(x),z:walkAnchor765(z)};
 if(!roadStart){roadStart=t;roadPreviewKey='';syncRoadProgress();return;}
 const plan=planWalk(roadStart,t,walkMap759).additions;
 if(!plan.length){toast('新しく敷ける歩道がありません');return;}
 if(!canBuildWalk759(plan)){toast(maxTwoLanes(plan,walkMap759)?'歩道が車道や敷地と重なっています':'歩道は並べて最大2列です');return;}
 const price=plan.length*defs.walkway[3];if(state.money<price){toast('資金が不足しています');return;}
 for(const v of plan){walkMap759.set(key(v.x,v.z),v);state.walkways.push(v);}
 state.money-=price;roadStart=null;roadPreviewKey='';hovered=false;
 reorientWalkShops759(plan);syncRoadProgress();refreshZones();updateUI();toast(plan.length*WALK_STEP+'mの歩道を整備');
}
function canBuildRoad(plan){if(plan.highway830)return plan.ok;return !plan.blocked&&plan.every(({bounds:r})=>r.obb?cityContains850(state.city850,r.x,r.z,r.w,r.d)&&!state.lots.some(o=>footprint868(o).some(b=>intersectsBox830(b.x,b.z,b.w,b.d,r)))&&![...walkMap759.values()].some(t=>{const b=walkBounds(t);return intersectsBox830(b.x,b.z,b.w,b.d,r)}):free(r.x,r.z,r.w,r.d,true))}
function place(x,z){if(relocatingLot752||legacyPreview773)return;
 if(!selected||selected==='delete'){const h=pickHighway830(state.highway830,x,z);if(h&&!state.lots.some(o=>containsLot868(o,x,z))&&(!selected||!pickRoad760(x,z))){inspectExpressway830(h);return;}}

 if(selected==='walkway'){placeWalk759(x,z);return;}
 const wk=key(walkSnap(x),walkSnap(z)),walk=walkMap759.get(wk)||(!selected||selected==='delete'?[...walkMap759.values()].find(t=>Math.abs(t.x-x)<2.5&&Math.abs(t.z-z)<2.5):null);
 const walkKey765=walk?key(walk.x,walk.z):wk;
 if(walk&&!selected){inspectWalk759(walk);return;}
 if(walk&&selected==='delete'){walkMap759.delete(walkKey765);state.walkways=state.walkways.filter(t=>key(t.x,t.z)!==walkKey765);reorientWalkShops759([walk]);refreshZones();updateUI();toast('歩道を撤去した');return;}if(selected==='delete'){const pending=state.roadJobs790.find(j=>blockCorridors(j).some(b=>Math.abs(x-b.x)<=b.w/2&&Math.abs(z-b.z)<=b.d/2));if(pending){removeBlockJob790(pending,'街区の工事計画を取り消した');return;}let o=state.lots.find(o=>containsLot868(o,x,z));if(o){startDemolition790(o)}else{const r=pickRoad760(x,z);if(r){removeRoadMetre760(r);toast('道路を撤去した')}}refreshZones();updateUI();return}
 if(!selected){clearDirectoryNavigation867();let o=state.lots.find(o=>containsLot868(o,x,z));if(o)inspect(o);else{const r=pickRoad760(x,z);if(r)inspectRoad(r);else{const p=state.parcels830.find(p=>landAvailable830(p)&&Math.abs(x-p.x)<=p.w/2&&Math.abs(z-p.z)<=p.d/2);if(p)inspectParcel830(p);}}return}
 let d=defs[selected];if(d[6]==='road')return;
 {if(!currentLayout)return;const p=currentLayout;lotW=p.w;lotD=p.d;x=mapLotCenter(x,p.w);z=mapLotCenter(z,p.d);const c=cost(selected,p.w,p.d,currentFloors,p);if(!free(x,z,p.w,p.d,false,null,p)){toast('他の敷地や道路と重なっています');return}if(c>state.money){toast('資金が不足しています');return}const b=boundsOf(p);if(selected==='parkingLot'&&!parkingSpots(p).length){toast('駐車区画を指定してください');return}if(selected!=='themePark'&&!natureType(selected)&&!b){toast('建物のマスを指定してください');return}const {autoPlace760,...record}=p;const underground=selected==='parkingUnderground',facing=underground?placementUnderground869(x,z,p).facing769:null;const built=addLot(selected,x,z,p.w,p.d,false,currentZone,b?.w||0,b?.d||0,currentFloors,record,currentExterior757,true,currentAuto758,facing);state.money-=c;if(built.job758)hovered=false;if(underground){cancelPlacement();setConstructionOpen868(false);refreshZones();updateUI();inspect(built);toast('地下入口を設置しました。入口の向きを選べます');return;}toast(d[0]+(built.job758?'の工事を開始':'を配置した'))}

 refreshZones();updateUI();}
let inspectedRoad855=null;
function signalStatus861(r){
 const item=junctionSignals670.get(key(r.x,r.z));if(!item)return r.signal790?'信号機：進入方向なし':'信号機：未設置';
 const groups=item.plan.approaches.map(a=>{
  const d=a.outward,dir=Math.abs(d.x)>=Math.abs(d.z)?d.x>0?'東':'西':d.z>0?'南':'北';
  return dir+'から '+['青','黄','赤'][signalColor842(item.plan,a.group,roadClock670,signalOffset842(r))];
 });
 return '信号機：'+groups.join('・');
}
function inspectRoad(r){inspectedRoad855=r;const traffic=roadSpace855.nearby(r.x,r.z,Math.max(12,roadWidth(r)));inspectedParcel830=null;inspectedLot=null;$('#coverageLot770').hidden=true;$('#inspectActions').hidden=true;$('#inspect').hidden=false;$('#inspectname').textContent='道路';const direction=r.outDx===1?'東':r.outDx===-1?'西':r.outDz===1?'南':'北';$('#inspectdata').innerHTML='道路幅 '+roadWidth(r).toFixed(2)+'m<br>全 '+laneCount(r)+'車線<br>車線幅 '+laneWidth(r).toFixed(2)+'m<br>'+(r.oneWay?'一方通行（'+direction+'向き）':'対面通行')+'<br>上水道管：'+(r.waterPipe790?'施工済み':'未施工')+'<br>下水道管：'+(r.sewerPipe790?'施工済み':'未施工')+'<br>電気設備：'+(r.electric790?'施工済み':'未施工')+'<br><span id="signalPhase861">'+signalStatus861(r)+'</span><br><span id="roadTraffic855">周辺交通：'+traffic.vehicles+'台 / 待機 '+traffic.queued+'台</span>'}
let lotActivity=new Map(),trafficBudget=streetBudget(0);
function snapshotVisits(){state.lotVisitors={...state.arrivals};state.arrivals={};state.visitorDay=state.date;}
function updateRoadTraffic855(){
 const node=$('#roadTraffic855'),r=inspectedRoad855;if(!node||!r||$('#inspect').hidden)return;
 const a=roadSpace855.nearby(r.x,r.z,Math.max(12,roadWidth(r)));
 node.textContent='周辺交通：'+a.vehicles+'台 / 待機 '+a.queued+'台';const phase=$('#signalPhase861');if(phase)phase.textContent=signalStatus861(r);
}
function setUndergroundFacing869(o,side){
 if(!o||o.type!=='parkingUnderground'||o.demolition790||!state.lots.includes(o))return false;
 if(!Number.isInteger(side)||side<0||side>3)return false;
 const yaw=undergroundYaw869(side);if(undergroundSide869(undergroundRoadFacing760(o))===side)return false;
 o.facing769=yaw;const old=lotMeshes.get(o.id);
 if(old){forgetLotVisual717(old);old.removeFromParent();}
 buildLot(o);refreshZones();if(firstFrameReady){refreshTripWorld();syncResidentParking749();}updateUI();inspect(o);save();
 toast('地下入口を'+UNDERGROUND_DIRECTIONS869[side].name+'向きにしました');return true;
}
function bindUndergroundFacing869(o){
 const row=$('#undergroundFacing869'),visible=o.type==='parkingUnderground'&&!o.demolition790;
 row.hidden=!visible;if(!visible)return;
 const side=undergroundSide869(undergroundRoadFacing760(o));
 for(const b of $$('#undergroundFacing869 button')){
  const n=+b.dataset.entrance869,on=n===side;
  b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));b.onclick=()=>setUndergroundFacing869(o,n);
 }
}
function inspect(o){inspectedRoad855=null;inspectedParcel830=null;if((o.type==='parkingGarage'||o.type==='parkingUnderground'||workTypes[o.type]||o.layout?.basement778||arcadeShop759(o))&&tripWorldDirty&&firstFrameReady)refreshTripWorld();inspectedLot=o;const covKey=coverageKey770(o);$('#coverageLot770').hidden=!covKey;$('#inspectActions').hidden=false;$('#inspect').hidden=false;$('#inspectname').textContent=buildingName865(o,defs);syncDirectoryNavigation867(o);bindUndergroundFacing869(o);let c=validLayout(o.layout,o.w,o.d)?useCounts(o.layout):null;let txt='間口 '+o.w+'m × 奥行 '+o.d+'m<br>敷地面積 '+fmt(area868(o.layout,o.w,o.d))+'m²<br>'+(c?'建築面積 '+fmt(c.B)+'m² / '+(o.floors||defaultFloors[o.type]||1)+'階<br>緑地 '+fmt(c.G)+'m²<br>駐車場 '+fmt(c.P)+'m²（'+parkingSpots(o.layout).length+'台）<br>農地 '+fmt(c.F)+'m²<br>舗装 '+fmt(c.S)+'m²<br>':(defaultFloors[o.type]?'建物 '+(o.bw||Math.round(o.w*.7))+'m × '+(o.bd||Math.round(o.d*.69))+'m / '+(o.floors||defaultFloors[o.type])+'階<br>':''))+'道路接続 '+(closeRoad(o)?'あり':'なし');if(o.type==='parkingGarage'&&c)txt='間口 '+o.w+'m × 奥行 '+o.d+'m<br>'+garageFloors(o.floors)+'階 ・ 収容 '+fmt(garageCapacity(o.layout,o.floors))+'台<br>各階 '+garageSpots(o.layout).length+'台（スロープ除く）<br>道路接続 '+(closeRoad(o)?'あり':'なし'); if(o.job758)txt+='<br><strong id="buildProgress758">'+buildingStatus758(o)+'</strong>';
 if(o.type==='contractor')txt+=contractorInspect788(o);
 if(companyRoles790[o.type])txt+=companyInspect790(o);
 if(o.job758?.paintBy790)txt+='<br>外装仕上げ：塗装会社';
 if(o.job758?.exteriorBy790)txt+='<br>外構仕上げ：外構会社';
 if(o.demolition790)txt+='<br><b>解体工事中</b><button id="cancelDemolition790" type="button">解体を取り消す</button>';
 if(o.landPrice830)txt+='<br>土地購入額 '+moneyFmt(o.landPrice830);
 if(o.builtBy788!=null)txt+='<br>民間開発：建設会社 '+(state.lots.some(l=>l.id===o.builtBy788)?'施工':'（施工会社は撤去済み）');
 if(canGrow(o.type)){
  const g=growthIssue784(o),[head,desc]=growthCardText784(o,g);
  txt+='<br><b>進化：'+head+'</b><br>'+desc+(g.goal&&o.floors<g.goal?' 目標 '+fmt(g.goal)+'階。':'');
  if(g.shop){const e=cityLife856().economy.get(o.id);if(e)txt+='<br>来店需要（推計） '+fmt(e.visits)+'人/日<br>店舗の推定収支 '+moneyFmt(e.profit)+' / 日';}
 }
 if(o.type==='themePark')txt='敷地 '+o.w+'m × '+o.d+'m<br>観覧車・メリーゴーランド<br>営業時間 10:00〜19:00<br>道路接続 '+(closeRoad(o)?'あり':'なし');
 if(hasHeightEnvelope856(o.type)){const site=siteFloorCap856(o.type,o);txt+='<br>敷地・建築面積による上限 '+site+'階'+(o.floors>site?'（既設は維持）':'');}
 if(multiHome(o.type)){
  const assigned=parking749.byHome.get(o.id)?.length||0,missing=parking749.unserved.get(o.id)||0;
  txt+='<br>住民用駐車場：割当 '+fmt(assigned)+' / 必要 '+fmt(assigned+missing)+'台'+(missing?'（不足 '+fmt(missing)+'台）':'');
  if(o.parkingPlan875){const p=o.parkingPlan875;txt+='<br>建築時の駐車計画 ('+p.floors+'階)：必要 '+fmt(p.desired)+'台・地上 '+fmt(p.surface)+'台・地下 '+fmt(p.underground)+'台'+(p.shortage?'・計画不足 '+fmt(p.shortage)+'台':'')+'<br>'+p.reason;}
 }
 if(o.type==='apartment'&&o.layout?.roomPlan759)txt+='<br>１階あたり '+fmt(Math.min(o.layout.roomPlan759,Math.floor((c?.B||0)/30)))+'室';
 if(o.type==='parkingUnderground'){
  const a=townAccess.find(v=>v.o===o),usable=a?.bays.length||0;
  txt='入口敷地 '+o.w+'m × '+o.d+'m<br>深さ '+parkingDepth(o.layout?.undergroundDepth760)+'m ・ 地下'+parkingBasements(o.layout?.undergroundDepth760)+'階<br>入口の向き '+UNDERGROUND_DIRECTIONS869[undergroundSide869(undergroundRoadFacing760(o))].name+'<br>収容 '+fmt(undergroundSpaces(o))+'台<br>駐車中 <span id="parkedNow">'+parkedCount749(o.id)+'</span> / 進入できる枠 '+fmt(usable)+'台'+(usable?'':'<br>入口は設置済み・車道未接続。入口の向きを変えるか、車道を整備してください。');
 }
 if(arcadeType786(o.type))txt+='<br>アーケード対応'+(arcadeFrontage786(o)==null?'（歩道に面していません）':'（歩道に面しています）');
 const styleName=exteriorType757(o.type,exterior757(o))?.[1];if(styleName)txt+='<br>外観 '+styleName;
 if(c&&(o.type==='parkingGarage'||o.type==='parkingLot')){const garage=o.type==='parkingGarage',p=o.layout,levels=garage?garageFloors(o.floors):1;
 const info=garage?garageAreas(p,levels):parkingAreaBreakdown(p,levels);
 txt+='<br>駐車枠 '+fmt(info.bayArea)+'m²'+(garage?'<br>スロープ '+fmt(info.rampArea)+'m²・通路ほか '+fmt(info.extraArea)+'m²':info.laneArea!=null?'<br>車路 '+fmt(info.laneArea)+'m²・余り '+fmt(info.extraArea)+'m²':'<br>枠以外 '+fmt(info.extraArea)+'m²');
 }if(arcadeShop759(o)&&loadingStatus780(o))txt+='<br><span id="shopLoading780">'+loadingStatus780(o)+'</span>';if(o.layout?.basement778)txt+='<br><span id="hostBasement778">'+hostBasementSummary778(o)+'</span>';if(workTypes[o.type])txt+='<br><span id="workHud777">'+workHud777(o)+'</span>';if(covKey)txt+='<br>範囲の判定：'+profiles770[covKey].note;else if(defs[o.type][6]==='home'||defs[o.type][6]==='business'){for(let [k,[v]] of Object.entries(services)){
  const row=lotReach770(o,k),rule=profiles770[k];txt+='<br>'+v+'：'+(row?rule.mode==='drive'?(rule.fast&&row.cost>rule.fast?'管轄内・到着に時間（約':'管轄内（約')+Math.max(1,Math.ceil(row.cost/60))+'分）':'供給網に接続':'範囲外');
 }}const parkingNow=parkedCount749(o.id);if(c?.P||o.type==='parkingGarage'||o.type==='parkingLot'){const usable=townAccess.find(a=>a.o===o)?.bays.length||0;txt+='<br>駐車中 <span id="parkedNow">'+parkingNow+'</span> / 進入できる枠 '+fmt(usable)+'台';if(!usable)txt+='<br>駐車枠を道路か、道路につながる舗装に接してください';if(o.type==='parkingGarage'&&usable)txt+='<br><span id=garageUsage>'+garageFloorUsage754(o.id)+'</span>';}if(defs[o.type][6]==='home'&&parking749.unserved.has(o.id))txt+='<br>近隣で未確保の駐車枠 '+fmt(parking749.unserved.get(o.id))+'台';const flow=lotActivity.get(o.id)||describeLot(o);if(flow.jobs||o.job758&&['business','service'].includes(defs[o.type][6])){const staff=staffingReason784(o,staffingDistricts784(),flow);if(staff&&staff.kind!=='full')txt+='<br><b>従業員：</b>'+staff.text;}const prior=state.visitorDay==null?null:(state.lotVisitors?.[o.id]||0);if(education759[o.type]&&!unfinished758(o)){const school=citizenReport747().bySchool[o.id];if(school)txt+='<br>通学 '+fmt(school.enrolled)+' / 定員 '+fmt(school.seats)+'人'+(school.linked?'':'（道路未接続）');}if(facilityNotes759[o.type])txt+='<br>'+facilityNotes759[o.type];if(flow.floorArea)txt+='<br>延べ床面積 '+fmt(flow.floorArea)+'m²';txt+='<dl class="lot-activity"><div><dt>住んでいる人 / 定員</dt><dd>'+fmt(flow.residents||0)+' / '+fmt(flow.residentCapacity)+'人</dd></div><div><dt>働いている人 / 定員</dt><dd>'+fmt(flow.workers||0)+' / '+fmt(flow.jobs)+'人</dd></div><div><dt>来客（'+(prior==null?'集計前':'第'+fmt(state.visitorDay)+'日')+'）</dt><dd>'+(prior==null?'未集計':fmt(prior)+'人')+'</dd></div>'+(flow.visitCapacity?'<div><dt>来客受入目安 / 日</dt><dd>'+fmt(flow.visitCapacity)+'人</dd></div>':'')+'</dl>';$('#inspectdata').innerHTML=txt;bindContractor788(o);bindCompany790(o);if($('#cancelDemolition790'))$('#cancelDemolition790').onclick=()=>{delete o.demolition790;save();inspect(o);};}
const modal=$('#modal'),modalSec=modal.querySelector('section'),helpMarkup=modalSec.innerHTML;function bindModal(){if(window.machiInstall&&$('#installapp'))$('#installapp').hidden=false;modalSec.querySelector('.close').onclick=()=>modal.hidden=true;const list=$('#openBuildings865');if(list)list.onclick=renderBuildingDirectory865;let start=$('#start');if(start)start.onclick=()=>modal.hidden=true;let reset=$('#reset');if(reset)reset.onclick=()=>{if(confirm('今の街を消して、最初から始めますか？')){resetting831=true;clearTimeout(saveTimer871);cityStore871.clear().then(()=>{try{localStorage.removeItem(VIEW831);localStorage.removeItem(legacyBackupKey773)}catch{}location.reload()}).catch(()=>{resetting831=false;toast('保存データを削除できなかったため中止しました')})}}}
function citizenReport747(){
 const rs=coverageStreets770;
 const card=state.lots.map(o=>{
  const d=lotActivity.get(o.id)||describeLot(o),component=roadConnection(o);
  const needsAccess=component!=null&&(d.residents||!!education759[o.type])&&!unfinished758(o);
  const walk=needsAccess?accessPoint770(o,'walk'):null;
  return {id:o.id,x:o.x,z:o.z,kind:o.type,residents:d.residents||0,jobs:d.jobs,workers:d.workers||0,component,
   jobConnected:component!=null,road:walk?.key||null,access:walk?.access||0,
   seats:schoolPlaces759(o.type,d.floorArea)};
 });
 return assessNeeds({lots:card,roads:rs,step:STEP,walkLinks:walkNetwork759.links,roadLinks:roadGraph760().links});
}
function growthIssue784(o,row=lotActivity.get(o.id)||describeLot(o),road=roadConnection(o)!=null){
 return growthReadiness784(o,{...row,economy856:isShop856(o.type)?cityLife856().economy.get(o.id):null},row,road);
}
function growthCardText784(o,g){
 const subject=g.office||g.shop?'就業':'入居';
 switch(g.status){
  case 'construction':return ['工事中',buildingStatus758(o)];
  case 'off':return ['自動増築がオフ','敷地を再設計して「自動増築」を有効にし、目標階数を選べます。'];
  case 'goal':if(g.envelope!=null&&o.floors>=g.envelope)return ['敷地・建築面積の上限に到達',o.floors+'階。現在の上限 '+g.envelope+'階。'+(o.floors>g.envelope?'既設階数を維持します。':'敷地を広げ、建築面積を確保すると増築できます。')];return [HOME_FLOORS[o.type]&&o.floors>=HOME_FLOORS[o.type]?'種類ごとの上限に到達':'目標階数に到達',o.floors+'階まで増築済み。'+(HOME_FLOORS[o.type]&&o.floors>=HOME_FLOORS[o.type]?' この種類ではこれ以上増築しません。':' さらに増やすなら再設計で目標階数を上げてください。')];
  case 'road':return ['道路がつながっていない','道路や歩道をつないで入居・就業できるようにしてください。'];
  case 'capacity':return ['入居・就業の枠がない','再設計で建物の面積を確認してください。'];
  case 'vacant':return [g.office?'働く人があと'+fmt(g.required-g.n)+'人':'入居者があと'+fmt(g.required-g.n)+'人',
   subject+' '+fmt(g.n)+' / '+fmt(g.total)+'人。増築には'+fmt(g.required)+'人以上が2日連続で必要。'+(g.office?' 道路でつながった住宅の入居状況を確認。':' 道路でつながった職場の空きと、ほかの住宅の空室を確認。')];
  case 'shop-demand':{const e=g.economy;return ['店舗の増築条件を満たしていません','従業員 '+fmt(e.workers)+' / '+fmt(e.staffRequired)+'人以上・来店需要 '+fmt(e.visits)+' / '+fmt(e.visitsRequired)+'人/日以上・推定収益が黒字で2日連続。'];}
  case 'waiting':if(g.shop)return ['店舗の増築を待っています','条件を満たした日 '+fmt(g.days)+' / 2日。'];return ['次の増築を待っています',subject+' '+fmt(g.n)+' / '+fmt(g.total)+'人。条件を満たした日 '+fmt(g.days)+' / 2日。'+(state.clockRate?'':' 時間が停止中です。')];
 }
 return ['', ''];
}
// Employment is assigned once per game day within the connected network.
function staffingDistricts784(){
 const ds=new Map();
 for(const lot of state.lots){
  const row=lotActivity.get(lot.id)||describeLot(lot),id=roadConnection(lot);
  if(id==null)continue;
  const q=ds.get(id)??{pop:0,jobs:0,staffed:0};
  q.pop+=row.residents||0;q.jobs+=row.jobs||0;q.staffed+=row.workers||0;ds.set(id,q);
 }
 return ds;
}
function staffingReason784(o,ds,row=lotActivity.get(o.id)||describeLot(o)){
 const cap=row.jobs||0,people=row.workers||0;
 if(o.job758)return {kind:'construction',text:'工事が終わると従業員の枠ができます。'};
 if(!cap)return null;
 if(people>=cap)return {kind:'full',text:'就業定員 '+fmt(cap)+'人に達しています。'};
 const id=roadConnection(o);
 if(id==null)return {kind:'road',text:'道路・歩道がつながっていないため、従業員を割り当てられません。'};
 const d=ds.get(id)??{pop:0,jobs:0,staffed:0},workers=Math.floor(d.pop*.62),target=Math.min(d.jobs,workers);
 if(d.staffed<target)return {kind:'waiting',text:'この地区に就業できる住民が残っています。割り当ては翌日。'+(state.clockRate?'':' 時間は現在停止中。')};
 if(!workers)return {kind:'vacant',text:'同じ道でつながった地区に働ける住民がいません。住宅の接続と入居を確認。'};
 return {kind:'vacant',text:'同じ道でつながった地区の働き手 '+fmt(workers)+'人は割り当て済み。地区の求人は '+fmt(d.jobs)+'人分あります。'};
}
function staffingNeeds784(){
 const ds=staffingDistricts784(),rows=[];
 for(const o of state.lots){
  const r=lotActivity.get(o.id)||describeLot(o);
  if((r.workers||0)>=(r.jobs||0))continue;
  const s=staffingReason784(o,ds,r);if(s)rows.push({o,r,s});
 }
 if(!rows.length)return '';
 const rank={road:0,vacant:1,waiting:2};
 rows.sort((a,b)=>rank[a.s.kind]-rank[b.s.kind]||(b.r.jobs-b.r.workers)-(a.r.jobs-a.r.workers)||a.o.id-b.o.id);
 const grouped=new Map();
 for(const row of rows){
  const k=row.s.kind+':'+(roadConnection(row.o)??'none');
  const g=grouped.get(k)??{...row,total:0};g.total++;grouped.set(k,g);
 }
 return '<h3 id="staffingCivic784">従業員が増えない理由</h3>'+[...grouped.values()].slice(0,6).map(({o,r,s,total})=>
  '<article class="civic-need"><b>'+defs[o.type][0]+' '+fmt(r.workers||0)+' / '+fmt(r.jobs)+'人'+(total>1?' ほか'+fmt(total-1)+'件':'')+'</b><p>'+s.text+'</p><button type="button" data-needs-focus="'+o.id+'">地図で見る</button></article>').join('');
}
function growthNeeds784(){
 const rank={road:0,vacant:1,'shop-demand':1,capacity:2,waiting:3,off:4,construction:5,goal:6};
 const rows=[];
 for(const o of state.lots){
  if(!canGrow(o.type))continue;
  const g=growthIssue784(o);
  // A house already at its type limit doesn't need an action.
  if(g.status==='goal'&&HOME_FLOORS[o.type]&&o.floors>=HOME_FLOORS[o.type])continue;
  rows.push({o,g});
 }
 rows.sort((a,b)=>rank[a.g.status]-rank[b.g.status]||a.o.id-b.o.id);
 if(!rows.length)return '';
 const notes=rows.slice(0,10).map(({o,g})=>{
  const [head,desc]=growthCardText784(o,g);
  return '<article class="civic-need"><b>'+defs[o.type][0]+' '+o.floors+'階：'+head+'</b><p>'+desc+'</p><button type="button" data-needs-focus="'+o.id+'">地図で見る</button>'+
    (['off','goal','capacity'].includes(g.status)?' <button type="button" data-growth-edit="'+o.id+'">再設計</button>':'')+'</article>';
 }).join('');
 return '<h3 id="growthCivic784">建物の進化・増築</h3>'+(state.clockRate?'':'<p>時間が停止中。次の日にならないと増築判定は進みません。</p>')+
  notes+(rows.length>10?'<small>優先順に10件。ほかの建物は敷地情報で確認できます。</small>':'');
}
const foodForVoices785=FOOD856;
function surveyNeighborhood785(){
 if(tripWorldDirty)refreshTripWorld();
 syncResidentParking749();
 const routeMap=new Map(townAccess.map(a=>[a.o.id,a.walk]));
 const attach=(o)=>{
  const door=routeMap.get(o.id);
  if(!door)return accessPoint770(o,'walk');
  const key0=key(door.road.x,door.road.z);
  if(!coverageNodes770.has(key0))return accessPoint770(o,'walk');
  const d=Math.hypot(door.curb.x-door.road.x,door.curb.z-door.road.z);
  const access=d+(door.local||[]).reduce((n,v,i)=>{
   const a=i?door.local[i-1]:door.curb;return n+Math.hypot(a.x-v.x,a.z-v.z);
  },0);
  return {key:key0,access};
 };
 const eligible=state.lots.filter(o=>!unfinished758(o));
 const make=pred=>coverageGraph770(eligible.filter(pred),{mode:'walk'},coverageHops770,attach);
 const shops=make(o=>foodForVoices785.has(o.type)),parks=make(o=>o.type==='park'),clinics=reach770('hospital');
 const homes=state.lots.filter(o=>defs[o.type][6]==='home').map(o=>{
  const res=lotActivity.get(o.id)?.residents||0,a=res?attach(o):null;
  const dist=map=>{const at=a&&map.get(a.key);return at?at.cost+a.access:Infinity;};
  return {id:o.id,x:o.x,z:o.z,component:roadConnection(o),residents:res,shops:dist(shops),parks:dist(parks),
   health:res&&!!lotReach770(o,'hospital',clinics),parking:parking749.unserved.get(o.id)||0,
   parkingDemand:(parking749.byHome.get(o.id)?.length||0)+(parking749.unserved.get(o.id)||0),trafficAnchor:a?coverageNodes770.get(a.key)?.node:null,
   utilities:res&&['water','sewage','power'].every(k=>!!lotReach770(o,k)),utilityRatio:res?['water','sewage','power'].filter(k=>!!lotReach770(o,k)).length/3:1,
   safety:res?['police','fire'].filter(k=>!!lotReach770(o,k)).length/2:1,missingServices:res?['water','sewage','power','police','fire'].filter(k=>!lotReach770(o,k)):[]};
 });
 return {num:homes.reduce((n,a)=>n+a.residents,0),voices:collectVoices785(homes),homes};
}
let life856Cache=null;
function cityLife856(force=false){
 if(!force&&life856Cache?.day===state.date)return life856Cache;
 // The game uses actual network reachability and school assignments.
 const n=surveyNeighborhood785(),schools=citizenReport747(),employment=new Map();
 for(const o of state.lots){
  const comp=roadConnection(o),r=lotActivity.get(o.id)||describeLot(o);if(comp==null)continue;
  const v=employment.get(comp)||{pop:0,workers:0};v.pop+=r.residents||0;v.workers+=r.workers||0;employment.set(comp,v);
 }
 // Spatial buckets keep the local signal grace lookup cheap even in large cities.
 const signalBins=new Map(),signalSize=90;
 for(const {r,plan} of junctionSignals670.values()){
  const k=Math.floor(r.x/signalSize)+','+Math.floor(r.z/signalSize);
  if(!signalBins.has(k))signalBins.set(k,[]);
  signalBins.get(k).push({x:r.x,z:r.z,grace:Math.max(8,(plan.groups.length-1)*16.5+3.5+6)});
 }
 for(const h of n.homes){
  if(!h.residents)continue;
  const e=employment.get(h.component),expected=Math.floor((e?.pop||0)*.62);
  h.educationDemand=0;h.educationServed=0;
  for(const level of Object.values(schools.levels||{})){const a=level.byHome?.[h.id];h.educationDemand+=a?.pupils||0;h.educationServed+=a?.assigned||0;}
  h.education=h.educationDemand?Math.min(1,h.educationServed/h.educationDemand):1;
  h.jobs=h.component==null?0:expected?Math.min(1,(e?.workers||0)/expected):1;
  // Inspect streets at the actual entrance rather than the centre of a large
  // tower. A full normal red phase plus start-up allowance isn't congestion.
  const at=h.trafficAnchor||h,x=Math.floor(at.x/signalSize),z=Math.floor(at.z/signalSize);
  let grace=8;
  for(let dx=-1;dx<=1;dx++)for(let dz=-1;dz<=1;dz++)for(const p of signalBins.get((x+dx)+','+(z+dz))||[])if(Math.hypot(p.x-at.x,p.z-at.z)<=90)grace=Math.max(grace,p.grace);
  const road=roadSpace855.nearby(at.x,at.z,60,0,grace);
  h.traffic=h.component==null?0:1-road.delayScore;h.trafficCongested=road.congested;
 }
 const stores=state.lots.filter(o=>isShop856(o.type)&&!unfinished758(o)).map(o=>({...o,...(lotActivity.get(o.id)||describeLot(o)),component:roadConnection(o)}));
 life856Cache={day:state.date,...n,schools,score:satisfaction856(n.homes),economy:shopEconomy856(n.homes,stores)};
 return life856Cache;
}
function satisfactionHtml856(life=cityLife856(true)){
 const a=life.score;
 if(a.score==null)return '<article class="civic-need"><b>街の満足度：住民の入居後に集計</b></article>';
 return '<article class="civic-need"><b>街の満足度 '+a.score+'%（生活項目の総合）</b><p>'+Object.entries(a.parts).map(([k,v])=>satisfactionLabels856[k]+' '+v+'%').join('　')+'</p><small>教育：実際の通学 '+fmt(life.homes.reduce((n,h)=>n+(h.educationServed||0),0))+' / '+fmt(life.homes.reduce((n,h)=>n+(h.educationDemand||0),0))+'人。駐車場：割当 '+fmt(life.homes.reduce((n,h)=>n+Math.max(0,(h.parkingDemand||0)-(h.parking||0)),0))+' / '+fmt(life.homes.reduce((n,h)=>n+(h.parkingDemand||0),0))+'台。仕事：実際の就業率。交通：住宅の出入口付近で通常の信号待ちを超える滞留のみ減点。満足度は転入・転出に反映されます。</small></article>';
}
// Civic proposals use genuine local household/service/job state. The proposed
// road plan is a saved snapshot; voting weights are explicitly estimates.
function districtSnapshot850(area){
 const near=o=>Math.hypot(o.x-area.x,o.z-area.z)<=1000;
 const local=state.lots.filter(near),rows=local.map(o=>({...((lotActivity.get(o.id)||describeLot(o))),o}));
 const population=rows.reduce((n,r)=>n+(r.residents||0),0),homes=rows.filter(r=>r.residents>0).length;
 const housingCapacity=rows.reduce((n,r)=>n+(r.residentCapacity||0),0),jobs=rows.reduce((n,r)=>n+(r.jobs||0),0);
 if(!population)return districtNeeds850({population,homes,housingCapacity,jobs});
 const ids=new Set(local.map(o=>o.id)),survey=cityLife856(),localVoices=collectVoices785(survey.homes.filter(o=>ids.has(o.id)));
 const schoolGap=survey.homes.filter(h=>ids.has(h.id)).reduce((n,h)=>n+Math.max(0,(h.educationDemand||0)-(h.educationServed||0)),0);
 return districtNeeds850({population,homes,housingCapacity,jobs,schoolGap,voices:localVoices});
}
function plannedParcels850(job){
 const pts=job.points||[],w=job.baseWidth||10;
 const edges=pts.map((a,i)=>[a,pts[(i+1)%pts.length],0,i===pts.length-1?w:10]);
 const block=closedBlocks(edges)[0];if(!block)return [];
 const {land,street}=roadBlockObstacles790();
 const pending=state.civicPlans850.filter(p=>p.job!==job&&p.kind==='block'&&(civicActive850(p)||p.status==='started'&&!p.plotsReleased854));
 return subdivideBlock(block,[...land,...street,...state.parcels830.filter(landAvailable830),...pending.flatMap(p=>[...blockCorridors(p.job),...(p.plots||[])])]);
}
function queueBlockProposal850(c,job,now){
 const area=job.parcelOnly854?plotArea854(job.plots854):job.extension852?extensionArea852(job):blockArea850(job.points);if(!area)return;
 const snapshot=districtSnapshot850(area),plots=job.parcelOnly854?job.plots854:job.extension852?[]:plannedParcels850(job),preferredGroup=job.needIssue860==='shops'?'retail':snapshot.needs.filter(v=>['housing','office','retail'].includes(v.group)&&v.n>0).sort((a,b)=>b.n-a.n)[0]?.group||null;
 const p={kind:'block',id:'plan850-'+c.id+'-'+Math.floor(now),civilId:c.id,job,area,plots,preferredGroup,snapshot,status:'pending',date:state.date,createdAt:now};
 state.civicPlans850.push(p);
}
function maybeMergeProposal850(c,now){
 if(state.civicPlans850.some(p=>p.kind==='merge'&&(civicActive850(p)||state.date-(p.reviewedDay??p.date)<14)))return;
 const pressure=urbanPressure852(state.city850,state.lots);
 const options=pressure.eligible.filter(d=>mergerAllowed852(state,d)).map(d=>expandMunicipality850(state.city850,d)).filter(Boolean);
 const option=options.sort((a,b)=>Math.hypot(a.strip.x-c.x,a.strip.z-c.z)-Math.hypot(b.strip.x-c.x,b.strip.z-c.z))[0];if(!option)return;
 const m=metrics(),snapshot=districtSnapshot850(c);if(m.pop<500||!snapshot.needs.some(n=>['housing','office','retail'].includes(n.group)&&n.n>0))return;
 const revenue=Math.round((m.resident+m.asset+m.business)*state.taxRate),potential=Math.round(revenue*option.area/cityArea850(state.city850));
 state.civicPlans850.push({kind:'merge',id:'merge852-'+c.id+'-'+Math.floor(now),civilId:c.id,option,snapshot,potential,pressure852:pressure,status:'pending',date:state.date,createdAt:now});
 syncCivicBadge850();save();toast('市政に隣接自治体との合併案が届きました');
}
const civicDirection850={east:'東',west:'西',north:'北',south:'南'};
const civicStatus850={pending:'未審査',approved:'承認済・着工待ち',started:'着工済',rejected:'見送り',invalid:'失効',merged:'合併済'};
function civicTitle850(p){return p.kind==='merge'?civicDirection850[p.option.direction]+'側・隣接自治体の合併案':p.job.parcelOnly854?p.job.name+'計画':p.job.extension852?'道路延伸計画':({housing:'住宅地',retail:'商業用地',office:'事業所用地'}[p.preferredGroup]||'複合街区')+'の造成計画';}
function syncCivicBadge850(){
 const n=civicPending850(state.civicPlans850).filter(p=>p.status==='pending').length,voice=!!state.voiceDigest860?.unread;
 const requests=$('#civicResidents868'),plans=$('#civicPlans868');
 requests.textContent='住民の声'+(voice?' ●':'');requests.classList.toggle('new-civic850',voice);
 plans.textContent='計画審査'+(n?' ●'+n:'');plans.classList.toggle('new-civic850',n>0);
 plans.setAttribute('aria-label','計画審査：未審査 '+n+' 件');
 requests.setAttribute('aria-label',voice?'住民の声：新しい要望あり':'住民の声');
}
function updateVoiceDigest860(life,day){
 const counts=Object.fromEntries((life.voices||[]).map(v=>[v.key,v.count]));
 for(const [type,r] of Object.entries(life.schools?.levels||{}))counts[type]=Math.max(0,r.pupils-r.assigned);
 counts.work=life.schools?.jobGap||0;
 const digest=residentDigest860(state.voiceDigest860,counts,day);state.voiceDigest860=digest;
 syncCivicBadge850();
}

function civicSnapshotHtml850(p){
 const r=p.snapshot;if(!r?.pop)return '<p>半径1km内に入居済みの住民はまだいません。賛否推計なし。</p>';
 const needs=r.needs.filter(n=>n.n>0).sort((a,b)=>b.n-a.n).map(n=>'<div>'+n.label+' '+fmt(n.n)+n.unit+'不足・要望</div>').join('');
 return '<p>半径1kmの地区人口 '+fmt(r.pop)+'人（'+fmt(r.homes)+'住宅棟）</p><div class="civic-grid850">'+(needs||'<div>大きな不足はありません。</div>')+'</div><p><b>賛否の推計</b>　賛成 '+fmt(r.support)+'人・反対 '+fmt(r.opposed)+'人・未定 '+fmt(r.undecided)+'人</p><small>実際のゲーム内の不足から推計。個々の市民の投票結果ではありません。'+(r.focus?' 最優先要望：'+r.focus.label:'')+'</small>';
}
function civicPlanDetails850(p){
 if(p.kind==='merge'){
  const v=p.option;
  return (p.pressure852?'<p>開発が進んだ地区 '+Math.round(p.pressure852.ratio*100)+'%・境界付近まで市街化</p>':'')+'<p>市域 '+cityArea850(v.prior)+' → '+cityArea850(v.after)+'km²（+'+v.area+'km²）</p><p>追加管理維持費 '+moneyFmt(municipalMaintenance850(v.after)-municipalMaintenance850(v.prior))+' / 日</p><p>承認直後の住民税・事業所税増加：¥0（未開発の隣接地域）<br>従来と同じ開発密度に達した場合の参考税収 '+moneyFmt(p.potential)+' / 日。実収入は新規入居・就業・固定資産に応じて変わります。</p>'+civicSnapshotHtml850(p);
 }
 if(p.job.publicType856){const q=p.plots[0],n=p.job.needCount860;return '<p>市民の要望：'+defs[p.job.publicType856][0]+(q.publicFloors860>1?' '+q.publicFloors860+'階':'')+(n?'（対象地区の不足 '+fmt(n)+(p.job.needIssue860==='parking'?'台':'人')+'）':'')+'。市費 '+moneyFmt(q.publicCost856)+'（着工時）'+(q.publicLand860?'／用地 '+moneyFmt(q.publicLand860)+'・工事 '+moneyFmt(q.publicConstruction860):'')+'。'+(p.job.reuseParcel860?'既に造成済みの売地を転用。':'承認後に造成。')+'総合建設会社が施工します。予算・施工班が不足している場合は着工待ちになります。</p>'+civicSnapshotHtml850(p);}
 if(p.job.needIssue860==='shops')return '<p>徒歩圏に食料品店が不足する地区 '+fmt(p.job.needCount860)+'人向けの店舗用地案。承認後は民間の購入・着工に進みます。</p>'+civicSnapshotHtml850(p);
 if(p.job.parcelOnly854)return '<p>既設道路沿いの宅地 '+fmt(p.plots.length)+'区画。新しい道路工事は不要。承認後に造成し、購入された土地から建設を開始します。</p>'+civicSnapshotHtml850(p);
 if(p.job.extension852)return '<p>道路延長 '+fmt(Math.round(p.job.plannedMetres810))+'m。既設道路から市内の未開発地へ延伸し、次の造成に備えます。</p>'+civicSnapshotHtml850(p);
 const group={housing:'住宅',office:'事業所',retail:'店舗'}[p.preferredGroup]||'需要に応じた用途';
 return '<p>道路予定延長 '+fmt(Math.round(p.job.plannedMetres810||0))+'m・区画案 '+fmt(p.plots.length)+'件</p><p>民間工事のため市の直接建設費はなし。優先誘致：'+group+'（購入希望がある場合）。公共施設・公園は市長が別途配置してください。</p>'+civicSnapshotHtml850(p);
}
function noProposalReason850(){
 const companies=state.lots.filter(o=>o.type==='civil790'&&!o.demolition790);
 if(!companies.length)return '土木会社が建っていません。まず建設・工事カテゴリから設置してください。';
 const links=companies.filter(o=>!o.job758&&roadConnection(o)!=null);
 if(!links.length)return '土木会社が建設中または道路未接続です。完成して道路をつなげてください。';
 if(!companyHours830())return '現在は営業時間外です。8時〜17時に提案を探します。';
 if(!state.clockRate)return '時間停止中です。';
 const msgs=links.map(o=>[o.company790?.status||'街区の候補地を探索中',o.company790?.proposalNeed861].filter(Boolean).join('／'));
 return msgs.join('／')+'。市域内の開発を優先します。合併は市街化が進み、境界付近も開発され、造成・道路延伸・売地では足りない場合に限ります。';
}
// Stable partition: waiting for a decision comes before already-approved work.
function orderedReviews868(plans){return plans.filter(civicActive850).sort((a,b)=>Number(b.status==='pending')-Number(a.status==='pending'));}
function renderCivicPlans850(){
 closeCivicPreview850();
 const list=orderedReviews868(state.civicPlans850),history=state.civicPlans850.filter(p=>!civicActive850(p)).slice(-8).reverse();
 const pendingCount=list.filter(p=>p.status==='pending').length;
 const countLand=status=>state.parcels830.filter(p=>p.status===status).length;
 modalSec.innerHTML='<button class="close">×</button><div class="civic-tabs"><button id="openResidents850">住民の声</button><button id="openFinance850">財政</button><button class="active">計画審査</button><button id="openBuildings865" type="button">建物一覧</button></div><h2 id="civicPlansSummary861">市政への計画通知</h2><p class="review-summary868">未承認 '+pendingCount+'件｜承認済 '+(list.length-pendingCount)+'件</p><p>市域 '+citySizeLabel850(state.city850)+'（'+cityArea850(state.city850)+'km²）</p><p>宅地の区画・新しい街区・道路は土木会社が申請し、承認後に造成します。承認済みの土地は購入後、個別の許可不要で着工します。道路で囲まれた街区の計画を優先し、既設道路の端・将来の交差点を沿道の敷地で塞がないようにします。合併は最後の手段です。</p><article class="civic-need"><b>造成済み土地・建設の進捗</b><p>売地 '+countLand('available')+'区画｜購入済 '+countLand('sold')+'区画｜工事中 '+countLand('building')+'件｜完成 '+countLand('developed')+'件</p><small>売地を開くと購入候補・需要不足・建設班の待ちを確認できます。</small><br><button id="focusSale856">売地を見る</button> <button id="focusSold856">購入済を見る</button></article>'+
  (list.length?list.map((p,i)=>(i===0||list[i-1].status!==p.status?'<h3 class="review-group868">'+(p.status==='pending'?'未承認・審査待ち':'承認済・工事待ち／造成中')+'</h3>':'')+'<article class="civic-need'+(p.status==='pending'?' civic-pending868':'')+'"><b>'+civicTitle850(p)+'｜'+(p.prepareDue854!=null&&p.status==='approved'?'承認済・造成中':civicStatus850[p.status])+'</b><p>第'+p.date+'日申請・会社 #'+p.civilId+'</p>'+civicPlanDetails850(p)+'<div><button data-civic-preview850="'+i+'">現地で計画を見る</button></div></article>').join(''):'<article class="civic-need"><b>現在審査待ちの提案はありません</b><p>'+noProposalReason850()+'</p></article>')+
  (history.length?'<h3>最近の審査履歴</h3>'+history.map(p=>'<article class="civic-need"><b>'+civicTitle850(p)+'</b><p>'+civicStatus850[p.status]+(p.withdrawReason852?'：'+p.withdrawReason852:'')+'</p></article>').join(''):'');
 bindModal();$('#openResidents850').onclick=()=>renderResidents747();$('#openFinance850').onclick=renderFinance;
 $('#focusSale856').onclick=()=>{modal.hidden=true;focusParcel830('available')};$('#focusSold856').onclick=()=>{modal.hidden=true;focusParcel830('sold')};
 $$('[data-civic-preview850]').forEach(b=>b.onclick=()=>showCivicPreview850(list[Number(b.dataset.civicPreview850)]));
 modal.hidden=false;
}
function closeCivicPreview850(){
 civicPreview850=null;
 if(civicPreviousView850){const v=civicPreviousView850;civicPreviousView850=null;target.set(v.x,0,v.z);dist=v.dist;az=v.az;elev=v.elev;}
 $('#civicReview850')?.remove();$('#game')?.classList.remove('review-civic850');
 for(const obj of civicPreviewGroup850.children)obj.material?.dispose?.();civicPreviewGroup850.clear();
}
function showCivicPreview850(p){
 if(!p||!civicActive850(p))return;
 modal.hidden=true;cancelPlacement();civicPreviousView850={x:target.x,z:target.z,dist,az,elev};setMode('orbit');inspectedLot=null;inspectedParcel830=null;$('#inspect').hidden=true;
 const area=p.kind==='merge'?p.option.strip:p.area;
 target.set(area.x,0,area.z);dist=p.kind==='merge'?Math.max(area.w,area.d)*1.15:Math.max(area.w,area.d)*1.7+60;az=0;elev=TOP_VIEW751;
 civicPreview850=p.id;
 const box=(b,color,opacity,y)=>{
  const material=new T.MeshBasicMaterial({color,transparent:true,opacity,depthTest:false,depthWrite:false});
  const o=bx(civicPreviewGroup850,material,b.x,y,b.z,b.w,.02,b.d,false);o.renderOrder=999;
 };
 if(p.kind==='merge')box(area,0x7debd2,.32,.29);
 else {
  box(area,0xf9bf5b,.10,.31);
  for(const r of p.job.roadParts810||[])box(r,0x5ce8eb,.70,.32);
  for(const r of p.plots)box(r,0xffd072,.40,.35);
 }
 const div=document.createElement('aside');div.id='civicReview850';
 div.innerHTML='<button class="review-close850" type="button">×</button><strong>'+civicTitle850(p)+'</strong><small>'+civicStatus850[p.status]+'｜'+(p.kind==='merge'?'緑：合併予定地（承認後に地形拡張）':'水色：道路予定・黄色：予定区画')+'</small><details><summary>市民の声・収支・計画詳細</summary>'+civicPlanDetails850(p)+'</details><div class="review-actions850">'+(p.status==='pending'?'<button id="civicApprove850">承認する</button><button id="civicReject850">見送る</button>':'<button id="civicReject850">造成計画を取消</button>')+'<button id="civicList850">一覧へ</button></div>';
 $('#game').append(div);$('#game').classList.add('review-civic850');
 div.querySelector('.review-close850').onclick=closeCivicPreview850;$('#civicList850').onclick=renderCivicPlans850;
 if($('#civicApprove850'))$('#civicApprove850').onclick=()=>reviewDecision850(p,true);
 if($('#civicReject850'))$('#civicReject850').onclick=()=>reviewDecision850(p,false);
}
function reviewDecision850(p,approve){
 if(!civicActive850(p))return;
 const now=privateNow830(),civil=state.lots.find(o=>o.id===p.civilId&&companyType790(o,'civil'));
 if(!approve){changeReview850(p,'rejected',now,state.date);if(civil){civil.company790??={};civil.company790.next=now+360;}toast('計画を見送りました');}
 else if(p.kind==='block'){
  if(!civil||!blockStillValid790(p.job,civil)){changeReview850(p,'invalid',now,state.date);toast('現地に変更があり、この計画は承認できません');}
  else{changeReview850(p,'approved',now,state.date);toast('造成計画を承認しました。営業時間内に着工します');}
 }else{
  const option=expandMunicipality850(state.city850,p.option.direction);
  if(!civil||!option||!mergerAllowed852(state,p.option.direction)||JSON.stringify(option.prior)!==JSON.stringify(p.option.prior)){changeReview850(p,'invalid',now,state.date);toast('市域に開発余地があるか、申請条件が変わったため合併案は失効しました');}
  else{
   changeReview850(p,'approved',now,state.date);state.city850=option.after;changeReview850(p,'merged',now,state.date);
   refreshMunicipalTerrain850();refreshZones();updateUI();toast('合併成立。市域は '+cityArea850(state.city850)+'km² になりました');
  }
 }
 syncCivicBadge850();save();closeCivicPreview850();renderCivicPlans850();
}

function voiceResponseStatus860(issue){
 const types={parks:['park'],health:['hospital'],parking:['parkingLot','parkingGarage','parkingUnderground'],utilities:['water','sewage','power'],shops:['shop','produceShop','supermarket790']};
 const match=p=>p.job?.needIssue860===issue||(types[issue]||[]).includes(p.job?.publicType856)||(issue==='utilities'&&['water','sewage','power'].includes(p.job?.needIssue860));
 const plans=state.civicPlans850.filter(p=>match(p)&&civicActive850(p)),waiting=plans.filter(p=>p.status==='pending').length,approved=plans.filter(p=>p.status==='approved').length;
 const contracted=state.parcels830.filter(p=>['available','sold','building'].includes(p.status)&&(p.needIssue860===issue||(types[issue]||[]).includes(p.publicType856))).length;
 if(waiting||approved||contracted)return '対応状況：審査待ち '+waiting+'件・承認済 '+approved+'件・用地確保/工事 '+contracted+'件';
 if(!state.lots.some(o=>o.type==='civil790'&&!o.demolition790))return '対応状況：土木会社の設置が必要';
 if(issue==='utilities')return '対応状況：供給網・上下水道・電気の整備状況を確認中';
 if(!companyHours830())return '対応状況：土木会社の営業時間内に候補地を探索';
 if(issue!=='shops'&&!state.lots.some(o=>autoCompany788(o)&&!o.job758&&(o.contractor788?.kind||'general')==='general'))return '対応状況：用地の審査後、総合建設会社が必要';
 return '対応状況：不足地区の用地を探索中（造成済み売地を含む）';
}
function voiceReport785(){
 const r=cityLife856();
 if(!r.num)return '<article class="civic-need"><b>まだ聞ける住民がいません</b><p>住宅に住民が入ると、ここに生活の声が出ます。</p></article>';
 let active=r.voices.filter(v=>v.count>0);
 if(!active.length)return '<article class="civic-need"><b>今のところ大きな困りごとはありません</b><p>買い物・公園・通院・駐車場・ライフラインを確認しました。</p></article>';
 active.sort((a,b)=>b.homes-a.homes||b.count-a.count);
 return active.map(v=>'<article class="civic-need"><b>'+v.label+'：'+fmt(v.count)+(v.unit||'人')+'</b><p>「'+v.quote+'」</p><small>'+v.why+'（'+fmt(v.homes)+'住宅棟）</small><p>'+voiceResponseStatus860(v.key)+'</p><div><button type="button" data-voice-plan="'+v.tab+'">'+v.action+'</button> <button type="button" data-needs-focus="'+v.focus+'">地図で見る</button></div></article>').join('');
}
function renderResidents747(heard=true){
 if(state.voiceDigest860){state.voiceDigest860.unread=false;syncCivicBadge850();save();}
 const life=cityLife856(true),r=life.schools;
 const schoolIssue=r.unreachable?'通える小学校がない':r.shortSeats?'小学校の定員が足りない':'通学先は足りています';
 const schoolDesc=r.unreachable?fmt(r.unreachable)+'人が道路経由で通学範囲に入っていません。'+(r.shortSeats?' さらに定員が'+fmt(r.shortSeats)+'人分不足。':''):
  r.shortSeats?fmt(r.shortSeats)+'人分の定員が不足。校舎を広げるか、小学校を増やせます。':r.pupils?'学齢の子は近くの小学校に割り当て済みです。':'まだ通学対象の住民がいません。';
 const workIssue=r.jobGap?'近くで働ける場所がほしい':r.jobSurplus?'事業所に空きがある':'仕事の枠は足りています';
 const workDesc=r.jobGap?'住宅とつながった道路網で '+fmt(r.jobGap)+' 人分の仕事が不足しています。':r.jobSurplus?'求人枠は '+fmt(r.jobSurplus)+' 人分余っています。職場を増やすより、住宅や道路の接続を確認。':'道路網ごとの就業需要と定員に大きな差はありません。';
 const levelCards=Object.entries(education759).filter(([k])=>k!=='school').map(([k,t])=>{const n=r.levels[k];return '<article class="civic-need"><b>'+t.label+'</b><p>通学 '+fmt(n.assigned)+' / '+fmt(n.pupils)+'人｜道路接続のある定員 '+fmt(n.connectedSeats)+'人</p><div>'+(n.assigned<n.pupils?'<button type="button" data-education-plan="'+k+'">'+t.label+'を建てる</button>':'')+'</div></article>';}).join('');
 const focus=what=>what?' <button type="button" data-needs-focus="'+what.id+'">地図で見る</button>':'';
 modalSec.innerHTML='<button class="close" aria-label="閉じる">×</button><div class="civic-tabs" aria-label="市政"><button type="button" class="active" aria-pressed="true">住民の声</button><button type="button" id="openFinance">財政</button><button type="button" id="openCivicPlans850">計画審査</button><button id="openBuildings865" type="button">建物一覧</button></div><h2>住民の声</h2>'
  +satisfactionHtml856(life)+'<section aria-label="住民への聞き込み"><h3>暮らしの困りごと</h3><button id="hearResidents785" type="button" class="primary">'+(heard===true?'状況を再確認':'状況を再確認')+'</button>'+(voiceReport785())+'</section>'
  +(r.pop?'<article class="civic-need"><b>'+schoolIssue+'</b><p>'+schoolDesc+'</p><small>通学 '+fmt(r.assigned)+' / '+fmt(r.pupils)+'人｜つながった定員 '+fmt(r.connectedSeats)+'人</small><div>'+(r.unreachable||r.shortSeats?'<button type="button" id="openSchoolPlan">小学校を建てる</button>':'')+focus(r.learningFocus)+'</div></article><article class="civic-need"><b>'+workIssue+'</b><p>'+workDesc+'</p><small>市内で就業 '+fmt(r.filled)+' / 定員 '+fmt(r.totalJobs)+'人</small><div>'+(r.jobGap?'<button type="button" id="openWorkCatalog">職場を選ぶ</button>':'')+focus(r.workFocus)+'</div></article>'
   +(r.disconnected?'<article class="civic-need"><b>道路につながっていない住宅</b><p>'+fmt(r.disconnected)+'人の住宅に道路の接続が必要です。</p></article>':''):'<p>住宅に入居すると、通学や仕事の要望が出ます。</p>')
  +growthNeeds784()+staffingNeeds784()+(r.pop?'<details class="civic-notes"><summary>中学校・高校・大学の通学状況</summary>'+levelCards+'</details>':'')
  +'<details class="civic-notes"><summary>要望の計算</summary><p>通学者は人口から学齢別に推計し、同じ種類の学校の定員に割り当てます。つながった道路・歩道を通う距離で近い学校を優先します。距離の目安を超えても、通える道と空き定員があれば割り当てます。仕事は道路網ごとの住民と就業枠から比較します。人数はゲーム内の推計です。</p></details>';
 bindModal();$('#openFinance').onclick=renderFinance;$('#openCivicPlans850').onclick=renderCivicPlans850;
 $('#hearResidents785').onclick=()=>renderResidents747(true);
 $$('[data-voice-plan]').forEach(b=>b.onclick=()=>{modal.hidden=true;cancelPlacement();category=b.dataset.voicePlan==='business'?'shoppingStreet':b.dataset.voicePlan;setConstructionOpen868(true);showCatalog();$('#categories button.active')?.scrollIntoView({block:'nearest',inline:'nearest'});});
 const schoolBtn=$('#openSchoolPlan');if(schoolBtn)schoolBtn.onclick=()=>{modal.hidden=true;category='service';beginConstruction('school');};
 $$('[data-education-plan]').forEach(b=>b.onclick=()=>{const id=b.dataset.educationPlan;if(defs[id][2]>state.level){toast('Lv.'+defs[id][2]+'で解放');return;}modal.hidden=true;category='education';beginConstruction(id);});
 const jobBtn=$('#openWorkCatalog');if(jobBtn)jobBtn.onclick=()=>{modal.hidden=true;category='business';setConstructionOpen868(true);cancelPlacement();};
 $$('[data-growth-edit]').forEach(b=>b.onclick=()=>{const o=state.lots.find(v=>v.id===+b.dataset.growthEdit);if(!o)return;modal.hidden=true;openPlanner(o);});
 $$('[data-needs-focus]').forEach(b=>b.onclick=()=>{
  const wanted=state.lots.find(o=>o.id===Number(b.dataset.needsFocus));if(!wanted)return;
  modal.hidden=true;cancelPlacement();setMode('orbit');target.set(wanted.x,0,wanted.z);dist=145;inspect(wanted);
 });
 modal.hidden=false;
}
const directoryCategoryLabels865={home:'住宅',construction:'建設・工事',business:'商業・業務',education:'教育',service:'公共・ライフライン',parking:'駐車場',nature:'公園・農地'};
function directoryCategory865(o){
 if(o.type==='contractor'||companyRoles790[o.type])return 'construction';
 if(education759[o.type]||['cramSchool','musicSchool','sportsSchool'].includes(o.type))return 'education';
 return defs[o.type][6];
}
let directoryFilter865={category:'',type:'',query:'',page:0},directoryUpdate865=null,directoryNavigation867=null;
function clearDirectoryNavigation867(){
 directoryNavigation867=null;const nav=$('#directoryNav867');if(nav)nav.hidden=true;
}
function directoryLiveIds867(){
 if(!directoryNavigation867)return [];
 const live=new Set(state.lots.map(o=>o.id));return directoryNavigation867.ids.filter(id=>live.has(id));
}
function focusDirectoryBuilding867(id){
 const o=state.lots.find(v=>v.id===id);if(!o)return false;
 directoryNavigation867.current=id;
 modal.hidden=true;cancelPlacement();setMode('orbit');target.set(o.x,0,o.z);
 dist=clamp(Math.max(o.w,o.d)*2.7,85,450);inspect(o);persistView831(true);return true;
}
function stepDirectory867(dir){
 const ids=directoryLiveIds867(),i=ids.indexOf(directoryNavigation867?.current);
 if(i<0)return;const next=ids[i+dir];if(next!=null)focusDirectoryBuilding867(next);
}
function syncDirectoryNavigation867(o){
 const nav=$('#directoryNav867');if(!nav)return;
 if(!directoryNavigation867||directoryNavigation867.current!==o.id){clearDirectoryNavigation867();return;}
 const ids=directoryLiveIds867(),i=ids.indexOf(o.id);
 if(i<0){clearDirectoryNavigation867();return;}
 nav.hidden=false;const prev=$('#directoryBack867'),next=$('#directoryForward867');
 prev.disabled=i===0;next.disabled=i===ids.length-1;
 $('#directoryPosition867').textContent=(i+1)+' / '+ids.length;
 prev.onclick=()=>stepDirectory867(-1);next.onclick=()=>stepDirectory867(1);
 $('#directoryReturn867').onclick=()=>{
  if(!directoryNavigation867)return;
  const entries=directoryRows865(state.lots,defs,directoryCategory865,lotActivity);
  const found=filterDirectory865(entries,{...directoryFilter865,page:0,size:Math.max(1,entries.length)}).rows;
  const selected=found.findIndex(r=>r.id===directoryNavigation867.current);
  if(selected>=0)directoryFilter865.page=Math.floor(selected/24);
  clearDirectoryNavigation867();renderBuildingDirectory865();
 };
}
function renderBuildingDirectory865(){
 closeCivicPreview850();
 modalSec.innerHTML='<button class="close" aria-label="閉じる">×</button><div class="civic-tabs directory-tabs865" aria-label="市政"><button id="directoryResidents865" type="button">住民の声</button><button id="directoryFinance865" type="button">財政</button><button id="directoryPlans865" type="button">計画審査</button><button type="button" class="active" aria-pressed="true">建物一覧</button></div>'+
 '<h2>建物・施設一覧</h2><div id="directorySummary865" class="directory-summary865"></div>'+
 '<div class="directory-filters865"><label>分類<select id="directoryCategory865"></select></label><label>種類<select id="directoryType865"></select></label><label class="directory-search865">検索<input type="search" id="directoryQuery865" placeholder="例：マンション1" autocomplete="off"></label><button type="button" id="directoryReload865">更新</button></div>'+
 '<div id="directoryRows865" aria-live="polite"></div><div class="directory-pages865"><button id="directoryPrev865" type="button">前へ</button><span id="directoryPage865"></span><button id="directoryNext865" type="button">次へ</button></div>';
 bindModal();$('#directoryResidents865').onclick=()=>renderResidents747();$('#directoryFinance865').onclick=renderFinance;$('#directoryPlans865').onclick=renderCivicPlans850;
 const cat=$('#directoryCategory865'),type=$('#directoryType865'),query=$('#directoryQuery865'),list=$('#directoryRows865'),summary=$('#directorySummary865'),prev=$('#directoryPrev865'),next=$('#directoryNext865');
 const selectOption=(el,value,label)=>{const op=document.createElement('option');op.value=value;op.textContent=label;el.append(op);};
 let entries=[];
 function read(){
  entries=directoryRows865(state.lots,defs,directoryCategory865,lotActivity);
  const groups=new Map();for(const r of entries)groups.set(r.category,(groups.get(r.category)||0)+1);
  cat.replaceChildren();selectOption(cat,'','すべて（'+fmt(entries.length)+'）');
  for(const [k,label] of Object.entries(directoryCategoryLabels865))if(groups.has(k))selectOption(cat,k,label+'（'+fmt(groups.get(k))+'）');
  if(!groups.has(directoryFilter865.category))directoryFilter865.category='';
  cat.value=directoryFilter865.category;
  const underConstruction=entries.filter(r=>r.status!=='完成').length;
  summary.textContent='合計 '+fmt(entries.length)+'件　完成 '+fmt(entries.length-underConstruction)+'件　工事・解体中 '+fmt(underConstruction)+'件';
  types();
 }
 function types(){
  const found=filterDirectory865(entries,{category:directoryFilter865.category});
  type.replaceChildren();selectOption(type,'','すべての種類');
  for(const r of found.types)selectOption(type,r.type,r.label+'（'+fmt(r.count)+'）');
  if(!found.types.some(r=>r.type===directoryFilter865.type))directoryFilter865.type='';
  type.value=directoryFilter865.type;
 }
 function paint(){
  const found=filterDirectory865(entries,directoryFilter865);directoryFilter865.page=found.page;
  list.replaceChildren();
  if(!found.total){const p=document.createElement('p');p.textContent='条件に合う建物・施設はありません。';list.append(p);}
  for(const r of found.rows){
   const card=document.createElement('article');card.className='directory-row865';
   const desc=document.createElement('div'),name=document.createElement('b'),meta=document.createElement('small'),info=document.createElement('small'),btn=document.createElement('button');
   name.textContent=r.name;meta.textContent=r.status+'｜敷地 '+fmt(area868(r.lot.layout,r.w,r.d))+'m²'+(r.floors&&r.category!=='nature'&&r.type!=='parkingLot'&&r.type!=='themePark'&&r.type!=='parkingUnderground'?'｜'+r.floors+'階':'');
   const a=r.activity,stats=[];
   if(a.residentCapacity>0)stats.push('入居 '+fmt(a.residents||0)+'/'+fmt(a.residentCapacity)+'人');
   if(a.jobs>0)stats.push('従業員 '+fmt(a.workers||0)+'/'+fmt(a.jobs)+'人');
   if(r.lot.type==='contractor')stats.push(CONTRACTOR_KINDS[r.lot.contractor788?.kind||'general']||'建設会社');
   info.textContent=stats.join('｜');info.hidden=!stats.length;desc.append(name,meta,info);btn.type='button';btn.textContent='地図で見る';btn.setAttribute('aria-label',r.name+'を地図で見る');
   btn.onclick=()=>{
    const current=directoryRows865(state.lots,defs,directoryCategory865,lotActivity);
    const ordered=filterDirectory865(current,{...directoryFilter865,page:0,size:Math.max(1,current.length)}).rows.map(v=>v.id);
    if(!ordered.includes(r.id)){read();paint();return;}
    directoryNavigation867={ids:ordered,current:r.id};focusDirectoryBuilding867(r.id);
   };
   card.append(desc,btn);list.append(card);
  }
  $('#directoryPage865').textContent=fmt(found.total)+'件｜'+(found.page+1)+' / '+found.pages+'ページ';prev.disabled=found.page===0;next.disabled=found.page>=found.pages-1;
 }
 cat.onchange=()=>{Object.assign(directoryFilter865,{category:cat.value,type:'',page:0});types();paint();};type.onchange=()=>{Object.assign(directoryFilter865,{type:type.value,page:0});paint();};
 query.value=directoryFilter865.query;query.oninput=()=>{Object.assign(directoryFilter865,{query:query.value,page:0});paint();};
 prev.onclick=()=>{directoryFilter865.page--;paint();};next.onclick=()=>{directoryFilter865.page++;paint();};
 directoryUpdate865=()=>{read();paint();};$('#directoryReload865').onclick=directoryUpdate865;
 directoryUpdate865();modal.hidden=false;
}
function renderFinance(){
 const m=metrics(),c=m.costs,prev=state.finance851;
 const income=(label,value)=>'<span>'+label+'</span><b>'+moneyFmt(value)+'</b>';
 const fee=(label,value)=>'<span>'+label+'</span><b>−'+moneyFmt(value)+'</b>';
 modalSec.innerHTML='<button class="close">×</button><div class="civic-tabs"><button type="button" id="openResidents">住民の声</button><button type="button" class="active" aria-pressed="true">財政</button><button type="button" id="openCivicPlans850">計画審査</button><button id="openBuildings865" type="button">建物一覧</button></div><h2>都市財政</h2><p>第 '+state.date+' 日　人口 '+fmt(m.pop)+'人 / 就業 '+fmt(m.jobs)+' / '+fmt(m.jobCapacity)+'人</p>'+
 '<p>毎日の収支見込み</p><div style="display:grid;grid-template-columns:1fr auto;gap:8px">'+
 income('住民税',m.resident*state.taxRate)+income('固定資産税',m.asset*state.taxRate)+income('事業所税',m.business*state.taxRate)+
 fee('市道・歩道の維持 ('+(c.roadMetres/1000).toFixed(2)+'km)',c.road)+fee('上下水道管路の維持',c.water+c.sewer)+fee('公共施設の維持・光熱費',c.facility)+fee('公共施設の運営・人件費',c.operations)+fee('公園・街路樹の維持',c.nature)+fee('合併地域の管理維持費',c.annex)+fee('県との共同事業負担金',c.prefecture)+fee('国との高速道路共同負担金 ('+(c.highwayMetres/1000).toFixed(2)+'km)',c.national)+
 fee('支出合計',m.maintenance)+'<span>日次純収支</span><b style="color:'+(m.net>=0?'#cbefa1':'#ffb3a9')+'">'+moneyFmt(m.net)+'</b></div>'+
 (prev&&Number.isFinite(prev.day)?'<p>第 '+fmt(prev.day)+' 日の精算済支出 '+moneyFmt(prev.total)+'（県 '+moneyFmt(prev.prefecture)+'／国 '+moneyFmt(prev.national)+'）</p>':'<p>次の日次精算から支払い履歴を表示します。</p>')+
 '<p>税率倍率 <input id="tax" type="range" min="0.5" max="1.5" step=".05" value="'+state.taxRate+'"> <b id="taxval">'+Math.round(state.taxRate*100)+'%</b></p>'+
 '<p>税収は従来のゲーム倍率のまま。維持費は熊本市・菊池市の予算を参考に日額化したゲーム用概算です。国・県が管理する道路を市が一律負担する制度ではなく、ゲームでは共同事業の負担を簡略化しています。毎日自動精算します。</p><button id="collect">翌日へ進む</button>';
 bindModal();$('#openResidents').onclick=renderResidents747;$('#openCivicPlans850').onclick=renderCivicPlans850;$('#tax').oninput=e=>{state.taxRate=+e.target.value;$('#taxval').textContent=Math.round(state.taxRate*100)+'%';save()};$('#tax').onchange=renderFinance;$('#collect').onclick=()=>{nextDay872();renderFinance()};modal.hidden=false;
}
function renderClock751(){
 const clock=$('#clock');clock.textContent=clockLabel(state.minute)+(state.clockRate===0?' ⏸':'');
 clock.title='第'+fmt(state.date)+'日・速度 '+(state.clockRate||'停止')+(state.clockRate?'倍':'');
}
function refreshClock751(force=false){
 const night=atNight(state.minute);
 if(night!==state.night||force){state.night=night;lighting();}
 renderClock751();
}
$('#clock').onclick=()=>{
 const draw=()=>{
  modalSec.innerHTML='<button class="close" aria-label="閉じる">×</button><h2>街の時計</h2><p>第 '+fmt(state.date)+' 日　'+clockLabel(state.minute)+'</p><div class="civic-tabs">'+CLOCK_SPEEDS.map(n=>'<button type="button" data-clock-rate="'+n+'" class="'+(state.clockRate===n?'active':'')+'" aria-pressed="'+(state.clockRate===n)+'">'+(n?n+'倍':'一時停止')+'</button>').join('')+'</div><p>1倍でゲーム内の1日が約4分。朝は通勤、夕方は帰宅、夜は街の動きが落ち着きます。「翌日」を押すと翌日の8:00になり、日次収支・入居・増築判定も進みます。</p>';
  bindModal();$$('[data-clock-rate]').forEach(b=>b.onclick=()=>{state.clockRate=+b.dataset.clockRate;renderClock751();save();draw()});modal.hidden=false;
 };draw();
};
document.addEventListener('visibilitychange',()=>{if(document.hidden)save(true,true)});
addEventListener('pagehide',()=>save(true,true));
// Both advance-day buttons use the same real daily settlement; never just change lighting.
function nextDay872(){state.minute=480;refreshClock751(true);tickDay();save(true,true);}
function tickDay(){let m=metrics();state.money+=m.net;state.finance851={day:state.date,...m.costs,net:m.net};snapshotVisits();const life=cityLife856(true);state.occupancy=nextActivity(state.lots,describeLot,roadConnection,state.occupancy,life.score.components);state.date++;updateVoiceDigest860(life,state.date);life856Cache={...life,day:state.date};updateBuildingGrowth758();life856Cache=null;updateUI();if(placingLot())updatePlacementUI();toast('第'+state.date+'日　日次収支 '+moneyFmt(m.net))}
$('#claim').onclick=()=>{if($('#claim').disabled)return;let r=mission()[2];state.money+=r;state.mission++;state.level++;state.xp+=100;state.counts={};toast('レベル '+state.level+' にアップ！ 新しい建設施設を解放');showCatalog();updateUI()};
$$('#categories button').forEach(b=>b.onclick=()=>{category=b.dataset.cat;cancelPlacement()});
$('#rotate').onclick=rotatePlacement;$('#cancel').onclick=()=>{const o=relocatingLot752;cancelPlacement();if(o&&state.lots.includes(o))inspect(o);};$('#cleardistrict').onclick=$('#closeCoverage770').onclick=closeCoverage770;$('#coverageLot770').onclick=()=>{if(inspectedLot)openCoverage770(coverageKey770(inspectedLot),inspectedLot);};$('#closeinspect').onclick=()=>{clearDirectoryNavigation867();inspectedParcel830=null;inspectedLot=null;$('#inspect').hidden=true;};$('#save').onclick=()=>save(false);$('#help').onclick=()=>{modalSec.innerHTML=helpMarkup;bindModal();modal.hidden=false};
let addressDetail719=true;
const lastCamera=new T.Vector3(Infinity,Infinity,Infinity),lastQuat=new T.Quaternion();
function cam(){
 // Fins are centimetres wide. Suppress them once their width is
 // sub-pixel, with separate in/out thresholds to avoid pinch flicker.
 if(mode==='street'||dist<355)addressDetail719=true;
 else if(dist>430)addressDetail719=false;
 if(addressDetail719)camera.layers.enable(2);else camera.layers.disable(2);
 if(mode==='street'){camera.position.copy(streetPos);camera.lookAt(streetPos.x+Math.sin(heading)*50,streetPos.y+Math.sin(elev-.78)*33,streetPos.z+Math.cos(heading)*50);}
 else {camera.position.set(target.x+Math.sin(az)*Math.cos(elev)*dist,Math.sin(elev)*dist,target.z+Math.cos(az)*Math.cos(elev)*dist);camera.lookAt(target);}
 // Orbital views don't need centimetre-range depth at half a kilometre.
 const near=mode==='street'?.42:clamp(dist*.016,.5,28);
 if(Math.abs(camera.near-near)>.005){camera.near=near;camera.updateProjectionMatrix();}
 camera.updateMatrixWorld();scene.fog.density=mode==='street'?(state.rain?.00205:.00093):Math.min(state.rain?.00135:.00067,1/(dist*8));sky.position.copy(camera.position);
}
let shadowAnchorX=Infinity,shadowAnchorZ=Infinity,shadowRange=0,shadowDirty=true;
let committedAltitude861=Infinity,committedAzimuth861=Infinity;
const paleSun699=new T.Color(0xffecd4),warmSun699=new T.Color(0xffc283),
 baseHemi699=new T.Color(0xc5ddff),duskHemi699=new T.Color(0xcbd4e5),
 paleHaze699=new T.Color(0xaec4d1),dustHaze699=new T.Color(0xcab297),
 nightSun861=new T.Color(0xa2bdfa),nightHemi861=new T.Color(0x99b7e5),
 nightGround861=new T.Color(0x586274),dayGround861=new T.Color(0xa8aa94),
 nightHaze861=new T.Color(0x243142),rainSun861=new T.Color(0xd6e1f4),
 rainHemi861=new T.Color(0xcbdbe5),rainHaze861=new T.Color(0x8798a3);
function applySolarLighting861(profile){
 const {daylight,warmth,sun:direct,hemi:ambient,environment}=profile,night=1-daylight;
 sun.intensity=direct;
 hemi.intensity=ambient;
 sun.color.copy(state.rain?rainSun861:paleSun699);
 hemi.color.copy(state.rain?rainHemi861:baseHemi699);
 scene.fog.color.copy(state.rain?rainHaze861:paleHaze699);
 if(!state.rain){sun.color.lerp(warmSun699,warmth*.86);hemi.color.lerp(duskHemi699,warmth*.42);scene.fog.color.lerp(dustHaze699,warmth*.64);}
 sun.color.lerp(nightSun861,night);hemi.color.lerp(nightHemi861,night);
 hemi.groundColor.copy(nightGround861).lerp(dayGround861,daylight);
 scene.fog.color.lerp(nightHaze861,night);scene.background.copy(scene.fog.color);
 scene.environmentIntensity=environment;
 skyUniforms.night.value=night;skyUniforms.afternoon699.value=state.rain?0:warmth;
}
let lastShadowRefresh874=-Infinity;
function prepareShadows(t){
 const p=mode==='street'?streetPos:target;
 const range=mode==='street'?74:dist<100?97:dist>1250?740:dist>550?460:dist>260?300:180,grid=range/6;
 const x=Math.round(p.x/grid)*grid,z=Math.round(p.z/grid)*grid;
 const profile=daylightProfile861(state.minute,state.rain),step=mobileRender?.075:.048;
 applySolarLighting861(profile);
 shadowDirty||=renderer.shadowMap.needsUpdate;
 if(firstFrameReady&&(motionRecent(t)||state.economy871&&state.shadows861&&t-lastShadowRefresh874<950)){renderer.shadowMap.needsUpdate=false;return;}
 if(range!==shadowRange||x!==shadowAnchorX||z!==shadowAnchorZ||Math.abs(profile.altitude-committedAltitude861)>step||Math.abs(profile.azimuth-committedAzimuth861)>step){
  shadowRange=range;shadowAnchorX=x;shadowAnchorZ=z;shadowDirty=true;
  committedAltitude861=profile.altitude;committedAzimuth861=profile.azimuth;
  const c=sun.shadow.camera,coverage=range*1.12;
  c.left=-coverage;c.right=coverage;c.top=coverage;c.bottom=-coverage;c.updateProjectionMatrix();
  const dx=-Math.sin(profile.azimuth)*340,dz=Math.cos(profile.azimuth)*340,dy=340*Math.tan(profile.altitude);
  sun.target.position.set(x,0,z);sun.position.set(x+dx,dy,z+dz);
  skyUniforms.sunDir699.value.set(dx,dy,dz).normalize();
 }
 renderer.shadowMap.needsUpdate=state.shadows861&&shadowDirty;
 if(renderer.shadowMap.needsUpdate)lastShadowRefresh874=t;
 shadowDirty=false;
}
// One scene pass, with a shared depth buffer for soft contact at metre scale.
// No new renderer or scene discrepancy for iOS. The shader is optional on slow devices.
// Standard path keeps the existing warm-lit PBR renderer. On supported devices the
// high quality pipeline adds view-dependent reflection and near-field light transport.
let contactPass=null, contactPreference=false,contactLimited=0;
function getContactPass(){
 if(contactPass)return contactPass;
 if(!renderer.extensions.has('EXT_color_buffer_float'))return null;
 const size=renderer.getDrawingBufferSize(new T.Vector2());
 const depth=new T.DepthTexture(size.x,size.y,T.UnsignedIntType);
 depth.minFilter=T.NearestFilter;depth.magFilter=T.NearestFilter;
 const opts={type:T.HalfFloatType,stencilBuffer:false,generateMipmaps:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter};
 const buffer=new T.WebGLRenderTarget(size.x,size.y,{...opts,depthBuffer:true,depthTexture:depth,samples:mobileRender?0:Math.min(renderer.capabilities.maxSamples,4)});
 const half=new T.WebGLRenderTarget(Math.ceil(size.x*.5),Math.ceil(size.y*.5),{...opts,depthBuffer:false});
 const vx=`
  varying vec2 cityUv;
  void main(){cityUv=uv;gl_Position=vec4(position.xy,0.,1.);}
 `;
 const read=`
  uniform sampler2D cityColor,cityDepth;
  uniform vec2 viewport;
  uniform mat4 inverseProjection,projection610;
  varying vec2 cityUv;
  vec3 cityView(vec2 u,float d){
   vec4 q=inverseProjection*vec4(u*2.-1.,d*2.-1.,1.);
   return q.xyz/q.w;
  }
  vec3 getAt(vec2 u){return cityView(u,texture2D(cityDepth,u).r);}
  vec2 toPixel(vec3 pos){vec4 q=projection610*vec4(pos,1.);return q.xy/max(q.w,.000001)*.5+.5;}
  bool insideFrame(vec2 uv){return all(greaterThan(uv,vec2(.003)))&&all(lessThan(uv,vec2(.997)));}
  vec3 viewNormal(vec2 uv,vec3 p){
   vec2 f=1./viewport;
   vec3 L=p-getAt(uv-vec2(f.x,0.)), R=getAt(uv+vec2(f.x,0.))-p;
   vec3 B=p-getAt(uv-vec2(0.,f.y)),T=getAt(uv+vec2(0.,f.y))-p;
   vec3 x=abs(L.z)<abs(R.z)?L:R,y=abs(B.z)<abs(T.z)?B:T;
   vec3 n=cross(x,y);float scale=dot(n,n);
   if(scale<1e-13)return normalize(-p);
   n*=inversesqrt(scale);return dot(n,-p)<0.?-n:n;
  }
  float surfaceSpec(float alpha){
   // Alpha in the offscreen target carries flags only, not scene opacity.
   if(alpha>.215&&alpha<.245)return .72;
   if(alpha>.435&&alpha<.465)return .48;
   if(alpha>.665&&alpha<.695)return .27;
   return .0;
  }
 `;
 const common={
  cityColor:{value:buffer.texture},cityDepth:{value:depth},viewport:{value:size},
  inverseProjection:{value:new T.Matrix4()},projection610:{value:new T.Matrix4()}
 };
 const gather=new T.ShaderMaterial({
  uniforms:{...common,viewSun:{value:new T.Vector3(0,1,0)},weather610:{value:0},reflection610:{value:1},timeNight:{value:0},debug610:{value:0},shadowEnabled861:{value:state.shadows861?1:0}},
  depthWrite:false,depthTest:false,toneMapped:false,vertexShader:vx,fragmentShader:read+`
   uniform vec3 viewSun;
   uniform float weather610,reflection610,timeNight,debug610;
   uniform float shadowEnabled861;
   const float TAU=6.2831853;
   float viewRayError(vec3 p,vec2 uv){
    return -p.z+getAt(uv).z;
   }
   vec4 reflectRay(vec3 p,vec3 N,float spec){
    if(reflection610<.035||spec<.1||-p.z>92.)return vec4(0.);
    float edge=min(min(cityUv.y,cityUv.x),min(1.-cityUv.x,1.-cityUv.y));
    if(edge<.009)return vec4(0.);
    vec3 R=normalize(reflect(normalize(p),N));
    if(dot(R,N)<.055)return vec4(0.);
    float distanceToSource=max(.22,length(p)*.0048);
    vec3 start=p+N*(.065+length(p)*.0014)+R*.08;
    float previous=.0;
    float over=.0;
    float wasFront=0.;
    for(int i=0;i<21;i++){
     float t=distanceToSource+.21*float(i)+.091*float(i*i);
     if(t>38.)break;
     vec3 q=start+t*R;
     if(q.z>-.21)break;
     vec2 uv=toPixel(q);
     if(!insideFrame(uv))break;
     float d=texture2D(cityDepth,uv).r;
     if(d>.99996){previous=t;wasFront=0.;continue;}
     over=viewRayError(q,uv);
     float eps=max(.095,-q.z*.009);
     if(over<-.02)wasFront=1.;
     if(wasFront>.5&&over>=-.018&&over<max(.54,eps*2.2)){
      float lo=previous,hi=t;
      for(int j=0;j<4;j++){
       float mid=(lo+hi)*.5;
       vec3 s=start+R*mid;
       if(viewRayError(s,toPixel(s))>0.)hi=mid;else lo=mid;
      }
      vec3 hit=start+R*hi;vec2 hitUv=toPixel(hit);
      float error=abs(viewRayError(hit,hitUv));
      float bound=min(min(hitUv.x,hitUv.y),min(1.-hitUv.x,1.-hitUv.y));
      float fade=smoothstep(.012,.12,bound)*(1.-smoothstep(17.,37.,t))*(1.-smoothstep(eps,eps*2.1,error));
      float sourceFade=smoothstep(.02,.10,edge)*smoothstep(.13,.45,hi);
      vec3 hitCol=texture2D(cityColor,hitUv).rgb;
      float fresnel=pow(1.-clamp(dot(N,normalize(-p)),.0,1.),3.);
      return vec4(max(vec3(.0),min(vec3(5.),hitCol)),clamp(fade*sourceFade*spec*(.37+.59*fresnel),0.,.78));
     }
     if(over>.82)wasFront=0.;
     previous=t;
    }
    return vec4(0.);
   }
   float contact(vec3 p,vec3 N,vec2 stepDir,float metres,float px){
    vec2 uv=cityUv+stepDir*px/viewport;
    if(!insideFrame(uv))return 0.;
    vec3 delta=getAt(uv)-p;
    float len=length(delta), cosUp=dot(delta,N)/max(len,.0003);
    return (1.-smoothstep(metres*.18,metres,len))*smoothstep(.08,.65,cosUp)*smoothstep(.055,.16,len);
   }
   float localSunShadow(vec3 p,vec3 N){
    if(timeNight>.5||dot(N,viewSun)<.10||-p.z>29.)return 0.;
    float light=0.;
    for(int i=0;i<5;i++){
     float t=.12+float(i)*.18;
     vec3 q=p+N*.048+viewSun*t;
     vec2 uv=toPixel(q);if(!insideFrame(uv))break;
     float delta=viewRayError(q,uv);
     light=max(light,smoothstep(.035,.091,delta)*(1.-smoothstep(.17,.54,delta))*(1.-t*.68));
    }
    return light*(1.-weather610*.75);
   }
   void main(){
    float d=texture2D(cityDepth,cityUv).r;
    if(d>.99995||d<=0.){gl_FragColor=vec4(0.);return;}
    vec3 p=cityView(cityUv,d);if(-p.z>490.){gl_FragColor=vec4(0.);return;}
    vec3 N=viewNormal(cityUv,p);
    float angular=.41+.065*mod(floor(gl_FragCoord.x)+2.*floor(gl_FragCoord.y),4.);
    float scale=clamp(viewport.y*.79/max(1.9,-p.z),1.1,42.);
    float nearAO=0.,wideAO=0.;
    if(shadowEnabled861>.5)for(int i=0;i<8;i++){
     float a=float(i)*TAU*.125+angular;
     vec2 q=vec2(cos(a),sin(a));
     nearAO+=contact(p,N,q,.85,scale*.43);
     wideAO+=contact(p,N,q,2.90,scale*1.15);
    }
    float ao=smoothstep(.025,.48,nearAO*.083+wideAO*.075);
    float shortSun=shadowEnabled861>.5?localSunShadow(p,N):0.;
    float shadow=shadowEnabled861*clamp(.62*ao+.31*shortSun,0.,.68)*(1.-smoothstep(120.,430.,-p.z));
    float reflectivity=surfaceSpec(texture2D(cityColor,cityUv).a);
    vec4 reflected=reflectRay(p,N,reflectivity);reflected.a*=reflection610;
    if(debug610>.5){gl_FragColor=vec4(reflectivity,reflected.a,shadow,1.);return;}
    // Store reflected radiance and occlusion separately. The final pass rejects
    // samples crossing geometry edges and then composites in linear light.
    gl_FragColor=vec4(reflected.rgb*reflected.a,-shadow+reflected.a*1.28);
   }`
 });
 // Alpha can be negative in half-float. Reflection and local shadow are disjoint
 // in the resolver, based on reflection material classification, to protect edges.
 const finish=new T.ShaderMaterial({
  uniforms:{...common,light610:{value:half.texture},smallViewport:{value:new T.Vector2(1,1)},depthWeight:{value:.68},debug610:{value:0}},
  depthWrite:false,depthTest:false,toneMapped:true,vertexShader:vx,fragmentShader:read+`
   uniform sampler2D light610;
   uniform vec2 smallViewport;
   uniform float depthWeight,debug610;
   void main(){
    vec4 original=texture2D(cityColor,cityUv);
    vec3 color=original.rgb;
    float d=texture2D(cityDepth,cityUv).r;
    if(debug610>.5){
     gl_FragColor=vec4(texture2D(light610,cityUv).rgb,1.);return;
    }
    if(d<.99995&&d>0.){
     vec3 p=cityView(cityUv,d);
     float spec=surfaceSpec(original.a),sum=.00001;
     vec4 fx=vec4(.0);
     vec2 f=1./smallViewport;
     for(int i=0;i<4;i++){
      vec2 delta=vec2(mod(float(i),2.)-.5,floor(float(i)*.5)-.5);
      vec2 q=cityUv+delta*f;
      float dd=texture2D(cityDepth,q).r;
      float pd=-cityView(q,dd).z;
      float w=exp(-abs(pd+p.z)/(.045+.013*abs(p.z)));
      float qSpec=surfaceSpec(texture2D(cityColor,q).a);
      if(abs(qSpec-spec)>.12)w*=.025;
      fx+=texture2D(light610,q)*w;sum+=w;
     }
     fx/=sum;
     float ambient=max(-fx.a,.0)*depthWeight;
     color*=1.-ambient;
     if(spec>.09){
      // Keep the HDR sky cubemap and glass transmission as the miss fallback.
      float refl=clamp(fx.a/1.28,0.,.72);
      color=mix(color,color*.48+fx.rgb*.52/max(.12,refl),refl*.79);
     }
     // Soft highlight spread at subpixel scale without washing out masonry.
     vec2 pp=1./viewport;
     vec3 avg=(texture2D(cityColor,cityUv+vec2(pp.x*1.9,0.)).rgb+texture2D(cityColor,cityUv-vec2(pp.x*1.9,0.)).rgb+
      texture2D(cityColor,cityUv+vec2(0.,pp.y*1.9)).rgb+texture2D(cityColor,cityUv-vec2(0.,pp.y*1.9)).rgb)*.25;
     color+=max(avg-vec3(1.9),vec3(0.))* .029;
     // Edge-directed resolve: sub-pixel rails and lane markings no longer blink
     // between fully white and fully black as the perspective camera moves.
     const vec3 lum620=vec3(.2126,.7152,.0722);
     vec3 a620=texture2D(cityColor,cityUv+vec2(pp.x,0.)).rgb;
     vec3 b620=texture2D(cityColor,cityUv-vec2(pp.x,0.)).rgb;
     vec3 c620=texture2D(cityColor,cityUv+vec2(0.,pp.y)).rgb;
     vec3 e620=texture2D(cityColor,cityUv-vec2(0.,pp.y)).rgb;
     float x620=abs(dot(lum620,a620-b620)),y620=abs(dot(lum620,c620-e620));
     float l620=dot(lum620,original.rgb);
     float ridge620=max(abs(dot(lum620,(a620+b620)*.5)-l620),abs(dot(lum620,(c620+e620)*.5)-l620));
     float aa620=smoothstep(.06,.26,ridge620/(.18+l620))*(1.-smoothstep(.60,1.25,ridge620))*.23;
     vec3 edge620=x620>y620?(a620+b620)*.5:(c620+e620)*.5;
     color=mix(color,color+.66*(edge620-original.rgb),aa620);

    }
    gl_FragColor=vec4(max(color,vec3(0.)),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`
 });
 const scenePass=(material)=>{
  const s=new T.Scene(),c=new T.Camera(),q=new T.Mesh(new T.PlaneGeometry(2,2),material);q.frustumCulled=false;s.add(q);
  return {s,c};
 };
 contactPass={buffer,half,common,gather,finish,first:scenePass(gather),last:scenePass(finish)};
 return contactPass;
}
let march610=1, debugRender610=0,ssrBlend691=1,ssrAt691=-Infinity;
function renderPremium(){
 const p=getContactPass();if(!p)return false;
 const size=renderer.getDrawingBufferSize(new T.Vector2()),t=p.buffer;
 if(size.x!==t.width||size.y!==t.height){t.setSize(size.x,size.y);p.common.viewport.value.copy(size);}
 const ratio=mobileRender?.47:.58;
 const w=Math.max(2,Math.ceil(size.x*ratio)),h=Math.max(2,Math.ceil(size.y*ratio));
 if(p.half.width!==w||p.half.height!==h)p.half.setSize(w,h);
 p.common.inverseProjection.value.copy(camera.projectionMatrixInverse);
 p.common.projection610.value.copy(camera.projectionMatrix);
 p.gather.uniforms.viewSun.value.copy(sun.position).sub(sun.target.position).transformDirection(camera.matrixWorldInverse);
 p.gather.uniforms.timeNight.value=state.night?1:0;p.gather.uniforms.weather610.value=state.rain?1:0;p.gather.uniforms.shadowEnabled861.value=state.shadows861?1:0;
 const now691=performance.now(),dt691=Number.isFinite(ssrAt691)?T.MathUtils.clamp(now691-ssrAt691,0,100):16;ssrAt691=now691;
 const goal691=march610?(mode==='street'?1:1.-T.MathUtils.smoothstep(dist,134,181)):0;
 ssrBlend691+=(goal691-ssrBlend691)*(1-Math.exp(-dt691/125));
 p.gather.uniforms.reflection610.value=ssrBlend691;
 p.gather.uniforms.debug610.value=p.finish.uniforms.debug610.value=debugRender610;
 p.finish.uniforms.smallViewport.value.set(w,h);
 p.finish.uniforms.depthWeight.value=state.shadows861?(state.night?.53:state.rain?.65:.83):0;
 const previous=renderer.getRenderTarget();
 try {
  reflectFlag610.value=1;
  renderer.setRenderTarget(t);renderer.render(scene,camera);
  reflectFlag610.value=0;
  renderer.setRenderTarget(p.half);renderer.render(p.first.s,p.first.c);
  renderer.setRenderTarget(null);renderer.render(p.last.s,p.last.c);
 } finally {reflectFlag610.value=0;renderer.setRenderTarget(previous);}
 return true;
}

let planarTarget=null,mirrorEye=null,wetDrawAt=-Infinity;
const wetClip=new T.Plane(new T.Vector3(0,1,0),-.155);
function renderWetStreet(t){
 if(!state.rain||!contactPreference||mode!=='street'||!renderer.extensions.has('EXT_color_buffer_float')){
  rainReflection.amount.value=0;return;
 }
 if(t-wetDrawAt<(mobileRender?170:82))return;
 wetDrawAt=t;
 if(!planarTarget){
  planarTarget=new T.WebGLRenderTarget(mobileRender?256:480,mobileRender?144:270,{type:T.HalfFloatType,depthBuffer:true,
   magFilter:T.LinearFilter,minFilter:T.LinearFilter,generateMipmaps:false});
  rainReflection.image.value=planarTarget.texture;
  mirrorEye=camera.clone();
 }
 const oldTarget=renderer.getRenderTarget(),oldClip=renderer.clippingPlanes,oldShadows=renderer.shadowMap.needsUpdate,oldRain=rainLines.visible;
 const c=camera.position, dir=camera.getWorldDirection(new T.Vector3()), up=camera.up;
 mirrorEye.projectionMatrix.copy(camera.projectionMatrix);
 mirrorEye.projectionMatrixInverse.copy(camera.projectionMatrixInverse);
 mirrorEye.position.set(c.x,.28-c.y,c.z);mirrorEye.up.set(up.x,-up.y,up.z);
 mirrorEye.lookAt(c.x+dir.x,.28-c.y-dir.y,c.z+dir.z);mirrorEye.updateMatrixWorld();
 rainReflection.amount.value=0;
 rainReflection.image.value=null;
 try{
  renderer.clippingPlanes=[wetClip];
  renderer.shadowMap.needsUpdate=false;
  rainLines.visible=false;
  renderer.setRenderTarget(planarTarget);renderer.render(scene,mirrorEye);
  rainReflection.matrix.value.multiplyMatrices(mirrorEye.projectionMatrix,mirrorEye.matrixWorldInverse);
  rainReflection.amount.value=state.night?.67:.52;
 }finally{
  renderer.setRenderTarget(oldTarget);renderer.clippingPlanes=oldClip;renderer.shadowMap.needsUpdate=oldShadows;rainLines.visible=oldRain;
  rainReflection.image.value=planarTarget.texture;
 }
}

function drawCityFrame(dt){
 try{renderWetStreet(performance.now());}catch{rainReflection.amount.value=0;}
 if(contactPreference){
  try{
   if(dt>.059&&!document.hidden&&firstFrameReady&&planner.hidden&&modal.hidden)contactLimited++;else contactLimited=Math.max(0,contactLimited-1);
   if(contactLimited>38&&mobileRender){
    contactPreference=false;qualityButton.classList.remove('active');qualityButton.textContent='画質';
   }
   if(contactPreference){march610=contactLimited<12?1:0;drawFacade610(performance.now());if(renderPremium())return;}
  }catch{ renderer.setRenderTarget(null);contactPreference=false;qualityButton.classList.remove('active');qualityButton.textContent='画質'; }
 }
 facadeRef610.amount.value=0;renderer.render(scene,camera);
}

const backupButton871=document.createElement('button');backupButton871.id='backup871';backupButton871.textContent='バックアップ';$('#settingsGrid861').append(backupButton871);
backupButton871.onclick=()=>{
 showHeaderFlyout868();
 modalSec.innerHTML='<button class="close" aria-label="閉じる">×</button><h2>街のバックアップ</h2><p>端末の保存とは別に、街のデータをファイルに保存できます。iPhoneの「ファイル」に残しておけば復元できます。</p><button id="export871">データをダウンロード</button><p><label>バックアップから復元 <input type="file" id="import871" accept=".json,application/json"></label></p><small>復元は現在の街を置き換えます。</small>';
 bindModal();modal.hidden=false;
 $('#export871').onclick=()=>{
  persistView831(true);const blob=new Blob([JSON.stringify(state)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=url;a.download='machikei-day'+state.date+'-'+new Date().toISOString().slice(0,10)+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
 };
 $('#import871').onchange=async e=>{
  const file=e.target.files?.[0];if(!file)return;
  const restored=unpackCity871(await file.text());
  if(!validCity871(restored)){toast('まち景のバックアップではありません');return;}
  if(!confirm('現在の街を選んだバックアップに置き換えますか？'))return;
  resetting831=true;clearTimeout(saveTimer871);const r=await cityStore871.write(restored);
  if(r.ok){try{localStorage.removeItem(VIEW831)}catch{}location.reload();}
  else{resetting831=false;toast('復元データを保存できませんでした');}
 };
};
const economyButton871=document.createElement('button');economyButton871.id='economy871';economyButton871.title='街の進行は維持したまま、描画・影・照明の負荷を抑える';$('#settingsGrid861').append(economyButton871);
function applyEconomy871(){
 economyButton871.textContent=state.economy871?'省電力 ON':'省電力 OFF';economyButton871.classList.toggle('active',state.economy871);economyButton871.setAttribute('aria-pressed',String(state.economy871));
 renderer.setPixelRatio(pixelRatio871(devicePixelRatio,mobileRender,state.economy871));
 const size=shadowSize874(mobileRender,state.economy871);
 if(sun.shadow.mapSize.x!==size){
  sun.shadow.map?.dispose();sun.shadow.map=null;sun.shadow.mapSize.set(size,size);
  shadowDirty=true;renderer.shadowMap.needsUpdate=true;lastShadowRefresh874=-Infinity;
 }
}
economyButton871.onclick=()=>{state.economy871=!state.economy871;if(state.economy871){contactPreference=false;qualityButton.classList.remove('active');qualityButton.textContent='画質';}applyEconomy871();save();};
const qualityButton=document.createElement('button');qualityButton.id='quality';qualityButton.textContent='画質';qualityButton.title='地上のガラス反射と接地影を高精細に表示';$('#settingsGrid861').append(qualityButton);
qualityButton.onclick=()=>{
 if(!renderer.extensions.has('EXT_color_buffer_float')){toast('この端末では標準3D画質を使用します');return;}
 contactPreference=!contactPreference;contactLimited=0;if(contactPreference&&state.economy871){state.economy871=false;applyEconomy871();save();}
 qualityButton.classList.toggle('active',contactPreference);qualityButton.textContent=contactPreference?'高画質':'画質';
};
const shadowsButton861=document.createElement('button');shadowsButton861.id='shadows861';shadowsButton861.title='建物・樹木・車の影を表示／非表示';$('#settingsGrid861').append(shadowsButton861);
function applyShadows861(rebuild=false){
 const show=state.shadows861;
 renderer.shadowMap.enabled=show;renderer.shadowMap.needsUpdate=show;shadowDirty=show;
 for(const material of [shadowDecal,groundOcclusion,floorContact736,foliageContact708])material.visible=show;
 if(!show){trafficShade.count=0;trafficCast693.count=0;}
 if(rebuild){
  const materials=new Set();scene.traverse(o=>{if(o.isMesh&&(o.receiveShadow||o.castShadow))for(const m of Array.isArray(o.material)?o.material:[o.material])if(m)materials.add(m);});
  for(const m of materials)m.needsUpdate=true;
 }
 shadowsButton861.classList.toggle('active',show);shadowsButton861.textContent=show?'影':'影なし';shadowsButton861.setAttribute('aria-pressed',String(show));
}
shadowsButton861.onclick=()=>{state.shadows861=!state.shadows861;applyShadows861(true);save();};
const settingsToggle861=$('#settingsToggle861'),settingsPanel861=$('#settingsPanel861'),civicPanel868=$('#civicPanel868');
function showHeaderFlyout868(which=null){
 // Municipal controls are always direct peers of the original 市政 button.
 // Settings can extend the very same horizontal header row, not a popup.
 civicPanel868.hidden=false;
 const open=which===settingsPanel861;settingsPanel861.hidden=!open;
 settingsToggle861.classList.toggle('active',open);settingsToggle861.setAttribute('aria-expanded',String(open));
 if(open)settingsToggle861.scrollIntoView?.({block:'nearest',inline:'start'});
}
settingsToggle861.onclick=()=>showHeaderFlyout868(settingsPanel861.hidden?settingsPanel861:null);
$('#constructionToggle868').onclick=()=>{
 showHeaderFlyout868();
 if(constructionOpen868&&(selected||relocatingLot752||legacyPreview773||!planner.hidden)){
  toast('建築・撤去の操作中です。先に確定または取消してください');return;
 }
 setConstructionOpen868(!constructionOpen868);if(constructionOpen868)showCatalog();
};
for(const [id,action] of [
 ['civicResidents868',()=>renderResidents747(true)],
 ['civicFinance868',()=>renderFinance()],
 ['civicPlans868',()=>renderCivicPlans850()],
 ['civicBuildings868',()=>renderBuildingDirectory865()]
]){
 $('#'+id).onclick=()=>{showHeaderFlyout868();closeCivicPreview850();action();};
}
document.addEventListener('pointerdown',e=>{
 if(!settingsPanel861.hidden&&!$('#settingsMenu868').contains(e.target))showHeaderFlyout868();
});
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape')return;
 const open=!settingsPanel861.hidden?settingsToggle861:null;
 if(open){showHeaderFlyout868();open.focus();}
});
let pendingResize=0,canvasW=0,canvasH=0;
function resize(){pendingResize=0;const w=innerWidth,h=innerHeight;if(w===canvasW&&h===canvasH)return;
 canvasW=w;canvasH=h;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();if(!planner.hidden)drawPlan();
}
addEventListener('resize',()=>{if(!pendingResize)pendingResize=requestAnimationFrame(resize);});resize();
// Free walk mode keeps the speed and controls, but never starts behind a facade.
function streetClear661(x,z){
 const band=.34;
 for(const o of state.lots){
  const xx=x-o.x,zz=z-o.z;
  if(Math.abs(xx)>o.w/2+band||Math.abs(zz)>o.d/2+band)continue;
  if(['field','tree','park','parkingLot'].includes(o.type))continue;
  if(validLayout(o.layout,o.w,o.d)&&o.type!=='parkingGarage'){
   const {w,d,cells}=o.layout,ox=xx+w/2,oz=zz+d/2;
   for(let a=Math.max(0,Math.floor(ox-band));a<=Math.min(w-1,Math.floor(ox+band));a++)
   for(let b=Math.max(0,Math.floor(oz-band));b<=Math.min(d-1,Math.floor(oz+band));b++)
    if(cells[b*w+a]==='B')return false;
   continue;
  }
  const w=o.type==='parkingGarage'?o.w:Math.max(3,Math.min(o.w-.5,o.bw||o.w*.7));
  const d=o.type==='parkingGarage'?o.d:Math.max(3,Math.min(o.d-.5,o.bd||o.d*.69));
  if(Math.abs(xx)<w/2+band&&Math.abs(zz)<d/2+band)return false;
 }
 return cityContains850(state.city850,x,z,.4,.4);
}
function chooseStreet661(x,z,preferRoad=false){
 const candidates=[];
 for(const r of roads.values()){
  const rd=Math.hypot(x-r.x,z-r.z);
  if(rd<136)candidates.push([rd,r]);
 }
 candidates.sort((a,b)=>a[0]-b[0]);
 for(const [n,r] of candidates){
  if(n>51&&!preferRoad&&streetClear661(x,z))break;
  const positions=[], near=adjacent(r), offset=roadWidth(r)*.5-.65;
  for(const a of near){
   const d=Math.max(1,Math.hypot(a.x-r.x,a.z-r.z)),tx=(a.x-r.x)/d,tz=(a.z-r.z)/d;
   for(const k of [-1,1]){
    const p={x:r.x+tx*3.7-k*tz*offset,z:r.z+tz*3.7+k*tx*offset};
    if(streetClear661(p.x,p.z))positions.push(p);
   }
  }
  if(positions.length){positions.sort((a,b)=>Math.hypot(x-a.x,z-a.z)-Math.hypot(x-b.x,z-b.z));return positions[0];}
  if(streetClear661(r.x,r.z))return {x:r.x,z:r.z};
 }
 if(streetClear661(x,z))return {x,z};
 for(let r=2;r<=52;r+=2)for(let i=0;i<16;i++){
  const a=i*Math.PI/8,p={x:x+r*Math.cos(a),z:z+r*Math.sin(a)};
  if(streetClear661(p.x,p.z))return p;
 }
 return {x:0,z:0};
}
function walkStreet661(mx,mz){
 const n=Math.max(1,Math.hypot(mx,mz));
 const x=streetPos.x+mx/n,z=streetPos.z+mz/n;
 if(streetClear661(x,z)){streetPos.x=x;streetPos.z=z;return;}
 if(streetClear661(x,streetPos.z))streetPos.x=x;
 if(streetClear661(streetPos.x,z))streetPos.z=z;
}

function touchExplore748(){return mode==='orbit'&&!placingLot()&&!placingRoad();}
function syncMapMode748(){
 const button=$('#pan'),rotate=touchMapUI&&touchExplore748();
 button.textContent=rotate?'回転':'移動';
 button.title=rotate?'指一本を地図の移動／回転で切替':'地図を移動';
 const on=mode==='orbit'&&(rotate?touchMapRotate:moveMode);
 button.classList.toggle('active',on);button.setAttribute('aria-pressed',String(on));
}
function setMode(m){resetMapInput787();if(m==='street'&&(relocatingLot752||legacyPreview773))cancelPlacement();mode=m;moveMode=false;touchMapRotate=false;if(m==='orbit'){az=0;elev=TOP_VIEW751;}$('#orbit').classList.toggle('active',m==='orbit');$('#street').classList.toggle('active',m==='street');$('#pan').classList.remove('active');$('#streetcontrols').hidden=m!=='street';if(m==='street'){restorePlacementView();const clear=chooseStreet661(Math.round(target.x),Math.round(target.z)+5);streetPos.set(clear.x,1.8,clear.z);heading=Math.PI;elev=.78;selected=null;resetRoadDraft766();currentLayout=null;hovered=false;ghost.visible=false;showCatalog()}syncMapMode748();if(zoneMode)paintCoverage770();}
$('#orbit').onclick=()=>setMode('orbit');$('#street').onclick=()=>setMode('street');$('#pan').onclick=()=>{const fromStreet=mode==='street';if(mode!=='orbit')setMode('orbit');if(touchMapUI&&touchExplore748()){if(!fromStreet)touchMapRotate=!touchMapRotate;}else moveMode=!moveMode;syncMapMode748();if(placingRoad())syncRoadProgress();if(placingLot())updatePlacementUI()};$('#plus').onclick=()=>dist=clamp(dist*.7,18,22000);$('#minus').onclick=()=>dist=clamp(dist*1.4,18,22000);$('#home').onclick=()=>{setMode('orbit');const v=townView831(state.lots,state.roads,B);target.set(v.x,0,v.z);dist=v.dist;elev=TOP_VIEW751;az=0;persistView831(true);};$('#sun').onclick=()=>{nextDay872();};$('#rain').onclick=()=>{state.rain=!state.rain;lighting();updateUI()};function lighting(){
 const night=state.night,rain=state.rain;
 applySolarLighting861(daylightProfile861(state.minute,rain));
 weatherUniforms.dark.value=night?1:0;skyUniforms.rain.value=weatherUniforms.wet.value=rain?1:0;
 renderer.shadowMap.needsUpdate=true;
 windowmat.emissive.set(0xf2cd88);windowmat.emissiveIntensity=night?.27:0;
 glass.emissive.set(0x97aec9);glass.emissiveIntensity=night?.10:0;
 asphalt.roughness=rain?.46:.91;asphalt.envMapIntensity=rain?.78:.21;concrete.roughness=rain?.70:.88;finishGlazing();updateLamps();
 $('#rain').textContent=rain?'雨':'☀️';
}lighting();
let keys=new Set();for(let b of $$('[data-walk]')){b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);keys.add(b.dataset.walk)};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>keys.delete(b.dataset.walk)}
const canvas=$('#world'),ray=new T.Raycaster(),plane=new T.Plane(new T.Vector3(0,1,0),0),pt=new T.Vector3();function groundAt(cx,cy){let r=canvas.getBoundingClientRect();ray.setFromCamera(new T.Vector2((cx-r.left)/r.width*2-1,-((cy-r.top)/r.height)*2+1),camera);return ray.ray.intersectPlane(plane,pt)?pt.clone():null}

const pointers=new Map();let touchMoved=false,last=null,gesture=null,anchorBefore=null;
// Touch capture can outlive a view switch or an interrupted gesture on mobile.
function rollbackRoadInput787(){
 if(gesture?.kind==='roadPick766'){roadPick766=gesture.oldPick;roadPreviewKey='';}
 if(gesture?.kind==='roadDraw766'){roadEnd766=gesture.oldEnd;roadEndReady766=gesture.oldReady;roadAlign768=gesture.oldAlign;roadPreviewKey='';}
}
function resetMapInput787(){
 rollbackRoadInput787();
 const captures=[...pointers.keys()];pointers.clear();
 touchMoved=false;last=null;gesture=null;anchorBefore=null;keys.clear();
 for(const id of captures)if(canvas.hasPointerCapture(id))canvas.releasePointerCapture(id);
}
addEventListener('blur',resetMapInput787);
addEventListener('pagehide',resetMapInput787);
document.addEventListener('visibilitychange',()=>{if(document.hidden)resetMapInput787();});
function mapPoint(e){return groundAt(e.clientX,e.clientY)}
canvas.addEventListener('pointerdown',e=>{
 // A new primary touch cannot belong to the previous pinch.
 if(e.pointerType==='touch'&&e.isPrimary&&pointers.size)resetMapInput787();
 e.preventDefault();canvas.setPointerCapture(e.pointerId);
 if(!pointers.size&&e.pointerType==='touch'&&!touchMapUI){touchMapUI=true;syncMapMode748();}
 pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,ox:e.clientX,oy:e.clientY,slop:e.pointerType==='touch'?8:4});
 if(pointers.size===1){touchMoved=false;last=null;cam();const v=mapPoint(e);anchorBefore={x:hover.x,z:hover.z,visible:hovered};
  if(placingLot()&&!moveMode&&e.button!==2){
   const grabbed=v&&hovered&&Math.abs(v.x-hover.x)<=currentLayout.w/2&&Math.abs(v.z-hover.z)<=currentLayout.d/2;
   gesture={kind:'lot',dx:grabbed?hover.x-v.x:0,dz:grabbed?hover.z-v.z:0,grabbed};
  }
  else if(placingVehicleRoad766()&&!moveMode&&e.button!==2){
   if(!roadStart)gesture={kind:'roadPick766',down:v,oldPick:roadPick766};
   else if(v&&Math.hypot(v.x-(roadCurveControl830||roadStart).x,v.z-(roadCurveControl830||roadStart).z)<=Math.max(4,roadWidth(roadSettings)/2+.8)){
    gesture={kind:'roadDraw766',down:v,oldEnd:roadEnd766,oldReady:roadEndReady766,oldAlign:roadAlign768,axis:null};
   }else gesture={kind:'roadMiss766'};
  }
  else if(selected&&defs[selected]?.[6]==='road'&&!moveMode&&e.button!==2){gesture={kind:'road'};if(v){hover.copy(v);hovered=true}}
  else gesture={kind:'camera',panTouch:e.pointerType==='touch'&&touchExplore748()&&!touchMapRotate};
 }else{touchMoved=true;if(gesture?.kind==='roadPick766'){roadPick766=gesture.oldPick;roadPreviewKey='';}if(gesture?.kind==='roadDraw766'){roadEnd766=gesture.oldEnd;roadEndReady766=gesture.oldReady;roadAlign768=gesture.oldAlign;roadPreviewKey='';}if(gesture?.kind==='road'&&anchorBefore){hover.set(anchorBefore.x,0,anchorBefore.z);hovered=anchorBefore.visible;if(placingLot())updatePlacementUI()}gesture={kind:'multi'};const a=[...pointers.values()];last={d:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y),x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2};}
});
canvas.addEventListener('pointermove',e=>{
 let p=pointers.get(e.pointerId);if(!p){if(!placingLot()){const v=mapPoint(e);if(v){hover.copy(v);hovered=true}}return}
 let dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
 const firstDrag=!touchMoved&&Math.hypot(p.x-p.ox,p.y-p.oy)>(['lot','roadPick766','roadDraw766'].includes(gesture?.kind)?p.slop:4);
 if(firstDrag){touchMoved=true;if(gesture?.panTouch){dx=p.x-p.ox;dy=p.y-p.oy;}}
 if(pointers.size>=2){const a=[...pointers.values()],distance=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y),cx=(a[0].x+a[1].x)/2,cy=(a[0].y+a[1].y)/2;if(last){moveCameraGround(last.x,last.y,cx,cy,dist*last.d/Math.max(8,distance))}last={d:distance,x:cx,y:cy};gesture={kind:'multi'};return}
 if(gesture?.kind==='multi')return;
 if(gesture?.kind==='lot'){if(touchMoved){const v=mapPoint(e);if(v)dragPlacementAnchor755(v.x+gesture.dx,v.z+gesture.dz);}return}
 if(gesture?.kind==='roadDraw766'){if(touchMoved){const v=mapPoint(e);if(v){roadEndReady766=false;dragRoad766(v,gesture);}}return}
 if(gesture?.kind==='roadPick766'){if(touchMoved)pickRoadStart767(mapPoint(e));return}
 if(gesture?.kind==='roadMiss766')return;
 if(gesture?.kind==='road'){const v=mapPoint(e);if(v){hover.copy(v);hovered=true}return}
 if(touchMoved){if(mode==='street'){heading-=dx*.008;elev=clamp(elev+dy*.006,.25,1.35)}else if(gesture?.panTouch&&!moveMode){dragMap748(e.clientX-dx,e.clientY-dy,e.clientX,e.clientY);}
  else if(moveMode||e.buttons===2){moveCameraGround(e.clientX-dx,e.clientY-dy,e.clientX,e.clientY,dist)}else{az-=dx*.006;elev=TOP_VIEW751;}}
});
function moveCameraGround(x0,y0,x1,y1,newDist){
 if(mode!=='orbit'){dist=clamp(newDist,18,22000);return}
 cam();const before=groundAt(x0,y0);dist=clamp(newDist,18,22000);cam();const after=groundAt(x1,y1);
 if(before&&after){target.x=clamp(target.x+before.x-after.x,state.city850.west,state.city850.east);target.z=clamp(target.z+before.z-after.z,state.city850.north,state.city850.south);cam()}
}
function dragMap748(x0,y0,x1,y1){
 cam();
 const a=groundAt(x0,y0),b=groundAt(x1,y1),dx=x1-x0,dy=y1-y0,r=canvas.getBoundingClientRect();
 // Near the horizon a tiny movement can intersect ground kilometres away.
 // Work on a tangent plane there instead of teleporting the camera.
 if(!a||!b||Math.hypot(a.x-b.x,a.z-b.z)>dist*Math.hypot(dx,dy)/Math.max(1,r.height)*7){
  const k=2*Math.tan(camera.fov*Math.PI/360)*dist/Math.max(1,r.height);
  target.x=clamp(target.x+(-Math.cos(az)*dx-Math.sin(az)*dy)*k,state.city850.west,state.city850.east);
  target.z=clamp(target.z+( Math.sin(az)*dx-Math.cos(az)*dy)*k,state.city850.north,state.city850.south);
 }else{
  target.x=clamp(target.x+a.x-b.x,state.city850.west,state.city850.east);target.z=clamp(target.z+a.z-b.z,state.city850.north,state.city850.south);
 }
 cam();
}
function panCamera(dx,dy){let scale=dist*.0016;target.x=clamp(target.x+(-Math.cos(az)*dx-Math.sin(az)*dy)*scale,state.city850.west,state.city850.east);target.z=clamp(target.z+(Math.sin(az)*dx-Math.cos(az)*dy)*scale,state.city850.north,state.city850.south)}

canvas.addEventListener('pointerup',e=>{
 if(!pointers.has(e.pointerId))return;
 if(pointers.size===1&&gesture?.kind!=='multi'&&mode==='orbit'){
   const v=mapPoint(e);
   if(gesture?.kind==='lot'&&v){if(touchMoved)dragPlacementAnchor755(v.x+gesture.dx,v.z+gesture.dz);else if(!gesture.grabbed)setPlacementAnchor(v.x,v.z);}
   else if(gesture?.kind==='roadPick766'){
    if(!touchMoved)pickRoadStart767(gesture.down);
   }else if(gesture?.kind==='roadDraw766'){
    if(touchMoved&&v){dragRoad766(v,gesture);roadEndReady766=!!gesture.axis;roadPreviewKey='';refreshRoadPreview();}
   }else if(gesture?.kind==='roadMiss766'){if(!touchMoved)toast('黄色の始点からドラッグしてください');}
   else if(!placingLot()&&!touchMoved&&!moveMode&&v&&e.button!==2){hover.copy(v);hovered=true;place(v.x,v.z)}
 }
 pointers.delete(e.pointerId);if(!pointers.size){gesture=null;last=null;anchorBefore=null}
});
for(const ev of ['pointercancel','lostpointercapture'])canvas.addEventListener(ev,e=>{
 if(!pointers.has(e.pointerId))return;
 rollbackRoadInput787();pointers.delete(e.pointerId);
 if(!pointers.size){touchMoved=false;gesture=null;last=null;anchorBefore=null;}
});
canvas.addEventListener('contextmenu',e=>e.preventDefault());canvas.addEventListener('wheel',e=>{e.preventDefault();dist=clamp(dist*Math.exp(e.deltaY*.001),18,22000)},{passive:false});
addEventListener('keydown',e=>{if(!planner.hidden){if(e.key==='Escape')closePlanner();return}if(['INPUT','TEXTAREA'].includes(document.activeElement.tagName))return;let k={w:'up',a:'left',s:'down',d:'right',ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'}[e.key];if(k){if(placingLot()&&!moveMode&&e.key.startsWith('Arrow')){nudgePlacement(k==='left'?-1:k==='right'?1:0,k==='up'?-1:k==='down'?1:0)}else keys.add(k);e.preventDefault()}if(e.key==='Escape'){if(!planner.hidden)closePlanner();else cancelPlacement()}if(e.key==='Enter'&&planner.hidden){if(placingLot())confirmPlacement();else if(placingVehicleRoad766())roadAction766()}});addEventListener('keyup',e=>{let k={w:'up',a:'left',s:'down',d:'right',ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'}[e.key];if(k)keys.delete(k)});
const scaleLabel=document.createElement('div');scaleLabel.id='scale';scaleLabel.textContent=citySizeLabel850(state.city850)+' / '+cityArea850(state.city850)+'km²';$('#game').append(scaleLabel);
const cars=[],rimMat=mat(0x939b9f,.38,.65),headlamp=mat(0xe7e8d9,.13,.24);
// Metre-scaled fleet. Each silhouette has its own body, greenhouse and bumpers;
// materials are shared across instances and geometry is cached per shape.
const modernParts690=new Map();
const paint690=[0xf0f1ef,0xc3c9ce,0x222931,0x434c56,0x264f89,0xb52e35,0xe4d4b2,0xe3ad35,0x576a61,0xa9c5cf].map((c,j)=>{
 const m=new T.MeshPhysicalMaterial({color:c,metalness:.48,roughness:.218+j%3*.025,clearcoat:.98,clearcoatRoughness:.14,envMapIntensity:1.26});
 return reflectMaterial610(m,.68);
});
// Independent deterministic color choice, weighted toward the pearl, black
// and silver paint seen in Japanese parking lots. Never reroll on camera pan.
function fleetPaint877(i){let h=Math.imul(i+101,0x45d9f3b);h=Math.imul(h^(h>>>16),0x45d9f3b);const t=((h^(h>>>16))>>>0)%100;
 return t<29?0:t<45?1:t<61?2:t<71?3:t<80?4:t<88?5:t<92?6:t<95?7:t<98?8:9;
}
const rubber690=mat(0x222525,.95),tripTrim690=mat(0x302f30,.71,.12),chrome690=mat(0x8d979e,.32,.64),
 brake690=new T.MeshStandardMaterial({color:0x8d312c,roughness:.33,metalness:.14,emissive:0x63190f,emissiveIntensity:.27}),
 glass690=reflectMaterial610(new T.MeshPhysicalMaterial({color:0x344951,roughness:.169,clearcoat:.94,metalness:.24,envMapIntensity:1.57}),.23);
const fleet690=[
 {name:'compact-suv',L:4.43,W:1.82,H:1.66,crown:1.0,tail:.93,hood:.98,wheel:.35,axle:1.33,cabin:[-1.55,-1.23,.36,.99],type:0},
 {name:'city-hatch',L:3.94,W:1.71,H:1.48,crown:.91,tail:.82,hood:.78,wheel:.312,axle:1.20,cabin:[-1.49,-1.02,.51,1.01],type:1},
 {name:'wagon',L:4.63,W:1.80,H:1.53,crown:.89,tail:.81,hood:.85,wheel:.326,axle:1.39,cabin:[-1.71,-1.33,.50,1.14],type:2},
 {name:'utility-pickup',L:4.83,W:1.87,H:1.72,crown:1.04,tail:.86,hood:1.01,wheel:.369,axle:1.49,cabin:[-.74,-.57,.68,1.16],type:3},
 {name:'saloon',L:4.70,W:1.83,H:1.446,crown:.833,tail:.836,hood:.79,wheel:.327,axle:1.39,cabin:[-1.51,-.89,.51,1.068],type:4},
 {name:'city-van',L:4.35,W:1.79,H:1.86,crown:.965,tail:1.04,hood:.823,wheel:.326,axle:1.35,cabin:[-2.02,-1.91,.55,.94],type:5},
 {name:'kei-van',L:3.395,W:1.475,H:1.86,crown:.96,tail:.98,hood:.81,wheel:.265,axle:1.13,cabin:[-1.52,-1.43,.40,.78],type:5},
];
const brakeOn692=new T.MeshStandardMaterial({color:0xc24232,roughness:.31,metalness:.12,emissive:0xff3f25,emissiveIntensity:.85});
const tireRing690=new T.TorusGeometry(1,.305,11,35);
const ventDisc690=new T.CylinderGeometry(1,1,1,22);
function shell690(loops){
 const p=loops.flat(2),indices=[],n=loops[0].length;
 for(let j=0;j<loops.length-1;j++)for(let i=0;i<n;i++){
  const a=j*n+i,b=j*n+(i+1)%n,c=(j+1)*n+i,d=(j+1)*n+(i+1)%n;
  indices.push(a,c,b,b,c,d);
 }
 for(let i=1;i<n-1;i++){indices.push(0,i,i+1);const a=(loops.length-1)*n;indices.push(a,a+i+1,a+i);}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(indices);g.computeVertexNormals();g.computeBoundingSphere();return g;
}
function fleetShell690(s){
 if(modernParts690.has(s))return modernParts690.get(s);
 const m=s.L/2,ws=s.W/2,profile=[
  [-m,.80,s.tail-.18],[-m+.05,.89,s.tail-.13],[-m+.16,.965,s.tail-.018],
  [-m+.34,.991,s.tail+.012],[-s.axle-.22,1,s.tail+.035],[-s.axle,1.01,s.crown-.024],
  [-s.axle+.22,1,s.crown],[-.72,.973,s.crown],[.22,.981,s.crown-.004],[.56,.984,s.crown-.014],
  [s.axle-.22,1.002,s.hood+.014],[s.axle,1.012,s.hood],[s.axle+.24,1,s.hood-.04],
  [m-.29,.979,s.hood-.09],[m-.12,.947,s.hood-.14],[m-.036,.874,s.hood-.22],[m,.795,s.hood-.24],
 ];
 const lower=(z)=>{
  const at=Math.min(Math.abs(z-s.axle),Math.abs(z+s.axle)),r=s.wheel+.052;
  return at>=r?.315:Math.max(.315,s.wheel+Math.sqrt(r*r-at*at));
 };
 const body=shell690(profile.map(([z,sx,h])=>{
  const w=ws*sx,l=lower(z);
  return [[-.82,.29],[-.925,Math.min(l,.44)],[-1,l],[-1,Math.max(l+.021,h-.14)],[-.967,h-.072],[-.88,h-.020],[-.69,h],
   [-.36,h+.014],[0,h+.021],[.36,h+.014],[.69,h],[.88,h-.020],[.967,h-.072],[1,Math.max(l+.021,h-.14)],[1,l],[.925,Math.min(l,.44)],[.82,.29]]
   .map(([x,y])=>[x*w,y,z]);
 }));
 const [bt,tr,tf,bf]=s.cabin, y0=s.crown-.03;
 const cabinLevels=[[bt,0,0],[bt+.065,.04,.17],[tr-.085,.73,.91],[tr,1,1],[tr+.075,1.015,.995],[tf-.08,1.009,.983],[tf,.984,.97],[tf+.10,.93,.94],[bf-.095,.132,.20],[bf,0,0]];
 const cabin=(delta=0,upperOnly=false)=>shell690(cabinLevels.slice(upperOnly?3:0,upperOnly?8:undefined).map(([z,amt,v])=>{
  const w=ws*(.862-v*.138)+(upperOnly?.006:0),h=y0+(s.H-y0)*amt+delta;
  const low=upperOnly?h-.044:y0-.024;
  return [[-1,low],[-1,Math.max(h-.078,low+.004)],[-.934,h-.032],[-.82,h-.012],[-.61,h],[-.30,h+.014],[0,h+.02],
   [.30,h+.014],[.61,h],[.82,h-.012],[.934,h-.032],[1,Math.max(h-.078,low+.004)],[1,low]].map(([x,y])=>[x*w,y,z]);
 }));
 const out={body,cabin:cabin(0),roof:cabin(.014,true)};
 modernParts690.set(s,out);return out;
}
const cabinCloth694=mat(0x343434,.93),cabinInterior694=mat(0x363431,.83),
 cabinDashboard694=mat(0x414442,.79),cabinWheel694=mat(0x25292a,.79);
const cabinGlass694=[.78,.81,.82,.85,.77,.79].map((opacity,k)=>{
 const m=new T.MeshPhysicalMaterial({color:k===0?0x9cbac4:0x819ba4,roughness:.17+k*.019,metalness:.10,clearcoat:.93,clearcoatRoughness:.13,
 transparent:true,opacity,depthWrite:false,envMapIntensity:1.62});
 m.blending=T.CustomBlending;m.blendSrc=T.SrcAlphaFactor;m.blendDst=T.OneMinusSrcAlphaFactor;
 m.blendSrcAlpha=T.ZeroFactor;m.blendDstAlpha=T.OneFactor;
 return m;
});
const steeringRing694=new T.TorusGeometry(.098,.013,7,19);
function carInterior694(g,s,m){
 const [bt,tr,tf,bf]=s.cabin,cabinLen=bf-bt,mid=(bt+bf)*.5,hh=s.H-s.crown;
 if(cabinLen<1.35||hh<.47)return;
 const seatY=s.crown-.07,ww=s.W*.5;
 bx(g,cabinInterior694,0,seatY-.065,mid,ww*1.53,.15,cabinLen*.79,false);
 bx(g,cabinDashboard694,0,seatY+.12,bf-.26,ww*1.43,.192,.354,false);
 for(const side of [-1,1]){
  const x=side*ww*.44,z=tf-.286;
  const seat=bx(g,cabinCloth694,x,seatY+.069,z-.196,.364,.154,.407,false);
  const back=bx(g,cabinCloth694,x,seatY+hh*.34,z-.409,.359,hh*.673,.086,false);back.rotation.x=-.135;
  const head=mesh(ballGeo,cabinCloth694,g,x,seatY+hh*.74,z-.437,.103,.065,.054,false);
  if(s.type!==3)bx(g,cabinCloth694,x,seatY+hh*.27,tr+.316,.351,hh*.324,.315,false);
 }
 const steer=mesh(steeringRing694,cabinWheel694,g,ww*.46,seatY+.259,bf-.474,1,1,1,false);steer.rotation.x=.31;
 bx(g,cabinWheel694,ww*.46,seatY+.247,bf-.482,.099,.023,.040,false);
 bx(g,cabinDashboard694,0,seatY+.090,tf-.277,.149,.153,.541,false);
}

function fleetSpec877(i){return fleet690[i%12===11?6:(i*5+Math.floor(i/6)*2)%6]}
function modernFleet690(g,i){
 // Sequence uses every silhouette with independent shared materials.
 const s=fleetSpec877(i),a=fleetShell690(s),m=paint690[fleetPaint877(i)],wx=s.W*.5;
 g.userData.fleet690=s.name;g.userData.carLength692=s.L;g.userData.carWidth855=s.W;g.userData.brakeLights692=[];
 mesh(a.body,m,g,0,0,0,1,1,1,false);
 carInterior694(g,s,m);
 mesh(a.cabin,cabinGlass694[s.type],g,0,0,0,1,1,1,false);
 mesh(a.roof,m,g,0,0,0,1,1,1,false);
 const [bt,tr,tf,bf]=s.cabin,lower=s.crown-.010,cap=s.H-.060;
 for(const side of [-1,1]){
  const outer=side*wx;
  // Pillars, belt line, pulled handles, skirts and mirrors are actual shapes.
  for(const [z,ww] of [[(tr+tf)*.47,.067],[tr+.11,.073],[tf-.04,.078]]){
   const base=[outer*.861,lower+.021,z+.121],tip=[outer*.740,cap,z];
   beam(g,tripTrim690,base,tip,ww);
  }
  beam(g,chrome690,[outer*.864,lower+.005,bt+.067],[outer*.864,lower+.005,bf-.054],.020);
  for(const z of [tf-.292,Math.max(bt+.20,tr+.40)])
   bx(g,chrome690,outer*.985,lower-.105,z,.035,.035,.148,false);
  for(const z of [.12,Math.max(bt+.17,-.86)]){
   const seam=(z===.12?outer*.991:outer*.994),stop=lower-.162;
   beam(g,tripTrim690,[seam,stop,z],[seam,.422,z-.063],.010);
  }
  beam(g,chrome690,[outer*.977,lower-.151,-.87],[outer*.984,lower-.154,.56],.013);
  const mirrorZ=tf+.19;
  bx(g,tripTrim690,outer*.988,lower+.104,mirrorZ,.15,.053,.070,false);
  mesh(ballGeo,m,g,outer*1.075,lower+.112,mirrorZ+.018,.115,.071,.142,false);
  bx(g,chrome690,outer*1.081,lower+.109,mirrorZ-.104,.13,.066,.017,false);
  for(const z of [-s.axle,s.axle]){
   const t=mesh(tireRing690,rubber690,g,outer*.863,s.wheel,z,s.wheel*.772,s.wheel*.772,.36,false);t.rotation.y=Math.PI/2;
   const brake=mesh(ventDisc690,tripTrim690,g,outer*.958,s.wheel,z,s.wheel*.49,.057,s.wheel*.49,false);brake.rotation.z=Math.PI/2;
   const rim=mesh(ventDisc690,chrome690,g,outer*.999,s.wheel,z,s.wheel*.238,.029,s.wheel*.238,false);rim.rotation.z=Math.PI/2;
   for(let k=0;k<6;k++){
    const a=k*Math.PI/3,y=Math.cos(a)*s.wheel,zp=Math.sin(a)*s.wheel;
    beam(g,rimMat,[outer*1.004,s.wheel+y*.16,z+zp*.16],[outer*1.004,s.wheel+y*.57,z+zp*.57],.027);
   }
  }
  const z=s.L*.5;
  // Components sit on the outer skin; the bumper's closed front plane
  // must not occlude the headlamp, DRL or the radiator inlet.
  boxHead690(g,tripTrim690,outer*.680,s.hood-.195,z+.021,.422,.121,.077,side);
  boxHead690(g,headlamp,outer*.678,s.hood-.174,z+.058,.356,.067,.024,side);
  boxHead690(g,chrome690,outer*.711,s.hood-.214,z+.058,.288,.019,.026,side);
  boxHead690(g,brake690,outer*.785,s.hood-.202,z+.058,.105,.037,.024,side);
  boxHead690(g,tripTrim690,outer*.696,s.tail-.182,-z-.014,.424,.120,.063,-side);
  const tail=boxHead690(g,brake690,outer*.699,s.tail-.165,-z-.046,.369,.083,.024,-side);g.userData.brakeLights692.push(tail);
  bx(g,headlamp,outer*.498,s.tail-.187,-z-.059,.093,.035,.022,false);
  if(s.type===0||s.type===3){
   beam(g,tripTrim690,[outer*.71,cap+.128,tr+.21],[outer*.71,cap+.128,tf-.106],.039);
   beam(g,tripTrim690,[outer*.972,.386,-s.axle+.38],[outer*.972,.386,s.axle-.38],.075);
  }
 }
 if(s.type===5){
  for(const v of [-1,1]){
   const sign=v*wx;
   const shoulder=bx(g,m,sign*.773,1.375,-.872,.065,.628,1.872,false);
   shoulder.rotation.z=v*.114;
   bx(g,tripTrim690,sign*.825,1.147,-.733,.061,.038,1.624,false);
  }
  bx(g,m,0,1.172,-s.L*.438,wx*1.53,.284,.067,false);
  bx(g,glass690,0,1.51,-s.L*.435,wx*1.47,.344,.056,false);
  bx(g,tripTrim690,0,1.37,-s.L*.448,.029,.492,.02,false);
 }
 const z=s.L*.5;
 const mouthY=s.hood-(s.type===3?.269:.289),grilleW=wx*(s.type===3?1.08:.89);
 bx(g,tripTrim690,0,mouthY,z+.012,grilleW,.157,.092,false);
 const vents=s.type===3?5:3;
 for(let j=0;j<vents;j++)bx(g,j%2?chrome690:rimMat,0,mouthY+(j+.5-vents/2)*(.139/vents),z+.065,grilleW*.93,.014,.021,false);
 bx(g,tripTrim690,0,.393,z+.004,wx*(s.type===1?1.39:1.23),.102,.062,false);
 for(const v of [-1,1])bx(g,tripTrim690,v*wx*.72,.433,z+.011,wx*.182,.072,.045,false);
 bx(g,tripTrim690,0,s.tail-.403,-z-.013,wx*1.508,.096,.075,false);
 bx(g,offWhite,0,.466,z+.063,.304,.111,.028,false);
 bx(g,offWhite,0,.553,-z-.052,.304,.111,.032,false);
 // Low cargo recess distinguishes one body rather than rescaling a sedan.
 if(s.type===3){
  const l=1.05;
  bx(g,tripTrim690,0,s.tail+.019,-s.L*.35,wx*1.67,.032,l,false);
  for(const side of [-1,1])bx(g,m,side*wx*.879,s.tail+.080,-s.L*.35,.122,.14,l+.037,false);
  bx(g,m,0,s.tail+.046,-z+.05,wx*1.74,.16,.087,false);
 }
 if(s.type===2){
  const sunRoof=bx(g,glass690,0,s.H+.038,(tf+tr)*.31,wx*1.15,.029,(tf-tr)*.49,false);
  sunRoof.rotation.x=.015;
 }
 batch(g);return g;
}
function boxHead690(g,material,x,y,z,w,h,d,dir){
 const o=bx(g,material,x,y,z,w,h,d,false);o.rotation.y=dir*.30;return o;
}

const refinedFleet710=new Map();
const streetVehicle710={
 'city-hatch':['',1.71,1.48],
 'compact-suv':['suv-',1.82,1.66],
 'saloon':['family-sedan-',1.83,1.446],
 'wagon':['estate-car-',1.80,1.53],
 'utility-pickup':['pickup-truck-',1.87,1.72],
 'city-van':['delivery-van-',1.79,1.86]
};
function refinedVehicle710(g,slot,i){
 const key=g.userData.fleet690,dimensions=streetVehicle710[key];
 if(!dimensions)return;
 const apply=kit=>{
  if(slot.parent!==g||!g.parent)return;
  const root=kit.clone(true),isBrake=[];
  const paint=paint690[fleetPaint877(i)];
  root.traverse(o=>{
   if(!o.isMesh)return;
   o.castShadow=false;o.receiveShadow=true;
   const name=o.material?.name||'';
   if(/^paint(?:_body)?(?:[.][0-9]+)?$/.test(name))o.material=paint;
   if(/^lamp_red/.test(name)){o.material=brake690;isBrake.push(o);}
  });
  if(!isBrake.length)return;
  slot.clear();slot.add(root);slot.name='scanned-fleet-707';
  g.userData.brakeLights692=isBrake;
 };
 let asset=refinedFleet710.get(key);
 if(!asset){
  const pending=[];asset={pending,root:null,failed:false};refinedFleet710.set(key,asset);
  const path='assets/kit/street-'+dimensions[0]+'lod'+(mobileRender||key==='saloon'?2:1)+'.glb';
  const fail=()=>{asset.failed=true;pending.length=0;};
  const length=g.userData.carLength692;
  loadModel(path,r=>{
   const root=r.scene,box=new T.Box3().setFromObject(root);
   if(box.isEmpty()){fail();return;}
   const driver=new T.Group(),size=box.getSize(new T.Vector3()),center=box.getCenter(new T.Vector3());
   if(!Number.isFinite(size.z)||size.x<1.2||size.y<1.1||size.z<2.5||size.z>8){fail();return;}
   root.position.set(-center.x,-box.min.y,-center.z);
   driver.add(root);driver.scale.set(dimensions[1]*1.135/size.x,dimensions[2]/size.y,length/size.z);
   driver.updateMatrixWorld(true);asset.root=driver;
   for(const cb of pending)applyAsset(()=>cb(driver));
   pending.length=0;
  },fail);
 }
 if(asset.root)applyAsset(()=>apply(asset.root));
 else if(!asset.failed&&asset.pending.length<180)asset.pending.push(apply);
}
const streetFleet877=new StreetFleet877({scene,mobile:mobileRender,reflect:reflectMaterial610});
function car(i,addToScene=true){
 const g=new T.Group(),spec=fleetSpec877(i);
 // Once a real model is ready, don't construct and then discard dozens
 // of fallback parts for each newly spawned or recycled vehicle.
 if(!addToScene||!streetFleet877.ready(spec))modernFleet690(g,i);
 else{g.userData.fleet690=spec.name;g.userData.carLength692=spec.L;g.userData.carWidth855=spec.W;g.userData.brakeLights692=[];}

 if(addToScene){
  scene.add(g);
  const slot=new T.Group();for(const o of [...g.children])slot.add(o);
  g.add(slot);const paint=fleetPaint877(i);streetFleet877.register(g,slot,spec,paint690[paint].color,paint);
 }
 return {g,x:-116+i*13,z:2,dir:1,speed:4+i%3};
}

// Parking occupancy is now represented by visiting vehicles, not pre-placed props.
function adjacent(r){return roadNeighbours760(r).map(([other])=>other)}
function pickNext(a,prev,walk=false){
 const neighbors=adjacent(a).filter(b=>walk||canDrive(a,b)),options=neighbors.filter(r=>r!==prev),pool=options.length?options:neighbors;
 if(!pool.length)return null;
 const optionsWeight=pool.map(r=>1+.31*Math.sqrt(roadPulse660.get(key(r.x,r.z))||0));
 let n=Math.random()*optionsWeight.reduce((t,w)=>t+w,0);
 for(let i=0;i<pool.length;i++){n-=optionsWeight[i];if(n<=0)return pool[i];}
 return pool.at(-1);
}
// Select realistic camera-independent traffic starting points from occupied
// entrances, not the order in which the map stored its road segments.
let roadPulse660=new Map(),startRoutes660=[],routeDay660=-1;
const roadSpace855=trafficSpace855();
const dims855=g=>({length:g?.userData?.carLength692||4.1,width:g?.userData?.carWidth855||1.85});
const onRoad855=(id,g,p,dt=0,spawn=false,preview=null,cursor=null)=>roadSpace855.move(id,{x:p.x,z:p.z,y:p.y??.13,heading:p.heading??g.rotation.y},dims855(g),dt,spawn,preview,cursor);
function pathIntent857(id,p,dims,path,segment,travel,enabled=true){
 if(!enabled||!path||roadSpace855.holds(id))return null;
 const maneuver=maneuverPreview857(path,segment,travel,p);
 if(maneuver)return {points:maneuver,maneuver:true};
 return roadSpace855.needsPreview(id,p,dims)?{points:routePreview857(path,segment,travel,p),maneuver:false}:null;
}
function refreshYieldZones857(){
 const zones=[],decor=junctionDecor771();
 for(const r of roads.values()){
  const links=roadNeighbours760(r);if(links.length<3&&links.length!==1)continue;
  const width=Math.max(roadWidth(r),...links.map(([,e])=>e?.[3]||roadWidth(r)));
  let x=width/2+.10,z=width/2+.10;
  // Protect crosswalks even where electricity/traffic signals haven't been
  // installed. The front bumper waits at the outside edge, not on stripes.
  for(const zebra of decor.zebras.get(key(r.x,r.z))||[]){
   const far=Math.abs(zebra.at)+zebra.stripe/2+.58;
   if(zebra.along)x=Math.max(x,far);else z=Math.max(z,far);
  }
  for(const a of junctionSignals670.get(key(r.x,r.z))?.plan.approaches||[])if(a.line){
   x=Math.max(x,Math.abs(a.line.x)+.08);z=Math.max(z,Math.abs(a.line.z)+.08);
  }
  zones.push({x:r.x,z:r.z,w:x*2,d:z*2,y:.13});
 }
 roadSpace855.setZones(zones);
}
function beginTraffic855(limit,dt=0){
 const active=new Set([...cars.slice(0,limit),...townTrips.filter(t=>t.active&&t.stages[t.stage]?.part==='drive'),...workFleet777.moving()]);
 roadSpace855.retain(active,dt);
}
function updateStreetDemand660(){
 routeDay660=state.date;roadPulse660=new Map();startRoutes660=[];
 const add=(r,n)=>{const id=key(r.x,r.z);roadPulse660.set(id,(roadPulse660.get(id)||0)+n);};
 for(const a of townAccess){
  const entrance=a.walk?.road,row=lotActivity.get(a.o.id);
  if(!entrance||entrance.walkOnly||!row)continue;
  const load=Math.sqrt(Math.max(0,(row.residents||0)+(row.workers||0)*.88+(row.visitors||0)*.38));
  if(load<.1)continue;
  let level=[entrance],seen=new Set([key(entrance.x,entrance.z)]);
  for(let depth=0;depth<=3&&level.length;depth++){
   const next=[];
   for(const r of level){
    add(r,load*[1,.57,.30,.18][depth]);
    for(const n of adjacent(r))if(!seen.has(key(n.x,n.z))){seen.add(key(n.x,n.z));next.push(n);}
   }
   level=next;
  }
 }
 let total=0;
 for(const r of roads.values()){
  if(!adjacent(r).some(p=>canDrive(r,p)))continue;
  const pulse=roadPulse660.get(key(r.x,r.z))||0;
  total+=.22+Math.min(pulse,26)*.91+Math.min(pulse*.22,1)*Math.max(0,laneCount(r)-2);
  startRoutes660.push({r,total});
 }
}
function startTraffic(obj,i,walk=false){
 if(!startRoutes660.length)return false;
 if(!walk)roadSpace855.drop(obj);
 for(let attempt=0;attempt<10;attempt++){
  const u=((i*.61803398875+.319+(obj.restarts660||0)*.371391+attempt*.173205)%1);
  const value=u*startRoutes660.at(-1).total;
  let lo=0,hi=startRoutes660.length-1;
  while(lo<hi){const mid=(lo+hi)>>1;if(value>startRoutes660[mid].total)lo=mid+1;else hi=mid;}
  const r=startRoutes660[lo].r,to=pickNext(r,null,walk),t=(i*.29+.17+attempt*.41)%1;if(!to)continue;
  if(!walk){
   const p=flowingPose660(null,r,to,t,i,false,{});
   if(!onRoad855(obj,obj.g,p,0,true))continue;
   obj.g.position.set(p.x,.13,p.z);obj.g.rotation.y=p.heading;
  }
  obj.from=r;obj.to=to;obj.t=t;obj.prev660=null;obj.next855=null;obj.future857=[];obj.restarts660=(obj.restarts660||0)+1;return true;
 }
 obj.from=obj.to=null;obj.g.visible=false;return false;
}
function trafficVisible660(x,z,limit,moving=false){
 const street=mode==='street',p=street?streetPos:target;
 // At town-scale orbit zoom, moving traffic is still several pixels wide.
 // Do not hide it at a fixed 350m radius while the whole town is visible.
 const reach=moving&&!street?Math.min(1600,Math.max(limit,dist*1.15+100)):limit;
 return (street||dist<(moving?1700:900))&&Math.hypot(x-p.x,z-p.z)<Math.min(reach,street?limit:dist*1.5+120);
}
function laneOffset(r,idx,walk,to=null){
 const lw=laneWidth(r),n=laneCount(r);
 if(walk)return roadWidth(r)/2-.5;
 if(to?canDrive(r,to)&&!canDrive(to,r):r.oneWay)return (n/2-(idx%n)-.5)*lw;
 return (Math.min(Math.max(1,Math.floor(n/2)),1+idx%Math.max(1,Math.floor(n/2)))-.5)*lw;
}
function flowingPose660(previous,from,to,t,i,walk=false,out={}){
 const e=edgePair830(from,to),formerEdge=previous&&edgePair830(previous,from);
 if(splineEdge830(from,to,e)||(previous&&splineEdge830(previous,from,formerEdge))){
  const offset=laneOffset(from,i,walk,to),spline=splineEdge830(from,to,e);
  const pose=(a,b,edge,t,off)=>curvePose830(a,b,edge,t,off);
  const now=pose(from,to,e,t,offset);
  if(!previous)return Object.assign(out,now);
  const start=pose(previous,from,formerEdge,1,laneOffset(previous,i,walk,from)),natural=pose(from,to,e,0,offset);
  const end=Math.min(.76,(walk?2.5:6.9)/(edgeLength830(from,to,e)||1));
  if(t>=end||Math.hypot(start.x-natural.x,start.z-natural.z)<.05&&Math.abs(Math.sin(start.heading-natural.heading))<.05)return Object.assign(out,now);
  const z=pose(from,to,e,end,offset),u=t/end,v=1-u,h=Math.min((edgeLength830(from,to,e)||1)*end*.37,Math.max(1,Math.hypot(z.x-start.x,z.z-start.z)*.43));
  const c1={x:start.x+Math.sin(start.heading)*h,z:start.z+Math.cos(start.heading)*h},c2={x:z.x-Math.sin(z.heading)*h,z:z.z-Math.cos(z.heading)*h};
  out.x=v*v*v*start.x+3*u*v*v*c1.x+3*u*u*v*c2.x+u*u*u*z.x;out.z=v*v*v*start.z+3*u*v*v*c1.z+3*u*u*v*c2.z+u*u*u*z.z;
  const dx=v*v*(c1.x-start.x)+2*u*v*(c2.x-c1.x)+u*u*(z.x-c2.x),dz=v*v*(c1.z-start.z)+2*u*v*(c2.z-c1.z)+u*u*(z.z-c2.z);
  out.heading=Math.atan2(dx,dz);return out;
 }
 const dx=to.x-from.x,dz=to.z-from.z,L=Math.hypot(dx,dz)||1,ux=dx/L,uz=dz/L;
 const offset=laneOffset(from,i,walk,to),end=Math.min(.68,(walk?2.4:6.9)/L);
 if(!walk){
  const arcs=streetCurves768().travel781.get(directedRoad781(from,to))??[];
  let record=null,distance=Infinity;
  for(const a of arcs){
   const d=a.d+a.len*(a.inward?1-t:t);
   if(d<=a.b.h+.0001&&d<distance){record=a;distance=d;}
  }
  if(record){
   turnPose(record.b,turnTheta(record.axis,distance,record.b.h),offset,out);
   out.x+=record.r.x;out.z+=record.r.z;return out;
  }
  // The incoming and outgoing arc now meet at the same point. Do not run the
  // old general-purpose junction interpolation on the remainder of this arm.
  if(arcs.some(a=>!a.inward))previous=null;
 }
 out.x=from.x+dx*t+uz*offset;out.z=from.z+dz*t-ux*offset;out.heading=Math.atan2(dx,dz);
 if(!previous||t>=end)return out;
 const ax=from.x-previous.x,az=from.z-previous.z,n=Math.hypot(ax,az)||1,vx=ax/n,vz=az/n;
 const former=laneOffset(previous,i,walk,from);
 if(Math.abs(vx-ux)+Math.abs(vz-uz)+Math.abs(former-offset)<.02)return out;
 const x0=from.x+vz*former,z0=from.z-vx*former,le=L*end;
 const x3=from.x+ux*le+uz*offset,z3=from.z+uz*le-ux*offset;
 const handle=le*.37,x1=x0+vx*handle,z1=z0+vz*handle,x2=x3-ux*handle,z2=z3-uz*handle;
 const u=t/end,v=1-u;
 out.x=v*v*v*x0+3*u*v*v*x1+3*u*u*v*x2+u*u*u*x3;
 out.z=v*v*v*z0+3*u*v*v*z1+3*u*u*v*z2+u*u*u*z3;
 const tx=v*v*(x1-x0)+2*u*v*(x2-x1)+u*u*(x3-x2),tz=v*v*(z1-z0)+2*u*v*(z2-z1)+u*u*(z3-z2);
 if(Math.hypot(tx,tz)>.004)out.heading=Math.atan2(tx,tz);
 return out;
}
// Preserve the original number and demand of cars, but space them in their
// assigned lanes. This is for ambient flow; destination route selection is unchanged.
const trafficLanes692=new Map(), leaders692=new Map();
function length692(item){return item.g?.userData.carLength692??4.1;}
function laneGroup692(a){
 return [a.from.x,a.from.z,a.to.x,a.to.z,Math.round(laneOffset(a.from,a.idx||0,false,a.to)*16)].join('|');
}
function vehicleGap692(a,b,len,extra=0) {
 return extra+(b.t-a.t)*len-(length692(a)+length692(b))*.5;
}
function updateLaneTraffic692(list,count){
 trafficLanes692.clear();leaders692.clear();
 for(let i=0;i<count;i++){
  const a=list[i];if(!a?.from||!a.to)continue;
  const k=laneGroup692(a);let q=trafficLanes692.get(k);
  if(!q)trafficLanes692.set(k,q=[]);q.push(a);
 }
 for(const q of trafficLanes692.values()){
  q.sort((a,b)=>a.t-b.t);
  for(let i=0;i+1<q.length;i++)leaders692.set(q[i],{other:{t:q[i+1].t,g:q[i+1].g},extra:0});
  const a=q.at(-1),dx=a.to.x-a.from.x,dz=a.to.z-a.from.z,next=roads.get(key(a.to.x+dx,a.to.z+dz));
  if(!next||!canDrive(a.to,next))continue;
  const k=laneGroup692({from:a.to,to:next,idx:a.idx}),b=trafficLanes692.get(k)?.[0];
  if(b&&b.t<.65)leaders692.set(a,{other:{t:b.t,g:b.g},extra:edgeLength830(a.from,a.to,edgePair830(a.from,a.to))||Math.hypot(dx,dz),nextLength:edgeLength830(a.to,next,edgePair830(a.to,next))||Math.hypot(dx,dz)});
 }
}
function intent692(speed,gap,stopGap) {
 let max=speed;
 if(Number.isFinite(gap))max=Math.min(max,Math.max(0,(gap-1.40)/1.15));
 if(Number.isFinite(stopGap))max=Math.min(max,Math.sqrt(Math.max(0,stopGap)*6.3));
 return max;
}
function brakeVisual692(a,on){
 a.g.userData.braking877=on;
 if(a.brakes692===on)return;
 a.brakes692=on;
 for(const lamp of a.g.userData.brakeLights692||[])lamp.material=on?brakeOn692:brake690;
}
const roadPose660={x:0,z:0,heading:0};
function ambientPreview857(a,p){
 const points=[{...p,y:.13}],queue=a.future857??=[];let from=a.from,to=a.to,prev=a.prev660,start=a.t,meters=0;
 for(let edge=0;edge<7&&to&&meters<38;edge++){
  const length=edgeLength830(from,to,edgePair830(from,to))||STEP,n=Math.max(1,Math.ceil((1-start)*length/.85));
  for(let i=1;i<=n;i++){const q=flowingPose660(prev,from,to,start+(1-start)*i/n,a.idx||0,false,{});q.y=.13;meters+=Math.hypot(q.x-points.at(-1).x,q.z-points.at(-1).z);points.push(q);}
  let next=queue[edge];if(!next||!canDrive(to,next)){next=pickNext(to,from,false);queue.splice(edge);if(next)queue.push(next);}
  prev=from;from=to;to=next;start=0;
 }
 return {points,maneuver:false};
}
function moveTraffic(a,dt,walk=false){
 if(!walk&&!a.expressRoute830){
  const back=roadSpace855.stepBack(a,dt);
  if(back?.cursor?.mode==='ambient'){
   const {mode,...cursor}=back.cursor;Object.assign(a,cursor);a.v692=0;
   a.g.position.set(back.p.x,back.p.y,back.p.z);a.g.rotation.y=back.p.heading;brakeVisual692(a,true);
   a.g.visible=trafficVisible660(back.p.x,back.p.z,350,true);return;
  }
 }
 if(!walk&&a.expressRoute830){moveExpresswayVehicle830(a,dt);return;}
 if(!walk&&a.expressCooldown830>0)a.expressCooldown830-=dt;

 if(!a.from||!a.to||!roads.has(key(a.from.x,a.from.z))||!roads.has(key(a.to.x,a.to.z))||(!walk&&!canDrive(a.from,a.to))){
  if(!startTraffic(a,a.idx||0,walk)){a.g.visible=false;return;}
 }
 const prior={from:a.from,to:a.to,t:a.t,prev660:a.prev660,future857:a.future857?.slice()||[]};
 const len=edgeLength830(a.from,a.to,edgePair830(a.from,a.to))||STEP,stop=routeSignal842(a.from,a.to)?.t??1;
 if(walk)a.t+=a.speed*dt/len;
 else{
  const behind=leaders692.get(a),gap=behind?vehicleGap692(a,behind.other,len,behind.extra)+(behind.nextLength!=null?behind.other.t*(behind.nextLength-len):0):Infinity;
  const atRed=a.t<=stop+.001&&stopAtSignal670(a),stopGap=atRed?Math.max(0,(stop-a.t)*len):Infinity;
  const want=intent692(a.speed,gap,stopGap);
  a.v692??=Math.min(want,a.speed*.69);
  const delta=want-a.v692;
  a.v692+=T.MathUtils.clamp(delta,-dt*4.4,dt*1.76);
  const advance=Math.max(0,Math.min(a.v692*dt,stopGap,Number.isFinite(gap)?Math.max(0,gap-1.15):Infinity));
  if(advance<.001&&(atRed||gap<1.37)){a.v692=0;roadSpace855.markWait(a,dt);}
  brakeVisual692(a,delta<-.30||atRed&&a.v692<1.7||gap<2.0&&a.v692<1.4);
  a.t+=advance/len;
 }
 if(a.t>=1){
  if(!walk&&expressGraph830&&state.highway830.ramps.some(r=>Math.hypot(r.street.x-a.to.x,r.street.z-a.to.z)<.2)){
   const end=flowingPose660(a.prev660,a.from,a.to,1,a.idx||0,false,{});
   if(!onRoad855(a,a.g,end,dt)){Object.assign(a,prior);a.v692=0;brakeVisual692(a,true);return;}
   if(tryEnterHighway830(a)){a.g.position.set(end.x,.13,end.z);a.g.rotation.y=end.heading;return;}
   // A rejected motorway entry is still at the end of the approach.
   a.g.position.set(end.x,.13,end.z);a.g.rotation.y=end.heading;prior.t=1;
  }
  let prev=a.from;a.from=a.to;const intended=!walk?a.future857?.[0]||a.next855:null;a.to=intended&&canDrive(a.from,intended)?intended:pickNext(a.from,prev,walk);if(!walk){a.next855=a.to;a.future857=intended===a.to?a.future857?.slice(1)||[]:[];}
  if(!a.to){a.g.visible=false;a.from=null;if(!walk)roadSpace855.drop(a);return;}
  a.prev660=prev;a.t=walk?a.t%1:Math.max(0,(a.t-1)*len/(edgeLength830(a.from,a.to,edgePair830(a.from,a.to))||STEP));
 }
 const p=flowingPose660(a.prev660,a.from,a.to,a.t,a.idx||0,walk,roadPose660);
 const preview=!walk&&(a.from!==prior.from||Math.abs(a.t-prior.t)>.00001)&&roadSpace855.needsPreview(a,{...p,y:.13},dims855(a.g))?ambientPreview857(a,p):null;
 if(!walk&&!onRoad855(a,a.g,p,dt,false,preview,{mode:'ambient',from:a.from,to:a.to,t:a.t,prev660:a.prev660,future857:a.future857?.slice()||[],next855:a.next855})){const planned=a.from===prior.from?a.future857:prior.future857;Object.assign(a,prior);a.future857=planned;a.v692=0;brakeVisual692(a,true);const q=roadSpace855.pose(a);if(q){a.g.position.set(q.x,q.y,q.z);a.g.rotation.y=q.heading;a.g.visible=trafficVisible660(q.x,q.z,350,true);}return;}
 if(!walk&&a.from!==prior.from)a.next855=null;
 a.g.position.set(p.x,walk?.26:.13,p.z);a.g.rotation.y=p.heading;
 a.g.visible=trafficVisible660(p.x,p.z,350,!walk);
 if(walk)stepFigure712(a,dt,a.speed);
}
function updateStreetTraffic(dt,limit){
 if(tripWorldDirty)refreshTripWorld();
 if(routeDay660!==state.date)updateStreetDemand660();
 let newModels=0;while(cars.length<limit&&newModels++<3){const i=cars.length,c=car(i);c.idx=i;c.speed=4.8+i%4;startTraffic(c,i);cars.push(c);}
 updateLaneTraffic692(cars,Math.min(limit,cars.length));
 for(let i=0;i<cars.length;i++){if(i<limit)moveTraffic(cars[i],dt);else{cars[i].g.visible=false;cars[i].from=cars[i].to=null;cars[i].expressRoute830=null;cars[i].future857=[];roadSpace855.drop(cars[i]);}}
}
const skin=mat(0xc99b79),pants=[0x394451,0x2b3033,0x999286].map(x=>mat(x)),shirt=[0x99afb0,0x324c66,0xa66e57,0xd0b99d,0x6c806d].map(x=>mat(x));

const personLimb=new T.CylinderGeometry(.46,.35,1,9);
const personTint690=[0xb78b6d,0xd2ac88,0xa87a5e,0x956a55].map(c=>mat(c,.83));
const personHair690=[0x302b29,0x292424,0x664d3a,0x625650].map(c=>mat(c,.94));
const personWear690=[0x535f60,0x33495d,0x584a42,0x797163,0x5b6756,0x8d5c4b].map(c=>mat(c,.95));
const personSatchel690=mat(0x535347,.86);
const pedestrianKit712=new Map();
const pedestrianNames712=['casual-walker','dog-walker','hiker'];
let skeletonClone712;
function visualWalker712(p,i){
 const name=pedestrianNames712[(i*5+Math.floor(i/4))%pedestrianNames712.length];
 p.g.userData.walkerKind712=name;
 let item=pedestrianKit712.get(name);
 const use=(result)=>{
  if(!p.g.parent||p.rig712)return;
  const rig=result.clone(result.scene),mixer=new T.AnimationMixer(rig);
  const clip=mixer.clipAction(result.clip);clip.play();
  p.walkTime712=(i*.159)%result.clip.duration;
  mixer.setTime(p.walkTime712);
  rig.visible=false;
  rig.name='town-walk-'+name;
  rig.traverse(m=>{
   if(m.isMesh){m.castShadow=false;m.receiveShadow=true;m.frustumCulled=false;}
  });
  p.g.add(rig);
  p.rig712=rig;p.mixer712=mixer;
 };
 if(!item){
  item={result:null,failed:false,pending:[]};pedestrianKit712.set(name,item);
  const fail=()=>{item.failed=true;item.pending.length=0;};
  loadModel('assets/kit/town-'+name+'.glb',file=>{
   const clip=file.animations.find(a=>a.name==='walk');
   if(!clip||!file.scene){fail();return;}
   skeletonClone712??=import('./vendor/SkeletonUtils.js').then(m=>m.clone);
   skeletonClone712.then(clone=>{
    const result={scene:file.scene,clip,clone};item.result=result;
    for(const cb of item.pending)applyAsset(()=>cb(result));
    item.pending.length=0;
   }).catch(fail);
  },fail);
 }
 if(item.result)applyAsset(()=>use(item.result));
 else if(!item.failed&&item.pending.length<100)item.pending.push(use);
}
function stepFigure712(p,dt,speed){
 const frame=mode==='street'?streetPos:target;
 const full=p.rig712&&p.g.visible&&((mode==='street'||dist<155)&&Math.hypot(p.g.position.x-frame.x,p.g.position.z-frame.z)<82);
 if(p.rig712){p.rig712.visible=!!full;p.fallback712.visible=!full;}
 if(full){
  p.walkTime712+=dt*clamp(speed/1.33,.65,1.4);
  p.mixer712.setTime(p.walkTime712);
 }else{
  const stride=Math.sin(performance.now()*.009+p.idx)*.47;
  p.leg1.rotation.x=stride;p.leg2.rotation.x=-stride;
  p.arm1.rotation.x=-stride*.62;p.arm2.rotation.x=stride*.62;
 }
}
function person(i){
 const g=new T.Group(),h=1.56+(i%6)*.059,cloth=personWear690[i%6],pnt=pants[i%3],skinTone=personTint690[i%4],hair=personHair690[(i*5)%4],coat=i%4!==1;
 mesh(ballGeo,skinTone,g,0,h-.124,.010,.096,.133,.10);
 mesh(ballGeo,hair,g,0,h-.071,-.016,.105,.092,.100);
 mesh(ballGeo,skinTone,g,0,h-.124,.112,.021,.034,.025,false);
 for(const k of [-1,1])mesh(ballGeo,skinTone,g,k*.092,h-.135,.002,.019,.038,.028,false);
 mesh(cylGeo,skinTone,g,0,h-.263,0,.107,.149,.113);
 mesh(ballGeo,cloth,g,0,h*.694,0,coat?.187:.166,h*.153,.119);
 mesh(ballGeo,cloth,g,0,h*.544,-.003,.149,.121,.114);
 for(const k of [-1,1]){
  const v=bx(g,coat?pnt:cloth,k*.041,h*.737,.106,.041,.177,.019,false);
  v.rotation.z=k*.38;
 }
 if(coat&&i%3===0){
  bx(g,personSatchel690,0,h*.657,-.126,.258,.266,.128,false);
  for(const k of [-1,1])beam(g,personSatchel690,[k*.106,h*.79,-.086],[k*.119,h*.622,.105],.019);
 }
 let leg1=new T.Group(),leg2=new T.Group(),arm1=new T.Group(),arm2=new T.Group();
 for(let [sg,leg,arm] of [[-1,leg1,arm1],[1,leg2,arm2]]){
  leg.position.set(sg*.082,h*.465,0);
  mesh(personLimb,pnt,leg,0,-h*.123,0,.159,h*.245,.157);
  mesh(personLimb,pnt,leg,0,-h*.35,0,.131,h*.226,.134);
  mesh(ballGeo,frameMat,leg,0,-h*.443,.055,.083,.068,.146);g.add(leg);
  arm.position.set(sg*.178,h*.75,0);arm.rotation.z=sg*.086;
  mesh(personLimb,cloth,arm,0,-.12,0,.116,.243,.118);
  mesh(personLimb,coat?cloth:skinTone,arm,0,-.328,.012,.085,.197,.087);
  mesh(ballGeo,skinTone,arm,0,-.443,.025,.040,.062,.044);g.add(arm);
 }
 g.traverse(o=>{if(o.isMesh)o.castShadow=false;});scene.add(g);
 const fallback712=new T.Group();for(const o of [...g.children])fallback712.add(o);g.add(fallback712);
 const p={g,leg1,leg2,arm1,arm2,fallback712,idx:i+32,speed:1.1+i%4*.12};
 visualWalker712(p,i);startTraffic(p,p.idx,true);return p;
}
// Daytime farm work is a small visual simulation: it doesn't add harvests or jobs.
const farmClothes756=[mat(0x447696,.96),mat(0x9c673e,.94),mat(0x526a50,.93)];
const farmCanvas756=mat(0xd0ad6e,.97),farmBoot756=mat(0x35434a,.94),farmSkin756=mat(0xa97150,.85),farmWood756=mat(0x765433,.9);
const farmHands756=[],fieldCache756=new WeakMap();
const farmTime756={draw:0,t:0,lanes:[]};
const farmUp756=new T.Vector3(0,1,0),farmDelta756=new T.Vector3();
const farmVector756=()=>new T.Vector3();
const farmPoint756=()=>({hip:farmVector756(),knee:farmVector756(),foot:farmVector756()});
function farmLink756(m,a,b){
 m.position.copy(a).add(b).multiplyScalar(.5);
 farmDelta756.subVectors(b,a);
 m.scale.y=farmDelta756.length();m.quaternion.setFromUnitVectors(farmUp756,farmDelta756.normalize());
}
function makeFarmhand756(i){
 const g=new T.Group(),upper=new T.Group();g.add(upper);scene.add(g);g.visible=false;
 const color=i%3,shirt=farmClothes756[color],limbs=[];
 const body=mesh(ballGeo,shirt,upper,0,.22,0,.35,.51,.235,false);
 mesh(ballGeo,farmSkin756,upper,0,.585,.03,.168,.215,.174,false);
 mesh(cylGeo,farmCanvas756,upper,0,.652,.032,.40,.034,.38,false);
 mesh(cylGeo,farmCanvas756,upper,0,.697,.022,.225,.093,.214,false);
 bx(upper,farmWood756,0,.66,.032,.221,.019,.216,false);
 for(const sign of [-1,1]){
  const thigh=bx(g,farmBoot756,0,0,0,.115,1,.118,false),shin=bx(g,farmBoot756,0,0,0,.098,1,.104,false);
  const shoe=bx(g,farmBoot756,0,.05,0,.107,.095,.211,false);
  const arm=new T.Group();arm.position.set(sign*.178,.38,0);upper.add(arm);
  bx(arm,shirt,0,-.121,0,.106,.249,.111,false);bx(arm,farmSkin756,0,-.301,.016,.072,.131,.08,false);
  const hand=mesh(ballGeo,farmSkin756,arm,0,-.377,.027,.078,.095,.078,false);
  limbs.push({sign,thigh,shin,shoe,arm,p:farmPoint756(),hand});
 }
 const hoe=new T.Group();hoe.position.set(.031,-.36,.02);limbs[1].arm.add(hoe);
 bx(hoe,farmWood756,0,-.09,.39,.035,.039,1.28,false);bx(hoe,frameMat,0,-.14,.991,.22,.061,.109,false);
 const basket=new T.Group();scene.add(basket);basket.visible=false;
 bx(basket,farmWood756,0,.11,0,.38,.18,.31,false);
 for(const z of [-.16,.16])bx(basket,farmCanvas756,0,.205,z,.39,.043,.038,false);
 for(const x of [-.184,.184])bx(basket,farmCanvas756,x,.2,0,.044,.055,.335,false);
 for(let k=0;k<4;k++)mesh(ballGeo,fieldMats[0],basket,(k-1.5)*.064,.22,k%2*.085-.042,.094,.10,.088,false);
 return {g,upper,limbs,hoe,basket,body};
}
function farmRectangles756(o){
 const p=o.layout;
 if(!validLayout(p,o.w,o.d))return o.type==='field'?[{x:0,z:0,w:o.w,d:o.d}]:[];
 if(!p.cells.includes('F'))return [];
 if(!fieldCache756.has(p))fieldCache756.set(p,rectangles(p,'F').filter(r=>r.w>=2&&r.d>=3));
 return fieldCache756.get(p);
}
const farmEase756=t=>{t=clamp(t,0,1);return t*t*(3-2*t);};
function farmPose756(w,a,t,dt){
 const phase=(t+a.phase)%34,walk=phase>=10&&phase<17||phase>=27;
 const back=phase>=27,part=back?(phase-27)/7:phase>=10?(phase-10)/7:0;
 const moving=walk?farmEase756(part):0;
 const z=walk?(back?a.b+(a.a-a.b)*moving:a.a+(a.b-a.a)*moving):phase<10?a.a:a.b;
 const f=walk?0:(phase<10?phase:phase-17),effort=walk?0:farmEase756(f*2)*farmEase756((10-f)*2);
 const bend=effort*(a.hoe?.18:.48),wave=Math.sin(t*(a.hoe?3.5:4.2)+a.phase),stride=walk?Math.sin(t*9)*Math.sin(part*Math.PI):0;
 const direction=walk?(back?Math.PI:0):(phase<10?-Math.PI/2:Math.PI/2);
 if(w.slot!==a.key)w.g.rotation.y=direction;
 else w.g.rotation.y+=Math.atan2(Math.sin(direction-w.g.rotation.y),Math.cos(direction-w.g.rotation.y))*Math.min(1,dt*8);
 w.slot=a.key;w.g.position.set(a.x,.13,z);w.g.visible=true;
 const hip=.86-bend+.025*Math.abs(stride);
 w.upper.position.set(0,hip,-bend*.15);w.upper.rotation.x=bend*.86+(a.hoe?.14:.11)*wave*effort;
 for(const l of w.limbs){
  const side=l.sign;l.p.hip.set(side*.08,hip,-bend*.18);
  l.p.knee.set(side*.112,.45-bend*.30+Math.max(0,stride*side)*.05,-stride*side*.15+bend*.62);
  l.p.foot.set(side*.127,.075+Math.max(0,-stride*side)*.11,-stride*side*.32);
  farmLink756(l.thigh,l.p.hip,l.p.knee);farmLink756(l.shin,l.p.knee,l.p.foot);
  l.shoe.position.copy(l.p.foot);l.shoe.position.z+=.047;
  l.arm.rotation.x=-side*stride*.4-effort*(a.hoe?.39+.40*wave:.68+.22*wave);
  l.arm.rotation.z=side*(.11+.11*effort);
 }
 w.hoe.visible=a.hoe;w.hoe.rotation.x=walk?-.63:-.27+.38*wave*effort;
 w.basket.visible=!a.hoe;w.basket.position.set(a.x+(phase<17?.38:-.38),.145,phase<17?a.a+.42:a.b-.42);
}
function updateFarmhands756(dt){
 const enabled=firstFrameReady&&state.minute>=390&&state.minute<1080;
 const focus=mode==='street'?streetPos:target;
 farmTime756.draw-=dt;
 if(enabled&&farmTime756.draw<=0){
  farmTime756.draw=.48;
  const lanes=[],max=mobileRender?10:16;
  for(const o of state.lots){
   if(!trafficVisible660(o.x,o.z,230))continue;
   const rs=farmRectangles756(o);
   for(let k=0;k<rs.length;k++){
    const r=rs[k],area=r.w*r.d,count=Math.min(4,Math.max(1,Math.ceil(area/350))),ox=o.x-o.w/2+r.x,oz=o.z-o.d/2+r.z;
    for(let j=0;j<count;j++){
     const salt=(o.id*13+k*11+j*7)%101,half=(j+.5)/count;
     const x=ox+clamp(Math.round(r.w*half),1,Math.max(1,r.w-1));
     const a=oz+Math.max(.55,(r.d-3)*(.22+(salt%5)*.12)),b=Math.min(oz+r.d-.55,a+2.4+salt%3*.5);
     if(b-a<.55)continue;
     lanes.push({key:o.id+':'+k+':'+j,x,a,b,phase:salt*.74,hoe:(o.id+j+k)%2===0,score:Math.hypot(x-focus.x,(a+b)/2-focus.z)});
    }
   }
  }
  farmTime756.lanes=lanes.sort((a,b)=>a.score-b.score).slice(0,max);
 }
 if(!enabled){farmTime756.draw=0;farmTime756.lanes=[];}
 farmTime756.t+=dt*state.clockRate;
 const lanes=farmTime756.lanes;
 for(let i=0;i<Math.max(lanes.length,farmHands756.length);i++){
  const a=lanes[i];let w=farmHands756[i];
  if(!a){w.g.visible=w.basket.visible=false;continue;}
  if(!w)w=farmHands756[i]=makeFarmhand756(i);
  farmPose756(w,a,farmTime756.t,dt);
 }
}

// The visible-order pool may change when panning; the car's model and paint do not.
const carCache756=new Map();
let carTick756=0;
function residentStyle756(home,bay){
 let h=home>>>0;
 for(const ch of bay.id)h=(Math.imul(h,31)+ch.charCodeAt(0))>>>0;
 return 96+h%42;
}
function getResidentCar756(style){
 const stash=carCache756.get(style),obj=stash?.pop()||car(style);
 obj.style756=style;return obj;
}
function releaseResidentCar756(obj){
 obj.g.visible=false;
 if(obj.style756==null)return;
 let stash=carCache756.get(obj.style756);if(!stash)carCache756.set(obj.style756,stash=[]);
 obj.used756=++carTick756;stash.push(obj);
 const parked=[...carCache756.values()].flat();
 if(parked.length>48){
  let old=parked[0];for(const a of parked)if(a.used756<old.used756)old=a;
  const group=carCache756.get(old.style756);group.splice(group.indexOf(old),1);old.g.removeFromParent();
 }
}
const townTrips=[], reservedBays=new Set(), activityTickets=new Map(), residentCars749=[];
const workFleet777=fleetSystem({scene,key,neighbors:r=>tripNeighbors(r).filter(n=>!n.walkOnly),allowed:canDrive,
 pose:flowingPose660,signalFor:routeSignal842,signalRed:markerRed842,canMove:(v,p,heading,dt,path,segment,travel,enabled=true)=>{const q={...p,heading},d={length:4.65,width:v.kind==='police'?1.72:1.94};return roadSpace855.move(v,q,d,dt,false,pathIntent857(v,q,d,path,segment,travel,enabled),{mode:'fleet',stage:v.stage,seg:segment,travel});},backoff:(v,dt)=>roadSpace855.stepBack(v,dt),release:v=>roadSpace855.drop(v),visual:k=>fleetVisual(k,{T,mat,bx,mesh,cylGeo,batch})});
function workHud777(o){
 const u=workFleet777.counts(o.id);
 return u.total?'業務車両：待機 '+u.parked+'台 ・ 外出 '+(u.total-u.parked)+'台':'業務車両：道路から入れる駐車枠が必要';
}
function updateWorkFleet777(dt){
 const focus=mode==='street'?streetPos:target;
 workFleet777.update(dt,state.minute,focus,trafficVisible660,reservedBays,parking749.residents,mobileRender?14:22);
}

const residentOut749=new Set();
let parking749={residents:new Map(),byHome:new Map(),unserved:new Map()}, parkingDay749=-1, nextParkingDraw749=0;
let tripWorldDirty=true,townAccess=[],tripRoads=new Map(),nextTripIn=.1,tripTicketDay=-1,tripCycle=0,tripTicketsDirty856=true,tripNetworkStamp856='';
const tripDistrict864=districtCache864(),workDistrict864=districtCache864(),parkingDistance864=new Map();
function cachedParkingDistance864(from,to){
 const gate=g=>JSON.stringify([[g.road.x,g.road.z],g.curb,g.local]);
 const k=gate(from)+'>'+gate(to);if(parkingDistance864.has(k))return parkingDistance864.get(k);
 const length=routeLength(walkingRoute(from,to,tripNeighbors));
 if(parkingDistance864.size>=10000)parkingDistance864.delete(parkingDistance864.keys().next().value);
 parkingDistance864.set(k,length);return length;
}
function legacyTripLayout(o){
 let p=createLayout(o.w,o.d,'S');if(!defaultFloors[o.type])return p;
 const w=clamp(Math.round(o.bw||o.w*.7),1,p.w),d=clamp(Math.round(o.bd||o.d*.69),1,p.d);
 const x=Math.floor((p.w-w)/2),z=Math.floor((p.d-d)/2);
 return paintRect(p,{x,z},{x:x+w-1,z:z+d-1},'B');
}
function releaseResidentOrigin875(t){
 if(!t.origin||!residentOut749.delete(t.origin.id))return;
 nextParkingDraw749=0;
 const host=Number(t.origin.id.split(':')[0]);
 // A borrowed basement space is reserved until the car actually returns.
 // If the host gained residents, reconsider that space only after return.
 if(t.origin.underground&&host!==t.home856&&(parking749.unserved.get(host)||0)>0){
  parkingDay749=-1;life856Cache=null;
 }
}
function removeTrip(t){
 t.guy.g.visible=false;
 if(t.vehicle!==t.emptyVehicle756){releaseResidentCar756(t.vehicle);t.vehicle=t.emptyVehicle756;}
 if(t.bay)reservedBays.delete(t.bay.id);
 releaseResidentOrigin875(t);
 roadSpace855.drop(t);t.active=false;t.bay=null;t.origin=null;t.parked=false;
}
// Make a narrow pedestrian connection visible where the simulated walk
// already crosses an unbuilt verge. Only drawn where the actual sidewalk
// and an explicitly paved plot edge can be joined without using a lane,
// another lot, a planted plot cell, or a parking bay.
const accessVisual732=new T.Group();
accessVisual732.name='existing pedestrian approaches';scene.add(accessVisual732);
const approachSpans732=[],approachChunks864=new Map();
function refreshAccessVisual732(access){
 approachSpans732.length=0;
 const batches=new Map(),topWidth=.89;
 for(const a of access){
  const o=a.o,p=o.layout,walk=a.walk;
  if(!walk||!validLayout(p,o.w,o.d)||!walk.local.length)continue;
  if(['parking','nature'].includes(defs[o.type][6]))continue;
  const curb=walk.curb,end=walk.local[0],r=walk.road;
  const linked=roadNeighbours760(r),ns=linked.some(([a])=>a.z!==r.z),ew=linked.some(([a])=>a.x!==r.x);
  if(ns===ew)continue;
  // A route anchor may already be in the swale: tie the visual strip
  // to the last 9 cm of the actual paved sidewalk, not to that anchor.
  const aw=laneCount(r)*laneWidth(r),sw=(roadWidth(r)-aw)*.5;
  const verge=sw>=1.50?Math.min(.94,sw*.38):0;
  if(sw-verge<.43)continue;
  const edge=ns?curb.x-r.x:curb.z-r.z;
  const edgePaved=Math.sign(edge)*(aw*.5+sw-verge-.09);
  const start={x:ns?r.x+edgePaved:curb.x,z:ns?curb.z:r.z+edgePaved};
  const dx=end.x-start.x,dz=end.z-start.z,len=Math.hypot(dx,dz);
  if(len<1.12||len>8.0)continue;
  const normal=ns?dx:dz,along=ns?dz:dx;
  if(normal*edge<=0||Math.abs(normal)<1.48*Math.abs(along))continue;
  const px=-dz/len,pz=dx/len,originX=o.x-p.w*.5,originZ=o.z-p.d*.5;
  const cell=(x,z)=>{
   const u=Math.floor(x-originX),v=Math.floor(z-originZ);
   return u>=0&&v>=0&&u<p.w&&v<p.d?p.cells[v*p.w+u]:null;
  };
  if(cell(end.x,end.z)!=='S')continue;
  const neighbourLots=state.lots.filter(n=>n!==o&&Math.abs(n.x-o.x)<o.w/2+n.w/2+9&&Math.abs(n.z-o.z)<o.d/2+n.d/2+9);
  const nearRoads=[];
  for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++){
   const other=roads.get(key(r.x+STEP*x,r.z+STEP*y));
   if(other)nearRoads.push({r:other,box:roadBounds(other)});
  }
  // Test the whole oriented strip against use cells and neighboring
  // rectangles, not just spaced points which might miss a clipped corner.
  const cx=(start.x+end.x)*.5,cz=(start.z+end.z)*.5,ux=dx/len,uz=dz/len;
  const lj=len*.5,wj=topWidth*.5+.023;
  const spanX=Math.abs(ux)*lj+Math.abs(px)*wj,spanZ=Math.abs(uz)*lj+Math.abs(pz)*wj;
  const overlaps=(x,z,hw,hd)=>{
   const a=x-cx,b=z-cz;
   return Math.abs(a)<spanX+hw&&Math.abs(b)<spanZ+hd&&
    Math.abs(a*ux+b*uz)<lj+Math.abs(ux)*hw+Math.abs(uz)*hd&&
    Math.abs(a*px+b*pz)<wj+Math.abs(px)*hw+Math.abs(pz)*hd;
  };
  if(neighbourLots.some(n=>overlaps(n.x,n.z,n.w*.5,n.d*.5)))continue;
  if(nearRoads.some(q=>{
   const b=q.box;
   if(q.r.x!==r.x||q.r.z!==r.z)return overlaps(b.x,b.z,b.w*.5,b.d*.5);
   return overlaps(b.x,b.z,ns?aw*.5+.10:b.w*.5,ns?b.d*.5:aw*.5+.10);
  }))continue;
  let occupied=false;
  for(let z=Math.max(0,Math.floor(cz-spanZ-originZ));z<=Math.min(p.d-1,Math.floor(cz+spanZ-originZ))&&!occupied;z++)
   for(let x=Math.max(0,Math.floor(cx-spanX-originX));x<=Math.min(p.w-1,Math.floor(cx+spanX-originX));x++)
    if(p.cells[z*p.w+x]!=='S'&&overlaps(originX+x+.5,originZ+z+.5,.5,.5)){occupied=true;break;}
  if(occupied)continue;
  // Four metres of nothing do not need lane lines or objects. A
  // gently sloping paved surface is enough to make the link readable.
  const chun=Math.floor(start.x/72)+'|'+Math.floor(start.z/72);
  let block=batches.get(chun);
  if(!block){block={x:Math.floor(start.x/72)*72,z:Math.floor(start.z/72)*72,position:[],uv:[],indices:[]};batches.set(chun,block);}
  const i=block.position.length/3;
  for(const [side,t] of [[-.5,0],[.5,0],[.5,1],[-.5,1]]){
   block.position.push(start.x+dx*t+side*px*topWidth-block.x,t?.156:.237,start.z+dz*t+side*pz*topWidth-block.z);
   block.uv.push((side+.5)*topWidth,t*len);
  }
  block.indices.push(i,i+1,i+2,i,i+2,i+3);
  approachSpans732.push({id:o.id,start:{x:start.x,z:start.z},end:{x:end.x,z:end.z},w:topWidth,road:{x:r.x,z:r.z}});
 }
 for(const [id,old] of approachChunks864)if(!batches.has(id)){old.mesh.removeFromParent();old.mesh.geometry.dispose();approachChunks864.delete(id);}
 for(const [id,block] of batches){
  const sig=JSON.stringify([block.position,block.uv,block.indices]),old=approachChunks864.get(id);
  if(old?.sig===sig)continue;
  if(old){old.mesh.removeFromParent();old.mesh.geometry.dispose();}
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(block.position,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(block.uv,2));
  g.setIndex(block.indices);g.computeVertexNormals();g.computeBoundingSphere();
  const mesh=new T.Mesh(g,concrete);mesh.position.set(block.x,0,block.z);
  mesh.receiveShadow=true;accessVisual732.add(mesh);approachChunks864.set(id,{sig,mesh});
 }
}
// Parcel-boundary privacy walls. This is derived from the saved town and
// current routes, so there is nothing to migrate or to save separately.
const privacyFences759=new T.Group();privacyFences759.name='住宅の境界塀';scene.add(privacyFences759);
const privacyBase759=mat(0x878983,.91),privacyPanel759=mat(0x93857a,.87),privacyPillar759=mat(0x615951,.78),
 privacyCap759=mat(0xb4ae9f,.82);
const privacyHome759=o=>defs[o.type]?.[6]==='home'&&!unfinished758(o);
const privacyEdges759=o=>{
 const left=o.x-o.w/2,right=o.x+o.w/2,top=o.z-o.d/2,bottom=o.z+o.d/2;
 // axis is the constant coordinate; lo/hi run along the other axis.
 return [['x',left,top,bottom,1,0],['x',right,top,bottom,-1,1],
  ['z',top,left,right,1,2],['z',bottom,left,right,-1,3]]
   .map(([axis,line,lo,hi,inward,side])=>({axis,line,lo,hi,inward,side,o,gaps:[],walls:[]}));
};
function privacyRouteGap759(edges,a,b,radius){
 if(!a||!b)return;
 for(const e of edges){
  const cross=e.axis==='x'?'z':'x',start=a[e.axis],end=b[e.axis],v=end-start;
  if(Math.abs(v)<.0001)continue;
  const k=(e.line-start)/v;
  if(k<-.018||k>1.018)continue;
  const z=a[cross]+k*(b[cross]-a[cross]);
  if(z>=e.lo-radius&&z<=e.hi+radius)e.gaps.push([z-radius,z+radius]);
 }
}
function privacyMarks759(e,p){
 const {w,d,cells}=p;
 const n=e.axis==='x'?d:w;
 for(let i=0;i<n;){
  const mark=j=>cells[e.side===0?j*w:e.side===1?j*w+w-1:e.side===2?j:(d-1)*w+j];
  const k=mark(i);
  if(k!=='P'&&k!=='B'){i++;continue;}
  let j=i+1;while(j<n&&mark(j)===k)j++;
  if(k==='B')e.walls.push([e.lo+i,e.lo+j]);
  else e.gaps.push([e.lo+i-.14,e.lo+j+.14]);
  i=j;
 }
}
function privacyIntervals759(lines){
 const result=[], eps=.002, same=(x,y)=>Math.abs(x-y)<eps;
 for(const edges of lines.values()){
  // Break exactly at actual shared and opening endpoints. Prefer the smaller
  // lot ID on a shared section unless its building occupies the wall's cells.
  const points=new Set();
  const add=(e,a,b)=>{const lo=Math.max(a,e.lo),hi=Math.min(b,e.hi);if(hi>lo){points.add(lo);points.add(hi);}};
  for(const e of edges){
   add(e,e.lo,e.hi);
   for(const [a,b] of e.gaps)add(e,a,b);
   for(const [a,b] of e.walls)add(e,a,b);
  }
  const stops=[...points].sort((a,b)=>a-b), begin=edges.slice().sort((a,b)=>a.lo-b.lo);
  let pool=[], head=0, prev=null;
  for(let k=1;k<stops.length;k++){
   const lo=stops[k-1],hi=stops[k],mid=(lo+hi)*.5;
   if(hi-lo<eps)continue;
   while(head<begin.length&&begin[head].lo<mid)pool.push(begin[head++]);
   pool=pool.filter(e=>e.hi>mid);
   if(pool.some(e=>e.gaps.some(([l,h])=>l<mid&&h>mid)))continue;
   const pick=pool.filter(e=>!e.walls.some(([l,h])=>l<mid&&h>mid)).reduce((a,b)=>!a||b.o.id<a.o.id?b:a,null);
   if(!pick)continue;
   if(prev&&prev.owner===pick.o.id&&prev.inward===pick.inward&&same(prev.hi,lo))prev.hi=hi;
   else{
    prev={axis:pick.axis,line:pick.line,lo,hi,inward:pick.inward,owner:pick.o.id};
    result.push(prev);
   }
  }
 }
 return result.filter(v=>v.hi-v.lo>.26);
}
let privacyLastSegments759=[];const privacyChunks864=new Map();
function refreshPrivacyFences759(access){
 const lines=new Map(),byLot=new Map(access.map(v=>[v.o.id,v]));
 for(const o of state.lots){
  if(!privacyHome759(o))continue;
  const edges=privacyEdges759(o), a=byLot.get(o.id),p=o.layout;
  if(p?.cells&&p.w===o.w&&p.d===o.d)for(const e of edges)privacyMarks759(e,p);
  if(a?.walk&&a.walk.local?.length)privacyRouteGap759(edges,a.walk.curb,a.walk.local[0],.94);
  // A bay route already carries an accurately located driveway / curb.
  for(const b of a?.bays||[])privacyRouteGap759(edges,b.curb,b.local[0],1.68);
  if(o.type==='house'&&!p){
   // Older starter houses have modeled entrance paving without layout cells.
   const rot=streetFacing(o),sx=Math.round(Math.sin(rot)),sz=Math.round(Math.cos(rot));
   const face=edges.find(e=>e.axis===(sx?'x':'z')&&e.inward===-(sx||sz));
   if(face){const width=sx?o.d:o.w,cross=(sx?o.z:o.x),w=Math.min(width-.5,(sx?o.bd:o.bw)||width*.70),v=(Math.floor(artRandom(o.id*13373+6229)()*5)%2===0?1:-1);
    const center=cross+(sx?-sx:sz)*v*(w-.96)*.263;
    face.gaps.push([center-1.12,center+1.12]);
   }
  }
  for(const e of edges){
   const key=e.axis+':'+Math.round(e.line*4096);
   if(!lines.has(key))lines.set(key,[]);
   lines.get(key).push(e);
  }
 }
 const spans=privacyIntervals759(lines), chunks=new Map(), sizes=[privacyBase759,privacyPanel759,privacyCap759,privacyPillar759];
 const nearChunk=(x,z)=>Math.floor(x/96)+','+Math.floor(z/96);
 for(const s of spans){
  // Layer all long walls in short pieces for frustum culling without one
  // scene object for every fence post. There's never a second seam wall.
  const axis=s.axis==='x',v=s.line+s.inward*.14,L=s.hi-s.lo,parts=Math.max(1,Math.ceil(L/6));
  for(let i=0;i<parts;i++){
   const lo=s.lo+i*L/parts, hi=s.lo+(i+1)*L/parts, t=(lo+hi)*.5, len=hi-lo;
   const x=axis?v:t,z=axis?t:v,k=nearChunk(x,z);
   if(!chunks.has(k))chunks.set(k,[[],[],[],[]]);
   const rows=chunks.get(k),piece=(n,px,y,pz,w,h,d)=>rows[n].push([px,y,pz,w,h,d]);
   piece(0,x,.29,z,axis?.19:len,.31,axis?len:.19);
   piece(1,x,.775,z,axis?.14:len,.74,axis?len:.14);
   piece(2,x,1.18,z,axis?.20:len,.08,axis?len:.20);
   for(let j=0;j<2;j++){
    const pos=lo+len*(j*.50)+.084;
    if(pos>=hi-.071)continue;
    piece(3,axis?v:pos,.707,axis?pos:v,.176,1.025,.176);
   }
  }
 }
 const activeChunks864=new Set(),pose=new T.Object3D();
 for(const [chunk,lists] of chunks)for(let k=0;k<lists.length;k++){
  const rows=lists[k];if(!rows.length)continue;
  const id=chunk+'|'+k,sig=JSON.stringify(rows),old=privacyChunks864.get(id);activeChunks864.add(id);
  if(old?.sig===sig)continue;
  if(old){privacyFences759.remove(old.mesh);old.mesh.dispose();}
  const batch=new T.InstancedMesh(boxGeo,sizes[k],rows.length);
  batch.receiveShadow=true;batch.castShadow=k===1;
  for(let n=0;n<rows.length;n++){
   const [x,y,z,w,h,d]=rows[n];pose.position.set(x,y,z);pose.scale.set(w,h,d);pose.updateMatrix();batch.setMatrixAt(n,pose.matrix);
  }
  batch.computeBoundingSphere();privacyFences759.add(batch);privacyChunks864.set(id,{sig,mesh:batch});
 }
 for(const [id,old] of privacyChunks864)if(!activeChunks864.has(id)){privacyFences759.remove(old.mesh);old.mesh.dispose();privacyChunks864.delete(id);}
 privacyLastSegments759=spans;
 renderer.shadowMap.needsUpdate=true;
}


const deliveryMarks780=new T.Group(),deliveryStencil780=makeLabel('納 品','#463c26','#fff0a0',192),
 deliveryPaint780=new T.MeshBasicMaterial({color:0xe6b94a,toneMapped:false});
scene.add(deliveryMarks780);
function rearLoadingBay780(o,bays,roofs){
 if(!o.layout||!bays.length||!arcadeShop759(o))return null;
 let best=null;
 for(const r of roofs){
  const axis=r.axis,cross=axis==='x'?'z':'x',size=axis==='x'?'w':'d',depth=axis==='x'?'d':'w';
  const overlap=Math.min(r[axis]+WALK_STEP/2,o[axis]+o[size]/2)-Math.max(r[axis]-WALK_STEP/2,o[axis]-o[size]/2);
  const gap=Math.abs(r[cross]-o[cross])-o[depth]/2-r.span/2;
  if(overlap<1.15||gap<-.12||gap>1.08)continue;
  const back=Math.sign(o[cross]-r[cross]);
  for(const b of bays){
   if(b.underground||!b.curb||b.road?.walkOnly)continue;
   const rear=(b.pos[cross]-o[cross])*back,street=(b.curb[cross]-o[cross])*back;
   if(rear<1||street<o[depth]/2-.5)continue;
   const score=rear-gap*.25;
   if(!best||score>best.score)best={b,score};
  }
 }
 if(!best)return null;
 best.b.loading780=true;return best.b;
}
function drawLoadingMarks780(access){
 for(const m of [...deliveryMarks780.children]){m.removeFromParent();}
 for(const a of access){
  const b=a.loadingBay780;if(!b)continue;
  const g=new T.Group();g.name='arcade-loading-bay';g.userData.bay780=b.id;g.position.set(b.pos.x,b.pos.y+.078,b.pos.z);g.rotation.y=b.angle;deliveryMarks780.add(g);
  for(const x of [-1.17,1.17])
   for(const j of [-1,0,1])bx(g,deliveryPaint780,x,0,j*1.33,.095,.022,1.02,false);
  const label=new T.Mesh(entrancePlane780,deliveryStencil780);label.rotation.x=-Math.PI/2;
  label.scale.set(1.40,.68,1);label.position.y=.012;g.add(label);
 }
}
function loadingStatus780(o){
 const bay=townAccess.find(a=>a.o===o)?.loadingBay780;
 return bay?'裏の荷さばき：1枠（'+(lotParkedBays754(o.id).has(bay.id)?'納品中':'納品用')+'）':'';
}
function refreshTripWorld(){
 expressCommuteCache830.clear();tripWorldDirty=false;
 const stamp=roadStamp773(state.roads,roadEdges760())+'|'+expressRevision830+'|'+JSON.stringify([...walkNetwork759.links].map(([k,v])=>[k,[...v].sort()]).sort())+'|'+JSON.stringify(state.walkways)+'|'+JSON.stringify(walkNetwork759.connectors);
 const networkSame=tripNetworkStamp856===stamp,previousAccess=townAccess;tripNetworkStamp856=stamp;
 if(!networkSame){refreshYieldZones857();parkingDistance864.clear();
 tripRoads=new Map([...roads].map(([k,r])=>{const b=roadBounds(r);return [k,{...r,edge:roadWidth(r),parkingRoadXP760:b.x,parkingRoadZP760:b.z,parkingRoadW:b.w,parkingRoadD:b.d,parkingFaces767:parkingFaces767(r)}];}));
 for(const [k,t] of walkMap759)tripRoads.set(k,{...t,edge:WALK_STEP,walkOnly:true});
 for(const [k,n] of tripRoads)n.pedJoints759=walkNetwork759.joints.get(k);}
 const streets=[...tripRoads.values()],roofs=arcadeBays(walkMap759,state.lots,arcadeShop759);routeDay660=-1;
 const roofStamp864=JSON.stringify(roofs);tripDistrict864.update(state.lots,stamp);workDistrict864.update(state.lots,stamp);
 townAccess=state.lots.flatMap(o=>tripDistrict864.get(o.id,()=>{
  if(o.type==='tree'||o.type==='field'||unfinished758(o))return [];
  if(o.type==='parkingUnderground'){
   const dock=getUndergroundGate760(o,streets),component=dock?roadComponents.get(key(dock.r.x,dock.r.z)):null;
   return component==null?[]:[{o,component,...undergroundAccess(o,dock)}];
  }
  const component=roadConnection(o);if(component==null)return [];
  if(o.type==='themePark'){const walk=themeGateWalk(o,streets,streetFacing(o));return walk?[{o,component,walk,bays:[]}]:[];}
  const designed=validLayout(o.layout,o.w,o.d),publicSurface=o.type==='parkingLot';
  const p=designed?o.layout:publicSurface?parkingLayout(o.w,o.d):legacyTripLayout(o);
  const spots=o.type==='parkingGarage'&&designed?garageSpots(p):designed||publicSurface?parkingSpots(p):[];
  if(o.type==='parkingGarage'&&designed){
   const ground=lotAccess(o,garageGroundPlan(o,p),streets,p.garagePlan775?spots.slice(0,1):spots);
   return [{o,component,walk:ground.walk,bays:garageParking(o,p,spots,ground,garageFloors(o.floors),GARAGE_FLOOR_H)}];
  }
  const {walk,bays}=lotAccess(o,surfaceLayout875(p),streets,spots,p.bayMarks?.some(b=>Number.isInteger(b.entry760))?{blockers:parkingBlockers767(p,o.x,o.z,o)}:{});
  const proxy=entryProxy(o,p),dock=proxy?hostEntranceGate870(o,p,streets,r=>clearUnderground760(o,r)):null;
  const basementBays=hostBays(o,p,dock),loadingBay780=rearLoadingBay780(o,bays,roofs);
  const frontage=walkwayFacing759(o),visitorWalk=frontage==null?(walk||basementBays[0]?.walkGate||null):storefrontWalk783(o,p,streets,frontage,WALK_STEP);
  return [{o,component,walk:visitorWalk,bays:basementBays.length?[...bays,...basementBays]:bays,basementBays,loadingBay780}];
 },arcadeShop759(o)?roofStamp864:''));
 const workSites=townAccess.map(h=>({...h,workRetail:arcadeShop759(h.o)||['shop','petshop','restaurant','pharmacy','gameShop'].includes(h.o.type),
  workHome:defs[h.o.type][6]==='home',workPublic:h.o.type==='parkingLot'}));
 for(const o of state.lots)if(unfinished758(o)&&validLayout(o.layout,o.w,o.d)){
  const site=workDistrict864.get(o.id,()=>{
   const component=roadConnection(o);if(component==null)return null;
   const p=o.layout,spots=parkingSpots(p);if(!spots.length)return null;
   const {walk,bays}=lotAccess(o,p,streets,spots);return bays.length?{o,component,walk,bays,workActive:true}:null;
  });if(site)workSites.push(site);
 }
 reconcileTrips856(townTrips,previousAccess,townAccess,networkSame,removeTrip);
 workFleet777.rebuild(workSites,reservedBays,networkSame);
 drawLoadingMarks780(townAccess);
 refreshAccessVisual732(townAccess);
 refreshPrivacyFences759(townAccess);
 tripTicketsDirty856=true;parkingDay749=-1;nextParkingDraw749=0;
}
const tripNeighbors=r=>networkNeighbors759(r).map(k=>tripRoads.get(k)).filter(Boolean);
function syncResidentParking749(){
 if(parkingDay749===state.date)return;
 // Existing assignments persist while their cars are out. Do not assign
 // the same legal space or car to a different home at midnight mid-trip.
 const currentBays=new Map(townAccess.flatMap(a=>a.bays.map(b=>[b.id,b])));
 const stillOut=new Map([...parking749.residents].filter(([id])=>residentOut749.has(id)&&currentBays.has(id)).map(([id,a])=>[id,{...a,bay:currentBays.get(id)}]));
 parkingDay749=state.date;
 parking749=assignResidentParking(townAccess,id=>lotActivity.get(id)?.residents||0,
  cachedParkingDistance864,stillOut,reservedBays,state.lots.filter(o=>defs[o.type][6]==='home'));
 nextParkingDraw749=0;
}
function lotParkedBays754(id){
 const out=new Map(),start=id+':';
 for(const {bay:b} of parking749.residents.values())if(b.id.startsWith(start)&&!residentOut749.has(b.id))out.set(b.id,b);
 workFleet777.parked(id,out);
 for(const t of townTrips)if(t.active){
  const b=t.parked?t.bay:t.stage===0?t.origin:null;
  if(b?.id.startsWith(start))out.set(b.id,b);
 }
 return out;
}
function parkedCount749(id){return lotParkedBays754(id).size;}
function garageFloorUsage754(id){
 const counts=new Map(),parked=lotParkedBays754(id);
 for(const b of townAccess.find(a=>a.o.id===id)?.bays||[]){
  const level=b.floor||1,row=counts.get(level)||[0,0];
  row[0]+=Number(parked.has(b.id));row[1]++;counts.set(level,row);
 }
 const all=[...counts.entries()];
 return all.length>12?'利用可能：'+all.length+'階（'+all.filter(([,r])=>r[0]).length+'階に駐車中）':all.map(([n,r])=>n+'F '+r[0]+'/'+r[1]+'台').join(' ・ ');
}
function updateResidentCars749(dt){
 nextParkingDraw749-=dt;if(nextParkingDraw749>0)return;
 nextParkingDraw749=.32;
 const focus=mode==='street'?streetPos:target;
 const here=[...parking749.residents.values()].filter(a=>!a.bay.underground&&!residentOut749.has(a.bay.id)&&trafficVisible660(a.bay.pos.x,a.bay.pos.z,300));
 here.sort((a,b)=>Math.hypot(a.bay.pos.x-focus.x,a.bay.pos.z-focus.z)-Math.hypot(b.bay.pos.x-focus.x,b.bay.pos.z-focus.z));
 const count=Math.min(mode==='street'?24:28,here.length,residentCars749.length+4);
 const keep=new Map(residentCars749.map(c=>[c.key756,c]));
 const next=[];
 for(const a of here.slice(0,count)){
  const b=a.bay,key=a.home+'@'+b.id,style=residentStyle756(a.home,b);
  const c=keep.get(key)||getResidentCar756(style);keep.delete(key);c.key756=key;next.push(c);
  const o=c.g;o.position.set(b.pos.x,b.pos.y,b.pos.z);o.rotation.set(0,b.angle,0,'YXZ');o.visible=true;
 }
 for(const c of keep.values())releaseResidentCar756(c);
 residentCars749.splice(0,residentCars749.length,...next);
}
function refreshTripTickets(){
 if(tripTicketDay===state.date&&!tripTicketsDirty856)return;
 const previous=tripTicketDay===state.date?new Map(activityTickets):new Map();
 tripTicketDay=state.date;tripTicketsDirty856=false;activityTickets.clear();
 const daily=visitsForDay(state.lots.filter(o=>defs[o.type][6]!=='parking'),lotActivity,roadConnection,state.date);
 const enrolled=state.lots.some(o=>education759[o.type]&&!unfinished758(o))?citizenReport747().bySchool:{};
 for(const [id,row] of lotActivity)activityTickets.set(id,mergeTripTickets856(previous.get(id),{visit:daily[id]||0,work:row.workers,students:new Map(Object.entries(enrolled[id]?.commuters||{}).map(([home,n])=>[+home,n]))}));
}
const expressCommuteCache830=new Map();
function expressCommute830(base,origin,dest){
 if(!expressGraph830||state.highway830.ramps.length<2)return base;
 const cacheKey=[origin.id,dest.id,expressRevision830].join('|'),cached=expressCommuteCache830.get(cacheKey);if(cached)return {...base,...cached};
 const r=state.highway830.ramps.filter(r=>tripRoads.has(key(r.street.x,r.street.z)));
 const best=(from,to,ordinary)=>{
  const a=r.slice().sort((x,y)=>Math.hypot(x.street.x-from.road.x,x.street.z-from.road.z)-Math.hypot(y.street.x-from.road.x,y.street.z-from.road.z)).slice(0,2);
  const b=r.slice().sort((x,y)=>Math.hypot(x.street.x-to.road.x,x.street.z-to.road.z)-Math.hypot(y.street.x-to.road.x,y.street.z-to.road.z)).slice(0,2);
  const roads=(path)=>path.length===1?[{x:path[0].x,z:path[0].z,y:.16,speed:6,road857:true}]:sampleSignalRoad842(path,flowingPose660,routeSignal842,[0,.25,.5,.75,1],6);
  const time=pts=>pts.reduce((n,p,i)=>i?n+Math.hypot(p.x-pts[i-1].x,p.y-pts[i-1].y,p.z-pts[i-1].z)/(pts[i-1].speed||6):0,0);
  let winner=ordinary,cost=time(ordinary);
  for(const x of a){const p=expressStreetPath830(from.road,tripRoads.get(key(x.street.x,x.street.z)),tripNeighbors,canDrive);if(!p)continue;
   for(const y of b){const route=highwayRoute830(expressGraph830,x.id,y.id,0);if(!route)continue;const q=expressStreetPath830(tripRoads.get(key(y.street.x,y.street.z)),to.road,tripNeighbors,canDrive);if(!q)continue;
    const candidate=compactSignalPath842([...from.local.slice().reverse(),from.curb,...roads(p),...route.path.map(v=>({...v,y:v.y+.13,road857:true})),...roads(q),to.curb,...to.local]);
    const t=time(candidate);if(t+12<cost){winner=candidate;cost=t;}
   }
  }
  return winner;
 };
 const routes={drive:best(origin,dest,base.drive),driveBack:best(dest,origin,base.driveBack)};if(expressCommuteCache830.size>250)expressCommuteCache830.clear();expressCommuteCache830.set(cacheKey,routes);return {...base,...routes};
}
function launchTrip(t,allowLong=true,preferMotor=false){
 if(cityPhase(state.minute)==='night')return false;
 const workOpen=allowLong&&workCanDepart(state.minute);refreshTripTickets();const view=mode==='street'?streetPos:target;
 const homes=townAccess.filter(a=>a.walk&&lotActivity.get(a.o.id)?.residents>0);
 const studentsOpen=a=>{const t=education759[a.o.type];return allowLong&&t&&state.minute>=t.start&&state.minute<t.last;};
 const sites=townAccess.filter(a=>{const t=activityTickets.get(a.o.id),kind=a.o.type;return a.walk&&defs[kind][6]!=='home'&&defs[kind][6]!=='parking'&&
  (visitOpen759(kind,state.minute)&&t?.visit||workOpen&&t?.work||studentsOpen(a)&&t?.students.size);});
 if(!homes.length||!sites.length)return false;
 const near=(a,b)=>Math.hypot(a.o.x-b.o.x,a.o.z-b.o.z);
 sites.sort((a,b)=>Math.hypot(a.o.x-view.x,a.o.z-view.z)-Math.hypot(b.o.x-view.x,b.o.z-view.z));
 const start=tripCycle++%Math.min(sites.length,24);
 // A fixed nearest-eight sample starves other occupied streets whenever those
 // particular doors have no legal parking access. Rotate across more sites.
 const ordered=sites.slice(0,24),pool=ordered.slice(start).concat(ordered.slice(0,start)).slice(0,12);
 for(const dest of pool){
  const tickets=activityTickets.get(dest.o.id),canVisit=visitOpen759(dest.o.type,state.minute)&&tickets.visit;
  const purpose=studentsOpen(dest)&&tickets.students.size?'student':workOpen&&tickets.work&&(tripCycle%3!==0||!canVisit)?'work':'visit';
  const froms=homes.filter(f=>f.component===dest.component&&(purpose!=='student'||tickets.students.has(f.o.id))).sort((a,b)=>near(a,dest)-near(b,dest));
  if(!froms.length)continue;
  const shift=tripCycle%Math.min(3,froms.length);
  let from=froms[shift],path=null,bay=null,origin=null;
  const parkingOptions=parkingCandidates(townAccess,dest,reservedBays,parking749.residents).filter(b=>!b.loading780);
  if(purpose!=='student'&&parkingOptions.length&&(near(from,dest)>44||preferMotor||tripCycle%3===1)){
   const motorHomes=froms.filter(f=>parking749.byHome.get(f.o.id)?.some(v=>!residentOut749.has(v.bay.id)));
   const start=tripCycle%Math.max(1,Math.min(motorHomes.length,4));let tryRoutes=30;
   outer:for(const f of motorHomes.slice(start).concat(motorHomes.slice(0,start)).slice(0,4)){
    for(const entry of parking749.byHome.get(f.o.id).filter(v=>!residentOut749.has(v.bay.id)).slice(0,3)){
     for(const p of parkingOptions.slice(0,22)){
      if(tryRoutes--<=0)break outer;
      const r=parkedCommute(f.walk,dest.walk,entry.bay,p,tripNeighbors,canDrive,BAY_MAX_WALK,flowingPose660,routeSignal842);
      if(r){from=f;path=expressCommute830(r,entry.bay,p);bay=p;origin=entry.bay;break outer;}
     }
    }
   }
  }
  if(!path){if(preferMotor||near(from,dest)>(purpose==='student'?650:360))continue;path=tripPaths(from.walk,dest.walk,null,tripNeighbors,canDrive);}
  if(!path)continue;
  if(purpose==='student'){const n=tickets.students.get(from.o.id)||0;if(n>1)tickets.students.set(from.o.id,n-1);else tickets.students.delete(from.o.id);}
  else tickets[purpose]--;
  if(bay){reservedBays.add(bay.id);residentOut749.add(origin.id);nextParkingDraw749=0;t.vehicle=getResidentCar756(residentStyle756(from.o.id,origin));}
  const door={path:path.out,speed:1.8,part:'walk'},inside={wait:purpose==='visit'?22:63,part:'inside',workDay:purpose==='work'||purpose==='student'?state.date:null,schoolEnd:purpose==='student'?education759[dest.o.type].end:null};
  t.stages=bay?[{path:path.home,speed:1.8,part:'walk'},{path:path.drive,speed:6,part:'drive'},door,inside,{path:path.back,speed:1.8,part:'walk'},{path:path.driveBack,speed:6,part:'drive'},{path:path.home.slice().reverse(),speed:1.8,part:'walk'}]:[door,{...inside,wait:purpose==='visit'?6:13},{path:path.back,speed:1.8,part:'walk'}];
  Object.assign(t,{active:true,bay,origin,home856:from.o.id,destination:dest.o.id,purpose,stage:0,segment:0,travel:0,parked:false,parkingAngle:bay?.angle||0,x:0,z:0});return true;
 }
 return false;
}
function makeTownTrip(i){
 const guy=person(40+i),vehicle={g:new T.Group()};guy.g.visible=vehicle.g.visible=false;
 return {guy,vehicle,emptyVehicle756:vehicle,active:false,bay:null};
}
function advanceTrip(t,dt){
 const step=t.stages[t.stage];if(!step){removeTrip(t);return;}
 const car=t.vehicle.g,guy=t.guy.g;
 if(step.part==='drive'){
  t.parked=false;
  const back=roadSpace855.stepBack(t,dt);
  if(back?.cursor?.mode==='trip'&&back.cursor.stage===t.stage){
   t.segment=back.cursor.segment;t.travel=back.cursor.travel;car.position.set(back.p.x,back.p.y,back.p.z);car.rotation.set(0,back.p.heading,0,'YXZ');
   car.visible=back.p.y>=-.3&&trafficVisible660(back.p.x,back.p.z,360,true);guy.visible=false;return;
  }
 }
 if(t.origin&&t.stage===0){
  car.position.set(t.origin.pos.x,t.origin.pos.y,t.origin.pos.z);car.rotation.set(0,t.origin.angle,0,'YXZ');
 }
 if(t.origin&&t.stage===6)releaseResidentOrigin875(t);
 if(t.bay&&t.stage>=2&&t.stage<=4){t.parked=true;car.position.set(t.bay.pos.x,t.bay.pos.y,t.bay.pos.z);car.rotation.set(0,t.bay.angle||0,0,'YXZ');}
 const visible=(x,z)=>trafficVisible660(x,z,360,step.part==='drive');
 const drivePoint=(p,heading,pitch=0,travel=t.travel,enabled=true)=>{
  const q={...p,heading},preview=pathIntent857(t,q,dims855(car),step.path,t.segment,travel,enabled);
  if(!onRoad855(t,car,q,dt,false,preview,{mode:'trip',stage:t.stage,segment:t.segment,travel})){
   const q=roadSpace855.pose(t);if(q){car.position.set(q.x,q.y,q.z);car.rotation.set(0,q.heading,0,'YXZ');car.visible=q.y>=-.30&&visible(q.x,q.z);}else car.visible=false;
   return false;
  }
  car.position.set(p.x,p.y,p.z);car.rotation.set(pitch,heading,0,'YXZ');car.visible=p.y>=-.30&&visible(p.x,p.z);return true;
 };
 car.visible=car.position.y>=-.30&&(t.parked||!!t.origin&&t.stage===0)&&visible(car.position.x,car.position.z);
 guy.visible=false;
 const next=()=>{
  if(step.part==='drive')t.parkingAngle=car.rotation.y;
  const arrivals=state.arrivals??={};
  if(t.bay&&t.stage===1){const id=t.bay.id.split(':')[0];if(+id!==t.destination)arrivals[id]=(arrivals[id]||0)+1;}
  if(t.purpose==='visit'&&t.stages[t.stage+1]?.part==='inside')arrivals[t.destination]=(arrivals[t.destination]||0)+1;
  t.stage++;t.segment=0;t.travel=0;
 };
 if(step.wait){if(step.workDay!=null){if(step.schoolEnd!=null?(state.date>step.workDay||state.minute>=step.schoolEnd):workCanLeave(state.minute,step.workDay,state.date))next();}else{t.travel+=dt;if(t.travel>=step.wait)next();}return;}
 let remainingTime=dt;
 while(remainingTime>=0){
  const a=step.path[t.segment],b=step.path[t.segment+1];if(!a||!b){
   if(a){
    if(step.part==='drive'){if(!drivePoint(a,car.rotation.y))return;roadSpace855.drop(t);}
    else guy.position.set(a.x,a.y,a.z);
   }
   next();return;
  }
  const heading=Math.atan2(b.x-a.x,b.z-a.z),pitch=-Math.atan2(b.y-a.y,Math.hypot(b.x-a.x,b.z-a.z));
  if(step.part==='drive'&&a.signal842&&t.travel<.00001&&markerRed842(a.signal842)){if(drivePoint(a,heading,pitch,0,false))roadSpace855.markWait(t,dt);return;}
  const len=Math.hypot(b.x-a.x,b.y-a.y,b.z-a.z);
  const speed=a.speed||step.speed,remaining=remainingTime*speed;
  if(t.travel+remaining>=len){
   if(step.part==='drive'&&!drivePoint(b,heading,pitch,len))return;
   remainingTime-=(len-t.travel)/speed;t.segment++;t.travel=0;continue;
  }
  const nextTravel=t.travel+remaining,k=nextTravel/len,obj=step.part==='drive'?car:guy;
  const p={x:a.x+(b.x-a.x)*k,y:a.y+(b.y-a.y)*k,z:a.z+(b.z-a.z)*k};
  if(step.part==='drive'&&!drivePoint(p,heading,pitch,nextTravel))return;
  t.travel=nextTravel;
  if(step.part!=='drive')obj.position.set(p.x,p.y,p.z);
  obj.visible=obj.position.y>=-.30&&visible(obj.position.x,obj.position.z);
  if(obj===guy){
   const off=Math.atan2(Math.sin(heading-obj.rotation.y),Math.cos(heading-obj.rotation.y));
   obj.rotation.y+=off*(1.-Math.exp(-dt*15));
   stepFigure712(t.guy,dt,step.speed);
  }else obj.rotation.set(-Math.atan2(b.y-a.y,Math.hypot(b.x-a.x,b.z-a.z)),heading,0,'YXZ');
  return;
 }
}
let garageHudTime754=0;
function showTownTrips(dt,budget){
 if(tripWorldDirty)refreshTripWorld();
 if(firstFrameReady)syncResidentParking749();
 nextTripIn-=dt;
 if(nextTripIn<=0){
  const {active,allowLong,preferMotor}=tripCapacity856(townTrips,budget.trips);
  let free=townTrips.find(t=>!t.active);
  if(!free&&active<budget.trips){free=makeTownTrip(townTrips.length);townTrips.push(free);}
  nextTripIn=active<budget.trips&&free&&((preferMotor&&launchTrip(free,allowLong,true))||launchTrip(free,allowLong,false))?budget.interval:2.8;
 }
 for(const t of townTrips)if(t.active)advanceTrip(t,dt);
 garageHudTime754-=dt;
 if(inspectedLot&&garageHudTime754<=0){
  garageHudTime754=.32;
  const count=$('#parkedNow'),floors=$('#garageUsage');
  if(count)count.textContent=parkedCount749(inspectedLot.id);
  if(floors)floors.textContent=garageFloorUsage754(inspectedLot.id);
  const hv=$('#workHud777');if(hv)hv.textContent=workHud777(inspectedLot);
  const load=$('#shopLoading780');if(load)load.textContent=loadingStatus780(inspectedLot);
  const underground=$('#hostBasement778');if(underground&&inspectedLot.layout?.basement778)underground.innerHTML=hostBasementSummary778(inspectedLot);
 }
}
// A single instanced contact-shadow pass grounds moving people and cars.
// Soft rectilinear tyre/body shadows stay underneath the car while driving.
// The contact component is independent of the sun. A cheap second, more
// diffuse component follows the actual direction of the sunlight for every
// car, rather than forcing the large city shadow map to redraw every frame.
function groundMask693(isCast){
 const c=document.createElement('canvas');c.width=72;c.height=112;
 const ctx=c.getContext('2d'),img=ctx.createImageData(c.width,c.height);
 const [w,h]=[c.width,c.height];
 function rounded(x,z,a,b,r){
  const u=Math.abs(x)-a+r,v=Math.abs(z)-b+r;
  return Math.sqrt(Math.max(u,0)**2+Math.max(v,0)**2)+Math.min(Math.max(u,v),0)-r;
 }
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
  const x=(i+.5-w*.5)/w,z=(j+.5-h*.5)/h,k=(j*w+i)*4;
  let shape=1-T.MathUtils.smoothstep(rounded(x,z,isCast?.263:.319,isCast?.314:.382,isCast?.125:.110),isCast?-.085:-.032,isCast?.111:.129);
  if(!isCast){
   const wheel=Math.exp(-(((Math.abs(x)-.280)/.095)**2+((Math.abs(z)-.264)/.104)**2));
   shape=Math.max(wheel*.95,shape*.87);
  }
  img.data[k]=255;img.data[k+1]=255;img.data[k+2]=255;img.data[k+3]=Math.round(shape*255);
 }
 ctx.putImageData(img,0,0);return new T.CanvasTexture(c);
}
const trafficShadeGeometry=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2);
const trafficShadeMaterial=new T.MeshBasicMaterial({map:groundMask693(false),color:0x241e1a,transparent:true,opacity:.58,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
const trafficCastMaterial693=new T.MeshBasicMaterial({map:groundMask693(true),color:0x232730,transparent:true,opacity:.23,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
// Preserve the material-class alpha used by the HDR reflection buffer;
 // the decal changes radiance, not the asphalt's material classification.
for(const m of [trafficShadeMaterial,trafficCastMaterial693]){
 m.blending=T.CustomBlending;m.blendSrc=T.SrcAlphaFactor;m.blendDst=T.OneMinusSrcAlphaFactor;
 m.blendSrcAlpha=T.ZeroFactor;m.blendDstAlpha=T.OneFactor;
}
const trafficShade=new T.InstancedMesh(trafficShadeGeometry,trafficShadeMaterial,82),shadePose=new T.Object3D(),
 trafficCast693=new T.InstancedMesh(trafficShadeGeometry,trafficCastMaterial693,58);
for(const m of [trafficShade,trafficCast693]){m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.frustumCulled=false;m.count=0;scene.add(m);}
trafficShade.renderOrder=12;trafficCast693.renderOrder=11;
function updateTrafficShade(){
 if(!state.shadows861){trafficShade.count=0;trafficCast693.count=0;return;}
 let n=0,k=0;
 const depth=mode==='street'||dist<480;
 const sunH=Math.max(30,Math.abs(sun.position.y-sun.target.position.y));
 const xoff=T.MathUtils.clamp((sun.target.position.x-sun.position.x)/sunH*.77,-1.52,1.52),
  zoff=T.MathUtils.clamp((sun.target.position.z-sun.position.z)/sunH*.77,-1.52,1.52);
 const useCast=!state.night&&!state.rain;
 if(depth){
  const write=(obj,w,d,person=false)=>{
   if(!obj.visible||n>=82)return;
   const {x,y,z}=obj.position,close=person?y+.019:Math.max(y+.024,.196);
   shadePose.position.set(x,close,z);shadePose.rotation.y=obj.rotation.y;
   shadePose.scale.set(w,1,d);shadePose.updateMatrix();trafficShade.setMatrixAt(n++,shadePose.matrix);
   if(!person&&useCast&&k<58){
    shadePose.position.set(x+xoff,close-.003,z+zoff);
    shadePose.scale.set(w*1.09,1,d*1.11);shadePose.updateMatrix();trafficCast693.setMatrixAt(k++,shadePose.matrix);
   }
  };
  for(const c of cars)write(c.g,c.g.userData.fleet690?2.57:2.43,(c.g.userData.carLength692||4.1)*1.18);
  for(const t of townTrips)if(t.active){write(t.guy.g,.84,.80,true);write(t.vehicle.g,2.52,(t.vehicle.g.userData.carLength692||4.1)*1.18);}
  for(const c of residentCars749)write(c.g,2.52,(c.g.userData.carLength692||4.1)*1.18);
  for(const w of farmHands756)write(w.g,.73,.72,true);
 }
 trafficShade.count=n;if(n)trafficShade.instanceMatrix.needsUpdate=true;
 trafficCast693.count=k;if(k)trafficCast693.instanceMatrix.needsUpdate=true;
}
const animals=[],furMats=[mat(0x8a795c),mat(0x69615a),mat(0xc3ab81)],birdMat=mat(0x393d3a);for(let i=0;i<10;i++){let g=new T.Group(),cat=i<5,sc=cat?.35:1.15,m=furMats[i%3];mesh(ballGeo,m,g,0,sc*.65,0,sc*.38,sc*.35,sc*.75);mesh(ballGeo,m,g,0,sc*.93,sc*.64,sc*.27,sc*.32,sc*.30);for(let a of [-1,1])for(let b of [-1,1])bx(g,m,a*sc*.22,sc*.31,b*sc*.42,sc*.13,sc*.62,sc*.13);bx(g,m,0,sc*.72,-sc*.83,.10,.12,sc*.55);g.traverse(o=>{if(o.isMesh)o.castShadow=false;});scene.add(g);let x=cat?(i*21-60):-195-(i-5)*17,z=cat?30+i*7:60+Math.sin(i)*80;animals.push({g,x,z,cat,phase:i*2.5})}
const birds=[];for(let i=0;i<13;i++){let g=new T.Group();mesh(ballGeo,birdMat,g,0,0,0,.10,.12,.25);let left=bx(g,birdMat,-.24,0,0,.45,.03,.20),right=bx(g,birdMat,.24,0,0,.45,.03,.20);g.traverse(o=>{if(o.isMesh)o.castShadow=false;});scene.add(g);birds.push({g,left,right,i})}
let rainG=new T.BufferGeometry(),rainArr=new Float32Array(900*2*3);rainG.setAttribute('position',new T.BufferAttribute(rainArr,3));let rainLines=new T.LineSegments(rainG,new T.LineBasicMaterial({color:0xc5ddea,transparent:true,opacity:.45}));scene.add(rainLines);
let dayTime=state.minute/16,frame=0,clockShown751=Math.floor(state.minute),clockSave751=0;
const pacer871=framePacer871(),viewGate874=visualGate874();let animation871=0,lampsAt871=0,trafficHudAt871=0,scaleAt871=0,civicAt874=0,viewDt874=0;
function scheduleFrame871(){if(!animation871&&!document.hidden)animation871=requestAnimationFrame(animate);}
function hideRender871(){if(animation871)cancelAnimationFrame(animation871);animation871=0;pacer871.reset();viewGate874.reset();viewDt874=0;civicAt874=0;}
document.addEventListener('visibilitychange',()=>{if(document.hidden)hideRender871();else scheduleFrame871();});
addEventListener('pagehide',hideRender871);addEventListener('pageshow',scheduleFrame871);
function animate(t){
 animation871=0;if(document.hidden){pacer871.reset();return;}scheduleFrame871();
 const moving=motionRecent(t)||keys.size>0||pointers.size>0;
 const fps=frameRate871({mobile:mobileRender,economy:state.economy871,moving,covered:!planner.hidden||!modal.hidden,premium:contactPreference});
 const dt=pacer871.take(t,fps);if(dt===null)return;
 if(firstFrameReady&&!document.hidden&&state.clockRate){
  const next=advanceClock(state.minute,dt,state.clockRate);state.minute=next.minute;dayTime=state.minute/16;
  for(let i=0;i<next.days;i++)tickDay();
  if(Math.floor(state.minute)!==clockShown751){clockShown751=Math.floor(state.minute);refreshClock751();}
  clockSave751+=dt;if(clockSave751>8){clockSave751=0;save();}
 }else dayTime=state.minute/16;
 if(mode==='street'&&keys.size){let mx=0,mz=0;if(keys.has('up')){mx+=Math.sin(heading);mz+=Math.cos(heading)}if(keys.has('down')){mx-=Math.sin(heading);mz-=Math.cos(heading)}if(keys.has('left')){mx-=Math.cos(heading);mz+=Math.sin(heading)}if(keys.has('right')){mx+=Math.cos(heading);mz-=Math.sin(heading)}const span=Math.max(1,Math.hypot(mx,mz));walkStreet661(mx*dt*8/span,mz*dt*8/span);}else if(mode==='orbit'&&keys.size){if(keys.has('up'))panCamera(0,dt*180);if(keys.has('down'))panCamera(0,-dt*180);if(keys.has('left'))panCamera(dt*180,0);if(keys.has('right'))panCamera(-dt*180,0)}
 const liveDt=!document.hidden?dt*state.clockRate:0,phase=cityPhase(state.minute);
 if(liveDt>0){
  const quiet=phase==='night',busy=phase==='commute'||phase==='evening';
  const budget={...trafficBudget,cars:Math.ceil(trafficBudget.cars*(quiet?.27:busy?1:.68)),interval:trafficBudget.interval*(quiet?3:busy?.77:1)};
  for(const step of simulationSteps871(dt)){const live=step*state.clockRate;beginTraffic855(budget.cars,live);refreshSignals670(live);updateStreetTraffic(live,budget.cars);showTownTrips(live,budget);updateWorkFleet777(live);}
 }else if(firstFrameReady){if(tripWorldDirty)refreshTripWorld();syncResidentParking749();}
 if(firstFrameReady&&!document.hidden){
  updateWorks758(dt);
  if(!state.economy871||t>=civicAt874){civicAt874=t+200;updateLandMarket830();updateSpecialCompanies790();updateContractors788();}
 }
 // Logic above continues at full existing speed even behind a menu. Limit
 // GPU work independently, and accumulate time for decorative animation.
 viewDt874+=dt;
 const covered=!planner.hidden||!modal.hidden;
 const viewRate=visualRate874({mobile:mobileRender,economy:state.economy871,moving,covered,paused:!state.clockRate});
 if(firstFrameReady&&state.economy871&&!viewGate874.take(t,viewRate))return;
 const visualDt=Math.min(.5,viewDt874);viewDt874=0;
 if(firstFrameReady){if(!liveDt)updateWorkFleet777(0);updateResidentCars749(state.clockRate?visualDt*state.clockRate:visualDt);}
 if(firstFrameReady&&!document.hidden&&playground774)playground774.update(state.clockRate?visualDt:0,state.minute,state.rain,mode==='street'?streetPos:target,mode==='street'||dist<350?(mobileRender?3:5):0,lotGroup);
 if(themeRender784&&firstFrameReady&&!document.hidden)themeRender784.update(visualDt*state.clockRate,state.minute,mode==='street'?streetPos:target,lotGroup);
 updateFarmhands756(!document.hidden&&firstFrameReady?visualDt:0);updateTrafficShade();if(t>=lampsAt871){lampsAt871=t+(state.economy871?650:250);updateLamps();}if(t>=trafficHudAt871){trafficHudAt871=t+450;updateRoadTraffic855();}for(let a of animals){let u=t*.00025+a.phase;let x=a.x+Math.sin(u)*12,z=a.z+Math.cos(u*.8)*10;a.g.position.set(x,.12,z);a.g.rotation.y=u+Math.PI/2;a.g.visible=dist<900&&Math.hypot(x-target.x,z-target.z)<650}for(let b of birds){let u=t*.0003+b.i*.56;b.g.position.set(Math.cos(u)*100+b.i*9,20+Math.sin(u*1.8)*5+b.i*.5,Math.sin(u)*130);b.g.rotation.y=-u;b.left.rotation.z=Math.sin(t*.014+b.i)*.6;b.right.rotation.z=-b.left.rotation.z;b.g.visible=dist<1200}
 refreshRoadPreview();
 rainLines.visible=state.rain;if(state.rain){let p=mode==='street'?streetPos:target;for(let i=0;i<900;i++){let offset=i*6;let x=p.x+Math.sin(i*17.23)*170,z=p.z+Math.cos(i*11.13)*170,y=((i*2.79-t*.045)%115+115)%115;rainArr[offset]=x;rainArr[offset+1]=y;rainArr[offset+2]=z;rainArr[offset+3]=x+.35;rainArr[offset+4]=y-2;rainArr[offset+5]=z+.2}rainG.attributes.position.needsUpdate=true}
 waterTime.value=t*.001;streamMat.normalMap.offset.x=(t*.000007)%1;streamMat.normalMap.offset.y=(t*.000011)%1;
 if(t>=scaleAt871){scaleAt871=t+500;scaleLabel.textContent=citySizeLabel850(state.city850)+'｜表示幅 約 '+(dist<1400?Math.round(dist*1.35)+' m':(dist*1.35/1000).toFixed(1)+' km');}
 updateWorldGrid();cam();
 if(camera.position.distanceToSquared(lastCamera)>.00002||1-Math.abs(lastQuat.dot(camera.quaternion))>.00000002)lastCameraMotion=t;
 lastCamera.copy(camera.position);lastQuat.copy(camera.quaternion);
 const parked877=new Set(residentCars749.map(c=>c.g));for(const trip of townTrips)if(trip.active&&(trip.parked||trip.origin&&trip.stage===0)&&trip.vehicle?.g)parked877.add(trip.vehicle.g);
 streetFleet877.update(camera,canvas.clientHeight||innerHeight,state.night,parked877,t,state.economy871);
 prepareShadows(t);
 drawCityFrame(visualDt);persistView831();
 if(!firstFrameReady){firstFrameReady=true;performance.mark('machi-first-frame');$('#loading').hidden=true;loadEnvironment();}
 frame++;if(firstFrameReady&&!motionRecent(t)){flushRoadVisual713(mobileRender?1:3);flushLots717(mobileRender?1:2);}pumpAssets(t);
}

for(const o of state.lots)if((isShop856(o.type)||o.type==='tower')&&o.growthInit856!==true){o.growthInit856=true;o.floors??=defaultFloors[o.type]||1;if(!o.growth758&&(o.floors||1)<growthCap856(o.type))o.growth758={goal:growthCap856(o.type),ready:0};}
redrawHighway830();refreshZones();showCatalog();updateUI();bindModal();redrawRoadWorks790();refreshElectricNetwork790();redrawParcels830();applyShadows861();applyEconomy871();scheduleFrame871();
// Defer initial awareness until gameplay is visible; later surveys reuse the day cache.
setTimeout(()=>{if(!state.voiceDigest860&&firstFrameReady&&!document.hidden){updateVoiceDigest860(cityLife856(),state.date);save();}},1800);

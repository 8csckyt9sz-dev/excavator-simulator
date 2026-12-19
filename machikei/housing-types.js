export const HOME_FLOORS=Object.freeze({house:3,apartment:2,danchi:6,mansion:20,highMansion:50,superMansion:150});
export const housingType=type=>Object.hasOwn(HOME_FLOORS,type);
export const multiHome=type=>housingType(type)&&type!=='house';
export const unitBasedApartment=type=>type==='apartment';
export const APARTMENT_DEFAULT_ROOMS=6,MAX_APARTMENT_ROOMS=5000;
export const cleanRooms=n=>Math.max(1,Math.min(MAX_APARTMENT_ROOMS,Math.round(Number(n)||1)));
export function apartmentEnvelope(n){
 const rooms=cleanRooms(n),columns=Math.ceil(Math.sqrt(rooms*1.55)),rows=Math.ceil(rooms/columns);
 const w=columns*5+4,d=rows*6+5;
 return {rooms,columns,rows,w,d};
}
export function nextHousingStage(type,current){
 if(current<3||type==='house'||type==='apartment'||type==='danchi')return 1;
 if(type==='mansion')return current<8?1:2;
 if(type==='highMansion')return current<12?2:current<29?3:5;
 return current<10?2:current<36?4:current<80?6:10;
}

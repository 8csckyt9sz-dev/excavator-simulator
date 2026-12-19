export const DAY_MINUTES=1440;
export const CLOCK_SPEEDS=[0,1,2,4];
// One in-game day takes four real minutes at 1×.
export const MINUTES_PER_SECOND=6;
export const normalizeMinute=value=>Number.isFinite(value)?Math.max(0,Math.min(DAY_MINUTES-.0001,value)):480;
export const atNight=minute=>minute<360||minute>=1110;
export function clockLabel(minute) {
 const n=Math.floor(normalizeMinute(minute));
 return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
}
export function advanceClock(minute,seconds,rate=1) {
 const total=normalizeMinute(minute)+Math.max(0,Number(seconds)||0)*MINUTES_PER_SECOND*(CLOCK_SPEEDS.includes(rate)?rate:1);
 return {minute:total%DAY_MINUTES,days:Math.floor(total/DAY_MINUTES)};
}
export function cityPhase(minute){
 if(minute>=390&&minute<690)return 'commute';
 if(minute>=690&&minute<1020)return 'day';
 if(minute>=1020&&minute<1380)return 'evening';
 return 'night';
}
export function workCanDepart(minute) {return cityPhase(minute)==='commute';}
export function workCanLeave(minute,arrivedDay,currentDay) {return currentDay>arrivedDay||minute>=1020;}

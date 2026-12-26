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

// Render-only daylight: 05:30–07:00 sunrise and 18:00–19:30 sunset.
// Keep clock-based activity/night logic separate from illumination.
export function daylightProfile861(minute,rain=false) {
 const m=normalizeMinute(minute);
 const smooth=(a,b)=>{const x=Math.max(0,Math.min(1,(m-a)/(b-a)));return x*x*(3-2*x);};
 const daylight=smooth(330,420)*(1-smooth(1080,1170));
 const lift=smooth(360,690)*(1-smooth(840,1140));
 const warmth=daylight*(1-lift)*.68;
 const altitude=(17+23*daylight+25*lift)*Math.PI/180;
 const azimuth=(-.83+1.8*Math.max(0,Math.min(1,(m-330)/840)));
 const mix=(a,b)=>a+(b-a)*daylight;
 return {daylight,warmth,altitude,azimuth,
  sun:mix(.18,rain?.69:3.68-warmth*.32),
  hemi:mix(.49,rain?.88:.91-lift*.12),
  environment:mix(.22,rain?.59:.51-lift*.045)};
}

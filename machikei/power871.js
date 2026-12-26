// Keep simulation time independent of the rendering cap; don't catch up
// after a hidden tab or a long OS suspension.
export function frameRate871({mobile,economy,moving=false,covered=false,premium=false}){
 if(covered)return economy?12:20;
 if(economy)return moving?30:20;
 return mobile?30:60;
}
export function pixelRatio871(dpr,mobile,economy){return Math.min(dpr,economy?(mobile?1:1.15):mobile?1.2:1.5);}
export function framePacer871(){
 let last=null,deadline=null,rate=null;
 return {
  reset(){last=deadline=rate=null;},
  take(t,fps){
   const span=1000/fps;
   if(last==null){last=t;deadline=t+span;rate=fps;return 0;}
   if(rate!==fps){deadline=last+span;rate=fps;}
   if(t+1<deadline)return null;
   const dt=Math.min(.12,Math.max(0,(t-last)/1000));last=t;
   // Advance a deadline, not simply 'last+span', so 60/120 Hz jitter
   // does not halve the target FPS. Never issue catch-up renders.
   deadline+=span;
   if(deadline<=t)deadline=t+span;
   return dt;
  }
 };
}
export function simulationSteps871(dt,max=.05){
 const n=Math.max(1,Math.ceil(dt/max-1e-8));return Array(n).fill(dt/n);
}

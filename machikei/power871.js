// Keep simulation time independent of the rendering cap; don't catch up
// after a hidden tab or a long OS suspension.
export function frameRate871({mobile,economy,moving=false,covered=false,premium=false}){
 if(covered)return economy?12:20;
 if(economy)return moving?30:20;
 return mobile?30:60;
}
export function pixelRatio871(dpr,mobile,economy){return Math.min(dpr,economy?(mobile?.85:1.15):mobile?1.2:1.5);}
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

// Keep city simulation and collision substeps at their existing rates. Only
// draw the expensive WebGL frame when it can contribute a visible update.
export function visualRate874({mobile,economy,moving=false,covered=false,paused=false}){
 if(!economy)return mobile?30:60;
 if(covered)return 3;
 if(moving)return 30;
 return paused?5:10;
}
export function visualGate874(){
 let next=-Infinity,rate=0;
 return {reset(){next=-Infinity;rate=0;},take(t,fps){
  if(rate!==fps){rate=fps;next=t;}
  if(t+1<next)return false;
  next+=1000/fps;if(next<=t)next=t+1000/fps;
  return true;
 }};
}
export const shadowSize874=(mobile,economy)=>mobile?(economy?1024:1792):3584;

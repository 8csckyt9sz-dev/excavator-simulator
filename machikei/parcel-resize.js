// Resize a parcel without moving its existing metres. Positive-axis edges are
// always preferred: west/north take only the remainder that does not fit.
export function resizeBySpace(seed,width,depth,obstacles,worldLimit,cellBudget){
 const sw=seed.right-seed.left,sd=seed.bottom-seed.top,dx=Math.max(0,width-sw),dz=Math.max(0,depth-sd),eps=.1;
 const possible={left:seed.left-dx,right:seed.right+dx,top:seed.top-dz,bottom:seed.bottom+dz};
 const overlap=(a,b)=>a.left<b.right-eps&&a.right>b.left+eps&&a.top<b.bottom-eps&&a.bottom>b.top+eps;
 const nearby=obstacles.filter(o=>overlap(possible,o));
 const valid=r=>r.left>=-worldLimit-1e-7&&r.right<=worldLimit+1e-7&&r.top>=-worldLimit-1e-7&&r.bottom<=worldLimit+1e-7
  &&(r.right-r.left)*(r.bottom-r.top)<=cellBudget&&!nearby.some(o=>overlap(r,o));
 const shrunken={...seed,right:seed.left+Math.min(sw,width),bottom:seed.top+Math.min(sd,depth)};
 if(!valid(shrunken))return null;
 const add=(r,k,sign,amount)=>{
  const base=r[k];let lo=0,hi=Math.floor(amount+1e-7);
  while(lo<hi){
   const mid=Math.ceil((lo+hi)/2);r[k]=base+sign*mid;
   if(valid(r))lo=mid;else hi=mid-1;
  }
  r[k]=base+sign*lo;return lo;
 };
 const trial=axes=>{
  const r={...shrunken};
  for(const x of axes){
   const more=x?dx:dz;
   const primary=add(r,x?'right':'bottom',1,more);
   add(r,x?'left':'top',-1,more-primary);
  }
  return r;
 };
 const a=trial([true,false]),b=trial([false,true]);
 const area=r=>(r.right-r.left)*(r.bottom-r.top),fallback=r=>shrunken.left-r.left+shrunken.top-r.top;
 return area(b)>area(a)||area(b)===area(a)&&fallback(b)<fallback(a)?b:a;
}

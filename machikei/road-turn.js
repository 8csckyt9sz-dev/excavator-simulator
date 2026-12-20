// Geometry shared by the arrow paint and by vehicles crossing a directed bend.
export const turnDirection=(xIn,xOut,zIn,zOut)=>xIn&&!xOut&&zOut&&!zIn?1:zIn&&!zOut&&xOut&&!xIn?-1:0;
export function turnPose(b,theta,lateral=0,out={}){
 const {h,x,z,flow781:dir}=b,r=Math.max(.28,h-x*z*dir*lateral),s=Math.sin(theta),c=Math.cos(theta);
 out.x=x*(h-r*s);out.z=z*(h-r*c);
 out.heading=Math.atan2(-x*dir*c,z*dir*s);return out;
}
export function turnTheta(axis,distance,h){
 const q=Math.max(0,Math.min(1,distance/h));
 return (axis==='x'?1-q:1+q)*Math.PI/4;
}

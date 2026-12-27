// Contact order is shared by the terrain solver and the visual wheel pivots.
export const runningGear=[[98,80,65,42],[144,80,65,42],[102,-154,50,55]].flatMap(
 ([x,z,r,w])=>[-1,1].map(side=>({u:side*x*.0054,v:z*.0054,r:r*.0054,w:w*.0054})));

// Dual rims are bolted together. The higher of the two contact patches
// supports that end of the front axle. The rear axle can oscillate.
export function combinePlane(p){
 const q=p.contacts.slice();
 q[0]=q[2]=Math.max(q[0],q[2]);q[1]=q[3]=Math.max(q[1],q[3]);
 const front=(q[0]+q[1])/2,rear=(q[4]+q[5])/2;
 const slope=(front-rear)/(runningGear[0].v-runningGear[4].v);
 const pitch=-Math.atan(slope),roll=Math.atan2(q[1]-q[0],.83*2);
 return {...p,ground:front-slope*runningGear[0].v,pitch,roll,contacts:q};
}

// Corpo cerca de 15% maior que o desenho original. A plataforma não acompanha:
// a largura do corte e o ponto de engate gravado nas partidas continuam iguais.
export const COMBINE_SCALE=1.15;
const S=.0054*COMBINE_SCALE;
// Contact order is shared by the terrain solver and the visual wheel pivots.
export const runningGear=[[98,80,65,42],[144,80,65,42],[102,-154,50,55]].flatMap(
 ([x,z,r,w])=>[-1,1].map(side=>({u:side*x*S,v:z*S,r:r*S,w:w*S})));

// Dual rims are bolted together. The higher of the two contact patches
// supports that end of the front axle. The rear axle can oscillate.
export function combinePlane(p){
 const q=p.contacts.slice();
 q[0]=q[2]=Math.max(q[0],q[2]);q[1]=q[3]=Math.max(q[1],q[3]);
 const front=(q[0]+q[1])/2,rear=(q[4]+q[5])/2;
 const slope=(front-rear)/(runningGear[0].v-runningGear[4].v);
 const pitch=-Math.atan(slope),roll=Math.atan2(q[1]-q[0],.83*2*COMBINE_SCALE);
 return {...p,ground:front-slope*runningGear[0].v,pitch,roll,contacts:q};
}

// Alcance do tubo a partir do centro da máquina. "side" cresce para o lado da
// escada e "forward" para a frente. "reach" sai em unidades do desenho da máquina.
export function pipeReach(side,forward){
 const a=side-105*S,b=forward-19*S,angle=Math.atan2(a,-b),reach=Math.hypot(a,b)/S;
 return {angle,reach,ok:angle>=-.07&&angle<=2.18&&reach>=195&&reach<=370};
}

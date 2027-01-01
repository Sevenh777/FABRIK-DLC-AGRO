// Approximate working masses in kg. Speeds and rolling drag use map units.
export const kg={bike:135,bicycle:18,utv:780,compact:1450,old:2450,tractor:5300,medium:6900,boreal:9800,q4:10900,brasa:15600,tracked:19500,truck:8400,raptor:2480,plane:1850,combine:13200,backhoe:7900,grader:17500,excavator:22500,mineHauler:155000,bucketwheel:800000,meca:62000,trailer:380};
export function impulse(m,n,u,v=0){
 const j=1.09*Math.max(0,u-v)*m*n/(m+n);
 return {driver:Math.max(0,u-j/m),body:v+j/n};
}
export function glide(speed,drag,dt){
 const t=Math.min(dt,speed/drag);
 return {distance:t*(speed-.5*drag*t),speed:Math.max(0,speed-drag*t)};
}

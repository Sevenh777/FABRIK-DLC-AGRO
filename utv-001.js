// Game-scale four-seat side-by-side; local +Z is forward. The wheel mounts
// are shared by the physics and the visual model. UTV_BASE is the drawing size.
export const UTV_BASE=Object.freeze({mass:850,cg:.67,rideHeight:.80,allTerrainDrive:true,wheels:[[-.80,1.12],[.80,1.12],[-.80,-1.12],[.80,-1.12]],tire:.335,rest:.46,mount:-.055,travel:.30,
 inertia:[800,740,230],stiffness:43,compression:6.4,relaxation:7.4,maxForce:9500,topSpeed:21,acceleration:5.8,steerLow:.56,steerHigh:.14,waterLimit:.50,
 hulls:[[0,-.065,0,.48,.23,1.30],[0,.09,1.29,.49,.14,.23],[0,.07,-1.29,.51,.17,.24],[0,.53,-.08,.46,.39,1.02]]});
// Tamanho no jogo: 2,5 m de altura ao lado do fazendeiro de 1,80 m. Um UTV real tem perto de 2 m,
// mas menor que isto ele deixaria de subir os troncos caídos do mapa.
export const UTV_SCALE=.7;
const k=UTV_SCALE,s=a=>a.map(n=>n*k),B=UTV_BASE;
// O peso continua o mesmo. Molas mais duras e amortecidas na proporção mantêm o mesmo balanço.
export const UTV=Object.freeze({...B,cg:B.cg*k,rideHeight:B.rideHeight*k,wheels:B.wheels.map(s),tire:B.tire*k,rest:B.rest*k,mount:B.mount*k,travel:B.travel*k,
 inertia:B.inertia.map(n=>n*k*k),stiffness:B.stiffness/k,compression:B.compression/Math.sqrt(k),relaxation:B.relaxation/Math.sqrt(k),steerHigh:B.steerHigh*k,
 hulls:B.hulls.map(s),freeBox:s([1.03,.46,1.73])});

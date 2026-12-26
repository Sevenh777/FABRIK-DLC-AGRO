// Objetos do povoado antigo. Cada função monta a peça na origem do quadro atual do montador (B.within).
import {PI,STONE,WOOD,OLDWOOD,DARK,IRON,RUST,CLOTH,LINEN,BLANKET,CLAY,STRAW,SOIL,GLASS,WAX,LEAF} from './old-village-kit-001.js?v=001';

const four=(w,d)=>[[-w,-d],[w,-d],[-w,d],[w,d]];
export function barrel(B,s=1,lying=false){
 const make=()=>{ // aduelas separadas, barriga e três cintas de ferro
  for(let i=0;i<11;i++){const a=i*2*PI/11,x=Math.cos(a),z=Math.sin(a);B.beam([x*.125*s,0,z*.125*s],[x*.163*s,.23*s,z*.163*s],.095*s,.022*s,WOOD);B.beam([x*.163*s,.22*s,z*.163*s],[x*.125*s,.45*s,z*.125*s],.095*s,.022*s,WOOD);}
  for(const [y,r] of [[.05,.150],[.225,.183],[.40,.150]])B.cyl(r*s,r*s,.030*s,12,0,y*s,0,RUST);
  B.cyl(.118*s,.118*s,.02,11,0,.42*s,0,DARK);
 };
 lying?B.within(0,.165*s,-.2*s,0,make,PI/2):make();
}
export function crate(B,s=.34){
 for(const [x,z] of four(s*.46,s*.46))B.box(s*.10,s*.84,s*.10,x,s*.42,z,DARK);
 for(const y of [.12,.40,.68])for(const q of [-1,1]){B.box(s,s*.22,s*.05,0,s*y,q*s*.52,WOOD);B.box(s*.05,s*.22,s,q*s*.52,s*y,0,WOOD);}
 for(let i=0;i<3;i++)B.box(s*1.06,s*.05,s*.31,0,s*(.85+(i===1?.03:0)),(i-1)*s*.34,WOOD,0,i===1?.12:0);
}
export function table(B,w=.9,d=.52,h=.56){
 for(const [x,z] of four(w*.43,d*.40))B.box(.06,h,.06,x,h/2,z,WOOD);
 for(const z of [-d*.40,d*.40])B.box(w*.84,.07,.025,0,h-.07,z,DARK);for(const x of [-w*.43,w*.43])B.box(.025,.07,d*.78,x,h-.07,0,DARK);
 for(let i=0;i<4;i++)B.box(w+B.rnd()*.05,.032,d/4-.008,0,h,(i-1.5)*d/4,WOOD);
}
export function chair(B,fallen=false){
 const make=()=>{
  for(const [x,z] of four(.16,.15))B.pole([x,0,z],[x,z>0?.82:.40,z+(z>0?.05:0)],.020,WOOD,5);
  B.box(.38,.03,.36,0,.41,0,STRAW);for(const z of [-.15,.15])B.pole([-.16,.18,z],[.16,.18,z],.012,WOOD,4);
  for(const y of [.55,.67,.78])B.box(.34,.055,.018,0,y,.185,WOOD);
 };
 fallen?B.within(0,.17,0,0,make,0,PI/2):make();
}
export function bed(B){
 for(const x of [-.36,.36]){B.box(.07,.78,.07,x,.39,-.62,DARK);B.box(.07,.44,.07,x,.22,.62,DARK);B.box(.04,.12,1.2,x,.24,0,WOOD);B.lathe([[0,0],[.045,.03],[.035,.07],[0,.09]],7,x,.78,-.62,DARK);}
 for(let i=0;i<4;i++)B.box(.155,.40-(i%3?0:.06),.03,-.24+i*.16,.54,-.62,WOOD);B.box(.68,.16,.03,0,.32,.62,WOOD);
 for(let i=0;i<5;i++)B.box(.70,.022,.13,0,.28,-.48+i*.24,WOOD);
 B.wedge(.68,.13,1.18,0,.36,0,LINEN,.94,.97);B.wedge(.46,.10,.24,0,.46,-.42,LINEN,.72,.55,.08,.08);
 // Cobertor puxado para o lado, com a ponta caída no chão.
 B.wedge(.72,.045,.62,.02,.445,.20,BLANKET,.98,.94,.02,.06);B.box(.03,.33,.56,.375,.28,.22,BLANKET,0,.04,.10);B.wedge(.30,.04,.46,.50,.04,.24,BLANKET,.7,.8,0,.2);
 for(const z of [.0,.12,.34])B.box(.725,.006,.022,.02,.471,z,LINEN,.02,.06);
}
export function pot(B,s=1){
 B.lathe([[0,0],[.08*s,.005],[.115*s,.06*s],[.105*s,.12*s],[.12*s,.145*s],[.105*s,.145*s],[.09*s,.06*s],[0,.03*s]],10,0,0,0,IRON);
 for(const q of [-1,1])B.ring(.028*s,.007*s,q*.13*s,.11*s,0,IRON,PI/2,0,0,2*PI,7);
}
export function jug(B,s=1){B.lathe([[0,0],[.06*s,0],[.10*s,.08*s],[.085*s,.16*s],[.04*s,.20*s],[.052*s,.25*s],[.035*s,.25*s]],10,0,0,0,CLAY);B.ring(.045*s,.010*s,.085*s,.18*s,0,CLAY,0,0,-1.4,PI*1.1,8);}
export function plate(B){B.lathe([[0,.004],[.06,.004],[.10,.022],[.104,.018],[.06,0],[0,0]],11,0,0,0,LINEN);}
export function mug(B){B.lathe([[0,0],[.036,0],[.036,.075],[.030,.075],[.030,.01]],8,0,0,0,IRON);B.ring(.022,.006,.05,.04,0,IRON,0,0,-PI/2,PI,6);}
export function candle(B,h=.10){B.lathe([[0,0],[.05,0],[.055,.014],[.02,.018]],8,0,0,0,IRON);B.cyl(.014,.018,h,6,0,.015+h/2,0,WAX);B.cyl(.003,.003,.02,3,0,.025+h,0,IRON);for(let i=0;i<3;i++)B.blob(.010,(i-1)*.014,.03+i*.02,.015,WAX,1.4);}
// Lampião a querosene: base com tanque, vidro em gota, chapéu e alça.
export function lantern(B,{broken=false,bail=true}={}){
 B.lathe([[0,0],[.075,0],[.08,.02],[.075,.055],[.035,.07],[.035,.085]],10,0,0,0,RUST);
 broken?B.lathe([[.036,.085],[.060,.12],[.060,.14]],5,0,0,0,GLASS):B.lathe([[.036,.085],[.062,.13],[.050,.19],[.032,.215]],10,0,0,0,GLASS);
 B.cyl(.012,.014,.05,5,0,.11,0,WAX);
 B.lathe([[.034,.215],[.062,.225],[.040,.255],[.030,.285],[.040,.29],[0,.30]],10,broken?.012:0,0,0,RUST,0,broken?-.10:0);
 for(const q of [-1,1])B.pole([q*.074,.04,0],[q*.056,.235,0],.006,IRON,4);
 if(bail)B.ring(.082,.005,0,.225,0,IRON,0,0,0,PI,10);
 if(broken)for(let i=0;i<7;i++)B.wedge(.045,.004,.03,(B.rnd()-.5)*.36,.004,(B.rnd()-.5)*.24,GLASS,.3,.8,0,B.rnd()*6);
}
// Fogão a lenha: alvenaria, chapa com duas bocas, porta de ferro e cano torto.
export function stove(B){
 for(let j=0;j<3;j++)for(let i=0;i<3;i++)B.box(.255,.155,.46,(i-1)*.262+(j===1?.02:-.01),.08+j*.16,0,STONE);
 B.box(.86,.045,.54,0,.50,0,IRON);for(const x of [-.2,.16]){B.ring(.095,.012,x,.525,.02,RUST,PI/2);B.cyl(.07,.07,.01,10,x,.526,.02,DARK);}
 B.box(.25,.20,.02,-.18,.22,.24,{k:3,c:[0x15110e]});B.box(.25,.22,.018,.06,.22,.34,RUST,0,.95);B.cyl(.012,.012,.05,5,.12,.22,.44,IRON,PI/2);
 B.pole([.30,.5,-.12],[.32,1.35,-.13],.055,RUST,8);B.cyl(.066,.066,.04,8,.305,.80,-.122,IRON);
 for(let i=0;i<3;i++)B.pole([-.32+i*.08,.10+(i%2)*.05,.28],[-.16+i*.06,.09,.60],.03,DARK,6);
}
export function shelf(B){
 for(const y of [0,.32]){B.box(.86,.03,.18,0,y,0,WOOD);for(const x of [-.32,.32])B.beam([x,y-.02,.06],[x,y-.14,-.08],.025,.025,DARK);}
 for(let i=0;i<4;i++){const x=-.32+i*.17;B.lathe([[0,0],[.045,0],[.048,.08],[.03,.105],[.034,.12],[0,.12]],8,x,.015,0,i%2?GLASS:CLAY);}
 B.within(.30,.335,0,.3,()=>jug(B,.8));B.within(-.05,.335,0,0,()=>pot(B,.7));
}
export function sack(B,s=1){B.lathe([[0,0],[.13*s,.01],[.165*s,.10*s],[.14*s,.24*s],[.05*s,.31*s],[.035*s,.33*s],[.085*s,.39*s]],8,0,0,0,CLOTH);B.ring(.042*s,.010*s,0,.325*s,0,STRAW,PI/2,0,0,2*PI,7);}
// Pá, enxada e forcado encostados; a inclinação vem de quem chama.
export function tool(B,kind){
 B.pole([0,.10,0],[0,1.12,0],.016,OLDWOOD,6);
 if(kind==='shovel'){B.wedge(.20,.27,.022,0,.02,0,RUST,1.0,.6);B.cyl(.022,.026,.12,7,0,.18,0,IRON);B.box(.13,.03,.03,0,1.13,0,OLDWOOD);}
 if(kind==='hoe'){B.box(.20,.018,.14,0,.12,.07,RUST,.35);B.cyl(.028,.028,.06,7,0,.13,0,IRON);}
 if(kind==='fork'){B.box(.22,.022,.022,0,.13,0,IRON);for(const x of [-.10,-.033,.033,.10])B.pole([x,.13,0],[x*1.05,-.12,.03],.008,RUST,4,.004);}
}
export function axeStump(B){
 B.cyl(.17,.21,.30,9,0,.15,0,DARK);B.cyl(.155,.155,.012,9,0,.303,0,STRAW);for(const r of [.05,.10])B.ring(r,.005,0,.308,0,WOOD,PI/2);
 B.pole([.02,.40,0],[.50,.62,.10],.016,OLDWOOD,6);B.wedge(.05,.17,.15,.03,.37,0,RUST,.9,.55,0,.2,.18);
}
export function wheel(B,r=.29){ // raio, cubo e aro de ferro, no plano XY
 B.ring(r,.030,0,0,0,WOOD,0,0,0,2*PI,16);B.ring(r+.028,.011,0,0,0,RUST,0,0,0,2*PI,16);
 B.cyl(.052,.052,.13,9,0,0,0,DARK,PI/2);B.cyl(.030,.030,.15,8,0,0,0,RUST,PI/2);
 for(let i=0;i<10;i++){const a=i*PI/5;if(i===7)continue;B.pole([Math.cos(a)*.04,Math.sin(a)*.04,0],[Math.cos(a)*r,Math.sin(a)*r,0],.014,WOOD,5);}
}
// Folha de porta de tábuas, com travessas em Z, dobradiças e trinco. Frente em +z.
export function doorLeaf(B,w,h,{broken=false,handle=1}={}){
 const n=Math.max(3,Math.round(w/.185)),p=w/n;
 for(let i=0;i<n;i++){const l=broken?h*(1-(i===n-1?.34:i===1?.13:.02*i)):h;B.box(p-.010,l,.035,-w/2+p*(i+.5),l/2,B.rnd()*.004,OLDWOOD);if(broken)for(let k=0;k<3;k++)B.pole([-w/2+p*(i+.25+k*.25),l-.02,0],[-w/2+p*(i+.25+k*.25),l+.05+B.rnd()*.09,0],.014,OLDWOOD,4,.002);}
 for(const y of [.17,.80])if(y*h<h*.7||!broken)B.box(w-.05,.10,.028,0,h*y,.030,WOOD);
 for(const y of [.17,.80])if(!broken||y<.5){B.box(w*.62,.034,.010,-handle*w*.17,h*y,.049,RUST);B.cyl(.022,.022,.10,6,-handle*w*.49,h*y,.035,IRON);for(let i=0;i<3;i++)B.cyl(.009,.009,.012,5,-handle*w*(.40-i*.21),h*y,.056,IRON,PI/2);}
 B.ring(.040,.007,handle*w*.37,h*.47,.045,IRON);B.box(.05,.09,.012,handle*w*.37,h*.50,.024,RUST);
}
export function pew(B,w=1.05,lean=0){
 B.within(0,0,0,0,()=>{
  for(const x of [-w/2,w/2]){B.box(.045,.40,.32,x,.20,0,DARK);B.box(.045,.42,.07,x,.58,.15,DARK,.10);B.wedge(.055,.05,.09,x,.80,.17,DARK,.8,.6);}
  for(const z of [-.09,.045])B.box(w,.032,.125,0,.40,z,WOOD);for(const y of [.55,.69])B.box(w,.105,.025,0,y,.145+y*.02,WOOD,.10);B.box(w+.06,.035,.06,0,.78,.17,DARK,.10);
  B.box(w-.05,.04,.025,0,.16,.03,DARK);
 },0,lean);
}
export function cross(B,h,w,t,color=DARK){B.box(t,h,t,0,h/2,0,color);B.box(w,t,t*.9,0,h*.70,0,color);for(const [x,y] of [[0,h],[-w/2,h*.70],[w/2,h*.70]])B.wedge(t*1.35,t*.5,t*1.35,x,y,0,color,.7,.7,0,0,x?-Math.sign(x)*PI/2:0);}
export function altar(B){
 B.box(1.16,.09,.50,0,.045,0,STONE);for(const x of [-.40,0,.40])B.box(.385,.50,.36,x,.34,0,STONE);
 for(const x of [-.40,.40]){B.box(.09,.52,.05,x*1.36,.34,-.19,STONE);}
 B.wedge(1.34,.09,.56,0,.635,0,STONE,.97,.93);
 // Toalha rasgada, com barras caindo na frente.
 B.box(.74,.012,.572,0,.685,0,LINEN);for(let i=0;i<8;i++){const l=.17+B.rnd()*.13;B.box(.090,l,.010,-.325+i*.093,.685-l/2,-.288,LINEN,.02);}
 B.box(.20,.014,.006,0,.55,-.297,BLANKET);B.box(.014,.16,.006,0,.55,-.298,BLANKET);
}
export function flowers(B){B.within(0,0,0,0,()=>{B.lathe([[0,0],[.045,0],[.06,.06],[.04,.12],[.05,.135]],8,0,0,0,CLAY);for(let i=0;i<5;i++){const a=i*1.3,x=Math.cos(a)*.10,z=Math.sin(a)*.10,y=.24+B.rnd()*.05;B.pole([0,.12,0],[x*.7,y,z*.7],.005,STRAW,3);B.pole([x*.7,y,z*.7],[x*1.3,y-.05,z*1.3],.004,STRAW,3);B.wedge(.045,.035,.045,x*1.3,y-.065,z*1.3,BLANKET,.3,.3,PI);}});}
export function corn(B,h){
 const l=(B.rnd()-.5)*.35;B.within(0,0,0,B.rnd()*6,()=>{B.pole([0,0,0],[l*h,h,0],.014,STRAW,5,.007);
  for(let k=0;k<4;k++){const a=k*2.6,y=.16+k*h*.19,c=Math.cos(a),s=Math.sin(a),x=l*y;B.beam([x,y,0],[x+c*.13,y+.09,s*.13],.032,.005,k<2?STRAW:LEAF);B.beam([x+c*.13,y+.09,s*.13],[x+c*.24,y-.05,s*.24],.022,.005,STRAW);}
  B.lathe([[0,0],[.028,.03],[.024,.10],[0,.15]],6,l*h*.55+.03,h*.55,0,STRAW,0,-.4);});
}
export {SOIL};

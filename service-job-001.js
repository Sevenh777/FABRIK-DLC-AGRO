// Revisão na oficina: duas etapas curtas, óleo e roda. Só as regras; o desenho fica em service-view-001.js.
// Errar nunca custa dinheiro nem estraga a máquina: o jogador só refaz o passo.
export const SERVICE=Object.freeze({
 cut:.5,                                  // desconto da máquina revisada na conta da fazenda
 bills:3,                                 // quantas contas a revisão vale
 clean:1,                                 // contas a mais quando o veículo chega limpo
 band:Object.freeze([.64,.84]),           // faixa verde do óleo e do aperto
 turn:.62,pour:.36,drain:.5,              // por segundo
 nuts:Object.freeze({bike:4,compact:5,utv:5,medium:6,raptor:6,truck:6,tracked:6}),rest:8
});
export const serviceNuts=kind=>SERVICE.nuts[kind]??SERVICE.rest;
const inBand=v=>v>=SERVICE.band[0]&&v<=SERVICE.band[1];
// Óleo: soltar o velho, fechar o bujão e encher até a faixa.
export function createOilJob(){
 let level=.52,old=true,open=false,pouring=false,used=0,leak=0;
 const api={
  kind:'oil',get level(){return level;},get old(){return old;},get open(){return open;},get pouring(){return pouring;},get used(){return used;},get leaking(){return leak>0;},
  get meter(){return level;},get done(){return !old&&!open&&!pouring&&inBand(level);},targets:['plug','jug'],
  press(what){
   if(api.done)return '';
   if(what==='plug'){
    if(!open){if(pouring)return '';open=true;return 'open';}
    if(level>.01&&old)return 'wait';
    open=false;return 'closed';
   }
   if(what!=='jug')return '';
   if(old&&level>.01)return open?'wait':'dirty';
   if(level>SERVICE.band[1]&&!open)return 'over';
   pouring=true;return open?'leak':'pour';
  },
  release(){if(!pouring)return '';pouring=false;leak=0;return open?'leak':api.done?'done':level>SERVICE.band[1]?'over':'low';},
  tick(dt){
   leak=pouring&&open?1:0;
   if(open&&level>0){const n=Math.min(level,SERVICE.drain*dt);level-=n;used=Math.min(1,used+n);if(level<=.001){level=0;if(old){old=false;return 'empty';}}}
   else if(pouring&&!open){level=Math.min(1,level+SERVICE.pour*dt);if(level>=1){pouring=false;return 'over';}}
   return '';
  }
 };
 return api;
}
// Roda: cada porca puxa a roda para o seu lado. Se o conjunto pender demais, ela entorta e a porca não aperta.
export function createWheelJob(n=6){
 const torque=Array(n).fill(0),tight=Array(n).fill(false);let at=-1;
 const pull=extra=>{let x=0,y=0;for(let i=0;i<n;i++)if(tight[i]||i===extra){const a=nutAngle(i,n);x+=Math.cos(a);y+=Math.sin(a);}return {x,y};};
 const level=i=>{const p=pull(i);return Math.hypot(p.x,p.y)<=1.001;};
 const api={
  kind:'wheel',n,torque,tight,pull,get at(){return at;},get meter(){return at<0?0:torque[at];},get done(){return tight.every(Boolean);},get left(){return tight.filter(t=>!t).length;},
  targets:torque.map((_,i)=>i),fits:i=>Number.isInteger(i)&&i>=0&&i<n&&!tight[i]&&level(i),
  press(i){
   if(!Number.isInteger(i)||i<0||i>=n)return '';
   if(tight[i])return 'already';
   if(!level(i))return 'crooked';
   at=i;return 'turn';
  },
  release(){if(at<0)return '';const i=at;at=-1;if(inBand(torque[i])){tight[i]=true;return api.done?'done':'tight';}return 'loose';},
  tick(dt){if(at<0)return '';torque[at]+=SERVICE.turn*dt;if(torque[at]<1)return '';torque[at]=0;at=-1;return 'over';}
 };
 return api;
}
export const nutAngle=(i,n)=>Math.PI/2+i*Math.PI*2/n;
// Quais máquinas estão revisadas e por quantas contas ainda.
export function createServiceBook(old){
 const left=new Map();
 if(old&&typeof old==='object'&&!Array.isArray(old))for(const [id,n] of Object.entries(old))if(/^[a-z]\w*(#\d+)?$/.test(id)&&Number.isInteger(n)&&n>0&&n<=SERVICE.bills+SERVICE.clean)left.set(id,n);
 return {
  left:id=>left.get(id)??0,mark:(id,clean=false)=>left.set(id,SERVICE.bills+(clean?SERVICE.clean:0)),drop:id=>left.delete(id),
  // Duas unidades do mesmo modelo trocam de lugar: a revisão vai com a máquina.
  swap(a,b){const x=left.get(a),y=left.get(b);for(const [id,n] of [[a,y],[b,x]])n?left.set(id,n):left.delete(id);},
  // Passou uma conta. Devolve as que venceram.
  bill(){const out=[];for(const [id,n] of left)if(n>1)left.set(id,n-1);else{left.delete(id);out.push(id);}return out;},
  get size(){return left.size;},snapshot:()=>Object.fromEntries(left)
 };
}

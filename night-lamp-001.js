// Uma única luz para a noite: lanterna de quem anda, farol dos veículos sem faróis próprios ou lâmpada do cômodo.
// Uma só porque cada luz a mais pesa em todos os materiais da cena.
import * as T from 'three';
const LOOK={
 hand:{color:0xffe2b0,power:20,distance:14,angle:.60,decay:1.1},
 vehicle:{color:0xfff0cf,power:34,distance:18,angle:.66,decay:1.1},
 room:{color:0xffc67e,power:7,distance:5.4,angle:1.28,decay:.9}
};
export function createNightLamp(scene){
 const light=new T.SpotLight(0xffe2b0,0,13,.62,.8,1.1);light.name='Luz da noite';light.visible=false;light.castShadow=false;scene.add(light,light.target);
 let level=0,kind='hand';
 return {light,
  // at: {kind,x,y,z,dx,dz}: posição e direção; null apaga aos poucos.
  update(dt,night,at){
   const want=at&&night>.3?Math.min(1,(night-.3)/.4):0;
   if(at&&at.kind!==kind&&want){kind=at.kind;level=Math.min(level,.35);}
   level+=(want-level)*(1-Math.exp(-dt*7));if(!want&&level<.01)level=0;
   // Fica ligada na cena a noite toda, mesmo apagada: ligar e desligar refaz os materiais e dá um tranco.
   light.visible=night>.3||level>0;
   const l=LOOK[kind];light.color.setHex(l.color);light.distance=l.distance;light.angle=l.angle;light.decay=l.decay;light.intensity=l.power*level;
   if(!at)return;
   light.position.set(at.x,at.y,at.z);
   if(at.kind==='room')light.target.position.set(at.x,at.y-2,at.z);else light.target.position.set(at.x+at.dx*5,at.y+(at.dy??-.16)*5,at.z+at.dz*5);
   light.target.updateMatrixWorld();light.updateMatrixWorld();
  },
  // Prepara os materiais com antecedência, para o anoitecer não travar o jogo.
  warm(renderer,camera){
   if(!renderer.compileAsync||light.visible)return;
   light.visible=true;try{renderer.compileAsync(scene,camera).catch(()=>{});}catch{}light.visible=false;
  }
 };
}

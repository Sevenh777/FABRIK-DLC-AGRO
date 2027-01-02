// Um objeto que aparece na cabana. Regras, sem Three.js. Ninguém avisa: quem entra, encontra.
import {figureNight} from './night-figure-001.js?v=003';
export const KEEP=Object.freeze({
 first:7,latest:13,          // noites contadas: depois do primeiro encontro, ou de qualquer jeito na décima terceira
 away:5,                     // distância da casa em que o jogador não vê o objeto surgir
 spot:Object.freeze({x:-1.20,y:.436,z:-.44,yaw:Math.PI/2}),  // sobre a cama, nos pés; referencial do interior da cabana
 reach:1
});
// Ordem em que se pega cada coisa.
export const KEEP_ITEMS=Object.freeze(['foto','carta','medalha','corda']);
export const LETTER=Object.freeze(['Se ouvir alguém chamar da mata, não vá.','Nem se for a voz de quem você ama.','Mantenha as lanternas acesas.','Eu cuido do resto.','— B.M.']);
export const keepDue=(hour,nights,met)=>figureNight(hour,nights)===0&&(nights>=KEEP.latest||!!met&&nights>=KEEP.first);
export function createKeepsake(old){
 let here=old?.here===true,opened=here&&old?.opened===true;
 return {
  get here(){return here;},get opened(){return opened;},
  // unseen: o jogador não está olhando (dormindo ou longe). Devolve true só no instante em que aparece.
  update(hour,nights,met,unseen){if(here||!unseen||!keepDue(hour,nights,met))return false;return here=true;},
  open(){if(!here)return false;return opened=true;},
  near(x,z){return here&&Math.hypot(x-KEEP.spot.x,z-KEEP.spot.z)<KEEP.reach;},
  snapshot:()=>here?{here,opened}:null
 };
}

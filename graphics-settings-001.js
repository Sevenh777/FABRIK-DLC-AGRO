// Preferências gráficas do aparelho. Não fazem parte do save da partida:
// Carreira e Sandbox usam as mesmas, e um save aberto em outro aparelho não as leva junto.
export const GRAPHICS_KEY='fabrik.agro.graphics.v1';
export const GRAPHICS_TRIAL_KEY='fabrik.agro.graphics.trial';
const opt=(id,name,values,note)=>({id,name,values,note});
const onOff=[['off','Desligado'],['on','Ligado']];
export const GRAPHICS_GROUPS=Object.freeze([
 {name:'Luz',options:[
  opt('light','Iluminação',[['classic','Clássica'],['real','Realista']],'Céu com sol e nuvens, luz quente, reflexos em metal, vidro e água.'),
  opt('time','Hora do dia',[['auto','Passa sozinha'],['morning','Sempre manhã'],['day','Sempre dia'],['evening','Sempre fim de tarde'],['night','Sempre noite']],'Só muda o visual. Manhã e fim de tarde fixos pedem iluminação realista.'),
  opt('shadows','Sombras',[['off','Desligadas'],['low','Baixas'],['medium','Médias'],['high','Altas']]),
  opt('ao','Sombra de contato',[['off','Desligada'],['soft','Suave'],['high','Alta']],'Escurece cantos e o encontro dos objetos com o chão.'),
  opt('bloom','Brilho da luz',onOff),
  opt('rays','Raios de sol',onOff,'Aparecem ao olhar na direção do sol, com iluminação realista.')
 ]},
 {name:'Cenário',options:[
  opt('plants','Vegetação',[['low','Reduzida'],['normal','Padrão'],['high','Alta'],['ultra','Ultra']],'Quantidade de capim e distância das árvores detalhadas.'),
  opt('wind','Vento nas plantas',onOff),
  opt('soil','Textura do chão',[['off','Lisa'],['on','Detalhada']]),
  opt('water','Ondas na água',onOff)
 ]},
 {name:'Imagem',options:[
  opt('scale','Resolução',[['75','75%'],['100','100%'],['125','125%'],['150','150%']],'É o que mais pesa. Multiplica a resolução escolhida em Desempenho.'),
  opt('aa','Suavização de bordas',[['0','Desligada'],['2','2×'],['4','4×']],'Vale quando há algum efeito de imagem ligado. Sem efeitos, o jogo usa a suavização padrão.'),
  opt('sharp','Nitidez',onOff),
  opt('color','Cores',[['natural','Naturais'],['vivid','Vivas'],['cinema','Cinema']]),
  opt('fps','Mostrar FPS',onOff)
 ]}
]);
const OPTIONS=GRAPHICS_GROUPS.flatMap(g=>g.options);
const base={light:'classic',time:'auto',shadows:'off',ao:'off',bloom:'off',rays:'off',plants:'normal',wind:'off',soil:'off',water:'on',scale:'100',aa:'2',sharp:'off',color:'natural',fps:'off'};
// "Clássica" reproduz exatamente o jogo até a LAB 0.1.173.
export const GRAPHICS_PRESETS=Object.freeze({
 classic:{name:'Clássica',values:{...base}},
 light:{name:'Leve',values:{...base,light:'real',shadows:'low'}},
 medium:{name:'Média',values:{...base,light:'real',shadows:'medium',bloom:'on',wind:'on',soil:'on',color:'vivid'}},
 high:{name:'Alta',values:{...base,light:'real',shadows:'high',ao:'soft',bloom:'on',rays:'on',plants:'high',wind:'on',soil:'on',aa:'4',color:'vivid'}},
 ultra:{name:'Ultra',values:{...base,light:'real',shadows:'high',ao:'high',bloom:'on',rays:'on',plants:'ultra',wind:'on',soil:'on',aa:'4',scale:'125',sharp:'on',color:'vivid'}}
});
// Escolhas de gosto: não definem a qualidade e sobrevivem à troca de predefinição.
const PERSONAL=['time','fps'];
const allowed=(o,v)=>o.values.some(([id])=>id===v);
export function graphicsDefault(mobile){return {...GRAPHICS_PRESETS[mobile?'classic':'medium'].values};}
export function normalizeGraphics(value,mobile){
 const out=graphicsDefault(mobile);
 if(value&&typeof value==='object')for(const o of OPTIONS)if(allowed(o,value[o.id]))out[o.id]=value[o.id];
 return out;
}
export function readGraphics(store,mobile){
 try{return normalizeGraphics(JSON.parse(store.getItem(GRAPHICS_KEY)),mobile);}catch{return graphicsDefault(mobile);}
}
export function writeGraphics(store,settings){try{store.setItem(GRAPHICS_KEY,JSON.stringify(settings));return true;}catch{return false;}}
export function presetOf(settings){
 return Object.keys(GRAPHICS_PRESETS).find(id=>OPTIONS.every(o=>PERSONAL.includes(o.id)||GRAPHICS_PRESETS[id].values[o.id]===settings[o.id]))??'custom';
}
export function applyPreset(settings,id){
 const next={...GRAPHICS_PRESETS[id].values};for(const k of PERSONAL)next[k]=settings[k];return next;
}
export const PLANTS=Object.freeze({low:{grass:.3,reach:.7},normal:{grass:.62,reach:.84},high:{grass:.85,reach:1.1},ultra:{grass:1,reach:1.4}});
export const usesEffects=s=>s.ao!=='off'||s.bloom==='on'||s.rays==='on'&&s.light==='real'||s.sharp==='on'||s.color!=='natural';
// Se o aparelho travar enquanto experimenta gráficos pesados, a marca fica gravada
// e a próxima abertura volta à Clássica, em vez de travar de novo a cada tentativa.
export function createTrialGuard(store){
 const has=()=>{try{return store.getItem(GRAPHICS_TRIAL_KEY)!==null;}catch{return false;}};
 return {failed:has(),
  begin(){try{store.setItem(GRAPHICS_TRIAL_KEY,'1');}catch{}},
  end(){try{store.removeItem(GRAPHICS_TRIAL_KEY);}catch{}}};
}

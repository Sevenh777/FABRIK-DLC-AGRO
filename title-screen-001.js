// Menu inicial: Jogar, Opções e Sair. A página decide mostrar antes de carregar o jogo (script curto no index.html)
// e avisa por document.body.dataset.title. Sem essa marca, o jogo abre direto, como nas visitas de teste.
export const PLAY_FLAG='fabrik.agro.play';
// Quem já escolheu no menu não passa por ele de novo quando a página recarrega para trocar de modo.
export function skipTitleOnce(store=globalThis.sessionStorage){try{store.setItem(PLAY_FLAG,'1');return true;}catch{return false;}}
export function createTitle({doc=document,modes,current,hasProgress,play,open,options,quit}){
 const el=id=>doc.getElementById(id),active=doc.body.dataset.title!==undefined;
 let shown=active,time=0,byKey=false;
 if(!active)return {get open(){return false;},ready(){},fail(){},update:()=>0,close(){}};
 const pages={main:el('titleMain'),modes:el('titleModes'),quit:el('titleBye')};
 function page(id,focus=true){for(const [k,e] of Object.entries(pages))e.hidden=k!==id;if(focus&&byKey)pages[id].querySelector('button:not([disabled])')?.focus({preventScroll:true});}
 function close(){if(!shown)return;shown=false;delete doc.body.dataset.title;}
 // O foco só pula de botão em botão para quem usa teclado; no toque ele ficaria aceso sem motivo.
 doc.addEventListener?.('keydown',()=>{byKey=true;},true);doc.addEventListener?.('pointerdown',()=>{byKey=false;},true);
 const list=el('titleModeList');
 function choose(){
  list.replaceChildren(...modes.map(m=>{
   const b=doc.createElement('button'),name=doc.createElement('b'),note=doc.createElement('small');b.type='button';b.className='plank';
   name.textContent=m.name;note.textContent=hasProgress(m.id)?'Continuar de onde parou':'Começar uma partida nova';b.append(name,note);
   b.onclick=()=>{if(m.id===current){close();play();}else{for(const x of list.children)x.disabled=true;el('titleNote').textContent='Abrindo '+m.name+'…';open(m);}};
   return b;
  }));
  page('modes');
 }
 el('titlePlay').onclick=choose;el('titleBack').onclick=()=>page('main');el('titleOptions').onclick=options;
 el('titleQuit').onclick=()=>{page('quit');quit();};el('titleReturn').onclick=()=>page('main');
 return {get open(){return shown;},close,
  ready(){if(doc.body.dataset.title!==undefined)doc.body.dataset.title='ready';el('titleNote').textContent='';for(const id of ['titlePlay','titleOptions','titleQuit'])el(id).disabled=false;page('main');},
  fail(text){el('titleNote').textContent=text;},
  update(dt){time+=dt;return time;}
 };
}

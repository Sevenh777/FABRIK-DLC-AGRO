import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createTitle,skipTitleOnce,PLAY_FLAG} from '../title-screen-001.js';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const early=/<body>\s*<script>([\s\S]*?)<\/script>/.exec(html)[1];
// Roda o script curto do começo da página com um endereço e diz se o menu aparece.
function opens(search,{flag=null,blocked=false}={}){
 const data=new Map(flag?[[PLAY_FLAG,flag]]:[]),document={body:{dataset:{}}};
 const sessionStorage={getItem(k){if(blocked)throw Error('bloqueado');return data.get(k)??null;},removeItem:k=>data.delete(k)};
 new Function('document','location','sessionStorage',early)(document,{search},sessionStorage);return {title:document.body.dataset.title,left:data.size};
}
class Element{
 constructor(){this.children=[];this.dataset={};this.hidden=false;this.disabled=false;this.textContent='';this.onclick=null;this.focused=0;}
 append(...c){this.children.push(...c);}replaceChildren(...c){this.children=c;}focus(){this.focused++;}
 querySelector(){return this.children.find(c=>!c.disabled)??null;}
 click(){if(!this.disabled)this.onclick?.();}
 get text(){return this.textContent+this.children.map(c=>c.text).join(' · ');}
}
const modes=[{id:'career',name:'Carreira',url:'a'},{id:'sandbox',name:'Sandbox',url:'b'}];
function build(){
 const els=new Map(),on={},log=[],doc={body:{dataset:{title:'loading'}},createElement:()=>new Element(),addEventListener(k,f){on[k]=f;},getElementById(id){assert(html.includes(`id="${id}"`),id+' existe na página');if(!els.has(id))els.set(id,new Element());return els.get(id);}};
 for(const id of ['titlePlay','titleOptions','titleQuit'])doc.getElementById(id).disabled=true;
 const t=createTitle({doc,modes,current:'career',hasProgress:id=>id==='sandbox',play:()=>log.push('jogar'),open:m=>log.push('abrir '+m.id),options:()=>log.push('opções'),quit:()=>log.push('sair')});
 return {t,log,doc,on,el:id=>doc.getElementById(id)};
}
test('o menu aparece ao abrir o jogo, e não em visita, sala ou logo após escolher',()=>{
 for(const q of ['','?modo=carreira&v=01224','?modo=sandbox'])assert.equal(opens(q).title,'loading',q);
 for(const q of ['?modo=carreira&visita=oficina','?visita=pesca','?modo=coop'])assert.equal(opens(q).title,undefined,q);
 assert.deepEqual(opens('?modo=sandbox',{flag:'1'}),{title:undefined,left:0});
 // Sem armazenamento de sessão não dá para saber se a pessoa já escolheu: abre direto, para não prender ninguém no menu.
 assert.equal(opens('',{blocked:true}).title,undefined);
 assert.equal(skipTitleOnce({setItem(){throw Error('bloqueado');}}),false);
});
test('sem a marca da página o jogo abre direto, sem tocar em nada',()=>{
 const t=createTitle({doc:{body:{dataset:{}},getElementById(){throw Error('não deveria procurar');}}});assert(!t.open);t.ready();t.close();t.fail('x');
});
test('botões só respondem com o jogo pronto, e cada um faz uma coisa',()=>{
 const {t,log,doc,el}=build();el('titlePlay').click();assert(t.open&&!el('titleModeList').children.length);
 t.ready();assert.equal(doc.body.dataset.title,'ready');
 el('titleOptions').click();el('titleQuit').click();assert(!el('titleBye').hidden&&el('titleMain').hidden);el('titleReturn').click();assert(!el('titleMain').hidden&&el('titleBye').hidden);
 el('titlePlay').click();assert.deepEqual(el('titleModeList').children.map(c=>c.text),['Carreira · Começar uma partida nova','Sandbox · Continuar de onde parou']);
 el('titleBack').click();assert(el('titleModes').hidden&&t.open);el('titlePlay').click();el('titleModeList').children[0].click();
 assert(!t.open);assert.equal(doc.body.dataset.title,undefined);assert.deepEqual(log,['opções','sair','jogar']);
});
test('escolher o outro modo abre uma vez só, e o menu continua até a página trocar',()=>{
 const {t,log,el}=build();t.ready();el('titlePlay').click();const b=el('titleModeList').children[1];b.click();b.click();assert.deepEqual(log,['abrir sandbox']);assert(t.open);
});
test('o foco só acompanha quem usa teclado',()=>{
 const {t,on,el}=build();el('titleMain').append(el('titlePlay'));t.ready();assert.equal(el('titlePlay').focused,0);
 on.keydown();el('titleQuit').click();el('titleReturn').click();assert.equal(el('titlePlay').focused,1);on.pointerdown();el('titleQuit').click();el('titleReturn').click();assert.equal(el('titlePlay').focused,1);
});
test('toda imagem e fonte do menu existe, e a cena tem versão deitada e em pé',()=>{
 const css=readFileSync(new URL('../agro.css',import.meta.url),'utf8'),menu=css.slice(css.indexOf('/* Menu inicial'));
 const files=[...menu.matchAll(/url\("\.\/([^"?]+)/g),...html.slice(html.indexOf('id="titleScreen"'),html.indexOf('id="titleVersion"')).matchAll(/src="\.\/([^"?]+)/g)].map(m=>m[1]);
 assert(files.length>12);for(const f of new Set(files))assert(readFileSync(new URL('../'+f,import.meta.url)).length>500,f);
 for(const n of ['fazenda','pas','trigo','canola'])for(const s of ['','-alta'])assert(files.includes(`modelos/tela-${n}${s}.webp`),n+s);
});

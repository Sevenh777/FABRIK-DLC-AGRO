import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import * as T from 'three';
import {GRAPHICS_KEY,GRAPHICS_GROUPS,GRAPHICS_PRESETS,PLANTS,normalizeGraphics,readGraphics,writeGraphics,presetOf,applyPreset,usesEffects,createTrialGuard} from '../graphics-settings-001.js';
import {createGraphics} from '../graphics-001.js';
const store=(start={})=>{const m=new Map(Object.entries(start));return {m,getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)};};
const options=GRAPHICS_GROUPS.flatMap(g=>g.options);

test('predefinições só usam opções e valores que existem no menu',()=>{
 for(const [id,p] of Object.entries(GRAPHICS_PRESETS)){
  assert.deepEqual(Object.keys(p.values).sort(),options.map(o=>o.id).sort());
  for(const o of options)assert(o.values.some(([v])=>v===p.values[o.id]),id+' '+o.id);
  assert.equal(presetOf(p.values),id);assert(PLANTS[p.values.plants]);
 }
});
test('celular começa na Clássica, computador na Média, e valor inválido não passa',()=>{
 assert.equal(presetOf(readGraphics(store(),true)),'classic');assert.equal(presetOf(readGraphics(store(),false)),'medium');
 assert.equal(presetOf(readGraphics(store({[GRAPHICS_KEY]:'{quebrado'}),true)),'classic');
 assert.equal(presetOf(readGraphics(null,true)),'classic');assert.equal(writeGraphics(null,{}),false);
 const s=normalizeGraphics({shadows:'high',ao:'inexistente',extra:1},true);
 assert.equal(s.shadows,'high');assert.equal(s.ao,'off');assert(!('extra'in s));assert.equal(presetOf(s),'custom');
 const kept=store();writeGraphics(kept,s);assert.deepEqual(readGraphics(kept,false),s);
});
test('trocar de qualidade preserva posição do sol e contador de FPS',()=>{
 const s=applyPreset({...GRAPHICS_PRESETS.classic.values,time:'evening',fps:'on'},'high');
 assert.equal(s.time,'evening');assert.equal(s.fps,'on');assert.equal(presetOf(s),'high');
 assert(!usesEffects(GRAPHICS_PRESETS.classic.values)&&!usesEffects(GRAPHICS_PRESETS.light.values)&&usesEffects(s));
});
test('fechamento durante o teste de gráficos pesados é percebido na abertura seguinte',()=>{
 const s=store(),a=createTrialGuard(s);assert(!a.failed);a.begin();assert(createTrialGuard(s).failed);a.end();assert(!createTrialGuard(s).failed);
});
function stage(settings){
 const scene=new T.Scene();scene.background=new T.Color(0xa5bfcc);scene.fog=new T.FogExp2(0xa5bfcc,.0065);
 const sun=new T.DirectionalLight(0xffead1,2.3),ambient=new T.HemisphereLight(0xf7f6e2,0x6d7758,2.5),camera=new T.PerspectiveCamera(47,1,.05,650);
 sun.position.set(-66,108,-24);scene.add(sun,ambient);camera.position.set(0,2,5);camera.updateMatrixWorld();
 // WebGL 2 sem cor de ponto flutuante: sombras funcionam, luz realista e efeitos ficam de fora.
 const renderer={capabilities:{isWebGL2:true},extensions:{has:()=>false},shadowMap:{},drawn:0,render(){this.drawn++;}};
 return {scene,sun,ambient,camera,renderer,g:createGraphics({renderer,scene,camera,sun,ambient,settings})};
}
test('Clássica com o dia parado devolve exatamente a luz calculada pelo clima',()=>{
 const {scene,sun,ambient,camera,renderer,g}=stage({...GRAPHICS_PRESETS.classic.values,time:'day'});
 g.look.sun.intensity=1.1;g.look.ambient.intensity=1.9;g.look.fog.density=.02;g.look.background.setHex(0x556676);g.look.fog.color.setHex(0x556676);
 g.update(.03,new T.Vector3(),0);g.render(scene,camera);
 assert.equal(sun.intensity,1.1);assert.equal(ambient.intensity,1.9);assert.equal(scene.fog.density,.02);assert.equal(scene.background.getHex(),0x556676);
 assert.equal(sun.color.getHex(),0xffead1);assert(!renderer.shadowMap.enabled&&!sun.castShadow);assert.equal(renderer.drawn,1);
 assert(sun.position.clone().normalize().distanceTo(new T.Vector3(-66,108,-24).normalize())<1e-6);
});
test('aparelho sem efeitos avançados mantém a luz clássica e aceita sombras',()=>{
 const {scene,sun,camera,renderer,g}=stage(GRAPHICS_PRESETS.ultra.values);
 const box=new T.Mesh(new T.BoxGeometry(),new T.MeshStandardMaterial()),bolt=new T.Mesh(new T.BoxGeometry(.02,.02,.02),new T.MeshStandardMaterial()),glass=new T.Mesh(new T.BoxGeometry(),new T.MeshStandardMaterial({transparent:true})),ground=new T.Mesh(new T.PlaneGeometry(),new T.MeshStandardMaterial());ground.name='continuous_terrain';
 const person=new T.Group(),hand=bolt.clone();person.userData.wholeShadow=true;person.add(hand);scene.add(box,bolt,glass,ground,person);scene.updateMatrixWorld(true);
 g.update(.03,new T.Vector3(40,0,40),0);g.render(scene,camera);
 assert(!g.full&&g.shadows&&renderer.shadowMap.enabled&&sun.castShadow);assert.equal(renderer.toneMapping,T.NoToneMapping);assert.equal(renderer.drawn,1);
 assert(box.castShadow&&box.receiveShadow);assert(!bolt.castShadow&&hand.castShadow,'só o jogador projeta também as peças miúdas');assert(!glass.castShadow);assert(!ground.castShadow&&ground.receiveShadow);
 const near=sun.target.position.distanceTo(new T.Vector3(40,0,40));assert(near<sun.shadow.camera.right,'a área de sombra acompanha o jogador');
 g.configure({...GRAPHICS_PRESETS.light.values});g.update(.03,new T.Vector3(),0);assert.equal(sun.shadow.mapSize.x,1024);
 g.configure(GRAPHICS_PRESETS.classic.values);g.update(.03,new T.Vector3(),0);assert(!sun.castShadow&&!renderer.shadowMap.enabled);
});
test('efeitos leem a profundidade em alta precisão, sem a qual o celular mostra faixas pretas',()=>{
 const src=readFileSync(new URL('../graphics-001.js',import.meta.url),'utf8');
 assert(src.includes("PRECISE='precision highp float;precision highp sampler2D;"));assert(src.includes('fragmentShader:PRECISE+fragmentShader'));
});
test('Com sombra, cada desenho conta como quadro novo para os esqueletos',()=>{
 // O Three só refaz a pele quando o número do quadro muda, e o passe de sombra adianta esse número.
 const {camera,scene,renderer,g}=stage(GRAPHICS_PRESETS.light.values),seen=new Set();let skins=0;
 renderer.info={render:{frame:0}};
 renderer.render=()=>{const n=renderer.info.render;if(!seen.has(n.frame)){seen.add(n.frame);skins++;}n.frame++;if(renderer.shadowMap.needsUpdate)seen.add(n.frame);renderer.shadowMap.needsUpdate=false;};
 for(let i=0;i<20;i++){g.update(.03,new T.Vector3(),5);g.render(scene,camera);}
 assert.equal(skins,20);
});

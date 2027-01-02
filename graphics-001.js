// Luz, sombras, céu e efeitos de imagem. Só apresentação: nada aqui altera regras, física ou save.
import * as T from 'three';
import {createVehicleRenderBatches} from './render-batches-001.js?v=002';
import {usesEffects} from './graphics-settings-001.js?v=002';
import {dayLook} from './day-cycle-001.js?v=002';
import {createNightSky} from './night-sky-001.js?v=001';
import {dimUnlit} from './unlit-001.js?v=001';

// As sombras somem aos poucos na borda da área coberta, em vez de cortar em linha reta.
const chunk=T.ShaderChunk?.shadowmap_pars_fragment;
if(chunk&&!chunk.includes('agroEdge'))T.ShaderChunk.shadowmap_pars_fragment=chunk.replace(/(float getShadow\([\s\S]*?)return shadow;/,
 '$1vec2 agroEdge=abs(shadowCoord.xy-0.5);return mix(shadow,1.0,smoothstep(0.40,0.495,max(agroEdge.x,agroEdge.y)));');

const rad=Math.PI/180,dir=(azimuth,height)=>new T.Vector3(Math.cos(azimuth*rad)*Math.cos(height*rad),Math.sin(height*rad),Math.sin(azimuth*rad)*Math.cos(height*rad));
const HOURS={
 morning:{dir:dir(-28,27),sun:0xffdfae,power:3.3,zenith:0x4d86c2,horizon:0xe9dcc6,sky:0xd6e2f2,ground:0x71684a,fill:1.05},
 day:{dir:dir(200,41),sun:0xfff0d6,power:3.5,zenith:0x2f74bf,horizon:0xc3dae8,sky:0xd6e2ee,ground:0x6f7050,fill:.95},
 evening:{dir:dir(208,17),sun:0xffb067,power:3.7,zenith:0x466fa9,horizon:0xf2bf8e,sky:0xdcd3e2,ground:0x7a5f45,fill:1.1}
};
// small: peças menores que isto não projetam sombra; skip: quadros entre atualizações.
const SHADOWS={low:{size:1024,type:T.PCFShadowMap,span:.8,small:.55,skip:2},medium:{size:2048,type:T.PCFSoftShadowMap,span:1,small:.2,skip:1},high:{size:4096,type:T.PCFSoftShadowMap,span:1.25,small:.06,skip:1}};
const CLEAR_SUN=2.3;

const SKY_VERTEX=`varying vec3 vDir;void main(){vDir=(modelMatrix*vec4(position,0.0)).xyz;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*vDir,1.0);gl_Position.z=gl_Position.w*0.9999999;}`;
const SKY_FRAGMENT=`varying vec3 vDir;uniform vec3 zenith,horizon,below,sunDir,sunColor;uniform float clear,time,disc,lumen;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.0;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+17.1;a*=.5;}return s;}
void main(){
 vec3 d=normalize(vDir);float up=max(d.y,0.0);
 vec3 c=mix(horizon,zenith,1.0-exp(-up*3.4));
 float s=max(dot(d,sunDir),0.0),rise=smoothstep(0.0,0.09,up);
 c+=sunColor*(pow(s,5.0)*.10+pow(s,48.0)*.32)*clear*rise*mix(.28,1.0,lumen);
 c+=sunColor*smoothstep(.99955,.99985,s)*14.0*disc*clear*step(.5,lumen);
 if(d.y>0.015){
  vec2 p=d.xz/(d.y+.16)*1.25+vec2(time*.006,time*.0024);
  float n=fbm(p),cover=mix(.30,.50,clear);
  float m=smoothstep(cover,cover+.26,n)*smoothstep(.015,.20,d.y);
  float lit=m>0.0?clamp(.62+(fbm(p+sunDir.xz*.16)-n)*-1.6,.35,1.15):0.0;
  vec3 cloud=mix(horizon*.72,(vec3(1.0)*.55+sunColor*.62)*lumen+horizon*.55*(1.0-lumen),clear)*lit;
  c=mix(c,cloud,m*mix(.55,.82,clear));
 }
 c=mix(c,below,smoothstep(0.0,-0.03,d.y));
 gl_FragColor=vec4(c,1.0);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;

const QUAD='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.0,1.0);}';
// Celulares leem texturas em baixa precisão se nada for pedido. Na profundidade isso vira
// degraus: o chão passa a "fazer sombra em si mesmo", em faixas e manchas pretas.
const PRECISE='precision highp float;precision highp sampler2D;\n';
const DEPTH=`uniform sampler2D tDepth;uniform float near,far;
float dist(vec2 uv){return near*far/(near+(1.0-texture2D(tDepth,uv).r)*(far-near));}`;
const AO_FRAGMENT=`varying vec2 vUv;${DEPTH}uniform vec2 px,lens;uniform float radius;
vec3 at(vec2 uv){float z=dist(uv);return vec3((uv*2.0-1.0)*lens*z,-z);}
void main(){
 vec3 p=at(vUv);float z=-p.z;
 if(z>60.0){gl_FragColor=vec4(1.0);return;}
 vec3 l=p-at(vUv-vec2(px.x,0)),r=at(vUv+vec2(px.x,0))-p,b=p-at(vUv-vec2(0,px.y)),t=at(vUv+vec2(0,px.y))-p;
 vec3 n=normalize(cross(abs(l.z)<abs(r.z)?l:r,abs(b.z)<abs(t.z)?b:t));
 float turn=6.2831853*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 float reach=min(radius*.5/(lens.y*z),.11),sum=0.0,used=0.0;
 for(int i=0;i<SAMPLES;i++){
  float k=(float(i)+.5)/float(SAMPLES),a=float(i)*2.3999632+turn;
  vec2 uv=vUv+vec2(cos(a)*px.x/px.y,sin(a))*reach*sqrt(k);
  // Fora da tela não há informação: a amostra não conta, em vez de clarear ou escurecer a borda.
  if(uv.x<0.0||uv.y<0.0||uv.x>1.0||uv.y>1.0)continue;
  vec3 v=at(uv)-p;float d=length(v),near1=max(0.0,1.0-d/radius);
  used+=1.0;sum+=max(0.0,dot(v,n)/max(d,1e-4)-.10-.02*z/(d*60.0+1.0))*near1*near1;
 }
 float ao=1.0-min(1.0,sum/max(used,1.0)*5.6);
 gl_FragColor=vec4(vec3(mix(ao,1.0,smoothstep(32.0,60.0,z))),1.0);
}`;
const AO_BLUR=`varying vec2 vUv;uniform sampler2D tAO;${DEPTH}uniform vec2 px,step2;
void main(){float z=dist(vUv),slope=(dist(vUv+step2*px)-dist(vUv-step2*px))*.5,s=0.0,w=0.0;
 // A inclinação local entra na conta: o chão visto de lado também é suavizado, e o contorno não vaza.
 if(abs(slope)>.06*z)slope=0.0;
 for(int i=-4;i<=4;i++){float o=float(i);vec2 uv=vUv+step2*px*o;float k=exp(-o*o*.11)*max(0.0,1.0-abs(dist(uv)-z-slope*o)/(.015*z+.02))+1e-4;s+=texture2D(tAO,uv).r*k;w+=k;}
 gl_FragColor=vec4(vec3(s/w),1.0);}`;
const BRIGHT=`varying vec2 vUv;uniform sampler2D tMap;uniform vec2 px;
vec3 pick(vec2 o){vec3 c=min(texture2D(tMap,vUv+o*px).rgb,vec3(24.0));float l=max(c.r,max(c.g,c.b));return c*max(0.0,l-1.05)/max(l,.001)/(1.0+l*.12);}
void main(){gl_FragColor=vec4((pick(vec2(-1,-1))+pick(vec2(1,-1))+pick(vec2(-1,1))+pick(vec2(1,1)))*.25,1.0);}`;
const DOWN=`varying vec2 vUv;uniform sampler2D tMap;uniform vec2 px;void main(){vec3 c=texture2D(tMap,vUv).rgb*4.0;
 c+=texture2D(tMap,vUv+px).rgb+texture2D(tMap,vUv-px).rgb+texture2D(tMap,vUv+vec2(px.x,-px.y)).rgb+texture2D(tMap,vUv+vec2(-px.x,px.y)).rgb;gl_FragColor=vec4(c/8.0,1.0);}`;
const UP=`varying vec2 vUv;uniform sampler2D tMap;uniform vec2 px;void main(){vec3 c=vec3(0.0);
 c+=texture2D(tMap,vUv+vec2(-2,0)*px).rgb+texture2D(tMap,vUv+vec2(2,0)*px).rgb+texture2D(tMap,vUv+vec2(0,2)*px).rgb+texture2D(tMap,vUv+vec2(0,-2)*px).rgb;
 c+=2.0*(texture2D(tMap,vUv+vec2(-1,1)*px).rgb+texture2D(tMap,vUv+px).rgb+texture2D(tMap,vUv-px).rgb+texture2D(tMap,vUv+vec2(1,-1)*px).rgb);gl_FragColor=vec4(c/12.0,1.0);}`;
const RAYS=`varying vec2 vUv;uniform sampler2D tDepth;uniform vec2 sun;uniform float aspect;
void main(){vec2 stepv=(sun-vUv)/28.0*.92,uv=vUv+stepv*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));float s=0.0,w=1.0;
 for(int i=0;i<28;i++){vec2 q=(uv-sun)*vec2(aspect,1.0);if(uv.x>0.0&&uv.y>0.0&&uv.x<1.0&&uv.y<1.0)s+=step(.99999,texture2D(tDepth,uv).r)*exp(-dot(q,q)*7.0)*w;uv+=stepv;w*=.965;}
 gl_FragColor=vec4(vec3(s/28.0),1.0);}`;
const FINAL=`varying vec2 vUv;uniform sampler2D tScene,tAO,tBloom,tRays;uniform vec2 px;uniform vec3 rayColor;uniform float useAO,bloom,rays,sharp,sat,contrast,shade;
void main(){
 vec3 c=texture2D(tScene,vUv).rgb;
 if(sharp>0.0){vec3 a=texture2D(tScene,vUv+vec2(px.x,0)).rgb,b=texture2D(tScene,vUv-vec2(px.x,0)).rgb,d=texture2D(tScene,vUv+vec2(0,px.y)).rgb,e=texture2D(tScene,vUv-vec2(0,px.y)).rgb;
  c=clamp(c+(c-(a+b+d+e)*.25)*sharp,min(c,min(min(a,b),min(d,e))),max(c,max(max(a,b),max(d,e))));}
 // Escurece no máximo até o limite, e menos onde o sol bate: é uma sombra de luz ambiente.
 if(useAO>0.0)c*=1.0-(1.0-texture2D(tAO,vUv).r)*useAO*(1.0-.25*smoothstep(.15,.9,dot(c,vec3(.2126,.7152,.0722))));
 if(bloom>0.0)c+=texture2D(tBloom,vUv).rgb*bloom;
 if(rays>0.0)c+=rayColor*texture2D(tRays,vUv).r*rays;
 gl_FragColor=vec4(c,1.0);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 vec3 g=gl_FragColor.rgb;float l=dot(g,vec3(.2126,.7152,.0722));
 g=mix(vec3(l),g,sat);g=mix(g,g*g*(3.0-2.0*g),contrast);
 vec2 v=vUv-.5;g*=1.0-shade*smoothstep(.12,.62,dot(v,v)*1.35);
 g+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.0;
 gl_FragColor=vec4(clamp(g,0.0,1.0),1.0);
}`;

function createEffects(renderer){
 const quad=new T.Mesh(new T.PlaneGeometry(2,2)),stage=new T.Scene(),flat=new T.OrthographicCamera(-1,1,1,-1,0,1);
 quad.frustumCulled=false;stage.add(quad);
 const make=(fragmentShader,uniforms,extra={})=>new T.ShaderMaterial({vertexShader:QUAD,fragmentShader:PRECISE+fragmentShader,uniforms:Object.fromEntries(Object.entries(uniforms).map(([k,value])=>[k,{value}])),depthTest:false,depthWrite:false,toneMapped:false,...extra});
 const v=()=>new T.Vector2();
 const aoShader=n=>make(AO_FRAGMENT,{tDepth:null,near:.1,far:100,px:v(),lens:v(),radius:.62},{defines:{SAMPLES:n}});
 const mats={soft:aoShader(12),high:aoShader(24),blur:make(AO_BLUR,{tAO:null,tDepth:null,px:v(),step2:v(),near:.1,far:100}),bright:make(BRIGHT,{tMap:null,px:v()}),down:make(DOWN,{tMap:null,px:v()}),
  up:make(UP,{tMap:null,px:v()},{blending:T.AdditiveBlending,transparent:true}),rays:make(RAYS,{tDepth:null,sun:v(),aspect:1}),
  final:make(FINAL,{tScene:null,tAO:null,tBloom:null,tRays:null,px:v(),rayColor:new T.Color(),useAO:0,bloom:0,rays:0,sharp:0,sat:1,contrast:0,shade:0},{toneMapped:true})};
 let main=null,ao=null,ao2=null,sunRays=null,mips=[],key='';
 const size=new T.Vector2(),target=(w,h,type=T.HalfFloatType)=>new T.WebGLRenderTarget(Math.max(1,w),Math.max(1,h),{type,depthBuffer:false});
 function free(){for(const t of [main,ao,ao2,sunRays,...mips])if(t){t.depthTexture?.dispose();t.dispose();}main=ao=ao2=sunRays=null;mips=[];key='';}
 function prepare(s){
  renderer.getDrawingBufferSize(size);const w=size.x,h=size.y,next=[w,h,s.aa,s.ao!=='off',s.bloom,s.rays,s.light].join();
  if(next===key)return;free();key=next;
  main=new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,samples:Number(s.aa)});
  if(s.ao!=='off'||s.rays==='on'&&s.light==='real')main.depthTexture=new T.DepthTexture(w,h,T.UnsignedIntType);
  if(s.ao!=='off'){ao=target(w>>1,h>>1,T.UnsignedByteType);ao2=target(w>>1,h>>1,T.UnsignedByteType);}
  if(s.bloom==='on')for(let i=1;i<=5;i++)mips.push(target(w>>i,h>>i));
  if(s.rays==='on'&&s.light==='real')sunRays=target(w>>2,h>>2,T.UnsignedByteType);
 }
 function pass(material,to,clear=true){quad.material=material;renderer.setRenderTarget(to);renderer.autoClear=clear;renderer.render(stage,flat);}
 const texel=(u,t)=>u.value.set(1/t.width,1/t.height);
 return {free,render(scene,camera,s,sun){
  prepare(s);
  const auto=renderer.autoClear;
  renderer.setRenderTarget(main);renderer.autoClear=true;renderer.render(scene,camera);
  const f=mats.final.uniforms;
  if(ao){
   const m=mats[s.ao],u=m.uniforms,b=mats.blur.uniforms;
   u.tDepth.value=b.tDepth.value=main.depthTexture;texel(u.px,ao);texel(b.px,ao);
   u.lens.value.set(1/camera.projectionMatrix.elements[0],1/camera.projectionMatrix.elements[5]);
   u.near.value=b.near.value=camera.near;u.far.value=b.far.value=camera.far;
   pass(m,ao);b.tAO.value=ao.texture;b.step2.value.set(1,0);pass(mats.blur,ao2);b.tAO.value=ao2.texture;b.step2.value.set(0,1);pass(mats.blur,ao);
  }
  if(mips.length){
   let from=main;
   for(const [i,to] of mips.entries()){const m=i?mats.down:mats.bright;m.uniforms.tMap.value=from.texture;texel(m.uniforms.px,from);pass(m,to);from=to;}
   for(let i=mips.length-1;i>0;i--){mats.up.uniforms.tMap.value=mips[i].texture;texel(mats.up.uniforms.px,mips[i]);pass(mats.up,mips[i-1],false);}
  }
  if(sunRays&&sun){const u=mats.rays.uniforms;u.tDepth.value=main.depthTexture;u.sun.value.copy(sun.at);u.aspect.value=camera.aspect;pass(mats.rays,sunRays);f.rayColor.value.copy(sun.color);}
  f.tScene.value=main.texture;f.tAO.value=ao?.texture??null;f.tBloom.value=mips[0]?.texture??null;f.tRays.value=sunRays?.texture??null;texel(f.px,main);
  f.useAO.value=ao?(s.ao==='high'?.82:.55):0;f.bloom.value=mips.length?.16:0;f.rays.value=sunRays&&sun?sun.power:0;f.sharp.value=s.sharp==='on'?.55:0;
  f.sat.value=s.color==='vivid'?1.14:s.color==='cinema'?.92:1;f.contrast.value=s.color==='vivid'?.16:s.color==='cinema'?.38:0;f.shade.value=s.color==='cinema'?.42:0;
  pass(mats.final,null);renderer.autoClear=auto;
 }};
}

export function createGraphics({renderer,scene,camera,sun,ambient,settings}){
 // O clima continua calculando a luz clássica aqui; este módulo decide como mostrá-la.
 const vehicleBatches=createVehicleRenderBatches(scene);
 const look={glow:0,sun:{intensity:sun.intensity},ambient:{intensity:ambient.intensity},background:scene.background.clone(),fog:{color:scene.fog.color.clone(),density:scene.fog.density}};
 const classic={sun:sun.color.clone(),dir:sun.position.clone().normalize(),position:sun.position.clone(),sky:ambient.color.clone(),ground:ambient.groundColor.clone()};
 // Sem WebGL 2 com cor de ponto flutuante, só o visual clássico com sombras fica disponível.
 const gl2=renderer.capabilities?.isWebGL2===true,floats=gl2&&(renderer.extensions.has('EXT_color_buffer_float')||renderer.extensions.has('EXT_color_buffer_half_float'));
 let s=settings,effects=null,sky=null,environment=null,pmrem=null,envKey='',scan=0,clock=0,lost=false,turn=0,shine=1;
 const lightDir=new T.Vector3(),center=new T.Vector3(),ahead=new T.Vector3(),side=new T.Vector3(),top=new T.Vector3(),view=new T.Vector3();
 const zenith=new T.Color(),horizon=new T.Color(),tint=new T.Color(),up=new T.Vector3(0,1,0),sunScreen={at:new T.Vector2(),color:new T.Color(),power:0};
 scene.add(sun.target);
 // Hora mostrada: o relógio da partida, ou uma hora fixa escolhida nas opções.
 let clockHour=12,frame=null,dimmed=-1;const night=createNightSky(scene),white=new T.Color(1,1,1),dusk=new T.Color(),pale=new T.Color(),arc=new T.Vector3();
 function currentHour(){
  if(HOURS[s.time]){frame=null;return HOURS[s.time];}
  const now=Math.round((s.time==='night'?.6:clockHour)*100)/100;
  if(frame?.hour!==now){const d=dayLook(now);frame={...d,hour:now,dir:arc.clone().set(d.arc.x,d.arc.y,d.arc.z).normalize(),key:'h'+Math.floor(now*4)};}
  return frame;
 }
 const real=()=>floats&&!lost&&s.light==='real',shadowed=()=>gl2&&!lost&&s.shadows!=='off';
 renderer.domElement?.addEventListener?.('webglcontextlost',e=>{e.preventDefault?.();lost=true;api.onLost?.();});
 renderer.domElement?.addEventListener?.('webglcontextrestored',()=>{
  // Tudo o que estava na placa de vídeo se perdeu: recria do zero com a escolha vigente.
  lost=false;effects=null;pmrem=null;environment=null;envKey='';scene.environment=null;sun.shadow.map=null;api.onRestored?.();
 });
 function skyMaterial(){return new T.ShaderMaterial({vertexShader:SKY_VERTEX,fragmentShader:SKY_FRAGMENT,side:T.BackSide,depthWrite:false,fog:false,
  uniforms:{zenith:{value:new T.Color()},horizon:{value:new T.Color()},below:{value:new T.Color()},sunDir:{value:new T.Vector3()},sunColor:{value:new T.Color()},clear:{value:1},time:{value:0},disc:{value:1},lumen:{value:1}}});}
 function makeSky(){
  const g=new T.SphereGeometry(1,32,20),dome=new T.Mesh(g,skyMaterial());dome.name='Céu realista';dome.frustumCulled=false;dome.renderOrder=900;dome.castShadow=dome.receiveShadow=false;dome.userData.noShadow=true;scene.add(dome);
  const probe=new T.Scene(),ball=new T.Mesh(g,skyMaterial());ball.scale.setScalar(20);ball.frustumCulled=false;probe.add(ball);
  sky={dome,probe,ball};
 }
 function dropSky(){
  scene.environment=null;environment?.dispose();environment=null;envKey='';pmrem?.dispose();pmrem=null;
  if(sky){sky.dome.removeFromParent();sky.dome.geometry.dispose();sky.dome.material.dispose();sky.ball.material.dispose();sky=null;}
 }
 function paint(material,hour,clear){
  const u=material.uniforms;u.zenith.value.copy(zenith);u.horizon.value.copy(horizon);u.sunDir.value.copy(hour.dir);u.sunColor.value.setHex(hour.sun);u.clear.value=clear;u.time.value=clock;u.lumen.value=hour.lumen??1;
 }
 function realistic(){
  if(!sky)makeSky();
  const hour=currentHour(),level=Math.min(1.2,look.sun.intensity/CLEAR_SUN),t=Math.min(1,Math.max(0,(level-.38)/.55)),clear=t*t*(3-2*t);
  dusk.setHex(frame?.tint??0xffffff);pale.copy(white).lerp(tint.setHex(0x8fa9dc),frame?.night??0);shine=clear;
  // Céu fechado puxa para a cor do clima do jogo; céu limpo, para a hora escolhida.
  zenith.copy(look.background).multiplyScalar(.82).multiply(dusk).lerp(tint.setHex(hour.zenith),clear);
  horizon.copy(look.background).multiplyScalar(1.05).multiply(dusk).lerp(tint.setHex(hour.horizon),clear);
  sun.color.setHex(0xe6ebef).multiply(pale).lerp(tint.setHex(hour.sun),clear);sun.intensity=hour.power*level*(.62+.38*clear)+look.glow*1.4*(frame?.night??0);
  ambient.color.setHex(0xdde4ea).multiply(pale).lerp(tint.setHex(hour.sky),clear);ambient.groundColor.setHex(hour.ground);
  ambient.intensity=hour.fill*(.75+.25*look.ambient.intensity/2.5)*(1.18-.18*clear);
  scene.fog.color.copy(horizon);scene.fog.density=look.fog.density*.72;scene.background.copy(horizon);
  sky.dome.material.uniforms.below.value.copy(horizon);paint(sky.dome.material,hour,clear);
  lightDir.copy(hour.dir);
  // O mapa de reflexo só é refeito quando a luz muda de verdade.
  const key=(frame?.key??s.time)+Math.round(clear*7)+':'+Math.round(level*7);
  if(key!==envKey&&(!environment||clock-(environment.userTime??0)>1.2)){
   pmrem??=new T.PMREMGenerator(renderer);
   const m=sky.ball.material;m.uniforms.below.value.setHex(hour.ground).multiplyScalar(.55);m.uniforms.disc.value=0;paint(m,hour,clear);
   m.uniforms.zenith.value.lerp(horizon,.45).multiplyScalar(.6);m.uniforms.horizon.value.multiplyScalar(.6);const next=pmrem.fromScene(sky.probe,.02,.1,100);next.userTime=clock;environment?.dispose();environment=next;envKey=key;scene.environment=next.texture;
  }
 }
 function classicLook(){
  if(sky)dropSky();
  scene.background.copy(look.background);scene.fog.color.copy(look.fog.color);scene.fog.density=look.fog.density;
  sun.color.copy(classic.sun);sun.intensity=look.sun.intensity;ambient.color.copy(classic.sky);ambient.groundColor.copy(classic.ground);ambient.intensity=look.ambient.intensity;lightDir.copy(classic.dir);
  currentHour();shine=Math.min(1,Math.max(0,(look.sun.intensity/CLEAR_SUN-.38)/.55));dusk.setHex(frame?.tint??0xffffff);
  if(!frame)return;
  // A cor de cada hora entra por cima da luz clássica; no meio do dia ela é neutra.
  const away=1-Math.min(1,Math.max(0,(frame.sunMul-.9)/.1)),b=look.background,light=Math.min(1,(b.r+b.g+b.b)/1.47);
  tint.setHex(frame.horizon).multiplyScalar(light*(1-.3*frame.night));
  scene.background.multiply(dusk).lerp(tint,.65*away);scene.fog.color.multiply(dusk).lerp(tint,.65*away);
  sun.color.lerp(tint.setHex(frame.sun),away);sun.intensity=look.sun.intensity*frame.sunMul+look.glow*.7*frame.night;
  ambient.color.lerp(tint.setHex(frame.sky),away);ambient.groundColor.lerp(tint.setHex(frame.ground),away*.8);ambient.intensity*=frame.hemiMul;
  lightDir.copy(frame.dir);
 }
 const lit=m=>m&&(m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial);
 // Modelos aparecem durante a partida (máquinas, obras, lavoura): a varredura marca os novos.
 function markShadows(o=scene,whole=false){
  if(o===camera||o.userData.noShadow)return;
  whole||=o.userData.wholeShadow===true;
  if(o.isMesh&&o.userData.gfxShadow!==s.shadows){
   o.userData.gfxShadow=s.shadows;
   const list=[].concat(o.material),solid=list.every(m=>lit(m)&&!m.transparent);
   if(list.some(lit))o.receiveShadow=true;
   if(solid&&!o.userData.terrain&&!o.userData.groundCover&&!/^(continuous_terrain|river_bank|water_surface|agro-soil|Água)/.test(o.name)){
    // Muitas peças miúdas custam um desenho cada e quase não aparecem na sombra.
    let big=whole||o.isInstancedMesh;
    if(!big){if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();big=o.geometry.boundingSphere.radius*o.matrixWorld.getMaxScaleOnAxis()>=SHADOWS[s.shadows].small;}
    o.castShadow=big;
   }
  }
  for(const c of o.children)markShadows(c,whole);
 }
 function placeShadow(focus,distance){
  const q=SHADOWS[s.shadows],shadow=sun.shadow;
  const now=performance.now();if(now>=scan){scan=now+600;markShadows();}
  // Degraus fixos de alcance evitam que a borda das sombras "ferva" durante o zoom.
  const span=Math.min(150,Math.max(26,distance*1.65)*q.span),radius=1.25**Math.ceil(Math.log(span)/Math.log(1.25));
  camera.getWorldDirection(ahead);ahead.y=0;if(ahead.lengthSq()>1e-4)ahead.normalize();
  center.copy(focus).addScaledVector(ahead,radius*(distance>14?.1:.5));
  side.crossVectors(up,lightDir).normalize();top.crossVectors(lightDir,side);
  const texel=2*radius/q.size,snap=v=>{const d=center.dot(v);center.addScaledVector(v,Math.round(d/texel)*texel-d);};
  snap(side);snap(top);
  renderer.shadowMap.needsUpdate=turn++%q.skip===0;
  sun.position.copy(center).addScaledVector(lightDir,190);sun.target.position.copy(center);sun.target.updateMatrixWorld();
  const c=shadow.camera;
  if(c.right!==radius){c.left=c.bottom=-radius;c.right=c.top=radius;c.near=5;c.far=420;c.updateProjectionMatrix();}
  shadow.normalBias=Math.max(.025,texel*1.3);shadow.bias=-.00035;
  if(shadow.mapSize.x!==q.size){shadow.mapSize.set(q.size,q.size);shadow.map?.dispose();shadow.map=null;}
 }
 function configure(next){
  s=next;envKey='';scan=0;if(!gl2)return;
  const on=shadowed();renderer.shadowMap.enabled=on;sun.castShadow=on;
  if(on){renderer.shadowMap.type=SHADOWS[s.shadows].type;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;turn=0;}
  else{sun.shadow.map?.dispose();sun.shadow.map=null;}
  renderer.toneMapping=real()?T.ACESFilmicToneMapping:T.NoToneMapping;renderer.toneMappingExposure=1;
  if(!floats||!usesEffects(s)){effects?.free();}
  // O tipo de sombra faz parte do programa: materiais já compilados precisam ser refeitos.
  scene.traverse(o=>{if(o.material)for(const m of [].concat(o.material))m.needsUpdate=true;});
 }
 function update(dt,focus,distance){
  clock+=dt;
  if(real())realistic();else classicLook();
  night.update(frame?.night??0,shine,frame?.arc??{moon:false,x:0,y:1,z:0},clock,renderer.getPixelRatio?.()??1);
  const key=dusk.getHex();if(key!==dimmed){dimmed=key;dimUnlit(dusk);}
  if(shadowed())placeShadow(focus,distance);
  else{sun.position.copy(lightDir).multiplyScalar(130);sun.target.position.set(0,0,0);sun.target.updateMatrixWorld();}
 }
 function sunOnScreen(){
  if(s.rays!=='on'||!real())return null;
  camera.getWorldDirection(view);const facing=view.dot(lightDir),clear=sky?.dome.material.uniforms.clear.value??0;
  if(facing<.12||clear<.08)return null;
  ahead.copy(camera.position).addScaledVector(lightDir,300).project(camera);
  sunScreen.at.set(ahead.x*.5+.5,ahead.y*.5+.5);
  const off=Math.max(Math.abs(ahead.x),Math.abs(ahead.y)),fade=Math.min(1,Math.max(0,(1.9-off)/.8));
  sunScreen.power=.72*fade*clear;sunScreen.color.copy(sun.color);return fade>0?sunScreen:null;
 }
 function render(target,cam){
  // O Three atualiza cada esqueleto uma vez por número de quadro, e o passe de sombra já conta para o quadro
  // seguinte. Quando a sombra pula um quadro (na Leve), a pele ficava atrasada e o chapéu saía da cabeça.
  const count=renderer.info?.render;if(count&&shadowed())count.frame++;
  const draw=()=>{if(!floats||lost||!usesEffects(s)){renderer.render(target,cam);return;}
   effects??=createEffects(renderer);effects.render(target,cam,s,sunOnScreen());};
  if(target===scene)vehicleBatches.render(draw);else draw();
 }
 const api={look,setHour(h){clockHour=h;},get night(){return frame?.night??0;},get tint(){return dusk;},get dim(){return (dusk.r+dusk.g+dusk.b)/3;},configure,update,render,get full(){return floats;},get shadows(){return gl2;},onLost:null,onRestored:null};
 configure(settings);return api;
}

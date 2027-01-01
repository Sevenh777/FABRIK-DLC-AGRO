// Lua e estrelas, nas duas aparências do céu. Desenhadas no fundo, sem pesar nem sombrear.
import * as T from 'three';
const END='\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n';
const FAR='vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*dir,1.0);p.z=p.w*.9999998;gl_Position=p;';
export function createNightSky(scene){
 const root=new T.Group();root.name='Céu da noite';root.visible=false;root.userData.noShadow=true;scene.add(root);
 const N=420,at=new Float32Array(N*3),look=new Float32Array(N*2);let seed=77123;
 const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 for(let i=0;i<N;i++){
  const y=.05+.95*rand(),a=rand()*Math.PI*2,r=Math.sqrt(1-y*y),big=rand();
  at.set([Math.cos(a)*r,y,Math.sin(a)*r],i*3);look[i*2]=big>.94?3.1:big>.7?2.1:1.35;look[i*2+1]=rand()*6.28;
 }
 const geometry=new T.BufferGeometry();geometry.setAttribute('position',new T.BufferAttribute(at,3));geometry.setAttribute('look',new T.BufferAttribute(look,2));
 const uniforms={power:{value:0},time:{value:0},pixels:{value:1}};
 const stars=new T.Points(geometry,new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,fog:false,blending:T.AdditiveBlending,
  vertexShader:`attribute vec2 look;uniform float power,time,pixels;varying float vA;void main(){vec3 dir=position;${FAR}gl_PointSize=look.x*pixels;vA=power*smoothstep(.04,.22,dir.y)*(.62+.38*sin(time*.9+look.y));}`,
  fragmentShader:`varying float vA;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(.82,.9,1.0),vA*smoothstep(.5,.12,d));${END}}`}));
 stars.name='Estrelas';stars.frustumCulled=false;stars.renderOrder=901;
 const moonU={power:{value:0},to:{value:new T.Vector3(0,1,0)}};
 const moon=new T.Mesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({uniforms:moonU,transparent:true,depthWrite:false,fog:false,side:T.DoubleSide,
  vertexShader:`uniform vec3 to;varying vec2 vAt;void main(){vAt=position.xy*2.0;vec3 s=normalize(cross(vec3(0,1,0),to)),u=cross(to,s);vec3 dir=to+(s*position.x+u*position.y)*.36;${FAR}}`,
  fragmentShader:`uniform float power;varying vec2 vAt;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){float d=length(vAt)/.24,disc=smoothstep(1.03,.97,d),halo=exp(-max(d-1.0,0.0)*1.25)*smoothstep(4.1,2.2,d)*.30;
 vec2 q=vAt/.24;float sea=smoothstep(.42,.66,n(q*1.7+3.1)*.7+n(q*4.3)*.3);
 vec3 c=mix(vec3(.96,.95,.88),vec3(.60,.64,.70),sea*.75)*(1.0-.18*d*d);
 gl_FragColor=vec4(mix(vec3(.55,.68,.95),c,disc),power*max(disc,halo));${END}}`}));
 moon.name='Lua';moon.frustumCulled=false;moon.renderOrder=902;root.add(stars,moon);
 return {root,update(night,clear,arc,time,pixels){
  root.visible=night>.02&&clear>.02;if(!root.visible)return;
  uniforms.power.value=night*clear;uniforms.time.value=time;uniforms.pixels.value=pixels;
  moon.visible=arc.moon;moonU.power.value=night*clear;moonU.to.value.set(arc.x,arc.y,arc.z).normalize();
 }};
}

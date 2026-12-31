import * as T from 'three';
import {createLogisticsVisual} from '../agro-logistics-visual-001.js';
import {performance} from 'node:perf_hooks';
{
 const scene=new T.Scene(),world={coords:i=>({x:i%192,z:Math.floor(i/192)})},nodes=new Map(),moves=new Map();
 for(let z=12;z<180;z+=6)for(let x=10;x<182;x++){const i=z*192+x;nodes.set(i,{type:'belt',dir:0,item:x%2?'wheat':null});}
 const net={nodes,moves,curve:()=>0,outputCell:i=>i};
 const visual=createLogisticsVisual(scene,world,net,()=>0),stat=[];
 for(let i=0;i<7;i++){const t=performance.now();visual.sync();stat.push(performance.now()-t);}
 const camera=new T.PerspectiveCamera(45,915/412,.1,180);camera.position.set(90,18,110);camera.lookAt(90,0,90);camera.updateMatrixWorld();const pv=new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse),frustum=new T.Frustum().setFromProjectionMatrix(pv);
 visual.update(.5,.03,null,camera);scene.updateMatrixWorld();
 let calls=0,tri=0,all=0;
 visual.root.children[0].traverse(o=>{if(!o.isMesh)return;const n=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.count??1);all+=n;if(!o.frustumCulled||frustum.intersectsObject(o)){calls++;tri+=n;}});
 const times=[];for(let i=0;i<15;i++){const t=performance.now();visual.update(.5,.03,null,camera);times.push(performance.now()-t);}
 const median=x=>x.sort((a,b)=>a-b)[Math.floor(x.length/2)];
 console.log(JSON.stringify({nodes:nodes.size,syncMs:median(stat.slice(2)),updateMs:median(times.slice(3)),calls,tri,all}));
}

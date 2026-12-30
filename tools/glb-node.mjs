// GLB reais do jogo para os testes. O Node não decodifica imagem, então só a textura da camisa sai.
import {readFileSync} from 'node:fs';
export function glbBytes(name){
 const b=readFileSync(new URL('../modelos/'+name+'.glb',import.meta.url)),n=b.readUInt32LE(12),json=JSON.parse(b.subarray(20,20+n));
 for(const k of ['images','textures','samplers'])delete json[k];
 for(const m of json.materials)delete m.pbrMetallicRoughness.baseColorTexture;
 let text=JSON.stringify(json);while(Buffer.byteLength(text)%4)text+=' ';
 const body=Buffer.from(text),rest=b.subarray(20+n),head=Buffer.from(b.subarray(0,20));
 head.writeUInt32LE(20+body.length+rest.length,8);head.writeUInt32LE(body.length,12);
 const all=Buffer.concat([head,body,rest]);return all.buffer.slice(all.byteOffset,all.byteOffset+all.length);
}

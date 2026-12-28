import assert from 'node:assert/strict';
import {unlinkSync} from 'node:fs';
import {entry,key,storage} from './sandbox-harness.mjs';
try{
 storage.set(key,'sandbox-anterior');
 location.search='?visita=pequeno';
 const game=await import(entry.href+'?pequeno');
 assert.equal(game.mode,'compact');
 assert.notEqual(game.AGRO_SAVE_KEY,key);
 game.save();assert.equal(storage.get(key),'sandbox-anterior');
 assert(storage.has(game.AGRO_SAVE_KEY));
 const pose=JSON.parse(storage.get(game.AGRO_SAVE_KEY)).compact.pose;
 assert(!game.vehicleCovers('bike',game.campAux.bike.pose,pose.x,pose.z,.5));
}finally{unlinkSync(entry);}

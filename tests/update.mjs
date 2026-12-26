import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {beforeUpdate,newerVersion,pageVersion,startUpdater,updateUrl} from '../update-001.js';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const page=v=>'<small id="labVersion">LAB '+v+' · SANDBOX</small>';
async function start(version,options={}){
 const els={},went=[],events={};
 for(const [,id] of html.matchAll(/id="([^"]+)"/g))els[id]={hidden:id==='updateNotice',disabled:false,textContent:''};
 els.labVersion.textContent='LAB 0.1.139 · CARREIRA';
 const server={version,fail:false};
 const doc={hidden:false,getElementById:id=>els[id],addEventListener:(n,f)=>events[n]=f};
 const real=globalThis.setInterval;globalThis.setInterval=()=>0;
 const done=startUpdater({doc,page:{href:'https://exemplo.test/agro/?modo=carreira&v=01139',replace:u=>went.push(u)},
  load:async(u,o)=>{assert.equal(o.cache,'no-store');if(server.fail)throw Error('offline');return {ok:true,text:async()=>page(server.version)};},...options});
 globalThis.setInterval=real;await done;
 return {els,went,server,doc,events};
}
const tick=()=>new Promise(r=>setTimeout(r,5));
test('version comparison is numeric and the published page exposes its version',()=>{
 assert(newerVersion('0.1.140','0.1.139'));assert(newerVersion('0.2.0','0.1.999'));assert(newerVersion('0.1.100','0.1.99'));
 assert(!newerVersion('0.1.139','0.1.139'));assert(!newerVersion('0.1.138','0.1.139'));assert(!newerVersion('x','0.1.1'));
 assert.match(pageVersion(html),/^0\.1\.\d+$/);assert.equal(pageVersion('<p>erro</p>'),null);
 const u=new URL(updateUrl('https://exemplo.test/agro/?modo=carreira&v=01139','0.1.140',7));
 assert.equal(u.searchParams.get('modo'),'carreira');assert.equal(u.searchParams.get('v'),'01140');
});
test('a new version is announced, postponed once and shown again only on request or for another version',async()=>{
 const {els,server,events}=await start('0.1.140');
 assert(!els.updateNotice.hidden);assert.match(els.updateVersion.textContent,/0\.1\.139 → LAB 0\.1\.140/);
 els.updateLater.onclick();events.visibilitychange();await tick();assert(els.updateNotice.hidden);
 els.checkUpdate.onclick();await tick();assert(!els.updateNotice.hidden);
 els.updateLater.onclick();server.version='0.1.141';events.visibilitychange();await tick();assert(!els.updateNotice.hidden);
});
test('manual check answers when up to date or offline',async()=>{
 const {els,server}=await start('0.1.139');assert(els.updateNotice.hidden);
 els.operationUpdate.onclick();await tick();assert.match(els.operationUpdateLabel.textContent,/é a mais nova/);
 server.fail=true;els.checkUpdate.onclick();await tick();assert.match(els.checkUpdateLabel.textContent,/Tente de novo/);assert(!els.checkUpdate.disabled);
});
test('updates even when the game failed to open, and never without saving a running one',async()=>{
 const {els,went}=await start('0.1.140');
 els.updateApply.onclick();assert.equal(went.length,1);assert.match(went[0],/modo=carreira/);
 let problem='Sem espaço.',saves=0;beforeUpdate(()=>{saves++;return problem;});
 const b=await start('0.1.140');b.els.updateApply.onclick();
 assert.equal(b.went.length,0);assert.match(b.els.updateStatus.textContent,/cancelada\. Sem espaço/);
 problem='';b.els.updateApply.onclick();assert.equal(b.went.length,1);assert.equal(saves,2);
});

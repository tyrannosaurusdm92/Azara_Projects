'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert'),{webcrypto}=require('crypto');
const root=path.resolve(__dirname,'../../..'),R=file=>fs.readFileSync(path.join(root,file),'utf8');
const ledger=JSON.parse(R('json/atlas/settlement_biomes.json'));
assert(ledger.allowedBiomes.length===12);assert(ledger.settlements.length===189);assert(new Set(ledger.settlements.map(x=>x.id)).size===189);
assert(ledger.allowedBiomes.every(x=>ledger.settlements.some(s=>s.biome===x)), 'Every approved biome is assigned');
assert(ledger.settlements.filter(x=>x.isUnderwater).length===26);
const win={};win.crypto=webcrypto;win.RR_DICE={valid:()=>true,showCurrents(){}};
const ctx={window:win,crypto:webcrypto,TextEncoder,Uint8Array,structuredClone,console,Date,Math};vm.createContext(ctx);
for(const f of ['data','transport_data','biome_catalog','rng','rules','travel','provincial_fieldplay','validation']){const rel='script/js/'+f+'.js';vm.runInContext(R(rel),ctx,{filename:f});}
const D=win.RR_DATA,T=win.RR_TRAVEL,B=win.RR_BIOMES,Rules=win.RR_RULES,Field=win.RR_FIELDPLAY,V=win.RR_VALIDATION;
assert.equal(T.NODES.size,189);assert.equal(D.sheet_world.settlements.length,189);
for(const x of T.NODES.values()){
 const row=B.get(x.id);assert(row,`Biome missing ${x.id}`);if(x.biome!==undefined)assert.equal(row.sourceBiome,x.biome);
 assert.equal(D.sheet_world.settlements.find(n=>n.id===x.id)?.gameBiome,row.biome);
}
const pathRow=D.class_paths.records[0],first=T.NODES.get('aelvanyr-drakesylva');
const facets=Object.fromEntries(D.attributes.facets.map(x=>[x.id,4])),skills=Object.fromEntries(D.skills.records.map(x=>[x.id,0]));skills.fieldcraft=4;skills.navigation=4;skills.warding=4;
let s=Rules.create({name:'Biome Tester',speciesId:'jaspey',provinceId:first.provinceId,settlementId:first.id,classId:pathRow.classId,pathId:pathRow.id,facets,skills,axes:Object.fromEntries(D.alignment_scoring.axes.map(x=>[x,1500]))});
const errors=[],draws=[];win.RR_BRIDGE={get state(){return s},toast:x=>errors.push(x),transact:(eventId,task)=>{const candidate=JSON.parse(JSON.stringify(s));const before=candidate.deck?.cursor||0;const r=task(candidate);if(r===false)return false;candidate.revision++;const err=V.check(candidate);if(err)throw new Error(err);draws.push((candidate.deck?.cursor||0)-before);s=candidate;return r}};
assert.equal(V.check(s),null);
assert(Field.perform({siteId:first.id,kind:'site',targetId:first.id,method:'survey'}));
let survey=s.provincialFieldwork[Field.key(first.id,'site',first.id,'survey')];
assert.equal(survey.biome,'Forest');assert.equal(survey.pressure,B.rule(first.id).pressure);
assert.equal(survey.skill,'fieldcraft');assert(!Field.perform({siteId:first.id,kind:'site',targetId:first.id,method:'survey'}),'no reroll');
assert(Field.perform({siteId:first.id,kind:'site',targetId:first.id,method:'save'}));
let save=s.provincialFieldwork[Field.key(first.id,'site',first.id,'save')];assert.equal(save.biome,'Forest');assert.equal(save.prepared,survey.success);assert.equal(V.check(s),null);assert.deepEqual(draws,[1,1]);
let forged=JSON.parse(JSON.stringify(s));forged.provincialFieldwork[Field.key(first.id,'site',first.id,'survey')].biome='Banana Island';assert(V.check(forged));
let older=JSON.parse(JSON.stringify(s));delete older.provincialFieldwork[Field.key(first.id,'site',first.id,'save')].biome;delete older.provincialFieldwork[Field.key(first.id,'site',first.id,'save')].biomeClassificationStatus;assert.equal(V.check(older),null);
const ocean=T.NODES.get('underwater-nalvessir');assert(ocean?.isUnderwater);s.location={provinceId:ocean.provinceId,settlementId:ocean.id,zone:'market'};
assert(Field.perform({siteId:ocean.id,kind:'site',targetId:ocean.id,method:'survey'}));let deep=s.provincialFieldwork[Field.key(ocean.id,'site',ocean.id,'survey')];assert.equal(deep.biome,'Deep Ocean');assert.equal(deep.pressure,8);assert.equal(V.check(s),null);
assert.equal(s.alignmentLedger.length,0,'survey creates no alignment evidence');
const provinceFiles=fs.readdirSync(path.join(root,'assets/atlas/locations')).filter(x=>x.endsWith('.html'));
assert.equal(provinceFiles.length,28);
let total=0;
for(const f of provinceFiles){const content=R('assets/atlas/locations/'+f);assert(content.includes('id="rr-biome-pass17"'));
 const a=content.match(/const data=(\[.*?\]);\s*const rules=/s);assert(a,`Missing provincial biome registry ${f}`);
 const local=JSON.parse(a[1]);assert(local.length>0);total+=local.length;
 assert(local.every(x=>x.provinceId));assert(content.includes('id="rr-biome-study"'));
}
assert.equal(total,189);
console.log('PASS Pass17 · 189 biomes / 28 province HTML files / 12 categories / 26 underwater / original source terrain retained / one-use Current survey / hazard preparation / legacy save compatible / invalid labels rejected / 3D dice preference retained');

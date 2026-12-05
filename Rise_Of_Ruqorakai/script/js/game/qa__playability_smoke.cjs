/* Run from any directory: node script/js/game/qa__playability_smoke.cjs */
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../../..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const nodes=new Map();
const doc={currentScript:{src:'https://example.test/Rise_Of_Ruqorakai/script/js/game/npc-world.js'},getElementById(id){if(!nodes.has(id))nodes.set(id,{innerHTML:''});return nodes.get(id)}};
const ctx={window:{addEventListener(){}},document:doc,console,URL,crypto:require('node:crypto').webcrypto,TextEncoder,Uint8Array,structuredClone,Date,Math};
ctx.parent=ctx.window;vm.createContext(ctx);
const load=p=>vm.runInContext(read(p),ctx,{filename:p});
load('script/js/game/data.js');load('script/js/game/rules.js');load('script/js/avatar/sheet.js');
const D=ctx.window.RR_DATA,R=ctx.window.RR_RULES,cl=D.deity_classes.records[0],role=D.class_paths.records.find(x=>x.classId===cl.id),site=D.sheet_world.settlements[0];
const frame={addEventListener(){},srcdoc:''};
vm.runInNewContext(read('script/js/avatar/character-sheet.js'),{window:{},document:{getElementById:id=>id==='characterSheetFrame'?frame:{hidden:false}}});
const sourceCatalog=frame.srcdoc.match(/<script[^>]*id="rorEnhancedCatalog"[^>]*>([\s\S]*?)<\/script>/);
assert(sourceCatalog,'Original sheet class catalog is embedded');
const sourceClasses=JSON.parse(sourceCatalog[1]).classes;
assert.equal(D.class_paths.records.filter(p=>sourceClasses.some(x=>x.id===p.id&&x.deityId===p.deityId)).length,70);
let state=R.create({name:'Playability Tester',speciesId:'azaraan',provinceId:site.provinceId,settlementId:site.id,classId:cl.id,pathId:role.id,facets:{might:2,finesse:2,vigor:3,awareness:3,reason:3,resolve:3,presence:2,attunement:2},skills:{inquiry:2,fieldcraft:1,care:1,negotiation:1,navigation:1},axes:Object.fromEntries(D.alignment_scoring.axes.map(x=>[x,1500]))});
state.reputation['faction-floodbank-assembly']=1;
assert.match(ctx.window.RR_SHEET.render(state),/Floodbank Assembly/);
let pending=null,ending=false;
ctx.window.RR_BRIDGE={get state(){return state},D,R,esc:x=>String(x??''),toast(){},playSound(){},persistTelemetry(){},event(s,id,text){s.events.push({id,text,year:s.year,day:s.day})},transact(id,work){const next=structuredClone(state),result=work(next);if(!result)return false;next.revision++;state=next;return result},confirmAction(title,message,fn){pending=fn}};
ctx.window.RR_ENDING={open(){ending=true}};
load('script/js/game/dominion.js');
ctx.window.RR_DOMINION.render();assert.match(nodes.get('tab-dominion').innerHTML,/The Iron Commission/);assert.match(nodes.get('tab-dominion').innerHTML,/Floodbank Assembly/);
for(const [stage,choice] of [['mandate','audit'],['crossing','publish'],['ward','safeguards'],['whisper','note'],['conduit','vent'],['dispatch','protect'],['reckoning','third'],['legacy','people']]){
 const result=ctx.window.RR_DOMINION.action('choose',stage+'.'+choice);
 if(stage==='legacy'){assert.equal(result,true);assert.equal(state.gameOver,false);assert(pending);pending()}else assert.equal(result.success,true,stage);
 ctx.window.RR_DOMINION.render();
}
assert.equal(state.gameOver,true);assert.equal(state.dominion.responses.length,8);assert.equal(state.dominion.endingYear,276);assert(ending);assert.match(nodes.get('tab-dominion').innerHTML,/Belavadós is destroyed/);
ctx.window.RR_ORIGINAL_SHEET_HTML='<html></html>';
load('script/js/avatar/original_sheet_bridge.js');
const sheet=ctx.window.RR_ORIGINAL_SHEET.payload(state);
assert(sheet.tables.reputation.some(x=>x.who==='Floodbank Assembly'));
const chooser={options:[]},traditions={options:[]},help={textContent:''};
function option(value,list){const x={value,remove(){list.options.splice(list.options.indexOf(x),1)}};list.options.push(x)}
for(const value of ['',...D.deity_classes.records.map(x=>x.deityId),'unimplemented-deity'])option(value,traditions);
for(const value of ['',cl.id,...D.class_paths.records.filter(x=>x.classId===cl.id).map(x=>x.id),'__custom__'])option(value,chooser);
const creatorDoc={getElementById:id=>({deity:traditions,characterClass:chooser,classSourceHelp:help})[id]};
ctx.window.RR_ORIGINAL_SHEET.restrictCreatorClasses(creatorDoc);
assert.equal(traditions.options.length,15);assert.equal(chooser.options.length,6);assert.match(help.textContent,/five starting roles/);
// A new journey clears the shared sheet display without changing the saved campaign.
const priorCampaign=structuredClone(state),priorSheet=ctx.window.RR_ORIGINAL_SHEET;
let displayed={fields:{characterName:priorCampaign.character.name},tables:{decisions:[{scene:'old choice'}]}},locked=true;
ctx.window.RRQ_HUD={getCharacterSheet:()=>({
 importSnapshot(value){displayed=structuredClone(value);return true},
 getSnapshot(){return displayed},
 applyGameplayUpdate(value){displayed=structuredClone(value);return true},
 setCampaignLock(value){locked=value}
})};
load('script/js/avatar/current-sheet-bridge.js');
assert.equal(ctx.window.RR_ORIGINAL_SHEET.resetCampaignDraft(),true);
assert.deepEqual(displayed,{});
assert.equal(state.character.name,priorCampaign.character.name);
ctx.window.RR_ORIGINAL_SHEET.sync(state);
assert.equal(displayed.fields.characterName,priorCampaign.character.name);
assert.equal(locked,true);
ctx.window.RR_ORIGINAL_SHEET=priorSheet;
// A tracked person must pass a complete registry row to the interior portrait helper.
ctx.FixedArchive={open:()=>({text:async()=>JSON.stringify({people:{kael:['Kael','Kaluseban','Arcane','site','Clerk',null,[[1,[[0,21,'home','Rest']]]],null,'home']},locations:{home:['site','Home']}})})};
load('script/js/atlas/world-art-data.js');load('script/js/game/npc-world.js');
ctx.window.RRQ_NPC_WORLD.ready.then(()=>{
 const W=ctx.window.RRQ_NPC_WORLD;
 assert.match(W.marker(doc,'kael',W.person('kael')),/kaluseban-arcane/);
 // Residents without a matching sprite must remain trackable and visible on the map.
 const art=ctx.window.RRQ_WORLD_ART;
 ctx.window.RRQ_WORLD_ART={lineages:{}};
 assert.equal(W.marker(doc,'kael',W.person('kael')),null);
 assert.equal(W.track('kael','QA resident'),true);
 assert.equal(W.has('kael'),true);
 assert.equal(W.visible(480)[0].place,'home');
 ctx.window.RRQ_WORLD_ART=art;
 assert.match(read('script/js/atlas/azara-interiors.js'),/marker\?\.\(document,match\.id,match\.n\)/);
 assert.match(read('script/js/atlas/province-fixed.js'),/tracker\.marker\(document,st\.id,st\.n\)/);
 console.log('PASS: all 70 creator paths, faction standings in both sheets, eight Dominion chapters and 276 ending, tracked resident art contract');
}).catch(e=>{console.error(e);process.exitCode=1});

/* Run from the game root: node script/js/game/qa__Pass_6_Regression.cjs */
'use strict';
const assert=require('node:assert/strict'),path=require('node:path');
const local=new Map(),nodes=new Map(),listeners={};let selected=null;
global.window={scrollTo(){}};
global.localStorage={getItem:k=>local.get(k)||null,setItem:(k,v)=>local.set(k,v)};
class Element{
 constructor(id){this.id=id;this.value='';this.innerHTML='';this.textContent='';this.hidden=false;this.disabled=false;this.handlers={};this.classList={add(){},remove(){},toggle(){}};this.style={};}
 addEventListener(t,f){this.handlers[t]=f;}click(){this.handlers.click?.({target:this});this.onclick?.();}closest(sel){return sel==='#creator-screen'?this.id.startsWith('cr-')||this.id.startsWith('create-skill-')?this:null:null;}setAttribute(){}removeAttribute(){}showModal(){this.open=true;}close(){this.open=false;}getContext(){return null;}
}
global.document={documentElement:{style:{}},body:{appendChild(){}},getElementById(id){if(!nodes.has(id))nodes.set(id,new Element(id));return nodes.get(id);},querySelector(){return selected;},querySelectorAll(){return [];},addEventListener(t,f){listeners[t]=f;},createElement(){return new Element('download');}};
global.Image=class{set src(v){}};
const root=path.resolve(__dirname,'../../script/js');require(path.join(root,'vendor/maze_random.js'));
for(const m of ['data','rng','validation','alignment','character','classes','equipment','inventory','loot','magic','combat','travel','quests','narrative','dialogue','encounters','npcs','progression','events','save','world','accessibility','rules','sheet','app','unified','scenes','dominion','operations'])require(path.join(root,m+'.js'));
const $=id=>document.getElementById(id),B=window.RR_BRIDGE,S=window.RR_OPERATIONS,Main=window.RR_DOMINION,V=window.RR_VALIDATION,D=window.RR_DATA;
const create=(name)=>{$('new-game').click();$('cr-name').value=name;$('forge-character').click();if($('confirm-dialog').open)$('confirm-yes').click();assert.equal(B.state.character.name,name);};
const travel=(id)=>{B.action('travel:'+id);assert.ok($('confirm-dialog').open);$('confirm-yes').click();assert.equal(B.state.location.settlementId,id);};
create('First Witness');
B.showTab('operations');assert.match($('tab-operations').innerHTML,/Field Operations/);
assert.equal(S.records.length,12);assert.equal(S.records.filter(x=>x.lane==='public').length,4);
assert.equal(S.records.filter(x=>x.lane==='join').length,3);
assert.equal(S.records.filter(x=>x.lane==='oppose').length,3);
assert.equal(S.records.filter(x=>x.lane==='independent').length,2);
assert.equal(S.records.reduce((n,r)=>n+r.phases.length,0),36);
assert.equal(S.records.reduce((n,r)=>n+r.phases.reduce((a,p)=>a+p.choices.length,0),0),84);
const record=S.look('operation-floodbank-watch');
assert.equal(record.siteId,B.state.location.settlementId);
assert.equal(S.action('open',record.id),true);
const beforePuzzle=$('tab-operations').innerHTML;B.render();assert.equal($('tab-operations').innerHTML,beforePuzzle,'option order stable across renders');
const early=B.state.revision;
const wrong=S.action('diagnostic',record.id+'.b');assert.equal(wrong.wrong,true);assert.equal(B.state.revision,early+1);
assert.equal(S.action('diagnostic',record.id+'.b'),false,'same wrong inference cannot charge twice');
assert.equal(S.action('diagnostic',record.id+'.a').success,true);
assert.equal(B.state.operations[record.id].diagnostic,'solved');
const clue=B.state.clues[record.diagnostic.clue];assert.ok(clue&&clue.qualified);
let res=S.action('choose',record.id+'.measure');assert.equal(res.success,true);assert.equal(B.state.operations[record.id].phase,1);assert.ok(res.check);
assert.equal(V.check(B.state),null);
res=S.action('choose',record.id+'.mediate');assert.equal(res.success,true);assert.equal(B.state.operations[record.id].phase,2);
assert.equal(B.state.alignmentLedger.length,1);
assert.equal(window.RR_NPCS.remembers(B.state,record.liaisonId,'operation:'+record.id+':decision:mediate'),true,'witness only knows the decision they observed');
assert.equal(window.RR_NPCS.remembers(B.state,record.liaisonId,'operation:'+record.id+':decision:cooperate'),false,'unselected decision must not become NPC knowledge');
assert.equal(S.action('choose',record.id+'.cooperate'),false,'resolved middle phase cannot be repeated');
res=S.action('choose',record.id+'.people');assert.equal(res.finished,true);
assert.equal(S.overview(B.state).completed,1);assert.equal(B.state.operations[record.id].history.length,3);
assert.equal(B.state.quests[record.id].status,'resolved');assert.equal(B.state.operations[record.id].legacy,'people');
assert.equal(V.check(B.state),null);
const immutable=JSON.stringify(B.state.operations[record.id]);
assert.equal(S.action('choose',record.id+'.records'),false);
assert.equal(JSON.stringify(B.state.operations[record.id]),immutable);
B.showTab('character');assert.match($('tab-character').innerHTML,/Field Operations \/ Recorded Witnesses/);
assert.match($('tab-character').innerHTML,/Floodbank Watch/);
B.showTab('quests');assert.match($('tab-quests').innerHTML,/Field Operations/);
assert.equal(S.access(B.state,S.look('operation-coil-efficiency')).includes('Requires'),false); // chapter gate precedes allegiance check
assert.match(S.access(B.state,S.look('operation-coil-efficiency')),/chapter/);
// Same-save location gate: the case is inspectable but cannot be resolved remotely.
assert.equal(S.action('choose','operation-salt-road-charter.measure'),undefined);
travel('aelvanyr-elarvess');
assert.equal(S.action('choose','operation-salt-road-charter.measure').success,true);
assert.equal(V.check(B.state),null);
// Confirm the three exclusive lanes after main chapter 1.
Main.action('choose','mandate.enter');assert.equal(B.state.dominion.stance,'join');
assert.equal(S.access(B.state,S.look('operation-coil-efficiency')),null);
assert.match(S.access(B.state,S.look('operation-hidden-crossing')),/oppose/);
assert.match(S.access(B.state,S.look('operation-seven-seals')),/independent/);
travel('aelvanyr-drakesylva');
assert.equal(S.action('diagnostic','operation-coil-efficiency.invalid'),false,'invalid puzzle option rejected');
assert.equal(S.action('assist','operation-coil-efficiency').success,true);
assert.equal(B.state.operations['operation-coil-efficiency'].diagnostic,'assisted');
S.action('choose','operation-coil-efficiency.listen');
S.action('choose','operation-coil-efficiency.defy');
S.action('choose','operation-coil-efficiency.records');
assert.equal(B.state.operations['operation-coil-efficiency'].phase,3);
assert.equal(V.check(B.state),null);
// A fresh pre-Pass-7 (v2.0) state must still be import-compatible.
const older=JSON.parse(JSON.stringify(B.state));delete older.operations;
assert.equal(V.check(older),null);
const bad=JSON.parse(JSON.stringify(B.state));bad.operations['operation-impossible']={phase:3,history:[]};assert.match(V.check(bad),/operation/i);
// Check all 12 canonical-locality links and every playable operation's 3 authored phases.
for(const item of S.records){
 assert.ok(D.sheet_world.settlements.some(place=>place.id===item.siteId&&place.provinceId===item.provinceId));
 for(const phase of item.phases){assert.ok(phase.text.length>30);assert.ok(phase.choices.length>=2);assert.equal(new Set(phase.choices.map(c=>c.id)).size,phase.choices.length);}
}
// New campaign, independent lane. Main-story choice does not force morality, species, or schools.
create('Neutral Mediator');Main.action('choose','mandate.audit');assert.equal(B.state.dominion.stance,'independent');
assert.equal(S.access(B.state,S.look('operation-seven-seals')),null);
assert.match(S.access(B.state,S.look('operation-hidden-crossing')),/oppose/);
assert.equal(B.state.axes.altruism,1500);
assert.equal(V.check(B.state),null);
// New campaign, resistance lane; travel to mission site and complete without allegiance contamination.
create('Free River');Main.action('choose','mandate.refuse');assert.equal(B.state.dominion.stance,'oppose');
travel('aelvanyr-rootmere');
for(const choiceId of ['listen','defy','people'])assert.equal(S.action('choose','operation-hidden-crossing.'+choiceId).success,true);
assert.equal(B.state.operations['operation-hidden-crossing'].phase,3);
assert.equal(B.state.dominion.stance,'oppose');
assert.equal(V.check(B.state),null);
console.log('PASS: 12 new 3-part operations, four logical puzzles, 84 choices, all lane unlocks, exact site gates, deterministic evidence, costs, once-only rewards, old-save compatibility and live sheet');

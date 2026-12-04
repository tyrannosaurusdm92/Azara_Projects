/* Node integration tests for Pass 8. Run from game root. */
'use strict';
const assert=require('node:assert/strict'),path=require('node:path');
const local=new Map(),nodes=new Map(),listeners={};let lastToast='';
global.window={scrollTo(){}};
global.localStorage={getItem:k=>local.has(k)?local.get(k):null,setItem:(k,v)=>local.set(k,String(v)),removeItem:k=>local.delete(k)};
class Element{
 constructor(id){this.id=id;this.value='';this.innerHTML='';this.textContent='';this.hidden=false;this.disabled=false;this.handlers={};this.open=false;this.classList={add(){},remove(){},toggle(){}};this.style={};}
 addEventListener(t,f){this.handlers[t]=f;}click(){this.handlers.click?.({target:this});this.onclick?.();}closest(sel){return sel==='#creator-screen'?this.id.startsWith('cr-')||this.id.startsWith('create-skill-')?this:null:null;}setAttribute(){}removeAttribute(){}showModal(){this.open=true;}close(){this.open=false;}getContext(){return null;}append(){}prepend(){}
}
global.document={documentElement:{style:{}},body:{appendChild(){}},getElementById(id){if(!nodes.has(id))nodes.set(id,new Element(id));return nodes.get(id);},querySelector(){return null;},querySelectorAll(){return [];},addEventListener(t,f){listeners[t]=f;},createElement(){return new Element('created');}};
global.Image=class{set src(v){}};
const root=path.resolve(__dirname,'../../script/js');require(path.join(root,'vendor/maze_random.js'));
for(const m of ['data','rng','validation','alignment','character','classes','equipment','inventory','loot','magic','combat','travel','quests','narrative','dialogue','encounters','npcs','progression','events','save','world','accessibility','rules','sheet','app','unified','scenes','dominion','operations','branches','practica'])require(path.join(root,m+'.js'));
const $=id=>document.getElementById(id),B=window.RR_BRIDGE,A=window.RR_BRANCHES,P=window.RR_PRACTICA,V=window.RR_VALIDATION,D=window.RR_DATA;
$('new-game').click();$('cr-name').value='Branch Tester';$('forge-character').click();
assert.equal(B.state.character.name,'Branch Tester');
assert.equal(V.check(B.state),null);
assert.equal(A.read(1).empty,true);
A.checkpoint(1,'Before Chapter');
assert.equal(A.read(1).envelope.name,'Before Chapter');
const captured=JSON.stringify(A.read(1).envelope.state);
const rev=B.state.revision,axes=JSON.stringify(B.state.axes),spells=JSON.stringify(B.state.spells);
assert.equal(P.available(B.state,'holy','observe'),null);
assert.equal(P.attempt('holy','observe'),true);
assert.equal(B.state.revision,rev+1);
assert.ok(B.state.schoolPractica[B.state.location.settlementId+':holy']);
assert.equal(B.state.schoolMarks.holy,1);
assert.equal(JSON.stringify(B.state.axes),axes,'training must not award morality');
assert.equal(JSON.stringify(B.state.spells),spells,'training does not unlock a spell');
assert.equal(V.check(B.state),null);
const firstEvent=JSON.stringify(B.state.schoolPractica),firstDeck=JSON.stringify(B.state.deck);
assert.equal(P.attempt('holy','observe'),false,'repeat study at same site forbidden');
assert.equal(JSON.stringify(B.state.schoolPractica),firstEvent);
assert.equal(JSON.stringify(B.state.deck),firstDeck);
assert.equal(B.state.revision,rev+1);
assert.equal(P.available(B.state,'holy','consent')!==null,true,'switching mode cannot replay once-only event');
assert.equal(P.attempt('spirit','consent'),true,'independent second discipline');
assert.equal(B.state.schoolMarks.spirit,1);
assert.equal(V.check(B.state),null);
assert.equal(P.available({...B.state,battle:{creatureId:D.creatures.records[0].id}},'dream','observe')!==null,true);
assert.equal(P.available({...B.state,year:276},'dream','observe')!==null,true);
const target=D.sheet_world.settlements.find(s=>s.provinceId===B.state.location.provinceId&&s.id!==B.state.location.settlementId);
assert.ok(target,'another valid settlement');
B.action('travel:'+target.id);assert.ok($('confirm-dialog').open);$('confirm-yes').click();
assert.equal(B.state.location.settlementId,target.id);
assert.equal(P.attempt('holy','stabilize'),true,'second site: new meaningful school practice');
assert.equal(B.state.schools.holy,1,'two marks advance rank 0 to rank 1');
assert.equal(B.state.character.xp,4,'school rank progression uses canonical +4 XP');
assert.equal(V.check(B.state),null);
B.showTab('character');assert.match($('tab-character').innerHTML,/Holy/,'character sheet shows progression');
A.rename(1,'Alternate Timeline');assert.equal(A.read(1).envelope.name,'Alternate Timeline');
assert.equal(JSON.stringify(A.read(1).envelope.state),captured,'rename changes metadata, not saved state');
A.restore(1);assert.ok($('confirm-dialog').open);$('confirm-yes').click();
assert.equal(B.state.revision,rev,'restoring resets to exact checkpoint revision');
assert.equal(B.state.schoolPractica,undefined,'newer practice is not silently merged into old branch');
assert.equal(JSON.stringify(B.state),captured,'restored state matches captured snapshot byte for byte');
assert.equal(V.check(B.state),null);
A.checkpoint(2,'Second Branch');assert.equal(A.read(2).envelope.name,'Second Branch');
A.erase(2);$('confirm-yes').click();assert.equal(A.read(2).empty,true);
// Mutation corruption is detected by digest verification.
const k='rise-of-ruqorakai:branch-v1:1',saved=JSON.parse(local.get(k));
saved.state.character.name='Changed without checksum';local.set(k,JSON.stringify(saved));
assert.match(A.read(1).error,/checksum/i);
// Imported saves from earlier passes require no schoolPractica field.
const old=JSON.parse(captured);assert.equal(V.check(old),null);
const corrupted=JSON.parse(JSON.stringify(old));corrupted.schoolPractica={'false:holy':{schoolId:'holy',settlementId:'false',mode:'observe',year:213,day:1,success:true,margin:0,current:0}};
assert.match(V.check(corrupted),/practicum/i);
assert.equal(D.magic_schools.schools.length,11);
console.log('PASS: 4 named branch slots, immutable checkpoint, restore/no merge, rename/delete, checksum failure, 11 school catalogues, once-per-site practica, historical/combat locks, 2-mark school advancement, live character sheet and legacy save validation');

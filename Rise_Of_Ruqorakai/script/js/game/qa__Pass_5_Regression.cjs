/* Run from the package root: node script/js/game/qa__Pass_5_Regression.cjs */
const assert=require('node:assert/strict'),path=require('node:path');
let selected=null;const local=new Map(),nodes=new Map(),listeners={};
global.window={scrollTo() {}};
global.localStorage={getItem:key=>local.get(key)||null,setItem:(key,value)=>local.set(key,value)};
class Element{
 constructor(id){this.id=id;this.value='';this.textContent='';this.innerHTML='';this.hidden=false;this.disabled=false;this.handlers={};this.classList={add(){},remove(){},toggle(){}};this.style={};}
 addEventListener(type,callback){this.handlers[type]=callback;}
 click(){this.handlers.click?.({target:this});this.onclick?.();}
 closest(selector){return selector==='#creator-screen'?this.id.startsWith('cr-')||this.id.startsWith('create-skill-')?this:null:null;}
 setAttribute(){}removeAttribute(){}showModal(){this.open=true;}close(){this.open=false;}getContext(){return null;}
}
global.document={documentElement:{style:{}},body:{appendChild(){}},getElementById(id){if(!nodes.has(id))nodes.set(id,new Element(id));return nodes.get(id);},querySelector(){return selected;},querySelectorAll(){return [];},addEventListener(type,callback){listeners[type]=callback;},createElement(){return new Element('download');}};
global.Image=class{set src(value){}};
const root=path.resolve(__dirname,'../../script/js');
for(const module of ['data','rng','validation','alignment','character','classes','equipment','inventory','loot','magic','combat','travel','quests','narrative','dialogue','encounters','npcs','progression','events','save','world','accessibility','rules','sheet','app','unified','scenes'])require(path.join(root,module+'.js'));
const $=id=>document.getElementById(id),B=window.RR_BRIDGE,D=window.RR_DATA,A=window.RR_ALIGNMENT;
$('new-game').click();$('cr-name').value='Yari';listeners.input({target:$('cr-name')});
assert.match($('creator-sheet-preview').innerHTML,/Yari/);
assert.match($('creator-sheet-preview').innerHTML,/Vitality/);
assert.match($('creator-sheet-preview').innerHTML,/31/);
$('cr-values').value='Protect the crossing';listeners.input({target:$('cr-values')});
$('skip-quiz').click();assert.match($('quiz-progress').textContent,/skipped/);
$('forge-character').click();assert.ok(B.state,'skip route must create a character');
assert.deepEqual(Object.values(B.state.axes),Array(8).fill(1500));
assert.deepEqual(B.state.quizAnswers,{});assert.equal(B.state.character.originSettlementId,'aelvanyr-drakesylva');
assert.equal(B.state.character.values,'Protect the crossing');
B.showTab('character');let html=$('tab-character').innerHTML;
for(const value of ['Yari','Vitality','31','Drakesylva','Engineering','Travel Blanket'])assert.ok(html.includes(value),`initial sheet missing ${value}`);
const destination=D.sheet_world.settlements.find(x=>x.provinceId!=='province-aelvanyr');
const spell=D.spells.records[0],quest=D.quests.records[0],faction=D.factions.records[0],school=D.magic_schools.schools[0];
const oldRevision=B.state.revision;
B.transact('test:sheet-autotrack',s=>{s.day=2;s.location.provinceId=destination.provinceId;s.location.settlementId=destination.id;s.resources.vitality-=6;s.copper+=13;s.inventory.push({instanceId:'test-proof',catalogId:'test-proof',name:'Proof Token',category:'gear',qty:2,mass:1});s.paths[s.character.pathId].rank=2;s.schools[school.id]=1;s.spells.push(spell.id);s.quests[quest.id]={status:'resolved',outcome:0};s.reputation[faction.id]=2;B.R.axisEvent(s,{id:'test:evidence',axes:{honor:25},why:'Witnessed promise kept',witness:'Test witness'});B.event(s,'test:sheet-autotrack','The record and pack changed.');});
assert.equal(B.state.revision,oldRevision+1);html=$('tab-character').innerHTML;
for(const value of [destination.name,'Proof Token ×2',spell.name,quest.title,faction.name,'The record and pack changed.','value="1525"','Witnessed promise kept'])assert.ok(html.includes(value),`updated sheet missing ${value}`);
assert.ok(html.includes('Drakesylva'),'travel must preserve original settlement');
assert.equal(window.RR_VALIDATION.check(B.state),null);
const reloaded=window.RR_SAVE.unwrap(JSON.parse(localStorage.getItem('ruqorakai_ascii_rewrite_save_v2')),B.R);
assert.equal(reloaded.inventory.at(-1).name,'Proof Token');assert.equal(reloaded.character.originSettlementId,'aelvanyr-drakesylva');
const earlierV2=JSON.parse(JSON.stringify(reloaded));delete earlierV2.character.originProvinceId;delete earlierV2.character.originSettlementId;earlierV2.quizAnswers={'alt-01':'alt-01-H'};
assert.equal(window.RR_VALIDATION.check(earlierV2),null,'older partial-quiz v2 save should remain importable');
assert.match(window.RR_SHEET.render(earlierV2),/partial answers from an older save/);
assert.throws(()=>A.scoreQuiz({}),/Answer every/);
for(const fixture of require('../../json/game/fixtures_81_paths.json').paths){const answers=Object.fromEntries(D.alignment_quiz.questions.map((q,i)=>[q.id,fixture.answerIds[i]])),scores=A.scoreQuiz(answers);assert.deepEqual(scores,fixture.scores);assert.equal(A.profile(scores).id,fixture.expectedId);}
$('new-game').click();assert.equal($('cr-name').value,'','new draft should not inherit prior identity');
$('cr-name').value='Sen';$('open-quiz').click();selected=null;$('quiz-next').click();assert.match($('quiz-error').textContent,/Choose one/);
selected={value:D.alignment_quiz.questions[0].choices[0].id};$('quiz-next').click();$('quiz-dialog').close();
assert.match($('quiz-progress').textContent,/skipped/,'cancelled partial quiz must not apply');
$('open-quiz').click();for(const q of D.alignment_quiz.questions){selected={value:q.choices.find(c=>c.units[q.axis]===1).id};$('quiz-next').click();}
selected=null;assert.match($('quiz-progress').textContent,/24\/24/);
assert.deepEqual(Object.values(A.scoreQuiz(Object.fromEntries(D.alignment_quiz.questions.map(q=>[q.id,q.choices.find(c=>c.units[q.axis]===1).id])))),Array(8).fill(3000));
assert.match($('creator-sheet-preview').innerHTML,/Quiz scores applied/);
$('forge-character').click();$('confirm-yes').click();
assert.equal(B.state.character.name,'Sen');assert.equal(Object.keys(B.state.quizAnswers).length,24);assert.deepEqual(Object.values(B.state.axes),Array(8).fill(3000));
B.showTab('character');assert.match($('tab-character').innerHTML,/24 scenarios answered/);
assert.equal(window.RR_VALIDATION.check(B.state),null);
console.log('PASS: optional quiz, complete quiz, live preview, initial and gameplay sheet, origin, save round trip');

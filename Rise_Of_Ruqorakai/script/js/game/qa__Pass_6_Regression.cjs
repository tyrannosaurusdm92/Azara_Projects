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
for(const m of ['data','rng','validation','alignment','character','classes','equipment','inventory','loot','magic','combat','travel','quests','narrative','dialogue','encounters','npcs','progression','events','save','world','accessibility','rules','sheet','app','unified','scenes','dominion'])require(path.join(root,m+'.js'));
const $=id=>document.getElementById(id),B=window.RR_BRIDGE,S=window.RR_DOMINION,V=window.RR_VALIDATION;
const start=(name)=>{$('new-game').click();$('cr-name').value=name;$('forge-character').click();if($('confirm-dialog').open)$('confirm-yes').click();assert.ok(B.state);};
start('Aster');
assert.equal(S.STAGES.length,8);assert.match($('creator-axis-controls').innerHTML,/mercy/);
assert.ok($('creator-axis-controls').innerHTML.includes('creator-axis-mercy'));
// v2 save continuity: absent chapter state is acceptable.
assert.equal(V.check(B.state),null);
B.showTab('dominion');assert.match($('tab-dominion').innerHTML,/Iron Commission/);
assert.equal(S.action('choose','mandate.audit').success,true);
assert.equal(B.state.dominion.stance,'independent');assert.equal(B.state.dominion.step,1);
assert.equal(B.state.reputation['faction-floodbank-assembly'],1);
assert.equal(B.state.alignmentLedger.length,1);
assert.equal(S.action('choose','mandate.enter'),false,'no repeatable first chapter');
S.action('choose','crossing.publish');
S.action('choose','ward.safeguards');
S.action('choose','whisper.note');
assert.equal(B.state.dominion.evidence.includes('dominion-whisper-hrismaa'),true);
const before=B.state.resources.exposure;
B.showTab('dominion');const puzzleBefore=$('tab-dominion').innerHTML;B.render();assert.equal($('tab-dominion').innerHTML,puzzleBefore,'seeded puzzle order must not reroll on render');
assert.equal(S.action('choose','conduit.throttle').wrong,true);
assert.equal(B.state.resources.exposure,before+1);
assert.equal(S.action('choose','conduit.throttle'),false);
S.action('choose','conduit.vent');
S.action('choose','dispatch.protect');
S.action('choose','reckoning.third');
assert.equal(B.state.dominion.step,7);
const preRevision=B.state.revision;
S.action('choose','legacy.people');
assert.ok($('confirm-dialog').open,'ending requires a confirmation');
assert.equal(B.state.revision,preRevision,'confirmation is not precommitted');
$('confirm-yes').click();
assert.equal(B.state.gameOver,true);assert.equal(B.state.dominion.endingYear,276);assert.equal(B.state.dominion.stance,'independent');
assert.equal(B.state.dominion.responses.length,8);
assert.equal(V.check(B.state),null,'historical epilogue must preserve valid v2 save');
assert.match($('tab-dominion').innerHTML,/Belavadós is destroyed/);
B.showTab('character');assert.match($('tab-character').innerHTML,/Dominion path/);
const afterEnd=B.state.revision;assert.equal(S.action('choose','legacy.record'),false);assert.equal(B.state.revision,afterEnd);
const saved=JSON.parse(localStorage.getItem('ruqorakai_ascii_rewrite_save_v2'));assert.deepEqual(saved.dominion.responses,B.state.dominion.responses);
// Test an opposing path on a fresh character (confirm overwritten autosave).
start('Other Road');S.action('choose','mandate.refuse');assert.equal(B.state.dominion.stance,'oppose');assert.equal(B.state.alignmentLedger.length,1);assert.equal(B.state.reputation['faction-independent-ferrymen'],1);
assert.equal(V.check(B.state),null);
// Creation manual slider route: no quiz; custom values are not counted as moral action.
$('new-game').click();$('cr-name').value='Slider Player';$('skip-quiz').click();selected=null;
listeners.input({target:{dataset:{createAxis:'mercy'},value:'2250',closest:()=>null}});
listeners.change({target:{dataset:{createAxisNumber:'autonomy'},value:'750',closest:()=>null}});
assert.match($('quiz-progress').textContent,/Manual Covenant/);
$('forge-character').click();$('confirm-yes').click();
assert.equal(B.state.axes.mercy,2250);assert.equal(B.state.axes.autonomy,750);
assert.equal(B.state.axes.altruism,1500);assert.equal(B.state.character.creationAlignmentMethod,'manual');
assert.equal(B.state.alignmentLedger.length,0);assert.deepEqual(B.state.quizAnswers,{});
assert.equal(V.check(B.state),null);
console.log('PASS: 8 Dominion chapters, alternate allegiances, puzzle fail-forward, one-time evidence, 276 ending, historical save integrity, interactive manual axes');

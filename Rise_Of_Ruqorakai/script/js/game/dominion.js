/* Rise of Ruqorakai — Dominion Chronicle, Pass 6.
   New campaign fiction under fixed source chronology; no claims of historical attestation.
   Every choice uses the existing atomic transaction/ledger/skill rules. */
window.RR_DOMINION=(()=>{'use strict';
 const B=window.RR_BRIDGE,D=B.D,R=B.R,book=D.dominion_chronicle;
 const esc=B.esc,STAGES=book.stages;
 const init=()=>({schemaVersion:'1.0',step:0,stance:'undecided',legacy:'unselected',decisions:{},mistakes:[],evidence:[],responses:[],witnessMemory:{},ending:null,endingYear:null});
 function viewState(s){return s.dominion||init();}
 const factionName=id=>(Array.isArray(D.factions)?D.factions:D.factions?.records||[]).find(f=>f.id===id)?.name||id;
 function recordInfo(s,step){const d=viewState(s);return d.responses.filter(r=>r.step===step);}
 function endingText(d){const pos=d.stance;
  const main=pos==='join'?'You entered the Dominion’s machinery hoping to change the decisions being made within it. You gained access, but access never made the institution innocent.':pos==='oppose'?'You stood against the Dominion’s coercive reach. Your opposition altered who had support, evidence and a place to shelter, without granting the power to rewrite history.':'You declined to give any faction an unlimited mandate. Your petitions demanded revocable consent, public records and restraint; whether power listened is another question.';
  const legacy=d.legacy==='people'?'Some households had routes and witnesses because you took their immediate danger seriously. Their later fates are not recorded.':d.legacy==='record'?'Copies of testimony were entrusted to people beyond your control. Their survival is neither proved nor promised.':'You forced a safety review that asked where experiment ended and obligation began. Its eventual effect on later decisions is unknown.';
  return {main,legacy};
 }
 function render(){const s=B.state,root=document.getElementById('tab-dominion');if(!s||!root)return;
  const d=viewState(s),count=STAGES.length,now=STAGES[d.step],done=d.step>=count||s.gameOver,previous=d.responses.at(-1);
  const steps=`<div class="dominion-stepper" aria-label="Dominion chapter progress">${STAGES.map((item,i)=>`<span class="dominion-step ${i<d.step?'done':''} ${i===d.step?'current':''}">${i<d.step?'✓ ':''}${i+1}. ${esc(item.title)}</span>`).join('')}</div>`;
  const rep=Object.entries(s.reputation||{}).filter(([id])=>id.includes('faction-')).map(([id,v])=>`<span>${esc(factionName(id))}: ${v>=0?'+':''}${v}</span>`).slice(0,6).join('');
  const memory=d.responses.slice(-3).reverse().map(x=>`<div class="dominion-record"><h4>${esc(x.title)} · ${esc(x.label)}</h4><p>${esc(x.result)}</p><small>Recorded ${esc(x.year)} CE, day ${esc(x.day)} · ${esc(x.witness||'Private action')}</small></div>`).join('');
  if(done){const out=endingText(d),p=R.profile(s.axes);
   root.innerHTML=`${steps}<div class="dominion-outcome"><span class="eyebrow">THE HISTORICAL END · 276 CE</span><h3>Belavadós is destroyed</h3><p>The Iron Dominion’s weapon destroys the whole continent in 276 CE. No physical settlement, road or map of Belavadós remains playable after this event. The exact internal mechanism, casualty total and individual final moments are not supplied as known historical facts.</p><p>${esc(out.main)}</p><p>${esc(out.legacy)}</p><p>Somewhere among incomplete papers, one quiet name remains: <em>Hris'maa</em>. Nothing in this chronicle explains it.</p><p class="dominion-endnote">Your character’s precise later fate is left open. The ending records decisions without inventing a survivor, a secret history, or an alternate continent.</p><div class="dominion-stats"><span>Allegiance: ${esc(d.stance)}</span><span>Final duty: ${esc(d.legacy)}</span><span>Profile: ${esc(p.name)}</span><span>Choices: ${d.responses.length}</span></div><p>Use the Character Sheet, Chronicle or Export controls to preserve this finished campaign. Start a new journey to choose a different path.</p><p><a class="btn primary" href="assets/game/Belavados_End_Credits.html" target="_blank" rel="noopener" aria-label="Watch the end credits cinematic for Belavadós">▶ Watch the ending cinematic and credits</a></p></div><h3>Decisions retained in your save</h3>${d.responses.map(x=>`<div class="dominion-record"><h4>${esc(x.title)} — ${esc(x.label)}</h4><p>${esc(x.result)}</p></div>`).join('')}`;
   return;
  }
  const here=STAGES[d.step],last=d.responses.length?`<details class="dominion-record"><summary><strong>Previously recorded result</strong></summary>${memory}</details>`:'';
  let options=here.choices.filter(c=>!c.wrong||!d.mistakes.includes(here.id+':'+c.id));
  // codebox/maze.js MIT seeded shuffle is presentational only; changing order never changes the answer.
  if(here.puzzle&&window.RR_MAZE_RANDOM){const seed=parseInt(R.hashHex(s.saveId+'|'+here.id+'|valves').slice(0,8),16);options=window.RR_MAZE_RANDOM(seed).shuffle([...options]);}
  const choices=options.map(c=>`<button type="button" class="dominion-choice" data-game-action="dominion:choose:${esc(here.id+'.'+c.id)}"><strong>${esc(c.label)}</strong><small>${esc(c.detail)}</small></button>`).join('');
  const viewpoints={join:'Your decision to cooperate with the Iron Dominion opens some official doors, but others remember the cost of your pledge.',oppose:'You have stood against the Dominion openly. Dissidents and ordinary workers may trust your intent; the officers have reason to watch you.',independent:'You have refused unconditional allegiance. Your access depends on the witnesses and evidence you have gathered.',undecided:'Every institution is weighing whom it can claim as an ally.'};
  root.innerHTML=`<div class="notice">Ruqorakai, the Iron Dominion, controls powerful industrial systems and insists discovery must advance regardless of cost. You may enter its institutions, oppose them, or challenge its authority without allegiance. This playable storyline is newly proposed fiction within the established historical arc.</div>${steps}<div class="dominion-hero"><span class="eyebrow">CHAPTER ${d.step+1} / ${count} · ${esc(s.year)} CE · DAY ${s.day} · ${esc(here.setting)}</span><h3>${esc(here.title)}</h3><p>${esc(here.text)}</p>${d.step>0?`<p class="dominion-record">${esc(viewpoints[d.stance]||viewpoints.undecided)}</p>`:''}<p class="small">${esc(here.note)}</p>${here.puzzle?`<p class="dominion-record"><strong>Maintenance evidence:</strong> trapped heat must leave through an <em>open vent</em> <strong>before</strong> sealing the return line. You may also request a crew; no real-time puzzle controls or new roll are required.</p>`:''}<div class="dominion-choices">${choices}</div></div><div class="dominion-stats"><span>Current stance: ${esc(d.stance)}</span><span>Known leads: ${d.evidence.length}</span>${rep}</div>${last}<p class="help">Decisions are saved once, with named witnesses and separate faction and Covenant effects. You can leave for side quests and return; the next chapter does not reroll.</p>`;
 }
 function commit(stageId,choiceId){const s=B.state;if(!s||s.gameOver||s.battle){B.toast('Complete or retreat from the active encounter before advancing this story.');return false;}
  if(s.year>=276){B.toast('The historical destruction boundary has passed. No new physical scene is available.');return false;}
  const d=viewState(s),stage=STAGES[d.step];if(!stage||stage.id!==stageId||d.decisions[stageId]){B.toast('That choice belongs to a resolved or unavailable chapter.');return false;}
  const c=stage.choices.find(x=>x.id===choiceId);if(!c||c.wrong&&d.mistakes.includes(stageId+':'+choiceId)){B.toast('That procedure has already been tried.');return false;}
  const run=()=>{
   const r=B.transact('dominion:'+stageId+':'+choiceId,(next)=>{
    const story=next.dominion||(next.dominion=init());if(story.step!==d.step||story.decisions[stageId])return false;
    if(c.wrong){const fingerprint=stageId+':'+choiceId;if(story.mistakes.includes(fingerprint))return false;story.mistakes.push(fingerprint);next.resources.exposure=Math.min(20,next.resources.exposure+(c.exposure||0));B.event(next,'dominion:error:'+fingerprint,`${stage.title}: ${c.result}`,{sourceStatus:'NEW_FICTION_NOT_CANON',consequence:'One-time engineering error'});return {wrong:true};}
    story.decisions[stageId]=choiceId;
    if(c.stance)story.stance=c.stance;if(c.legacy)story.legacy=c.legacy;
    if(c.clue&&!story.evidence.includes(c.clue)){story.evidence.push(c.clue);next.clues[c.clue]=true;}
    for(const [f,delta] of Object.entries(c.rep||{})){if(!c.witness)throw Error('A reputation change requires an observed action.');next.reputation[f]=R.CLAMP((next.reputation[f]||0)+delta,-3,3);}
    if(Object.keys(c.axes||{}).length){if(!c.reason||!c.witness)throw Error('Covenant evidence requires grounds and provenance.');R.axisEvent(next,{id:'dominion:ethics:'+stage.id,axes:c.axes,why:c.reason,witness:c.witness});}
    if(c.practice)R.awardPractice(next,{kind:'skill',track:c.practice,eventId:'dominion:'+stage.id+':'+choiceId});
    if(c.witness&&c.witness!=='Private notebook; no public witness'&&c.witness!=='Private action'){
     story.witnessMemory[stage.id]={witness:c.witness,knownChoice:choiceId,source:'direct observation'};
    }
    B.event(next,'dominion:chapter:'+stage.id,`${stage.title}: ${c.result}`,{sourceStatus:'NEW_FICTION_NOT_CANON',witness:c.witness||'No public witness'});
    story.responses.push({step:stage.id,title:stage.title,choice:choiceId,label:c.label,result:c.result,witness:c.witness||null,year:next.year,day:next.day,sourceStatus:'NEW_FICTION_NOT_CANON'});
    story.step++;
    if(next.year<275||next.day<240)R.advanceDay(next,1);
    if(story.step<STAGES.length&&next.year<STAGES[story.step].year){const destinationYear=STAGES[story.step].year;next.year=destinationYear;next.day=1;B.event(next,'dominion:interval:'+destinationYear,`The next chapter opens in ${destinationYear} CE. Time has passed, and unresolved local questions remain in your ledger.`,{sourceStatus:'NEW_FICTION_NOT_CANON'});}
    if(story.step>=STAGES.length){story.ending='belavados-276-destruction';story.endingYear=276;next.gameOver=true;next.scene={type:'historical-epilogue',year:276,physicalTravelAllowed:false};next.quests['quest-dominion-chronicle']={status:'resolved',outcome:story.stance,finalDuty:story.legacy,endingYear:276};}
    else next.quests['quest-dominion-chronicle']={status:'active',step:story.step,choices:story.responses.length};
    return {success:true,finished:next.gameOver};
   });
   if(r?.success){B.playSound(r.finished?'victory_fanfare':stageId==='ward'?'magical_tension':stageId==='conduit'?'mystical_portal':'dungeon_entrance');if(r.finished){B.toast('The chronicle ends with Belavadós’s destruction in 276 CE.');window.RR_ENDING?.open();}}
   if(r?.wrong)B.toast('The mistake is recorded; another method remains available.');
   return r;
  };
  if(d.step===STAGES.length-1){B.confirmAction('Close the Dominion Chronicle?','This final choice will end the playable journey and present the fixed destruction of Belavadós in 276 CE. An automatic pre-finale checkpoint will be saved first. You can restore it after the cinematic or begin a new journey.',run);return true;}
  return run();
 }
 function action(verb,arg){if(verb!=='choose'||typeof arg!=='string'||!arg.includes('.'))return false;const [stage,choice]=arg.split('.');return commit(stage,choice);}
 function questCard(s){const d=viewState(s);return `<div class="data-card"><span class="eyebrow">MAIN STORY · ${s.gameOver?'ENDED':`CHAPTER ${d.step+1}/${STAGES.length}`}</span><h3>Rise of the Iron Dominion</h3><p>Choose to join Ruqorakai, oppose it, or navigate the spaces between. Preserve what can be preserved; the 276 CE destruction remains fixed.</p><button type="button" class="btn primary" data-tab="dominion">${s.gameOver?'Read the ending':'Continue main chronicle'}</button></div>`;}
 return {render,action,init,viewState,questCard,STAGES};
})();

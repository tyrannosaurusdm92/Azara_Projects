/* Rise of Ruqorakai Pass 7 — persistent, choice-driven faction operations.
 * All scene text is game fiction, not attested Belavadós history.
 * No networking, no time-critical input, no rerolls after a committed choice.
 * Existing RR_RULES token deck, archive and Covenant ledgers remain authoritative.
 */
window.RR_OPERATIONS=(()=>{'use strict';
 const B=window.RR_BRIDGE,D=B.D,R=B.R,esc=B.esc;
 const book=D.dominion_operations,records=book.operations;
 const look=id=>records.find(r=>r.id===id);
 let selected=null,showHint=false;
 const stateOf=(s,id)=>s.operations?.[id]||null;
 const storyStep=s=>s.dominion?.step||0;
 function access(s,r){
  if(s.gameOver)return 'Journey ended';
  if(s.year>=276||s.year===275&&s.day>=240)return 'Historical cutoff';
  if(storyStep(s)<r.unlocksAfterMainChapter)return `After Dominion chapter ${r.unlocksAfterMainChapter}`;
  if(r.lane!=='public'&&s.dominion?.stance!==r.lane)return `Requires ${r.lane} allegiance`;
  if(s.battle||s.scene?.type==='encounter'||s.scene?.type==='quest')return 'Finish the current encounter or inquiry';
  return null;
 }
 const here=(s,r)=>s.location.settlementId===r.siteId&&s.location.provinceId===r.provinceId;
 const missionText=(r)=>r.lane==='public'?'Local public duty':r.lane==='join'?'Within Ruqorakai':r.lane==='oppose'?'Against coercion':'Independent oversight';
 function card(s,r){const e=stateOf(s,r.id),done=e?.phase>=3,locked=access(s,r),near=here(s,r);
  const status=done?'Resolved':locked?'Not available':near?'At the site':'Travel needed';
  return `<article class="operation-card"><span class="eyebrow">${esc(missionText(r))} · ${esc(status)}</span><h3>${esc(r.title)}</h3><p>${esc(r.hook)}</p><p class="small dim">${esc(r.siteName)} · ${e?`Part ${Math.min(3,e.phase+1)}/3`:'Three-part operation'} · ${esc(r.lane)} path</p><button class="btn ${selected===r.id?'primary':'ghost'}" data-game-action="operation:open:${esc(r.id)}">${done?'Read outcome':locked?'Preview locked case':selected===r.id?'Viewing case':'Inspect case'}</button></article>`;
 }
 function recent(e){return (e.history||[]).slice(-3).reverse().map(x=>`<div class="operation-memory"><strong>${esc(x.phaseTitle)}</strong><p>${esc(x.result)}</p><small>${esc(x.year)} CE · Day ${esc(x.day)} · ${esc(x.witness||'Personal investigation')}</small>${x.check?`<small>Effort ${x.check.effort}, Current ${x.check.current>=0?'+':''}${x.check.current}, Pressure ${x.check.pressure}; margin ${x.check.margin}</small>`:''}</div>`).join('');}
 function render(){const s=B.state,root=document.getElementById('tab-operations');if(!s||!root)return;
  const totals=records.reduce((m,r)=>{const e=stateOf(s,r.id);if(e?.phase===3)m.completed++;else if(access(s,r))m.locked++;else m.available++;return m;},{completed:0,locked:0,available:0});
  const cards=records.map(r=>card(s,r)).join('');
  let detail='<div class="notice">Select an operation to read its evidence, location and decisions. Progress is recorded in the same autosave as the main story and character sheet. A completed operation cannot be farmed, restarted or rerolled in the same journey.</div>';
  const r=selected?look(selected):null;
  if(r){const e=stateOf(s,r.id)||{phase:0,history:[],diagnostic:null,diagnosticMistakes:[]},locked=access(s,r),atSite=here(s,r),phase=r.phases[e.phase],finished=e.phase===3;
   const placeText=atSite?'You are at the indexed settlement for this fictional incident.':`Travel to ${r.siteName} (${D.sheet_world.provinces.find(p=>p.id===r.provinceId)?.name||''}) using the Atlas. The incident is located at an existing indexed settlement, not a new historical place.`;
   let actions='';
   if(finished)actions=`<div class="notice success"><strong>Operation resolved.</strong> ${esc(e.legacy==='people'?'You took responsibility for immediate protection.':'You prioritized preserving a verifiable record.')} This result remains in your campaign ledger; no one is guaranteed to survive the continent's 276 CE destruction.</div>`;
   else if(locked)actions=`<div class="notice warning"><strong>Unavailable:</strong> ${esc(locked)}. The case may open if the main story and your allegiance make it accessible; choices in one journey cannot expose every lane.</div>`;
   else if(!atSite)actions=`<p class="notice warning">${esc(placeText)}</p><button class="btn primary" data-tab="atlas">Open Atlas to plan travel</button>`;
   else{
    if(e.phase===0&&r.diagnostic){const p=r.diagnostic;
     if(!e.diagnostic){let opts=p.options.slice();if(typeof window.RR_MAZE_RANDOM==='function')opts=window.RR_MAZE_RANDOM(parseInt(R.hashHex(s.saveId+'|'+r.id+'|diagnostic').slice(0,8),16)).shuffle(opts);
      actions+=`<section class="operation-diagnostic"><span class="eyebrow">OPTIONAL LOGIC EXERCISE · NO TIMER</span><h4>${esc(p.question)}</h4><p>Answer from the visible evidence or request assistance. The puzzle never blocks this operation and no result can be repeatedly rolled.</p>${opts.map(o=>`<button class="btn ghost" data-game-action="operation:diagnostic:${esc(r.id+'.'+o.id)}" ${e.diagnosticMistakes?.includes(o.id)?'disabled':''}>${esc(o.text)}</button>`).join('')}<button class="btn ghost" data-game-action="operation:assist:${esc(r.id)}">Ask a worker to check the logic</button><button class="btn ghost" data-game-action="operation:hint:${esc(r.id)}">${showHint?'Hide':'Show'} a clue</button>${showHint?`<p class="small">${esc(p.hint)}</p>`:''}</section>`;
     }else actions+=`<div class="notice success">Diagnostic ${e.diagnostic==='solved'?'resolved through your own analysis':'checked with local assistance'}. A documented preparation note is available.</div>`;
    }
    actions+=`<div class="operation-choices">${phase.choices.map(c=>{const check=c.skill?` ${esc(c.facet)} + ${esc(c.skill)} vs Pressure ${c.pressure} (Current −2 to +2). ${e.diagnostic?'Preparation +1.':''}`:'';return `<button class="operation-choice" data-game-action="operation:choose:${esc(r.id+'.'+c.id)}"><strong>${esc(c.label)}</strong><small>${esc(c.detail)}${check}</small></button>`;}).join('')}</div>`;
   }
   detail=`<section class="operation-detail"><span class="eyebrow">${esc(missionText(r))} · ${esc(r.siteName)}</span><h3>${esc(r.title)}</h3><p>${esc(r.hook)}</p><p class="small">Local case liaison: ${esc(r.liaisonName)} (a proposed scenario NPC). This liaison only knows decisions they personally witnessed.</p><div class="operation-progress" aria-label="Case progress">${r.phases.map((p,i)=>`<span class="${i<e.phase?'complete':i===e.phase?'current':''}">${i<e.phase?'✓ ':'○ '}${esc(p.title)}</span>`).join('')}</div>${phase?`<h4>${esc(phase.title)}</h4><p>${esc(phase.text)}</p>`:''}${actions}${e.history?.length?`<details open><summary>Recorded choices and witnessed outcomes (${e.history.length})</summary>${recent(e)}</details>`:''}<p class="help">This is new game fiction located at indexed ${esc(r.siteName)}; its incident is not a historical claim. Only consequential, recorded decisions affect the Covenant.</p></section>`;
  }
  root.innerHTML=`<div class="notice"><strong>Field Operations · The pressure years.</strong> Every case has three stages: investigation, a contested decision, and stewardship. Your first main-story allegiance determines which additional faction lane becomes available. All runs end in historical 276 CE; no operation promises to avert it.</div><div class="operation-summary"><span>Available: ${totals.available}</span><span>Resolved: ${totals.completed}/${records.length}</span><span>Locked: ${totals.locked}</span><span>Main chronicle: ${Math.min(storyStep(s)+1,8)}/8</span></div><div class="operation-list">${cards}</div>${detail}`;
 }
 function choose(caseId,choiceId){const s=B.state,r=look(caseId),e=stateOf(s,caseId);if(!r||access(s,r)||!here(s,r))return B.toast('Resolve the current obligation or travel to the named settlement first.');
  const phaseNumber=e?.phase||0,p=r.phases[phaseNumber],c=p?.choices.find(x=>x.id===choiceId);if(!c||phaseNumber>=3)return false;
  const result=B.transact('operation:'+caseId+':'+p.id+':'+choiceId,(next)=>{
   next.operations??={};const o=next.operations[caseId]??={phase:0,history:[],diagnostic:null,diagnosticMistakes:[],legacy:null};
   if(o.phase!==phaseNumber)return false;
   let observed=c.result,check=null;
   if(c.skill){check=R.effort(next,{facet:c.facet,skill:c.skill,pressure:c.pressure,prep:o.diagnostic?1:0,sceneId:caseId+':'+p.id+':'+choiceId});next.resources.breath=Math.max(0,next.resources.breath-1);
    if(!check.success){next.resources.exposure=R.CLAMP(next.resources.exposure+1,0,20);observed+=' Your attempt also exposes an uncertainty; you preserve the partial finding instead of repeating the draw.';}
    next.clues[c.clue]={id:c.clue,source:caseId,sourceStatus:'NEW_GAME_FICTION_NOT_CANON',qualified:check.success,year:next.year,day:next.day,text:observed};
    R.awardPractice(next,{eventId:caseId+':'+choiceId,kind:'skill',track:c.skill});
   }
   for(const [f,delta] of Object.entries(c.reputation||{}))next.reputation[f]=R.CLAMP((next.reputation[f]||0)+delta,-3,3);
   if(c.axes){R.axisEvent(next,{id:'operation:covenant:'+caseId,axes:c.axes,why:c.reason,witness:c.witness});o.publicWitness={who:c.witness,decision:choiceId,year:next.year,day:next.day};}
   if(c.witness&&r.liaisonId){window.RR_NPCS.witness(next,r.liaisonId,'operation:'+caseId+':'+p.id+':'+choiceId);const contact=next.npcMemory[r.liaisonId];contact.trust=R.CLAMP((contact.trust||0)+Math.sign(c.reputation?.[r.factionId]||0),-3,3);}
   if(c.practice)R.awardPractice(next,{eventId:caseId+':'+p.id,kind:'skill',track:c.practice});
   if(c.legacy)o.legacy=c.legacy;
   o.history.push({phase:p.id,phaseTitle:p.title,choice:choiceId,label:c.label,result:observed,check,witness:c.witness||null,year:next.year,day:next.day});
   o.phase++;
   if(o.phase===3){o.resolvedYear=next.year;o.resolvedDay=next.day;next.quests[caseId]={status:'resolved',outcome:o.legacy,sourceStatus:'NEW_GAME_FICTION_NOT_CANON'};next.milestones.push({id:caseId,type:'faction-operation',year:next.year,day:next.day});}
   else next.quests[caseId]={status:'active',step:o.phase,sourceStatus:'NEW_GAME_FICTION_NOT_CANON'};
   B.event(next,'operation:scene:'+caseId+':'+p.id,`${r.title} — ${observed}`,{sourceStatus:'NEW_GAME_FICTION_NOT_CANON',witness:c.witness||'Local field record',outcome:choiceId});
   R.advanceDay(next,1);
   return {success:true,finished:o.phase===3,check};
  });
  if(result?.success){if(result.finished)window.RR_EVENTS?.celebrate('discovery');B.playSound(result.finished?'victory_treasure':result.check&&!result.check.success?'magical_tension':'key_pickup');if(result.finished)B.toast('Operation resolved and recorded on your live character sheet.');}
  return result;
 }
 function diagnostic(caseId,choiceId,assistance=false){const s=B.state,r=look(caseId),p=r?.diagnostic;if(!r||!p||access(s,r)||!here(s,r)||(stateOf(s,caseId)?.phase||0)!==0)return false;
  const entry=stateOf(s,caseId),right=assistance||choiceId===p.answer;
  if(!assistance&&!p.options.some(o=>o.id===choiceId))return false;
  if(entry?.diagnostic||entry?.diagnosticMistakes?.includes(choiceId))return false;
  const answerResult=B.transact('operation:diagnostic:'+caseId+':'+choiceId,(next)=>{
   next.operations??={};const o=next.operations[caseId]??={phase:0,history:[],diagnostic:null,diagnosticMistakes:[],legacy:null};if(o.phase!==0||o.diagnostic)return false;
   if(right){o.diagnostic=assistance?'assisted':'solved';next.clues[p.clue]={id:p.clue,source:caseId,sourceStatus:'NEW_GAME_FICTION_NOT_CANON',text:p.hint,qualified:!assistance,year:next.year,day:next.day};if(!assistance)R.awardPractice(next,{eventId:caseId+':diagnostic',kind:'skill',track:r.phases[0].choices[0].skill});
    B.event(next,'operation:puzzle:correct:'+caseId,`${r.title}: the maintenance evidence was checked ${assistance?'with assistance':'by your analysis'}.`,{sourceStatus:'NEW_GAME_FICTION_NOT_CANON'});
   }else{o.diagnosticMistakes.push(choiceId);next.resources.exposure=R.CLAMP(next.resources.exposure+1,0,20);B.event(next,'operation:puzzle:miss:'+caseId+':'+choiceId,`${r.title}: a mistaken inference was logged and corrected.`,{sourceStatus:'NEW_GAME_FICTION_NOT_CANON'});}
   return {success:right,wrong:!right};
  });
  if(answerResult?.success&&!assistance){window.RR_EVENTS?.celebrate('focus');B.playSound('key_pickup');}
  return answerResult;
 }
 function action(verb,arg){if(!B.state)return false;if(verb==='open'){if(!look(arg))return false;selected=arg;showHint=false;B.showTab('operations');return true;}
  if(verb==='hint'){if(!look(arg))return false;showHint=!showHint;render();return true;}
  if(verb==='assist')return diagnostic(arg,'assisted',true);
  if(verb==='diagnostic'&&arg?.includes('.')){const i=arg.lastIndexOf('.');return diagnostic(arg.slice(0,i),arg.slice(i+1));}
  if(verb==='choose'&&arg?.includes('.')){const i=arg.lastIndexOf('.');return choose(arg.slice(0,i),arg.slice(i+1));}
  return false;
 }
 function overview(s){const completed=records.filter(r=>stateOf(s,r.id)?.phase===3),active=records.filter(r=>stateOf(s,r.id)?.phase>0&&stateOf(s,r.id)?.phase<3);return {completed:completed.length,active:active.length,total:records.length,available:records.filter(r=>!access(s,r)&&stateOf(s,r.id)?.phase!==3).length};}
 return {render,action,overview,access,records,look,stateOf};
})();

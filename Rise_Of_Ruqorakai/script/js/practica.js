/* Pass 8 — evidence-based independent school practicum.
 * Based on 03_Character_Creation/Attributes_and_Progression.md and
 * 11_Progression_and_Balance/Advancement_and_Builds.md.
 * Never grants a spell, changes ethics, worship or faction status.
 */
window.RR_PRACTICA = (() => {
 'use strict';
 const B=window.RR_BRIDGE,{D,R,esc}=B;
 const schools=D.magic_schools.schools;
 const FIELD_NOTES={
  holy:'A Dominion safety mark promises refuge, but a nearby worker questions who the rules actually protect. Study the ward without presuming virtue.',
  spirit:'A passerby reports an uneasy echo near a transit signal. Decide what can be observed without claiming ownership of a memory.',
  illusion:'Two reflected passageways appear equally solid. Test perception against a physical landmark before trusting the elegant answer.',
  nature:'Survey markers divide living roots beside a work road. Can the crossing be studied without uprooting its supports?',
  elemental:'A canal valve trembles under heat and pressure. Make one careful measurement before trying to regulate the flow.',
  arcane:'A regulated relay shows a discrepancy between the written calibration and its visible response. Find the smallest safe test.',
  chaos:'Two demonstrations differ despite matching setup notes. Record uncertainty rather than declaring an impossible law.',
  blood:'A medical inquiry invites volunteers under the Dominion banner. Study limits and consent before any living-body technique.',
  necromancy:'An old burial register is threatened by structural work. Test a non-invasive preservation method without claiming the deceased speak.',
  dream:'Workers describe unsettling dreams after an overnight shift. Compare voluntary testimony without assuming access to private thoughts.',
  infernal:'A contract highlights its measurable benefits and hides material costs in formal clauses. Check the real limits before any pact is invoked.'
 };
 const $=id=>document.getElementById(id);
 const MODES={
  observe:{title:'Observe and document',facet:'awareness',skill:'inquiry',cost:1,pressure:5,detail:'Verify what the local environment actually demonstrates; create no supernatural claim.'},
  stabilize:{title:'Contain a small exercise',facet:'attunement',skill:null,cost:2,pressure:5,detail:'Attempt a bounded, harmless training effect with a safe stop condition.'},
  discipline:{title:'Demonstrate the named training object',facet:'attunement',skill:null,cost:2,pressure:5,detail:'Context-specific practice; Covenant friction applies only where the named exercise calls for a conflicting habit.'},
  consent:{title:'Discuss risks and consent',facet:'presence',skill:'negotiation',cost:1,pressure:5,detail:'Practice explaining a school’s limits to a willing local participant.'}
 };
 function safe(s){return !!s&&!s.gameOver&&s.year<276&&!s.battle&&!['encounter','quest','trial'].includes(s.scene?.type)&&['market','sanctuary'].includes(s.location.zone);}
 const key=(s,id)=>`${s.location.settlementId}:${id}`;
 const name=id=>schools.find(x=>x.id===id);
 function available(s,id,mode){
  if(!safe(s))return 'Study requires a safe settlement or sanctuary, outside any active encounter or trial.';
  if(!name(id)||!MODES[mode])return 'Unknown discipline or exercise.';
  if((s.schools[id]||0)>=20)return 'School rank already capped.';
  if(s.schoolPractica?.[key(s,id)])return 'A school-specific exercise has already been recorded at this settlement.';
  if(s.resources.aether<MODES[mode].cost)return `Requires ${MODES[mode].cost} Aether.`;
  if(s.resources.breath<1)return 'Requires at least 1 Breath.';
  return null;
 }
 function renderInPaths(){
  const s=B.state,root=$('tab-paths');if(!s||!root)return;
  let pane=$('practica-panel');if(!pane){pane=document.createElement('section');pane.id='practica-panel';pane.className='sheet-block practica-panel';root.append(pane);}
  const cards=schools.map(sc=>{
   const record=s.schoolPractica?.[key(s,sc.id)],rank=s.schools[sc.id]||0,marks=s.schoolMarks[sc.id]||0;
   const lock=available(s,sc.id,'observe');const discipline=RR_DISCIPLINES.catalog.training[sc.id],friction=RR_DISCIPLINES.assess(s.axes,[sc.id]);
   const status=record?`Completed here: ${record.mode} · ${record.success?'verified':'partial observation'} (day ${record.day})`:lock||'Choose a safe, meaningful exercise. One at this site per discipline, ever.';
   return `<article class="practica-card"><strong>${esc(sc.name)}</strong><p class="small">${esc(FIELD_NOTES[sc.id]||'Study a bounded phenomenon and record what is actually observed.')}</p><p class="help">${esc(sc.canonicalFocus||'Independent discipline')} · Rank ${rank}/20 · ${marks}/2 marks</p><p class="small">${esc(status)}</p><label class="field">Practice method<select data-practica-mode="${esc(sc.id)}" aria-label="Training method for ${esc(sc.name)}"><option value="observe">Observe and document · 1 Aether</option><option value="stabilize">Contain a safe exercise · 2 Aether</option><option value="consent">Discuss risks and consent · 1 Aether</option><option value="discipline">${esc(discipline.object)} · 2 Aether</option></select></label><p class="help">${esc(discipline.context)} Named exercise: base pressure 5 · ${esc(RR_DISCIPLINES.label(friction))}. Observation, safe containment and consent alternatives have no new penalty.</p><button class="btn ghost" type="button" data-practica-attempt="${esc(sc.id)}" ${lock?'disabled':''}>Attempt one practicum</button></article>`;
  }).join('');
  pane.innerHTML=`<h3>Independent School Practica · Local Field Study</h3><div class="notice"><strong>Practice is not spell acquisition.</strong> Each discipline needs two different, recorded, meaningful training scenes per rank. At ranks 4, 8, 12, 16 and 20 you must also demonstrate learning using the standard controls above. A practicum costs Aether and one Breath, uses the shared current deck, and is allowed only once per school per settlement across the whole journey. Setbacks are documented as partial research, not rerolled. No books or class worship are required.</div><div class="practica-grid">${cards}</div><p class="help">Sources: independent-school progression and safety-gated solo field tests in the supplied foundation. Approved appearance is cultural canon; ancestry training affinity is a proposed game mechanic. Exercise framing is proposed game fiction, not a historical claim about a named local mentor.</p>`;
 }
 function attempt(id,mode){const s=B.state,error=available(s,id,mode);if(error){B.toast(error);return false;}
  const m=MODES[mode],sc=name(id),recordKey=key(s,id),eventKey='school-practicum:'+recordKey;
  const result=B.transact(eventKey,t=>{
   if(available(t,id,mode))return false;
   t.schoolPractica??={};
   t.resources.aether-=m.cost;
   t.resources.breath-=1;
   const ancestryPrep=window.RR_ANCESTRY?.trainingBonus(t,id)||0;
   const friction=RR_DISCIPLINES.assess(t.axes,[id],mode);
   const check=R.effort(t,{facet:m.facet,skill:m.skill,school:['stabilize','discipline'].includes(mode)?id:undefined,prep:ancestryPrep,pressure:Math.min(13,m.pressure+friction.amount),sceneId:eventKey+':'+mode});
   if(!check.success)t.resources.exposure=R.CLAMP(t.resources.exposure+1,0,20);
   const award=(mode!=='discipline'||check.success)?R.awardPractice(t,{kind:'school',track:id,eventId:eventKey}):null;
   t.schoolPractica[recordKey]={schoolId:id,settlementId:t.location.settlementId,mode,year:t.year,day:t.day,success:check.success,margin:check.margin,current:check.current,...(mode==='discipline'?{friction,trainingObject:RR_DISCIPLINES.catalog.training[id].object}: {})};
   const desc=check.success?'a witnessed, bounded finding':'a recorded limitation; one Exposure gained';
   B.event(t,eventKey,`${sc.name} practicum (${m.title}): ${desc}. Current ${check.current>=0?'+':''}${check.current}, margin ${check.margin}. The school gains ${award?'one distinct practice mark':'no repeat mark'}.${ancestryPrep?' Documented ancestry training affinity supplied +1 effort; no rank or spell was granted.':''}`,{check,friction,sourceStatus:'NEW_GAME_DESIGN'});
  });
  if(result!==false)B.toast('Field study recorded in your Chronicle and character sheet.');
  return result!==false;
 }
 document.addEventListener('click',ev=>{
  const button=ev.target.closest('[data-practica-attempt]');if(!button||button.disabled)return;
  const schoolId=button.dataset.practicaAttempt;
  const sel=button.closest('.practica-card')?.querySelector('[data-practica-mode]');
  attempt(schoolId,sel?.value||'observe');
 });
 return {safe,available,attempt,renderInPaths,MODES};
})();

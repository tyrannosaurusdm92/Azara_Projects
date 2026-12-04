/* Pass 18 — source-based Focus techniques in documented Classical settlements.
   Catalogue: psionic_abilities.json (79 entries). This deliberately supports only
   bounded novice actions with verified local targets; the other techniques remain
   discoverable descriptions, not fictitiously working controls.
   Native Effort/Current deck; no d20 arithmetic. Unwilling telepathy is excluded.
*/
window.RR_PSIONICS=(()=>{'use strict';
 const catalogue=window.RR_PSIONIC_CATALOG, all=catalogue.records, byId=new Map(all.map(a=>[a.id,a]));
 const ACTIVE=new Set(['psi-stillpoint-breath','psi-telltale-grain','psi-quiet-ledger','psi-grain-choice','psi-chalk-carousel','psi-memory-landmark','psi-cistern-eddy','psi-fracture-premonition']);
 const VENUE=/^(EDUCATIONAL|ARCANE|GUILD|LIBRARY)$/i;
 const MACHINE=/^(CRAFT|INDUSTRIAL|TRANSIT|ARCANE|EDUCATIONAL|GUILD)$/i;
 const isAza=s=>s?.character?.speciesId==='azaraan';
 const discipline=s=>(Object.entries(s?.paths||{}).some(([id,p])=>p?.rank>0&&!p.retired&&/-psionist$/.test(id))?'class-path':'');
 const hasIntro=(s,key)=>isAza(s)||!!s?.psionicTraining?.[key]||!!discipline(s);
 const ranks=s=>s?.psionicRanks||{};
 const checkId=(siteId,abilityId,kind,targetId)=>'psi:'+siteId+':'+abilityId+':'+kind+':'+targetId;
 const targetNames={site:'settlement',building:'building',person:'person'};
 const isIndexed=(siteId)=>window.RR_DATA?.sheet_world?.settlements?.some(x=>x.id===siteId);
 const isAt=(s,siteId)=>s&&!s.gameOver&&s.year<276&&s.location?.settlementId===siteId;
 const isValidatedTarget=(ctx,kind,id)=>kind==='site'||(kind==='building'&&String(ctx?.building?.id)===String(id))||(kind==='person'&&String(ctx?.npc?.id)===String(id));
 function supported(s,siteId,a,kind,targetId,ctx={}){
  if(!a||!ACTIVE.has(a.id))return 'This technique has no implemented local target in this pass.';
  if(!isIndexed(siteId)||!isAt(s,siteId)||s.battle)return 'Visit this settlement before committing a psionic action.';
  if(!isValidatedTarget(ctx,kind,targetId))return 'A verified, mapped source target is required.';
  if(!hasIntro(s,a.discipline))return 'An introductory discipline exercise is required first.';
  if((ranks(s)[a.discipline]||0)<a.requiredDisciplineRank)return 'Discipline rank below the named technique requirement.';
  if((s.resources?.focus||0)<a.focusCost)return 'Insufficient Focus. Rest or choose a less demanding action.';
  if(s.psionicHistory?.[checkId(siteId,a.id,kind,targetId)])return 'This exact observed situation has already been resolved.';
  if(a.id==='psi-stillpoint-breath'&&!(kind==='site'&&targetId===siteId))return 'Stillpoint Breath is a self-centered preparation at the current settlement.';
  if(a.id==='psi-telltale-grain'&&!(kind==='building'&&MACHINE.test(ctx?.building?.type||'')))return 'A mapped workshop, machine-related or comparable research site is required.';
  if(a.id==='psi-quiet-ledger'){
   if(kind!=='person')return 'This technique requires a personally observed sequence from a person.';
   const prior=s.provincialFieldwork?.[[siteId,'person',targetId,'interview'].join('::')];
   if(!prior?.success)return 'First conduct a successful, ordinary witnessed interview.';
   const week=ctx?.npc?.weeklySchedule||ctx?.npc?.schedule||[];
   if(!Array.isArray(week)||week.length<5)return 'This record does not contain the necessary five-step observed sequence.';
  }
  if(a.id==='psi-grain-choice'){
   if(kind!=='site'||targetId!==siteId)return 'Grain-Choice is grounded in the current mapped terrain.';
   const biome=window.RR_BIOMES?.get(siteId)?.biome;
   if(!['Hills','Mountainside','Wetland','Valley','Cavern','Riverside'].includes(biome))return 'The selected terrain lacks an explicit uneven-footing profile.';
  }
  const survey=s.provincialFieldwork?.[`${siteId}::site::${siteId}::survey`],hazard=s.provincialFieldwork?.[`${siteId}::site::${siteId}::save`],terrain=window.RR_BIOMES?.rule(siteId),biome=window.RR_BIOMES?.get(siteId)?.biome;
  if(['psi-chalk-carousel','psi-memory-landmark','psi-cistern-eddy','psi-fracture-premonition'].includes(a.id)){
   if(!['market','sanctuary'].includes(s.location.zone))return 'Return to a safe local street scene.';
   if(a.id==='psi-chalk-carousel'&&!(kind==='site'&&targetId===siteId&&terrain?.surveySkill==='navigation'&&!survey))return 'An unresolved mapped Navigation survey and three loose practice markers are required.';
   if(a.id==='psi-memory-landmark'&&!(kind==='site'&&targetId===siteId&&survey?.success))return 'First personally complete a successful terrain survey.';
   if(a.id==='psi-cistern-eddy'&&!(kind==='site'&&targetId===siteId&&['Wetland','Riverside'].includes(biome)&&survey?.success&&!hazard))return 'Requires a surveyed wet crossing with an unresolved hazard and an open-water exercise.';
   if(a.id==='psi-fracture-premonition'&&!(kind==='building'&&MACHINE.test(ctx?.building?.type||'')&&s.provincialFieldwork?.[`${siteId}::building::${targetId}::investigate`]?.success&&terrain?.surveySkill==='navigation'&&!survey))return 'First investigate a mapped engineering structure successfully; an unresolved local Navigation survey is required.';
  }
  return null;
 }
 function preview(s,siteId,a,kind,targetId,ctx={}){const err=supported(s,siteId,a,kind,targetId,ctx);return {allowed:!err,reason:err||a.effect,cost:a.focusCost,discipline:a.discipline,rank:a.requiredDisciplineRank,area:a.areaOfEffect,range:a.range};}
 function trainingAllowed(s,siteId,building,disciplineId){
  if(!['telekinetic','telepathic','psionic'].includes(disciplineId)||!isIndexed(siteId)||!isAt(s,siteId))return 'Training needs a valid local source.';
  if(!building?.id||!VENUE.test(building.type||''))return 'Introductory work requires an indexed learning/guild/library venue.';
  if(hasIntro(s,disciplineId))return 'This novice discipline is already accessible.';
  if((s.resources?.focus||0)<1)return 'This exercise requires one Focus.';
  if(s.psionicTrainingAttempts?.[siteId+'::'+building.id+'::'+disciplineId])return 'This particular introductory exercise has already been resolved.';
  return null;
 }
 function train({siteId,building,disciplineId}){const B=window.RR_BRIDGE, s=B?.state, err=trainingAllowed(s,siteId,building,disciplineId);if(err){B?.toast?.(err);return false;}
  const eventId='psi-train:'+siteId+':'+building.id+':'+disciplineId;
  return !!B.transact(eventId,t=>{
   if(trainingAllowed(t,siteId,building,disciplineId))return false;
   t.psionicTrainingAttempts??={};t.psionicTraining??={};t.psionicRanks??={};
   t.resources.focus-=1;
   const facet=disciplineId==='telekinetic'?'reason':disciplineId==='telepathic'?'resolve':'awareness',pressure=5;
   const current=window.RR_RULES.draw(t,eventId),effort=t.facets[facet],margin=effort+current-pressure,success=margin>=0;
   t.psionicTrainingAttempts[siteId+'::'+building.id+'::'+disciplineId]={siteId,buildingId:building.id,disciplineId,current,margin,success,year:t.year,day:t.day};
   if(success){t.psionicTraining[disciplineId]={siteId,buildingId:building.id,year:t.year,day:t.day};t.psionicRanks[disciplineId]=0;}
   window.RR_RULES.log(t,eventId,`${disciplineId} introductory observation ${success?'demonstrated':'needs a different guide or setting'}. Focus spent once; Current ${current}.`,{sourceStatus:'NEW_GAME_DESIGN_GUIDED_RANK0_PRACTICE'});
   return success?'Introductory discipline practiced; novice work is now available.':'The demonstration needs further training; the Focus cost remains spent.';
  });
 }
 function perform({siteId,abilityId,kind,targetId,context={}}){const B=window.RR_BRIDGE, s=B?.state, a=byId.get(abilityId),err=supported(s,siteId,a,kind,targetId,context);if(err){B?.toast?.(err);return false;}
  const eventId=checkId(siteId,abilityId,kind,targetId);
  return !!B.transact(eventId,t=>{
   if(supported(t,siteId,a,kind,targetId,context))return false;
   t.psionicHistory??={};t.psionicRanks??={};
   t.resources.focus-=a.focusCost; // On success OR failure, paid before drawing.
   if(['psi-stillpoint-breath','psi-grain-choice','psi-quiet-ledger','psi-chalk-carousel','psi-cistern-eddy','psi-fracture-premonition'].includes(abilityId))delete t.psionicPrep; // Beginning another maintained preparation ends the previous one.
   const facet=a.discipline==='telekinetic'?'reason':a.discipline==='telepathic'?'resolve':'awareness',rank=t.psionicRanks[a.discipline]||0;
   const pressure=({'psi-telltale-grain':6,'psi-grain-choice':7,'psi-chalk-carousel':5,'psi-memory-landmark':5,'psi-cistern-eddy':8,'psi-fracture-premonition':7}[abilityId]||5)+(t.resources.exposure>=3?1:0);
   const effort=t.facets[facet]+Math.floor(rank/4);
   const current=window.RR_RULES.draw(t,eventId),margin=effort+current-pressure,success=margin>=0;
   const entry={id:eventId,siteId,abilityId,kind,targetId,discipline:a.discipline,rank,focusCost:a.focusCost,facet,effort,pressure,current,margin,success,year:t.year,day:t.day,sourceStatus:'SOURCE_TECHNIQUE_BOUNDED_GAME_IMPLEMENTATION'};
   t.psionicHistory[eventId]=entry;
   if(success){
    if(abilityId==='psi-stillpoint-breath')t.psionicPrep={siteId,kind:'stillpoint',targetId:siteId,pressureReduction:1,sourceEventId:eventId};
    if(abilityId==='psi-grain-choice')t.psionicPrep={siteId,kind:'grain-choice',targetId:siteId,prep:1,sourceEventId:eventId};
    if(abilityId==='psi-quiet-ledger')t.psionicPrep={siteId,kind:'quiet-ledger',targetId,prep:1,sourceEventId:eventId};
    const timed={siteId,targetId:siteId,sourceEventId:eventId,year:t.year,day:t.day,zone:t.location.zone,journeys:(t.transportHistory||[]).length};
    if(abilityId==='psi-chalk-carousel')t.psionicPrep={...timed,kind:'chalk-carousel',prep:1};
    if(abilityId==='psi-fracture-premonition')t.psionicPrep={...timed,kind:'fracture-premonition',prep:1};
    if(abilityId==='psi-cistern-eddy')t.psionicPrep={...timed,kind:'cistern-eddy',pressureReduction:1};
    if(abilityId==='psi-memory-landmark'){
     const observed=t.provincialFieldwork[`${siteId}::site::${siteId}::survey`];t.clues??={};t.clues['psi:'+eventId]={siteId,targetId,method:abilityId,description:`Recalled personal survey: ${observed.biome||window.RR_BIOMES.get(siteId)?.biome}; recorded Current ${observed.current}, margin ${observed.margin}. Recollection is not independent corroboration.`,sourceStatus:'SIMULATION_OBSERVATION_NOT_CANON',sourceEventId:observed.id};
    }
    if(abilityId==='psi-telltale-grain'){
     t.clues??={};t.clues['psi:'+eventId]={siteId,targetId,method:abilityId,description:'You notice a difference in observed mechanical rhythm. This records a local pattern, not a previously unknown canonical event.',sourceStatus:'SIMULATION_OBSERVATION_NOT_CANON'};
    }
    t.psionicPractice??={};t.psionicPractice[a.discipline]=Math.min(2000,(t.psionicPractice[a.discipline]||0)+1);
   } else t.resources.exposure=Math.min(99,(t.resources.exposure||0)+1);
   window.RR_RULES.log(t,eventId,`${a.name}: ${success?'bounded effect established':'observed limit; no forced target contact'}. Focus ${a.focusCost}, Current ${current}, margin ${margin}.`,{sourceStatus:a.sourceStatus});
   return entry;
  });
 }
 // Proposed first milestone: four successful distinct local technique scenes and one guided challenge.
 const practiced=(s,x)=>{if(!x.success)return false;
  if(['psi-telltale-grain','psi-memory-landmark'].includes(x.abilityId))return s.clues?.['psi:'+x.id]?.method===x.abilityId;
  const kinds={'psi-stillpoint-breath':'stillpoint','psi-grain-choice':'grain-choice','psi-quiet-ledger':'quiet-ledger','psi-chalk-carousel':'chalk-carousel','psi-cistern-eddy':'cistern-eddy','psi-fracture-premonition':'fracture-premonition'},kind=kinds[x.abilityId];
  return Object.values(s.provincialFieldwork||{}).some(e=>e.siteId===x.siteId&&e.psionicPrepared===kind&&(e.psionicSourceEvent===undefined?(['stillpoint','grain-choice','quiet-ledger'].includes(kind)&&(kind!=='quiet-ledger'||e.targetId===x.targetId)):e.psionicSourceEvent===x.id));
 };
 const practiceSites=(s,d)=>[...new Set(Object.values(s.psionicHistory||{}).filter(x=>x.discipline===d&&practiced(s,x)).map(x=>x.siteId))];
 function appliedAllowed(s,siteId,building,d){
  if(!['telekinetic','telepathic','psionic'].includes(d)||!isIndexed(siteId)||!isAt(s,siteId)||s.battle||!['market','sanctuary'].includes(s.location.zone))return 'Visit a safe indexed learning venue.';
  if(!building?.id||!VENUE.test(building.type||''))return 'Select a mapped academy, guild, library or arcane venue.';
  if(!hasIntro(s,d))return 'Complete introductory practice first.';
  if((ranks(s)[d]||0)>=4)return 'Applied rank already reached; higher milestones are not implemented.';
  if(practiceSites(s,d).length<4)return `Demonstrate successful ${d} techniques with used preparations or recorded observations at four distinct settlements (${practiceSites(s,d).length}/4).`;
  if(s.resources.focus<2)return 'The applied challenge requires 2 Focus.';
  if(s.psionicApplied?.[`${siteId}::${building.id}::${d}`])return 'This venue challenge has already been resolved; seek another mentor.';
  return null;
 }
 function advance({siteId,building,disciplineId:d}){const B=window.RR_BRIDGE,err=appliedAllowed(B?.state,siteId,building,d);if(err){B?.toast(err);return false;}
  const key=`${siteId}::${building.id}::${d}`,id='psi-applied:'+key;
  return !!B.transact(id,t=>{if(appliedAllowed(t,siteId,building,d))return false;
   const facet=d==='telekinetic'?'reason':d==='telepathic'?'resolve':'awareness',cost=2,pressure=6+(t.resources.exposure>=3?1:0),effort=t.facets[facet]+Math.floor((ranks(t)[d]||0)/4)+1;
   t.resources.focus-=cost;const current=window.RR_RULES.draw(t,id),margin=effort+current-pressure,success=margin>=0;
   t.psionicApplied??={};t.psionicApplied[key]={siteId,buildingId:String(building.id),discipline:d,cost,effort,pressure,current,margin,success,year:t.year,day:t.day,evidence:practiceSites(t,d).slice(0,4)};
   if(success){t.psionicRanks??={};t.psionicRanks[d]=4;}else t.resources.exposure=Math.min(99,t.resources.exposure+1);
   window.RR_RULES.log(t,id,`${d}: ${success?'applied discipline rank 4 achieved':'guided challenge complicated; Focus spent'} · Current ${current}, margin ${margin}.`,{sourceStatus:'NEW_GAME_DESIGN_WITNESSED_APPLIED_MILESTONE'});return true;
  });
 }
 function validateApplied(s){const entries=s.psionicApplied;if(entries===undefined)return null;if(!entries||typeof entries!=='object'||Array.isArray(entries)||Object.keys(entries).length>5000)return 'Applied psionic ledger invalid.';
  for(const [k,e] of Object.entries(entries)){if(!e||!['telekinetic','telepathic','psionic'].includes(e.discipline)||!isIndexed(e.siteId)||typeof e.buildingId!=='string'||!e.buildingId||e.buildingId.length>150||k!==`${e.siteId}::${e.buildingId}::${e.discipline}`||e.cost!==2||!Number.isInteger(e.current)||e.current<-2||e.current>2||!Number.isInteger(e.effort)||e.effort<1||e.effort>8||![6,7].includes(e.pressure)||e.margin!==e.effort+e.current-e.pressure||e.success!==(e.margin>=0)||!Number.isInteger(e.year)||e.year<213||e.year>=276||!Number.isInteger(e.day)||e.day<1||e.day>240||!Array.isArray(e.evidence)||e.evidence.length!==4||new Set(e.evidence).size!==4||e.evidence.some(x=>!practiceSites(s,e.discipline).includes(x))||e.success&&(ranks(s)[e.discipline]||0)<4)return 'Applied psionic challenge record invalid.';}
  return null;
 }
 let ui=null,target={siteId:'',kind:'site',targetId:'',context:{}};
 const escapeText=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function mount(host){if(!host)return;ui=host.querySelector('#rr-psionic-field');if(ui)return;
  ui=document.createElement('section');ui.id='rr-psionic-field';ui.className='data-card';ui.style.cssText='padding:17px;margin-top:18px;border:1px solid #6e9eac;border-radius:12px';
  ui.innerHTML='<h3>Psionic field practice · Focus, not Aether</h3><p class="small">The 79 named techniques remain in the codex; only explicitly targeted novice and applied-rank effects are executable here. These are separate from the 11 magic schools. Spend Focus before the one committed Current draw. No involuntary thought reading.</p><p id="rr-psi-target" aria-live="polite"></p><div id="rr-psi-options" class="row" style="display:flex;flex-wrap:wrap;gap:8px"></div><p class="small">Your equipped Arcane Dice Reliquary represents the committed Current; changing its appearance never rerolls outcomes.</p><div id="rr-psi-history" aria-live="polite"></div>';
  host.appendChild(ui);ui.addEventListener('click',e=>{const applied=e.target.closest('button[data-psi-applied]');if(applied){advance({siteId:target.siteId,building:target.context.building,disciplineId:applied.dataset.psiApplied});refresh();return;}const act=e.target.closest('button[data-psi-tech]');if(act){perform({...target,abilityId:act.dataset.psiTech});refresh();return;}const tr=e.target.closest('button[data-psi-train]');if(tr){train({siteId:target.siteId,building:target.context.building,disciplineId:tr.dataset.psiTrain});refresh();}});
  refresh();
 }
 function setTarget(next){target={siteId:next.siteId||'',kind:next.kind||'site',targetId:String(next.targetId||next.siteId||''),context:next.context||{}};refresh();}
 function refresh(){if(!ui)return;const s=window.RR_BRIDGE?.state;if(!s)return;
  const label=ui.querySelector('#rr-psi-target'),ops=ui.querySelector('#rr-psi-options'),history=ui.querySelector('#rr-psi-history');
  label.textContent=`Source target: ${target.siteId||'none'} · ${targetNames[target.kind]||'place'} · ${target.targetId||'none'} · Focus ${s.resources.focus}. Disciplines: ${['telekinetic','telepathic','psionic'].map(d=>d+' '+(ranks(s)[d]||0)).join(' / ')}.`;
  ops.replaceChildren();for(const a of all.filter(a=>ACTIVE.has(a.id))){
   const p=preview(s,target.siteId,a,target.kind,target.targetId,target.context),btn=document.createElement('button');btn.className='btn ghost';btn.type='button';btn.dataset.psiTech=a.id;btn.disabled=!p.allowed;btn.textContent=`${a.name} · ${a.focusCost} Focus`;
   btn.title=`${p.reason} · ${a.areaOfEffect} · ${a.range}`;ops.append(btn);
  }
  if(target.kind==='building'&&VENUE.test(target.context?.building?.type||''))for(const disciplineId of ['telekinetic','telepathic','psionic']){
   const btn=document.createElement('button');btn.className='btn ghost';btn.type='button';btn.dataset.psiTrain=disciplineId;const err=trainingAllowed(s,target.siteId,target.context.building,disciplineId);btn.disabled=!!err;btn.textContent=`Practice ${disciplineId} introduction · 1 Focus`;btn.title=err||'Bounded source-venue demonstration, one attempt here';ops.append(btn);const adv=document.createElement('button');adv.className='btn ghost';adv.type='button';adv.dataset.psiApplied=disciplineId;const block=appliedAllowed(s,target.siteId,target.context.building,disciplineId);adv.disabled=!!block;adv.textContent=`Applied ${disciplineId} rank 4 · ${practiceSites(s,disciplineId).length}/4 sites · 2 Focus`;adv.title=block||'Guided applied challenge; one attempt here';ops.append(adv);
  }
  const entries=Object.values(s.psionicHistory||{}).filter(x=>x.siteId===target.siteId).slice(-6);history.textContent=entries.length?'Recorded techniques: '+entries.map(x=>`${byId.get(x.abilityId)?.name||x.abilityId} (${x.success?'succeeded':'complicated'}, Current ${x.current})`).join(' · '):'No psionic field technique recorded here.';
 }
 return Object.freeze({catalogue,ACTIVE,byId,isAza,hasIntro,preview,trainingAllowed,train,perform,advance,appliedAllowed,validateApplied,practiceSites,mount,setTarget,refresh,checkId});
})();

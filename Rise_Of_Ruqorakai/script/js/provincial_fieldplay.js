/* Pass 16: Bounded provincial field interactions.
   Source: Combat_Rules.md (twelve-token deck, effort vs pressure),
   Events_and_Consequences.md (observed evidence), NPC schedules (simulation),
   Techniques_and_Conditions.md. Advantage/disadvantage and reactive saves are
   explicitly NEW_GAME_DESIGN modifiers to the existing Effort/Current mechanics:
   one preparation edge or pressure edge, NEVER extra RNG/deck draw.
*/
window.RR_FIELDPLAY=(()=>{'use strict';
 const R=window.RR_RULES,D=window.RR_DATA;
 const SKILLS={survey:{label:'Survey the actual settlement biome',facet:'awareness',skill:'fieldcraft',pressure:6},investigate:{label:'Investigate a mapped location',facet:'reason',skill:'inquiry',pressure:6},
  interview:{label:'Speak with a recorded person',facet:'presence',skill:'negotiation',pressure:6},
  contest:{label:'Contest a stated claim',facet:'resolve',skill:'negotiation',pressure:6},
  save:{label:'Resist a local hazard',facet:'resolve',skill:'warding',pressure:6},
  arcane:{label:'Examine a magical trace',facet:'attunement',skill:null,pressure:7}};
 const allowed=Object.keys(SKILLS);
 const key=(siteId,kind,targetId,method)=>[siteId,kind,targetId,method].join('::');
 function hasSite(site){return D.sheet_world.settlements.some(x=>x.id===site);}
 function verify(s,siteId,kind,targetId,method,context={}){
  if(!allowed.includes(method)||!hasSite(siteId)||s.location?.settlementId!==siteId)return 'Travel to this settlement before attempting this action.';
  if(!['building','person','site'].includes(kind)||!targetId||String(targetId).length>150)return 'A mapped target is required.';
  if(kind==='person'&&!['interview','contest'].includes(method)||kind==='building'&&!['investigate','arcane'].includes(method)||kind==='site'&&!['save','survey'].includes(method))return 'That approach is not relevant to this target.';
  if(kind==='site'&&targetId!==siteId)return 'Hazard location does not match.';
  if(kind==='building'&&context?.building?.id!==targetId||kind==='person'&&context?.npc?.id!==targetId)return 'Unverified location or resident.';
  const k=key(siteId,kind,targetId,method);
  if(s.provincialFieldwork?.[k])return 'That exact approach has already been resolved. Try different evidence or another location.';
  if(method==='contest'&&!s.provincialFieldwork?.[key(siteId,kind,targetId,'interview')])return 'Speak with this person first before contesting their claim.';
  if(method==='arcane'&&!/arcane|magical|ward|laborator|academy|alchem|healing|research|institute|industrial|religious/i.test([context?.building?.type,context?.building?.purpose,context?.building?.name].join(' ')))return 'No supported research or warded site context for this approach.';
  if(method==='arcane'&&!Object.values(s.schools||{}).some(v=>v>0))return 'A learned magical school is required; class membership grants no school rank.';
  if(method==='arcane'&&(s.resources?.aether||0)<1)return 'Insufficient Aether.';
  if(s.battle)return 'Finish the current encounter before local fieldwork.';
  if(s.gameOver||s.year>=276)return 'This journey has ended.';
  return null;
 }
 function perform(args){const b=window.RR_BRIDGE,s=b?.state;if(!s)return false;
  const {siteId,kind,targetId,method,context={}}=args,err=verify(s,siteId,kind,targetId,method,context);
  if(err){b.toast(err);return false;}
  const id='province:'+key(siteId,kind,targetId,method),base=SKILLS[method],biome=window.RR_BIOMES?.get(siteId),terrain=window.RR_BIOMES?.rule(siteId);
  const cfg=(method==='survey'||method==='save')?{...base,pressure:terrain?.pressure||base.pressure,skill:method==='survey'?(terrain?.surveySkill||'fieldcraft'):base.skill}:base;
  let outcome=null;
  const worked=b.transact(id,t=>{
   if(verify(t,siteId,kind,targetId,method,context))return false;
   t.provincialFieldwork??={};t.provincialTrust??={};
   const bId=context?.npc?.workBuildingId||context?.npc?.homeBuildingId||context?.npc?.job?.buildingId||'';
   const observed=bId?t.provincialFieldwork[key(siteId,'building',bId,'investigate')]:null;
   // Preparation must actually be supported by a prior observed source location.
   const priorSurvey=t.provincialFieldwork[key(siteId,'site',siteId,'survey')];
   const prepared=((method==='interview'||method==='contest')&&!!observed)||(method==='save'&&priorSurvey?.success===true);
   // A Source Focus technique can change ONE appropriate subsequent action.
   // No extra deck draws or generic permanent buffs.
   const pending=t.psionicPrep;const psi=pending?.siteId===siteId&&(pending.year===undefined||(pending.year===t.year&&pending.day===t.day&&pending.zone===t.location.zone&&pending.journeys===(t.transportHistory||[]).length))?pending:null;
   const psiFit=!!psi&&((psi.kind==='stillpoint'&&method!=='survey')||(psi.kind==='grain-choice'&&method==='survey'&&cfg.skill==='fieldcraft')||(psi.kind==='quiet-ledger'&&method==='contest'&&targetId===psi.targetId)||(['chalk-carousel','fracture-premonition'].includes(psi.kind)&&method==='survey'&&cfg.skill==='navigation')||(psi.kind==='cistern-eddy'&&method==='save'));
   const crossing=method==='save'?window.RR_CROSSING?.active(t,siteId):null;
   const disadvantage=(t.resources.exposure||0)>=3;
   const school=method==='arcane'?Object.keys(t.schools).find(x=>t.schools[x]>0):null;
   const charge=method==='arcane'?1:0;
   t.resources.aether-=charge;
   const check=R.effort(t,{facet:cfg.facet,skill:cfg.skill||undefined,school:school||undefined,prep:Math.min(2,(prepared?1:0)+(psiFit?(psi.prep||0):0)+(crossing?.mode==='prep'?1:0)),pressure:cfg.pressure+(disadvantage?1:0)-(psiFit?(psi.pressureReduction||0):0),sceneId:id});
   if(psiFit)delete t.psionicPrep;
   let versus=null,win=check.success;
   if(method==='contest'){
    // Same-beat contested draw: observer's signed Current versus local person's
    // visible pressure/resolve; neither participant receives a second turn.
    const opposition=R.draw(t,id+':opposed');
    const oppositionEffort=3+opposition;
    const playerEffort=check.effort+check.current;
    versus={current:opposition,effort:oppositionEffort};
    win=playerEffort>=Math.max(check.pressure,oppositionEffort+3);
   }
   const k=key(siteId,kind,targetId,method),entry={id,siteId,kind,targetId,method,biome:(method==='survey'||method==='save')?biome?.biome:undefined,biomeClassificationStatus:(method==='survey'||method==='save')?biome?.classificationStatus:undefined,year:t.year,day:t.day,facet:cfg.facet,skill:cfg.skill||'',school:school||'',prepared,psionicPrepared:psiFit?psi.kind:undefined,disadvantage,pressure:check.pressure,effort:check.effort,current:check.current,margin:check.margin,success:win,opposition:versus,sourceStatus:'NEW_GAME_DESIGN_BOUNDED_INTERACTION'};
   if(psiFit&&psi.year!==undefined)entry.psionicSourceEvent=psi.sourceEventId;
   if(crossing){entry.crossingSpell=crossing.spellId;crossing.consumed=true;}
   t.provincialFieldwork[k]=entry;
   if(method==='interview'||method==='contest'){
     // Only this witnessed interaction is recorded in this NPC's personal memory.
     t.npcMemory??={};t.npcMemory[targetId]??={};
     t.npcMemory[targetId].lastKnownContact={siteId,day:t.day,year:t.year,method,success:win};
     t.provincialTrust[targetId]=Math.max(-3,Math.min(3,(t.provincialTrust[targetId]||0)+(win?1:method==='contest'?-1:0)));
   }
   if(win){if(method==='investigate'||method==='arcane'||method==='survey'){
     t.clues??={};t.clues['field:'+id]={siteId,targetId,method,description:method==='arcane'?'A trace examination was completed; the observation does not establish an unrecorded supernatural event.':method==='survey'?('Surveyed the local '+(biome?.biome||'unclassified')+' biome; '+(terrain?.hazard||'the path was observed')+'. Source classification: '+(biome?.classificationStatus||'unknown')):'Recorded a bounded site observation; no undiscovered canon facts are assumed.',sourceStatus:'SIMULATION_OBSERVATION_NOT_CANON'};
    }
    if(method==='save'&&t.resources.exposure>0)t.resources.exposure=Math.max(0,t.resources.exposure-1);
    // No repeat farming: one practice mark maximum per distinct source event.
    if(cfg.skill)R.awardPractice(t,{eventId:id,track:cfg.skill});
   }else{t.resources.exposure=Math.min(99,(t.resources.exposure||0)+(crossing?.mode==='ward'?0:1));}
   const clock=window.RR_TRAVEL?.fromTimestamp(window.RR_TRAVEL.timestamp(t)+30);
   if(clock?.year>=276)return false; if(clock){t.year=clock.year;t.day=clock.day;t.clockMinutes=clock.clockMinutes;}
   R.log(t,id,`${win?'Succeeded':'Complicated'}: ${cfg.label} at ${siteId}. Current ${check.current>=0?'+':''}${check.current}, margin ${check.margin}.`,{sourceStatus:'NEW_GAME_DESIGN_BOUNDED_INTERACTION'});
   outcome=entry;return entry;
  });
  if(worked&&outcome)b.toast(`${cfg.label}: ${outcome.success?'successful':'complicated'} · Current ${outcome.current>=0?'+':''}${outcome.current} · margin ${outcome.margin}`);
  return !!worked;
 }
 function history(s,siteId,targetId){return Object.values(s?.provincialFieldwork||{}).filter(x=>x.siteId===siteId&&(!targetId||x.targetId===targetId));}
 function label(method){return SKILLS[method]?.label||method;}
 return Object.freeze({perform,verify,history,label,key,SKILLS});
})();

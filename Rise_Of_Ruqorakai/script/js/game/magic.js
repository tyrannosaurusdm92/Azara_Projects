/* The recorded spell catalogue supplies identity, cost and outcome. Only entries
   with a bounded, implemented target are offered as actions. */
window.RR_MAGIC=(()=>{'use strict';
const PREP=Object.freeze({'spell-echo-witness':{gate:'gate'},'spell-counterweight-script':{gate:'gate'},'spell-night-map':{forest:'forest',cave:'stream'},'spell-painted-door':{cave:'stream'}});
function prepFor(s,id){return PREP[id]?.[s.location.zone]||null;}
const FIELD=new Set(['spell-hearthline','spell-breath-thread','spell-borrowed-angle','spell-rootbridge','spell-adapt-witness-sanctuary','spell-adapt-rootline-mercy','spell-adapt-witnessed-calibration','spell-thornward','spell-mendleaf','spell-vein-quiet','spell-echo-witness','spell-night-map','spell-painted-door','spell-counterweight-script','spell-adapt-pressure-sheath','spell-stonewake-route']);
const COMBAT=new Set(['spell-hearthline','spell-breath-thread','spell-borrowed-angle','spell-silt-lance','spell-measured-push','spell-remainder-pulse','spell-clause-of-cinders','spell-adapt-witness-sanctuary','spell-thornward','spell-mendleaf','spell-vein-quiet','spell-fungal-accord','spell-kiln-break','spell-glass-equation']);
function canCast(s,sp){return !!sp&&s.spells.includes(sp.id)&&s.schools[sp.schoolId]>=sp.requiredSchoolRank&&s.resources.aether>=sp.aetherCost&&s.resources.vitality>=(sp.vitalityCost||0);}
function fieldPreview(s,sp,R){if(!sp||!FIELD.has(sp.id)||!canCast(s,sp))return {allowed:false,reason:'No supported target or requirements unmet.'};
 const pools=R.pools(s.facets),id=sp.id,zone=s.location.zone;
 if(id==='spell-breath-thread'&&s.resources.vitality>=pools.vitality)return {allowed:false,reason:'Vitality is full; no consenting injured target is present.'};
 if(id==='spell-adapt-pressure-sheath'&&(zone!=='cave'||s.flags['attempt:stream']||s.flags.fieldHazardWard))return {allowed:false,reason:'A still-unresolved water crossing and no existing hazard ward are required.'};
 if(id==='spell-stonewake-route'&&(zone!=='cave'||s.flags['attempt:stream']||!s.flags['attempt:crystal']||s.flags.fieldPrep))return {allowed:false,reason:'First inspect the grotto and leave its stream crossing unresolved; no existing route preparation.'};
 if(id==='spell-vein-quiet'&&(!window.RR_GEAR_CARE?.severity(s,'bleeding')&&s.resources.vitality>=pools.vitality))return {allowed:false,reason:'Vein Quiet requires real bleeding or injury on the consenting caster.'};
 if(PREP[id]&&(!prepFor(s,id)||s.flags['attempt:'+prepFor(s,id)]||s.flags.fieldInquiryPrep))return {allowed:false,reason:'Requires an unresolved corresponding check in this scene and no existing informational preparation.'};
 if(id==='spell-echo-witness'&&zone!=='gate')return {allowed:false,reason:'There is no independently observed archival imprint at this site.'};
 if(id==='spell-night-map'&&!['forest','cave'].includes(zone))return {allowed:false,reason:'The current scene is not an unsettled, navigable route.'};
 if(id==='spell-painted-door'&&zone!=='cave')return {allowed:false,reason:'No existing obscured passage is present at this site.'};
 if(id==='spell-counterweight-script'&&zone!=='gate')return {allowed:false,reason:'No mechanical survey structure exists in this scene.'};
 if(id==='spell-mendleaf'&&(!window.RR_GEAR_CARE?.severity(s,'bleeding')||zone!=='forest'))return {allowed:false,reason:'A consenting injured caster and a live leaf in this forest are required.'};
 if(id==='spell-thornward'&&!['forest','cave'].includes(zone))return {allowed:false,reason:'Living roots or thorn cover must exist at this site.'};
 if(id==='spell-thornward'&&s.flags.fieldWard?.impact>=2)return {allowed:false,reason:'Equal or stronger protective cover remains.'};

 if(['spell-hearthline','spell-adapt-witness-sanctuary','spell-borrowed-angle'].includes(id)&&(zone!=='hall'||s.flags.watcherPassed))return {allowed:false,reason:'No pending hostile contact at this site.'};
 if(['spell-rootbridge','spell-adapt-rootline-mercy'].includes(id)&&!['forest','cave'].includes(zone))return {allowed:false,reason:'No unstable crossing at this site.'};
 if(['spell-rootbridge','spell-adapt-rootline-mercy'].includes(id)&&(zone==='forest'&&s.flags['attempt:forest']||zone==='cave'&&s.flags['attempt:stream']))return {allowed:false,reason:'The relevant route has already been checked.'};
 if(id==='spell-adapt-witnessed-calibration'&&!['gate','hall'].includes(zone))return {allowed:false,reason:'No faulty ward at this site.'};
 if(id==='spell-adapt-witnessed-calibration'&&(s.clues.watcher_isolator||s.flags.watcherPassed))return {allowed:false,reason:'The isolator is already known.'};
 if(['spell-hearthline','spell-adapt-witness-sanctuary'].includes(id)&&s.flags.fieldWard?.impact>=(id==='spell-hearthline'?3:2))return {allowed:false,reason:'An equal or stronger refuge is active.'};
 if(id==='spell-borrowed-angle'&&s.flags.fieldDefense?.pressure>=2)return {allowed:false,reason:'A silhouette is already active.'};
 return {allowed:true,reason:sp.description};}
function fieldEffect(s,sp,R){const id=sp.id;if(PREP[id])s.flags.fieldInquiryPrep={spellId:id,kind:prepFor(s,id),zone:s.location.zone,site:s.location.settlementId,year:s.year,day:s.day,journeys:(s.transportHistory||[]).length};
 if(id==='spell-breath-thread'){const before=s.resources.vitality;s.resources.vitality=Math.min(R.pools(s.facets).vitality,before+3);return `You steady yourself and recover ${s.resources.vitality-before} Vitality.`;}
 if(id==='spell-adapt-pressure-sheath'){s.flags.fieldHazardWard={id,kind:'wet',reduce:2,zone:s.location.zone};return 'Moving water is diverted around the unresolved crossing; up to two wet-hazard Exposure is prevented on its next failed check.';}
 if(id==='spell-stonewake-route'){s.flags.fieldPrep={spellId:id,zone:s.location.zone,value:1};return 'Temporary footings give +1 preparation for the existing stream crossing; they do not guarantee a safe passage.';}
 if(id==='spell-vein-quiet'){const before=s.resources.vitality;const b=window.RR_GEAR_CARE?.severity(s,'bleeding')||0;window.RR_GEAR_CARE?.reduce(s,'bleeding',2);s.resources.vitality=Math.min(R.pools(s.facets).vitality,before+3);return `Consensual Vein Quiet reduces bleeding by ${Math.min(2,b)} and restores ${s.resources.vitality-before} Vitality; wounds remain.`;}
 if(id==='spell-echo-witness'){s.clues['echo:survey-gate']={id:'echo:survey-gate',source:'uncertain gate-imprint, not a person’s testimony',status:'unverified',year:s.year,day:s.day,sourceStatus:'PROPOSED_SCENE_INFERENCE'};return 'An uncertain imprint is recorded for corroboration; it is not sworn testimony or verified fact.';}
 if(id==='spell-night-map'){s.clues['dream:route:'+s.location.zone]={id:'dream:route:'+s.location.zone,source:'symbolic dream route',status:'uncertain',year:s.year,day:s.day,sourceStatus:'PROPOSED_SCENE_INFERENCE'};return 'A symbolic route impression is recorded as uncertain, never an infallible destination.';}
 if(id==='spell-painted-door'){s.clues['illusion:cave-contrast']={id:'illusion:cave-contrast',source:'contrast study of the existing grotto bypass',status:'uncertain',year:s.year,day:s.day,sourceStatus:'PROPOSED_SCENE_INFERENCE'};return 'Contrast exposes a possible line around the existing cave passage, without creating a new doorway.';}
 if(id==='spell-counterweight-script'){s.clues['arcane:gate-load']={id:'arcane:gate-load',source:'survey-arch load model',status:'uncertain measurement',year:s.year,day:s.day,sourceStatus:'PROPOSED_SCENE_INFERENCE'};return 'A probable load imbalance is recorded; actual isolation still requires independent verification.';}
 if(id==='spell-mendleaf'){window.RR_GEAR_CARE?.reduce(s,'bleeding',1);return 'With a live leaf and the caster’s consent, one severity of bleeding is treated; wounds remain.';}
 if(id==='spell-thornward'){s.flags.fieldWard={spellId:id,impact:2,beats:1};return 'Living thorn cover absorbs up to two impact from the next hostile contact.';}

 if(id==='spell-hearthline'||id==='spell-adapt-witness-sanctuary'){s.flags.fieldWard={spellId:id,impact:id==='spell-hearthline'?3:2,beats:2};return 'A small refuge reduces the next hostile contact.';}
 if(id==='spell-borrowed-angle'){s.flags.fieldDefense={spellId:id,pressure:2};return 'A near-field silhouette adds 2 pressure to the next attacker.';}
 if(id==='spell-rootbridge'||id==='spell-adapt-rootline-mercy'){s.flags.fieldPrep={spellId:id,zone:s.location.zone,value:1};return 'Living roots give +1 preparation to one relevant field check here.';}
 if(id==='spell-adapt-witnessed-calibration'){s.clues.watcher_isolator={id:'watcher_isolator',source:'calibrated survey gate',status:'verified weak point',year:s.year,day:s.day};return 'A measured weak point is added to the Watcher shutdown route.';}
 return null;}
function combatPreview(s,sp,enemy){if(!canCast(s,sp)||!COMBAT.has(sp.id))return {allowed:false,reason:'This spell has no eligible encounter target.'};if(sp.id==='spell-breath-thread'&&s.resources.vitality>=window.RR_RULES.pools(s.facets).vitality)return {allowed:false,reason:'Vitality is full.'};
 if(sp.id==='spell-glass-equation'&&window.RR_ARCANE_MAINTENANCE.glassGate(s))return {allowed:false,reason:window.RR_ARCANE_MAINTENANCE.glassGate(s)};
 if(sp.id==='spell-vein-quiet'&&(!window.RR_GEAR_CARE?.severity(s,'bleeding')&&s.resources.vitality>=window.RR_RULES.pools(s.facets).vitality))return {allowed:false,reason:'Vein Quiet requires real bleeding or injury on the consenting caster.'};
 if(sp.id==='spell-fungal-accord'&&(s.location.zone!=='forest'||!enemy||/object|construct|remnant|spirit|echo/i.test(enemy.classification||'')))return {allowed:false,reason:'Fungal Accord requires a living, physical pursuer and an actual forest fungal medium.'};
 if(sp.id==='spell-kiln-break'&&(!enemy||enemy.classification!=='animated remnant'||!(/joint|rail|heat|vent|machine|watcher|scuttler|mechan/i.test([enemy.ability,enemy.name].join(' ')))))return {allowed:false,reason:'Kiln Break needs an authored heated machine joint, not an arbitrary living target.'};
 if(sp.id==='spell-mendleaf'&&(!window.RR_GEAR_CARE?.severity(s,'bleeding')||s.location.zone!=='forest'))return {allowed:false,reason:'A live leaf and existing bleeding on the consenting caster are required.'};
 if(sp.id==='spell-thornward'&&!['forest','cave'].includes(s.location.zone))return {allowed:false,reason:'No actual rooted cover at this combat site.'};
 if(sp.id==='spell-thornward'&&s.flags.fieldWard?.impact>=2)return {allowed:false,reason:'An equal ward is active.'};
if(['spell-remainder-pulse','spell-clause-of-cinders'].includes(sp.id)&&enemy?.classification!=='animated remnant')return {allowed:false,reason:'Requires an animated shell or hostile object.'};return {allowed:true,reason:sp.description};}
function combatEffect(s,b,sp,R){const id=sp.id,opponent=window.RR_DATA.creatures.records.find(x=>x.id===b.creatureId)?.name||'opponent';
 if(id==='spell-hearthline'||id==='spell-adapt-witness-sanctuary'){s.flags.fieldWard={spellId:id,impact:id==='spell-hearthline'?3:2,beats:2};return {impact:0,text:'Refuge established.'};}
 if(id==='spell-borrowed-angle'){s.flags.fieldDefense={spellId:id,pressure:2};return {impact:0,text:'Silhouette diverts one contact.'};}
 if(id==='spell-breath-thread'){const heal=Math.min(3,R.pools(s.facets).vitality-s.resources.vitality);return {impact:0,heal,text:`Steadied for ${heal} Vitality.`};}
 if(id==='spell-vein-quiet'){const n=window.RR_GEAR_CARE?.severity(s,'bleeding')||0;window.RR_GEAR_CARE?.reduce(s,'bleeding',2);const heal=Math.min(3,R.pools(s.facets).vitality-s.resources.vitality);return {impact:0,heal,text:`Vein Quiet reduces bleeding by ${Math.min(2,n)} and restores ${heal} Vitality. It does not remove wounds.`};}
 if(id==='spell-mendleaf'){window.RR_GEAR_CARE?.reduce(s,'bleeding',1);return {impact:0,text:'Live-leaf treatment reduces bleeding by one severity; it does not erase wounds.'};}
 if(id==='spell-thornward'){s.flags.fieldWard={spellId:id,impact:2,beats:1};return {impact:0,text:'Rooted thorn cover absorbs up to two impact at the next contact.'};}

 if(id==='spell-fungal-accord'){b.slowBeats=Math.max(b.slowBeats||0,2);return {impact:0,text:`A real forest fungal web slows ${opponent} for two beats; no extra weapon attack or lethal impact.`};}
 if(id==='spell-glass-equation')return {impact:0,text:'One active spell pattern interrupted; no permanent silence or damage.'};
 if(id==='spell-kiln-break'){b.slowBeats=Math.max(b.slowBeats||0,2);return {impact:sp.impact,text:'Heat vents into a verified animated machine joint; its mechanism stalls for two beats after contact.'};}
 if(id==='spell-silt-lance'){b.slowBeats=2;return {impact:sp.impact,text:`Ground stream slows ${opponent} for two beats.`};}
 if(id==='spell-measured-push'){b.displaced=1;return {impact:sp.impact,text:`${opponent} shifts one near band.`};}
 if(['spell-remainder-pulse','spell-clause-of-cinders'].includes(id))return {impact:sp.impact,text:'Bounded hostile-object contact.'};
 return {impact:0,text:'No qualifying target.'};}
/* Dispel is a post-application countermeasure, distinct from a reactive counterspell.
   Source: Spellcasting_Rules.md. A proposed faulty gate seal uses tier 1 + ward 1,
   yielding pressure 4+1+1=6. The 2-Aether field cost is an explicit game addition. */
function dispelPreview(s,schoolId){
 if(!s||s.location?.zone!=='gate'||s.flags?.watcherPassed)return {allowed:false,reason:'The proposed survey-arch ward is not accessible.'};
 if(s.flags?.['dispel:survey-gate'])return {allowed:false,reason:'This sustained pattern has already been tested this scene.'};
 if(!window.RR_DATA.magic_schools.schools.some(x=>x.id===schoolId)||(s.schools?.[schoolId]||0)<4)return {allowed:false,reason:'Requires independently trained school rank 4.'};
 if((s.resources?.aether||0)<2)return {allowed:false,reason:'Requires two Aether.'};
 return {allowed:true,reason:'One Current check, pressure 6 (source tier 1 + ward 1), 2 Aether. Failure at the unstable arch adds one Exposure.'};}
function dispelGate(s,schoolId,R){const gate=dispelPreview(s,schoolId);if(!gate.allowed)return {error:gate.reason};
 s.resources.aether-=2;
 const check=R.effort(s,{facet:'attunement',school:schoolId,pressure:6,sceneId:'dispel:survey-gate'});
 const record={schoolId,current:check.current,margin:check.margin,success:check.success,year:s.year,day:s.day,sourceStatus:'PROPOSED_SURVEY_GATE_OLD_WARD_COUNTERMEASURE'};
 s.flags['dispel:survey-gate']=record;
 if(check.success){s.flags.gateWardDispersed=true;s.clues.watcher_isolator??={id:'watcher_isolator',source:'observed dispelling of the survey arch ward',status:'verified weak point',year:s.year,day:s.day};}
 else s.resources.exposure=R.CLAMP(s.resources.exposure+1,0,20);
 return {check,record,text:check.success?'The faulty arch ward disperses; its measured weak point becomes a usable nonviolent shutdown clue.':'The ward resists; the unstable field adds one Exposure. This pattern cannot be immediately rerolled.'};}
return {canCast,fieldPreview,fieldEffect,combatPreview,combatEffect,dispelPreview,dispelGate,prepFor};})();

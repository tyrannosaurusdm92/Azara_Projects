window.RR_COMBAT=(()=>{'use strict';
const SUPPORTED=new Set(['tech-plain-contact','tech-strain-cut','tech-committed-break','tech-turn-aside','tech-grounded-brace','tech-focus-turn','tech-cover','tech-false-opening','tech-hold-fast','tech-low-slip','tech-return-cut','tech-withdraw-under-cover','tech-measured-shot','tech-hidden-angle','tech-controlled-end']);
function contactPressure(defender,stance='brace',cover=0,footing=0){const facet=stance==='move'?defender.finesse:defender.resolve;return Math.min(13,4+facet+Math.min(2,cover)+Math.min(1,footing));}
function mitigate(state,damage,armor){let ward=state.flags.fieldWard,prevent=ward?.impact||0;if(ward)delete state.flags.fieldWard;return Math.max(0,damage-(armor||0)-prevent);}
function technique(id){return SUPPORTED.has(id)?window.RR_DATA.techniques.records.find(t=>t.id===id)||null:null;}
function options(){return [...SUPPORTED].map(technique).filter(Boolean);}
function projectileKind(w){const name=(w?.category||'').toLowerCase();return name.includes('crossbow')?'bolts':name.includes('bow')?'arrows':name.includes('sling')?'stones':null;}
function projectiles(s){return s.projectiles||{arrows:8,bolts:6,stones:10};}
function available(s,b,id){const t=technique(id);if(!t||!b)return {allowed:false,reason:'No authored combat target.'};
 const G=window.RR_GEAR_CARE,weapon=G.equipped(s,'weapon'),shield=G.equipped(s,'shield'),w=window.RR_DATA.weapons.records.find(x=>x.id===weapon?.catalogId),category=(w?.category||'').toLowerCase();
 const blade=/blade|sword|rapier|cutlass|sabre|knife|dagger|foil/.test(category),finesse=/rapier|foil|sabre|cutlass|knife|dagger|shortsword/.test(category),haft=/heavy|greatsword|staff|hammer|mace|maul|haft|pole|spear|halberd|glaive|axe/.test(category);
 const cover=!!shield||(!b.encounterId&&s.location?.zone==='hall')||['forest','cave'].includes(s.location?.zone);
 const ranged=/bow|crossbow/.test(category),kind=projectileKind(w),reserve=projectiles(s)[kind]||0;
 if(id==='tech-plain-contact'&&(!weapon||projectileKind(w)&&((projectiles(s)[projectileKind(w)]||0)<1||projectileKind(w)==='bolts'&&b.crossbowReady===false)))return {allowed:false,reason:'Plain Contact requires a ready weapon.'};
 if(id==='tech-strain-cut'){
  const etch=weapon?.etchingId,creature=window.RR_DATA.creatures.records.find(x=>x.id===b.creatureId);
  if(etch!=='enchant-short-circuit'||creature?.classification!=='animated remnant')return {allowed:false,reason:'Strain Cut needs a Short Circuit-etched weapon against an authored animated construct; other etched weapons have no documented conditional contact.'};
  if((s.resources?.aether||0)<1)return {allowed:false,reason:'Strain Cut consumes one Aether as well as Breath.'};
  if(b.positionBand==='reach')return {allowed:false,reason:'Strain Cut requires near weapon contact.'};
 }
 if(id==='tech-measured-shot'&&(!ranged||b.positionBand!=='reach'||reserve<1||/crossbow/.test(category)&&b.crossbowReady===false))return {allowed:false,reason:'Measured Shot needs an equipped bow or spanned crossbow, physical ammunition and an observed target at reach/distant range.'};
 if(id==='tech-hidden-angle'&&(!finesse||!(G.severity(s,'concealed')||s.flags?.jaspeySporeVeil===true)))return {allowed:false,reason:'Hidden Angle requires a ready concealed light weapon and verified concealment.'};
 if(id==='tech-controlled-end'&&(!weapon||/animated remnant|spirit|object|construct/i.test(window.RR_DATA.creatures.records.find(x=>x.id===b.creatureId)?.classification||'')))return {allowed:false,reason:'Controlled End requires a weapon and a living, physically containable target.'};
 if(id==='tech-committed-break'&&!haft)return {allowed:false,reason:'Requires an equipped heavy or hafted weapon.'};
 if(id==='tech-turn-aside'&&!blade&&!/buckler/i.test(shield?.name||''))return {allowed:false,reason:'Requires an equipped blade or buckler.'};
 if(id==='tech-grounded-brace'&&!shield&&!cover)return {allowed:false,reason:'Requires an equipped shield or an actual stable surface.'};
 if(id==='tech-focus-turn'&&!/focus/.test(category))return {allowed:false,reason:'Requires an equipped casting focus.'};
 if(id==='tech-cover'&&!cover)return {allowed:false,reason:'Requires a shield or mapped cover at this location.'};
 if(id==='tech-false-opening'&&!finesse)return {allowed:false,reason:'Requires an equipped finesse weapon.'};
 if(id==='tech-false-opening'&&!b.intent)return {allowed:false,reason:'The foe must have an observable movement to read.'};
 if(id==='tech-hold-fast'&&weapon&&!/knife|dagger|shortsword|short blade/.test(category))return {allowed:false,reason:'Requires unarmed hands or a short weapon.'};
 if(id==='tech-hold-fast'&&/animated remnant|memory echo|spirit/i.test(window.RR_DATA.creatures.records.find(x=>x.id===b.creatureId)?.classification||''))return {allowed:false,reason:'This creature has no physically graspable living body.'};
 if(id==='tech-hold-fast'&&b.positionBand==='reach')return {allowed:false,reason:'A grappling hold requires near contact; close the gap first.'};
 if(id==='tech-low-slip'&&(s.skills.footwork||0)<1)return {allowed:false,reason:'Requires trained Footwork and space for one band of relocation.'};
 if(id==='tech-return-cut'&&(!blade||b.coverReadyBeat!==b.beat))return {allowed:false,reason:'Requires a ready blade and a successful Cover in the previous beat.'};
 if(id==='tech-withdraw-under-cover'&&!cover)return {allowed:false,reason:'Requires a shield or a documented line-of-sight break.'};
 const belowHandling=id==='tech-committed-break'&&w&&s.facets[w.handling?.facet||'finesse']<(w.handling?.minimum||1),cost=t.breathCost+(belowHandling?1:0)+(G.severity(s,'shocked')||0);
 if(s.resources.breath<cost)return {allowed:false,reason:`Requires ${cost} Breath${belowHandling?' below the weapon handling minimum':''}.`};
 return {allowed:true,reason:t.outcome,cost};}
function adjustResult(check,delta){check.effort+=delta;check.margin+=delta;check.outcome=check.margin>=6?'decisive':check.margin>=3?'clean':check.margin>=0?'narrow':check.margin>=-2?'miss':'setback';check.success=check.margin>=0;return check;}
return {contactPressure,mitigate,technique,options,available,adjustResult,projectileKind,projectiles};})();

/* Pass 25: source-spell crossing preparation in the authoritative campaign.
   A successful terrain survey supports a bounded PROPOSED route obstacle, not surveyed geography. */
window.RR_CROSSING=(()=>{'use strict';
 const SOURCE='PROPOSED_SURVEY_GATED_CROSSING',HYBRID='hybrid-root-sheath';
 const rawSpell=id=>window.RR_DATA.spells.records.find(x=>x.id===id);
 const hybridParts=()=>[rawSpell('spell-rootbridge'),rawSpell('spell-adapt-pressure-sheath')];
 const defs=Object.freeze({[HYBRID]:{biomes:['Wetland','Riverside'],medium:'Proposed supervised rootstock and safe moving water at the surveyed gap',mode:'prep'},'spell-rootbridge':{biomes:['Forest','Jungle'],medium:'Living rootstock at a simulated short gap',mode:'prep'},'spell-stonewake-route':{biomes:['Wetland','Riverside'],medium:'Surveyed simulated flooded footing',mode:'prep'},'spell-adapt-pressure-sheath':{biomes:['Wetland','Riverside'],medium:'Moving water at the simulated crossing',mode:'ward'}});
 const spell=id=>id===HYBRID?{id:HYBRID,name:'Root-and-Current crossing',schoolId:'nature',requiredSchoolRank:4,aetherCost:Math.max(...hybridParts().map(x=>x.aetherCost))+2}:rawSpell(id),site=id=>window.RR_DATA.sheet_world.settlements.find(x=>x.id===id),biome=id=>window.RR_BIOMES.get(id)?.biome;
 const survey=(s,id)=>s.provincialFieldwork?.[`${id}::site::${id}::survey`],hazard=(s,id)=>s.provincialFieldwork?.[`${id}::site::${id}::save`];
 function preview(s,id,spellId){const d=defs[spellId],sp=spell(spellId);if(!d||!sp||!site(id))return 'Unindexed spell or settlement.';
  if(!s||s.gameOver||s.year>=276||s.battle||s.location.settlementId!==id||!['market','sanctuary'].includes(s.location.zone))return 'Visit this settlement in a safe local scene first.';
  if(!d.biomes.includes(biome(id)))return 'The indexed terrain does not support this proposed crossing medium.';
  if(!survey(s,id)?.success)return 'Complete a successful local terrain survey first.';
  if(hazard(s,id))return 'The local hazard was already resolved.';
  if(s.crossingCasts?.[id])return 'One crossing spell has already been committed at this settlement.';
  if(spellId===HYBRID){if(!hybridParts().every(x=>s.spells.includes(x.id)&&s.schools[x.schoolId]>=Math.max(4,x.requiredSchoolRank))||s.resources.aether<sp.aetherCost)return 'Requires learned Rootbridge and Pressure-Sheath, Nature and Elemental rank 4+, and '+sp.aetherCost+' Aether.';return null;}
  if(!window.RR_MAGIC.canCast(s,sp))return `Learn ${sp.name}, meet ${sp.schoolId} rank ${sp.requiredSchoolRank}, and have ${sp.aetherCost} Aether.`;
  return null;
 }
 function active(s,id){const e=s.crossingCasts?.[id];return e?.success&&!e.consumed&&!e.expired&&e.year===s.year&&e.day===s.day&&e.zone===s.location.zone&&e.journeys===(s.transportHistory||[]).length&&s.location.settlementId===id?e:null;}
 function cast(id,spellId){const B=window.RR_BRIDGE,R=window.RR_RULES,err=preview(B?.state,id,spellId);if(err){B?.toast(err);return false;}
  const sp=spell(spellId),d=defs[spellId],eventId='crossing:'+id;
  const result=B.transact(eventId,s=>{if(preview(s,id,spellId))return false;
   const hybrid=spellId===HYBRID,focus=hybrid&&s.schools.elemental<s.schools.nature?'elemental':sp.schoolId;
   s.resources.aether-=sp.aetherCost;const check=R.effort(s,{facet:'attunement',school:focus,prep:hybrid?2:1,pressure:window.RR_BIOMES.rule(id).pressure+(s.resources.exposure>=3?1:0),sceneId:eventId});
   s.crossingCasts??={};const entry={siteId:id,spellId,mode:d.mode,cost:sp.aetherCost,rank:s.schools[focus],...(hybrid?{hybridRanks:{nature:s.schools.nature,elemental:s.schools.elemental},focusSchool:focus}:{}),year:s.year,day:s.day,zone:s.location.zone,journeys:(s.transportHistory||[]).length,current:check.current,effort:check.effort,pressure:check.pressure,margin:check.margin,success:check.success,consumed:false,expired:false,sourceStatus:SOURCE};s.crossingCasts[id]=entry;
   if(!check.success)s.resources.exposure=R.CLAMP(s.resources.exposure+1,0,20);
   else R.awardPractice(s,{eventId,kind:'school',track:focus});
   R.log(s,eventId,`${sp.name}: ${check.success?'temporary crossing preparation established':'the medium resists; Aether spent and Exposure increases'}. Current ${check.current}, margin ${check.margin}.`,{check,sourceStatus:SOURCE});return entry;
  });if(result)B.toast(`${sp.name}: ${result.success?'ready for the local hazard check':'complicated'} · Current ${result.current}`);return !!result;
 }
 function validate(s){const all=s.crossingCasts;if(all===undefined)return Object.values(s.provincialFieldwork||{}).some(e=>e?.crossingSpell!==undefined)?'Crossing hazard linkage invalid.':null;if(!all||typeof all!=='object'||Array.isArray(all)||Object.keys(all).length>window.RR_DATA.sheet_world.settlements.length)return 'Crossing spell ledger invalid.';
  for(const [id,e] of Object.entries(all)){const d=defs[e?.spellId],sp=spell(e?.spellId);if(e?.spellId===HYBRID&&(!e.hybridRanks||!['nature','elemental'].every(k=>Number.isInteger(e.hybridRanks[k])&&e.hybridRanks[k]>=4&&e.hybridRanks[k]<=20)||e.rank!==Math.min(e.hybridRanks.nature,e.hybridRanks.elemental)||e.focusSchool!==(e.hybridRanks.elemental<e.hybridRanks.nature?'elemental':'nature')))return 'Hybrid crossing ranks invalid.';if(!e||!d||!sp||!site(id)||e.siteId!==id||!d.biomes.includes(biome(id))||e.mode!==d.mode||e.cost!==sp.aetherCost||!Number.isInteger(e.rank)||e.rank<sp.requiredSchoolRank||e.rank>20||!Number.isInteger(e.year)||e.year<213||e.year>=276||!Number.isInteger(e.day)||e.day<1||e.day>240||!['market','sanctuary'].includes(e.zone)||!Number.isInteger(e.journeys)||e.journeys<0||e.journeys>(s.transportHistory||[]).length||!Number.isInteger(e.current)||e.current<-2||e.current>2||!Number.isInteger(e.effort)||e.effort<-2||e.effort>20||!Number.isInteger(e.pressure)||e.pressure<5||e.pressure>10||e.margin!==e.effort+e.current-e.pressure||e.success!==(e.margin>=0)||typeof e.consumed!=='boolean'||typeof e.expired!=='boolean'||e.consumed&&e.expired||e.sourceStatus!==SOURCE||!survey(s,id)?.success||e.consumed&&(!e.success||hazard(s,id)?.crossingSpell!==e.spellId))return 'Crossing spell record invalid.';
  }for(const e of Object.values(s.provincialFieldwork||{})){if(e?.crossingSpell!==undefined&&(!all[e.siteId]?.consumed||all[e.siteId].spellId!==e.crossingSpell||e.method!=='save'))return 'Crossing hazard linkage invalid.';}return null;
 }
 let panel,selected;
 function mount(host){panel=host.querySelector('#rr-crossing-magic');if(!panel){panel=document.createElement('section');panel.id='rr-crossing-magic';panel.className='data-card';panel.style.cssText='padding:17px;margin:18px 0;border:1px solid #6e9eac;border-radius:12px';host.append(panel);}refresh();}
 function setSite(id){selected=id;refresh();}
 function refresh(){if(!panel?.isConnected)return;const s=window.RR_BRIDGE?.state;if(!s)return;panel.replaceChildren();const add=(tag,text)=>{const n=document.createElement(tag);n.textContent=text;panel.append(n);return n;};add('h3','Surveyed crossing magic · Aether / Current');add('p','Proposed local obstacle, not surveyed geography. Complete the terrain survey; cast one trained crossing spell before resolving the local hazard. Temporary effects expire on travel, date or scene change.');
  add('p',`${site(selected)?.name||'Select a settlement'} · ${biome(selected)||'Unclassified terrain'} · Aether ${s.resources.aether}.`);
  for(const [id,d] of Object.entries(defs)){const sp=spell(id);if(!d.biomes.includes(biome(selected)))continue;const err=preview(s,selected,id),btn=add('button',`${sp.name} · ${sp.aetherCost} Aether · rank ${sp.requiredSchoolRank}`);btn.type='button';btn.className='btn ghost';btn.disabled=!!err;btn.addEventListener('click',()=>{cast(selected,id);refresh();});add('p',err||`${d.medium}. ${id===HYBRID?'Uses lower school tier; +1 synergy and +1 surveyed preparation on cast. One effect, not two. ':''}${d.mode==='prep'?'+1 preparation to the next local hazard check':'Prevent the one Exposure added by a failed local wet-crossing hazard check (local hazard proxy).'} Paid before one Current draw.`).className='cls-tiny';}
  if(!Object.values(defs).some(d=>d.biomes.includes(biome(selected))))add('p','No supported crossing medium here; ordinary local hazard and survey checks remain available.');
  const e=s.crossingCasts?.[selected];if(e)add('p',`${spell(e.spellId).name} · Current ${e.current} · margin ${e.margin} · ${active(s,selected)?'ready':e.consumed?'used':e.success?'expired':'complicated'}`).setAttribute('role','status');
 }
 return Object.freeze({defs,preview,active,cast,validate,mount,setSite,refresh});
})();

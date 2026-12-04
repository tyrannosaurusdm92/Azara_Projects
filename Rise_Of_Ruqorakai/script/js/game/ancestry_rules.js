/* Pass 13: machine-readable ancestry start grants + documented school-practice
 * affinity from 21 Nov integrated documents. Numeric bonuses are NEW GAME DESIGN,
 * not author-approved anatomy or a replacement for historical/cultural canon.
 * Starting skills and facets are included inside the original 20-point/five-skill
 * allocation — never stacked on top. Legacy characters are not retroactively changed.
 */
window.RR_ANCESTRY=(()=>{'use strict';
const SRC=window.RR_ANCESTRY_SOURCE,D=window.RR_DATA;
const ENTRIES=SRC.records, BY_ID=Object.fromEntries(ENTRIES.map(x=>[x.id,x]));
const BY_NAME=Object.fromEntries(ENTRIES.map(x=>[x.name,x]));
const FACETS=D.attributes.facets.map(x=>x.id),SKILLS=D.skills.records.map(x=>x.id);
const PREFERENCE=['inquiry','negotiation','fieldcraft','care','engineering','navigation','crafting','stealth','warding','performance',...SKILLS];
const norm=x=>BY_ID[String(x||'')]||BY_NAME[String(x||'')]||null;
const clone=x=>JSON.parse(JSON.stringify(x));
function resolve(species,heritage='',subtype=''){
 const first=norm(species),mixed=heritage?norm(heritage):null;
 if(!first||first.category!=='species')return null;
 if(heritage&&(!mixed||!Array.isArray(mixed.parentalAncestry)||!mixed.parentalAncestry.includes(first.name)))return null;
 const p=mixed||first;
 const form=p.subtypes.find(x=>x.name===String(subtype||''));
 let primary=form?.primarySchoolOverride||p.primarySchoolAffinity;
 let secondary=p.secondarySchoolAffinity;
 if(primary===secondary)secondary=p.primarySchoolAffinity!==primary?p.primarySchoolAffinity:('none');
 return {species:first,profile:p,mixed:mixed||null,form:form||null,primary,secondary,parents:mixed?mixed.parentalAncestry.map(n=>norm(n)?.id).filter(Boolean):[first.id]};
}
function baseFacets(p){const out=Object.fromEntries(FACETS.map(f=>[f,1]));for(const [f,v] of Object.entries(p.baseFacetBonuses||{}))out[f]+=v;return out;}
function rebalance(old,oldProfile,next){
 const oldBonus=oldProfile?.baseFacetBonuses||{},newBonus=next.baseFacetBonuses;
 const out=baseFacets(next),free={};
 for(const f of FACETS)free[f]=Math.max(0,Math.min(3-(newBonus[f]||0),(Number(old?.[f])||1)-1-(oldBonus[f]||0)));
 let used=Object.values(free).reduce((a,b)=>a+b,0);
 if(used>10){for(const f of FACETS.slice().reverse())while(used>10&&free[f]>0){free[f]--;used--;}}
 const order=['awareness','reason','finesse','vigor','resolve','might','presence','attunement'];
 while(used<10){let found=false;for(const f of order)if(used<10&&free[f]<3-(newBonus[f]||0)){free[f]++;used++;found=true;}if(!found)throw Error('No legal 20-point facet allocation.');}
 for(const f of FACETS)out[f]+=free[f];return out;
}
function rebalanceSkills(old,p){
 const fixed=Object.keys(p.baseUniversalSkills||{}),free=SKILLS.filter(id=>!fixed.includes(id));
 const rank2=free.find(id=>Number(old?.[id]?.rank??old?.[id])===2)||PREFERENCE.find(id=>free.includes(id));
 const others=free.filter(id=>id!==rank2&&Number(old?.[id]?.rank??old?.[id])===1).slice(0,2);
 for(const id of PREFERENCE)if(others.length<2&&free.includes(id)&&id!==rank2&&!others.includes(id))others.push(id);
 const s=Object.fromEntries(SKILLS.map(id=>[id,{rank:0,marks:0}]));for(const id of fixed)s[id].rank=1;
 for(const id of others)s[id].rank=1;
 s[rank2].rank=2;return s;
}
function validateCreation(c){
 const x=resolve(c.speciesId,c.heritage,c.sheetSnapshot?.fields?.appearanceForm||c.sheetExtras?.appearanceForm||'');
 if(!x)throw Error('The ancestry selected has no documented parentage.');
 const chosen=c.sheetSnapshot?.fields?.appearanceForm||c.sheetExtras?.appearanceForm||'';
 if(chosen&&!x.form)throw Error('The chosen physical form is not documented for this ancestry.');
 if(x.profile.id==='kalusogal'&&c.sheetSnapshot?.fields?.kalusogalTidebornConfirmed!==true)throw Error('Kalusogal needs explicit confirmation of Tideborn Kaluseban ancestry. Oceanic appearance alone is not proof.');
 const min=baseFacets(x.profile),facets=c.facets||{};
 if(FACETS.some(id=>!Number.isInteger(Number(facets[id]))||facets[id]<min[id]||facets[id]>4))throw Error('Keep each ancestry-granted facet point and choose remaining points within the creation cap of 4.');
 if(FACETS.reduce((sum,id)=>sum+Number(facets[id]),0)!==20)throw Error('Exactly 20 starting facet points are required: 8 baseline, 2 ancestry points and 10 free points.');
 const fixed=Object.keys(x.profile.baseUniversalSkills),skills=c.skills||{};
 if(fixed.some(id=>Number(skills[id])!==1))throw Error('Your two ancestry-trained skills must start at Rank 1 and cannot be replaced by a Rank-2 choice.');
 const ranks=Object.entries(skills).filter(([id,n])=>SKILLS.includes(id)&&Number(n)>0);
 if(ranks.length!==5||ranks.filter(([,n])=>Number(n)===2).length!==1||ranks.filter(([,n])=>Number(n)===1).length!==4)throw Error('Choose two other Rank-1 skills and one different Rank-2 skill alongside your two ancestry-trained skills.');
 if(ranks.some(([id,n])=>!Number.isInteger(Number(n))||n<1||n>2))throw Error('Starting skills may only have Rank 1 or Rank 2.');
 if(c.sheetSnapshot?.schools&&Object.values(c.sheetSnapshot.schools).some(s=>Number(s.rank)!==0||Number(s.marks)!==0))throw Error('All eleven magic schools begin at Rank 0, including ancestry affinities. Practice is required to learn.');
 return x;
}
function makeRecord(c){
 const x=validateCreation(c),facets=clone(c.facets),skills=clone(c.skills);
 return {ruleVersion:'ancestry-start-2026-11-21',sourceStatus:'PROPOSED_GAME_MECHANICS',profileId:x.profile.id,firstSpeciesId:x.species.id,heritageId:x.mixed?.id||null,parentSpeciesIds:x.parents,subtypeName:x.form?.name||null,kalusogalTidebornConfirmed:x.profile.id==='kalusogal'?true:false,
  grantedFacets:clone(x.profile.baseFacetBonuses),grantedSkills:clone(x.profile.baseUniversalSkills),initialFacets:facets,initialSkills:skills,discretionaryFacetPoints:10,primarySchoolAffinity:x.primary,secondarySchoolAffinity:x.secondary};
}
function trainingBonus(s,id){return s?.character?.ancestry?.primarySchoolAffinity===id?1:0;}
function validSave(s){const c=s?.character?.ancestry;if(!c)return null; // Earlier saves preserve their final allocations without retroactive bonuses.
 const x=resolve(c.firstSpeciesId,c.heritageId,c.subtypeName||'');
 if(!x||c.profileId!==x.profile.id||c.ruleVersion!=='ancestry-start-2026-11-21'||c.sourceStatus!=='PROPOSED_GAME_MECHANICS')return 'Starting ancestry record is invalid.';
 if(c.firstSpeciesId!==s.character.speciesId||c.heritageId!==(s.character.heritage||null))return 'Ancestry and character identity disagree.';
 if(JSON.stringify(c.parentSpeciesIds)!==JSON.stringify(x.parents)||JSON.stringify(c.grantedFacets)!==JSON.stringify(x.profile.baseFacetBonuses)||JSON.stringify(c.grantedSkills)!==JSON.stringify(x.profile.baseUniversalSkills))return 'Starting ancestry grants differ from the documented profile.';
 if(c.primarySchoolAffinity!==x.primary||c.secondarySchoolAffinity!==x.secondary||!!c.kalusogalTidebornConfirmed!==(x.profile.id==='kalusogal'))return 'Starting magical training preference is invalid.';
 if(!c.initialFacets||FACETS.reduce((z,id)=>z+(Number(c.initialFacets[id])||0),0)!==20||FACETS.some(id=>!Number.isInteger(c.initialFacets[id])||c.initialFacets[id]<1+(x.profile.baseFacetBonuses[id]||0)||c.initialFacets[id]>4))return 'Starting facet allocation is invalid.';
 const ranks=Object.entries(c.initialSkills||{}).filter(([id,n])=>SKILLS.includes(id)&&n>0),fixed=Object.keys(x.profile.baseUniversalSkills);
 if(ranks.length!==5||fixed.some(id=>c.initialSkills[id]!==1)||ranks.filter(([,n])=>n===1).length!==4||ranks.filter(([,n])=>n===2).length!==1||Object.entries(c.initialSkills).some(([id,n])=>!SKILLS.includes(id)||!Number.isInteger(n)||n<0||n>2))return 'Starting skill allocation is invalid.';
 return null;
}
function initCreator(iframe){
 const doc=iframe?.contentDocument,api=iframe?.contentWindow?.RuqorakaiCharacterSheet;
 if(!doc||!api||doc.__rrAncestryInitialized)return false;
 doc.__rrAncestryInitialized=true;
 const $=id=>doc.getElementById(id);
 const facetHint=$('facetAllocation'),skillHint=$('skillAllocation');
 const panel=doc.createElement('section');panel.id='rr-ancestry-start';panel.setAttribute('aria-live','polite');panel.style.cssText='background:#12323b;border:1px solid #a98a51;border-left:5px solid #ffd12e;padding:12px;margin:12px 0;color:#f3ead6;line-height:1.55';
 const heading=doc.createElement('strong');heading.style.color='#ffd12e';heading.textContent='Ancestry starting profile · 21 November game rules';
 const summary=doc.createElement('p');summary.id='rr-ancestry-summary';summary.style.margin='7px 0';
 const bonus=doc.createElement('p');bonus.id='rr-ancestry-status';bonus.style.margin='7px 0';
 const caveat=doc.createElement('small');caveat.textContent='The physical descriptions are approved lore. Starting facet, skill and training-affinity values are game-balance rules, not biological destiny, morality or a free spell.';
 const tide=doc.createElement('label');tide.id='rr-kalusogal-confirm-wrap';tide.style.cssText='display:none;align-items:center;gap:7px;margin:10px 0;color:#ffe4b0';
 const tick=doc.createElement('input');tick.id='rr-kalusogal-confirm';tick.type='checkbox';tick.style.width='auto';tide.append(tick,doc.createTextNode('I confirm the Kaluseban parent has documented Tideborn ancestry (not inferred from appearance).'));
 panel.append(heading,summary,bonus,tide,caveat);
 $('facets')?.querySelector('.module-body')?.prepend(panel);
 let active=null,changing=false;
 const oldSnapshot=api.getSnapshot.bind(api);
 api.getSnapshot=()=>{const snap=oldSnapshot();snap.fields.kalusogalTidebornConfirmed=tick.checked;return snap;};
 function display(){
  const snap=api.getSnapshot(),f=snap.fields||{},p=resolve(f.species,f.heritage,f.appearanceForm);
  if(!p){summary.textContent='Choose an approved race to receive its starting facet and skill grants.';bonus.textContent='No ancestry selected.';tide.style.display='none';return;}
  const min=baseFacets(p.profile),spent=FACETS.reduce((z,id)=>z+Math.max(0,Number(snap.facets[id])-(min[id]||1)),0);
  const skillNames=Object.keys(p.profile.baseUniversalSkills).map(k=>D.skills.records.find(s=>s.id===k)?.name||k);
  const name=id=>D.attributes.facets.find(x=>x.id===id)?.name||id;
  summary.textContent=`${p.profile.name}: +1 ${Object.keys(p.profile.baseFacetBonuses).map(name).join(' and +1 ')}; Rank 1 ${skillNames.join(' and ')}. Easiest practice: ${p.primary.charAt(0).toUpperCase()+p.primary.slice(1)} (+1 effort only in genuine practice); secondary interest: ${p.secondary}. All schools start at Rank 0.`;
  bonus.textContent=`Free facet allocation: ${spent}/10 points · fixed ancestral points 2 · total ${FACETS.reduce((z,id)=>z+Number(snap.facets[id]||0),0)}/20. Choose two additional Rank-1 skills and one separate Rank-2 skill.`;
  if(facetHint)facetHint.textContent=`8 baseline + 2 ${p.profile.name} facets + 10 chosen = 20 (max 4 per facet). Free points: ${10-spent}.`;
  if(skillHint)skillHint.textContent=`Two starting skills are fixed by ${p.profile.name}: ${skillNames.join(' + ')}. Choose two other Rank-1 skills and one distinct Rank-2 skill.`;
  tide.style.display=p.profile.id==='kalusogal'?'flex':'none';
  for(const input of doc.querySelectorAll('[data-facet]')){const id=input.dataset.facet;for(const option of input.options)option.disabled=Number(option.value)<min[id]||Number(option.value)>4;}
  for(const input of doc.querySelectorAll('[data-skill-rank]')){input.disabled=Object.hasOwn(p.profile.baseUniversalSkills,input.dataset.skillRank);}
 }
 function update(force=false){if(changing)return;const snap=api.getSnapshot(),f=snap.fields||{},p=resolve(f.species,f.heritage,f.appearanceForm);if(!p){active=null;display();return;}
  const nextId=p.profile.id;if(force||active!==nextId){
   changing=true;
   try{
    const old=active?BY_ID[active]:null,facets=rebalance(snap.facets,old,p.profile),skills=rebalanceSkills(snap.skills,p.profile);
    api.applyGameplayUpdate({facets,skills});
    if(p.profile.id!=='kalusogal')tick.checked=false;
    active=nextId;
   }finally{changing=false;}
   window.dispatchEvent(new CustomEvent('rr:creator:sheet-change',{detail:{field:'ancestry',tag:{ancestry:'grants'},snapshot:api.getSnapshot()}}));
  }
  display();
 }
 doc.addEventListener('change',e=>{
  if(changing)return;
  if(['species','heritage','rr-appearance-form'].includes(e.target?.id)){setTimeout(()=>update(),0);return;}
  if(e.target===tick){display();return;}
  if(e.target?.matches('[data-facet],[data-skill-rank]'))setTimeout(()=>display(),0);
 });
 // Invoked after the appearance selector sync has applied the authored appearance.
 window.addEventListener('rr:ancestry:change',e=>{if(e.detail?.iframe===iframe)setTimeout(()=>update(),0);});
 update();return true;
}
function gameSummary(s){const c=s?.character?.ancestry;if(!c)return 'Legacy allocation: original facets and skills retained; no ancestry bonuses added retroactively.';const p=BY_ID[c.profileId];return `${p?.name||c.profileId}: ancestry facets ${Object.entries(c.grantedFacets||{}).map(([id,n])=>id+' +'+n).join(', ')}; starting Rank-1 skills ${Object.keys(c.grantedSkills||{}).join(', ')}; easiest school study ${c.primarySchoolAffinity} (+1 effort in meaningful practice, not casting).`}
return {resolve,baseFacets,rebalance,rebalanceSkills,validateCreation,makeRecord,trainingBonus,validSave,initCreator,gameSummary,source:SRC};
})();

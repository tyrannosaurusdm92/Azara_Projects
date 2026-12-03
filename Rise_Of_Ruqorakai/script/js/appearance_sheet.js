/* Pass 11: Canon-locked ancestry, sourced appearance selectors and entry restrictions.
   DOM adapter to the full author-authored character sheet; leaves its grid intact. */
(()=>{'use strict';
const C=window.RR_APPEARANCE_CATALOG?.people||{};
const BACKGROUNDS=['River household','Archive apprentice','Foundry worker','Caravan traveler','Orchard keeper','Coastal mariner','Sanctuary volunteer','Independent investigator'];
const BLOCKED=/(?:\b(?:king|queen|prince|princess|emperor|empress|royal(?:ty)?|noble(?:man|woman)?|duke|duchess|earl|count(?:ess)?|baron(?:ess)?|viscount|marquess|lord|lady|professor|doctor|physician|surgeon|general|admiral|commander|captain|chancellor|minister|archbishop|bishop|reverend|high\s+priest|high\s+priestess)\b|\byour\s+(?:majesty|highness|grace|excellency)\b|\bdr\.?\b|\bprof\.?(?:\s|$))/i;
const FIXED_CAMPAIGN='Rise of Ruqorakai', FIXED_ERA='Classical Era · 213 CE';
const FACET_IDS=['might','finesse','vigor','awareness','reason','resolve','presence','attunement'];
function validHeritage(species,heritage){return !!(C[species]&&C[heritage]&&C[heritage].parents?.includes(species));}
function allowedHeritages(species){return Object.values(C).filter(x=>x.parents?.includes(species)).map(x=>x.name);}
function isEligibleTitle(text){return !BLOCKED.test(String(text||''));}
function validateCreator(snapshot){
 const f=snapshot?.fields||{},name=String(f.species||'');
 if(!name||!C[name]||C[name].parents?.length)throw Error('Choose an approved founding species, not a mixed community, as your species.');
 if(f.heritage&&!validHeritage(name,String(f.heritage)))throw Error('The selected mixed heritage requires different parental ancestry. Choose a valid lineage.');
 if(String(f.campaign||FIXED_CAMPAIGN)!==FIXED_CAMPAIGN)throw Error('The only campaign is Rise of Ruqorakai.');
 if(String(f.inworldDate||FIXED_ERA)!==FIXED_ERA)throw Error('This journey begins in Classical Belavadós in 213 CE.');
 if(String(f.personalTitle||'').trim())throw Error('Earned titles cannot be selected during character creation.');
 if(f.background&&!BACKGROUNDS.includes(f.background))throw Error('Choose an available starting background rather than a restricted profession.');
 for(const key of ['honorific','respectfulAddress','everydayTitle'])if(!isEligibleTitle(f[key]))throw Error('The selected '+key+' is an earned or restricted title and cannot be claimed at creation.');
 return true;
}
function init(iframe,mode='creator',playerExtras={}){
 const doc=iframe?.contentDocument,win=iframe?.contentWindow,api=win?.RuqorakaiCharacterSheet;
 if(!doc||!api||doc.__rrAppearanceEnhanced)return false;
 doc.__rrAppearanceEnhanced=true;
 const $=id=>doc.getElementById(id), field=()=>api.getSnapshot().fields||{};
 const species=$('species'),heritage=$('heritage'),description=$('description'),container=description?.closest('.field');
 if(!species||!heritage||!container)return false;
 const section=doc.createElement('div');section.className='field span2 rr-appearance-builder';section.innerHTML='<div class="rr-appearance-heading">Approved physical appearance · source-backed selections</div><div class="rr-appearance-grid"><label for="rr-appearance-form">Lineage / form <select id="rr-appearance-form" aria-label="Approved lineage or form"><option value="">Choose a species first</option></select></label><label for="rr-appearance-trait">Visible feature <select id="rr-appearance-trait" aria-label="Approved visible feature"><option value="">Choose a species first</option></select></label><label for="rr-appearance-accent">Additional feature (optional) <select id="rr-appearance-accent" aria-label="Additional approved physical trait"><option value="">No additional feature</option></select></label></div><p id="rr-appearance-note" role="status" aria-live="polite">Select a species to view its approved appearances. These choices never determine morality or mental aptitude.</p>';
 container.parentNode.insertBefore(section,container);
 const form=$('rr-appearance-form'),trait=$('rr-appearance-trait'),accent=$('rr-appearance-accent'),note=$('rr-appearance-note');
 let restoring=false,specPrev='',mixPrev='';
 const selections={form:playerExtras.appearanceForm||'',trait:playerExtras.appearanceTrait||'',accent:playerExtras.appearanceAccent||''};
 const css=doc.createElement('style');css.textContent='.rr-appearance-builder{border:1px solid #8f7852;padding:11px;background:#102a30}.rr-appearance-heading{font-weight:800;color:#ffdc9a;font:700 13px Georgia,serif;margin-bottom:10px}.rr-appearance-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}.rr-appearance-grid label{display:block;color:#e6d09d;font:700 11px Verdana,sans-serif}.rr-appearance-grid select{display:block;margin-top:5px;width:100%;background:#0b242b;color:#f6ead8;border:1px solid #617f7b;min-height:38px;padding:7px}.rr-appearance-builder p{font-size:10px!important;line-height:1.5!important;margin:8px 0 0!important;color:#c4dbd4!important}@media(max-width:680px){.rr-appearance-grid{grid-template-columns:1fr}}';doc.head.appendChild(css);
 function setOptions(sel,vals,placeholder){const before=sel.value;sel.replaceChildren(new Option(placeholder,''),...vals.map(v=>new Option(v,v)));sel.value=vals.includes(before)?before:'';sel.disabled=!vals.length;}
 function lockOptions(sel,vals,place,locked){if(!sel)return;
  const current=String(field()[sel.id]||'');const v=locked?vals[0]||'':current;
  const options=vals.filter(v=>v&&!BLOCKED.test(v));
  if(locked){sel.replaceChildren(new Option(v||place,v));sel.value=v||'';sel.disabled=true;}
  else{sel.replaceChildren(new Option(place,''),...options.map(v=>new Option(v,v)));sel.value=options.includes(current)?current:'';sel.disabled=false;}
 }
 function restrictions(){
  const f=field();
  lockOptions($('campaign'),[FIXED_CAMPAIGN],'Campaign',true);
  if(mode==='creator')lockOptions($('inworldDate'),[FIXED_ERA],'Classical era',true);
  else {const when=String(f.inworldDate||FIXED_ERA);lockOptions($('inworldDate'),[when],when,true);}
  lockOptions($('personalTitle'),[mode==='creator'?'':' '+String(f.personalTitle||'')], 'Earned titles are granted in-game',true);
  if(mode!=='creator'){$('personalTitle').value=String(f.personalTitle||'');$('personalTitle').options[0].value=$('personalTitle').value;$('personalTitle').options[0].textContent=$('personalTitle').value||'No earned title';}
  lockOptions($('background'),BACKGROUNDS,'Choose a background',false);
  for(const id of ['honorific','respectfulAddress','everydayTitle']){
   const el=$(id);if(!el)continue;const opts=Array.from(el.options).map(o=>o.value).filter(v=>v&&v!=='__enter_custom_choice__'&&!BLOCKED.test(v));
   const unique=[...new Set(opts)];const selected=String(f[id]||'');el.replaceChildren(new Option('Choose…',''),...unique.map(v=>new Option(v,v)));el.value=unique.includes(selected)?selected:'';
  }
  if(mode!=='creator'){species.disabled=true;heritage.disabled=true;}
 }
 function refreshSpecies(){const selected=field().species||'';
  const base=Object.values(C).filter(p=>!p.parents?.length).map(p=>p.name);
  species.replaceChildren(new Option('Choose a species',''),...base.map(v=>new Option(v,v)));species.value=base.includes(selected)?selected:'';
 }
 function refreshHeritages(){const sp=field().species||'',selected=String(field().heritage||'');const vals=allowedHeritages(sp);
  heritage.replaceChildren(new Option(vals.length?'No mixed ancestry':'No documented mixed lineages',''),...vals.map(v=>new Option(v,v)));
  heritage.value=vals.includes(selected)?selected:'';heritage.disabled=mode!=='creator'||!vals.length;
  return selected&&!vals.includes(selected);
 }
 function appearanceText(heritageOverride=null){const f=field(),race=C[f.species],mix=C[heritageOverride===null?f.heritage:heritageOverride];if(!race)return '';
  const lines=[race.base];if(mix)lines.push('Mixed heritage · '+mix.name+': '+mix.base);
  const active=mix||race,frm=active.forms.find(x=>x.name===selections.form);
  if(frm)lines.push('Selected lineage / form · '+frm.name+': '+frm.description);
  if(selections.trait&&active.details.includes(selections.trait))lines.push('Selected visible feature · '+selections.trait+'.');
  if(selections.accent&&active.details.includes(selections.accent)&&selections.accent!==selections.trait)lines.push('Additional feature · '+selections.accent+'.');
  return lines.join('\n\n');
 }
 function refreshAppearance(reset=false){const f=field(),sp=f.species||'',mix=f.heritage||'',entry=C[mix]||C[sp];
  if(reset){selections.form='';selections.trait='';selections.accent='';}
  const forms=(entry?.forms||[]).map(x=>x.name),details=entry?.details||[];
  setOptions(form,forms,forms.length?'Choose a form / bloodline':'No established subtypes');
  setOptions(trait,details,'Choose a visible feature (optional)');setOptions(accent,details,'Choose a second feature (optional)');
  for(const [el,key,allowed] of [[form,'form',forms],[trait,'trait',details],[accent,'accent',details]]){
   el.value=allowed.includes(selections[key])?selections[key]:'';if(!el.value)selections[key]='';
  }
  note.textContent=entry?('Appearance source: author-approved 11 October 2026 · '+(mix?'mixed heritage '+mix:'species '+sp)+'. Unlisted anatomy and unsupported bloodlines are not generated.'):('Choose a founding species to browse the approved physical descriptions.');
 }
 function emit(){if(mode==='creator')window.dispatchEvent(new CustomEvent('rr:creator:sheet-change',{detail:{field:'description',tag:{field:'description'},snapshot:api.getSnapshot()}}));}
 function apply(fields={},facets=null){if(restoring)return;restoring=true;
  try{api.applyGameplayUpdate({fields,...(facets?{facets}:{})});}finally{restoring=false;}
  restrictions();refreshSpecies();refreshHeritages();refreshAppearance(false);emit();
 }
 function synchronizeRaceChange(){const f=field(),s=f.species||'',h=f.heritage||'';if(!C[s]||C[s]?.parents?.length)return;
  const changes={};let nextHeritage=h;
  if(h&&!validHeritage(s,h)){nextHeritage='';changes.heritage='';}
  const isNew=s!==specPrev||h!==mixPrev;specPrev=s;mixPrev=nextHeritage;
  if(isNew){selections.form='';selections.trait='';selections.accent='';}
  if(mode==='creator'&&s&&!f.background)changes.background='Independent investigator';
  if(mode==='creator'&&s&&!f.upbringing)changes.upbringing='Traveling or caravan household';
  refreshHeritages();refreshAppearance(isNew);
  changes.description=appearanceText(nextHeritage);
  let facets=null;const snap=api.getSnapshot();if(mode==='creator'&&s&&Object.values(snap.facets||{}).reduce((a,b)=>a+Number(b||0),0)===8)
   facets=Object.fromEntries(FACET_IDS.map((id,i)=>[id,i<4?3:2]));
  apply(changes,facets);
 }
 const origGet=api.getSnapshot.bind(api);
 api.getSnapshot=()=>{const state=origGet();state.fields.appearanceForm=selections.form;state.fields.appearanceTrait=selections.trait;state.fields.appearanceAccent=selections.accent;return state;};
 const originalApply=api.applyGameplayUpdate.bind(api);
 api.applyGameplayUpdate=(x)=>{const ok=originalApply(x);if(!restoring){restrictions();refreshSpecies();refreshHeritages();refreshAppearance(false);}return ok;};
 doc.addEventListener('change',e=>{
  const target=e.target;
  if(mode!=='creator'&&target===species)return;
  if(target===species||target===heritage){synchronizeRaceChange();return;}
  if([form,trait,accent].includes(target)){
   const key=target===form?'form':target===trait?'trait':'accent';selections[key]=target.value;
   apply({description:appearanceText()});return;
  }
  if(['campaign','inworldDate','personalTitle','background','honorific','respectfulAddress','everydayTitle'].includes(target?.id)){
   if(mode==='creator'&&(target.id==='campaign'||target.id==='inworldDate'||target.id==='personalTitle'||target.id==='background'&&!BACKGROUNDS.includes(target.value)||BLOCKED.test(target.value)))
    apply({campaign:FIXED_CAMPAIGN,inworldDate:FIXED_ERA,personalTitle:'',...(target.id==='background'?{background:'Independent investigator'}:{})});
   else restrictions();
  }
 });
 // Do not enable custom-title text input via the original sheet's Other/write-my-own dialog.
 doc.addEventListener('submit',e=>{if(e.target?.id!=='customChoiceForm')return;
  if(['campaign','inworldDate','personalTitle','background','honorific','respectfulAddress','everydayTitle'].some(k=>$(k)?.value==='__enter_custom_choice__')){
   e.preventDefault();e.stopImmediatePropagation();$('sheetChoiceDialog')?.close();note.textContent='Restricted professions and earned titles must be gained through gameplay.';
  }
 },true);
 restrictions();refreshSpecies();refreshHeritages();refreshAppearance();
 if(mode==='creator'){
  const f=field();if(f.campaign!==FIXED_CAMPAIGN||f.inworldDate!==FIXED_ERA)apply({campaign:FIXED_CAMPAIGN,inworldDate:FIXED_ERA,personalTitle:''});
 }else if(playerExtras&&Object.keys(playerExtras).length){refreshAppearance(false);}
 return true;
}
window.RR_APPEARANCE_ENHANCE={init,allowedHeritages,validHeritage,isEligibleTitle,validateCreator,BACKGROUNDS,FIXED_CAMPAIGN,FIXED_ERA};
})();

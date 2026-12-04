/* Pass 9 — Restore the author's exact multi-section sheet layout; live state adapter.
 * Source HTML is embedded verbatim in original_sheet_source.js (from the user's attached file).
 * No separate HTML entry point, generated sheet design, or network dependency is introduced.
 */
(()=>{'use strict';
const H=window.RR_ORIGINAL_SHEET_HTML,D=window.RR_DATA,R=window.RR_RULES;
let frame=null,container=null,lastRevision=null,lastSaveId=null,expanded=false,draftFrame=null,draftContainer=null;
const ESC=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const by=(list,id)=>Array.isArray(list)?list.find(x=>x.id===id):null;
const game=()=>window.RR_BRIDGE?.state;
const bridgeHTML=String.raw`<style id="ruqEmbeddedTheme">:root{--bg-home:url('https://raw.githubusercontent.com/tyrannosaurusdm92/Azara_Projects/main/Rise_Of_Ruqorakai/assets/app/steampunk_wallpaper_by_spaceturtlestudios_d1io0wc-fullview.jpg')!important}body{background-image:linear-gradient(180deg,rgba(5,8,9,.63),rgba(5,8,9,.78)),url('assets/app/steampunk_wallpaper_by_spaceturtlestudios_d1io0wc-fullview.jpg'),var(--bg-home),radial-gradient(circle at 20% 20%,#1e454c,#09151c 70%)!important}button,select,input,textarea{scroll-margin-top:12px}</style><script>
(()=>{'use strict';
window.parent.postMessage({type:'RR_ORIGINAL_SHEET_READY'},'*');
window.addEventListener('keydown',e=>{if(e.key==='Escape')window.parent.postMessage({type:'RR_ORIGINAL_SHEET_EXIT'},'*');});
document.addEventListener('click',e=>{if(e.target?.closest?.('#clearSheet')){e.preventDefault();e.stopImmediatePropagation();let sent=false;try{if(window.frameElement?.id==='creator-original-sheet-frame'){window.parent.dispatchEvent(new Event('rr:creator:new-sheet'));sent=true;}}catch{}if(!sent)window.parent.postMessage({type:'RR_ORIGINAL_SHEET_NEW'},'*');}},true);
function report(event){
  const t=event.target;
  if(!t||!t.closest('[data-field],[data-axis],[data-axis-number],[data-facet],[data-skill-rank],[data-skill-marks],[data-school-rank],[data-school-marks],[data-school-practiced],[data-row-table],[data-remove-row],[data-add-row],[data-gear-equipped],[data-axis-delta],[data-axis-pivot]'))return;
  const api=window.RuqorakaiCharacterSheet;
  if(!api)return;
  const snap=api.getSnapshot();
  window.parent.postMessage({type:'RR_ORIGINAL_SHEET_EDIT',tag:{...t.dataset},field:t.id||'',snapshot:snap},'*');
}
document.addEventListener('change',report);
document.addEventListener('click',function(e){if(e.target.closest('[data-axis-delta],[data-axis-pivot],[data-add-row],[data-remove-row]'))report(e);});
})();
</script>`;
function buildDocument(){return H.replace('Browser auto-save is unavailable in this context','Synchronized to the game-managed save').replace(/<\/body>/i,bridgeHTML+'</body>');}
// Same-origin srcdoc bridge: direct document events are more reliable than message-only
// transport when browsers use opaque file/about origins. No external network or DOM rewriting.
function watchFrame(iframe,handle){
 const doc=iframe?.contentDocument;if(!doc||doc.__rrSheetWatched)return;
 doc.__rrSheetWatched=true;
 const report=e=>{const t=e.target;if(!t||!t.closest)return;
  if(!t.closest('[data-field],[data-axis],[data-axis-number],[data-facet],[data-skill-rank],[data-skill-marks],[data-school-rank],[data-school-marks],[data-school-practiced],[data-row-table],[data-remove-row],[data-add-row],[data-gear-equipped],[data-axis-delta],[data-axis-pivot]'))return;
  const api=iframe.contentWindow?.RuqorakaiCharacterSheet;if(!api)return;
  handle({tag:{...t.dataset},field:t.id||'',snapshot:api.getSnapshot()});
 };
 doc.addEventListener('change',report);
 doc.addEventListener('click',e=>{if(e.target?.closest?.('[data-axis-delta],[data-axis-pivot],[data-add-row],[data-remove-row]'))report(e);});
}
function schoolRows(s){return Object.fromEntries(D.magic_schools.schools.map(m=>[m.id,{rank:s.schools?.[m.id]||0,marks:s.schoolMarks?.[m.id]||0,practiced:(s.schools?.[m.id]||0)>0||!!s.schoolMarks?.[m.id]}]));}
function payload(s){
 const c=s.character||{},p=R.pools(s.facets),province=by(D.sheet_world.provinces,s.location?.provinceId),site=by(D.sheet_world.settlements,s.location?.settlementId),cl=by(D.deity_classes.records,c.classId),ori=by(D.sheet_world.settlements,c.originSettlementId),species=by(D.world_reference_index.speciesAndMixedHeritages,c.speciesId),heritage=by(D.world_reference_index.speciesAndMixedHeritages,c.heritage),extras=c.sheetExtras||{};
 const field={
  characterName:c.name||'',playerName:extras.playerName||'',pronouns:c.pronouns||'',genderIdentity:c.gender||'',species:species?.name||'',heritage:heritage?.name||'',
  age:extras.age||'',upbringing:extras.upbringing||'',background:c.background||'',originProvince:c.originProvinceId||s.location?.provinceId||'',originSettlement:c.originSettlementId||s.location?.settlementId||'',
  currentPlace:site?.name||'',originNotes:extras.originNotes||`Originally from ${ori?.name||'an unknown settlement'}.`,campaign:'Rise of Ruqorakai',appearanceForm:extras.appearanceForm||'',appearanceTrait:extras.appearanceTrait||'',appearanceAccent:extras.appearanceAccent||'',inworldDate:`${s.year} CE · Day ${s.day}`,
  deity:cl?.deityId||'',characterClass:c.pathId||cl?.id||'',personalTitle:extras.personalTitle||'',description:c.description||'',
  values:c.values||'',obligation:c.obligation||'',fear:c.fear||'',relationships:c.relationships||'',motivation:extras.motivation||'',weakness:extras.weakness||'',
  backstory:extras.backstory||'',journal:(s.events||[]).slice(-90).map(e=>`Day ${e.day??'?'} · ${e.text}`).join('\n'),
  vitalityNow:s.resources?.vitality??p.vitality,breathNow:s.resources?.breath??p.breath,aetherNow:s.resources?.aether??p.aether,
  wounds:s.resources?.wounds??0,exposure:s.resources?.exposure??0,armorAbsorb:window.RR_GEAR_CARE?.protection(s)?.value||0,
  conditions:(s.conditions||[]).map(x=>typeof x==='string'?x:x.id||x.name).join(' · '),
  copper:s.copper??0,supplies:extras.supplies||'',defenseStance:extras.defenseStance||''};
 const skills=Object.fromEntries(D.skills.records.map(v=>[v.id,{rank:s.skills?.[v.id]||0,marks:s.skillMarks?.[v.id]||0}]));
 const own=extras.tables||{};
 const knownSpell=(s.spells||[]).map(id=>by(D.spells.records,id)).filter(Boolean);
 const spellRows=knownSpell.map(sp=>({name:sp.name,school:sp.schoolId,rank:String(sp.rankRequired||0),cost:String(sp.aetherCost??''),notes:sp.description||''}));
 const weaponRows=(s.inventory||[]).filter(x=>x.category==='weapon').map(x=>({name:x.name,skill:'',edge:'',impact:by(D.weapons.records,x.catalogId)?.impact??'',notes:x.equipped?'Equipped':'Carried'}));
 const gearRows=(s.inventory||[]).filter(x=>x.category!=='weapon').map(x=>{const G=window.RR_GEAR_CARE,known=G?.catalog(x);return {name:x.name,quantity:String(x.qty||1),mass:String(x.mass||0),notes:(x.equipped?'Equipped':'In pack')+(known?' · '+G.slot(x)+' · Durability '+G.remaining(x)+'/'+G.max(x):''),equipped:x.equipped?'Equipped':'Carried'};});
 const factions=Array.isArray(D.factions)?D.factions:D.factions?.records||[];
 const repRows=Object.entries(s.reputation||{}).map(([id,value])=>({who:by(factions,id)?.name||id,standing:String(value),basis:'Known faction standing'}));
 const decisionRows=(s.alignmentLedger||[]).map(a=>({scene:a.why||'',context:Object.entries(a.delta||{}).map(([k,v])=>`${k}: ${v}`).join(', '),outcome:`${a.witness||'Private'} · ${a.year||s.year} CE` }));
 const withExtras=(key,canonical)=>{const ids=new Set(canonical.map(x=>x.name||x.who||x.scene));return [...canonical,...(own[key]||[]).filter(row=>!ids.has(row.name||row.who||row.scene)).slice(0,50)];};
 return {fields:field,facets:s.facets,axes:s.axes,skills,schools:schoolRows(s),tables:{spells:withExtras('spells',spellRows),weapons:withExtras('weapons',weaponRows),gear:withExtras('gear',gearRows),reputation:withExtras('reputation',repRows),decisions:withExtras('decisions',decisionRows)}};
}
function sync(s){if(!frame||!s)return;const api=frame.contentWindow?.RuqorakaiCharacterSheet;if(!api)return;
  try{api.applyGameplayUpdate(payload(s));const el=frame.contentDocument?.getElementById('rr-dice-collection');if(el){el.value=window.RR_DICE?.valid(s.character?.sheetExtras?.diceCollection)?s.character.sheetExtras.diceCollection:'wyrmfang';el.disabled=!!s.gameOver;}lastRevision=s.revision;lastSaveId=s.saveId;}catch(err){console.error('Original authored character sheet synchronization failed',err);}
}

// Pass 15: a small equipment selector added to the complete original character sheet.
// It does not modify the author's existing identity, Covenant, facet or equipment elements.
function equipDiceControl(iframe,mode){
 const doc=iframe?.contentDocument,source=doc?.getElementById('identity');if(!source||doc.getElementById('rr-equipped-dice'))return;
 const host=doc.createElement('div');host.id='rr-equipped-dice';host.className='field span2';
 host.style.cssText='margin:12px 0;padding:12px;background:#eef9f8;border:2px solid #b89043;border-radius:5px';
 const label=doc.createElement('label');label.htmlFor='rr-dice-collection';label.textContent='Equipped Dice Collection · Change any time';
 const select=doc.createElement('select');select.id='rr-dice-collection';select.setAttribute('aria-label','Equipped fantasy dice color scheme');
 for(const d of (window.RR_DICE?.COLLECTIONS||[])){const op=doc.createElement('option');op.value=d.slug;op.textContent=d.name;select.appendChild(op);}
 const note=doc.createElement('small');note.style.cssText='display:block;margin-top:7px;color:#426476';note.textContent='All seven polyhedral types stay available. Your equipped dice display authoritative Current rolls for attacks, spells, skills and provincial checks; advantage adds an earned preparation edge, disadvantage raises pressure, and opposed tests draw for both sides. Free throws are for play only.';
 host.append(label,select,note);
 (source.querySelector('.fields')||source.querySelector('.module-body')||source).appendChild(host);
 const current=mode==='creator'?'wyrmfang':game()?.character?.sheetExtras?.diceCollection||'wyrmfang';select.value=window.RR_DICE?.valid(current)?current:'wyrmfang';select.disabled=mode==='game'&&!!game()?.gameOver;
 select.addEventListener('change',()=>{const slug=select.value;if(!window.RR_DICE?.valid(slug))return;
  if(mode==='creator'){window.dispatchEvent(new CustomEvent('rr:dice:creator-change',{detail:{slug}}));}
  else{const state=game();if(!state||state.gameOver)return;state.character.sheetExtras??={};state.character.sheetExtras.diceCollection=slug;window.RR_BRIDGE?.saveSheet?.('diceCollection');}
  window.RR_DICE?.setEquipped(slug);
 });
}
function creatorDiceCollection(){return draftFrame?.contentDocument?.getElementById('rr-dice-collection')?.value||'wyrmfang';}
function setCreatorDiceCollection(slug){const sel=draftFrame?.contentDocument?.getElementById('rr-dice-collection');if(!sel||!window.RR_DICE?.valid(slug))return false;sel.value=slug;return true;}

function initializeGame(){
 const doc=frame?.contentDocument,api=frame?.contentWindow?.RuqorakaiCharacterSheet;
 if(!doc||!api||doc.__rrGameInitialized)return;
 doc.__rrGameInitialized=true;sync(game());equipDiceControl(frame,'game');window.RR_APPEARANCE_ENHANCE?.init(frame,'game',game()?.character?.sheetExtras||{});
 const sourceNote=doc.createElement('p');sourceNote.id='rr-game-ancestry-note';sourceNote.setAttribute('role','note');sourceNote.style.cssText='padding:10px 12px;background:#17343a;border-left:4px solid #c6a168;color:#f3ead6;font-size:11px;line-height:1.55';
 sourceNote.textContent=window.RR_ANCESTRY?.gameSummary(game())||'';
 doc.querySelector('#facets .module-body')?.insertBefore(sourceNote,doc.querySelector('#facetAllocation'));
 watchFrame(frame,edit);
}
function mount(host,s){if(!H||!host)return;
 if(!frame||container!==host){
   host.innerHTML=`<div class="authored-sheet-note"><strong>Original character record restored</strong><p>This is your complete brass-and-teal sheet, not the simplified Pass 8 summary. Its sections, original quick-navigation button, layout, selectors and tables are preserved. Campaign changes flow in from the game. Mechanical edits to scores or current resources are treated as explicit sheet-history adjustments, not earned advancement or Covenant evidence.</p><div class="inline-actions"><button type="button" class="btn ghost" id="authored-sheet-expand">Expand the character sheet</button><button type="button" class="btn ghost" id="authored-sheet-savehtml">Export standalone original design</button></div></div><div class="authored-sheet-wrap" id="authored-sheet-wrap"><button type="button" class="authored-sheet-close" aria-label="Close expanded character sheet">Close expanded sheet ×</button><iframe id="authored-sheet-frame" title="Original Rise of Ruqorakai multi-section character sheet" loading="eager"></iframe></div>`;
   frame=host.querySelector('#authored-sheet-frame');container=host;
   host.querySelector('.authored-sheet-close').addEventListener('click',()=>host.querySelector('#authored-sheet-expand').click());
   host.querySelector('#authored-sheet-expand').addEventListener('click',()=>{expanded=!expanded;const wrap=host.querySelector('#authored-sheet-wrap');wrap.classList.toggle('expanded',expanded);host.querySelector('#authored-sheet-expand').textContent=expanded?'Exit expanded sheet':'Expand the character sheet';document.body.classList.toggle('original-sheet-expanded',expanded);});
   host.querySelector('#authored-sheet-savehtml').addEventListener('click',()=>{const link=document.createElement('a');const blob=new Blob([H],{type:'text/html;charset=utf-8'});const url=URL.createObjectURL(blob);link.href=url;link.download='Rise_of_Ruqorakai_Original_Character_Sheet.html';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);});
   frame.addEventListener('load',initializeGame);
   setTimeout(initializeGame,450);setTimeout(initializeGame,1100);
   frame.srcdoc=buildDocument();
 } else if(lastRevision!==s.revision||lastSaveId!==s.saveId)sync(s);
}
function creatorPayload(c){
 const cl=by(D.deity_classes.records,c.classId),spec=by(D.world_reference_index.speciesAndMixedHeritages,c.speciesId),her=by(D.world_reference_index.speciesAndMixedHeritages,c.heritage),weapon=by(D.weapons.records,c.weaponId),p=R.pools(c.facets);
 return {fields:{characterName:c.name||'',pronouns:c.pronouns||'',genderIdentity:c.gender||'',species:spec?.name||'',heritage:her?.name||'',originProvince:c.provinceId||'',originSettlement:c.settlementId||'',background:c.background||'',deity:cl?.deityId||'',characterClass:c.pathId||c.classId||'',description:c.description||'',values:c.values||'',fear:c.fear||'',obligation:c.obligation||'',relationships:c.relationships||'',inworldDate:'213 CE · Day 1',vitalityNow:p.vitality,breathNow:p.breath,aetherNow:p.aether,copper:20},facets:c.facets,axes:c.axes,skills:Object.fromEntries(D.skills.records.map(k=>[k.id,{rank:c.skills?.[k.id]||0,marks:0}])),schools:Object.fromEntries(D.magic_schools.schools.map(x=>[x.id,{rank:0,marks:0,practiced:false}])),tables:{weapons:weapon?[{name:weapon.name,skill:'',edge:'',impact:String(weapon.impact||''),notes:'Starting tool'}]:[],gear:[{name:'Travel clothes',quantity:'1',mass:'2',notes:'Starting kit'},{name:'Blanket',quantity:'1',mass:'1',notes:'Starting kit'}]}};
}
function blankCreator(){
 const api=draftFrame?.contentWindow?.RuqorakaiCharacterSheet;if(!api)return false;
 const names=['characterName','playerName','species','heritage','genderIdentity','age','upbringing','background','originProvince','originSettlement','currentPlace','originNotes','deity','characterClass','personalTitle','pronouns','honorific','respectfulAddress','everydayTitle','platonicEndearment','romanticEndearment','kinshipTerm','description','motivation','fear','obligation','values','relationships','weakness','backstory','journal'];
 const fields=Object.fromEntries(names.map(k=>[k,'']));fields.campaign='Rise of Ruqorakai';fields.inworldDate='Classical Era · 213 CE';
 const skills=Object.fromEntries(D.skills.records.map(x=>[x.id,{rank:0,marks:0}]));
 const schools=Object.fromEntries(D.magic_schools.schools.map(x=>[x.id,{rank:0,marks:0,practiced:false}]));
 const tables=Object.fromEntries(['spells','weapons','gear','reputation','decisions'].map(k=>[k,[]]));
 api.applyGameplayUpdate({fields,facets:Object.fromEntries(D.attributes.facets.map(x=>[x.id,1])),axes:Object.fromEntries(D.alignment_scoring.axes.map(x=>[x,1500])),skills,schools,tables});
 return true;
}
function restrictCreatorClasses(doc){
 const deity=doc.getElementById('deity'),choices=doc.getElementById('characterClass');if(!deity||!choices||deity.options.length<2)return;
 if(doc.__rrPlayableClassesFiltered)return;
 doc.__rrPlayableClassesFiltered=true;
 const allowedDeities=new Set(D.deity_classes.records.map(c=>c.deityId));
 const allowedPaths=new Set(D.class_paths.records.map(p=>p.id));
 for(const option of [...deity.options])if(option.value&&!allowedDeities.has(option.value))option.remove();
 const filter=()=>{for(const option of [...choices.options])if(option.value&&!allowedPaths.has(option.value))option.remove();};
 filter();
 doc.defaultView?.MutationObserver&&new doc.defaultView.MutationObserver(filter).observe(choices,{childList:true});
 const note=doc.getElementById('classSourceHelp');if(note)note.textContent='Rise of Ruqorakai has fourteen playable deity traditions, each with five starting roles. Other deities remain part of the wider world.';
}
function initializeCreator(){
 const doc=draftFrame?.contentDocument,api=draftFrame?.contentWindow?.RuqorakaiCharacterSheet;
 if(!doc||!api||doc.__rrCreatorInitialized)return;
 doc.__rrCreatorInitialized=true;
 blankCreator(); // Dice collection is equipped in the in-game Studio after character creation.
 restrictCreatorClasses(doc);
 window.RR_APPEARANCE_ENHANCE?.init(draftFrame,'creator');
 window.RR_ANCESTRY?.initCreator(draftFrame);
 watchFrame(draftFrame,info=>window.dispatchEvent(new CustomEvent('rr:creator:sheet-change',{detail:info})));
 draftFrame.style.visibility='visible';window.dispatchEvent(new Event('rr:creator:sheet-ready'));
}
function mountCreator(host,c){if(!H||!host)return;
 if(draftContainer!==host||!draftFrame){
  host.innerHTML='<iframe title="Complete Rise of Ruqorakai character sheet — interactive during character creation" class="creator-original-frame" id="creator-original-sheet-frame" loading="eager"></iframe>';
  draftContainer=host;draftFrame=host.querySelector('iframe');
  draftFrame.addEventListener('load',initializeCreator);
  draftFrame.srcdoc=buildDocument();setTimeout(initializeCreator,450);setTimeout(initializeCreator,1100);
 }
}
function creatorSnapshot(){try{return draftFrame?.contentWindow?.RuqorakaiCharacterSheet?.getSnapshot()||null;}catch{return null;}}
function resetCreator(){if(!draftFrame)return;draftFrame.style.visibility='hidden';draftFrame.srcdoc=buildDocument();setTimeout(initializeCreator,450);setTimeout(initializeCreator,1100);}
function setCreatorAxes(axes){const api=draftFrame?.contentWindow?.RuqorakaiCharacterSheet;if(!api||!axes)return false;return api.applyGameplayUpdate({axes});}
// Source-authored fields are editable, but only validated mechanical values enter the gameplay state.
function edit(info){const b=window.RR_BRIDGE,s=b?.state;if(!s||!info?.snapshot||s.gameOver)return;
 const snap=info.snapshot,tag=info.tag||{},field=info.field||'';
 const ex=(s.character.sheetExtras||={});
 const writable={characterName:'name',pronouns:'pronouns',genderIdentity:'gender',description:'description',values:'values',fear:'fear',obligation:'obligation',relationships:'relationships',background:'background'};
 let changed=false;
 if(field&&Object.hasOwn(writable,field)){
  if(field==='background'&&!window.RR_APPEARANCE_ENHANCE?.BACKGROUNDS.includes(String(snap.fields?.[field]||'')))return;
  const key=writable[field],v=String(snap.fields?.[field]??'').slice(0,2500);if(s.character[key]!==v){s.character[key]=v;changed=true;}
 } else if(field&&['playerName','age','upbringing','motivation','weakness','backstory'].includes(field)){
  ex[field]=String(snap.fields?.[field]??'').slice(0,4000);changed=true;
 }else if(tag.axis||tag.axisNumber||tag.axisDelta||tag.axisPivot){const k=tag.axis||tag.axisNumber||tag.axisDelta||tag.axisPivot;if(Object.hasOwn(s.axes,k)){let n=Number(snap.axes?.[k]);if(Number.isFinite(n)){s.axes[k]=Math.max(0,Math.min(3000,Math.round(n)));changed=true;}}}
 else if(tag.facet){if(s.character.ancestry){sync(s);b.toast?.('Earn facet increases through journey reflection or redistribute them during Reconsider Training.');return;}const k=tag.facet;if(Object.hasOwn(s.facets,k)){const n=Number(snap.facets?.[k]);if(Number.isFinite(n)){s.facets[k]=Math.max(1,Math.min(6,Math.round(n)));changed=true;}}}
 else if(['vitalityNow','breathNow','aetherNow','wounds','exposure'].includes(field)){
  const key={vitalityNow:'vitality',breathNow:'breath',aetherNow:'aether'}[field]||field;
  const max=R.pools(s.facets)[key]??(key==='wounds'?99:20);const n=Number(snap.fields?.[field]);if(Number.isFinite(n)){s.resources[key]=Math.max(0,Math.min(max,Math.round(n)));changed=true;}
 }else if(tag.skillRank||tag.skillMarks){const k=tag.skillRank||tag.skillMarks;if(Object.hasOwn(s.skills,k)){
  const v=snap.skills?.[k];if(v){if(tag.skillRank){s.skills[k]=Math.max(0,Math.min(5,Number(v.rank)||0));}if(tag.skillMarks){s.skillMarks[k]=Math.max(0,Math.min(999,Number(v.marks)||0));}changed=true;}
 }}else if(tag.schoolRank||tag.schoolMarks||tag.schoolPracticed){const k=tag.schoolRank||tag.schoolMarks||tag.schoolPracticed;if(Object.hasOwn(s.schools,k)){
  const v=snap.schools?.[k];if(v){if(tag.schoolRank)s.schools[k]=Math.max(0,Math.min(20,Number(v.rank)||0));if(tag.schoolMarks)s.schoolMarks[k]=Math.max(0,Math.min(999,Number(v.marks)||0));changed=true;}
 }}else if(tag.rowTable||tag.removeRow||tag.addRow||tag.gearEquipped){ex.tables=snap.tables;changed=true;}
 if(!changed)return;
 const caps=R.pools(s.facets);for(const key of ['vitality','breath','aether','focus'])if(Number.isFinite(caps[key]))s.resources[key]=Math.min(Math.max(0,Number(s.resources[key])||0),caps[key]);
 // The same complete campaign save is used by all modules; no faction or alignment reward is inferred here.
 lastRevision=null;b.saveSheet?.(field||Object.keys(tag)[0]||"manual");
}
window.addEventListener('message',e=>{
 if(e.origin!=='null'&&e.origin!==location.origin)return;
 if(draftFrame&&e.source===draftFrame.contentWindow){
  if(e.data?.type==='RR_ORIGINAL_SHEET_EDIT'&&!draftFrame.contentDocument?.__rrSheetWatched){window.dispatchEvent(new CustomEvent('rr:creator:sheet-change',{detail:{tag:e.data.tag||{},field:e.data.field||'',snapshot:e.data.snapshot}}));}
  if(e.data?.type==='RR_ORIGINAL_SHEET_READY')initializeCreator();
  if(e.data?.type==='RR_ORIGINAL_SHEET_NEW')window.dispatchEvent(new Event('rr:creator:new-sheet'));
  return;
 }
 if(!frame||e.source!==frame.contentWindow)return;
 if(e.data?.type==='RR_ORIGINAL_SHEET_EDIT'&&!frame.contentDocument?.__rrSheetWatched)edit(e.data);
 if(e.data?.type==='RR_ORIGINAL_SHEET_READY')initializeGame();
 if(e.data?.type==='RR_ORIGINAL_SHEET_EXIT'&&expanded)container?.querySelector('#authored-sheet-expand')?.click();
 if(e.data?.type==='RR_ORIGINAL_SHEET_NEW')window.RR_BRIDGE?.toast?.('This sheet is linked to your campaign. Start a new journey from the title screen instead.');
});
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&expanded&&container){expanded=false;const w=container.querySelector('#authored-sheet-wrap');w?.classList.remove('expanded');document.body.classList.remove('original-sheet-expanded');const btn=container.querySelector('#authored-sheet-expand');if(btn)btn.textContent='Expand the character sheet';}});
window.RR_ORIGINAL_SHEET={mount,mountCreator,sync,payload,creatorSnapshot,resetCreator,setCreatorAxes,creatorDiceCollection,setCreatorDiceCollection,restrictCreatorClasses,get iframe(){return frame;},get creatorIframe(){return draftFrame;}};
})();

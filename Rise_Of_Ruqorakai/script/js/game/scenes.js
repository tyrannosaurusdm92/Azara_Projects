/* Pass 12: documentation-backed fictional alchemy and practical care.
 * Source: 08_Items_and_Inventory/Alchemy_and_Potions.md,
 * Supplemental_Consumables_and_Gear.md and json/game/potions.json.
 * Only recipes with an implemented, contextual effect are active; all others
 * remain visible in the codex but cannot consume resources for inert outcomes.
 */
window.RR_SCENES=(()=>{'use strict';
const B=window.RR_BRIDGE,{D,R,esc}=B,I=window.RR_INVENTORY,$=id=>document.getElementById(id);
const all=D.potions.records;const byId=id=>all.find(x=>x.id===id),ing=id=>D.ingredients.records.find(i=>i.id===id);
const RESTORE={
 'mixture-stillwater-draught':['vitality',4],
 'mixture-breathstep-tonic':['breath',4],
 'mixture-aether-temper':['aether',3],
 'mixture-kindle-reserve':['breath',2],
 'mixture-adapt-copper-lichen-salve':['vitality',3],
 'mixture-adapt-amber-sap-cooling-balm':['vitality',4],
 'mixture-adapt-echo-shell-grounding-tincture':['focus',2]
};
const CARE={
 'mixture-bitter-ledger':'poisoned',
 'mixture-thawcoil-salve':'frozen',
 'mixture-clearwake-mixture':'confused',
 'mixture-adapt-foamseal-field-wrap':'bleeding',
 'mixture-adapt-reedweave-splint-kit':'sprained'
};
const WARDS={'mixture-ashguard-oil':{kind:'heat',value:2,zone:['gate','hall']},'mixture-floodskin-coat':{kind:'wet',value:2,zone:['cave']}};
const UTILITY=new Set(['mixture-deepwater-buffer','mixture-duskless-lenswash','mixture-charter-dye','mixture-linehold-paste','mixture-adapt-siltstone-handwash','mixture-return-bloom']);
const supports=id=>!!RESTORE[id]||!!CARE[id]||!!WARDS[id]||UTILITY.has(id);
const locationKey=s=>[s.location.settlementId,s.location.zone,s.year,s.day].join(':');
const kindKey=(s,id)=>locationKey(s)+':'+(RESTORE[id]?.[0]||CARE[id]||id);
const safe=()=>{const s=B.state;return !!s&&!s.gameOver&&!s.battle&&s.year<276&&['market','sanctuary'].includes(s.location.zone)&&!['quest','encounter','trial'].includes(s.scene?.type);};
const shop=()=>D.ingredients.records.map(i=>({id:i.id,name:i.name,property:i.fictionalProperty})).concat([{id:'crafting-fuel',name:'Crafting fuel',property:'Safe fictional station supply; no real chemical instructions.'}]);
const price=id=>id==='crafting-fuel'?3:6;
const activeCondition=(s,id)=>(s.conditions||[]).find(c=>(typeof c==='string'?c:c.id)===id&&(typeof c==='string'||(c.severity||1)>0));
const repairTarget=s=>s.inventory.find(x=>Number.isInteger(x.durability)&&x.durability<((x.durabilityMax??D.weapons.records.find(w=>w.id===x.catalogId)?.durabilityMax??D.armor.records.find(a=>a.id===x.catalogId)?.durabilityMax)??0));
function target(s,id){if(!supports(id)||s.battle||s.year>=276)return false;
 if(RESTORE[id]){
  const [pool]=RESTORE[id];if(s.resources[pool]>=R.pools(s.facets)[pool])return false;
  if(id==='mixture-adapt-echo-shell-grounding-tincture'&&!['sanctuary','market'].includes(s.location.zone))return false;
  if(id==='mixture-adapt-amber-sap-cooling-balm'&&!['sanctuary','market'].includes(s.location.zone))return false;
  return !(s.usedMixtures||{})[kindKey(s,id)];
 }
 if(CARE[id])return !!activeCondition(s,CARE[id]);
 if(WARDS[id]){const spec=WARDS[id];return spec.zone.includes(s.location.zone)&&!s.flags.fieldHazardWard&&!(s.usedMixtures||{})[kindKey(s,id)];}
 if(id==='mixture-deepwater-buffer')return s.location.zone==='cave'&&!s.flags['attempt:stream']&&!s.flags.fieldPrep;
 if(id==='mixture-duskless-lenswash')return s.location.zone==='hall'&&!s.clues.watcher_isolator&&!s.flags.watcherPassed;
 if(id==='mixture-charter-dye')return s.scene?.type==='quest'&&s.scene.id==='quest-the-warrant-of-smoke'&&!s.clues.charter_clause;
 if(id==='mixture-linehold-paste')return !!repairTarget(s)&&['market','sanctuary'].includes(s.location.zone);
 if(id==='mixture-adapt-siltstone-handwash')return s.inventory.some(i=>i.contaminated===true)&&['market','sanctuary'].includes(s.location.zone);
 if(id==='mixture-return-bloom')return s.resources.vitality===0&&!s.flags.stabilized&&!s.gameOver;
 return false;
}
function reason(s,id){if(!supports(id))return 'No bounded effect is implemented yet; reference only.';return target(s,id)?'An applicable target is present.':'No eligible target in the current scene, or this effect was already used here.';}
function recipePressure(s,p){if(['hazard','explosive'].includes(p.kind))return 10;return (s.craftKnowledge?.[p.id]||0)>0?6:8;}
function render(){const s=B.state,root=$('tab-workshop');if(!root||!s)return;const at=safe();
 const stock=shop().map(x=>`<div class="workshop-item"><div><strong>${esc(x.name)}</strong><small>${esc(x.property)} · In pack: ${I.quantity(s,x.id)} · ${price(x.id)} copper (proposed)</small></div><button class="btn ghost" data-workshop-action="buy:${esc(x.id)}" ${!at||s.copper<price(x.id)||R.load(s)+1>R.pools(s.facets).load+8?'disabled':''}>Buy</button></div>`).join('');
 const mix=all.map(p=>{const live=supports(p.id),key=[s.location.settlementId,s.year,s.day,p.id].join(':'),already=s.craftAttempts?.[key],possible=at&&live&&!already&&I.quantity(s,'crafting-fuel')>=1&&p.ingredients.every(id=>I.quantity(s,id)>0),pressure=recipePressure(s,p);
 return `<article class="data-card"><span class="eyebrow">${esc(p.kind)} · ${live?'INTERACTIVE':'REFERENCE ONLY'}</span><h3>${esc(p.name)}</h3><p>${esc(p.effect)}.</p><p class="mini-data">Fictional reagents: ${esc(p.ingredients.map(id=>ing(id)?.name||id).join(' + '))} · 1 fuel · Reason + Mixtures · Pressure ${pressure} ${already?'· Today: '+esc(already):''}</p><p class="help">${live?'Safe station and one scene. A new recipe is Pressure 8 (hazardous: 10); after a verified success, Pressure 6. Failure spends fuel, keeps ingredients and adds 1 Exposure. A decisive success may yield two doses only with twice the reagents.':'No implemented in-world target yet. Preparation disabled to prevent a useless item consuming supplies.'}</p><button type="button" class="btn ${live?'primary':'ghost'}" data-workshop-action="craft:${esc(p.id)}" ${!possible?'disabled':''}>${live?'Prepare one dose':'Not available'}</button></article>`;}).join('');
 const owned=s.inventory.filter(i=>i.qty>0&&supports(i.catalogId)).map(i=>`<div class="workshop-item"><div><strong>${esc(i.name)}</strong><small>×${i.qty} · ${esc(byId(i.catalogId)?.effect||'')}</small><small>${esc(reason(s,i.catalogId))}</small></div><button type="button" class="btn ghost" data-workshop-action="use:${esc(i.instanceId)}" ${!target(s,i.catalogId)?'disabled':''}>Use one</button></div>`).join('')||'<p class="help">No prepared, supported mixtures in your pack.</p>';
 root.innerHTML=`<div class="notice"><strong>Source-backed mixtures</strong> · ${all.length} documented recipes; ${all.filter(p=>supports(p.id)).length} have bounded, executable outcomes. Others remain in the codex, not silently promoted into working powers. All reagents are fictional and have no real-world medical or chemical use. A new mixture requires Pressure 8; a risky preparation requires 10. None requires reading a skill book.</div><div class="split"><section class="sheet-block"><h3>Fictional supplies · ${s.copper} copper</h3>${stock}</section><section class="sheet-block"><h3>Prepared mixtures</h3>${owned}<h3>Text size</h3><div class="inline-actions"><button class="btn ghost" data-workshop-action="scale:100">Standard</button><button class="btn ghost" data-workshop-action="scale:120">Large</button><button class="btn ghost" data-workshop-action="scale:140">Extra large</button></div></section></div><section class="sheet-block"><h3>Approved mixture catalogue and preparation</h3><div class="card-list">${mix}</div></section>`;
}
function buy(id){const x=shop().find(i=>i.id===id),s=B.state;if(!x||!safe()||s.copper<price(id)||R.load(s)+1>R.pools(s.facets).load+8)return false;
 return B.transact('mixture:buy:'+id+':'+s.revision,t=>{t.copper-=price(id);I.add(t,{id,name:x.name,mass:1,category:'ingredient',stackLimit:8,description:x.property},R);B.event(t,'mixture:buy:'+id+':'+t.revision,`You purchase one ${x.name} for ${price(id)} copper (proposed trading value).`);return true;})!==false;}
function craft(id){const p=byId(id),s=B.state;if(!p||!supports(id)||!safe())return false;const key=[s.location.settlementId,s.year,s.day,id].join(':');if(s.craftAttempts?.[key]||I.quantity(s,'crafting-fuel')<1||p.ingredients.some(x=>I.quantity(s,x)<1))return false;
 const pressure=recipePressure(s,p),result=B.transact('mixture:craft:'+key,t=>{
 if(t.craftAttempts?.[key]||!t.inventory||I.quantity(t,'crafting-fuel')<1||p.ingredients.some(x=>I.quantity(t,x)<1))return false;
 const twice=p.ingredients.every(x=>I.quantity(t,x)>=2);t.craftAttempts??={};t.craftKnowledge??={};t.activityScenes=(t.activityScenes||0)+1;
 I.take(t,'crafting-fuel',1);const check=R.effort(t,{facet:'reason',skill:'mixtures',pressure,sceneId:'mixture:craft:'+key});t.craftAttempts[key]=check.outcome;
 let doses=0;
 if(check.success){doses=check.margin>=6&&twice?2:1;for(const x of p.ingredients)I.take(t,x,doses);for(let n=0;n<doses;n++)I.add(t,{id:p.id,name:p.name,kind:'potion',mass:1,stackLimit:3,effect:p.effect},R);t.craftKnowledge[id]=(t.craftKnowledge[id]||0)+1;}
 else t.resources.exposure=R.CLAMP(t.resources.exposure+1,0,6);
 R.awardPractice(t,{eventId:'mixture:craft:'+key,kind:'skill',track:'mixtures'});
 B.event(t,'mixture:craft:'+key,`${p.name}: ${doses?doses+' dose(s) prepared': 'inconclusive assay; fuel spent, reagents retained and 1 Exposure gained'}. Pressure ${pressure}, Current ${check.current>=0?'+':''}${check.current}, margin ${check.margin}. One scene spent.`,{check,sourceStatus:p.sourceStatus});return true;
 });return result!==false;}
function use(instance){const s=B.state,it=s?.inventory?.find(x=>x.instanceId===instance);if(!it||!supports(it.catalogId)||!target(s,it.catalogId))return false;const id=it.catalogId;
 const outcome=B.transact('mixture:use:'+instance+':'+s.revision,t=>{
 const held=t.inventory.find(x=>x.instanceId===instance);if(!held||!target(t,id))return false;let message='';
 if(RESTORE[id]){const [pool,n]=RESTORE[id],before=t.resources[pool],limit=R.pools(t.facets)[pool];t.resources[pool]=Math.min(limit,before+n);message=`${held.name} restores ${t.resources[pool]-before} ${pool}. No wounds or unrelated conditions are erased.`;if(id==='mixture-kindle-reserve'){t.resources.exposure=R.CLAMP(t.resources.exposure+1,0,6);message+=' One Exposure is gained.';}
 t.usedMixtures??={};t.usedMixtures[kindKey(t,id)]=true;}
 else if(CARE[id]){const c=activeCondition(t,CARE[id]);if(!c)return false;const condition=CARE[id];if(typeof c==='string')t.conditions=t.conditions.filter(x=>x!==c);else {c.severity=Math.max(0,(c.severity||1)-1);if(c.severity===0)t.conditions=t.conditions.filter(x=>x!==c);}message=`${held.name} reduces the documented ${condition} condition by 1 severity. It cannot restore Vitality or treat an unrelated injury.`;}
 else if(WARDS[id]){const spec=WARDS[id];t.flags.fieldHazardWard={id,kind:spec.kind,reduce:spec.value,zone:t.location.zone};message=`${held.name} applies a ${spec.kind} ward against one relevant hazard in this area (maximum ${spec.value} severity).`;t.usedMixtures??={};t.usedMixtures[kindKey(t,id)]=true;}
 else if(id==='mixture-deepwater-buffer'){t.flags.fieldPrep={itemId:id,zone:'cave',value:1};message='Deepwater Buffer adds +1 preparation to the single unresolved grotto stream crossing.';}
 else if(id==='mixture-duskless-lenswash'){t.clues.watcher_isolator={id:'watcher_isolator',source:'visible survey etching in guarded hall',sourceStatus:'NEW_GAME_DESIGN',year:t.year,day:t.day,qualified:true};message='Duskless Lenswash reveals an existing manual isolator mark; it does not establish who made it.';}
 else if(id==='mixture-charter-dye'){t.clues.charter_clause={id:'charter_clause',source:'erased seal exposed with Charter Dye',sourceStatus:'NEW_GAME_DESIGN',year:t.year,day:t.day,qualified:false};message='Charter Dye reveals an erased seal, but does not prove who authored the clause.';}
 else if(id==='mixture-linehold-paste'){const gear=repairTarget(t);if(!gear)return false;const cap=gear.durabilityMax||D.weapons.records.find(w=>w.id===gear.catalogId)?.durabilityMax||D.armor.records.find(a=>a.id===gear.catalogId)?.durabilityMax;const before=gear.durability;gear.durability=Math.min(cap,gear.durability+2);message=`Linehold Paste restores ${gear.durability-before} durability to ${gear.name}; no other equipment is changed.`;}
 else if(id==='mixture-adapt-siltstone-handwash'){const item=t.inventory.find(x=>x.contaminated===true);if(!item)return false;item.contaminated=false;message=`You remove the known surface contaminant from ${item.name}; this does not cure disease.`;}
 else if(id==='mixture-return-bloom'){t.flags.stabilized=true;message='Return Bloom stabilizes an incapacitated character without restoring Vitality or granting immunity.';}
 else return false;
 if(!I.take(t,id,1))return false;
 B.event(t,'mixture:use:'+instance+':'+t.revision,message,{sourceStatus:byId(id)?.sourceStatus});return true;
 });return outcome!==false;}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-workshop-action]');if(!b||b.disabled||!B.state)return;const [verb,id]=b.dataset.workshopAction.split(':');if(verb==='buy')buy(id);else if(verb==='craft')craft(id);else if(verb==='use')use(id);else if(verb==='scale'){window.RR_ACCESSIBILITY.setScale(id);render();}});
return {render,buy,craft,use,supports,target,reason,recipePressure,RESTORE,CARE,WARDS};
})();

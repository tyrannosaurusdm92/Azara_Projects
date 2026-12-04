/* Pass 23: etching source catalog -> real gear ownership -> encounter effect.
   Source: enchantments.json, Upgrades_and_Equipment.md, Techniques_and_Conditions.md.
   Market crafting fee is explicitly NEW_GAME_DESIGN, not historical or a claim about physics. */
window.RR_ETCHING=(()=>{'use strict';
 const ALLOWED=new Set(['enchant-etched-return','enchant-short-circuit']);
 const source=id=>window.RR_DATA.enchantments.records.find(x=>x.id===id&&(ALLOWED.has(id)||id==='enchant-guarded-margin'));
 const gear=(s,id)=>s.inventory.find(x=>x.instanceId===id&&x.category==='weapon');
 const eligible=(s,itemId,etchId)=>{
  const item=gear(s,itemId),effect=source(etchId),G=window.RR_GEAR_CARE;
  if(!item||!effect||!ALLOWED.has(etchId))return {allowed:false,reason:'Choose a genuine owned weapon and an indexed weapon etching.'};
  if(s.gameOver||s.battle||s.location?.zone!=='market'||['encounter','quest'].includes(s.scene?.type))return {allowed:false,reason:'A safe settled workshop is required outside encounters.'};
  if(item.etchingId)return {allowed:false,reason:'Only one permanent etching may exist on a weapon.'};
  if(G.remaining(item)<2)return {allowed:false,reason:'Weapon requires at least two durability for stable etching.'};
  if(!(G.catalog(item)?.compatibleEnhancements||[]).some(x=>/etched enchantment/i.test(x)))return {allowed:false,reason:'Weapon has no etching-compatible catalogue slot.'};
  if((s.schools?.[effect.craftSchoolId]||0)<4)return {allowed:false,reason:`Independent ${effect.craftSchoolId} rank 4 is required; a deity class does not grant it.`};
  const fee=12;const aether=effect.activationAether;
  if((s.copper||0)<fee||(s.resources?.aether||0)<aether)return {allowed:false,reason:`Requires ${fee} copper and ${aether} Aether.`};
  return {allowed:true,fee,aether,recipe:effect};
 };
 function apply(s,itemId,etchId){const pre=eligible(s,itemId,etchId);if(!pre.allowed)return {error:pre.reason};const item=gear(s,itemId);
  s.copper-=pre.fee;s.resources.aether-=pre.aether;item.etchingId=etchId;
  item.etchingStatus='source-indexed-prototype';
  return {item:item.name,effect:pre.recipe.name,fee:pre.fee,aether:pre.aether};
 }
 function validate(s){for(const i of s.inventory||[]){if(i.etchingId!==undefined){if(i.etchingId==='enchant-guarded-margin'){if(!window.RR_WARDCRAFT?.validArmor(s,i))return 'Invalid Guarded Margin etching in save.';continue;}const e=source(i.etchingId);if(!e||i.category!=='weapon'||!window.RR_GEAR_CARE.catalog(i)?.compatibleEnhancements?.some(x=>/etched enchantment/i.test(x))||i.etchingStatus!=='source-indexed-prototype')return 'Invalid weapon etching in save.';}}return null;}
 return Object.freeze({eligible,apply,validate,source,ALLOWED});
})();

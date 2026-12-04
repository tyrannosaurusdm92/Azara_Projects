/* Rise inventory: stable instance IDs; source-compatible stack limits.
   Never merge unique equipment or unlike condition/ownership bands. */
window.RR_INVENTORY=(()=>{'use strict';
function quantity(state,id){return (state.inventory||[]).filter(i=>i.catalogId===id).reduce((n,i)=>n+(i.qty||0),0);}
function take(state,id,count){if(!Number.isSafeInteger(count)||count<=0||quantity(state,id)<count)return false;for(const item of [...state.inventory]){if(item.catalogId!==id||count<=0)continue;const n=Math.min(count,item.qty);item.qty-=n;count-=n;if(!item.qty)state.inventory=state.inventory.filter(i=>i!==item);}return count===0;}
function add(state,record,R){const category=record.kind==='potion'?'consumable':record.category||'material';const max=Math.max(1,Math.min(99,Number(record.stackLimit)||(['weapon','armor','quest','document'].includes(category)?1:category==='ingredient'?8:3)));const template={catalogId:record.id,name:record.name,category,qty:1,mass:Number(record.mass)||1,equipped:false,description:record.effect||record.description||''};
 const found=state.inventory.find(i=>i.catalogId===template.catalogId&&i.category===template.category&&!i.equipped&&!i.enchantmentId&&!i.contaminated&&i.qty<max&&i.ownerId===undefined&&i.durability===undefined);
 if(found){found.qty++;return found;}const item={instanceId:R.id(),...template};state.inventory.push(item);return item;
}
return {quantity,take,add};})();

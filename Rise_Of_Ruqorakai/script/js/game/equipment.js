/* One ready item per documented slot: body, helmet, hands, legs, feet, shield, weapon. */
window.RR_EQUIPMENT=(()=>{'use strict';
function equip(s,id){const i=s.inventory.find(x=>x.instanceId===id);const G=window.RR_GEAR_CARE,k=G?.slot(i);if(!k)return false;
 if(i.equipped)return true;for(const other of s.inventory)if(other.equipped&&G.slot(other)===k)other.equipped=false;i.equipped=true;return true;}
function unequip(s,id){const i=s.inventory.find(x=>x.instanceId===id);if(!i?.equipped||!window.RR_GEAR_CARE?.slot(i))return false;i.equipped=false;return true;}
return {equip,unequip};})();

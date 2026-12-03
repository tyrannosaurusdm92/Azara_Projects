window.RR_WORLD=(()=>{'use strict';const D=window.RR_DATA;
const settlement=id=>D.sheet_world.settlements.find(x=>x.id===id);
const province=id=>D.sheet_world.provinces.find(x=>x.id===id);
const biome=id=>window.RR_BIOMES?.get(id)||null;
const art=id=>{const s=settlement(id);return s&&!s.isUnderwater?'assets/images/atlas/classical/'+encodeURIComponent(id)+'.webp':null;};
return {settlement,province,art,biome};})();

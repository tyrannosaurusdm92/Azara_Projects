window.RR_CHARACTER=(()=>{'use strict';const D=window.RR_DATA;
function validOrigin(provinceId,settlementId){return D.sheet_world.settlements.some(x=>x.id===settlementId&&x.provinceId===provinceId);}
function validSpecies(speciesId){return D.world_reference_index.speciesAndMixedHeritages.some(x=>x.id===speciesId&&x.category==='approved species');}
function review(c){let p=D.sheet_world.provinces.find(x=>x.id===c.provinceId),s=D.sheet_world.settlements.find(x=>x.id===c.settlementId),cl=D.deity_classes.records.find(x=>x.id===c.classId),path=D.class_paths.records.find(x=>x.id===c.pathId);return {name:c.name,province:p?.name,settlement:s?.name,species:D.world_reference_index.speciesAndMixedHeritages.find(x=>x.id===c.speciesId)?.name,tradition:cl?.name,path:path?.role,valid:!!(p&&s&&cl&&path&&path.classId===cl.id&&validOrigin(p.id,s.id)&&validSpecies(c.speciesId))};}
return {validOrigin,validSpecies,review};})();

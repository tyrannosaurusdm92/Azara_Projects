window.RR_CLASSES=(()=>{'use strict';const D=window.RR_DATA;
const path=id=>D.class_paths.records.find(p=>p.id===id);
function eligibleTrial(state,id){const p=path(id);return !!p&&state.year<276&&!state.battle&&['market','sanctuary'].includes(state.location.zone)&&!state.paths[id]?.rank;}
function phaseAllowed(state,ability){return !(ability.classId==='class-thorned-reclaimer'&&!state.flags?.anubrioshPostFallConfirmed&&([10,20].includes(ability.rank)||/soul|necrom|necrotic|tear|thornveil|black|exile|death-energy/i.test(ability.name+' '+ability.effect)));}
function abilityAvailable(state,ability){const p=state.paths[ability.pathId];if(!p||p.retired||p.rank<ability.rank||window.RR_ARCHETYPES&&!window.RR_ARCHETYPES.active(state,ability.pathId))return false;if(ability.requiresPerk&&!p.perkIds.includes(ability.abilityId))return false;
 if(!phaseAllowed(state,ability))return false;
 return true;}
return {path,eligibleTrial,phaseAllowed,abilityAvailable};})();

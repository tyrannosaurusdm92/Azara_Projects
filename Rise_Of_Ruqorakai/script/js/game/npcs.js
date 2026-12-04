window.RR_NPCS=(()=>{'use strict';
function remembers(state,id,factId){return !!state.npcMemory?.[id]?.facts?.includes(factId);}
function witness(state,id,factId){state.npcMemory[id]??={facts:[],trust:0};const memory=state.npcMemory[id];if(!memory.facts.includes(factId))memory.facts.push(factId);}
return {remembers,witness};})();

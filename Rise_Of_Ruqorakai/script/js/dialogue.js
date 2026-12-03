window.RR_DIALOGUE=(()=>{'use strict';
function hears(state,npcId,clue){return !!state.clues[clue]&&window.RR_NPCS.remembers(state,npcId,clue);}
function talk(state,npcId,fact){if(!state.clues[fact])return false;window.RR_NPCS.witness(state,npcId,fact);return true;}
return {hears,talk};})();

window.RR_NARRATIVE=(()=>{'use strict';
function known(state,id){return !!state.clues[id]||!!state.flags[id];}
function sceneResolved(state,id){return !!state.sceneMemory?.[id]?.resolved;}
function markResolved(state,id,outcome){state.sceneMemory??={};state.sceneMemory[id]={resolved:true,outcome,year:state.year,day:state.day};}
return {known,sceneResolved,markResolved};})();

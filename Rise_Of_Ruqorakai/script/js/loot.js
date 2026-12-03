window.RR_LOOT=(()=>{'use strict';
function claim(state,key,reward){if(state.flags['reward:'+key])return false;state.flags['reward:'+key]=true;reward(state);return true;}
return {claim};})();

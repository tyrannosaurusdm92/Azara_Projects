window.RR_RNG=(()=>{'use strict';
function stableIndex(seed,size,R){if(!Number.isSafeInteger(size)||size<1)throw Error('Invalid selection size.');return parseInt(R.hashHex(seed).slice(0,12),16)%size;}
return {stableIndex};})();

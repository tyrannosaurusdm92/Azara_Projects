window.RR_SAVE=(()=>{'use strict';
function unwrap(data,R){if(!data||typeof data!=='object')throw Error('The file does not contain a campaign.');const candidate=data.state||data;if(data.sha256&&R.hashHex(JSON.stringify(candidate))!==data.sha256)throw Error('Save checksum mismatch.');const failure=window.RR_VALIDATION.check(candidate);if(failure)throw Error(failure);return candidate;}
return {unwrap};})();

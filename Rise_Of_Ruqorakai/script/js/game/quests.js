window.RR_QUESTS=(()=>{'use strict';const D=window.RR_DATA;
function ready(state,id){const q=D.quests.records.find(x=>x.id===id),r=state.quests[id];return !!q&&r?.status!=='resolved'&&state.year<276&&!state.battle;}
function progress(state,id){const q=D.quests.records.find(x=>x.id===id);return q?{found:(q.clueIds||[]).filter(key=>state.clues[key]).length,total:(q.clueIds||[]).length,status:state.quests[id]?.status||'unseen'}:null;}
return {ready,progress};})();

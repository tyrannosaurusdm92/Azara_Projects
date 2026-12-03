/* Authored solo encounter scenes use the indexed template IDs. */
window.RR_ENCOUNTERS=(()=>{'use strict';
const D=window.RR_DATA;
function indexed(id){return D.combat_encounters.records.find(e=>e.id===id)||null;}
function preview(id){const e=indexed(id);return e?{scene:e.scene,pressure:e.hazardPressure,alternatives:e.safeAlternatives,opponents:e.opponents}:null;}
function record(s,id,create=false){if(create){s.encounters??={};s.encounters[id]??={status:'active',observed:false,attempts:[],threatCleared:false};}return s.encounters?.[id]||null;}
function ready(s,id,methodId){const e=indexed(id),m=e?.methods.find(x=>x.id===methodId),entry=record(s,id);if(!e||!m||!entry||!['active','complicated','deferred'].includes(entry.status)||entry.attempts.includes(methodId))return {allowed:false,reason:'Already resolved or attempted.'};
 if(m.school&&(s.schools[m.school]||0)<m.minimumRank)return {allowed:false,reason:`Requires ${m.school} rank ${m.minimumRank}.`};
 return {allowed:true,reason:m.summary};}
function open(s,id){const e=indexed(id);if(!e||s.year>e.eraWindow[1])return false;let entry=record(s,id);if(entry?.site&&(entry.site.provinceId!==s.location.provinceId||entry.site.settlementId!==s.location.settlementId))return false;if(!entry)entry=record(s,id,true);if(['resolved','referred'].includes(entry.status))return false;entry.site??={provinceId:s.location.provinceId,settlementId:s.location.settlementId};entry.status=entry.status==='deferred'?'active':entry.status;s.scene={type:'encounter',id};return true;}
function observe(s,id){const e=indexed(id),entry=record(s,id);if(!e||!entry||entry.observed||s.scene?.id!==id)return false;entry.observed=true;s.clues[e.clue]={id:e.clue,source:id,sourceStatus:'NEW_GAME_DESIGN',year:s.year,day:s.day,qualified:false,text:e.visibleSign};return `You observe: ${e.visibleSign} This is a proposed encounter clue, not a historical finding.`;}
function attempt(s,id,methodId,R){const e=indexed(id),m=e?.methods.find(x=>x.id===methodId),entry=record(s,id);if(!ready(s,id,methodId).allowed||s.scene?.id!==id)return false;
 const prep=entry.observed?1:0,check=R.effort(s,{facet:m.facet,skill:m.skill,school:m.school,prep,pressure:m.pressure,sceneId:id+':'+methodId});entry.attempts.push(methodId);s.resources.breath=Math.max(0,s.resources.breath-1);
 if(check.success){entry.status='resolved';entry.outcome=methodId;entry.year=s.year;entry.day=s.day;s.flags[e.worldFlag]=true;s.clues[e.outcomeClue]={id:e.outcomeClue,source:id,sourceStatus:'NEW_GAME_DESIGN',year:s.year,day:s.day,qualified:true,text:e.success};if(e.npcId)window.RR_NPCS.witness(s,e.npcId,e.outcomeClue);s.milestones.push({id,method:methodId,type:'encounter',year:s.year,day:s.day});s.scene={};}
 else{entry.status='complicated';s.resources.exposure=R.CLAMP(s.resources.exposure+1,0,20);s.clues[e.fallbackClue]={id:e.fallbackClue,source:id,sourceStatus:'NEW_GAME_DESIGN',year:s.year,day:s.day,qualified:false,text:e.failure};}
 R.awardPractice(s,{eventId:id+':'+methodId,kind:m.school?'school':'skill',track:m.school||m.skill});
 return {check,success:check.success,text:(check.success?e.success:e.failure)+` ${check.success?'The route is resolved.':'One Exposure; the other approach remains available.'} Effort ${check.effort} + Current ${check.current>=0?'+':''}${check.current} − Pressure ${check.pressure} = margin ${check.margin}.`};}
function defer(s,id){const entry=record(s,id);if(!entry||s.scene?.id!==id)return false;entry.status='deferred';s.scene={};return true;}
function canRefer(s,id){const e=indexed(id),entry=record(s,id);return !!e&&!!entry&&entry.attempts.length>0&&e.methods.every(m=>entry.attempts.includes(m.id)||m.school&&(s.schools[m.school]||0)<m.minimumRank);}
function refer(s,id){const entry=record(s,id);if(!entry||s.scene?.id!==id||!canRefer(s,id))return false;entry.status='referred';entry.outcome='local-help';s.scene={};return 'You share the observed signs and unsuccessful comparisons with a local team. The site remains unresolved in your record; no route repair is claimed.';}
function threatCleared(s,id,mode){const entry=record(s,id);if(!entry)return false;entry.threatCleared=true;entry.threatOutcome=mode;return true;}
return {indexed,preview,record,ready,open,observe,attempt,defer,canRefer,refer,threatCleared};})();

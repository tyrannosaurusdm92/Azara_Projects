/* Pass 22 — self-adjudicated solo checks, source-based Effort/Current rules.
   New gameplay extension; never invents a source historical outcome, XP or alignment evidence.
   One committed check at each settlement/day/stake; contested checks spend two Current draws.
   Source: Combat_Rules, Arcane_Reliquary_Current_Checks, Techniques_and_Conditions. */
window.RR_FIELD_CHECKS=(()=>{'use strict';
const D=()=>window.RR_DATA,R=()=>window.RR_RULES;
const TYPES=['skill','saving','contest','school'];
const SAVES={body:{facet:'vigor',skill:'care',name:'Body'},mind:{facet:'resolve',skill:'warding',name:'Mind'},ward:{facet:'attunement',skill:'warding',name:'Ward'}};
const clean=x=>String(x||'').normalize('NFKC').replace(/\s+/g,' ').trim().slice(0,120);
function describe(s,input){
 const type=input?.type,stake=clean(input?.stake);
 if(!TYPES.includes(type))return {error:'Choose a documented resolution type.'};
 if(stake.length<4)return {error:'Give this check a distinct, meaningful stake (at least four characters).'};
 if(!s||s.battle||s.gameOver||s.year>=276)return {error:'Checks are unavailable during combat or after Belavadós’s destruction.'};
 if(!s.location?.settlementId||!D().sheet_world.settlements.some(x=>x.id===s.location.settlementId))return {error:'Choose an indexed settlement first.'};
 const pressure=Number(input.pressure);if(!Number.isSafeInteger(pressure)||pressure<4||pressure>13)return {error:'Pressure must be a whole number from 4 through 13.'};
 const key=[s.location.settlementId,s.year,s.day,type,stake.toLowerCase()].join('::');
 if(s.fieldResolutions?.[key])return {error:'This stake has already been adjudicated here today. The result cannot be rerolled.'};
 const isSkill=type==='skill'||type==='contest',spec=isSkill?D().skills.records.find(x=>x.id===input.focus):null,save=type==='saving'?SAVES[input.focus]:null,school=type==='school'?D().magic_schools.schools.find(x=>x.id===input.focus):null;
 if(isSkill&&!spec||type==='saving'&&!save||type==='school'&&!school)return {error:'Choose a valid existing skill, saving category or magic school.'};
 if(school&&(s.schools?.[school.id]||0)<1)return {error:'School checks require independently trained school rank 1 or higher.'};
 const aether=school?1:0,breath=type==='skill'||type==='contest'?1:0;
 if((s.resources.aether||0)<aether||(s.resources.breath||0)<breath)return {error:'Not enough Aether or Breath for the declared check.'};
 const opponent=type==='contest'?Number(input.opponent):null;
 if(type==='contest'&&(!Number.isSafeInteger(opponent)||opponent<2||opponent>12))return {error:'Opposing effort must be a whole number from 2 to 12.'};
 const evidenceId=String(input.evidenceId||'');const evidence=(s.clues||{})[evidenceId];
 const relevant=!!evidence&&(evidence.siteId===s.location.settlementId||evidence.settlementId===s.location.settlementId||evidence.source==='expedition-'+s.location.zone);
 const advantage=relevant&&(type==='skill'||type==='contest')?1:0; // Only explicitly cited, locally relevant evidence grants the preparation edge.
 const disadvantage=(s.resources.exposure||0)>=3?1:0;
 const facet=spec?.defaultFacet||save?.facet||'attunement';
 return {type,stake,key,pressure,advantage,disadvantage,facet,skill:spec?.id||save?.skill||null,school:school?.id||null,opponent,breath,aether,evidenceId:relevant?evidenceId:null};
}
function resolve(s,input){const gate=describe(s,input);if(gate.error)return {error:gate.error};
 s.resources.breath-=gate.breath;s.resources.aether-=gate.aether;
 const check=R().effort(s,{facet:gate.facet,skill:gate.skill,school:gate.school,prep:gate.advantage,pressure:gate.pressure+gate.disadvantage,sceneId:'solo:'+gate.key});
 const enemy=gate.type==='contest'?R().draw(s,'opposed:'+gate.key):null;
 const opponentTotal=enemy===null?null:gate.opponent+enemy+gate.disadvantage;
 const success=enemy===null?check.success:check.effort+check.current>opponentTotal; // Ties favor the defending party.
 const margin=enemy===null?check.margin:check.effort+check.current-opponentTotal;
 const record={id:gate.key,siteId:s.location.settlementId,year:s.year,day:s.day,type:gate.type,stake:gate.stake,focus:gate.school||gate.skill,facet:gate.facet,pressure:gate.pressure,advantage:gate.advantage,evidenceId:gate.evidenceId,disadvantage:gate.disadvantage,current:check.current,effort:check.effort,margin,success,opponentCurrent:enemy,opponentEffort:gate.opponent,contestRule:gate.type==='contest'?'exposure-pressure-v27':null,breathCost:gate.breath,aetherCost:gate.aether,sourceStatus:'PLAYER_DECLARED_SOLO_ADJUDICATION_NOT_HISTORICAL_CANON'};
 s.fieldResolutions??={};s.fieldResolutions[gate.key]=record;
 // Results are player-declared adjudications, not automatically NPC testimony, quest unlocks, XP or Covenant evidence.
 return {record,check};
}
function validate(s){if(s.fieldResolutions===undefined)return null;
 if(!s.fieldResolutions||typeof s.fieldResolutions!=='object'||Array.isArray(s.fieldResolutions)||Object.keys(s.fieldResolutions).length>8000)return 'Field resolution ledger invalid.';
 for(const [key,r] of Object.entries(s.fieldResolutions)){
  if(!r||key!==r.id||!TYPES.includes(r.type)||typeof r.stake!=='string'||r.stake.length<4||r.stake.length>120||key!==[r.siteId,r.year,r.day,r.type,r.stake.toLowerCase()].join('::')||!D().sheet_world.settlements.some(x=>x.id===r.siteId)||!Number.isInteger(r.year)||r.year<213||r.year>=276||!Number.isInteger(r.day)||r.day<1||r.day>240||!D().attributes.facets.some(x=>x.id===r.facet)||!Number.isInteger(r.pressure)||r.pressure<4||r.pressure>13||![0,1].includes(r.advantage)||![0,1].includes(r.disadvantage)||!Number.isInteger(r.current)||r.current<-2||r.current>2||!Number.isSafeInteger(r.effort)||r.effort<0||r.effort>40||!Number.isInteger(r.margin)||r.margin<-40||r.margin>40||typeof r.success!=='boolean'||![0,1].includes(r.breathCost)||![0,1].includes(r.aetherCost))return 'A recorded field adjudication is damaged.';
  if(r.evidenceId!==null&&r.evidenceId!==undefined&&(typeof r.evidenceId!=='string'||r.evidenceId.length>160))return 'Supporting evidence ID is invalid.';
  if(r.contestRule!==undefined&&r.contestRule!==null&&(r.type!=='contest'||r.contestRule!=='exposure-pressure-v27'||r.margin!==r.effort+r.current-r.opponentEffort-r.opponentCurrent-r.disadvantage||r.success!==(r.margin>0)))return 'Opposed pressure record invalid.';
  if(r.type==='contest'&&(!Number.isInteger(r.opponentCurrent)||r.opponentCurrent<-2||r.opponentCurrent>2||!Number.isInteger(r.opponentEffort)||r.opponentEffort<2||r.opponentEffort>12))return 'Opposed Current ledger damaged.';
 }
 return null;
}
return Object.freeze({describe,resolve,validate,SAVES});
})();

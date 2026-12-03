/* Pass 24 — checked, read-only transfer of independent province study notes.
   A note is neither independently verified evidence nor an awardable quest action.
   It can never alter XP, Current, NPC awareness, reputation, inventory or Covenant. */
window.RR_DOSSIER_BRIDGE=(()=>{'use strict';
 const D=()=>window.RR_DATA;
 const safe=(v,max=160)=>typeof v==='string'&&v.length>0&&v.length<=max&&![...v].some(c=>c.charCodeAt(0)<32);
 const place=id=>(D().sheet_world?.settlements||[]).find(x=>x.id===id);
 function parse(input){
  if(!input||typeof input!=='object'||Array.isArray(input)||input.schema!=='ruqorakai.dossier.study.v1')throw Error('Not a recognized province-study export.');
  const province=(D().sheet_world?.provinces||[]).find(x=>x.id===input.province);
  if(!province)throw Error('Province ID does not match the original source index.');
  const rec=input.records;
  if(!rec||typeof rec!=='object'||rec.v!==1||!Array.isArray(rec.observations)||rec.observations.length>300||!rec.leads||typeof rec.leads!=='object'||Array.isArray(rec.leads)||Object.keys(rec.leads).length>300)throw Error('Province journal structure or size is invalid.');
  const observations=rec.observations.map(x=>{
   if(!x||!place(x.site)||place(x.site).provinceId!==province.id||!safe(x.place,180)||!['investigate','interview','contest','save'].includes(x.method)||!Number.isSafeInteger(x.current)||x.current<-2||x.current>2||!(x.opponentCurrent===null||Number.isSafeInteger(x.opponentCurrent)&&x.opponentCurrent>=-2&&x.opponentCurrent<=2)||!Number.isSafeInteger(x.margin)||x.margin<-50||x.margin>50||typeof x.success!=='boolean'||!Number.isSafeInteger(x.day)||x.day<1||x.day>6||!Number.isSafeInteger(x.hour)||x.hour<0||x.hour>20||x.sourceStatus!=='INDEPENDENT_DOSSIER_STUDY_NOT_CAMPAIGN')throw Error('A field-note entry is malformed or belongs to another province.');
   if(x.method==='contest'&&x.opponentCurrent===null||x.method!=='contest'&&x.opponentCurrent!==null)throw Error('Opposed Current data does not match the recorded check.');
   return {siteId:x.site,placeId:x.place,method:x.method,current:x.current,opponentCurrent:x.opponentCurrent,margin:x.margin,success:x.success,cycleDay:x.day,hour:x.hour};
  });
  const leads=Object.entries(rec.leads).map(([id,x])=>{
   if(!safe(id,180)||!x||!place(x.site)||place(x.site).provinceId!==province.id||!safe(x.title,180)||x.status!=='lead-only')throw Error('A lead is malformed or refers to an unrelated province.');
   return {id,siteId:x.site,title:x.title};
  });
  if(!observations.length&&!leads.length)throw Error('There are no recorded notes to import.');
  // Only stable sanitized fields survive; file bytes, names and untrusted prose cannot execute.
  return {provinceId:province.id,provinceName:province.name,observations,leads};
 }
 function prepare(s,input){const parsed=parse(input),id=window.RR_RULES.hashHex(JSON.stringify(parsed));
  if(s.dossierArchives?.[id])throw Error('These observations were already imported. Their claims cannot be repeated for rewards.');
  if(Object.keys(s.dossierArchives||{}).length>=100)throw Error('Archive limit reached; export your campaign before adding more notes.');
  return {...parsed,id,year:s.year,day:s.day,sourceStatus:'EXTERNAL_STANDALONE_UNVERIFIED_FIELD_NOTES'};
 }
 function apply(s,prepared){if(!s||!prepared||s.dossierArchives?.[prepared.id])return false;
  s.dossierArchives??={};s.dossierArchives[prepared.id]=prepared;
  return prepared;
 }
 function validate(s){if(s.dossierArchives===undefined)return null;
  const all=s.dossierArchives;if(!all||typeof all!=='object'||Array.isArray(all)||Object.keys(all).length>100)return 'Imported province study archive invalid.';
  for(const [id,r] of Object.entries(all)){
   if(!r||id!==r.id||!Object.prototype.hasOwnProperty.call(r,'sourceStatus')||r.sourceStatus!=='EXTERNAL_STANDALONE_UNVERIFIED_FIELD_NOTES'||!D().sheet_world.provinces.some(p=>p.id===r.provinceId&&p.name===r.provinceName)||!Number.isSafeInteger(r.year)||r.year<213||r.year>=276||!Number.isSafeInteger(r.day)||r.day<1||r.day>240||!Array.isArray(r.observations)||r.observations.length>300||!Array.isArray(r.leads)||r.leads.length>300)return 'Imported province study archive damaged.';
   const source={schema:'ruqorakai.dossier.study.v1',province:r.provinceId,records:{v:1,observations:r.observations.map(x=>({site:x.siteId,place:x.placeId,method:x.method,current:x.current,opponentCurrent:x.opponentCurrent,margin:x.margin,success:x.success,day:x.cycleDay,hour:x.hour,sourceStatus:'INDEPENDENT_DOSSIER_STUDY_NOT_CAMPAIGN'})),leads:Object.fromEntries(r.leads.map(x=>[x.id,{site:x.siteId,title:x.title,status:'lead-only'}]))}};
   try{const parsed=parse(source);if(window.RR_RULES.hashHex(JSON.stringify(parsed))!==id)return 'Imported field notes digest mismatch.';}catch{return 'Imported field notes cannot be validated against the source index.';}
  }
  return null;
 }
 return Object.freeze({parse,prepare,apply,validate});
})();

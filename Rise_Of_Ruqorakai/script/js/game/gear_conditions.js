/* Pass 19: source-backed equipment durability, distinct slots and bounded condition care.
   Authority: docs/guides/combat/{Damage_and_Mitigation,Techniques_and_Conditions}.md
   Existing saves may omit durability and condition ledgers. */
window.RR_GEAR_CARE=(()=>{'use strict';
const D=()=>window.RR_DATA;
// Catalog ID is authoritative for gear. A previous unified-trading build wrote
// weapon subtypes (for example "shortsword") into inventory.category, which
// prevented those already-saved purchases from being recognized as equipment.
const weapon=i=>i?.catalogId?D().weapons.records.find(x=>x.id===i.catalogId)||null:null;
const armor=i=>i?.catalogId?D().armor.records.find(x=>x.id===i.catalogId)||null:null;
const catalog=i=>weapon(i)||armor(i);
const max=i=>catalog(i)?.durabilityMax||0;
const remaining=i=>i?.durability===undefined?max(i):i.durability;
const slot=i=>weapon(i)?'weapon':armor(i)?(armor(i).slot||'body'):null;
const equipped=(s,where)=>s.inventory.find(i=>i.equipped&&slot(i)===where);
function rating(i,kind){const r=catalog(i);if(!r||!i||remaining(i)<=0)return 0;const base=Math.max(0,kind==='magical'?(r.magicWard||0):(r.physicalAbsorb||0));return Math.max(0,base-(remaining(i)*2<max(i)?1:0));}
function protection(s,{magical=false,front=true}={}){
 const kind=magical?'magical':'physical',body=equipped(s,'body'),shield=front?equipped(s,'shield'):null;
 return {body,shield,bodyValue:rating(body,kind),shieldValue:rating(shield,kind),value:Math.min(magical?4:5,rating(body,kind)+rating(shield,kind))};
}
function absorb(s,raw,{magical=false,front=true,extra=0}={}){
 const gear=protection(s,{magical,front});let ward=0;
 if(raw>0&&s.flags?.fieldWard){ward=Math.max(0,Math.min(raw,s.flags.fieldWard.impact||0));delete s.flags.fieldWard;}
 const base=Math.max(0,raw-ward),used=Math.min(base,gear.value+Math.max(0,extra)),damage=raw>0?Math.max(1,base-used):0;
 // Only one actually protective piece wears per beat, only after absorbing >=2.
 let worn=null;if(Math.min(base,gear.value)>=2){const candidates=[gear.body,gear.shield].filter(i=>rating(i,magical?'magical':'physical')>0);const piece=candidates[0];if(piece&&remaining(piece)>0){piece.durability=remaining(piece)-1;worn={instanceId:piece.instanceId,name:piece.name,remaining:piece.durability};}}
 return {damage,absorbed:raw-damage,raw,ward,armor:gear.value,wear:worn};
}
const CONDITION_IDS=new Set(['bleeding','poisoned','burning','frozen','shocked','stunned','silenced','blinded','weakened','cursed','hexed','charmed','frightened','confused','paralyzed','petrified','exhausted','diseased','corrupted','possessed','bound','restrained','regenerating','protected','blessed','concealed','vulnerable','resistant','slowed','offbalance','sundered','unbound','revealed']);
function get(s,id){return (s.conditions||[]).find(c=>(typeof c==='string'?c:c.id)===id)||null;}
function severity(s,id){const c=get(s,id);return typeof c==='string'?1:Math.max(0,c?.severity||0);}
function add(s,id,source,sev=1,beats=1){if(!CONDITION_IDS.has(id)||!source||!Number.isInteger(sev)||sev<1||sev>3)return false;s.conditions??=[];
 const old=get(s,id);if(typeof old==='string'){s.conditions=s.conditions.filter(x=>x!==old);}
 const prev=typeof old==='string'?1:old?.severity||0,prevSrc=typeof old==='string'?'legacy':old?.source||'';
 const next={id,severity:Math.min(3,prev+(old&&prevSrc!==source?sev:old?0:sev)),source,remainingBeats:Math.max(1,Math.min(12,beats)),sourceStatus:'NEW_GAME_MECHANIC_FROM_CONDITION_CATALOGUE'};
 if(old&&typeof old==='object')Object.assign(old,next);else s.conditions.push(next);return next;}
function reduce(s,id,n=1){const c=get(s,id);if(!c)return false;if(typeof c==='string')s.conditions=s.conditions.filter(x=>x!==c);else{c.severity=Math.max(0,c.severity-n);if(c.severity===0)s.conditions=s.conditions.filter(x=>x!==c);}return true;}
function recoverShelter(s){const removed=[];
 // A bounded slowing effect permits waiting out its remaining beats in safety.
 // Bleeding, poison, curses and other effects keep their authored care routes.
 s.conditions=(s.conditions||[]).filter(c=>{if(typeof c==='object'&&c.id==='slowed'&&Number.isInteger(c.remainingBeats)){removed.push(c.id);return false;}return true;});
 return removed;
}
function endBeat(s){let damage=severity(s,'bleeding')+severity(s,'burning');let entries=[];
 if(damage){s.resources.vitality=Math.max(0,s.resources.vitality-damage);entries.push(`Bleeding/burning: ${damage} end-beat Vitality`);}
 for(const c of s.conditions||[]){if(typeof c!=='object'||!Number.isInteger(c.remainingBeats))continue;c.remainingBeats=Math.max(0,c.remainingBeats-1);}
 s.conditions=(s.conditions||[]).filter(c=>typeof c==='string'||!Number.isInteger(c.remainingBeats)||c.remainingBeats>0);
 return entries;
}
const careMap={bleeding:{method:'bandage',facet:'reason',skill:'care',pressure:6},burning:{method:'douse',facet:'awareness',skill:'care',pressure:5},frozen:{method:'warm and dry',facet:'reason',skill:'care',pressure:5},offbalance:{method:'steady stance',facet:'finesse',skill:'footwork',pressure:5},restrained:{method:'loosen restraint',facet:'finesse',skill:'fieldcraft',pressure:6}};
function canCare(s,id){const spec=careMap[id];if(!spec||!severity(s,id))return 'No appropriate active condition.';if(s.battle)return 'Use a safe setting, not an active exchange.';
 if(!['market','sanctuary','cave'].includes(s.location?.zone))return 'Condition care needs a sheltered or safely accessible site.';
 if(id==='burning'&&s.location.zone!=='cave'&&s.location.zone!=='sanctuary')return 'A mapped water source or shelter is required.';
 const key=[s.location.settlementId,s.year,s.day,id].join(':');if(s.conditionCare?.[key])return 'This treatment attempt is already resolved today.';
 if(s.resources.breath<1)return 'One Breath is needed for careful treatment.';return null;}
function care(s,id,R){const err=canCare(s,id);if(err)return {error:err};const spec=careMap[id],key=[s.location.settlementId,s.year,s.day,id].join(':');s.conditionCare??={};s.resources.breath-=1;
 const check=R.effort(s,{facet:spec.facet,skill:spec.skill,pressure:spec.pressure,sceneId:'care:'+key});const before=severity(s,id);if(check.success)reduce(s,id,1);
 const record={id,siteId:s.location.settlementId,year:s.year,day:s.day,current:check.current,margin:check.margin,success:check.success,before,after:severity(s,id),method:spec.method};s.conditionCare[key]=record;return {check,record};}
function repairQuote(s,i){if(!i||!catalog(i)||!max(i))return {allowed:false,reason:'This item has no documented repair profile.'};if(s.battle)return {allowed:false,reason:'No repair during a confrontation.'};if(!['market','sanctuary'].includes(s.location?.zone))return {allowed:false,reason:'Repair requires a settled workshop or shelter.'};
 if(remaining(i)>=max(i))return {allowed:false,reason:'Already in full condition.'};
 const ward=catalog(i).magicWard||0,fee=2+Math.min(2,ward);return {allowed:s.copper>=fee,fee,reason:s.copper>=fee?'Paid local maintenance, restores up to 2 durability. Price is proposed gameplay data.':`Need ${fee} Tzorbania for a qualified repairer.`};}
function repair(s,instanceId){const i=s.inventory.find(x=>x.instanceId===instanceId),q=repairQuote(s,i);if(!q.allowed)return false;s.copper-=q.fee;i.durability=Math.min(max(i),remaining(i)+2);return {name:i.name,fee:q.fee,after:i.durability,maximum:max(i)};}
function validate(s){if(!Array.isArray(s.inventory))return null;
 for(const i of s.inventory){if(!i||!catalog(i))continue;const m=max(i);if(i.durability!==undefined&&(!Number.isInteger(i.durability)||i.durability<0||!m||i.durability>m))return 'Equipment durability record is invalid.';}
 const used=new Set();for(const i of s.inventory){if(i.equipped&&slot(i)){const k=slot(i);if(used.has(k))return 'Two items occupy the same equipment slot.';used.add(k);}}
 if(s.conditions!==undefined){if(!Array.isArray(s.conditions)||s.conditions.length>33)return 'Condition list is invalid.';for(const c of s.conditions){if(typeof c==='string'){if(!CONDITION_IDS.has(c))return 'Unknown condition.';continue;}if(!c||!CONDITION_IDS.has(c.id)||!Number.isInteger(c.severity)||c.severity<1||c.severity>3||typeof c.source!=='string'||!c.source||c.source.length>180||(c.remainingBeats!==undefined&&(!Number.isInteger(c.remainingBeats)||c.remainingBeats<1||c.remainingBeats>12)))return 'Condition entry is invalid.';}}
 if(s.conditionCare!==undefined){if(!s.conditionCare||typeof s.conditionCare!=='object'||Array.isArray(s.conditionCare)||Object.keys(s.conditionCare).length>5000)return 'Condition care ledger is invalid.';for(const [key,x] of Object.entries(s.conditionCare)){if(!x||!careMap[x.id]||key!==[x.siteId,x.year,x.day,x.id].join(':')||!D().sheet_world.settlements.some(y=>y.id===x.siteId)||!Number.isInteger(x.current)||x.current<-2||x.current>2||!Number.isInteger(x.margin)||x.margin<-50||x.margin>50||!Number.isInteger(x.before)||x.before<1||x.before>3||!Number.isInteger(x.after)||x.after<0||x.after>3||typeof x.success!=='boolean')return 'Condition care ledger entry is invalid.';}}
 return null;}
return Object.freeze({catalog,max,remaining,slot,equipped,rating,protection,absorb,get,severity,add,reduce,recoverShelter,endBeat,careMap,canCare,care,repairQuote,repair,validate});})();

/* Pass 14 · Scheduled public transit from the 2026-11-21 proposed transportation revision.
 * These routes, costs and destinations are authored gameplay proposals, NOT surveyed geography.
 * Uses the 21-hour / 240-day civic clock. Portals are intentionally never sold to the public.
 */
window.RR_TRAVEL=(()=>{'use strict';
const C=window.RR_TRANSPORT_CATALOG,D=window.RR_DATA;
if(!C)return {plan:()=>({allowed:false,reason:'Transit data unavailable in the isolated legacy test harness.'}),validateSave:()=>null,migrate:s=>s,coins:n=>n+' Tzorbania',timestamp:s=>((s.year-213)*365+s.day-1)*1260,formatClock:()=> 'unscheduled'}; // Legacy QA harnesses load travel.js without the optional transit catalogue.
const DAY=1260,YEAR_DAYS=240,CLOCK='classical-21h-240d-v1';
const NODES=new Map(C.nodes.map(n=>[n.id,n])),SERVICES=new Map(C.services.map(s=>[s.id,s]));
const GRAPH=new Map(C.nodes.map(n=>[n.id,[]]));
for(const s of C.services){if(!GRAPH.has(s.fromId)||!GRAPH.has(s.toId))throw Error('Unmapped transit endpoint '+s.id);for(const [from,to] of [[s.fromId,s.toId],[s.toId,s.fromId]])GRAPH.get(from).push({service:s,to});}
if(GRAPH.size!==189||SERVICES.size!==C.services.length)throw Error('Transport source count mismatch.');
const digits=C.fareDenominations,icons=['🟠','🟤','⚪','🟢','🟡','🔷'];
function coins(n){n=Number(n);if(!Number.isSafeInteger(n)||n<0)return 'Invalid fare';const out=[];for(let k=0;k<digits.length;k++){const d=k===digits.length-1?n%Infinity:n%10;if(d)out.push(`${d} ${icons[k]} ${digits[k]}`);n=Math.floor(n/10);}return out.reverse().join(', ')||'0 🟠 Tzorbania';}
function timestamp(s){return ((s.year-213)*YEAR_DAYS+(s.day-1))*DAY+(s.clockMinutes||0);}
function fromTimestamp(t){const n=Math.floor(t/DAY),within=((t%DAY)+DAY)%DAY;return {year:213+Math.floor(n/YEAR_DAYS),day:n%YEAR_DAYS+1,clockMinutes:within};}
function formatClock(t){const dt=fromTimestamp(t);return `${dt.year} CE · Day ${dt.day} · ${String(Math.floor(dt.clockMinutes/60)).padStart(2,'0')}:${String(dt.clockMinutes%60).padStart(2,'0')}`;}
function parseSlot(s){const x=s.split(':').map(Number);return x[0]*60+x[1];}
function departure(s,earliest){const slots=s.departuresAtBothEndsLocal.map(parseSlot).sort((a,b)=>a-b);const start=Math.floor(earliest/DAY);for(let i=0;i<8;i++){const day=start+i,weekday=((day%6)+6)%6+1;if(!s.operatingWeekdays.includes(weekday))continue;for(const slot of slots){const candidate=day*DAY+slot;if(candidate>=earliest)return candidate;}}return null;}
function validPublic(e){return e.mode!=='portal'&&e.accessPolicy!=='high_ranking_official_authorization_required';}
function plan(state,destinationId,strategy='fastest'){
 if(!state||state.year>=276)return {allowed:false,reason:'Belavadós is no longer a living destination after the 276 CE destruction.'};
 if(state.battle)return {allowed:false,reason:'Leave the active encounter before travelling.'};
 const from=state.location?.settlementId,to=destinationId;if(!NODES.has(from)||!NODES.has(to))return {allowed:false,reason:'This endpoint is not in the modeled transit network.'};
 if(from===to)return {allowed:false,reason:'You are already at this settlement.'};
 const [objective,requestedMode='']=String(strategy||'fastest').split(':');
 const byFare=objective==='cheapest',modeRequired=requestedMode&&C.modes[requestedMode]?requestedMode:'';
 if(requestedMode&&(!modeRequired||modeRequired==='portal'))return {allowed:false,reason:'That is not an available public transit mode.'};
 // Keep one best label for each (settlement, required-mode-seen) state. This lets
 // a player request a skyship, submarine or other public service without
 // accidentally discarding a valid multi-leg itinerary before it reaches it.
 const key=(id,seen)=>`${id}|${seen?'1':'0'}`,startSeen=!modeRequired,startKey=key(from,startSeen);
 const initial=timestamp(state),dist=new Map([[startKey,{id:from,seen:startSeen,cost:0,time:initial,legs:[]}]]),todo=new Set([startKey]);
 let count=0;
 while(todo.size&&count++<NODES.size*10){let atKey=null,best=null;
  for(const candidate of todo){const entry=dist.get(candidate);if(!best||(byFare?(entry.cost<best.cost||entry.cost===best.cost&&entry.time<best.time):(entry.time<best.time||entry.time===best.time&&entry.cost<best.cost))){atKey=candidate;best=entry;}}
  todo.delete(atKey);if(best.id===to&&best.seen)break;
  for(const {service:s,to:next} of GRAPH.get(best.id)){
   if(!validPublic(s))continue;const depart=departure(s,best.time);if(depart===null)continue;
   const arrival=depart+s.journeyMinutes,fee=Number(s.fareMinorUnits),score=best.cost+fee;
   if(fromTimestamp(arrival).year>=276)continue;
   const seen=best.seen||s.mode===modeRequired,nextKey=key(next,seen),old=dist.get(nextKey),better=!old||(byFare?(score<old.cost||score===old.cost&&arrival<old.time):(arrival<old.time||arrival===old.time&&score<old.cost));
   if(better){dist.set(nextKey,{id:next,seen,cost:score,time:arrival,legs:[...best.legs,{id:s.id,mode:s.mode,fromId:best.id,toId:next,depart,arrive:arrival,fare:fee,travelMinutes:s.journeyMinutes,straightLineKm:s.straightLineKm,poweredBy:s.poweredBy}]});todo.add(nextKey);}
  }
 }
 const value=dist.get(key(to,true));if(!value)return {allowed:false,reason:modeRequired?`No scheduled public itinerary using ${C.modes[modeRequired].name} connects these stops before the 276 CE cutoff.`:'No scheduled public route connects the selected stops before the 276 CE cutoff.'};
 return {allowed:true,fromId:from,toId:to,strategy:modeRequired?`${byFare?'cheapest':'fastest'}:${modeRequired}`:byFare?'cheapest':'fastest',requiredMode:modeRequired||null,fare:value.cost,depart:value.legs[0].depart,arrive:value.time,elapsedMinutes:value.time-initial,transfers:value.legs.length-1,legs:value.legs,affordable:state.copper>=value.cost,sourceStatus:'ESTIMATED_FROM_UNSURVEYED_PROPOSAL'};
}
function apply(state,route){if(!route||!route.allowed)throw Error('No supported itinerary.');const live=plan(state,route.toId,route.strategy);if(!live.allowed||live.fare!==route.fare||live.legs.map(x=>x.id).join('|')!==route.legs.map(x=>x.id).join('|'))throw Error('Transit schedule or price changed; recheck the itinerary.');if(state.copper<live.fare)throw Error('Insufficient Tzorbania. Earn a station wage or choose a cheaper route.');if(state.year>=276||state.battle)throw Error('Cannot board while in battle or after destruction.');const before={year:state.year,day:state.day,clockMinutes:state.clockMinutes||0},after=fromTimestamp(live.arrive);if(after.year>=276)throw Error('The route crosses the fixed 276 CE ending.');
 const crossing=state.crossingCasts?.[state.location.settlementId];if(crossing?.success&&!crossing.consumed)crossing.expired=true;state.copper-=live.fare;state.year=after.year;state.day=after.day;state.clockMinutes=after.clockMinutes;const node=NODES.get(live.toId);state.location={provinceId:node.provinceId,settlementId:node.id,zone:'market'};state.scene={};for(const k of ['fieldWard','fieldDefense','fieldPrep','fieldHazardWard'])delete state.flags[k];state.resources.breath=Math.max(0,state.resources.breath-1);state.transportHistory??=[];state.transportHistory.push({arrivalBiome:window.RR_BIOMES?.get(live.toId)?.biome||null,id:'journey-'+(state.revision+1),fromId:live.fromId,toId:live.toId,serviceIds:live.legs.map(x=>x.id),fareMinor:live.fare,before,after,sourceStatus:'PROPOSED_ROUTE_NOT_HISTORICALLY_ATTESTED'});return live;
}
// Optional ordinary labor to fund a non-privileged ticket. This is NEW GAMEPLAY FICTION, not historical canon.
function courierShift(s){if(s.battle||s.year>=276||!['market','sanctuary'].includes(s.location.zone))throw Error('Station work is only available safely in a settlement.');const end=timestamp(s)+420,next=fromTimestamp(end);if(next.year>=276)throw Error('There is not enough time before the 276 CE ending.');s.copper+=250;s.year=next.year;s.day=next.day;s.clockMinutes=next.clockMinutes;s.transportShifts=(s.transportShifts||0)+1;return 250;}
function migrate(s){if(!s||s.calendarVersion===CLOCK)return s;if(!Number.isInteger(s.day)||s.day<1||s.day>365)return s;const formerDay=s.day;s.calendarMigration={source:'PRE_PASS_14_365_DAY_PROTOTYPE',priorYear:s.year,priorDay:formerDay,method:'Map old day proportionally onto 240-day civic year, preserve CE year and historical event entries.'};s.day=Math.min(YEAR_DAYS,1+Math.round((formerDay-1)*(YEAR_DAYS-1)/364));s.clockMinutes=0;s.calendarVersion=CLOCK;s.transportHistory??=[];return s;}
function validateSave(s){
 if(s.calendarVersion===undefined)return null;
 if(s.calendarVersion!==CLOCK)return 'Unknown transport calendar version.';
 if(!Number.isInteger(s.clockMinutes)||s.clockMinutes<0||s.clockMinutes>=DAY)return 'Travel clock is outside the 21-hour civic day.';
 if(!Array.isArray(s.transportHistory)||s.transportHistory.length>15000)return 'Travel history must be an array.';
 const seen=new Set();
 for(const r of s.transportHistory){
  if(!r||!NODES.has(r.fromId)||!NODES.has(r.toId)||typeof r.id!=='string'||seen.has(r.id)||!Array.isArray(r.serviceIds)||r.serviceIds.length<1||r.serviceIds.length>189||!Number.isSafeInteger(r.fareMinor)||r.fareMinor<0)return 'Transit history contains a duplicate or invalid itinerary.';
  if(r.arrivalBiome!==undefined&&r.arrivalBiome!==null&&r.arrivalBiome!==window.RR_BIOMES?.get(r.toId)?.biome)return 'Travel history has an inconsistent biome annotation.';
  seen.add(r.id);let at=r.fromId,fee=0;
  if(!r.before||!r.after||![r.before,r.after].every(v=>Number.isInteger(v.year)&&Number.isInteger(v.day)&&v.day>=1&&v.day<=YEAR_DAYS&&Number.isInteger(v.clockMinutes)&&v.clockMinutes>=0&&v.clockMinutes<DAY))return 'Transit history has an invalid clock.';
  let t=timestamp(r.before);
  for(const id of r.serviceIds){
   const leg=SERVICES.get(id);if(!leg||!validPublic(leg))return 'Travel history contains a restricted or unrecognized service.';
   if(leg.fromId===at)at=leg.toId;else if(leg.toId===at)at=leg.fromId;else return 'Travel history contains a disconnected connection.';
   const dep=departure(leg,t);if(dep===null)return 'Travel history contains a missing departure.';
   t=dep+leg.journeyMinutes;fee+=Number(leg.fareMinorUnits);
  }
  if(at!==r.toId||fee!==r.fareMinor)return 'Travel history destination or fare does not match source services.';
  const end=fromTimestamp(t);
  if(end.year!==r.after.year||end.day!==r.after.day||end.clockMinutes!==r.after.clockMinutes)return 'Travel history arrival timestamp does not follow the published timetable.';
 }
 if(s.transportShifts!==undefined&&(!Number.isSafeInteger(s.transportShifts)||s.transportShifts<0))return 'Transit shift count is invalid.';
 return null;
}
return {DAY,YEAR_DAYS,NODES,SERVICES,GRAPH,coins,timestamp,fromTimestamp,formatClock,plan,apply,courierShift,migrate,validateSave};
})();

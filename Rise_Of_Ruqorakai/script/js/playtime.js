/* Pass 13 local playtest evidence counter. No account, telemetry server or upload.
 * Real user-time and distinct actions are tracked separately from projected goals.
 * Idle intervals > 2 minutes and hidden/tab-away time are excluded. This is an
 * instrumentation estimate until representative playtests validate it.
 */
window.RR_PLAYTIME=(()=>{'use strict';
 const TARGETS=window.RR_PLAYTIME_TARGETS;
 let last=performance.now(),lastActivity=performance.now(),lastSave=last;
 const blank=()=>({engagedMs:0,actions:0,uniqueActions:{},sceneVisits:0,travelActions:0,questActions:0,combatActions:0,schoolPracticeActions:0,choiceActions:0,measurement:'local-observed-active-time-not-full-playtest'});
 const visible=()=>document.visibilityState==='visible'&&!!document.getElementById('game-screen')&&!document.getElementById('game-screen').hidden;
 function resetClock(){last=lastSave=lastActivity=performance.now();}
 function validate(s){if(s===undefined)return null;if(!s||typeof s!=='object'||Array.isArray(s)||s.measurement!=='local-observed-active-time-not-full-playtest')return 'The playtime record has an invalid version.';
  if(['engagedMs','actions','sceneVisits','travelActions','questActions','combatActions','schoolPracticeActions','choiceActions'].some(k=>!Number.isSafeInteger(s[k])||s[k]<0))return 'The playtime counters are invalid.';
  if(!s.uniqueActions||typeof s.uniqueActions!=='object'||Array.isArray(s.uniqueActions)||Object.entries(s.uniqueActions).length>8000||Object.entries(s.uniqueActions).some(([k,v])=>k.length>240||v!==true))return 'The playtime unique-action ledger is invalid.';return null;
 }
 function tick(s,now=performance.now()){
  if(now<last){last=now;return false;}
  const delta=Math.max(0,Math.min(now-last,15000));last=now;
  if(!s||!visible()||now-lastActivity>120000||s.gameOver)return false;
  s.playtime??=blank();s.playtime.engagedMs+=Math.floor(delta);return delta>0;
 }
 function note(s,id){tick(s);s.playtime??=blank();const p=s.playtime;p.actions++;
  const kind=String(id||'action').slice(0,230);
  if(!p.uniqueActions[kind]&&Object.keys(p.uniqueActions).length<7500){p.uniqueActions[kind]=true;p.sceneVisits++;}
  if(/travel|journey|walk|route/i.test(kind))p.travelActions++;
  if(/quest|operation|dominion|encounter/i.test(kind))p.questActions++;
  if(/combat|battle/i.test(kind))p.combatActions++;
  if(/practicum|school|spell:learn/i.test(kind))p.schoolPracticeActions++;
  if(/choice|decide|pledge|answer/i.test(kind))p.choiceActions++;
  lastActivity=performance.now();
 }
 function format(ms){const sec=Math.floor(ms/1000),h=Math.floor(sec/3600),m=Math.floor(sec%3600/60);return h?`${h}h ${m}m`:`${m}m ${sec%60}s`;}
 function render(s,host){if(!host)return;let el=host.querySelector('#rr-playtime-block');if(!el){el=document.createElement('section');el.id='rr-playtime-block';el.className='sheet-block';host.insertBefore(el,host.firstChild);}
 const p=s?.playtime||blank(),h=document.createElement('h3');h.textContent='Local Playtest Time & Content Evidence';const text=document.createElement('p');text.textContent=`Observed engaged play: ${format(p.engagedMs)} · committed actions ${p.actions} · tracked distinct action IDs ${Object.keys(p.uniqueActions).length} · travel ${p.travelActions} · faction/quest ${p.questActions} · combat ${p.combatActions} · school practice ${p.schoolPracticeActions}. Hidden or idle time is not counted.`;
 const targets=document.createElement('p');targets.className='help';targets.textContent=`DESIGN TARGETS ONLY — main ${TARGETS.mainStoryHours.join('–')}h, main plus factions ${TARGETS.mainPlusFactionsAndSideQuestsHours.join('–')}h, single-run completionist ${TARGETS.singlePlaythroughCompletionistHours.join('–')}h, multiple runs 275–400+h. These are not achieved or playtested durations.`;
 el.replaceChildren(h,text,targets);
 }
 for(const type of ['pointerdown','keydown','touchstart','wheel'])document.addEventListener(type,()=>{lastActivity=performance.now();},{passive:true});
 document.addEventListener('visibilitychange',()=>{last=performance.now();if(!document.hidden)lastActivity=last;});
 setInterval(()=>{try{const s=window.RR_BRIDGE?.state;if(s&&tick(s)){window.RR_BRIDGE.persistTelemetry?.();}}catch(err){console.warn('Playtime counter skipped:',err);}},15000);
 return {blank,resetClock,validate,tick,note,format,render};
})();

/* Pass 23: indexed settlement engine model. Not campaign transport, fixed history or a real-world engine.
   Totoafi is the exclusive actual energy source to all engines/Thundercoil; Dothwebia is separate coupling medium.
   Source: Totoafi_Thundercoil_Engineering.md and Transport_Travel_Rules.md. */
(()=>{'use strict';
 const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const container=document.createElement('section');container.id='rr23-engine';container.className='card';container.style.cssText='max-width:1450px;margin:20px auto;padding:19px;background:#192d34;color:#f3f5ed;border:1px solid #78bec2;border-radius:12px';
 container.innerHTML=`<h2>Engine dispatch workshop · indexed provincial model</h2><p>Plan one theoretical engine pulse using a real settlement indexed in this province. Totoafi fuel and Dothwebia coupling are tracked independently. This is a <strong>standalone study simulation</strong>, not transport booked in the campaign and not an attested engine at that site. No sunlight is assumed.</p><div class="row"><label>Indexed settlement <select id="rr23-site"></select></label><label>Engine study <select id="rr23-mode"><option value="rail">Rail motor</option><option value="skyship">Skyship lift</option><option value="steamship">Vessel drive</option><option value="thundercoil">Thundercoil actuator</option></select></label><label>Totoafi charge budget <input id="rr23-fuel" type="number" min="0" max="10000" step="1" value="12"></label><label>Dothwebia coupling throughput <input id="rr23-couple" type="number" min="0" max="10000" step="1" value="8"></label><label>Pulse demand (CU) <input id="rr23-demand" type="number" min="1" max="10000" step="1" value="3"></label></div><p id="rr23-quote" role="status"></p><button id="rr23-commit" type="button">Commit one theoretical dispatch</button><div id="rr23-history" aria-live="polite"></div><p class="muted">Fictional Charge Units. A pulse consumes Totoafi; service throughput restricts power transfer, not a second fuel. Neither personal Aether nor Focus is engine fuel. Separate journal, no character XP or map travel. Derived from local indexed settlement IDs; mode and load assumptions are proposed gameplay models.</p>`;
 (document.querySelector('footer')||document.body).before(container);
 const el=id=>document.getElementById(id),loadkey='rr23:engine:'+location.pathname.split('/').pop();let store={v:23,records:{}};
 try{const old=JSON.parse(localStorage.getItem(loadkey)||'null');if(old?.v===23&&old.records&&typeof old.records==='object'&&!Array.isArray(old.records)&&Object.keys(old.records).length<1000)store=old;}catch{}
 function records(){try{return core?.settlements||[];}catch{return [];}}
 function num(id){const n=Number(el(id).value);return Number.isSafeInteger(n)&&n>=0&&n<=10000?n:null;}
 function key(){return [el('rr23-site').value,el('rr23-mode').value].join('::');}
 function preview(){const selected=records().find(x=>x.id===el('rr23-site').value),fuel=num('rr23-fuel'),coupling=num('rr23-couple'),demand=num('rr23-demand'),valid=!!selected&&fuel!==null&&coupling!==null&&demand!==null&&demand>=1;
  const cap=valid?Math.min(fuel,coupling):0,okay=valid&&demand<=cap,done=!!store.records[key()];
  el('rr23-commit').disabled=!okay||done;
  el('rr23-quote').textContent=!valid?'Choose an actual indexed settlement and whole CU values (0–10,000; demand at least one).':`Theoretical usable pulse: ${cap} CU (Totoafi ${fuel}, Dothwebia throughput ${coupling}). ${demand} CU ${okay?'can be dispatched once, leaving '+(fuel-demand)+' Totoafi CU':'exceeds a constrained budget'}. ${done?'This site and mode have a committed model already.':''}`;
  el('rr23-history').innerHTML='<strong>Locally committed engine models: '+Object.keys(store.records).length+'</strong><ol>'+Object.values(store.records).slice(-9).reverse().map(x=>`<li>${E(x.settlementName)} · ${E(x.mode)}: consumed ${x.demand} Totoafi CU, remaining ${x.remaining} CU; coupling capacity ${x.coupling} CU · source indexed, simulation only</li>`).join('')+'</ol>';
 }
 function commit(){const selected=records().find(x=>x.id===el('rr23-site').value),fuel=num('rr23-fuel'),coupling=num('rr23-couple'),demand=num('rr23-demand'),k=key();if(!selected||fuel===null||coupling===null||demand===null||demand<1||demand>Math.min(fuel,coupling)||store.records[k])return false;
  const entry={settlementId:selected.id,settlementName:selected.name||selected.id,mode:el('rr23-mode').value,demand,remaining:fuel-demand,coupling,fuelBefore:fuel,sourceStatus:'PROPOSED_STANDALONE_ENGINE_STUDY_NOT_CAMPAIGN'};
  store.records[k]=entry;try{localStorage.setItem(loadkey,JSON.stringify(store));}catch{}preview();return true;
 }
 function populate(){const options=records().map(s=>`<option value="${E(s.id)}">${E(s.name||s.id)}</option>`);el('rr23-site').innerHTML=options.join('');preview();}
 for(const id of ['rr23-site','rr23-mode','rr23-fuel','rr23-couple','rr23-demand'])el(id).addEventListener('input',preview);
 el('rr23-commit').addEventListener('click',commit);
 Promise.resolve(typeof ready==='object'?ready:null).then(populate).catch(()=>{el('rr23-quote').textContent='The source archive could not be decoded.';});
 window.RR_PROVINCE_ENGINE23=Object.freeze({commit,preview,records:()=>Object.values(store.records)});
})();
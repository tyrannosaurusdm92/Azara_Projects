/* Pass 24: a playable two-site civic response drill for all 28 local dossiers.
   Works only with indexed settlement, location and optional NPC records; geometry and
   historical rescue claims are NOT inferred. No campaign reward or dice alteration. */
(()=>{'use strict';
 const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const panel=document.createElement('section');panel.id='rr24-response';panel.className='card';panel.style.cssText='max-width:1450px;margin:24px auto;background:#142c3f;color:#f3ede2;border:1px solid #78bbc1';
 panel.innerHTML='<h2>Provincial response &amp; witness routing · source-indexed study</h2><p>Plan a bounded <strong>two-site</strong> relief, archive-protection, or negotiated shelter response. Every settlement, stop and witness comes from this province’s decoded data. This is an independent simulated decision, <strong>not an actual map journey or campaign quest completion</strong>.</p><div class="row"><label class="control">Indexed settlement<select id="rr24-site"></select></label><label class="control">Response strategy<select id="rr24-mode"><option value="relief">Relief — Awareness / Fieldcraft</option><option value="archives">Archive protection — Reason / Inquiry</option><option value="consent">Consent-first shelter — Presence / Negotiation</option></select></label><label class="control">Origin record<select id="rr24-from"></select></label><label class="control">Destination record<select id="rr24-to"></select></label><label class="control">Indexed witness (optional)<select id="rr24-witness"></select></label></div><p id="rr24-preview" aria-live="polite"></p><button type="button" id="rr24-commit">Commit one response check · Current</button><div id="rr24-ledger" aria-live="polite"></div><p class="muted">The source lists place and NPC identities, not verified road adjacency, consent, or attendance. A proposed witness is never assumed to agree or know private actions. One deterministic 12-token Current draw per unique settlement/strategy; old outcomes cannot be rerolled. No campaign XP, currency, trust, alignment or unique quest rewards.</p>';
 (document.querySelector('footer')||document.body).before(panel);
 const el=id=>document.getElementById(id),key='rr24:response:'+location.pathname.split('/').pop();
 let store={version:24,seed:'',deck:null,entries:{}};
 try{const old=JSON.parse(localStorage.getItem(key)||'null');if(old?.version===24&&old.entries&&typeof old.entries==='object'&&!Array.isArray(old.entries)&&Object.keys(old.entries).length<400)store=old;}catch{}
 if(!store.seed){try{store.seed=Array.from(crypto.getRandomValues(new Uint8Array(12))).map(x=>x.toString(16).padStart(2,'0')).join('');}catch{store.seed=String(Date.now())+String(Math.random());}}
 const tokens=[-2,-2,-1,-1,-1,0,0,0,1,1,1,2];
 function save(){try{localStorage.setItem(key,JSON.stringify(store));}catch{}}
 function draw(){if(!store.deck||store.deck.cursor>=12){let h=2166136261,n=(store.deck?.number??-1)+1;for(const c of store.seed+'|'+n){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}const order=tokens.slice();for(let i=11;i>0;i--){h^=h<<13;h^=h>>>17;h^=h<<5;const j=(h>>>0)%(i+1);[order[i],order[j]]=[order[j],order[i]];}store.deck={number:n,order,cursor:0};}return store.deck.order[store.deck.cursor++];}
 const data=()=>{try{return {settlements:core?.settlements||[],locations:core?.locations||[],npcs:core?.npcs||[]};}catch{return {settlements:[],locations:[],npcs:[]};}};
 const currentSite=()=>data().settlements.find(x=>x.id===el('rr24-site').value);
 const locations=()=>data().locations.filter(x=>x.settlementId===el('rr24-site').value);
 const witnesses=()=>data().npcs.filter(x=>x.settlementId===el('rr24-site').value);
 const options=(arr,old,empty='No indexed records')=>arr.length?arr.map(x=>`<option value="${escape(x.id)}" ${x.id===old?'selected':''}>${escape(x.name||x.id)}</option>`).join(''):`<option value="">${empty}</option>`;
 function refreshSites(){const old=el('rr24-site').value;el('rr24-site').innerHTML=options(data().settlements,old,'No source settlements');refreshChoices();}
 function refreshChoices(){const a=locations(),oldFrom=el('rr24-from').value,oldTo=el('rr24-to').value,oldWitness=el('rr24-witness').value;el('rr24-from').innerHTML=options(a,oldFrom);el('rr24-to').innerHTML=options(a,oldTo);if(a.length>1&&el('rr24-to').value===el('rr24-from').value)el('rr24-to').value=a[1].id;el('rr24-witness').innerHTML='<option value="">No individual witness asserted</option>'+options(witnesses(),oldWitness,'');preview();}
 function chosen(){const s=currentSite(),a=locations(),from=a.find(x=>x.id===el('rr24-from').value),to=a.find(x=>x.id===el('rr24-to').value),w=witnesses().find(x=>x.id===el('rr24-witness').value),mode=el('rr24-mode').value,k=[s?.id,mode].join('::');return {s,from,to,w,mode,k};}
 function preview(){const {s,from,to,w,mode,k}=chosen(),good=!!s&&!!from&&!!to&&from.id!==to.id&&['relief','archives','consent'].includes(mode),done=!!store.entries[k];el('rr24-commit').disabled=!good||done;
  el('rr24-preview').textContent=!good?'Choose two distinct indexed source locations within the same settlement. A single-place settlement cannot run this drill.':`${s.name}: ${from.name} → ${to.name}; ${w?'proposed witness '+w.name+' (attendance and consent unverified)':'no claimed witness'}. Pressure 6; preparation ${w?1:0} for an indexed contact (not proof of cooperation). ${done?'Outcome already committed; no reroll.':''}`;
  const entries=Object.values(store.entries);el('rr24-ledger').innerHTML='<strong>'+entries.length+' committed local responses</strong><ol>'+entries.slice(-9).reverse().map(x=>`<li>${escape(x.siteName)} · ${escape(x.mode)} · ${escape(x.fromName)} → ${escape(x.toName)} · Current ${x.current>=0?'+':''}${x.current}, margin ${x.margin}: ${x.success?'provisional plan':'unresolved complication'} (simulation only)</li>`).join('')+'</ol>';
 }
 function commit(){const {s,from,to,w,mode,k}=chosen();if(!s||!from||!to||from.id===to.id||!['relief','archives','consent'].includes(mode)||store.entries[k])return false;
  const token=draw(),effort=3+(w?1:0),pressure=6,margin=effort+token-pressure;
  store.entries[k]={id:k,siteId:s.id,siteName:s.name,fromId:from.id,toId:to.id,fromName:from.name,toName:to.name,witnessId:w?.id||null,mode,current:token,effort,pressure,margin,success:margin>=0,sourceStatus:'INDEPENDENT_PROPOSED_CIVIC_RESPONSE_STUDY_NOT_CANON'};
  save();preview();return true;
 }
 el('rr24-site').addEventListener('change',refreshChoices);for(const id of ['rr24-mode','rr24-from','rr24-to','rr24-witness'])el(id).addEventListener('change',preview);el('rr24-commit').addEventListener('click',commit);
 Promise.resolve(typeof ready==='object'?ready:null).then(refreshSites).catch(()=>el('rr24-preview').textContent='Source archive could not be decoded.');
 window.RR_PROVINCE_RESPONSE24=Object.freeze({commit,preview,records:()=>Object.values(store.entries)});
})();

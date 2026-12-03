/* Rise of Ruqorakai · Pass 16 standalone province field notes.
   Source-derived NPC six-day schedules, bounded investigation and quest leads.
   A standalone dossier keeps its own note ledger; only the main game's
   Classical Street Maps write authoritative campaign state. */
(()=>{'use strict';
 const RISK={investigate:['Reason + Inquiry',6],interview:['Presence + Negotiation',6],contest:['Resolve + Negotiation',6],save:['Resolve + Warding',7]};
 const tokens=[-2,-2,-1,-1,-1,0,0,0,1,1,1,2];
 const key='rr-dossier-16:'+location.pathname.split('/').pop();
 let state={v:1,seed:'',attempts:{},leads:{},observations:[]};
 try{state={...state,...JSON.parse(localStorage.getItem(key)||'{}')}}catch{}
 if(!state.seed){state.seed=Array.from(crypto.getRandomValues(new Uint8Array(12))).map(x=>x.toString(16).padStart(2,'0')).join('');}
 function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{} }
 // Local deterministic deck is an independent dossier study record, not the
 // campaign's seeded Current deck; never claim a separate HTML changes a save.
 function reshuffle(){
  const number=(state.deck?.number??-1)+1;let h=2166136261;
  for(const c of state.seed+'|dossier-deck|'+number){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}
  const arr=tokens.slice();function random(max){h^=h<<13;h^=h>>>17;h^=h<<5;return(h>>>0)%max;}
  for(let i=arr.length-1;i>0;i--){const j=random(i+1);[arr[i],arr[j]]=[arr[j],arr[i]];}
  state.deck={number,cursor:0,order:arr};
 }
 function roll(){if(!state.deck||state.deck.cursor>=12)reshuffle();return state.deck.order[state.deck.cursor++];}

 const $=id=>document.getElementById(id),esc0=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const box=document.createElement('section');box.id='rr-prov-fieldwork';box.style.cssText='max-width:1450px;margin:16px auto 28px;padding:20px;border:2px solid #b58b4c;border-radius:13px;background:#162e45;color:#f0e9da';
 box.innerHTML='<h2>Provincial fieldwork &amp; six-day living world</h2><p>Use source NPC routines, follow local quest leads, and record bounded Effort/Current checks. This dossier has its own study journal; open the main game to commit actions to your character save.</p><p><a href="../../../index.html" style="color:#83e1e0">Open the playable character campaign and equipped 3D dice</a></p><div class="row"><label class="control">Day in six-day cycle <select id="rr-day">'+[1,2,3,4,5,6].map(i=>`<option>${i}</option>`).join('')+'</select></label><label class="control">Hour of 21-hour day <input id="rr-hour" type="number" min="0" max="20" value="9"></label><label class="control">Site / indexed place <select id="rr-place"></select></label><label class="control">Approach <select id="rr-approach"><option value="investigate">Investigate — Reason / Inquiry</option><option value="interview">Interview — Presence / Negotiation</option><option value="contest">Contest a claim — Resolve / Negotiation</option><option value="save">Hazard resistance — Resolve / Warding</option></select></label></div><div class="row"><button id="rr-observe" type="button">Observe who is here (no roll)</button><button id="rr-check" type="button">Attempt one documented check</button></div><div class="card" id="rr-observation" aria-live="polite"></div><h3>Local quest lead ledger</h3><div class="row"><select id="rr-quest"></select><button type="button" id="rr-accept">Record quest lead</button><button type="button" id="rr-export">Export dossier notes</button></div><p class="muted">Quest lead records are not mission completion, item purchases, or payment. Campaign quest rewards can only be earned in the main game.</p><div class="card" id="rr-field-history" aria-live="polite"></div>';
 const foot=document.querySelector('footer');foot?.parentNode.insertBefore(box,foot);
 const p=$('rr-place'),q=$('rr-quest'),n=$('rr-observation'),h=$('rr-field-history');
 function site(){return typeof selectedId==='string'?selectedId:'';}
 function records(){return typeof core==='object'&&core?core:null;}
 function refresh(){const o=records();if(!o)return;
  const local=o.locations.filter(x=>x.settlementId===site()),old=p.value;
  p.innerHTML=local.map(x=>`<option value="${esc0(x.id)}">${esc0(x.name)}</option>`).join('');if(local.some(x=>x.id===old))p.value=old;
  const qs=o.quests.filter(x=>x.settlementId===site()),qv=q.value;
  q.innerHTML=qs.map(x=>`<option value="${esc0(x.id)}">${esc0(x.title)}</option>`).join('');if(qs.some(x=>x.id===qv))q.value=qv;
  history();
 }
 function people(){const o=records(),place=p.value,day=Math.max(1,Math.min(6,Number($('rr-day').value)||1)),hour=Math.max(0,Math.min(20,Number($('rr-hour').value)||0));
 return (o.npcs||[]).filter(x=>x.settlementId===site()).map(x=>{const d=(x.schedules||[]).find(d=>d.day===day),block=(d?.blocks||[]).find(b=>b.start<=hour&&hour<b.end);return {npc:x,block};}).filter(x=>x.block?.placeId===place);
 }
 function observe(){const found=people(),place=records()?.locations.find(x=>x.id===p.value);n.innerHTML=`<h4>${esc0(place?.name||'Selected place')} · Day ${esc0($('rr-day').value)} at ${esc0($('rr-hour').value)}:00</h4><p>${found.length} scheduled people found at this hour. The schedule is a game simulation, not omniscient knowledge of their actual whereabouts.</p>`+(found.length?'<ul>'+found.slice(0,60).map(x=>`<li>${esc0(x.npc.name)} — ${esc0(x.block.activity)} · ${esc0(x.npc.job||'')}</li>`).join('')+'</ul>':'<p>No indexed person is scheduled at this location during that hour.</p>');}
 function check(){const method=$('rr-approach').value,place=p.value,who=people();if(!RISK[method]||!records()?.locations.some(x=>x.id===place&&x.settlementId===site()))return;
  if((method==='interview'||method==='contest')&&!who.length){n.textContent='No indexed witness is scheduled at this selected place and hour. Change the hour or location to locate someone first.';return;}
  const person=who[0]?.npc,k=[site(),place,method,method==='interview'||method==='contest'?person.id:''].join('::');if(state.attempts[k]){n.textContent='This source-based approach has already been resolved; repeat-click farming is disabled.';return;}
  const c=roll(),opp=method==='contest'?roll():null,pressure=RISK[method][1],prepared=Object.values(state.attempts).some(x=>x.place===place&&x.success),edge=prepared?1:0;
  // Standalone preview uses explicit baseline facet 3 + untrained skill 0.
  // The main game's actual facets/skills and deck are ALWAYS authoritative.
  const effort=3+edge,margin=effort+c-pressure,success=margin>=0&&(opp===null||effort+c>=3+opp+3);
  const entry={site:site(),place,person:person?.id||'',method,year:213,day:Number($('rr-day').value),hour:Number($('rr-hour').value),current:c,opponentCurrent:opp,effort,pressure,margin,success,sourceStatus:'INDEPENDENT_DOSSIER_STUDY_NOT_CAMPAIGN',basis:'Facet 3 and untrained skill 0 (illustrative)'};
  state.attempts[k]=entry;state.observations.push(entry);save();history();
  n.textContent=`${RISK[method][0]} · Current ${c>=0?'+':''}${c}${opp===null?'':' vs opposed Current '+opp} · margin ${margin} · ${success?'supported lead':'complication'}. No character save was modified.`;
 }
 function history(){const entries=state.observations.filter(x=>x.site===site()).slice(-15).reverse();const leads=Object.entries(state.leads).filter(([_,v])=>v.site===site());h.innerHTML='<p><strong>'+entries.length+'</strong> recent field notes and <strong>'+leads.length+'</strong> accepted local quest leads</p>'+'<ul>'+entries.map(x=>`<li>${esc0(x.method)} · ${esc0(x.place)} · Current ${esc0(x.current)} · ${x.success?'supported':'complicated'}</li>`).join('')+'</ul>'+'<ul>'+leads.map(([id,v])=>`<li>${esc0(id)} — ${esc0(v.title)} · lead recorded, not completed</li>`).join('')+'</ul>';}
 function accept(){const src=records()?.quests.find(x=>x.id===q.value&&x.settlementId===site());if(!src)return;state.leads[src.id]={site:site(),title:src.title,status:'lead-only',sourceStatus:src.sourceStatus||'prototype'};save();history();n.textContent='Quest lead recorded: '+src.title+'. Progress and rewards belong to the main game.';}
 function exportNotes(){const blob=new Blob([JSON.stringify({schema:'ruqorakai.dossier.study.v1',province:records()?.province?.id||'',records:state},null,2)],{type:'application/json'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='province_fieldnotes_'+(records()?.province?.name||'unknown').replace(/[^a-z0-9]/ig,'_')+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
 $('rr-observe').addEventListener('click',observe);$('rr-check').addEventListener('click',check);$('rr-accept').addEventListener('click',accept);$('rr-export').addEventListener('click',exportNotes);
 $('rr-day').addEventListener('change',observe);$('rr-hour').addEventListener('change',observe);
 $('settlement')?.addEventListener('change',()=>setTimeout(refresh,10));document.getElementById('site-buttons')?.addEventListener('click',()=>setTimeout(refresh,15));
 Promise.resolve(typeof ready==='object'?ready:null).then(()=>{refresh();observe()}).catch(()=>{n.textContent='Could not initialize local field records.'});
})();

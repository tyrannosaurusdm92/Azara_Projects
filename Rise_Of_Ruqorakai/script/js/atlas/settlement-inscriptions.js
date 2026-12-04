/* The Pass 32 four-era archive, reached from a real clickable location in every settlement. */
(()=>{'use strict';const root=window,local=window.RR_INSCRIPTIONS,escape=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const score=l=>/archive|record|library|codex|scriptorium|museum/i.test(l.type+' '+l.name)?0:/school|academy|guild|shrine|temple|civic|hall/i.test(l.type+' '+l.name)?1:2;
function site(w){const rooms=(w?.locations||[]).filter(l=>!window.AzaraAccess?.npcOnly(l));return rooms.sort((a,b)=>score(a)-score(b)||a.id.localeCompare(b.id))[0]||null}
function isSite(location,settlement){const world=window.FixedProvince?.world;if(!location||!world||world.settlement.id!==settlement?.id)return false;return site(world)?.id===location.id}
const dialog=document.createElement('dialog');dialog.className='rrq-inscription-dialog';dialog.setAttribute('aria-label','Four-era Aza’raan inscription archive');const content=document.createElement('div'),close=document.createElement('button');close.type='button';close.textContent='Close inscription archive';close.addEventListener('click',()=>dialog.close());dialog.append(close,content);document.body.append(dialog);
let active=null;
function game(){try{return parent!==window?parent:null}catch{return null}}
function render(){if(!active)return;const host=game(),bridge=host?.RR_BRIDGE,engine=host?.RR_INSCRIPTIONS||local,s=bridge?.state,sameSite=!!s&&s.location?.settlementId===active.settlement.id,available=sameSite&&engine.available(s);
 const archive=sameSite?engine.record(s,active.settlement.id):{},zone=sameSite?s.location.zone:'market',breath=sameSite?s.resources.breath:0,pressure=sameSite?7+(host.RR_RULES.load(s)>host.RR_RULES.pools(s.facets).load?1:0):7;
 content.innerHTML=`<div class="rr32-panel"><h2>${escape(active.location.name)}</h2><p>Four historical Aza’raan writing eras survive in this local reading encounter. The 21 sign keys give accessible English-like readings; they are not a claim that the actual Aza’raan word for TREE is English.</p>${!available?'<p class="rrq-inscription-status">Start or resume a campaign here, and finish any active combat or quest scene, to save a solution. The signs remain readable as a preview.</p>':''}${engine.roomHTML(active.settlement.id,archive,zone,breath,pressure)}</div>`;
 for(const button of content.querySelectorAll('button[data-rr32]'))button.disabled||=!available;
}
function open(location,settlement){if(!isSite(location,settlement))return false;active={location,settlement};const host=game(),bridge=host?.RR_BRIDGE,s=bridge?.state;
 if(s&&s.location?.settlementId===settlement.id&&host.RR_INSCRIPTIONS.available(s)&&!['market','archive-annex','archive-vault'].includes(s.location.zone))bridge.action('zone:market');
 render();if(!dialog.open)dialog.showModal();return true}
content.addEventListener('click',event=>{const button=event.target.closest('button[data-rr32]');if(!button||button.disabled)return;const host=game(),s=host?.RR_BRIDGE?.state;if(!s||s.location.settlementId!==active?.settlement.id)return;host.RR_INSCRIPTIONS.perform(button.dataset.rr32,button.dataset.rr32Arg);render()});
window.RRQ_SETTLEMENT_INSCRIPTIONS={isSite,site,open,close:()=>dialog.close()};
})();

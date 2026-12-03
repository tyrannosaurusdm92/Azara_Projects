/* Pass 22 — integrated offline end credits: the supplied standalone movie stays byte-identical in assets/code. */
window.RR_ENDING=(()=>{'use strict';
 const dialog=document.createElement('dialog');dialog.id='rr22-end-credits';dialog.setAttribute('aria-label','Belavadós end credits cinematic');
 dialog.innerHTML='<div class="rr22-film-controls"><strong>Rise of Ruqorakai · The Fall of Belavadós</strong><button type="button" class="btn ghost" id="rr22-film-close">Return to the Chronicle ×</button></div><iframe id="rr22-film-frame" title="The Fall of Belavadós and creator credits" allow="autoplay; fullscreen" referrerpolicy="no-referrer"></iframe>';
 document.body.append(dialog);
 const frame=dialog.querySelector('iframe');
 const closed=()=>{window.RRQ_CAMPAIGN?.closeEnding?.();frame.removeAttribute('src');if(dialog.open)dialog.close();};
 dialog.querySelector('button').addEventListener('click',closed);dialog.addEventListener('cancel',e=>{e.preventDefault();closed();});
 function open(){const s=window.RR_BRIDGE?.state;if(!s?.gameOver||s.dominion?.ending!=='belavados-276-destruction')return false;
 window.RR_RECOVERY?.buttons(dialog.querySelector('.rr22-film-controls'));if(window.RRQ_CAMPAIGN){window.RRQ_CAMPAIGN.ending(dialog.querySelector('.rr22-film-controls'));return true;}if(!dialog.open)dialog.showModal();frame.src='assets/code/Belavados_End_Credits.html';return true;}
 document.addEventListener('click',e=>{const a=e.target.closest('a[href="assets/code/Belavados_End_Credits.html"]');if(!a)return;e.preventDefault();open();});
 return Object.freeze({open,close:closed});
})();

/* Pass 15 — source-supplied 20-collection 3D dice renderer; a transparent visual
   layer over Rise's authoritative deterministic twelve-token Effort/Current deck.
   All 3D rolls and cosmetic choices are local; the physics engine never changes
   the game RNG, quest reward, combat impact, or alignment evidence. */
window.RR_DICE=(()=>{'use strict';
const COLLECTIONS=[
 ['wyrmfang','Wyrmfang'],['ironkeep','Ironkeep'],['moonspire','Moonspire'],['starveil','Starveil'],['kingshroud','Kingshroud'],['dragonheart','Dragonheart'],['fateweaver','Fateweaver'],['aetherglow','Aetherglow'],['relicforged','Relicforged'],['beasthide','Beasthide'],['velistras-veil','Velistra’s Veil'],['astraveil','Astraveil Testament'],['clockspire-oath','Clockspire Oath'],['pyrefall-heart','Pyrefall Heart'],['thalasyrs-wake','Thalasyr’s Wake'],['silvanth-hollow','Silvanth Hollow'],['karagorn-stone','Karagorn Oathstone'],['faeribbon-reverie','Faeribbon Reverie'],['solstice-alchemy','Solstice Alchemy'],['mangowisp-grove','Mangowisp Grove'],['mixed','Wanderer’s Mixed Reliquary']
].map(([slug,name])=>Object.freeze({slug,name}));
const TYPES=Object.freeze(['d4','d6','d8','d10','d12','d20','d100','all']);
const valid=slug=>typeof slug==='string'&&COLLECTIONS.some(x=>x.slug===slug);
const $=id=>document.getElementById(id),dialog=$('dice-reliquary-dialog'),frame=$('dice-reliquary-frame');
let ready=false,showAfterReady=null,pendingCurrent=null;
const choice=()=>{
 const s=window.RR_BRIDGE?.state;
 return s?.character?.sheetExtras?.diceCollection||'wyrmfang';
};
function send(command,more={}){
 if(!ready||!frame?.contentWindow)return false;
 frame.contentWindow.postMessage({channel:'rr-dice-v1',command,...more},'*');return true;
}
function equipLabel(){const slug=valid(choice())?choice():'wyrmfang';$('dice-equipped-name').textContent=COLLECTIONS.find(x=>x.slug===slug)?.name||'Wyrmfang';send('equip',{slug});return slug;}
function open(opts={}){
 if(!dialog||!frame)return;
 if(!dialog.open)dialog.showModal();
 const slug=equipLabel();
 if(Array.isArray(opts.currents)&&opts.currents.length){const ns=opts.currents;const note=`Authoritative Current draws: ${ns.map(n=>(n>=0?'+':'')+n).join(' · ')} from the twelve-token deck · d6 faces ${ns.map(n=>n+3).join(' / ')} · ${String(opts.scene||'field effort').slice(0,120)}`;
  $('dice-current-note').textContent=note;
  if(!send('rollCurrents',{slug,currents:ns}))pendingCurrent={slug,currents:ns};
 }else if(opts.current!==undefined){const n=Number(opts.current);if(Number.isInteger(n)&&n>=-2&&n<=2){
  const note=`Authoritative Current ${n>=0?'+':''}${n} from the twelve-token deck · d6 face ${n+3} · ${String(opts.scene||'field effort').slice(0,120)}`;
  $('dice-current-note').textContent=note;
  if(!send('rollCurrent',{slug,current:n}))pendingCurrent={slug,current:n};
 }}else{$('dice-current-note').textContent='Roll any die size or the full set. Free throws are visual and do not alter game state.';}
}
function showCurrent(n,scene){if(!Number.isInteger(n)||n<-2||n>2)return;open({current:n,scene});}
function showCurrents(ns,scene){if(!Array.isArray(ns)||!ns.length||ns.length>4||!ns.every(n=>Number.isInteger(n)&&n>=-2&&n<=2))return;open({currents:ns,scene});}
function renderHistory(s,host){if(!host)return;const old=host.querySelector('#rr-dice-history');old?.remove();
 const rows=Array.isArray(s?.diceHistory)?s.diceHistory:[];
 const section=document.createElement('section');section.id='rr-dice-history';section.className='data-card';
 const title=document.createElement('h3');title.textContent='Effort / Current · Recorded Draws';section.append(title);
 const intro=document.createElement('p');intro.className='small';intro.textContent='All results were drawn from Rise’s seeded twelve-token deck; the equipped 3D dice are a physical visual representation only. Free throws in the Reliquary do not add to this history.';section.append(intro);
 if(!rows.length){const p=document.createElement('p');p.textContent='No qualifying Current draws in this journey yet.';section.append(p);}else{
  const list=document.createElement('ol');list.className='event-list';for(const e of rows.slice(-12).reverse()){
   const item=document.createElement('li');item.textContent=`${e.year} CE · Day ${e.day} · Current ${e.current>=0?'+':''}${e.current} · ${e.scene}`;list.append(item);
  }section.append(list);
 }
 const button=document.createElement('button');button.type='button';button.className='btn ghost';button.textContent='Open my 3D Dice Reliquary';button.addEventListener('click',()=>open());section.append(button);host.append(section);
}
function setEquipped(slug){if(!valid(slug))return false;
 const s=window.RR_BRIDGE?.state;
 if(!s||s.gameOver)return false;
 s.character.sheetExtras??={};if(s.character.sheetExtras.diceCollection!==slug){s.character.sheetExtras.diceCollection=slug;window.RR_BRIDGE.saveSheet('diceCollection');}
 send('equip',{slug});equipLabel();return true;
}
function studioSelected(slug){setEquipped(slug);}
window.addEventListener('message',e=>{if(!frame||e.source!==frame.contentWindow||!e.data||e.data.channel!=='rr-dice-v1')return;
 if(e.data.event==='ready'){ready=true;equipLabel();if(pendingCurrent){send(pendingCurrent.currents?'rollCurrents':'rollCurrent',pendingCurrent);pendingCurrent=null;}}
 if(e.data.event==='selected'&&valid(e.data.slug))studioSelected(e.data.slug);
});
$('open-dice-reliquary')?.addEventListener('click',()=>open());
$('creator-open-dice-reliquary')?.addEventListener('click',()=>open());
$('dice-reliquary-close')?.addEventListener('click',()=>dialog.close());
dialog?.addEventListener('close',()=>{pendingCurrent=null;});
return Object.freeze({COLLECTIONS,TYPES,valid,open,showCurrent,showCurrents,setEquipped,renderHistory});
})();

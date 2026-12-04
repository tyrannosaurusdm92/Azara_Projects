'use strict';
(() => {
  const provinces = window.ATLAS_PROVINCES;
  const dialog = document.getElementById('province-dialog');
  const list = document.getElementById('settlement-links');
  let trigger = null;
  let core = null;
  // Local-file browsers often block fetch(). The same compiled module is bundled
  // as a byte-for-byte base64 copy for direct opening without a server.
  async function initCore() {
    if (!window.WebAssembly) return;
    try {
      let bytes;
      if (location.protocol === 'file:') {
        bytes = Uint8Array.from(atob(window.ATLAS_WASM_BASE64), c => c.charCodeAt(0));
      } else {
        const response = await fetch('../../script/wasm/atlas_core.wasm');
        if (!response.ok) throw Error('WASM unavailable');
        bytes = await response.arrayBuffer();
      }
      core = (await WebAssembly.instantiate(bytes)).instance.exports;
    } catch (_) { /* equivalent JS validation remains available */ }
  }
  initCore();
  function openProvince(button) {
    const number = Number(button.dataset.province);
    if (!Number.isInteger(number)) return;
    const index = core ? core.province_index(number, provinces.length) : (number >= 1 && number <= provinces.length ? number - 1 : -1);
    const p = provinces[index];
    if (!p || p.number !== number) return;
    trigger = button;
    document.getElementById('province-number').textContent = `Province ${String(p.number).padStart(2, '0')} of 28`;
    document.getElementById('province-title').textContent = p.province;
    document.getElementById('province-question').textContent = `Choose a settlement in ${p.province}.`;
    list.replaceChildren(...p.settlements.map((s,i)=>{const a=document.createElement('a');a.className='primary settlement-choice';a.href=encodeURI('../game/'+s.page.split('/').pop());a.textContent=`${i+1}. ${s.name} · ${s.type} · ${s.biome}`;return a;}));
    if (!dialog.open) dialog.showModal();
  }
  document.querySelectorAll('[data-province]').forEach(button => button.addEventListener('click', () => openProvince(button)));
  document.getElementById('cancel-dialog').addEventListener('click', () => dialog.close());
  document.getElementById('close-dialog').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => { if (trigger) trigger.focus({preventScroll:true}); });
  dialog.addEventListener('click', e => { if (e.target === dialog) { const r = dialog.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close(); } });
  const canvas = document.getElementById('map-canvas');
  const viewport = canvas.parentElement;
  const zoomIn = document.getElementById('zoom-in'), zoomOut = document.getElementById('zoom-out'), zoomReset = document.getElementById('zoom-reset');
  let zoom = 100;
  function setZoom(next) {
    const x = (viewport.scrollLeft + viewport.clientWidth/2) / canvas.offsetWidth;
    const y = (viewport.scrollTop + viewport.clientHeight/2) / canvas.offsetHeight;
    zoom = Math.max(100, Math.min(300, next));
    canvas.style.width = `${zoom}%`;
    zoomReset.textContent = `${zoom}%`;
    zoomIn.disabled = zoom === 300; zoomOut.disabled = zoom === 100;
    viewport.scrollLeft = x * canvas.offsetWidth - viewport.clientWidth/2;
    viewport.scrollTop = y * canvas.offsetHeight - viewport.clientHeight/2;
  }
  zoomIn.addEventListener('click', () => setZoom(zoom + 25));
  zoomOut.addEventListener('click', () => setZoom(zoom - 25));
  zoomReset.addEventListener('click', () => setZoom(100));
  zoomOut.disabled = true;
  const requested=Number(new URLSearchParams(location.search).get('province'));if(requested>=1&&requested<=28){const pin=document.querySelector(`[data-province="${requested}"]`);if(pin)openProvince(pin);}
  try{window.parent.postMessage({type:'rrq-world-navigation',page:'assets/atlas/atlas.html'+location.search},'*')}catch{}

})();

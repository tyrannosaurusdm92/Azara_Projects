window.RR_ACCESSIBILITY=(()=>{'use strict';
function announce(text){const node=document.getElementById('toast');if(node)node.setAttribute('aria-label',text);}
function setScale(value){const n=Math.max(90,Math.min(150,Number(value)||100));document.documentElement.style.fontSize=n+'%';try{localStorage.setItem('rr_text_scale',String(n));}catch{}return n;}
try{setScale(localStorage.getItem('rr_text_scale')||100);}catch{}return {announce,setScale};})();

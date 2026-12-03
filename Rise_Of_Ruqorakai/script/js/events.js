window.RR_EVENTS=(()=>{'use strict';
function record(state,R,id,message,details={}){return R.log(state,id,message,{...details,sourceStatus:details.sourceStatus||'NEW_GAME_DESIGN'});}
function once(state,id){return !state.events.some(e=>e.id===id);}
// Presentation is delegated to the bundled ISC-licensed canvas-confetti library.
// This adapter changes no game state and respects the library's reduced-motion option.
function celebrate(kind){if(typeof RR_CONFETTI!=='function')return;const options=kind==='focus'?{particleCount:12,spread:24,scalar:.55,colors:['#65dadd','#ffffff'],disableForReducedMotion:true}:kind==='discovery'?{particleCount:24,spread:42,colors:['#65dadd','#f4d58b'],disableForReducedMotion:true}:{particleCount:38,spread:56,colors:['#65dadd','#f4d58b','#ffffff'],disableForReducedMotion:true};try{Promise.resolve(RR_CONFETTI(options)).catch(()=>{});}catch{}}
return {record,once,celebrate};})();

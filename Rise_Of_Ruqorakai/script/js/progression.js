window.RR_PROGRESSION=(()=>{'use strict';
function training(state,R,kind,id,eventId){return R.awardPractice(state,{kind,track:id,eventId});}
function pathAbilities(state,D){return D.class_abilities.records.filter(a=>window.RR_CLASSES.abilityAvailable(state,a));}
return {training,pathAbilities};})();

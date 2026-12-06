/* Run from any directory: node script/js/game/qa__Interior_Offer_Pricing_Regression.cjs */
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync(path.join(__dirname,'../atlas/azara-interiors.js'),'utf8');
const match=source.match(/function establishedFee\(item\)\{[^}]*\}/);
assert(match,'Interior commerce exposes a single explicit-price rule');
const establishedFee=vm.runInNewContext(`${match[0]}; establishedFee`);

assert.equal(establishedFee({minorUnits:0,price:'variable fare'}),null,'An unpriced variable-fare ticket cannot silently become free');
assert.equal(establishedFee({price:'variable fare'}),null,'A variable fare without numeric metadata remains unpriced');
assert.equal(establishedFee({minorUnits:0,price:'Price unspecified'}),null,'An unspecified zero cannot be charged or recorded');
assert.equal(establishedFee({price:'free'}),0,'A visibly free offer remains available without numeric price metadata');
assert.equal(establishedFee({free:true}),0,'An explicitly free offering remains available without numeric price metadata');
assert.equal(establishedFee({minorUnits:66,price:'66 Tzorbania'}),66,'An established fare remains available');
assert.equal(establishedFee({minorUnits:'66',price:'66 Tzorbania'}),66,'Serialized whole-unit fares remain compatible');
assert.equal(establishedFee({minorUnits:-1,price:'-1 Tzorbania'}),null,'Negative fares are rejected');
assert.equal(establishedFee({minorUnits:'',price:'free'}),0,'An explicit free label takes precedence over a missing numeric field');

const serviceStart=source.indexOf('function isServiceOffer(item){'),commerceStart=source.indexOf('function commerce(item){'),offersStart=source.indexOf('\nfunction showOffers()',commerceStart);
assert(serviceStart>=0&&commerceStart>serviceStart&&offersStart>commerceStart,'Interior offer transaction and service classification exist');
let state={copper:80,revision:0,events:[],inventory:[]},transactions=0;
const messages=[];
const testWindow={parent:{RR_BRIDGE:{transact:(id,work)=>{transactions++;const draft=structuredClone(state);if(work(draft)===false)return false;draft.revision++;state=draft;return true;}}}};
const context=vm.createContext({current:{model:{family:'transport_terminal'},location:{id:'qa-terminal',name:'QA Terminal',sourceStatus:'proposal'}},
  player:{},playerState:()=>state,status:message=>messages.push(message),cue:()=>{},showOffers:()=>{},window:testWindow,Date});
vm.runInContext(`${match[0]}\n${source.slice(serviceStart,offersStart)}`,context);
assert.equal(vm.runInContext("isServiceOffer({name:'Departure register'})",context),true,'A named register is a service even without category metadata');
context.commerce({id:'passenger-ticket',name:'Passenger ticket, local',category:'ticket',price:'variable fare',minorUnits:0});
assert.equal(transactions,0,'A live attempt cannot record an unknown fare');
assert.equal(state.copper,80,'An unknown fare cannot change the wallet');
assert.match(messages.at(-1),/price for this offering is not established/i,'The live handler explains why purchase was rejected');
context.commerce({id:'departure-register',name:'Departure register',price:'free'});
assert.equal(state.copper,80,'An explicitly free service remains free');
assert.equal(state.events.length,1,'The explicitly free service can still be recorded');
assert.equal(state.inventory.length,0,'A free register request is not misrecorded as merchandise');
assert.match(state.events.at(-1).text,/Requested Departure register/,'The journal identifies the departure register as a service request');
context.commerce({id:'baggage-transfer',name:'Baggage transfer',category:'baggage',price:'2 Eucolonia',minorUnits:20});
assert.equal(state.copper,60,'A priced baggage service charges the displayed fee');
assert.equal(state.inventory.length,0,'Baggage transfer is recorded as a service, not a fake carried item');
assert.match(state.events.at(-1).text,/Requested Baggage transfer/,'The journal identifies the baggage transaction as a service request');
context.commerce({id:'fixed-ticket',name:'Passenger ticket',category:'ticket',price:'5 Tzorbania',minorUnits:5});
assert.equal(state.copper,55,'An established fare is deducted once');
assert.equal(state.events.length,3,'Each priced service is recorded once');

assert.match(source,/function commerce\(item\)[\s\S]*?let fee=establishedFee\(item\);if\(fee===null\)/,'The transaction handler enforces the price rule independently of its button');
assert.match(source,/b\.disabled=[^;]*establishedFee\(item\)===null/,'Unpriced offer buttons are disabled in the UI');
assert.match(source,/if\(establishedFee\(item\)===null\)b\.title=/,'Disabled unpriced offers explain why they cannot be purchased');
console.log('PASS: unknown transit/service prices cannot be recorded as free; explicit free labels without numeric metadata and priced offers remain available');

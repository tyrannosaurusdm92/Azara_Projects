/* Run from any directory: node script/js/game/qa__Unified_Equipment_Purchase_Regression.cjs */
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=name=>fs.readFileSync(path.join(__dirname,name),'utf8');
const frontier={innerHTML:''},document={getElementById:id=>id==='tab-frontier'?frontier:null,addEventListener(){}};
const window={};
const context=vm.createContext({window,document,console,Math,Image:class{set src(value){this.source=value;}}});
vm.runInContext(read('../game/data.js'),context,{filename:'data.js'});
const D=window.RR_DATA,site=D.sheet_world.settlements[0];let serial=0;
const state={year:213,day:1,clockMinutes:0,copper:200,revision:0,battle:null,
 location:{settlementId:site.id,provinceId:site.provinceId,zone:'market'},inventory:[],facets:{},
 resources:{breath:5},events:[],flags:{},clues:{}};
const R={id:()=>`qa-instance-${++serial}`,load:s=>s.inventory.reduce((n,i)=>n+(i.mass||0)*(i.qty||1),0),pools:()=>({load:18})};
const B={state,D,R,esc:x=>String(x??''),event:(s,id,text,details={})=>s.events.push({id,text,details}),
 toast:()=>{},showTab:()=>{},action:()=>{},render:()=>window.RR_UNIFIED?.render(),
 transact:(id,work)=>{const result=work(state);if(result===false)return false;state.revision++;B.render();return result??true;}};
window.RR_BRIDGE=B;
for(const file of ['gear_conditions.js','equipment.js','unified.js'])vm.runInContext(read(file),context,{filename:file});
const G=window.RR_GEAR_CARE,E=window.RR_EQUIPMENT,U=window.RR_UNIFIED;
assert.equal(U.selectMode('trade'),true);
const before=state.copper;
U.handleAction('buy:weapon-canal-needler');
const weapon=state.inventory.find(i=>i.catalogId==='weapon-canal-needler');
assert(weapon,'The catalog weapon was added by the merchant purchase action');
assert.equal(state.copper,before-66,'The listed catalog fare is deducted once');
assert.equal(weapon.category,'weapon','Inventory uses the equipment slot category');
assert.equal(weapon.subcategory,'shortsword','The catalog subtype remains available separately');
assert.equal(G.slot(weapon),'weapon');
assert.equal(E.equip(state,weapon.instanceId),true,'A purchased weapon equips successfully');
assert.equal(weapon.equipped,true);
assert.equal(G.max(weapon),8,'Catalog durability is available before the first damage event');
assert.equal(G.validate(state),null);
assert.equal(E.unequip(state,weapon.instanceId),true);
assert.equal(weapon.equipped,false);

// Existing saves from the affected build retain "shortsword" in category.
const legacy={instanceId:'legacy-needler',catalogId:'weapon-canal-needler',name:'Canal Needler',category:'shortsword',qty:1,mass:2,equipped:false};
state.inventory.push(legacy);
assert.equal(G.slot(legacy),'weapon','Catalog ID migrates old subtype-tagged inventory behavior in place');
assert.equal(E.equip(state,legacy.instanceId),true,'Previously saved subtype-tagged weapons remain usable');
assert.equal(legacy.equipped,true);

U.handleAction('buy:armor-road-linen');
const armor=state.inventory.find(i=>i.catalogId==='armor-road-linen');
assert(armor,'The catalog armor was added by the merchant purchase action');
assert.equal(armor.category,'armor');
assert.equal(armor.subcategory,'clothing');
assert.equal(G.slot(armor),'body');
assert.equal(E.equip(state,armor.instanceId),true,'Purchased armor equips independently of the weapon slot');
assert.equal(armor.equipped,true);
assert.equal(legacy.equipped,true);
assert.equal(G.validate(state),null);
assert.match(frontier.innerHTML,/Trading post\./,'Both purchases leave the Trading Post renderable');
console.log('PASS: merchant weapon/armor purchases, slot-aware equip and unequip, catalog durability, legacy-save recovery, and equipment validation');

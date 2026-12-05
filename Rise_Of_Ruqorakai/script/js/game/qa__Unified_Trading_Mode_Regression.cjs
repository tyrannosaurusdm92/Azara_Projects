/* Run from any directory: node script/js/game/qa__Unified_Trading_Mode_Regression.cjs */
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync(path.join(__dirname,'unified.js'),'utf8');
const frontier={innerHTML:''};
const doc={getElementById(id){return id==='tab-frontier'?frontier:null;},addEventListener(){}};
const state={
  year:213,day:1,copper:20,battle:null,
  location:{settlementId:'veilstrand-test',provinceId:'virelport-test'},
  inventory:[],facets:{}
};
const D={
  sheet_world:{
    provinces:[{id:'virelport-test',name:'Virelport'}],
    settlements:[{id:'veilstrand-test',provinceId:'virelport-test',name:'Veilstrand'}]
  },
  potions:{records:[]},weapons:{records:[]},armor:{records:[]}
};
const R={load:()=>0,pools:()=>({load:18})};
const window={RR_BRIDGE:{state,D,R,esc:x=>String(x??''),render(){window.RR_UNIFIED.render();}}};
class ImageStub {set src(value){this.source=value;}}
const context=vm.createContext({window,document:doc,Image:ImageStub,console,Math});
vm.runInContext(source,context,{filename:'unified.js'});
assert.equal(typeof window.RR_UNIFIED?.selectMode,'function','Living World exposes its explicit mode selector');
assert.equal(window.RR_UNIFIED.selectMode('trade'),true,'Trading Post mode is accepted');
assert.match(frontier.innerHTML,/Trading post\./,'Selecting trade renders the native merchant view');
assert.match(frontier.innerHTML,/One day of food/,'Merchant products are present after direct selection');
const rendered=frontier.innerHTML;
assert.equal(window.RR_UNIFIED.selectMode('missing-mode'),false,'Unsupported modes are rejected');
assert.equal(frontier.innerHTML,rendered,'Rejecting a mode leaves the live panel unchanged');
const hudSource=fs.readFileSync(path.join(__dirname,'../app/campaign-hud.js'),'utf8');
assert.match(hudSource,/window\.RR_UNIFIED\?\.selectMode\?\.\('trade'\)/,'The shell shortcut calls the native mode selector');
console.log('PASS: shell merchant shortcut selects the live Trading Post through explicit mode state');

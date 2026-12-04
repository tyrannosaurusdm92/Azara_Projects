/* Pass 13 deterministic source-contract tests, runnable with Node only. */
'use strict';
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),path=require('path');
const ROOT=path.resolve(__dirname,'../../..');
global.window=global;
for(const file of ['script/js/game/data.js','script/js/avatar/ancestry_source.js','script/js/avatar/ancestry_rules.js']){
 vm.runInThisContext(fs.readFileSync(path.join(ROOT,file),'utf8'),{filename:file});
}
const A=global.RR_ANCESTRY,S=A.source,profiles=S.records;
const ids=new Set(profiles.map(p=>p.id));
assert.equal(profiles.length,22);assert.equal(ids.size,22);
assert.equal(profiles.filter(p=>p.category==='species').length,16);assert.equal(profiles.filter(p=>p.category!=='species').length,6);
assert.equal(profiles.reduce((n,p)=>n+p.subtypes.length,0),40);
assert.equal(global.RR_DATA.magic_schools.schools.length,11);
assert.equal(global.RR_DATA.alignment_81_types.catalog.length,81);
for(const p of profiles){
 const species=p.category==='species'?p:profiles.find(x=>x.name===p.parentalAncestry[0]);
 assert(species,'every mixed community needs a founding parent');
 const x=A.resolve(species.id,p.category==='species'?'':p.id);
 assert(x&&x.profile.id===p.id);
 assert.equal(Object.values(p.baseFacetBonuses).reduce((a,b)=>a+b,0),2);
 assert.equal(Object.keys(p.baseUniversalSkills).length,2);
 const facets=A.rebalance(null,null,p),skills=A.rebalanceSkills({},p);
 assert.equal(Object.values(facets).reduce((a,b)=>a+b,0),20);
 assert(Object.entries(facets).every(([k,v])=>v>=1+(p.baseFacetBonuses[k]||0)&&v<=4));
 assert.equal(Object.values(skills).filter(v=>v.rank===1).length,4);
 assert.equal(Object.values(skills).filter(v=>v.rank===2).length,1);
 const subtype=p.subtypes[0]?.name||'',c={speciesId:species.id,heritage:p.category==='species'?'':p.id,facets,skills:Object.fromEntries(Object.entries(skills).map(([k,v])=>[k,v.rank])),sheetSnapshot:{fields:{appearanceForm:subtype,kalusogalTidebornConfirmed:true}}};
 const record=A.makeRecord(c);
 assert.equal(record.profileId,p.id);
 assert.equal(record.parentSpeciesIds.length,p.category==='species'?1:2);
 assert.equal(record.discretionaryFacetPoints,10);
 assert.equal(A.validSave({character:{speciesId:species.id,heritage:c.heritage,ancestry:record}}),null);
 for(const sub of p.subtypes){const amended={...c,sheetSnapshot:{fields:{appearanceForm:sub.name,kalusogalTidebornConfirmed:true}}},r=A.makeRecord(amended);assert.equal(r.primarySchoolAffinity,sub.primarySchoolOverride);}
}
assert.equal(A.validSave({character:{speciesId:'azaraan'}}),null,'older saves do not gain automatic stats');
const mixed=A.resolve('tamhiogal','kalusogal');assert(mixed);
let denied=false;try{const p=mixed.profile;A.validateCreation({speciesId:'tamhiogal',heritage:'kalusogal',facets:A.rebalance({},null,p),skills:Object.fromEntries(Object.entries(A.rebalanceSkills({},p)).map(([k,v])=>[k,v.rank])),sheetSnapshot:{fields:{appearanceForm:''}}});}catch(e){denied=/Tideborn/.test(e.message);}assert(denied);
assert.equal(global.RR_PLAYTIME_TARGETS.mainStoryHours.join('-'),'15-40');
console.log('PASS: 16 founding species, six attested mixed heritages, 40 source forms, all 22 grant profiles, 20 total facets, two fixed Rank-1 skills + two choice Rank-1 + one Rank-2, one nonstacking school affinity, legacy preservation, explicit Tideborn evidence, 11 schools, 81 alignments and projections not actual playtime');

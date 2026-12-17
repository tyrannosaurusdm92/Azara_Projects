/* Run from any directory: node script/js/game/qa__Progression_Regression.cjs */
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto').webcrypto;
const root=path.resolve(__dirname,'../../..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const window={crypto},document={addEventListener(){},getElementById(){return null}};
const ctx={window,document,crypto,TextEncoder,Uint8Array,structuredClone,console,Date,Math};vm.createContext(ctx);
const load=p=>vm.runInContext(read(p),ctx,{filename:p});
load('script/js/game/data.js');load('script/js/game/rules.js');
ctx.RR_DATA=window.RR_DATA;ctx.RR_RULES=window.RR_RULES;
load('script/js/game/classes.js');load('script/js/game/archetypes_pass29.js');
const D=window.RR_DATA,R=window.RR_RULES,C=window.RR_CLASSES,A=window.RR_ARCHETYPES;
assert.equal(D.deity_classes.records.length,14,'the catalog contains all 14 deity archetypes');
assert.equal(D.class_paths.records.length,70,'the catalog contains all 70 class paths');
assert(D.deity_classes.records.every(c=>D.class_paths.records.filter(p=>p.classId===c.id).length===5),'each archetype has five roles');

const firstPath=D.class_paths.records[0],site=D.sheet_world.settlements[0];
const facets=Object.fromEntries(D.attributes.facets.map(x=>[x.id,2]));
const skills=Object.fromEntries(D.skills.records.map(x=>[x.id,1]));
const axes=Object.fromEntries(D.alignment_scoring.axes.map(x=>[x,1500]));
let s=R.create({name:'Progression Regression',speciesId:'azaraan',provinceId:site.provinceId,settlementId:site.id,classId:firstPath.classId,pathId:firstPath.id,facets,skills,axes});
s.selectedDeityArchetypeIds=[firstPath.classId];
const openTrial=(p,result={success:true})=>{s.scene={type:'trial',pathId:p.id,site:s.location.settlementId,result};};
const accept=(p,outgoing)=>{openTrial(p);return A.accept(s,p.id,outgoing);};

const secondPath=D.class_paths.records.find(p=>p.classId===firstPath.classId&&p.id!==firstPath.id);
assert(accept(secondPath),'a second role within the selected archetype can be learned');
assert.equal(A.selected(s).length,1,'another role does not consume a second archetype slot');
assert.equal(A.active(s,firstPath.id),true);assert.equal(A.active(s,secondPath.id),true);
assert(Object.values(s.schools).every(rank=>rank===0),'class acceptance grants no magic school ranks');
assert.equal(s.spells.length,0,'class acceptance grants no spells');
A.focus(s,firstPath.id);

// Raise one path through all four explicit milestone demonstrations and the rank cap.
for(let target=2;target<=20;target++){
  for(let mark=1;mark<=2;mark++){
    const eventId=`rank-${target}-mark-${mark}`;
    const result=R.awardPractice(s,{eventId,kind:'path',track:firstPath.id});
    if(mark===1&&target===2){
      assert.equal(s.paths[firstPath.id].marks,1);
      const before=s.character.xp;
      assert.equal(R.awardPractice(s,{eventId,kind:'path',track:firstPath.id}),null,'a repeated event cannot grant a second mark');
      assert.equal(s.paths[firstPath.id].marks,1);assert.equal(s.character.xp,before);
    }
    if([5,10,15,20].includes(target)&&mark===2){
      assert.equal(result.demonstration,true,`rank ${target} requires a separate demonstration`);
      assert.equal(s.paths[firstPath.id].rank,target-1,'milestone practice alone does not cross the gate');
    }else if(mark===2){
      assert.equal(s.paths[firstPath.id].rank,target,'two marks advance an ordinary path rank');
    }
  }
  if([5,10,15,20].includes(target)){
    const result=R.improveRank(s,'path',firstPath.id);
    assert.equal(result.rank,target,`explicit demonstration advances to rank ${target}`);
    assert.equal(s.paths[firstPath.id].marks,0);
  }
}
assert.equal(s.character.level,7,'rank 2–20 XP crosses the documented character-level thresholds');
assert.equal(s.character.xp,56,'surplus XP carries after each level threshold');
assert.equal(s.character.perkPoints,10,'level gains and the level-five bonus add to the starting three perks');

// School and skill advancement use their own mark counts and XP rates.
const school=D.magic_schools.schools[0].id;
for(let target=1;target<=4;target++){
  R.awardPractice(s,{eventId:`school-${target}-a`,kind:'school',track:school});
  const result=R.awardPractice(s,{eventId:`school-${target}-b`,kind:'school',track:school});
  if(target===4){assert.equal(result.demonstration,true);assert.equal(s.schools[school],3);assert.equal(R.improveRank(s,'school',school).rank,4);}
  else assert.equal(s.schools[school],target);
}
for(let n=1;n<=3;n++)R.awardPractice(s,{eventId:`skill-rank-two-${n}`,kind:'skill',track:'inquiry'});
assert.equal(s.skills.inquiry,1,'universal skill rank requires an explicit demonstration');
assert.equal(R.improveRank(s,'skill','inquiry').rank,2,'three distinct marks plus demonstration advance the skill');
assert.equal(s.character.xp,102,'school ranks award 4×rank and skills award 3×rank XP');

// All six milestone points are gated by an active path, its rank and its purchase record.
const purchaseRows=firstPath.milestones.filter(m=>m.requiresPerk);
assert.deepEqual(Array.from(purchaseRows,m=>m.perkCost),[1,1,2,2]);
for(const m of purchaseRows){
  const ability=D.class_abilities.records.find(a=>a.abilityId===m.abilityId);
  assert(ability,'each path milestone resolves to an ability record');
  assert.equal(C.abilityAvailable(s,ability),false,'unbought perks remain unavailable');
  assert(s.character.perkPoints>=m.perkCost);
  s.character.perkPoints-=m.perkCost;s.paths[firstPath.id].perkIds.push(m.abilityId);
  assert.equal(C.abilityAvailable(s,ability),true,'purchased active-path perks become available');
}
assert.equal(s.character.perkPoints,4);
assert.equal(A.validate(s),null,'the valid rank and perk build passes archetype validation');

// Maxed paths, schools and skills ignore new practice and leave that event available.
const capState=structuredClone(s);
capState.paths[firstPath.id].marks=0;
capState.schools[school]=20;capState.schoolMarks[school]=0;
capState.skills.inquiry=5;capState.skillMarks.inquiry=0;
for(const [kind,track,markTable] of [['path',firstPath.id,capState.paths],['school',school,capState.schoolMarks],['skill','inquiry',capState.skillMarks]]){
  const before=kind==='path'?capState.paths[track].marks:markTable[track]||0;
  const eventId=`capped-${kind}`;
  assert.equal(R.awardPractice(capState,{eventId,kind,track}),null,`${kind} at rank cap refuses practice marks`);
  assert.equal(kind==='path'?capState.paths[track].marks:markTable[track]||0,before,`${kind} cap leaves marks unchanged`);
  assert.equal(capState.flags[`practice:${kind}:${track}:${eventId}`],undefined,`${kind} cap does not consume an event ID`);
}

const classB=D.deity_classes.records.find(c=>c.id!==firstPath.classId).id;
const pathB=D.class_paths.records.find(p=>p.classId===classB);
const trainedSchoolTotal=Object.values(s.schools).reduce((sum,rank)=>sum+rank,0);
assert(accept(pathB),'a second deity archetype can be selected');
assert.equal(A.selected(s).length,2);
assert.equal(A.active(s,firstPath.id),true);assert.equal(A.active(s,pathB.id),true);
assert.equal(Object.values(s.schools).reduce((sum,rank)=>sum+rank,0),trainedSchoolTotal,'multiclassing preserves separately earned school ranks');

const classC=D.deity_classes.records.find(c=>c.id!==firstPath.classId&&c.id!==classB).id;
const pathC=D.class_paths.records.find(p=>p.classId===classC);
openTrial(pathC);
assert.equal(A.canAccept(s,pathC.id),false,'a third archetype cannot be accepted without an outgoing slot');
assert.equal(A.canAccept(s,pathC.id,firstPath.classId),true,'a selected archetype can be chosen for replacement');
assert.equal(A.canAccept(s,pathC.id,classC),false,'the incoming archetype cannot replace itself');
const pointsBefore=s.character.perkPoints;
assert(A.accept(s,pathC.id,firstPath.classId),'a confirmed outgoing archetype can be replaced');
assert.deepEqual(Array.from(A.selected(s)),[classB,classC]);
assert.equal(s.paths[firstPath.id].rank,20);assert.equal(s.paths[secondPath.id].rank,1);
assert.equal(s.paths[firstPath.id].retired,true);assert.equal(s.paths[secondPath.id].retired,true);
assert.equal(s.paths[firstPath.id].perkIds.length,0);assert.equal(s.paths[firstPath.id].marks,0);
assert.equal(s.character.perkPoints,pointsBefore+6,'replacement refunds every purchased path point once');
assert.equal(A.active(s,pathB.id),true);assert.equal(A.active(s,pathC.id),true);
assert.equal(C.abilityAvailable(s,D.class_abilities.records.find(a=>a.abilityId===purchaseRows[0].abilityId)),false,'released-role perks become dormant');
assert.equal(A.validate(s),null,'the replaced build remains valid');
const retiredEventId='practice-after-release';
assert.equal(R.awardPractice(s,{eventId:retiredEventId,kind:'path',track:firstPath.id}),null,'dormant retired paths cannot gain practice');
assert.equal(s.flags[`practice:path:${firstPath.id}:${retiredEventId}`],undefined,'ineligible paths do not burn practice events');

console.log('PASS: 14 archetypes / 70 roles; multiclass limits and replacement; rank 1–20 gates; XP carry and level-five perk; skill/school XP; perk eligibility/refund; capped marks rejected');

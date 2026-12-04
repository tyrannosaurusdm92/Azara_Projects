/* Source integrity for Pass 12 against the authoritative integrated JSON mirrors. */
const fs=require('fs'),path=require('path'),assert=require('assert'),zlib=require('zlib');const base=path.resolve(__dirname,'../../..');
const json=n=>{const plain=path.join(base,'json/game',n+'.json');return JSON.parse(fs.existsSync(plain)?fs.readFileSync(plain,'utf8'):zlib.gunzipSync(fs.readFileSync(plain+'.gz')).toString('utf8'));};
const trials=json('class_trials').records,paths=json('class_paths').records,classes=json('deity_classes').records,potions=json('potions').records,ingredients=json('ingredients').records;
assert.equal(classes.length,14);assert.equal(paths.length,70);assert.equal(trials.length,14);assert(potions.length>=26);assert.equal(ingredients.length,10);
const keys=new Set(paths.map(x=>x.id));assert.equal(keys.size,70);
for(const t of trials){assert(classes.some(c=>c.id===t.classId),t.id);assert.equal(t.steps.length,3);assert.deepEqual(t.steps.map(s=>s.step),['OBSERVE','SAMPLE','DECIDE']);assert.equal(t.steps[1].samplePathIds.length,5);assert(t.steps[1].samplePathIds.every(id=>keys.has(id)));}
const reagents=new Set(ingredients.map(x=>x.id));for(const p of potions){assert(p.ingredients.length===2,p.id);assert(p.ingredients.every(x=>reagents.has(x)),p.id);}
assert.equal(json('alignment_81_types').catalog.length,81);
assert.equal(json('magic_schools').schools.length,11);
const scene=fs.readFileSync(path.join(base,'script/js/game/scenes.js'),'utf8');assert(scene.includes('D.potions.records'));assert(scene.includes("skill:'mixtures'"));assert(scene.includes('pressure 6')||scene.includes('pressure 8')||scene.includes('recipePressure'));
assert(fs.readFileSync(path.join(base,'index.html'),'utf8').includes('script/js/game/trial_journeys.js'));
const valid=fs.readFileSync(path.join(base,'script/js/app/validation.js'),'utf8');assert(valid.includes('trialHistory'));assert(valid.includes('craftKnowledge'));
console.log(`PASS: 14 class trials × 3 staged rules, 70 paths, ${potions.length} documented potions, 10 fictional ingredients, 11 magic schools, 81 alignment records; source links and validation`);

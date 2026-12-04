const assert=require('node:assert/strict'), fs=require('node:fs'), vm=require('node:vm');const root=require('node:path').resolve(__dirname,'../../..')+'/';const win={RR_DATA:{sheet_world:JSON.parse(fs.readFileSync(root+'json/avatar/sheet_world_rebalanced.json','utf8'))}};const c=vm.createContext({window:win,console});for(let f of ['atlas/transport_data.js','game/travel.js'])vm.runInContext(fs.readFileSync(root+'script/js/'+f,'utf8'),c,{filename:f});const T=win.RR_TRAVEL;
const s={year:213,day:1,clockMinutes:0,revision:1,battle:null,location:{provinceId:'province-aelvanyr',settlementId:'aelvanyr-drakesylva',zone:'market'},resources:{breath:10},flags:{},copper:500000};
function test(s,target,kind){const p=T.plan(s,target,kind);assert.equal(p.allowed,true,`${target} ${p.reason}`);assert.equal(p.toId,target);assert.ok(p.legs.length>=1);assert.equal(p.fare,p.legs.reduce((acc,x)=>acc+x.fare,0));assert.ok(p.legs.every(x=>T.SERVICES.has(x.id)&&x.mode!=='portal'));return p;}
assert.equal(T.NODES.size,189);assert.ok(T.SERVICES.size>=948);assert.equal(win.RR_DATA.sheet_world.settlements.length,189);
const p=test(s,'aelvanyr-elarvess','fastest');console.log('direct',p.fare,p.legs.map(x=>x.mode),p.elapsedMinutes);
const q=test(s,'underwater-aelvanyr','fastest');assert.equal(q.legs.at(-1).mode,'submarine');console.log('undersea',q.fare,q.legs.map(x=>x.mode),q.elapsedMinutes);
const cheap=test(s,'underwater-aelvanyr','cheapest');assert.ok(cheap.fare<=q.fare);assert.ok(cheap.legs.length>=1);
const prev=s.copper;T.apply(s,q);assert.equal(s.location.settlementId,'underwater-aelvanyr');assert.equal(s.copper,prev-q.fare);assert.equal(s.transportHistory.length,1);assert.equal(T.validateSave(s),null);console.log('arrival',s.year,s.day,s.clockMinutes,'purse',T.coins(s.copper));
const old={year:273,day:365,location:s.location};T.migrate(old);assert.equal(old.year,273);assert.equal(old.day,240);assert.equal(old.calendarVersion,'classical-21h-240d-v1');assert.equal(old.calendarMigration.priorDay,365);
const dest=test({...s,year:275,day:239},'aelvanyr-drakesylva','fastest');console.log('late',dest.reason||dest.elapsedMinutes);
const end=T.plan({...s,year:275,day:240,clockMinutes:1240},'aelvanyr-drakesylva');assert.equal(end.allowed,false);
assert.equal(T.coins(12345),'1 🟡 Isilvora, 2 🟢 Veneirosa, 3 ⚪ Gargetia, 4 🟤 Eucolonia, 5 🟠 Tzorbania');
for(const nd of T.NODES.values()){if(nd.id===s.location.settlementId)continue;let g=T.plan({...s,copper:900000000,year:213,day:1,clockMinutes:0},nd.id);assert.equal(g.allowed,true,nd.id+': '+g.reason);}
console.log('PASS 189-node public connectivity, scheduled clock, fare, migration, underwater and chronology');

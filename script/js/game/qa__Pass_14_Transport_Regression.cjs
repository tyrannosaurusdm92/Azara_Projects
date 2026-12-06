const assert=require('node:assert/strict'), fs=require('node:fs'), vm=require('node:vm');const root=require('node:path').resolve(__dirname,'../../..')+'/';const win={RR_DATA:{sheet_world:JSON.parse(fs.readFileSync(root+'json/avatar/sheet_world_rebalanced.json','utf8'))}};const c=vm.createContext({window:win,console});for(let f of ['atlas/transport_data.js','game/travel.js'])vm.runInContext(fs.readFileSync(root+'script/js/'+f,'utf8'),c,{filename:f});const T=win.RR_TRAVEL;
const s={year:213,day:1,clockMinutes:0,revision:1,battle:null,location:{provinceId:'province-aelvanyr',settlementId:'aelvanyr-drakesylva',zone:'market'},resources:{breath:10},flags:{},copper:500000};
function test(s,target,kind){const p=T.plan(s,target,kind);assert.equal(p.allowed,true,`${target} ${p.reason}`);assert.equal(p.toId,target);assert.ok(p.legs.length>=1);assert.equal(p.fare,p.legs.reduce((acc,x)=>acc+x.fare,0));assert.ok(p.legs.every(x=>T.SERVICES.has(x.id)&&x.mode!=='portal'));return p;}
assert.equal(T.NODES.size,189);assert.ok(T.SERVICES.size>=948);assert.equal(win.RR_DATA.sheet_world.settlements.length,189);
const p=test(s,'aelvanyr-elarvess','fastest');console.log('direct',p.fare,p.legs.map(x=>x.mode),p.elapsedMinutes);
const q=test(s,'underwater-aelvanyr','fastest');assert.equal(q.legs.at(-1).mode,'submarine');console.log('undersea',q.fare,q.legs.map(x=>x.mode),q.elapsedMinutes);
const cheap=test(s,'underwater-aelvanyr','cheapest');assert.ok(cheap.fare<=q.fare);assert.ok(cheap.legs.length>=1);
const airStart={...s,location:{...s.location,provinceId:'province-virelport',settlementId:'virelport-bronzewake'}};
const skyship=test(airStart,'virelport-veilstrand','fastest:skyship');assert.equal(skyship.requiredMode,'skyship');assert.ok(skyship.legs.some(x=>x.mode==='skyship'));assert.equal(skyship.strategy,'fastest:skyship');
const bookedSkyship=JSON.parse(JSON.stringify(airStart)),airBalance=bookedSkyship.copper;T.apply(bookedSkyship,skyship);assert.equal(bookedSkyship.location.settlementId,'virelport-veilstrand');assert.equal(bookedSkyship.copper,airBalance-skyship.fare);assert.equal(bookedSkyship.transportHistory.length,1);assert.equal(T.validateSave(bookedSkyship),null);
assert.equal(T.plan(airStart,'virelport-veilstrand','fastest:portal').allowed,false);
const app=fs.readFileSync(root+'script/js/app/app.js','utf8');assert.match(app,/id="atlas-mode"/);assert.match(app,/e\.target\.id==='atlas-mode'/);assert.match(app,/TR\.plan\(s,settlementId,strategy\)/);
console.log('mode choice',skyship.legs.map(x=>x.mode),skyship.fare,skyship.elapsedMinutes);
// Exercise an affordable, scheduled itinerary requiring each public mode. Some
// routes require a transfer; every booked route must still include the chosen
// mode and charge the sum of the displayed leg fares.
const modePairs={
 caravan:['aelvanyr-drakesylva','aelvanyr-elarvess'],
 ferry:['aelvanyr-lunawyn','vaelmyrith-eldryssar'],
 submarine:['aelvanyr-everwake','underwater-aelvanyr'],
 train:['aelvanyr-drakesylva','aelvanyr-elarvess'],
 skyship:['aelvanyr-drakesylva','aelvanyr-vaelithorne'],
 steamship:['aelvanyr-everwake','el-dravire-riverrealm-merrinthal']
};
for(const [mode,[from,to]] of Object.entries(modePairs)){
 const node=T.NODES.get(from),start={...s,year:215,day:1,clockMinutes:0,copper:900000000,location:{provinceId:node.provinceId,settlementId:from,zone:'market'},transportHistory:[]};
 const route=test(start,to,'fastest:'+mode);assert.equal(route.requiredMode,mode);assert.ok(route.legs.some(x=>x.mode===mode),mode+' missing from itinerary');
 const fare=start.copper,booked=JSON.parse(JSON.stringify(start));T.apply(booked,route);
 assert.equal(booked.location.settlementId,to,mode+' arrival');assert.equal(booked.copper,fare-route.fare,mode+' fare');
 assert.equal(booked.transportHistory.at(-1).serviceIds.length,route.legs.length,mode+' service history');assert.equal(T.validateSave(booked),null,mode+' save validation');
 console.log('public mode',mode,route.legs.map(x=>x.mode).join(' → '),route.fare,route.elapsedMinutes);
}
assert.equal(T.plan(airStart,'virelport-veilstrand','fastest:bogus').allowed,false);
const prev=s.copper;T.apply(s,q);assert.equal(s.location.settlementId,'underwater-aelvanyr');assert.equal(s.copper,prev-q.fare);assert.equal(s.transportHistory.length,1);assert.equal(T.validateSave(s),null);console.log('arrival',s.year,s.day,s.clockMinutes,'purse',T.coins(s.copper));
const old={year:273,day:365,location:s.location};T.migrate(old);assert.equal(old.year,273);assert.equal(old.day,240);assert.equal(old.calendarVersion,'classical-21h-240d-v1');assert.equal(old.calendarMigration.priorDay,365);
const dest=test({...s,year:275,day:239},'aelvanyr-drakesylva','fastest');console.log('late',dest.reason||dest.elapsedMinutes);
const end=T.plan({...s,year:275,day:240,clockMinutes:1240},'aelvanyr-drakesylva');assert.equal(end.allowed,false);
assert.equal(T.coins(12345),'1 🟡 Isilvora, 2 🟢 Veneirosa, 3 ⚪ Gargetia, 4 🟤 Eucolonia, 5 🟠 Tzorbania');
for(const nd of T.NODES.values()){if(nd.id===s.location.settlementId)continue;let g=T.plan({...s,copper:900000000,year:213,day:1,clockMinutes:0},nd.id);assert.equal(g.allowed,true,nd.id+': '+g.reason);}
console.log('PASS 189-node public connectivity, scheduled clock, fare, migration, underwater and chronology');

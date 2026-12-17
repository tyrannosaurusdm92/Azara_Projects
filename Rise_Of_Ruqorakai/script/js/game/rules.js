/* Rise of Ruqorakai — offline deterministic rules, derived exclusively from attached foundation. */
(()=>{'use strict';
const D=window.RR_DATA;
const TOKEN_SET=[-2,-2,-1,-1,-1,0,0,0,1,1,1,2];
const CLAMP=(n,a,b)=>Math.max(a,Math.min(b,n));
const look=(pack,id)=>pack.find(x=>x.id===id);
// Byte-exact SHA-256 in portable JS: usable even when a file:// origin lacks WebCrypto.
function sha256(input){
 const bytes=Array.from(new TextEncoder().encode(String(input))),len=bytes.length;
 bytes.push(128);while(bytes.length%64!==56)bytes.push(0);
 const high=Math.floor(len*8/4294967296),low=(len*8)>>>0;
 for(let shift=24;shift>=0;shift-=8)bytes.push((high>>>shift)&255);
 for(let shift=24;shift>=0;shift-=8)bytes.push((low>>>shift)&255);
 const k=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
 let H=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
 const R=(x,n)=>(x>>>n)|(x<<(32-n));
 for(let off=0;off<bytes.length;off+=64){const w=new Uint32Array(64);for(let i=0;i<16;i++)w[i]=((bytes[off+i*4]<<24)|(bytes[off+i*4+1]<<16)|(bytes[off+i*4+2]<<8)|bytes[off+i*4+3])>>>0;
 for(let i=16;i<64;i++){const a=w[i-15],b=w[i-2];w[i]=(w[i-16]+(R(a,7)^R(a,18)^(a>>>3))+w[i-7]+(R(b,17)^R(b,19)^(b>>>10)))>>>0;}
 let [a,b,c,d,e,f,g,h]=H;
 for(let i=0;i<64;i++){const t1=(h+(R(e,6)^R(e,11)^R(e,25))+((e&f)^(~e&g))+k[i]+w[i])>>>0,t2=((R(a,2)^R(a,13)^R(a,22))+((a&b)^(a&c)^(b&c)))>>>0;h=g;g=f;f=e;e=(d+t1)>>>0;d=c;c=b;b=a;a=(t1+t2)>>>0;}
 H=[(H[0]+a)>>>0,(H[1]+b)>>>0,(H[2]+c)>>>0,(H[3]+d)>>>0,(H[4]+e)>>>0,(H[5]+f)>>>0,(H[6]+g)>>>0,(H[7]+h)>>>0];}
 return H.flatMap(x=>[(x>>>24)&255,(x>>>16)&255,(x>>>8)&255,x&255]);}
function hashHex(s){return sha256(s).map(b=>b.toString(16).padStart(2,'0')).join('');}
function stream(seed){let counter=0,b=[],i=0;const byte=()=>{if(i>=b.length){b=sha256(seed+'|'+counter++);i=0;}return b[i++];};return {integer(max){if(max<=0)return 0;const ceiling=256-(256%max);let v;do{v=byte();}while(v>=ceiling);return v%max;}};}
function shuffled(seed){const arr=TOKEN_SET.slice(),rng=stream(seed);for(let i=arr.length-1;i>0;i--){const j=rng.integer(i+1);[arr[i],arr[j]]=[arr[j],arr[i]];}return arr;}
function draw(s,scene='ordinary'){if(!s.deck||s.deck.cursor>=s.deck.order.length){const count=s.deck?s.deck.number+1:0;s.deck={number:count,cursor:0,scene,revision:s.revision,order:shuffled([s.saveId,scene,s.revision,count].join('|'))};}return s.deck.order[s.deck.cursor++];}
function band(x){return x<=749?'DEFINING_LOW':x<=1499?'CONTESTED_LOW':x===1500?'PIVOT':x<=2249?'CONTESTED_HIGH':'DEFINING_HIGH';}
function profile(scores){const cfg=D.alignment_scoring, key=cfg.namedProfileAxisOrder.map(a=>cfg.digitMap[a][cfg.slotByBand[band(scores[a])]]).join('');return D.alignment_81_types.catalog.find(c=>c.key===key);}
function pools(f){return {vitality:18+3*f.vigor+2*f.resolve,breath:5+2*f.vigor+f.finesse,aether:4+2*f.attunement+f.resolve,focus:4+2*f.resolve+f.awareness,load:8+3*f.might+2*f.vigor,woundLimit:2+Math.floor(f.vigor/2)};}
function id(){if(crypto&&crypto.randomUUID)return crypto.randomUUID();return 'rr-'+Date.now().toString(36)+'-'+Math.floor(Math.random()*1e9).toString(36);}
function create(c){
 const f=Object.fromEntries(D.attributes.facets.map(x=>[x.id,Number(c.facets[x.id])||1]));
 const max=pools(f),skills=Object.fromEntries(D.skills.records.map(x=>[x.id,0]));
 for(const [k,v] of Object.entries(c.skills))skills[k]=v;
 const paths={};paths[c.pathId]={rank:1,marks:0,retired:false,perkIds:[]};
 const inventory=[{instanceId:id(),catalogId:'item-shelter-cord',name:'Shelter Cord',category:'tool',qty:1,mass:2,description:'Starter travel cord'},{instanceId:id(),catalogId:'starter-blanket',name:'Travel Blanket',category:'gear',qty:1,mass:2,description:'Mundane travel kit'},{instanceId:id(),catalogId:'starter-rations',name:'Two Days of Food',category:'consumable',qty:2,mass:1,description:'Two meals-days of provision'}];
 if(c.weaponId){const w=look(D.weapons.records,c.weaponId);if(w)inventory.push({instanceId:id(),catalogId:w.id,name:w.name,category:'weapon',qty:1,mass:w.mass||1,equipped:true,impact:w.impact,description:w.description});}
 const firstArmor=D.armor.records.find(x=>x.id==='armor-road-linen')||D.armor.records[0];
 inventory.push({instanceId:id(),catalogId:firstArmor.id,name:firstArmor.name,category:'armor',qty:1,mass:firstArmor.mass||1,equipped:true,absorb:firstArmor.physicalAbsorb||0,description:firstArmor.environmentProtection});
 const s={schemaVersion:'2.0',contentVersion:'1.1.0',rulesVersion:'1.1.0',saveId:id(),revision:0,created:new Date().toISOString(),calendarVersion:'classical-21h-240d-v1',clockMinutes:0,transportHistory:[],character:{name:c.name,pronouns:c.pronouns||'',gender:c.gender||'',speciesId:c.speciesId,heritage:c.heritage||'',background:c.background||'',originProvinceId:c.provinceId,originSettlementId:c.settlementId,description:c.description||'',faith:'',classId:c.classId,pathId:c.pathId,level:1,xp:0,perkPoints:3,values:c.values||'',obligation:c.obligation||'',fear:c.fear||'',relationships:c.relationships||''},facets:f,skills,skillMarks:{},paths,schools:Object.fromEntries(D.magic_schools.schools.map(x=>[x.id,0])),schoolMarks:{},spells:[],quizAnswers:{},axes:Object.fromEntries(D.alignment_scoring.axes.map(x=>[x,Number(c.axes?.[x]??1500)])),alignmentLedger:[],inventory,copper:20,projectiles:{arrows:8,bolts:6,stones:10},resources:{vitality:max.vitality,breath:max.breath,aether:max.aether,focus:max.focus,wounds:0,exposure:0},year:213,day:1,location:{provinceId:c.provinceId,settlementId:c.settlementId,zone:'market'},visited:{},quests:{},encounters:{},flags:{},clues:{},reputation:{},npcMemory:{},faith:{},deck:null,scene:{},battle:null,events:[],milestones:[],lastEventHash:'',session:{},gameOver:false};
 s.events.push({id:'start',rev:0,year:213,day:1,text:'Your 213 CE journey begins.',sourceStatus:'NEW_GAME_DESIGN'});
 return s;
}
function effort(s,{facet='awareness',skill,school,tool=0,prep=0,risk=0,pressure=6,sceneId='ordinary'}){
 let focus=school?Math.min(5,Math.floor((s.schools[school]||0)/4)):(s.skills[skill]||0);
 const enc=load(s)>pools(s.facets).load?1:0;
 const sporeBoost=skill==='stealth'&&s.character?.speciesId==='jaspey'&&s.flags?.jaspeySporeVeil===true?1:0;
 if(sporeBoost)delete s.flags.jaspeySporeVeil; // Once-only biological veil; gameplay rule, not school rank.
 const e=(s.facets[facet]||1)+focus+CLAMP(tool,0,2)+CLAMP(prep,0,2)+CLAMP(risk,0,2)+sporeBoost-(s.resources.breath<=0?2:0);
 const token=draw(s,sceneId), margin=e+token-(pressure+enc);
 return {facet,focus,tool,prep,risk,sporeBoost,pressure:pressure+enc,effort:e,current:token,margin,outcome:margin>=6?'decisive':margin>=3?'clean':margin>=0?'narrow':margin>=-2?'miss':'setback',success:margin>=0};
}
function load(s){return s.inventory.reduce((n,i)=>n+(Number(i.mass)||0)*(Number(i.qty)||1),0);}
function log(s,id,text,extra={}){if(s.events.some(e=>e.id===id))return false;s.events.push({id,rev:s.revision+1,year:s.year,day:s.day,text,...extra});/* Preserve the complete choice ledger in the exported save; renderers select a recent subset only. */return true;}
function advanceDay(s,days=1){s.day+=days;while(s.day>240){s.day-=240;s.year++;}return s.year<276;}
function rest(s,type){const p=pools(s.facets);if(type==='short'){s.resources.breath=CLAMP(s.resources.breath+4,0,p.breath);s.resources.aether=CLAMP(s.resources.aether+2,0,p.aether);s.resources.focus=CLAMP(s.resources.focus+3,0,p.focus);}else{Object.assign(s.resources,{breath:p.breath,aether:p.aether,focus:p.focus,vitality:CLAMP(s.resources.vitality+4+s.facets.vigor,0,p.vitality)});advanceDay(s,1);}}
function axisEvent(s,params){const {id,axes,why,witness}=params;if(s.alignmentLedger.some(e=>e.id===id))return;const before=structuredClone(s.axes);for(const [a,n] of Object.entries(axes))s.axes[a]=CLAMP(s.axes[a]+n,0,3000);s.alignmentLedger.push({id,why,witness,delta:axes,before,after:structuredClone(s.axes),year:s.year,day:s.day});}
function awardPractice(s,{eventId,track,kind='skill',support=false}){
 if(!s||!['path','school','skill'].includes(kind)||!track||!eventId)return null;
 const marks=kind==='path'?s.paths:kind==='school'?s.schoolMarks:s.skillMarks;
 let rank=0,count=0;
 if(kind==='path'){if(!s.paths[track]||s.paths[track].retired||(window.RR_ARCHETYPES&&!window.RR_ARCHETYPES.active(s,track)))return null;rank=s.paths[track].rank;count=s.paths[track].marks;}else{const ranks=kind==='school'?s.schools:s.skills;if(!ranks||!Object.prototype.hasOwnProperty.call(ranks,track))return null;rank=ranks[track]||0;count=marks[track]||0;}
 const max=kind==='skill'?5:20;if(rank>=max)return null;
 const flag='practice:'+kind+':'+track+':'+eventId;
 if(s.flags[flag])return null;s.flags[flag]=true;
 const need=kind==='skill'?2+rank:2;
 count++;
 if(kind==='path')s.paths[track].marks=count;else marks[track]=count;
 // Tier demonstrations require a separate explicit scene; practice marks stay banked.
 const next=rank+1, gate=kind==='path'?[5,10,15,20].includes(next):kind==='school'?[4,8,12,16,20].includes(next):true;
 if(count>=need && (kind!=='skill'&&!gate))return improveRank(s,kind,track);
 return {rank,marks:count,need,demonstration:count>=need&&gate};
}
function improveRank(s,kind,key){const isPath=kind==='path',record=isPath?s.paths[key]:null;
 if(isPath&&(!record||record.retired||(window.RR_ARCHETYPES&&!window.RR_ARCHETYPES.active(s,key))))return null;
 const rank=isPath?record.rank:(kind==='school'?s.schools:s.skills)[key]||0;
 const marks=isPath?record.marks:((kind==='school'?s.schoolMarks:s.skillMarks)[key]||0);
 const max=kind==='skill'?5:20, need=kind==='skill'?rank+2:2;
 if(rank>=max||marks<need)return null;
 const next=rank+1;
 if(isPath){record.rank=next;record.marks-=need;}else{(kind==='school'?s.schools:s.skills)[key]=next;(kind==='school'?s.schoolMarks:s.skillMarks)[key]-=need;}
 const xp=(kind==='skill'?3:4)*next;s.character.xp+=xp;
 let gained=0;while(s.character.xp>=20*(s.character.level+3)){s.character.xp-=20*(s.character.level+3);s.character.level++;s.character.perkPoints++;if(s.character.level%5===0)s.character.perkPoints++;gained++;}
 return {rank:next,xp,gained};
}
function newDeckPreview(s){return s.deck?{remaining:s.deck.order.slice(s.deck.cursor),number:s.deck.number,cursor:s.deck.cursor}:{remaining:TOKEN_SET.slice(),number:0,cursor:0};}
function loot(s,cacheId){const index=D.loot_tables.tables.find(t=>t.id===cacheId)||D.loot_tables.tables[0];const weighted=Object.entries(index.weights);const total=weighted.reduce((a,b)=>a+b[1],0);const r=stream(s.saveId+'|'+cacheId+'|firstOpen|1').integer(total);let x=r,kind='material';for(const [k,n] of weighted){if(x<n){kind=k;break;}x-=n;}
 const records=kind==='food'?D.items.records.filter(x=>/provision|ration|food/i.test(x.name)):kind==='tool'?D.items.records.filter(x=>x.category==='tool'):D.items.records.filter(x=>x.category!=='quest');let candidates=records.length?records:D.items.records;const item=candidates[stream(s.saveId+'|'+cacheId+'|item').integer(candidates.length)];return {kind,item};}
window.RR_RULES={CLAMP,look,sha256,hashHex,draw,band,profile,pools,create,effort,load,log,advanceDay,rest,axisEvent,awardPractice,improveRank,newDeckPreview,loot,id,shuffled,TOKEN_SET};
})();

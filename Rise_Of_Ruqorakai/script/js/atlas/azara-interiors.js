/* Pass 34: location-bound, seeded, walkable interiors for the Pass 33 maps. */
(()=>{'use strict';
const $=id=>document.getElementById(id), E=window.AzaraInterior;
const shell=$('azaraRoom'), drawing=$('azaraRoomDrawing'), menu=$('azaraRoomMenu');
if(!shell||!drawing||!E)return;
let catalog=null, current=null, scene=null, nav=null, player=null, actors=new Map(), path=[], frame=0, last=0, pulse=0, clockPulse=0, npcPulse=0;
const NS='http://www.w3.org/2000/svg';
const field=(parent,tag,content,cls)=>{let el=document.createElement(tag);if(cls)el.className=cls;if(content!=null)el.textContent=String(content);parent.append(el);return el};
const svg=(parent,tag,attrs={})=>{let el=document.createElementNS(NS,tag);for(let [key,val] of Object.entries(attrs))el.setAttribute(key,String(val));parent.append(el);return el};
function status(message){$('azaraRoomStatus').textContent=message;}
function clock(){return window.FixedProvince?.clock||{day:1,hour:10,minute:0}}
function playerState(){try{return window.parent.RR_BRIDGE?.state||null}catch{return null}}
function playerName(){return playerState()?.character?.name||'You'}
function track(){return window.RRQ_NPC_WORLD}
function cue(actor,words,seconds=5){if(!actor)return;actor.bubble?.remove();const label=String(words||'').slice(0,175),lines=label.match(/.{1,38}(?:\s|$)/g)?.slice(0,4)||[label];
 const width=Math.min(300,Math.max(100,...lines.map(l=>l.length*7+18))),height=lines.length*18+14;
 const g=svg(actor.node,'g',{class:'azara-speech',transform:`translate(${-width/2} ${-height-31})`});
 svg(g,'rect',{width,height,rx:9,fill:'#142a37',stroke:'#d6b978','stroke-width':2});
 svg(g,'path',{d:`M ${width/2-7} ${height} L ${width/2} ${height+9} L ${width/2+7} ${height}`,fill:'#142a37',stroke:'#d6b978','stroke-width':1});
 const t=svg(g,'text',{x:9,y:19,fill:'#fff5dd','font-size':14,'pointer-events':'none'});
 lines.forEach((line,i)=>svg(t,'tspan',{x:9,dy:i?18:0}).textContent=line.trim());actor.bubble=g;
 clearTimeout(actor.bubbleTimer);actor.bubbleTimer=setTimeout(()=>{g.remove();if(actor.bubble===g)actor.bubble=null},seconds*1000);
}
function actor(id,name,loc,isPlayer,portrait){let g=svg(scene.svg,'g',{class:'azara-actor '+(isPlayer?'azara-player':'azara-npc'),tabindex:isPlayer?-1:0,role:isPlayer?'img':'button','aria-label':name,transform:`translate(${loc.x} ${loc.y})`});
 svg(g,'ellipse',{cx:0,cy:1,rx:12,ry:5,fill:'#050b14',opacity:.6});
 if(portrait){const clip=`azara-portrait-${actors.size}`;let defs=scene.svg.querySelector('defs')||svg(scene.svg,'defs');let cp=svg(defs,'clipPath',{id:clip});svg(cp,'circle',{cx:0,cy:-22,r:14});svg(g,'image',{href:portrait,x:-14,y:-36,width:28,height:28,'clip-path':`url(#${clip})`});}
 else{svg(g,'path',{d:'M-8 -23 L-10 -7 Q0 2 10 -7 L8 -23 Z',fill:isPlayer?'#518fa8':'#b99055',stroke:'#f5e4ba','stroke-width':2});svg(g,'circle',{cx:0,cy:-29,r:8,fill:isPlayer?'#e6bc9a':'#c5a98a',stroke:'#fff0c9'});}
 svg(g,'text',{x:0,y:-42,'text-anchor':'middle',fill:'#fff4de','font-size':13,'paint-order':'stroke',stroke:'#132029','stroke-width':3}).textContent=name;
 const a={id,name,node:g,pos:{...loc},target:null,way:[],bubble:null};actors.set(id,a);
 if(!isPlayer){g.style.cursor='pointer';g.addEventListener('click',ev=>{ev.stopPropagation();converse(a)});g.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();converse(a)}})}return a}
function position(a,p){a.pos={...p};a.node.setAttribute('transform',`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`)}
function clearChoices(){menu.replaceChildren();menu.hidden=true}
function controls(){let box=$('azaraRoomActions');box.replaceChildren();let exit=field(box,'button','← Return to settlement');exit.onclick=close;let reg=field(box,'button','Goods & services');reg.onclick=()=>showOffers();reg.disabled=!current.model.registers.length;
 if(window.RRQ_SETTLEMENT_INSCRIPTIONS?.isSite(current.location,current.settlement)){let read=field(box,'button','Read four-era inscriptions');read.onclick=()=>window.RRQ_SETTLEMENT_INSCRIPTIONS.open(current.location,current.settlement)}
 let speak=field(box,'button','Speak to someone');speak.onclick=()=>{let first=[...actors.values()].find(a=>a.id!=='player');first?converse(first):status('Track a local NPC to speak with them here.')};speak.disabled=actors.size<=1;
}
function offers(record){let result=[],seen=new Set();for(const key of ['goodsAndServices','goods','services','offers','inventory','stock']){let list=record?.[key];if(!list)continue;let rows=Array.isArray(list)?list:Object.entries(list).map(([name,v])=>typeof v==='object'?{name,...v}:{name,amount:v});for(const raw of rows){let x=raw&&typeof raw==='object'?raw:{name:String(raw)},id=x.id||x.name;if(!id||seen.has(id))continue;seen.add(id);result.push(x)}}return result}
function establishedFee(item){let explicitlyFree=item?.free===true||/^free(?:\b|\s)/i.test(String(item.price??'').trim());if(explicitlyFree)return 0;let raw=item?.minorUnits;if(raw==null||raw===''||!Number.isSafeInteger(Number(raw))||Number(raw)<0)return null;let fee=Number(raw);return fee===0?null:fee}
function isServiceOffer(item){let pattern=/service|booking|ticket|permit|ritual|repair|therapy|lesson|passage|transfer|baggage|register/i;return pattern.test(item?.category||'')||pattern.test(item?.name||'')}
function commerce(item){let s=playerState();if(current.model.family==='portal_station'){status('Portal travel requires an Arcane Transit Authority pass, qualifying authority and approved endpoint clearance. Buying a ticket here cannot grant access.');return}if(!s){status('Start a campaign before buying or requesting a service.');return}let fee=establishedFee(item);if(fee===null){status('The price for this offering is not established. Ask the attendant for details.');return}if(s.copper<fee){status(`You need ${fee} Tzorbania units; your current balance is ${s.copper}.`);return}
 const bridge=window.parent.RR_BRIDGE,txid=`room:trade:${current.location.id}:${item.id||item.name}:${s.revision+1}`;
 const service=isServiceOffer(item);
 const ok=bridge.transact(txid,save=>{if(save.copper<fee)return false;save.copper-=fee;if(!service)save.inventory.push({instanceId:`room-${Date.now()}-${save.revision+1}`,catalogId:item.id||`local:${current.location.id}`,name:item.name||'Local goods',category:item.category||'local goods',qty:1,mass:Math.max(0,Number(item.mass)||.5),description:`Acquired at ${current.location.name}; price is sourced from this location.`,sourceStatus:item.source||current.location.sourceStatus});
 save.events.push({id:txid,rev:save.revision+1,year:save.year,day:save.day,text:`${service?'Requested':'Purchased'} ${item.name||'an item'} at ${current.location.name} for ${fee} Tzorbania units.`,sourceStatus:item.source||'location offering'});return true});
 if(ok){cue(player,`I'd like ${item.name}.`);status(`${service?'Service recorded':'Added to inventory'} · ${fee} Tzorbania units. ${item.source||''}`);showOffers()}else status('This transaction could not be saved.');
}
function showOffers(){clearChoices();menu.hidden=false;field(menu,'h3',`${current.location.name} · goods & services`);let offersList=offers(current.location);
 if(!current.model.registers.length){field(menu,'p','This location has no public cash register.');}
 if(!offersList.length)field(menu,'p','No priced goods or services are documented for this location.');
 for(let item of offersList){let line=field(menu,'div',null,'azara-offer');field(line,'span',`${item.name||item.id||'Offering'} · ${item.price??'Price unspecified'}${item.source?' · '+item.source:''}`);let b=field(line,'button',isServiceOffer(item)?'Request':'Purchase');b.disabled=current.model.family==='portal_station'||!current.model.registers.length||establishedFee(item)===null||!playerState();if(establishedFee(item)===null)b.title='The price for this offering is not established.';b.onclick=()=>commerce(item)}
 let closeBtn=field(menu,'button','Close');closeBtn.onclick=clearChoices;
}
const choices=(npc)=>[
 {say:'Listen and ask what they need.',axis:{mercy:40,cooperation:20},trust:1,rep:0,reply:'Thank you for taking the time to hear me.'},
 {say:'Offer honest information and ask for evidence.',axis:{honor:35,lawfulness:15},trust:1,rep:1,reply:'I will share what I know and mark what remains uncertain.'},
 {say:'Suggest a different plan and ask for their consent.',axis:{transformation:30,autonomy:20},trust:0,rep:0,reply:'That might work. Let us consider the consequences.'},
 {say:'Set a boundary and leave the decision with them.',axis:{restraint:25,autonomy:20},trust:0,rep:0,reply:'I understand. You can return to this conversation later.'},
 {say:'[OOC] Repeat the question.',ooc:true,reply:null},
 {say:'[OOC] Leave the conversation.',ooc:true,leave:true}
];
function choice(npc,option){if(option.leave){clearChoices();return}if(option.ooc){cue(npc,npc.question,7);return}let s=playerState(),entry=`room:dialogue:${current.location.id}:${npc.id}:${s?.revision+1||Date.now()}`;
 if(s){const ok=window.parent.RR_BRIDGE.transact(entry,save=>{let remembered=save.npcMemory[npc.id]||{trust:0,interactions:[]};remembered.trust=Math.max(-3,Math.min(3,(remembered.trust||0)+option.trust));remembered.interactions.push({id:entry,at:{year:save.year,day:save.day},locationId:current.location.id,response:option.say});save.npcMemory[npc.id]=remembered;
 const observer=npc.data||{},affiliations=observer.factionIds||[];for(let id of affiliations)save.reputation[id]=Math.max(-3,Math.min(3,(save.reputation[id]||0)+option.rep));
 window.parent.RR_BRIDGE.R.axisEvent(save,{id:entry,axes:option.axis,why:option.say,witness:npc.name});save.events.push({id:entry,rev:save.revision+1,year:save.year,day:save.day,text:`${save.character.name} spoke with ${npc.name} at ${current.location.name}: ${option.say}`,sourceStatus:'player conversation'});return true});if(!ok){status('Conversation could not be saved.');return}}
 else{try{let key=`azara-interior-local:${current.settlement.id}`,log=JSON.parse(localStorage.getItem(key)||'{}');log.axes||={};log.npcMemory||={};log.reputation||={};log.interactions||=[];for(let [axis,delta] of Object.entries(option.axis))log.axes[axis]=Math.max(0,Math.min(3000,(log.axes[axis]??1500)+delta));log.npcMemory[npc.id]=Math.max(-3,Math.min(3,(log.npcMemory[npc.id]||0)+option.trust));for(let id of npc.data?.factionIds||[])log.reputation[id]=Math.max(-3,Math.min(3,(log.reputation[id]||0)+option.rep));log.interactions.push({npcId:npc.id,locationId:current.location.id,response:option.say,axes:option.axis});localStorage.setItem(key,JSON.stringify({...log,interactions:log.interactions.slice(-250)}))}catch{}}
 cue(player,option.say,6);setTimeout(()=>{if(current&&actors.has(npc.id))cue(npc,option.reply,6)},900);status(`${npc.name} remembers your response. ${Object.keys(option.axis).join(', ')} changed; observed faction standing changes when applicable.`);clearChoices();
}
function legacyConverse(npc){clearChoices();menu.hidden=false;let rec=npc.data||{},topic=String(rec.goals?.[0]||current.location.storyHooks?.[0]||'the work here').replace(/[.!?]$/,'');
 npc.question=/^ask about /i.test(topic)?`Would you like to ask me about ${topic.slice(10).toLowerCase()}?`:`Could we discuss ${topic.toLowerCase()}?`;cue(npc,npc.question,10);
 field(menu,'h3',npc.name);field(menu,'p',`${rec.job||'Local resident'} · ${current.location.name}`);field(menu,'p',npc.question);
 for(let option of choices(npc)){let b=field(menu,'button',option.say,'azara-choice');b.onclick=()=>choice(npc,option)}
}
function converse(npc){const S=window.RRQ_SOCiETY;if(!S?.profile(npc.id))return legacyConverse(npc);let loc=current.location.id,c=S.context(npc.id,loc,track().clock().minute);clearChoices();menu.hidden=false;field(menu,'h3',npc.name);field(menu,'p',`${c.p.job} · ${c.p.traits.join(', ')} · ${current.location.name}`);field(menu,'p',c.topic);cue(npc,c.topic,10);field(menu,'p',`Current concern: ${c.activity}. Personal aspiration: ${c.p.goal}`);if(c.lore)field(menu,'p',c.lore);if(c.urgentNeed)field(menu,'p',`Present concern: ${c.urgentNeed}. Your choices do not override their own plans.`);let action=(label,fn)=>{let b=field(menu,'button',label,'azara-choice');b.onclick=fn};let reply=(text)=>{cue(npc,text,9);status(text);converse(npc);cue(npc,text,9)};for(let o of S.options(c))action(o.label,()=>{cue(player,o.label);let result=S.respond(npc.id,loc,o);reply(result.reply)});if(c.scene){field(menu,'h4',c.scene.name);field(menu,'p',c.scene.situation);for(let o of c.scene.options)action(o.label,()=>reply(S.respond(npc.id,loc,o,c.scene).reply))}let bond=S.relation(npc.id),rom=S.romanceInfo(npc.id);field(menu,'h4','Relationships & family');field(menu,'p',`Your connection: ${bond.status} · existing relationship status: ${rom.adult?rom.status:'not applicable'}`);for(let o of S.relationshipOptions(npc.id))action(o.label,()=>reply(S.relationshipAction(npc.id,loc,o.id,o.arg).reply));action('Ask about associates / follow a relationship',()=>track().choose(document,S.bonds(npc.id).filter(b=>b.resolved).map(b=>b.target),'Relationship: '+npc.name));if(playerState()){let meeting=S.appointment(npc.id);if(meeting?.status==='planned')field(menu,'p',`Agreed meeting: ${track().location(meeting.locationId)?.[1]||meeting.locationId} during their usual schedule.`);else action('Ask to meet again during their usual schedule',()=>reply(S.scheduleMeeting(npc.id,loc).reply));}for(let m of S.missionsFor(npc.id)){let st=S.missionStatus(m.id);field(menu,'p',m.title+' — '+m.description+' · '+st);if(st==='unseen')action('Accept assignment',()=>reply(S.acceptMission(m.id,npc.id,loc)?'Assignment accepted.':'Assignment could not be accepted.'));if(st==='active'||st==='ready')action('Report assignment progress',()=>reply(S.completeMission(m.id,npc.id,loc)?'Assignment completed.':'The objective is not yet verified.'))}for(let q of S.questLeads(npc.id,loc))action('Investigate: '+q.title,()=>{if(S.openQuest(q.id))clearChoices();else status('Start a live campaign to pursue this lead.')});for(let thread of S.followupsFor(npc.id,loc))action('Compare evidence for '+thread.name,()=>reply(S.followupScene(npc.id,thread.scene,loc).reply));for(let q of (window.parent.RR_BRIDGE?.D?.quests?.records||[]).filter(q=>playerState()?.quests?.[q.id]?.status==='resolved'&&S.readLedger().events['quest:'+q.id+':outcome']))action('Share what happened in '+q.title,()=>reply(S.shareQuestOutcome(npc.id,q.id,loc).reply));action('Living society journal',()=>S.journal(document));action('Leave conversation',clearChoices)}
function presentNpcRecords(){let t=track(),c=clock();if(!t?.visible)return[];return t.visible(c.minute).filter(x=>x.sid===current.settlement.id&&x.place===current.location.id&&t.has(x.id)).slice(0,8)}
function refreshNPCs(){if(!current)return;let present=presentNpcRecords(),ids=new Set(present.map(n=>n.id));for(let [id,a] of actors)if(id!=='player'&&!ids.has(id)){a.node.remove();actors.delete(id)}
 for(let [i,match] of present.entries()){if(actors.has(match.id))continue;let original=(current.world.npcs||[]).find(n=>n.id===match.id)||window.FixedProvince?.find(match.id)||{};
 let p=nav.route(current.model.entrance.x+40+i*18,current.model.entrance.y-95,nav.start).at(-1)||nav.start;
 let image=track()?.marker?.(document,match.id,match.n);let a=actor(match.id,original.name||match.n?.[0]||'Local resident',p,false,image);a.data=window.RRQ_SOCiETY?.record(match.id)||original;a.random=i+1;cue(a,`Welcome to ${current.location.name}.`,3)}
 controls();}
function stepAlong(a,speed){if(!a?.way?.length)return;let p=a.way[0],dx=p.x-a.pos.x,dy=p.y-a.pos.y,dist=Math.hypot(dx,dy);if(dist<speed){position(a,p);a.way.shift()}else position(a,{x:a.pos.x+dx/dist*speed,y:a.pos.y+dy/dist*speed})}
function tick(ms){if(!current)return;let dt=Math.min(45,ms-(last||ms));last=ms;stepAlong(player,Math.max(1,dt*.16));for(let a of actors.values())if(a!==player)stepAlong(a,Math.max(.5,dt*.04));
 if(ms-npcPulse>6000){npcPulse=ms;for(let a of actors.values()){if(a===player||a.way.length)continue;let seed=(ms/6013+a.random*105.7)%1;let x=150+seed*(current.model.core-300),y=220+((a.random*281+ms/31)%Math.max(100,current.model.height-480));let route=nav.route(x,y,a.pos);if(route.length)a.way=route}}if(ms-clockPulse>2500){clockPulse=ms;refreshNPCs()}
 frame=requestAnimationFrame(tick)}
function coord(ev){let sp=scene.svg.createSVGPoint();sp.x=ev.clientX;sp.y=ev.clientY;let p=sp.matrixTransform(scene.svg.getScreenCTM().inverse());return {x:p.x,y:p.y}}
function move(e){if(e.target.closest('[data-register],.azara-actor'))return;let p=coord(e),route=nav.route(p.x,p.y,player.pos);if(route.length){player.way=route;status(`Walking through ${current.location.name}.`)}else status('That route is blocked by a wall or furnishing. Choose an open floor area.')}
function step(dx,dy){if(!current||!player||!dx&&!dy)return false;let distance=Math.hypot(dx,dy),p={x:player.pos.x+dx/distance*15,y:player.pos.y+dy/distance*15};if(!E.walkable(current.model,p.x,p.y,9))return false;player.way=[];position(player,p);return true}
function key(e){if(!current||e.target.closest('button,input,select,textarea'))return;if(e.key==='Escape'){close();return}let delta={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],w:[0,-1],s:[0,1],a:[-1,0],d:[1,0]}[e.key];if(!delta)return;e.preventDefault();step(...delta)}
document.addEventListener('keydown',key);
function close(){cancelAnimationFrame(frame);frame=0;current=null;scene=null;nav=null;actors.clear();player=null;clearChoices();shell.hidden=true;last=0;$('visitLocation')?.focus()}
async function load(){if(catalog)return catalog;const api=window.FixedProvince;if(!api)throw Error('Map data is not ready yet.');catalog=JSON.parse(await api.archive.text('interiors.json'));return catalog}
async function open(location,settlement){if(!location||!settlement)return;try{const campaign=playerState();if(campaign&&campaign.location?.settlementId!==settlement.id)throw Error(`Travel to ${settlement.name} before entering its buildings.`);
 let data=await load(),entry=data.entries[location.id];if(!entry)throw Error(data.npcOnly?.includes(location.id)?'This outdoor site is an NPC schedule destination, without a player interior.':'No approved interior definition for this location.');
 let family=entry[0],palette=E.palettes.find(p=>p.name===settlement.biome);if(!palette)throw Error('Unknown biome '+settlement.biome);
 let seed=`${settlement.id}|${settlement.biome}|${location.type}|${location.id}`;let model=E.generate(family,palette.name,seed,Boolean(entry[1]),entry[3]||null);
 if(model.modules?.length){model=E.withModuleAccess(model,({room,module,door})=>{const access=door.proposedAccess||room.proposedAccess||module.proposedAccess;
   if(access==='public')return true;
   const grants=campaign?.flags?.interiorAccess?.[location.id];
   return Array.isArray(grants)&&(['all',module.id,room.id].some(x=>grants.includes(x)))||grants===true;
 });}
 let previous=window.FixedProvince;
 current={location,settlement,model,world:previous?.world||{npcs:[]}};window.RRQ_SOCiETY?.markVisit(location.id,settlement.id);shell.hidden=false;clearChoices();$('azaraRoomTitle').textContent=location.name;$('azaraRoomSource').textContent=`${settlement.name} · ${palette.name} · ${location.type} · ${entry[2]||'source assignment'}`;
 scene=E.render(drawing,model,{onRegister:showOffers});nav=E.navigation(model);if(!nav.start)throw Error('Entrance has no navigable floor.');actors.clear();player=actor('player',playerName(),nav.start,true);scene.svg.addEventListener('click',move);refreshNPCs();status(`Entered ${location.name}. Click an open floor or use the arrow/WASD keys. Registers and tracked NPCs are interactive.`);last=0;cancelAnimationFrame(frame);frame=requestAnimationFrame(tick);$('azaraRoomClose').focus();
 }catch(e){const message=`Interior could not open: ${e.message}`;status(message);if(shell.hidden&&$('notice'))$('notice').textContent=message;console.error('Azara interior',e)}}
 $('azaraRoomClose').addEventListener('click',close);
 window.AzaraRooms={open,close,step,get current(){return current}};
})();

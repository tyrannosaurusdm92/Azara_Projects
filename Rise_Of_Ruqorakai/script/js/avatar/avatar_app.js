/* Rise of Ruqorakai – transparent WebP atlas editor (offline, no SVG). */
(()=>{
 'use strict';
 const DATA=window.RUQ_AVATAR_DATA;if(!DATA){console.error('Ruqorakai avatar manifest missing');return;}
 const $=id=>document.getElementById(id);
 const STORAGE='rise-of-ruqorakai-avatar-v1';
 const CATEGORIES=[['appearance','Appearance'],['armor','Armor'],['weapons','Weapons'],['items','Items'],['relics','Relics'],['spells','Spells'],['psionics','Psionics'],['racial','Racial'],['class','Class'],['forms','Forms'],['potions','Potions'],['archery','Archery'],['techniques','Techniques']];
 const isAbility=x=>Boolean(x&&x.requires_unlock);
 const escapeHTML=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const ITEM=new Map(DATA.items.map(i=>[i.id,i]));
 const LINEAGE=new Map(DATA.lineages.map(x=>[x.id,x]));
 const normalizeSpecies=s=>String(s||'').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]/g,'');
 const raceAtlasFor=line=>DATA.race_atlases?.find(a=>normalizeSpecies(a.species)===normalizeSpecies(line?.species));
 const DEFAULT=()=>({schema:3,lineage:'',variant:0,pose:0,raceSpriteIndex:0,formFrame:0,soulForm:'',environment:{inWater:false},appearance:{presentation:'androgynous',skinTone:0,hairStyle:0,hairColor:0,eyeColor:0,facialHair:0},faces:{eyes:0,mouth:0,hair:0,markings:0,horns:0},owned:{},learned:{},equipped:{}});
 function stateInit(){let val;try{val=JSON.parse(localStorage.getItem(STORAGE)||'null')}catch(e){}const d=DEFAULT();if(val&&typeof val==='object'){
    if(val.faces&&typeof val.faces==='object')Object.assign(d.faces,val.faces);
    if(typeof val.environment?.inWater==='boolean')d.environment.inWater=val.environment.inWater;
    if(val.appearance&&typeof val.appearance==='object')Object.assign(d.appearance,val.appearance);
    for(const k of ['lineage','variant','pose','raceSpriteIndex','formFrame','soulForm','motion'])if(val[k]!==undefined)d[k]=val[k];
    for(const k of ['owned','learned','equipped'])if(val[k]&&typeof val[k]==='object')d[k]=val[k];
 }return d;}
 let S=stateInit(),previewId='',category='armor',searchTerm='',page=0,dialogOpen=false;
 const PRESENTATIONS=['feminine','masculine','androgynous'];
 const formId=id=>DATA.form_aliases?.[id]||ITEM.get(id)?.form_id||id;
 const formRecord=it=>ITEM.get(formId(it?.id));
 const isForm=it=>it?.slot==='form';
 const innate=()=>{const line=LINEAGE.get(S.lineage);return Boolean($('species')?.value&&line&&[line.species,...(line.parents||[])].some(x=>normalizeSpecies(x)==='deorbasun'));};
 const classEligible=()=>Boolean(window.RuqorakaiCharacterSheet?.getShapeshiftClass?.());
 const canSeeForm=it=>{const r=formRecord(it);return Boolean(r?.form_eligible&&(innate()||classEligible()&&(r.spell_id||S.learned[r.id])));};
 const classLearned=it=>{const r=formRecord(it);return Boolean(classEligible()&&r?.form_eligible&&(S.learned[r.id]||r.spell_id&&S.learned[r.spell_id]));};
 const canEquipForm=it=>canSeeForm(it)&&(it.category==='spells'?classLearned(it):innate()&&S.soulForm===formId(it.id)||classLearned(it));
 const canSeeItem=it=>Boolean(it&&(!isForm(it)||(it.category==='spells'?classEligible()&&formRecord(it)?.form_eligible:canSeeForm(it)))); 
 function migrateForms(){
   S.learned={...(S.learned||{})};S.equipped={...(S.equipped||{})};
   for(const [id,on] of Object.entries(S.learned)){const key=formId(id);if(key!==id&&on)S.learned[key]=true;if(DATA.form_aliases?.[id])delete S.learned[id];}
   if(S.equipped.spell&&ITEM.get(S.equipped.spell)?.slot==='form'){S.equipped.form=formId(S.equipped.spell);delete S.equipped.spell;}
   if(S.equipped.form)S.equipped.form=formId(S.equipped.form);
   if(S.soulForm)S.soulForm=formId(S.soulForm);
 }
 function enforceFormAccess(){
   if(S.equipped.form&&!canEquipForm(ITEM.get(S.equipped.form)))delete S.equipped.form;
   if(previewId&&!canSeeItem(ITEM.get(previewId)))previewId='';
   if(category==='forms'&&!innate()&&!classEligible()){category='appearance';page=0;}
 }
 function setPresentation(value){if(!PRESENTATIONS.includes(value))return false;S.appearance.presentation=value;window.RuqorakaiCharacterSheet?.setGenderPresentation?.(value);if(category==='appearance')renderAppearance();persist();return true;}
 function syncCharacterOptions(){const value=$('genderPresentation')?.value;if(PRESENTATIONS.includes(value))S.appearance.presentation=value;enforceFormAccess();if(dialogOpen||category==='appearance')renderCategory();persist();}
 migrateForms();
 const atlasCache=new Map();
 const pendingAtlases=new Map();
 let redrawQueued=false,renderError='';
 function queueDraw(){if(redrawQueued)return;redrawQueued=true;requestAnimationFrame(()=>{redrawQueued=false;drawAll();if(studioCanvas?.isConnected)studioRender(studioCanvas);});}
 window.RUQ_REGISTER_ATLAS=(path,uri)=>{const im=pendingAtlases.get(path);if(im){pendingAtlases.delete(path);im.src=uri;}};
 function imageFor(path){
   if(!path)return null;
   if(!atlasCache.has(path)){
     const im=new Image();im.decoding='async';im.onload=queueDraw;const fail=()=>{renderError='Unable to load avatar sprite: '+path;for(const id of ['avatarStatus','avatarEquipStatus'])if($(id))$(id).textContent=renderError;console.error(renderError);};im.onerror=fail;atlasCache.set(path,im);
     if(window.RUQ_AVATAR_PIXELS?.[path])im.src=window.RUQ_AVATAR_PIXELS[path];
     else if(/assets\/images\/(complete_sprites|bestiary_pose_sheets)\//.test(path)){
       window.RRQ_ART_PACK_LOAD?.(path).then(url=>{im.src=url||path}).catch(()=>{im.src=path;});
     }else im.src=path;
   }return atlasCache.get(path);
 }
 function sprite(ctx,path,col,row,opacity=1){
   const im=imageFor(path);if(!im.complete||!im.naturalWidth)return;
   ctx.save();ctx.globalAlpha=opacity;
   ctx.drawImage(im,col*(64+DATA.frame.gutter),row*(80+DATA.frame.gutter),64,80,0,0,64,80);
   ctx.restore();
 }
 function drawRaceAtlasSprite(ctx,atlas,index,destX=0,destY=0,destW=64,destH=80){
   if(!atlas)return;
   const im=imageFor(atlas.sheet);if(!im.complete||!im.naturalWidth)return;
   const frameCount=Math.max(1,Number(atlas.frames)||Number(atlas.columns)*Number(atlas.rows)||1);
   const n=Math.max(0,Math.min(frameCount-1,Number(index)||0));
   const col=n%atlas.columns,row=Math.floor(n/atlas.columns);
   const sx=Math.round(col*im.naturalWidth/atlas.columns),ex=Math.round((col+1)*im.naturalWidth/atlas.columns);
   const sy=Math.round(row*im.naturalHeight/atlas.rows),ey=Math.round((row+1)*im.naturalHeight/atlas.rows);
   const sw=Math.max(1,ex-sx),sh=Math.max(1,ey-sy),scale=Math.min(destW/sw,destH/sh);
   const dw=sw*scale,dh=sh*scale;
   ctx.drawImage(im,sx,sy,sw,sh,destX+(destW-dw)/2,destY+(destH-dh)/2,dw,dh);
 }
 function drawRacePicker(){
   const canvas=$('avatarRaceSpritePicker');if(!canvas)return;
   const ctx=canvas.getContext('2d');if(!ctx)return;
   ctx.imageSmoothingEnabled=false;ctx.clearRect(0,0,60,60);
   const layer=document.createElement('canvas');layer.width=64;layer.height=80;
   draw(layer);if(layer.dataset.renderState==='ready')ctx.drawImage(layer,0,0,64,80,6,0,48,60);
 }
 function draw(canvas,showTryOn=false){if(!canvas)return;
   const ctx=canvas.getContext('2d',{alpha:true});if(!ctx)return;
   const layer=document.createElement('canvas');layer.width=64;layer.height=80;
   const lc=layer.getContext('2d',{willReadFrequently:true});lc.imageSmoothingEnabled=false;
   const line=LINEAGE.get(S.lineage)||DATA.lineages[0],raceAtlas=raceAtlasFor(line);
   const candidate=showTryOn&&previewId?ITEM.get(previewId):null;const selected=canSeeItem(candidate)?candidate:null;
   const chosen={...S.equipped};if(chosen.form&&!canEquipForm(ITEM.get(chosen.form)))delete chosen.form;if(selected)chosen[selected.slot]=isForm(selected)?formId(selected.id):selected.id;
   let painted=false;
   try{painted=window.RuqorakaiFitted.draw(lc,{data:DATA,itemsById:ITEM,state:S,line,raceAtlas,chosen,imageFor,legacySprite:sprite,drawRaceAtlasSprite,gear:window.RUQ_RACE_GEAR});}
   catch(err){console.error('Avatar rendering failed',err);const status=$(showTryOn?'avatarEquipStatus':'avatarStatus');if(status)status.textContent='Equipment rendering failed; last successful preview retained.';canvas.dataset.renderState='error';return;}
   canvas.dataset.renderState=painted?'ready':'loading';
   if(painted){ctx.imageSmoothingEnabled=false;ctx.clearRect(0,0,canvas.width,canvas.height);ctx.drawImage(layer,0,0);canvas.dataset.loadout=layer.dataset.loadout||'';}
   const status=$(showTryOn?'avatarEquipStatus':'avatarStatus');if(!painted&&status)status.textContent=renderError||'Loading exact body-based equipment frame…';
 }
 function drawAll(){draw($('avatarPreviewCanvas'));draw($('avatarEquipPreviewCanvas'),true);drawRacePicker();drawItemIcons();updateStatus();}
 function persist(){try{localStorage.setItem(STORAGE,JSON.stringify(S))}catch(e){}drawAll();updateStatus();}
 function updateStatus(){const a=$('avatarStatus');const b=$('avatarEquipStatus');const line=LINEAGE.get(S.lineage);const num=Object.keys(S.equipped).filter(k=>S.equipped[k]).length;
   const atlas=raceAtlasFor(line);
   const baked=window.RUQ_COMPLETE_SPRITES?.lineages[line?.id];
   const baseInfo=baked?' · complete equipped sprite atlas':'';
   const waterInfo=baked?.aquaticPresentations?(S.environment.inWater?' · aquatic tail':' · land legs'):'';
   const formActive=Boolean(S.equipped.form);
   const info=`${line?line.species+' · '+line.bloodline:'Choose a species'}${baseInfo}${waterInfo} | ${num} equipped${formActive?' · ordinary gear hidden in creature form':''} | ${Object.keys(S.learned).filter(x=>S.learned[x]).length} learned abilities`;
   const names=Object.values(S.equipped).map(id=>ITEM.get(id)?.name).filter(Boolean).join(', ');for(const [status,canvas,isStudio] of [[a,$('avatarPreviewCanvas'),false],[b,$('avatarEquipPreviewCanvas'),true]])if(status){const rs=canvas?.dataset.renderState;status.textContent=info+(names?' · '+names:'')+(isStudio&&previewId?' · Trying on '+(ITEM.get(previewId)?.name||previewId):'')+(rs==='loading'?' · Loading selected body frame…':rs==='error'?' · Render error':rs==='ready'?' · Frame ready':'');if(renderError&&rs!=='ready')status.textContent+=' · '+renderError;}
 }
 function effectiveLineages(){const sp=$('species')?.value||'',mix=$('heritage')?.value||'';
   const mixed=DATA.lineages.filter(x=>x.mixed&&normalizeSpecies(x.species)===normalizeSpecies(mix)&&x.parents?.some(p=>normalizeSpecies(p)===normalizeSpecies(sp)));
   if(mixed.length)return mixed;
   const all=DATA.lineages.filter(x=>!x.mixed&&normalizeSpecies(x.species)===normalizeSpecies(sp));
   return all.length?all:DATA.lineages.filter(x=>!x.mixed&&x.species===DATA.lineages[0].species);
 }
 function syncLineageOptions(){const lines=effectiveLineages();const el=$('avatarBloodline');if(!el)return;
   if(!lines.some(x=>x.id===S.lineage))S.lineage=lines[0]?.id||DATA.lineages[0].id;
   el.replaceChildren(...lines.map(item=>{const o=document.createElement('option');o.value=item.id;o.textContent=item.bloodline;o.title=item.description||'';return o}));
   el.value=S.lineage;
   if($('avatarLineage'))$('avatarLineage').textContent=(LINEAGE.get(S.lineage)?.species||'')+' / '+(LINEAGE.get(S.lineage)?.bloodline||'');
   syncCharacterOptions();
 }
 function setOwnedItem(id,on=true){const it=ITEM.get(id);if(!it||isAbility(it))return false;
   if(on)S.owned[id]=true;else{delete S.owned[id];if(S.equipped[it.slot]===id)delete S.equipped[it.slot]};persist();return true;
 }
 function setLearnedAbility(id,on=true){const it=ITEM.get(id)||ITEM.get(formId(id));if(!it||!isAbility(it))return false;
   if(isForm(it)){
     const r=formRecord(it);if(!r?.form_eligible)return false;
     if(on&&(it.category==='spells'?!classEligible():!innate()&&!classEligible()))return false;
     if(on&&innate()&&it.category==='forms'){S.soulForm=r.id;}
     else if(on){S.learned[r.id]=true;if(r.spell_id)S.learned[r.spell_id]=true;}
     else{if(S.soulForm===r.id)S.soulForm='';delete S.learned[r.id];if(r.spell_id)delete S.learned[r.spell_id];}
     enforceFormAccess();persist();return true;
   }
   if(on)S.learned[id]=true;else{delete S.learned[id];if(S.equipped[it.slot]===id)delete S.equipped[it.slot];}persist();return true;
 }
 function equip(id){const it=ITEM.get(id)||ITEM.get(formId(id));if(!it)return false;
   if(isForm(it)){if(!canEquipForm(it))return false;S.equipped.form=formId(it.id);}
   else{if(!(isAbility(it)?S.learned[id]:S.owned[id]))return false;S.equipped[it.slot]=id;}
   persist();return true;
 }
 function unequip(slot){if(!S.equipped[slot])return false;delete S.equipped[slot];persist();return true;}
 function openDialog(){const dialog=$('avatarEquipDialog');if(!dialog)return;
   previewId='';dialogOpen=true;dialog.showModal();renderCategory();drawAll();}
 function closeDialog(){previewId='';dialogOpen=false;if($('avatarEquipDialog')?.open)$('avatarEquipDialog').close();drawAll();}
 function renderCategory(){const el=$('avatarEquipTabs');if(!el)return;
   enforceFormAccess();el.innerHTML=CATEGORIES.filter(([id])=>id!=='forms'||innate()||classEligible()).map(([id,label])=>`<button type="button" class="avatar-tab ${id===category?'selected':''}" data-category="${id}">${escapeHTML(label)}${id==='forms'?' ('+DATA.items.filter(it=>it.category==='forms'&&canSeeItem(it)).length+')':DATA.category_counts[id]?' ('+DATA.category_counts[id]+')':''}</button>`).join('');
   $('avatarAppearance').hidden=category!=='appearance';$('avatarItems').hidden=category==='appearance';
   if(category==='appearance')renderAppearance();else renderItems();
 }
 function renderAppearance(){const container=$('avatarAppearance');const line=LINEAGE.get(S.lineage)||DATA.lineages[0];const atlas=raceAtlasFor(line);
   const ancestry=[line.species,...(line.parents||[])].join(' ').toLowerCase();
   const applicable=/aza|azrahai|gandirosha|garuraqets|gwynis|iamhazira|kalus|panolima|tamhiogal|volsarii/.test(ancestry);
   const beard=/aza|iamhazira|zirramunis|gandirosha/.test(ancestry);
   const labels={skinTone:['Light','Medium','Deep'],hairStyle:['Short','Swept','Side braid','Topknot','Long braid'],hairColor:['Dark','Chestnut','Golden','Silver','Slate'],eyeColor:['Brown','Green','Blue','Violet','Amber'],facialHair:['None','Stubble','Goatee','Full beard']};
   const select=(key,title)=>`<label class="avatar-control">${title}<select data-appearance="${key}">${labels[key].map((n,i)=>`<option value="${i}" ${Number(S.appearance[key])===i?'selected':''}>${escapeHTML(n)}</option>`).join('')}</select></label>`;
   const presentations=['Feminine','Masculine','Androgynous'];
   let html=`<label class="avatar-control">Visual presentation<select data-appearance="presentation">${presentations.map(n=>`<option value="${n.toLowerCase()}" ${S.appearance.presentation===n.toLowerCase()?'selected':''}>${n}</option>`).join('')}</select></label>`;
   if(window.RUQ_COMPLETE_SPRITES?.lineages[line.id]?.aquaticPresentations)html+=`<label class="avatar-control">Current environment<select data-environment="inWater"><option value="false" ${!S.environment.inWater?'selected':''}>On land · legs</option><option value="true" ${S.environment.inWater?'selected':''}>In water · betta tail</option></select></label>`;
   html+=select('skinTone','Skin tone');
   if(applicable)html+=select('hairStyle','Hair style')+select('hairColor','Hair color');
   html+=select('eyeColor','Eye color');
   if(beard)html+=select('facialHair','Facial hair');
   html+='<canvas id="avatarRaceSpritePicker" width="60" height="60" aria-label="Current complete sprite" role="img"></canvas>';
   html+='<p class="avatar-help avatar-appearance-help">Visual presentation is independent of gender identity. Armor and primary weapon use a finished full-body frame; offhand gear and carried items are fitted to it. Creature forms use bestiary sheets; spells and psionics remain effects.</p>';
   container.innerHTML=html;drawRacePicker();
 }
 function renderItems(){const container=$('avatarItems');const matching=DATA.items.filter(it=>it.category===category&&canSeeItem(it)&&(!searchTerm||(it.name+' '+it.description+' '+it.id).toLowerCase().includes(searchTerm)));
   const maxPage=Math.max(0,Math.ceil(matching.length/24)-1);page=Math.max(0,Math.min(page,maxPage));
   const count=$('avatarResultCount');if(count)count.textContent=matching.length+' entries';
   const entries=matching.slice(page*24,page*24+24);
   container.innerHTML=entries.length?entries.map(it=>{
     const unlocked=isForm(it)?canEquipForm(it):Boolean((isAbility(it)?S.learned:S.owned)[it.id]);const selected=S.equipped[it.slot]===(isForm(it)?formId(it.id):it.id);
     const cost=it.price_minor==null?'':` · ${Number(it.price_minor)} Tzorbania-units`;
     return `<article class="avatar-item" data-item="${escapeHTML(it.id)}"><canvas width="64" height="80" data-icon="${escapeHTML(it.id)}" aria-hidden="true"></canvas><div class="avatar-item-detail"><strong>${escapeHTML(it.name)}</strong><small>${escapeHTML(it.slot)}${cost}</small><span title="${escapeHTML(it.description)}">${escapeHTML(it.description||'Visual catalog entry')}</span><div class="avatar-item-actions"><button type="button" data-action="unlock" data-id="${escapeHTML(it.id)}" class="avatar-small">${isForm(it)&&innate()&&it.category==='forms'?(S.soulForm===formId(it.id)?'Release soul form':'Choose soul form'):unlocked?(isAbility(it)?'Forget':'Remove owned'):(isAbility(it)?'Learn':'Add to inventory')}</button><button type="button" data-action="equip" data-id="${escapeHTML(it.id)}" class="avatar-small" ${!unlocked?'disabled':''}>${selected?'Unequip':'Equip'}</button><button type="button" data-action="preview" data-id="${escapeHTML(it.id)}" class="avatar-small">Preview</button></div></div></article>`;
   }).join(''):'<p>No catalog entries match this search.</p>';
   $('avatarPagination').innerHTML=`<button type="button" id="avatarPagePrev" ${page===0?'disabled':''}>Previous</button><span>Page ${page+1} / ${maxPage+1}</span><button type="button" id="avatarPageNext" ${page>=maxPage?'disabled':''}>Next</button>`;
   drawItemIcons();
 }
 function drawItemIcons(){const container=$('avatarItems');if(!container)return;
   const line=LINEAGE.get(S.lineage)||DATA.lineages[0],raceAtlas=raceAtlasFor(line);
   const book=window.RUQ_COMPLETE_SPRITES,beasts=window.RUQ_COMPLETE_BESTIARY;
   for(const can of container.querySelectorAll('canvas[data-icon]')){
     const obj=ITEM.get(can.dataset.icon);if(!obj)continue;
     const ctx=can.getContext('2d');ctx.clearRect(0,0,64,80);ctx.imageSmoothingEnabled=false;
     if((obj.category==='armor'||obj.category==='weapons')&&book?.lineages[line.id]){
       window.RuqorakaiFitted.drawEquipmentOnly(ctx,{line,state:S,imageFor,itemsById:ITEM},obj);continue;
     }
     if(isForm(obj)&&beasts?.creatures[obj.bestiary_id]){
       const im=imageFor(beasts.creatures[obj.bestiary_id].sheet);if(im.complete&&im.naturalWidth)ctx.drawImage(im,0,0,60,60,2,10,60,60);continue;
     }
     if(isForm(obj))continue;const ref=obj.fitted_sprite;if(!ref)continue;const im=imageFor(ref.sheet);if(!im.complete||!im.naturalWidth)continue;
     ctx.imageSmoothingEnabled=false;ctx.clearRect(0,0,64,80);ctx.drawImage(im,ref.col*ref.pitch+ref.inset,ref.row*ref.pitch+ref.inset,ref.size,ref.size,8,16,48,48);
   }
 }
 function install(){
   $('avatarEquipButton').addEventListener('click',openDialog);
   $('avatarCloseButton').addEventListener('click',closeDialog);
   $('avatarEquipDialog').addEventListener('close',()=>{dialogOpen=false;previewId='';drawAll();updateStatus();});
   $('avatarBloodline').addEventListener('change',e=>{S.lineage=e.target.value;syncCharacterOptions();if($('avatarLineage'))$('avatarLineage').textContent=(LINEAGE.get(S.lineage)?.species||'')+' / '+(LINEAGE.get(S.lineage)?.bloodline||'');});
   for(const id of ['species','heritage'])$(id)?.addEventListener('change',syncLineageOptions);
   document.addEventListener('ruq-lineage-change',syncLineageOptions);
   document.addEventListener('ruq-character-options-change',syncCharacterOptions);
   $('genderPresentation')?.addEventListener('change',e=>setPresentation(e.target.value));
   $('avatarEquipTabs').addEventListener('click',e=>{const t=e.target.closest('[data-category]');if(!t)return;category=t.dataset.category;page=0;previewId='';renderCategory();drawAll();});
   $('avatarAppearance').addEventListener('change',e=>{const t=e.target;
     if(t.dataset.appearance==='presentation'){setPresentation(t.value);return;}
     if(t.dataset.appearance)S.appearance[t.dataset.appearance]=+t.value;
     else if(t.dataset.environment==='inWater')S.environment.inWater=t.value==='true';
     else if(t.id==='avatarVariant')S.variant=+t.value;
     else if(t.id==='avatarPose')S.pose=+t.value;
     else if(t.id==='avatarRaceSpriteIndex'){S.raceSpriteIndex=+t.value;const readout=$('avatarRaceSpriteReadout');if(readout)readout.textContent=`${S.raceSpriteIndex+1} of ${raceAtlasFor(LINEAGE.get(S.lineage)||DATA.lineages[0])?.frames||432}`;}
     else if(t.dataset.face)S.faces[t.dataset.face]=+t.value;
     else return;
     persist();
   });
   $('avatarItems').addEventListener('click',e=>{const t=e.target.closest('[data-action]');if(!t)return;
     const id=t.dataset.id;const it=ITEM.get(id);if(!canSeeItem(it))return;
     if(t.dataset.action==='unlock'){const was=isForm(it)?(innate()&&it.category==='forms'?S.soulForm===formId(id):classLearned(it)):isAbility(it)?S.learned[id]:S.owned[id];isAbility(it)?setLearnedAbility(id,!was):setOwnedItem(id,!was);}
     if(t.dataset.action==='equip'){if(S.equipped[it.slot]===(isForm(it)?formId(id):id))unequip(it.slot);else equip(id);}
     if(t.dataset.action==='preview'){previewId=previewId===id?'':id;drawAll();updateStatus();}
     renderItems();
   });
   $('avatarSearch').addEventListener('input',e=>{searchTerm=e.target.value.toLowerCase().trim();page=0;if(category!=='appearance')renderItems();});
   $('avatarPagination').addEventListener('click',e=>{if(e.target.id==='avatarPagePrev')page=Math.max(0,page-1);if(e.target.id==='avatarPageNext')page++;renderItems();});
   $('avatarClearPreview').addEventListener('click',()=>{previewId='';drawAll();updateStatus();});
   $('avatarExport').addEventListener('click',()=>{
     const data={format:'ruqorakai-character-avatar-1',sheet:window.RuqorakaiCharacterSheet?.getSnapshot?.()||null,avatar:structuredClone(S)};
     const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});const a=document.createElement('a');const url=URL.createObjectURL(blob);a.href=url;a.download='Ruqorakai_Character_and_Avatar.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
   });
   $('avatarImport').addEventListener('change',async(e)=>{
     const file=e.target.files?.[0];if(!file)return;
     try{const obj=JSON.parse(await file.text());if(!obj.avatar||obj.format!=='ruqorakai-character-avatar-1')throw Error('Not a Ruqorakai avatar export');
       S=DEFAULT();Object.assign(S,obj.avatar);S.faces={...DEFAULT().faces,...S.faces};S.appearance={...DEFAULT().appearance,...S.appearance};S.environment={inWater:S.environment?.inWater===true};migrateForms();
       if(obj.sheet&&window.RuqorakaiCharacterSheet?.importSnapshot){obj.sheet.fields={...(obj.sheet.fields||{}),genderPresentation:obj.sheet.fields?.genderPresentation||S.appearance.presentation};window.RuqorakaiCharacterSheet.importSnapshot(obj.sheet);}else window.RuqorakaiCharacterSheet?.setGenderPresentation?.(S.appearance.presentation);
       // applyGameplayUpdate only accepts partial gameplay patches; do not claim a full sheet import.
       localStorage.setItem(STORAGE,JSON.stringify(S));syncLineageOptions();renderCategory();persist();alert('Character sheet and avatar imported.');
     }catch(err){alert('Could not import avatar: '+err.message)}e.target.value='';
   });
   syncLineageOptions();renderCategory();drawAll();
 }
 // Native application integration: ownership and unlocks should be granted only by trusted gameplay code.

 function studioMotion(){const m=S.motion||{};return {direction:['front','back','left','right'].includes(m.direction)?m.direction:'front',phase:Math.max(0,Math.min(3,Math.trunc(Number(m.phase)||0))),mode:['walk','flight','swim'].includes(m.mode)?m.mode:'walk'};}
 function studioAppearance(p){if(!p||typeof p!=='object')return false;const next={...S.appearance};if(PRESENTATIONS.includes(p.presentation))next.presentation=p.presentation;for(const [k,max] of Object.entries({skinTone:2,hairStyle:4,hairColor:4,eyeColor:4,facialHair:3})){if(Number.isInteger(p[k])&&p[k]>=0&&p[k]<=max)next[k]=p[k];}if(JSON.stringify(next)!==JSON.stringify(S.appearance)){S.appearance=next;persist();}return true;}
 function studioMotionSet(direction,phase,mode){if(!['front','back','left','right'].includes(direction)||!['walk','flight','swim'].includes(mode)||!Number.isInteger(phase)||phase<0||phase>3)return false;S.motion={direction,phase,mode};S.formFrame=phase;persist();return true;}
 function studioRestore(v){if(!v||typeof v!=='object')return false;if(effectiveLineages().some(x=>x.id===v.lineage))S.lineage=v.lineage;for(const [k,max] of Object.entries({variant:7,pose:23,raceSpriteIndex:431,formFrame:23})){if(Number.isInteger(v[k])&&v[k]>=0&&v[k]<=max)S[k]=v[k];}if(typeof v.environment?.inWater==='boolean')S.environment.inWater=v.environment.inWater;studioAppearance(v.appearance);if(v.motion)studioMotionSet(v.motion.direction,v.motion.phase,v.motion.mode);persist();return true;}
 function studioVisuals(chosen,soulForm,unlockedIds){const next={},before=JSON.stringify([S.equipped,S.soulForm,S.learned]);const known=Object.create(null);for(const id of Array.isArray(unlockedIds)?unlockedIds:[]){const it=ITEM.get(id);if(it&&isAbility(it)){known[id]=true;known[formId(id)]=true;}}S.learned=known;S.soulForm=innate()&&ITEM.get(formId(soulForm))?.form_eligible?formId(soulForm):'';for(const [slot,id] of Object.entries(chosen||{})){const it=ITEM.get(id)||ITEM.get(formId(id));if(!it)continue;if(isForm(it)){if(canEquipForm(it))next.form=formId(it.id);}else if(it.slot===slot||slot==='weapon'&&it.category==='weapons'){next[it.slot]=it.id;}}S.equipped=next;if(before!==JSON.stringify([S.equipped,S.soulForm,S.learned]))persist();return true;}
 function studioContext(){const f=window.RuqorakaiCharacterSheet?.getSnapshot?.()?.fields||{};return {name:String(f.characterName||f.name||''),lineage:S.lineage,shapeshiftClass:classEligible(),presentation:S.appearance.presentation,appearance:{...S.appearance},motion:studioMotion(),inWater:S.environment.inWater};}
 let studioCanvas=null;
 function directionalFrame(canvas,motion){if(!canvas)return false;const layer=document.createElement('canvas');layer.width=64;layer.height=80;const ctx=layer.getContext('2d',{willReadFrequently:true}),line=LINEAGE.get(S.lineage)||DATA.lineages[0],chosen={...S.equipped};if(chosen.form&&!canEquipForm(ITEM.get(chosen.form)))delete chosen.form;const ok=window.RuqorakaiFitted.drawDirectional?.(ctx,{state:{...S,motion},line,chosen,imageFor,itemsById:ITEM});if(!ok)return false;const c=canvas.getContext('2d');c.imageSmoothingEnabled=false;c.clearRect(0,0,canvas.width,canvas.height);c.drawImage(layer,0,0,canvas.width,canvas.height);canvas.dataset.renderState='ready';return true;}
 function studioRender(canvas){if(!canvas)return false;studioCanvas=canvas;if(directionalFrame(canvas,studioMotion()))return true;draw(canvas);return canvas.dataset.renderState==='ready';}
 function studioContactSheet(){const canvas=document.createElement('canvas');canvas.width=256;canvas.height=480;const ctx=canvas.getContext('2d'),tile=document.createElement('canvas');tile.width=64;tile.height=80;for(let n=0;n<24;n++){const row=Math.floor(n/4),phase=n%4;if(!directionalFrame(tile,{direction:['front','back','left','right'][row]||'front',phase,mode:row===4?'flight':row===5?'swim':'walk'}))return null;ctx.drawImage(tile,phase*64,row*80);}return canvas;}


 window.RuqorakaiAvatar={
   getCharacterContext:studioContext,applyStudioVisuals:studioVisuals,renderStudio:studioRender,setAppearancePatch:studioAppearance,setMotion:studioMotionSet,restoreCampaignAppearance:studioRestore,getLegacyState:()=>JSON.parse(JSON.stringify(S)),equippedContactSheet:studioContactSheet,
   getState:()=>JSON.parse(JSON.stringify(S)),
   setOwnedItem,setLearnedAbility,equip,unequip,setPresentation,
   setLineage:id=>{if(!effectiveLineages().some(x=>x.id===id))return false;S.lineage=id;syncCharacterOptions();return true;},
   setInWater:on=>{if(typeof on!=='boolean')return false;S.environment.inWater=on;if(category==='appearance')renderAppearance();persist();return true;},
   setVariant:n=>{if(!Number.isInteger(n)||n<0||n>7)return false;S.variant=n;persist();return true;},
   setRaceSpriteIndex:n=>{if(!Number.isInteger(n)||n<0||n>=432)return false;S.raceSpriteIndex=n;persist();return true;},
   render:drawAll,
   manifest:DATA
 };
 // The game can send this event when entering or leaving water; the picker uses
 // the same state for a local preview when no gameplay host is connected.
 window.addEventListener('ruqorakai-environment-change',event=>{
   if(typeof event.detail?.inWater==='boolean')window.RuqorakaiAvatar.setInWater(event.detail.inWater);
 });
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install);else install();
})();

/* Complete body and equipment atlas; only magic and psionics remain effects. */
(()=>{'use strict';
 const W=64,H=80;
 const stage=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c};
 const frame=(im,cols,rows,n)=>{const c=n%cols,r=Math.floor(n/cols),x=Math.round(c*im.naturalWidth/cols),y=Math.round(r*im.naturalHeight/rows);return [x,y,Math.round((c+1)*im.naturalWidth/cols)-x,Math.round((r+1)*im.naturalHeight/rows)-y]};
 const tile=(ctx,im,cols,rows,n)=>{if(!im?.complete||!im.naturalWidth)return false;ctx.imageSmoothingEnabled=false;ctx.drawImage(im,...frame(im,cols,rows,n),2,10,60,60);return true};
 const index=()=>window.RUQ_COMPLETE_SPRITES,beasts=()=>window.RUQ_COMPLETE_BESTIARY;
 const fitted=(im,it)=>{const s=it?.fitted_sprite;return s&&im?.complete&&im.naturalWidth?[s.col*s.pitch+s.inset,s.row*s.pitch+s.inset,s.size,s.size]:null};
 function loadout(ctx,line,chosen,imageFor,state){
   const book=index(),record=book?.lineages[line?.id];if(!record)return false;
   if(!book.lookup){book.lookup=new Map();book.loadouts.forEach((v,n)=>{const k=(v.armor||'')+'|'+(v.weapon||'')+'|'+(v.secondary||'');if(!book.lookup.has(k))book.lookup.set(k,n)})}
   const armor=(chosen.body||'').startsWith('armor-')?chosen.body:null;
   const weapon=chosen.weapon||null;
   const key=(armor||'')+'|'+(weapon||'')+'|';
   const n=book.lookup.get(key);if(n===undefined)throw new Error('No exact baked loadout: '+key);
   const v=book.loadouts[n],p=state?.appearance?.presentation||'androgynous';
   const aquatic=Boolean(state?.environment?.inWater&&record.aquaticPresentations);
   const sheets=(aquatic?record.aquaticPresentations:record.presentations)?.[p]?.sheets||record.sheets;
   const ready=tile(ctx,imageFor(sheets[v.page]),18,24,v.cell);
   if(ready)ctx.canvas.dataset.loadout=JSON.stringify({lineage:line.id,presentation:p,form:aquatic?'aquatic':'land',armor,weapon,page:v.page,cell:v.cell,pose:v.pose});return ready;
 }
 function form(ctx,it,state,imageFor){
   const record=beasts()?.creatures[it.bestiary_id];
   if(!record)throw new Error('Missing canonical bestiary artwork: '+it.id);
   const n=Math.max(0,Number(state.formFrame)||0)%record.frames;
   const ready=tile(ctx,imageFor(record.sheet),18,24,n);
   if(ready)ctx.canvas.dataset.loadout=JSON.stringify({form:'creature',creature:it.bestiary_id,frame:n});
   return ready;
 }
 function analyze(canvas){
   const d=canvas.getContext('2d').getImageData(0,0,W,H).data;let x0=W,y0=H,x1=-1,y1=-1;
   for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(d[(y*W+x)*4+3]>100){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
   if(x1<0)return null;const w=x1-x0+1,h=y1-y0+1;return {x0,x1,y0,y1,w,h,hand:{x:x0+Math.round(w*.22),y:y0+Math.round(h*.47)}};
 }
 function appearance(ctx,state,m,line){
   const p=state.appearance||{},skin=Number(p.skinTone)||0,hair=Number(p.hairColor)||0,eyes=Number(p.eyeColor)||0;
   const styles=Number(p.hairStyle)||0,beard=Number(p.facialHair)||0;
   if(!skin&&!hair&&!eyes&&!styles&&!beard)return;
   const hairColors=['#30231d','#76513b','#ad824d','#d5c7ae','#536574'],eyeColors=[[143,91,50],[68,149,94],[69,136,181],[147,120,169],[210,165,76]];
   const can=ctx.getImageData(0,0,W,H),d=can.data;
   const xl=m.x0+Math.round(m.w*.30),xr=m.x0+Math.round(m.w*.69),hue=hairColors[Math.min(4,hair)].match(/\w\w/g).map(s=>parseInt(s,16));
   const eyeX=xl+Math.round((xr-xl)*.35),eyeY=m.y0+Math.round(m.h*.18);
   for(let y=m.y0;y<m.y0+m.h*.68;y++)for(let x=m.x0;x<=m.x1;x++){
     const i=(y*W+x)*4;if(d[i+3]<130)continue;const lum=(d[i]+d[i+1]+d[i+2])/3;
     const face=x>=xl&&x<=xr&&y>m.y0+m.h*.10&&y<m.y0+m.h*.34;
     const hands=y>m.y0+m.h*.39&&y<m.y0+m.h*.63&&(x<m.x0+m.w*.30||x>m.x0+m.w*.75);
     if(skin&&(face||hands)&&lum>65&&lum<230){const factor=skin===1?.86:.72;for(let k=0;k<3;k++)d[i+k]=Math.round(d[i+k]*factor);}
     if(!face&&hair&&y<m.y0+m.h*.23&&lum>35&&lum<215)for(let k=0;k<3;k++)d[i+k]=Math.round(d[i+k]*.64+hue[k]*.36);
     if(eyes&&Math.abs(x-eyeX)<=2&&Math.abs(y-eyeY)<=1&&lum>55)for(let k=0;k<3;k++)d[i+k]=Math.round(d[i+k]*.4+eyeColors[Math.min(4,eyes)][k]*.6);
   }
   ctx.putImageData(can,0,0);
   const species=[line?.species,...(line?.parents||[])].join(' ').toLowerCase(),cx=Math.round((xl+xr)/2),top=m.y0+1;
   if(/aza|azrahai|gandirosha|garuraqets|gwynis|iamhazira|kalus|panolima|tamhiogal|volsarii/.test(species)){
     ctx.fillStyle=hairColors[Math.min(4,hair)];
     if(styles===1)ctx.fillRect(cx-5,top-1,9,1);
     if(styles===2){ctx.fillRect(cx+3,top-2,3,3);ctx.fillRect(cx+6,top+1,1,5)}
     if(styles===3){ctx.fillRect(cx-2,top-3,5,2);ctx.fillRect(cx-5,top,2,2)}
     if(styles===4){ctx.fillRect(cx+5,top+2,2,7);ctx.fillRect(cx+4,top+8,3,2)}
   }
   if(beard&&/aza|iamhazira|zirramunis|gandirosha/.test(species)){
     const cy=m.y0+Math.round(m.h*.29);ctx.fillStyle=hairColors[Math.min(4,hair)];
     if(beard===1)ctx.fillRect(cx-2,cy,5,1);
     if(beard===2){ctx.fillRect(cx-1,cy,3,2);ctx.fillRect(cx,cy+2,1,2)}
     if(beard===3){ctx.fillRect(cx-3,cy,7,2);ctx.fillRect(cx-2,cy+2,5,2)}
   }
 }
 const ANATOMY={
   aburata:{head:[22,20],hands:[[11,31],[27,31]],legs:[[14,54],[27,54],[43,55],[55,55]]},
   drilthar:{head:[29,21],hands:[[14,39],[43,39]],legs:[[22,60],[41,60]]},
   azrahai:{head:[28,20],hands:[[12,34],[38,34]],legs:[[22,61],[40,61]]},
   garuraqets:{head:[30,21],hands:[[13,35],[43,35]],legs:[[22,61],[40,61]]},
   geisamahi:{head:[30,21],hands:[[13,38],[47,38]],legs:[[22,62],[40,62]]},
   gwynis:{head:[29,20],hands:[[13,34],[42,34]],legs:[[22,62],[40,62]]},
   jaspey:{head:[30,21],hands:[[12,38],[48,38]],legs:[[21,61],[42,61]]},
   volsarii:{head:[30,21],hands:[[11,28],[15,36],[51,28],[48,33]],legs:[[22,62],[40,62]]},
   zirramunis:{head:[29,23],hands:[[13,39],[48,39]],legs:[[21,61],[41,61]]},
   kalusaan:{head:[30,18],hands:[[13,18],[44,28]],legs:[[20,58],[42,58]]},
   azazira:{head:[30,20],hands:[[14,34],[48,35]],legs:[[22,60],[40,60]]},
   azabasun:{head:[30,19],hands:[[19,34],[45,38]],legs:[[22,60],[40,60]]},
   zirraanni:{head:[30,21],hands:[[13,34],[48,32]],legs:[[22,60],[40,60]]},
   ganraosha:{head:[30,20],hands:[[14,35],[44,18]],legs:[[22,60],[40,60]]},
   gandirosha:{head:[30,20],hands:[[14,33],[47,33]],legs:[[21,59],[41,59]]},
   tamhiogal:{head:[30,19],hands:[[21,32],[40,18]],legs:[[22,60],[40,60]]},
   tamhiogal_aquatic:{head:[30,19],hands:[[20,32],[40,18]],legs:[]},
   kalusogal:{head:[30,19],hands:[[17,18],[46,34]],legs:[[22,60],[40,60]]},
   kalusogal_aquatic:{head:[30,19],hands:[[17,18],[46,34]],legs:[]}
 };
 const anatomy=(line,state)=>{const record=index()?.lineages[line?.id];const key=state?.environment?.inWater&&record?.aquaticAnatomy||record?.sourceAnatomy||String(line?.species||'').toLowerCase().replace(/[^a-z]/g,'');const spec=ANATOMY[key]||
     {head:[30,20],hands:[[13,39],[48,39]],legs:[[23,62],[41,62]]};
   // Atlas cells are 60x60 and land at (2,10) inside the 64x80 preview.
   const point=([x,y])=>[x+2,y+10];
   return {head:point(spec.head),hands:spec.hands.map(point),legs:spec.legs.map(point)};
 };
 const itemColor=it=>{let h=0;for(const ch of it.id)h=(h*31+ch.charCodeAt(0))>>>0;
   return ['#886747','#9d7852','#697e70','#a18159','#788c7a'][h%5]};
 function icon(ctx,it,imageFor,x,y,w,h){const im=imageFor(it?.fitted_sprite?.sheet),crop=fitted(im,it);
   if(!crop)return false;ctx.imageSmoothingEnabled=false;ctx.drawImage(im,...crop,Math.round(x-w/2),Math.round(y-h/2),w,h);return true}
 function fittedExtras(ctx,chosen,itemsById,line,imageFor,state){
   const a=anatomy(line,state),get=k=>itemsById.get(chosen[k]);
   // A headpiece follows the head silhouette; cuffs, greaves and boots follow limbs.
   // The artwork already wears the selected body armor and primary weapon.
   for(const slot of ['head','hands','legs','feet']){
     if((slot==='legs'||slot==='feet')&&!a.legs.length)continue;
     const it=get(slot);if(!it)continue;const color=itemColor(it);ctx.save();
     ctx.globalCompositeOperation='source-atop';
     ctx.fillStyle=color;ctx.strokeStyle='#422e22';ctx.lineWidth=1;ctx.globalAlpha=.82;
     if(slot==='head'){
       const [x,y]=a.head,hood=/hood/i.test(it.name),width=hood?15:13;
       ctx.fillRect(x-width/2+2,y-8,width-4,1);ctx.fillRect(x-width/2,y-6,1,4);
       ctx.fillRect(x+width/2-1,y-6,1,4);
       if(!hood){ctx.fillStyle='#ad9367';ctx.fillRect(x-1,y-8,2,1)}
     }else if(slot==='hands'){
       for(const [x,y] of a.hands){ctx.fillRect(x-2,y-2,4,3);ctx.fillStyle='#d3b17a';ctx.fillRect(x-2,y-2,3,1);ctx.fillStyle=color}
     }else{
       for(const [x,y] of a.legs){const h=slot==='feet'?4:7,top=slot==='feet'?y-4:y-13;
         ctx.fillRect(x-2,top,4,h);ctx.fillStyle='#d3b17a';ctx.fillRect(x-2,top+2,3,1);ctx.fillStyle=color;
       }
     }ctx.restore();
   }
   const off=get('offhand');if(off){const im=imageFor('assets/images/gear_item_cutouts/'+off.id+'.png');
     if(im.complete&&im.naturalWidth){const [x,y]=a.hands[a.hands.length-1];
       const size=/buckler/i.test(off.name)?[9,11]:[12,15];ctx.imageSmoothingEnabled=false;
       ctx.drawImage(im,Math.round(x-size[0]/2),Math.round(y-size[1]/2),...size);
     }
   }
   const held=get('held'),potion=get('potion'),accessory=get('accessory'),ammo=get('ammo');
   const [handX,handY]=a.hands[a.hands.length-1];
   if(held)icon(ctx,held,imageFor,off?26:handX,off?50:handY,7,8);
   if(potion)icon(ctx,potion,imageFor,42,50,6,8);
   if(accessory)icon(ctx,accessory,imageFor,31,39,5,5);
   if(ammo)icon(ctx,ammo,imageFor,46,53,5,9);
   const blanket=get('body');if(blanket?.category==='items')icon(ctx,blanket,imageFor,21,40,7,11);
 }
 function effect(ctx,m,it,imageFor,rear){
   const im=imageFor(it.fitted_sprite?.sheet),crop=fitted(im,it);if(!crop)return;
   const size=Math.max(12,Math.round(m.h*.31)),psionic=it.slot==='psionic',x=psionic?m.x0+m.w*.5:m.hand.x,y=psionic?m.y0+m.h*.12:m.hand.y-m.h*.25;
   ctx.save();ctx.globalAlpha=rear?.45:.87;ctx.imageSmoothingEnabled=false;
   ctx.drawImage(im,...crop,Math.max(0,Math.min(W-size,Math.round(x-size/2))),Math.max(0,Math.min(H-size,Math.round(y-size/2))),size,size);ctx.restore();
 }
 function draw(ctx,config){
   const {state,line,chosen,imageFor,itemsById}=config,get=k=>itemsById.get(chosen[k]),active=get('form'),body=stage(),b=body.getContext('2d',{willReadFrequently:true});
   if(!(active?form(b,active,state,imageFor):loadout(b,line,chosen,imageFor,state)))return false;
   let m;try{m=analyze(body);}catch(err){if(err.name!=='SecurityError')throw err;m={x0:2,y0:10,x1:61,y1:69,w:60,h:60,hand:{x:15,y:39}};}if(!m)return false;
   if(!active){try{appearance(b,state,m,line);}catch(err){if(err.name!=='SecurityError')throw err;}fittedExtras(b,chosen,itemsById,line,imageFor,state);}
   const aura=['relic','psionic','spell','racial','class','technique'];
   ctx.imageSmoothingEnabled=false;
   for(const slot of aura){const it=get(slot);if(it)effect(ctx,m,it,imageFor,true)}
   ctx.drawImage(body,0,0);ctx.canvas.dataset.loadout=body.dataset.loadout||'';
   for(const slot of aura){const it=get(slot);if(it)effect(ctx,m,it,imageFor,false)}
   return true;
 }
 function drawEquipmentOnly(ctx,config,item){
   if(item.slot==='body'||item.slot==='weapon')return loadout(ctx,config.line,{...config.state.equipped,[item.slot]:item.id},config.imageFor,config.state);
   const book=index(),rec=book?.lineages[config.line.id];if(!rec)return false;
   const v=book.loadouts.find(x=>x.armor===(item.category==='armor'?item.id:null)&&x.weapon===(item.category==='weapons'?item.id:null)&&!x.secondary);
   if(!v)return false;const presentations=config.state.environment?.inWater&&rec.aquaticPresentations||rec.presentations;
   const sheets=presentations?.[config.state.appearance?.presentation]?.sheets||rec.sheets;
   return tile(ctx,config.imageFor(sheets[v.page]),18,24,v.cell);
 }

 function directional(ctx,config){
   const {state,line,chosen,imageFor,itemsById}=config,art=window.RRQ_DIRECTIONAL_ART;if(!art)return false;
   const m=state.motion||{},dirs=['front','back','left','right'],mode=m.mode||'walk',phase=Math.max(0,Math.min(3,Number(m.phase)||0)),face=Math.max(0,dirs.indexOf(m.direction)),active=itemsById.get(chosen.form);
   const record=active?art.beasts.creatures[active.bestiary_id]:art.sprites.lineages[line?.id];if(!record)return false;
   const presentation=state.appearance?.presentation||'androgynous',book=!active?(state.environment?.inWater&&record.aquaticPresentations||record.presentations)?.[presentation]:record;
   if(!book)return false;
   const index=mode==='flight'&&book.flight?16+phase:mode==='swim'&&book.swim?20+phase:face*4+phase;
   const family=art.sprites.armorFamilies[chosen.body]??0,path=active?record.sheet:book.sheets?.[family];if(!path)return false;
   const body=stage(),b=body.getContext('2d',{willReadFrequently:true});if(!tile(b,imageFor(path),4,6,index))return false;
   const bounds=analyze(body);if(!bounds)return false;
   if(!active){appearance(b,state,bounds,line);const extras={...chosen};delete extras.weapon;
     const weapon=art.weapons[chosen.weapon],shield=art.weapons[chosen.offhand];
     if(shield)delete extras.offhand;
     fittedExtras(b,extras,itemsById,line,imageFor,state);
     for(const rec of [weapon,shield]){if(!rec)continue;const im=imageFor(rec.sheet);if(!im?.complete||!im.naturalWidth)return false;const [sw,sh]=rec.size||[24,24],hands=anatomy(line,state).hands,hand=rec.offhand?hands.at(-1):hands[0],grip=rec.grip||[.5,.5];b.drawImage(im,...frame(im,4,6,index),Math.round(hand[0]-sw*grip[0]),Math.round(hand[1]-sh*grip[1]),sw,sh);}
   }
   const aura=['relic','psionic','spell','racial','class','technique'];for(const k of aura){const it=itemsById.get(chosen[k]);if(it)effect(ctx,bounds,it,imageFor,true);}ctx.drawImage(body,0,0);for(const k of aura){const it=itemsById.get(chosen[k]);if(it)effect(ctx,bounds,it,imageFor,false);}
   ctx.canvas.dataset.loadout=JSON.stringify({lineage:line?.id,presentation,armor:chosen.body||null,weapon:chosen.weapon||null,frame:index});return true;
 }

 window.RuqorakaiFitted={draw,drawDirectional:directional,drawEquipmentOnly,itemFrame:fitted};
})();

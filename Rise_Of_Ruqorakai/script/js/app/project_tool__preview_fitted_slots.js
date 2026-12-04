/* Developer preview: node script/js/game/guide__tools__preview_fitted_slots.js [lineage-id] [output.png] */
const {createCanvas,loadImage}=require('@napi-rs/canvas'),fs=require('fs'),vm=require('vm'),path=require('path');
(async()=>{
 const R=path.resolve(__dirname,'..')+'/',index=JSON.parse(fs.readFileSync(R+'json/avatar/complete_sprite_index.json')),
 manifest=JSON.parse(fs.readFileSync(R+'json/avatar/avatar_manifest.json'));
 const canvas=(w,h)=>{const c=createCanvas(w,h);c.dataset={};return c};
 global.window=global;global.document={createElement:()=>canvas(1,1)};
 window.RUQ_COMPLETE_SPRITES=index;
 window.RUQ_COMPLETE_BESTIARY=JSON.parse(fs.readFileSync(R+'json/avatar/complete_bestiary_index.json'));
 const weaponIndex=JSON.parse(fs.readFileSync(R+'json/avatar/weapon_directional_index.json'));
 window.RUQ_DIRECTIONAL_WEAPONS=weaponIndex;
 vm.runInThisContext(fs.readFileSync(R+'script/js/avatar/avatar_fit.js','utf8'));
 const line=manifest.lineages.find(x=>x.id===(process.argv[2]||'tamhiogal-base'));
 if(!line)throw Error('Unknown lineage');
 const items=new Map(manifest.items.map(x=>[x.id,x])),cache=new Map(),paths=[];
 const record=index.lineages[line.id];
 for(const form of [record.presentations,record.aquaticPresentations].filter(Boolean))for(const p of Object.values(form))paths.push(...p.sheets);
 for(const name of ['weapon-thundercoil-service-handgun','weapon-thundercoil-needle-rifle','weapon-storm-warrant','armor-oathbound-shield','armor-quayside-buckler'])paths.push(weaponIndex[name].sheet);
 await Promise.all([...new Set(paths)].map(async p=>cache.set(p,await loadImage(R+p))));
 const imageFor=p=>cache.get(p)||{complete:false};
 const out=canvas(3*256,3*320),oc=out.getContext('2d');oc.fillStyle='#262826';oc.fillRect(0,0,out.width,out.height);
 const base={body:'armor-ironheart-cuirass',weapon:'weapon-thundercoil-service-handgun',offhand:'armor-oathbound-shield'};
 for(let col=0;col<3;col++)for(let row=0;row<3;row++){
  const p=['feminine','masculine','androgynous'][col],c=canvas(64,80),ctx=c.getContext('2d'),chosen={...base};
  if(row===1){chosen.weapon='weapon-thundercoil-needle-rifle';chosen.offhand='armor-quayside-buckler'}
  if(row===2){chosen.body='armor-ashweave-robe';chosen.weapon='weapon-storm-warrant'}
  const state={appearance:{presentation:p},environment:{inWater:line.species==='Tamhiogal'&&row===2},motion:{direction:['front','back','left'][row],phase:row,mode:row===2&&line.species==='Tamhiogal'?'swim':'walk'}};
  if(!window.RuqorakaiFitted.draw(ctx,{state,line,chosen,imageFor,itemsById:items}))throw Error('Not ready');
  oc.imageSmoothingEnabled=false;oc.drawImage(c,col*256,row*320,256,320);
 }
 const output=process.argv[3]||'/tmp/fitted_slots_review.png';fs.writeFileSync(output,out.toBuffer('image/png'));console.log(output);
})().catch(err=>{console.error(err);process.exitCode=1});

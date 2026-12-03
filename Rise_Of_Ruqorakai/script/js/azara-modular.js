/* Foundry IV: reusable Level C architectural annexes. No raster assets.
 * Designs are proposed layout metadata, never canonical permissions or services. */
(function(g){'use strict';
const E=g.AzaraInterior,generateBase=E.generate,renderBase=E.render;
// Each descriptor: id, room name, layout, fixtures, proposed access class, depth.
const raw={
 p02_detention_facility:[['holding','Holding cells','split','bed shelf trunk stool','restricted',440],['interview','Interview suite','open','table chair chair filing','authorized',340],['evidence','Evidence repository','open','safe shelf crate locker filing','staff',350]],
 p03_temple:[['chapel','Side chapel','hall','altar offering bench bench crystal cushion','public',380],['cloister','Clerical quarters','split','bed trunk desk chair','staff',440],['grove','Sacred conservatory','garden','tree planter planter bench crystal','public',400]],
 p04_hospital:[['ward','Patient wards','split','bed trunk chair shelf','authorized',460],['treatment','Treatment theater','work','bed lab table shelf cabinet','staff',400],['recovery','Recovery and rehabilitation','hall','bed bench chair table shelf','authorized',380]],
 p06_lodging_house:[['guest','Guest suites','split','bed trunk desk chair','authorized',450],['dining','Guest dining room','hall','table chair table chair bench stove','public',380],['linen','Linen and provisions','work','shelf shelf trunk crate workbench','staff',340]],
 p07_university:[['lecture','Lecture annex','hall','desk bench bench bench shelf','public',390],['study','Study suites','split','desk chair shelf table','authorized',440],['research','Faculty research room','work','lab desk shelf crystal filing','staff',400]],
 p07_observatory:[['observation','Celestial instrument chamber','hall','orb machine map crystal bench','authorized',410],['calculations','Calculation office','work','desk shelf map press filing','staff',350],['archives','Observation archive','split','shelf desk chair trunk','staff',440]],
 p08_factory:[['assembly','Assembly floor','work','machine workbench machine crate toolrack','staff',410],['inspection','Inspection and packing','work','table press crate shelf workbench','staff',370],['stores','Component stores','split','rack crate trunk shelf','staff',440]],
 p09_animal_habitat:[['habitat','Animal habitat bays','split','stallAnimal trough crate shelf','authorized',460],['care','Care and examination','work','table lab shelf trough bench','staff',370],['feed','Feed and enrichment room','garden','planter trough crate rack bench','staff',370]],
 p10_vessel_maintenance_hangar:[['bay','Vessel component service bay','work','machine gear workbench rack crate','staff',430],['pressure','Pressure equipment room','work','vat reactor machine lab locker','staff',410],['parts','Marine parts store','split','rack crate toolrack trunk','staff',440]],
 p11_apartment:[['suite','Residential suites','split','bed trunk desk chair','resident',450],['kitchen','Shared kitchen and dining','hall','stove table chair shelf barrel','resident',380],['lounge','Household lounge','hall','sofa chair table shelf plant','resident',370]],
 p11_palace:[['audience','Audience chamber','hall','council chair bench bench podium','authorized',400],['apartments','Private apartments','split','bed trunk desk chair','resident',460],['gallery','Diplomatic gallery','hall','display display sofa table plant','authorized',390]],
 p12_hidden_passage:[['junction','Passage junction','passage','crate lantern','restricted',360],['alcoves','Recessed storage alcoves','split','trunk crate shelf bench','restricted',430],['supply','Concealed service room','work','table crate rack locker','restricted',340]],
 p13_portal_facility:[['control','Arcane transit control','work','machine crystal desk map filing','staff',400],['waiting','Authorized waiting chamber','hall','bench bench table chair shelf','authorized',360],['calibration','Portal calibration annex','hall','portal crystal orb workbench','staff',420]],
 p15_totoafi_processing_facility:[['processing','Totoafi processing bay','work','reactor machine vat workbench crate','staff',410],['storage','Shielded energy stores','split','reactor crate locker shelf','restricted',460],['monitoring','Energy monitoring room','work','lab machine desk crystal filing','staff',370]],
 p15_biological_laboratory:[['specimens','Specimen care suites','split','planter lab shelf vat','restricted',460],['analysis','Biological analysis room','work','lab lab desk shelf machine','staff',410],['culture','Culture conservatory','garden','planter planter lab crystal shelf','staff',390]],
 p15_restricted_research_facility:[['testing','Experimental testing bay','work','machine lab reactor workbench target','restricted',420],['records','Secure research archives','split','safe shelf desk filing','restricted',450],['observation','Observation control room','work','desk machine orb filing bench','staff',370]],
 p15_dominion_headquarters:[['command','Operations command annex','hall','council map desk chair filing','staff',400],['archives','Classified records suites','split','safe filing shelf desk','restricted',440],['briefing','Briefing chamber','hall','podium bench bench map table','authorized',380]],
 p16_mine_interior:[['extraction','Excavation chamber','work','ore cart toolrack ore crate','authorized',420],['sorting','Ore sorting bay','work','ore workbench machine crate rack','staff',390],['rest','Mining rest and supply alcoves','split','bench trunk shelf crate','staff',430]],
 p16_archaeological_interior:[['gallery','Excavated artifact gallery','hall','display sarcophagus display crystal bench','authorized',410],['survey','Survey and conservation','work','table map lab shelf crate','staff',380],['chambers','Historical side chambers','split','sarcophagus offering crystal trunk','authorized',460]],
 p16_submerged_ruins:[['relics','Submerged relic gallery','hall','sarcophagus display crystal offering bench','authorized',420],['pressure','Protected survey station','work','machine lab vat map locker','staff',400],['alcoves','Submerged historical alcoves','split','sarcophagus crystal crate offering','authorized',450]],
 p16_underground_exploration_chamber:[['junction','Exploration junction','passage','crate crystal','authorized',370],['chambers','Underground side chambers','split','ore crystal sarcophagus crate','authorized',460],['camp','Exploration rest station','hall','bed trunk table shelf bench','authorized',380]]
};
const plans=Object.fromEntries(Object.entries(raw).map(([id,rows])=>[id,rows.map(([key,name,layout,fixtures,access,depth])=>({id:key,name,layout,fixtures:fixtures.split(' ').map(t=>({stool:'chair',cabinet:'filing',lantern:'crystal'}[t]||t)),access,depth}))]));
const size={bed:[98,108],trunk:[80,48],shelf:[132,60],chair:[55,53],bench:[130,48],desk:[126,78],table:[128,76],altar:[140,78],offering:[70,55],crystal:[64,58],cushion:[55,48],tree:[100,88],planter:[132,70],lab:[140,72],filing:[65,62],safe:[74,70],crate:[72,56],locker:[78,64],stove:[100,72],orb:[75,70],machine:[116,80],map:[130,76],press:[125,75],workbench:[140,72],toolrack:[115,55],rack:[132,58],stallAnimal:[126,100],trough:[116,62],vat:[100,80],reactor:[100,85],gear:[82,65],sofa:[130,70],plant:[48,44],council:[145,76],podium:[60,60],display:[125,68],portal:[115,90],target:[60,60],ore:[96,70],cart:[105,72],sarcophagus:[85,100]};
const choose=(profile,config)=>{let available=plans[profile];if(!available)return [];let ids=config===undefined?available.slice(0,2).map(x=>x.id):config;if(!Array.isArray(ids)||ids.length>4||ids.some(id=>!available.some(x=>x.id===id)))throw Error('Invalid module plan for this Level C profile (0–4 approved modules).');return ids.map(id=>available.find(x=>x.id===id));};
function expand(m,config){let specs=choose(m.profile,config);m.version=4;m.modulePlan=specs.map(x=>x.id);m.modules=[];if(!specs.length)return m;
 const sx=m.sx,sy=m.sy,core=m.core,center=m.entrance.x,baseH=m.height; m.baseHeight=baseH;
 const left=12*sx,right=core-12*sx,edge=26*sx,partition=14*sx,halfSpine=72*sx,spL=center-halfSpine,spR=center+halfSpine;
 const wall=(x,y,w,h)=>{if(w>0&&h>0)m.walls.push({x,y,w,h,module:true})};
 const floor=(x,y,w,h)=>m.walk.push({x,y,w,h});
 const doorway=(x,y,w,h,meta={})=>m.doors.push({x,y,w,h,kind:'arch',...meta});
 const rooms=(spec,index,side,y,h)=>{
  let x=side?spR+partition:left+edge,w=side?right-edge-x:spL-partition-x;
  let id='annex-'+(index+1),name=spec.name+' ['+(index+1)+']',doorX=side?spR:spL-partition;
  let mod={id,key:spec.id,name,layout:spec.layout,proposedAccess:spec.access,x,y,w,h,rooms:[],fixtures:[]};m.modules.push(mod);
  wall(side?right-edge:left,y,edge,h); // exterior side
  let depth=h-(18*sy),innerY=y+9*sy;
  wall(x,y,w,9*sy);wall(x,y+h-9*sy,w,9*sy);
  const makeRoom=(suffix,ry,rh,types)=>{
   let rid=id+suffix,rname=name+(suffix?' / '+(suffix==='-a'?'A':'B'):''),r={id:rid,name:rname,x,y:ry,w,h:rh,moduleId:id,proposedAccess:spec.access};m.rooms.push(r);m.surfaces.push({...r,room:rname});mod.rooms.push(rid);
   floor(x,ry,w,rh);let dh=Math.min(84*sy,rh*.52),dy=ry+(rh-dh)/2;
   wall(doorX,ry,partition,dy-ry);wall(doorX,dy+dh,partition,ry+rh-dy-dh);floor(doorX,dy,partition,dh);doorway(doorX,dy,partition,dh,{moduleId:id,roomId:rid,proposedAccess:spec.access});
   let cols=types.length<=3?types.length:Math.ceil(types.length/2),rows=types.length<=3?1:2;
   let pad=18*sx,cellW=(w-pad*2)/Math.max(cols,1),maxH=Math.min(102*sy,(rh-90*sy)/2);if(rows===1)maxH=Math.min(106*sy,rh*.39);
   types.forEach((type,i)=>{let col=i%cols,row=Math.floor(i/cols),[ww,hh]=size[type]||[100,65],scale=Math.min((cellW-12*sx)/ww,maxH/hh,1.25*Math.min(sx,sy)),fw=ww*scale,fh=hh*scale;let fx=x+pad+cellW*col+(cellW-fw)/2,fy=row===0?ry+15*sy:ry+rh-fh-15*sy;
    // Halls and botanical rooms reserve a continuous central aisle, with equipment on the perimeter.
    if(['hall','garden'].includes(spec.layout)){let perSide=Math.ceil(types.length/2),sideIndex=i<perSide?0:1,slot=i%perSide,slotH=(rh-30*sy)/perSide;let ss=Math.min(scale,(slotH-12*sy)/hh,(w*.29)/ww);fw=ww*ss;fh=hh*ss;fx=sideIndex?x+w-20*sx-fw:x+20*sx;fy=ry+15*sy+slot*slotH+(slotH-fh)/2; // Keep the corridor-side doorway clear.
     let entranceSide=side?0:1;if(sideIndex===entranceSide&&fy<dy+dh+8*sy&&fy+fh>dy-8*sy){fx=x+(sideIndex? w*.56:w*.30)-fw/2;}}
    if(spec.layout==='passage'){fy=ry+15*sy;fx=x+pad+col*cellW+(cellW-fw)/2;}

    let o={id:rid+'-f'+i,type,x:fx,y:fy,w:fw,h:fh,room:rname,roomId:rid,moduleId:id,solid:true};m.objects.push(o);mod.fixtures.push(o.id);});
  };
  if(spec.layout==='split') {let sub=(depth-14*sy)/2;makeRoom('-a',innerY,sub,spec.fixtures);wall(x,innerY+sub,w,14*sy);wall(doorX,innerY+sub,partition,14*sy);makeRoom('-b',innerY+sub+14*sy,sub,spec.fixtures);}
  else makeRoom('',innerY,depth,spec.fixtures);
  // cap the short partition ends, avoiding any apparent walk-through wall gaps
  wall(doorX,y,partition,9*sy);wall(doorX,y+h-9*sy,partition,9*sy);
 };
 // The old entrance becomes a physically connected interior passage. Its floor
 // overlaps the previous walk strip, not the walls or fixture positions.
 let y=baseH+28*sy;let connectorY=baseH-36*sy,connectorW=80*sx;
 floor(center-connectorW/2,connectorY,connectorW,y-connectorY+10*sy);
 wall(center-connectorW/2-partition,baseH-28*sy,partition,y-(baseH-28*sy));wall(center+connectorW/2,baseH-28*sy,partition,y-(baseH-28*sy));
 for(const d of m.doors)if(d.kind==='entrance')d.kind='annex-connection';
 for(let i=0;i<specs.length;i+=2){let pair=specs.slice(i,i+2),h=Math.max(...pair.map(x=>x.depth))*sy;
  floor(spL,y,spR-spL,h+10*sy); // continuous corridor
  for(let side=0;side<2;side++)if(pair[side])rooms(pair[side],i+side,side,y,h);else wall(side?spR:spL-partition,y,partition,h);
  y+=h;
 }
 // New public entry at the end of the corridor; all old rooms remain reachable.
 const gate=80*sx;
 wall(spL-partition,y,center-gate/2-(spL-partition),50*sy);wall(center+gate/2,y,spR+partition-(center+gate/2),50*sy);
 floor(center-gate/2,y,gate,56*sy);doorway(center-gate/2,y,gate,50*sy,{kind:'entrance'});
 m.entrance={x:center,y:y+37*sy};m.height=Math.ceil(y+72*sy);
 return m;
}
E.generate=function(f,b,seed,owned=false,profileId=null,config){let m=generateBase(f,b,seed,owned,profileId);if(m.reuseLevel==='C')return expand(m,config);if(config!==undefined&&config.length)throw Error('Only Level C profiles support architectural modules.');return m;};
E.render=function(root,m,opt={}){let out=renderBase(root,m,opt);if(!m.modules?.length)return out;
 const p=E.palettes.find(x=>x.name===m.biome),art=d3.select(out.svg).select('#architecture'),dbg=d3.select(out.debug);
 for(let room of m.rooms.filter(r=>r.moduleId)){let q=art.append('g').attr({'class':'annex-details','data-room':room.id,'pointer-events':'none'});let {x,y,w,h}=room;
 // Distinct inset floor borders and brass wall sconces; do not cover doorway or furniture.
 q.append('rect').attr({x:x+8*m.sx,y:y+8*m.sy,width:w-16*m.sx,height:h-16*m.sy,fill:'none',stroke:p.metal,'stroke-width':1.1,'stroke-dasharray':'5 3'});
 for(let xx of [x+w*.25,x+w*.75]){q.append('circle').attr({cx:xx,cy:y+7*m.sy,r:8*m.sy,fill:'url(#glow)'});q.append('rect').attr({x:xx-3*m.sx,y:y+2*m.sy,width:6*m.sx,height:10*m.sy,rx:2,fill:'#F4C665',stroke:p.metal});}
 dbg.append('text').attr({x:x+w/2,y:y+h/2,'text-anchor':'middle',fill:'#fff','font-size':12,stroke:'#111','stroke-width':.35}).text(room.name);
 }
 for(let d of m.doors.filter(d=>d.moduleId&&d.closed)){let q=art.append('g').attr({'class':'closed-module-door','pointer-events':'none'});q.append('rect').attr({x:d.x,y:d.y,width:d.w,height:d.h,fill:'url(#iron)',stroke:p.metal,'stroke-width':2});for(let j=1;j<5;j++)q.append('line').attr({x1:d.x,y1:d.y+d.h*j/5,x2:d.x+d.w,y2:d.y+d.h*j/5,stroke:p.metal,'stroke-width':1});}
 return out;};
// Host opt-in access simulation. Absence of a host policy is an authoring preview,
// not an assertion of player authorization. The base entrance stays accessible.
E.withModuleAccess=function(scene,authorize){if(typeof authorize!=='function')throw Error('A host authorization callback is required.');let m=JSON.parse(JSON.stringify(scene));m.walls=m.walls.filter(w=>!w.moduleDoorBlock);for(let d of m.doors.filter(d=>d.moduleId)){let room=m.rooms.find(r=>r.id===d.roomId),mod=m.modules.find(x=>x.id===d.moduleId);d.closed=authorize({room,module:mod,door:d})!==true;if(d.closed)m.walls.push({x:d.x,y:d.y,w:d.w,h:d.h,hidden:true,moduleDoorBlock:true});}return m;};
E.moduleCatalog=plans;E.moduleChoices=id=>(plans[id]||[]).map(x=>({...x,fixtures:[...x.fixtures]}));E.defaultModules=id=>(plans[id]||[]).slice(0,2).map(x=>x.id);
E.geometryKey=m=>JSON.stringify([m.width,m.height,m.walls,m.doors,m.objects.map(({id,x,y,w,h,solid})=>[id,x,y,w,h,solid]),m.registers,m.walk,m.modulePlan||[]]);
})(window);

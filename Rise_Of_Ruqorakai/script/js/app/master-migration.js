/* One-time, Node-only repository migration; no Python or external packages. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),p=path.posix,cp=require('node:child_process'),vm=require('node:vm');
const root=path.resolve(process.argv[2]||'.'),read=f=>fs.readFileSync(path.join(root,f),'utf8'),exists=f=>fs.existsSync(path.join(root,f));
const walk=(d='')=>fs.readdirSync(path.join(root,d),{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(p.join(d,e.name)):[p.join(d,e.name)]);
const files=walk().sort(), self='script/js/app/master-migration.js';
if(!files.includes('assets/code/atlas.html'))throw Error('Migration must start from original Pass 37 structure');
const oldFlat=read('script/js/flat-paths.js'),flat=JSON.parse(oldFlat.slice(oldFlat.indexOf('window.RRQ_FLAT_PATHS=')+22,oldFlat.indexOf(';\nfunction rewrite')));
const sandbox={window:{}};vm.runInNewContext(read('script/js/resource-map.js'),sandbox);const resources=sandbox.window.RRQ_RESOURCE_MAP;
const jsCategory=n=>/^(art-|artpack_|bestiary-portraits|complete_bestiary_data|world-art-|bestiary_directional)/i.test(n)?'images':/^(atlas|fixed-atlas|province-|province_|azara-|settlement-inscriptions|chronicle-frame|transport_data)/i.test(n)?'atlas':/^(avatar|appearance|character-sheet|current-sheet|original_sheet|complete_sprite|weapon_directional|studio|project_tool__preview)/i.test(n)?'avatar':/^(app\.js|accessibility|flat-paths|resource-|archive91|hud-|campaign-hud|ruqorakai-account|ruqorakai-sw|validation|save|classical_index|chronicle-catalog|chronicle\.js|catalog\.js|master-migration)/i.test(n)?'app':'game';
const cssCategory=n=>/^(atlas|continental-atlas|azara-interiors|province-|settlement-inscriptions)/i.test(n)?'atlas':/^(character-sheet|studio|sheet|pass10_creator)/i.test(n)?'avatar':/^(accessibility|campaign-hud|hud-|main|components|responsive|ruqorakai-|wallpaper|pass32-native)/i.test(n)?'app':'game';
const jsonCategory=n=>/^(?:source__)?(atlas|belavados|biome|fixed-|geography|map-pin|province|settlement|transport|routes|classical__places|classical__transit|classical__world__provinces|canon__geography|canon__provinces|canon__settlements|canon__transit|pass2_legacy__settlements|chronicle-provinces|sheet_world)/i.test(n)?'atlas':/^(?:source__)?(avatar|approved_|appearance|complete_sprite|effect_overlay|weapon_directional|weapon_grips|race_sources|races_and_heritages|racial_starting|classical__people__races|classical__sheet|species|sheet\.|canon__species)/i.test(n)?'avatar':/^(?:source__)?(HUD_|hud-|game_manifest|game_config|classical__.*manifest|resource-|release-summary|integration-audit|consolidation|relocation|schemas|save_template|example_save|pass\d.*validation|projected_playtime|visual_asset_format|generation-test|QA__|FILE_MAP|path_relocations|.*manifest\.json)/i.test(n)?'app':'game';
const map=new Map(),retired=[],converted=new Map(),claimed=new Set();
const basename=f=>p.basename(f);
function target(f){const n=basename(f),l=n.toLowerCase(),d=p.dirname(f);
 if(f===self)return null;
 if(l==='hello')return null;
 if(l.endsWith('.py'))return null;
 if(f==='index.html')return 'assets/app/game-shell.html';
 if(f==='.nojekyll')return f;
 if(f==='manifest.webmanifest')return 'json/app/manifest.webmanifest';
 if(f==='ruqorakai-sw.js')return 'script/js/app/ruqorakai-sw.js';
 if(/^rrq-icon-.*\.png$/.test(f))return 'assets/app/'+n;
 if(l.endsWith('.wasm'))return 'script/wasm/'+n;
 if(l.endsWith('.ttf'))return 'assets/ttf/'+n;
 if(/\.(js|cjs|mjs)$/.test(l)){let name=n;
   if(d.startsWith('docs/QA'))name='qa__'+n;
   else if(d.startsWith('docs/references'))name='source__'+n;
   else if(d.startsWith('docs/'))name='reference__'+n;
   return 'script/js/'+(d.startsWith('docs/QA')?'game':jsCategory(n))+'/'+name;}
 if(l.endsWith('.css'))return 'style/'+cssCategory(n)+'/'+n;
 if(/\.json(?:\.gz)?$/.test(l)||/\.csv\.gz$/.test(l)){const name=d.startsWith('docs/QA')?'QA__'+n:d.startsWith('docs/')?'source__'+n:n;return 'json/'+jsonCategory(name)+'/'+name;}
 if(l.endsWith('.html')){if(f.startsWith('assets/code/'))return (/^(dice|Belavados_End_Credits)\.html$/i.test(n)?'assets/game/':'assets/atlas/')+n;return 'assets/avatar/'+n;}
 if(/\.(md|txt)$/.test(l))return f.startsWith('docs/')?f:'docs/guides/project/'+n;
 if(/\.(docx|sha256|csv|tsv)$/.test(l)){const to=(f.startsWith('docs/')?f:'docs/references/original_sources/'+n)+'.txt';converted.set(f,l.endsWith('.docx')?'docx':'text');return to;}
 if(/\.(mp3|wav|ogg|m4a|flac)$/.test(l))return 'assets/audio/'+n;
 if(/\.(webp|png|jpg|jpeg|svg|gif|ico)$/.test(l)){if(/^(atlas__|Belavados_28_Provinces)/i.test(n))return 'assets/atlas/'+n;if(/^app__/.test(n)||d==='assets/images/app')return 'assets/app/'+n;if(/^(avatar_|directional_sprites|weapon_directional|gear_item|eyes\.|hair\.|horns\.|markings\.|mouth\.)/i.test(n))return 'assets/avatar/'+n;return 'assets/images/'+n;}
 throw Error('Unclassified file '+f);}
for(const f of files){let to=target(f);if(!to){retired.push(f);continue;}if(claimed.has(to))throw Error('Collision '+f+' -> '+to);claimed.add(to);map.set(f,to);}
const resolveNew=f=>map.get(f)||f;
const logical=f=>{if(map.has(f))return map.get(f);if(map.has(f+'.gz'))return map.get(f+'.gz').replace(/\.gz$/,'');return f;};
const aliases={};for(const [k,v] of Object.entries(flat)){if(!retired.includes(v))aliases[k]=resolveNew(v);}
for(const [k,v] of map)if(k!==v&&!converted.has(k)&&k!=='index.html')aliases[k]=v;
for(const [k,v] of Object.entries(resources.packed)){const old=v.path;v.path=resolveNew(old);const next=logical(k);if(next!==k)resources.packed[next]=v;}
for(const [k,v] of Object.entries(resources.svg))v[0]=resolveNew(v[0]);
for(const [k,v] of Object.entries(resources.aliases)){resources.aliases[k]=logical(v);}
for(const [k,v] of Object.entries(resources.virtual)){const next=logical(k);if(next!==k)resources.virtual[next]=v;}
for(const [k,v] of Object.entries(resources.packed)){if(k!==logical(k))resources.aliases[logical(k)]=k;}
// Canonical registry virtual keys must continue to resolve even if a physical legacy file exists.
for(const k of Object.keys(resources.virtual))delete resources.aliases[k];
const all=new Map([...map].filter(([k,v])=>k!==v&&k!=='index.html'&&k!=='ruqorakai-sw.js'));
for(const k of Object.keys(resources.packed))if(logical(k)!==k)all.set(k,logical(k));
const reEscape=s=>s.replace(/[.*+?^$(){}|[\]\\]/g,'\\$&');
const replacement=new Map();for(const [k,v] of all){replacement.set(k,v);replacement.set(encodeURI(k),encodeURI(v));}
// Keep original document-relative prefixes for pages: all settlement pages remain two levels below root.
const re=new RegExp([...replacement.keys()].sort((a,b)=>b.length-a.length).map(reEscape).join('|'),'g');
function exact(s){return s.replace(re,m=>replacement.get(m)).replace(/assets\/code\//g,'assets/atlas/').replace(/assets\/images\/artpack_/g,'script/js/images/artpack_');}
function relativeLink(raw,old,to){if(!raw||/^(?:[a-z][a-z0-9+.-]*:|\/\/|#|\$)/i.test(raw))return raw;
 let k=raw.search(/[?#]/),suffix=k<0?'':raw.slice(k),v=k<0?raw:raw.slice(0,k),decoded;try{decoded=decodeURIComponent(v)}catch{return raw;}
 const oldTarget=p.normalize(p.join(p.dirname(old),decoded));const newTarget=map.get(oldTarget)||aliases[oldTarget];if(!newTarget)return raw;
 const newBase=old==='index.html'?'.':p.dirname(to);let out=p.relative(newBase,newTarget);if(!out)out=p.basename(newTarget);return (v.includes('%')?encodeURI(out):out)+suffix;}
function rewrite(s,f,to){
 if(f==='script/js/flat-paths.js'){
  s=oldFlat.slice(0,oldFlat.indexOf('window.RRQ_FLAT_PATHS=')+22)+JSON.stringify(aliases)+oldFlat.slice(oldFlat.indexOf(';\nfunction rewrite'));
  return s.replace("new URL('../../',document.currentScript.src)","new URL('../../../',document.currentScript.src)");
 }
 if(f==='script/js/resource-map.js')return 'window.RRQ_RESOURCE_MAP='+JSON.stringify(resources)+';\n';
 if(f==='script/js/art-index.js'||/^assets\/images\/artpack_/.test(f))return s; // ZIP member names are immutable.
 if(f==='manifest.webmanifest'){const o=JSON.parse(s);o.id='../../';o.start_url='../../index.html';o.scope='../../';o.icons.forEach(i=>i.src='../../assets/app/'+p.basename(i.src));return JSON.stringify(o,null,2)+'\n';}
 if(f==='ruqorakai-sw.js'){return s.replace('launcher-v3','launcher-v4').replace(/\.\/manifest\.webmanifest/g,'./json/app/manifest.webmanifest').replace(/\.\/rrq-icon-/g,'./assets/app/rrq-icon-').replace("relative==='manifest.webmanifest'","relative==='json/app/manifest.webmanifest'||relative==='assets/app/game-shell.html'").replace('/^rrq-icon-','/^assets\\/app\\/rrq-icon-');}
 if(f.endsWith('.html')){s=s.replace(/(\b(?:src|href|poster)=)(["'])([^"']+)\2/g,(m,a,q,v)=>a+q+relativeLink(v,f,to)+q);}
 if(f.endsWith('.css')){s=s.replace(/url\(\s*(["']?)([^)'"]+)\1\s*\)/g,(m,q,v)=>'url('+q+relativeLink(v.trim(),f,to)+q+')');}
 if(/\.(md|txt)$/.test(f))s=s.replace(/(\]\()([^)\n]+)(\))/g,(m,a,v,b)=>a+relativeLink(v,f,to)+b);
 s=exact(s);
 if(f.startsWith('script/js/')||f.startsWith('assets/images/')&&f.endsWith('.js'))s=s.replace(/new URL\((['"])\.\.\/\.\.\/\1,\s*document\.currentScript\.src\)/g,"new URL('../../../',document.currentScript.src)");
 if(f==='index.html'){s=s.replace(/<head>/i,'<head><base href="../../">');s=s.replace(/href="#main"/g,'href="assets/app/game-shell.html#main"');}
 // The old root loader is intentionally retained, so SW registration and external start links keep their public scope.
 return s;}
const write=(f,b)=>{fs.mkdirSync(path.dirname(path.join(root,f)),{recursive:true});fs.writeFileSync(path.join(root,f),b);};
const stages=[];for(const [f,to] of map){let data=fs.readFileSync(path.join(root,f));if(converted.get(f)==='docx'){let xml=cp.execFileSync('unzip',['-p',path.join(root,f),'word/document.xml'],{encoding:'utf8',maxBuffer:32*1024*1024});data=Buffer.from(xml.replace(/<\/w:p>/g,'\n').replace(/<w:tab[^>]*\/>/g,'\t').replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&apos;/g,"'")+'\n');}
 else if(/\.(html|js|cjs|mjs|css|json|md|txt|webmanifest|svg)$/i.test(f)&&!/^assets\/images\/artpack_/.test(f)){const original=data.toString('utf8');const edited=rewrite(original,f,to);if(edited!==original)data=Buffer.from(edited);}
 stages.push([f,to,data]);}
for(const f of files)if(f!==self)fs.unlinkSync(path.join(root,f));
for(const [,to,data] of stages)write(to,data);
write('index.html','<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#081116"><link rel="manifest" href="json/app/manifest.webmanifest"><title>Rise of Ruqorakai</title><script>location.replace("assets/app/game-shell.html"+location.search+location.hash)</script></head><body><a href="assets/app/game-shell.html">Open Rise of Ruqorakai</a></body></html>\n');
write('ruqorakai-sw.js',"/* Root-scoped static-host PWA bootstrap; implementation lives in script/js/app. */\nimportScripts('./script/js/app/ruqorakai-sw.js');\n");
function prune(d){for(const e of fs.readdirSync(d,{withFileTypes:true}))if(e.isDirectory()){const q=path.join(d,e.name);prune(q);if(!fs.readdirSync(q).length)fs.rmdirSync(q);}}prune(root);
const final=walk(),bad=final.filter(f=>f.startsWith('assets/code/')||f.endsWith('.py')||f.startsWith('docs/')&&!/\.(md|txt)$/i.test(f)||/\.(js|cjs|mjs)$/.test(f)&&!f.startsWith('script/js/')&&f!=='ruqorakai-sw.js'||f.endsWith('.css')&&!/^style\/(atlas|app|avatar|game)\/[^/]+$/.test(f)||/\.json(?:\.gz)?$/.test(f)&&!/^json\/(atlas|app|avatar|game)\/[^/]+$/.test(f)||/^assets\/(app|avatar|game|atlas)\/[^/]+\//.test(f));
if(bad.length)throw Error('Architecture violations: '+bad.join(', '));
const missing=[],refCount={html:0,css:0};function check(raw,base,f,kind){if(!raw||/^(?:[a-z][a-z0-9+.-]*:|\/\/|#|\$)/i.test(raw))return;let v;try{v=decodeURIComponent(raw.split(/[?#]/)[0]);}catch{return;}if(!v)return;const q=p.normalize(p.join(base,v));refCount[kind]++;if(!exists(q)&&!aliases[q]&&!resources.packed[q]&&!resources.svg[q]&&!resources.virtual[q])missing.push({file:f,path:q});}
for(const f of final){if(f.endsWith('.html')){const s=read(f),base=f==='assets/app/game-shell.html'?'.':p.dirname(f);for(const m of s.matchAll(/(?:src|href|poster)=["']([^"']+)["']/g))check(m[1],base,f,'html');}
 if(f.endsWith('.css'))for(const m of read(f).matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g))check(m[1].trim(),p.dirname(f),f,'css');}
const jsonErrors=[];for(const f of final.filter(f=>f.endsWith('.json')))try{JSON.parse(read(f));}catch(e){jsonErrors.push(f+': '+e.message);}
const syntaxErrors=[];for(const f of final.filter(f=>/\.(js|cjs|mjs)$/.test(f)&&f!==self)){try{cp.execFileSync(process.execPath,['--check',path.join(root,f)],{stdio:'pipe'});}catch(e){syntaxErrors.push(f+': '+String(e.stderr||e.message).slice(0,500));}}
const essential=['assets/app/game-shell.html','assets/atlas/atlas.html','assets/game/dice.html','assets/game/Belavados_End_Credits.html','script/js/app/ruqorakai-account.js','script/js/images/artpack_000.js','json/app/manifest.webmanifest','script/wasm/atlas_core.wasm'];
const essentialMissing=essential.filter(f=>!exists(f));
const report={sourceFiles:files.length-1,finalFiles:final.length,relocated:[...map].filter(([k,v])=>k!==v).length,retired,converted:[...converted],referenceChecks:refCount,missingStaticReferences:missing,jsonErrors,syntaxErrors,essentialMissing,settlementPages:final.filter(f=>f.startsWith('assets/atlas/')&&f.endsWith('.html')&&f!=='assets/atlas/atlas.html').length};
write('docs/QA/MASTER_STRUCTURE_VALIDATION.txt',JSON.stringify(report,null,2)+'\n');
write('docs/guides/project/MASTER_STRUCTURE.md','# Master directory architecture\n\nAll runtime scripts are categorized under script/js; CSS under style; data under json; interfaces and specialized art under assets. The root index is a minimal launcher; the root service worker is a static-host scope bootstrap. Packed data and art retain their original member identifiers; the path resolver maps historical logical identifiers to physical destinations. Historic Python development/QA tools are retired, not a gameplay runtime; JavaScript checks and existing WebAssembly modules remain. Original Word references have been converted to text (embedded media and layout are not retained). Original transport CSV data compressed as .csv.gz stays under json/atlas. See QA/MASTER_STRUCTURE_VALIDATION.txt for validation.\n');
console.log(JSON.stringify(report,null,2));
if(jsonErrors.length||syntaxErrors.length||essentialMissing.length||report.settlementPages!==189||missing.some(x=>x.file.startsWith('assets/atlas/')||x.file==='assets/app/game-shell.html'||x.file.startsWith('assets/game/')))throw Error('Validation failed; do not publish');
fs.unlinkSync(path.join(root,self));

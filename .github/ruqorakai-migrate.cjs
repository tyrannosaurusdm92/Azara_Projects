'use strict';
/* One-shot repository maintenance; not shipped as a game runtime. Node + native ZIP extraction, no Python. */
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),crypto=require('node:crypto'),zlib=require('node:zlib');
const root=path.resolve(process.argv[2]||'Rise_Of_Ruqorakai'),P=path.posix;
const read=p=>fs.readFileSync(path.join(root,p),'utf8'),exists=p=>fs.existsSync(path.join(root,p)),write=(p,b)=>{fs.mkdirSync(path.dirname(path.join(root,p)),{recursive:true});fs.writeFileSync(path.join(root,p),b)};
function walk(d=''){return fs.readdirSync(path.join(root,d),{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(P.join(d,e.name)):[P.join(d,e.name)]);}
const original=walk();if(!original.includes('assets/code/atlas.html'))throw Error('Expected unmigrated game source, refusing second migration');
const app=/^(?:accessibility|app|archive91|flat-paths|hud-(?:layout|shell|chronicle-host)|resource-(?:map|mount)|ruqorakai-account|vendor__howler|campaign-hud|catalog|validation|project_tool)/i;
const atlas=/^(?:atlas|province(?:[-_]|$)|fixed-atlas|azara-|biome_catalog|transport_data|settlement-inscriptions|continental-atlas|chronicle-frame|canonical-registries|world-art|world_reference_index|geography__|transport__|routes|settlements|settlement_|fixed-province|map-pin|Belavados|terrain_manifest|province_dossier|classical__places|classical__transit|classical__world__provinces|chronicle-provinces|biome_)/i;
const avatar=/^(?:avatar|appearance|approved_appearance|ancestry|character(?:[-_.]|$)|current-sheet|original_sheet|sheet(?:[-_.]|$)|complete_sprite|complete_bestiary|bestiary_gallery|effect_overlay|weapon_directional|weapon_grips|races_and_heritages|racial_starting|classical__people|classical__sheet|jaspey|pass10_creator|studio|race_sources__|approved_races__)/i;
const images=/^(?:artpack_|art-bundle|art-index|bestiary-portraits|bestiary_directional__)/i;
const appData=/^(?:HUD_|hud-shell|game_config|game_manifest|classical__game_manifest|classical__original_|example_save|save_template|schemas|resource-manifest|canon_manifest|visual_asset_format_migration|relocation-audit|integration-audit|consolidation_audit|release-summary|projected_playtime|pass\d+[-_](?:validation|fixed-atlas-integration))/i;
const appStyle=/^(?:accessibility|campaign-hud|components|hud-|main\.|responsive|ruqorakai-account|ruqorakai-theme|wallpaper)/i;
function category(name,type){if(type==='js'&&images.test(name))return 'images';if(type==='json'&&appData.test(name)||type==='css'&&appStyle.test(name)||type==='js'&&app.test(name))return 'app';if(atlas.test(name))return 'atlas';if(avatar.test(name))return 'avatar';return 'game';}
const map=new Map(),removed=[],conversions=[],used=new Set();
function target(p){const n=P.basename(p);
 if(/\.py$/i.test(p)){removed.push(p);return null;}
 if(/\/hello$/.test(p)){removed.push(p);return null;}
 if(p==='index.html')return 'assets/app/index.html';
 if(p==='ruqorakai-sw.js')return 'script/js/app/ruqorakai-sw.js';
 if(/^rrq-icon-.*\.png$/.test(p))return 'assets/app/'+n;
 if(/\.(?:md|txt)$/i.test(p)){return p.startsWith('docs/')?p:'docs/guides/project/'+n;}
 if(/\.ttf$/i.test(p))return 'assets/ttf/'+n;
 if(/\.wasm$/i.test(p))return 'script/wasm/'+n;
 if(/\.(?:mp3|wav|ogg|m4a|flac|aac)$/i.test(p))return 'assets/audio/'+n;
 if(/\.(?:js|mjs|cjs)$/i.test(p)){let name=n;if(p.startsWith('docs/QA/'))name='qa__'+n;else if(p.startsWith('docs/references/'))name='reference__'+n;else if(p.startsWith('docs/'))name='guide__'+n;return 'script/js/'+category(name,'js')+'/'+name;}
 if(/\.css$/i.test(p))return 'style/'+category(n,'css')+'/'+n;
 if(/\.(?:json(?:\.gz)?|csv(?:\.gz)?)$/i.test(p)){const name=p.startsWith('docs/QA/')?'qa__'+n:p.startsWith('docs/references/')?'reference__'+n:p.startsWith('docs/guides/')?'guide__'+n:n;return 'json/'+(p.startsWith('docs/QA/')?'app':category(n,'json'))+'/'+name;}
 if(/\.html$/i.test(p)){if(p.startsWith('assets/code/'))return 'assets/'+(/^(?:dice|Belavados_End_Credits)\.html$/i.test(n)?'game':'atlas')+'/'+n;if(p.startsWith('docs/'))return 'assets/avatar/'+n;return 'assets/'+category(n,'js')+'/'+n;}
 if(/\.docx$/i.test(p)){const out=p.replace(/\.docx$/i,'.txt');conversions.push([p,out,'docx']);return out;}
 if(/\.(?:sha256|tsv)$/i.test(p)){const out=p+'.txt';conversions.push([p,out,'text']);return out;}
 if(/\.(?:png|webp|jpe?g|svg|gif|avif|bmp)$/i.test(p)){
  let cat='images';if(p.startsWith('assets/images/app/')||/^app__|^steampunk_wallpaper|^rrq-icon-/.test(n))cat='app';
  else if(/^(?:atlas__|Belavados_28_|classical__classical__maps__)/.test(n))cat='atlas';
  else if(/^(?:avatar_fitted__|directional_sprites__|eyes\.|hair\.|horns\.|markings\.|mouth\.|effect_overlays__)/.test(n))cat='avatar';
  else if(/^(?:bestiary_directional__|bestiary_portraits__|weapon_directional__|gear_item_cutouts__|gear_item_sources__|reactions__|classical__classical__transit__)/.test(n))cat='game';
  return 'assets/'+cat+'/'+n;
 }
 if(p==='.nojekyll'||p==='manifest.webmanifest')return p;
 if(p.startsWith('docs/')){const out=p+'.txt';conversions.push([p,out,'text']);return out;}
 throw Error('Unclassified source file: '+p);
}
for(const p of original){const q=target(p);if(!q)continue;if(used.has(q))throw Error('Destination collision: '+q);used.add(q);map.set(p,q);}
const dirs=['script/js/images','script/js/atlas','script/js/app','script/js/avatar','script/js/game','script/wasm','style/atlas','style/app','style/avatar','style/game','assets/app','assets/avatar','assets/game','assets/atlas','assets/images','assets/audio','assets/ttf','json/atlas','json/app','json/avatar','json/game','docs/guides/project','docs/guides/world','docs/guides/character','docs/guides/alignment','docs/guides/magic','docs/guides/combat','docs/guides/equipment','docs/guides/items','docs/guides/bestiary','docs/guides/quests','docs/guides/progression','docs/guides/technical','docs/QA','docs/references/research','docs/references/original_sources'];
for(const d of dirs)fs.mkdirSync(path.join(root,d),{recursive:true});
const aliases=Object.fromEntries([...map].filter(([p,q])=>p!==q));
const oldFlat=read('script/js/flat-paths.js'),start=oldFlat.indexOf('alias=window.RRQ_FLAT_PATHS=')+'alias=window.RRQ_FLAT_PATHS='.length,end=oldFlat.indexOf(';\nfunction rewrite',start);if(end<start)throw Error('Could not locate original flat-path manifest');
const oldAlias=JSON.parse(oldFlat.slice(start,end));
function canonical(p){let guard=0;while(oldAlias[p]&&guard++<20)p=oldAlias[p];return map.get(p)||p;}
const physicalAliases={...Object.fromEntries(Object.keys(oldAlias).map(k=>[k,canonical(k)])),...aliases};delete physicalAliases['index.html'];delete physicalAliases['ruqorakai-sw.js'];
const packed=JSON.parse(read('script/js/resource-map.js').replace(/^window\.RRQ_RESOURCE_MAP=/,'').trim().replace(/;$/,''));
const originalPackedKeys=new Set([...Object.keys(packed.packed||{}),...Object.keys(packed.svg||{}),...Object.keys(packed.virtual||{}),...Object.keys(packed.aliases||{})]);
// Preserve archive member names and their checksums. Relocate only the physical container pointers.
for(const row of Object.values(packed.packed||{})){row.path=canonical(row.path);if(!used.has(row.path))throw Error('Missing packed file '+row.path);}
for(const row of Object.values(packed.svg||{})){row[0]=canonical(row[0]);if(!used.has(row[0]))throw Error('Missing SVG archive '+row[0]);}
for(const [key,row] of Object.entries(packed.packed||{})){const logical=row.path.replace(/\.gz$/,'');if(logical!==key&&!originalPackedKeys.has(logical))packed.aliases[logical]=key;}
for(const k of originalPackedKeys){if(k.startsWith('json/')){const newKey='json/'+category(P.basename(k),'json')+'/'+P.basename(k);if(newKey!==k&&!originalPackedKeys.has(newKey))packed.aliases[newKey]=k;}}
const mapEntries=new Map();
for(const [p,q] of Object.entries(physicalAliases)){if(p===q||!p.includes('/')||!used.has(q))continue;mapEntries.set(p,q);const e=encodeURI(p),f=encodeURI(q);if(e!==p)mapEntries.set(e,f);}
const esc=s=>s.replace(/[.*+?^\${}()|[\]\\]/g,'\\$&');
const re=new RegExp([...mapEntries.keys()].sort((a,b)=>b.length-a.length).map(esc).join('|'),'g');
function rewrite(s){return s.replace(re,m=>mapEntries.get(m)).replace(/assets\/code\//g,'assets/atlas/').replace(/assets\/images\/artpack_/g,'script/js/images/artpack_').replace(/\.\.\/code\//g,'../atlas/');}
function relRewrite(s,p,q){const from=P.dirname(p),to=P.dirname(q);
  // File-relative HTML and CSS resource attributes; preserve queries and fragments.
  const resolve=(v)=>{if(!v||/^(?:[a-z]+:|\/\/|#|\/|\$|\{)/i.test(v)||v.includes('\${'))return v;const m=v.match(/^([^?#]+)(.*)$/);if(!m)return v;let f;try{f=decodeURI(m[1]);}catch{f=m[1];}const old=P.normalize(P.join(from,f));const next=map.get(old)||canonical(old);if(!used.has(next))return v;const relative=P.relative(to,old==='index.html'?'index.html':next)||P.basename(next);return (v.includes('%')?encodeURI(relative):relative)+m[2];};
  if(/\.html$/i.test(p)&&p!=='index.html')s=s.replace(/(\b(?:src|href|poster|data)\s*=\s*)(["'])([^"'<>]+)\2/gi,(a,b,c,v)=>b+c+resolve(v)+c);
  if(/\.css$/i.test(p))s=s.replace(/(url\(\s*)(["']?)([^)'"]+)\2(\s*\))/gi,(a,b,c,v,d)=>b+c+resolve(v.trim())+c+d);
  return s;
}
function decodeXML(s){return s.replace(/&(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-f]+);/gi,m=>{const v=m.slice(1,-1);return ({amp:'&',lt:'<',gt:'>',quot:'"',apos:"'"}[v]??String.fromCodePoint(v[0]==='#'?(v[1]==='x'?parseInt(v.slice(2),16):Number(v.slice(1))):32));});}
const converted=new Map(conversions.map(([p,q,t])=>[p,t]));
const report={sourceFiles:original.length,moves:[],retired:removed,converted:[],rewritten:[],validation:{}};
const temp=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'rrq-architecture-'));
function stage(q,b){const f=path.join(temp,q);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,b);}
for(const [p,q] of map){let bytes=fs.readFileSync(path.join(root,p)),s=null;
 if(converted.get(p)==='docx'){const xml=cp.execFileSync('unzip',['-p',path.join(root,p),'word/document.xml'],{maxBuffer:64*1024*1024}).toString();s='Source document: '+P.basename(p)+'\n\n'+[...xml.matchAll(/<w:p(?:\s[^>]*)?>[\s\S]*?<\/w:p>/g)].map(m=>[...m[0].matchAll(/<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>/g)].map(t=>decodeXML(t[1])).join('')).join('\n');report.converted.push({from:p,to:q,kind:'DOCX body text; original binary retained in Git history'});}
 else if(converted.has(p)){s=bytes.toString('utf8');report.converted.push({from:p,to:q,kind:'plain text'});}
 else if(/\.(?:html|css|js|cjs|mjs|json|md|txt|csv|webmanifest)$/i.test(p)&&!/^assets\/images\/artpack_/.test(p)&&p!=='script/js/art-index.js')s=bytes.toString('utf8');
 if(s!==null){
  const before=s;
  if(p==='script/js/flat-paths.js'){
   // Legacy logical identifiers in immutable archive records are mapped to actual new URLs.
   s=oldFlat.slice(0,start)+JSON.stringify(physicalAliases)+oldFlat.slice(end);
   s=s.replace("new URL('../../',document.currentScript.src)","new URL('../../../',document.currentScript.src)");
   s=s.replace("newPath=alias[path];","newPath=alias[path]||null;");
   s=s.replace("for(const [ctor,attr] of [[HTMLImageElement,'src'],[HTMLScriptElement,'src'],[HTMLLinkElement,'href'],[HTMLMediaElement,'src']])","for(const [ctor,attr] of [[HTMLImageElement,'src'],[HTMLScriptElement,'src'],[HTMLLinkElement,'href'],[HTMLMediaElement,'src'],[HTMLIFrameElement,'src'],[HTMLAnchorElement,'href'],[HTMLSourceElement,'src']])");
   s=s.replace("const originalFetch=", "window.RRQ_PATH_RESOLVE=rewrite;\nconst set=Element.prototype.setAttribute;Element.prototype.setAttribute=function(n,v){return set.call(this,n,/^(?:src|href|poster|data)$/i.test(n)?rewrite(v):v)};\nconst fix=n=>{if(n.nodeType!==1)return;for(const el of [n,...n.querySelectorAll('[src],[href],[poster]')])for(const k of ['src','href','poster']){const v=el.getAttribute(k);if(v){const r=rewrite(v);if(r!==v)set.call(el,k,r)}}};new MutationObserver(rs=>{for(const r of rs){if(r.type==='attributes')fix(r.target);else for(const n of r.addedNodes)fix(n)}}).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['src','href','poster']});\nconst originalFetch=");
  }else if(p==='script/js/resource-map.js'){s='window.RRQ_RESOURCE_MAP='+JSON.stringify(packed)+';\n';}
  else if(p==='index.html'){s=rewrite(s).replace(/<head([^>]*)>/i,'<head$1><base href="../../">').replace(/(["'])rrq-icon-/g,'$1assets/app/rrq-icon-').replace('href="#main"','href="assets/app/index.html#main"');}
  else if(p==='manifest.webmanifest'){const j=JSON.parse(s);for(const icon of j.icons||[])icon.src=map.get(icon.src)||icon.src;s=JSON.stringify(j,null,2)+'\n';}
  else if(p==='ruqorakai-sw.js'){s=rewrite(s).replace(/\.\/rrq-icon-/g,'./assets/app/rrq-icon-').replace('ruqorakai-pass37-launcher-v3','ruqorakai-pass37-architecture-v4').replace("/^rrq-icon-.*\\.png$/","/^assets\\/app\\/rrq-icon-.*\\.png$/").replace("relative==='index.html'","relative==='index.html'||relative==='assets/app/index.html'");}
  else{
   s=relRewrite(s,p,q);s=rewrite(s);
   if(p.startsWith('script/js/'))s=s.replace(/new URL\(['"]\.\.\/\.\.\/['"],\s*document\.currentScript\.src\)/g,"new URL('../../../',document.currentScript.src)");
   if(p.startsWith('docs/QA/')&&/\.(?:cjs|js|mjs)$/.test(p))s=s.replace(/(__dirname\s*,\s*['"])\.\.\/\.\.(['"])/g,'$1../../..$2');
   if(p.startsWith('docs/references/')&&p.endsWith('.html'))s=s.replace(/\.\.\/\.\.\/\.\.\/(script\/|style\/|assets\/|json\/)/g,'../../$1');
   if(p.endsWith('ruqorakai-account.js'))s=s.replace("navigator.serviceWorker.register('./ruqorakai-sw.js')","navigator.serviceWorker.register(new URL('ruqorakai-sw.js',document.baseURI))");
  }
  if(s!==before){bytes=Buffer.from(s);report.rewritten.push(q);}
 }
 stage(q,bytes);if(p!==q)report.moves.push([p,q]);
}
// GitHub Pages requires a root entry and same-scope worker. Both are minimal launchers.
stage('index.html','<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Rise of Ruqorakai</title><link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="assets/app/rrq-icon-192.png"><script>location.replace("assets/app/index.html"+location.search+location.hash);</script></head><body><a href="assets/app/index.html">Launch Rise of Ruqorakai</a></body></html>\n');
stage('ruqorakai-sw.js',"/* GitHub Pages root-scope bootstrap; implementation lives in script/js/app. */\nimportScripts('./script/js/app/ruqorakai-sw.js');\n");
const note='# Master architecture migration\n\nThe application uses the categorized file tree. Root index.html and ruqorakai-sw.js are minimal GitHub Pages/PWA scope bootstraps; the manifest and .nojekyll remain at the root. Runtime JS, CSS, JSON, and WASM are categorized. Immutable ZIP/gzip payloads retain logical archive IDs; flat-paths resolves legacy identifiers to canonical physical locations. Original DOCX body text was extracted; original rich formatting and binary files remain available in Git history. Retired Python build/QA scripts were not gameplay dependencies; WebAssembly runtime modules are retained unchanged. Historical reports and hashes are not a certification of this migration. No full browser gameplay or cloud authentication is implied by static validation.\n\nRetired files:\n'+removed.map(x=>'- '+x).join('\n')+'\n';
stage('docs/guides/project/MASTER_ARCHITECTURE.md',note);stage('assets/ttf/.gitkeep','');for(const d of dirs.filter(d=>d.startsWith('docs/'))){if(!fs.existsSync(path.join(temp,d)))stage(d+'/README.md','# '+P.basename(d)+'\n\nReserved for documentation in this category.\n');}
const inTemp=p=>fs.existsSync(path.join(temp,p));
function allTemp(d=''){return fs.readdirSync(path.join(temp,d),{withFileTypes:true}).flatMap(e=>e.isDirectory()?allTemp(P.join(d,e.name)):[P.join(d,e.name)]);}
const files=allTemp(),set=new Set(files);const violations=files.filter(p=>p.startsWith('assets/code/')||/\.py$/i.test(p)||p.startsWith('docs/')&&!/\.(md|txt)$/i.test(p)||/\.(?:js|cjs|mjs)$/i.test(p)&&!p.startsWith('script/js/')&&p!=='ruqorakai-sw.js'||/\.css$/i.test(p)&&!/^style\/(?:app|game|avatar|atlas)\//.test(p)||/\.json(?:\.gz)?$/i.test(p)&&!/^json\/(?:app|game|avatar|atlas)\//.test(p)||/^assets\/(?:app|game|avatar|atlas)\/[^/]+\//.test(p));
if(violations.length)throw Error('Architecture violations: '+violations.join(', '));
if(files.filter(x=>/^assets\/atlas\/.+\.html$/.test(x)).length!==190)throw Error('Expected atlas + 189 settlement pages');
for(const p of files.filter(p=>p.endsWith('.wasm'))){const b=fs.readFileSync(path.join(temp,p));if(!WebAssembly.validate(b))throw Error('Invalid WebAssembly '+p);}
const missing=[];for(const p of files.filter(p=>p.endsWith('.html')&&!p.startsWith('assets/avatar/race_sources__'))){
 const s=fs.readFileSync(path.join(temp,p),'utf8'),base=p==='assets/app/index.html'?'':P.dirname(p);
 // Static script/style links must be actual files; skip HTML embedded templates.
 for(const m of s.matchAll(/<(?:script|link)\b[^>]*?\b(?:src|href)\s*=\s*["']([^"']+)["']/gi)){const v=m[1].split(/[?#]/)[0];if(!v||/^(?:[a-z]+:|\/\/|#|\$|\{)/i.test(v)||v.includes('\${'))continue;let target;try{target=P.normalize(P.join(base,decodeURI(v)));}catch{target=P.normalize(P.join(base,v));}if(!set.has(target))missing.push([p,v,target]);}
}
if(missing.length)throw Error('Unresolved static scripts/styles: '+JSON.stringify(missing.slice(0,50)));
let checks=0;for(const p of files.filter(p=>/\.(?:js|cjs|mjs)$/.test(p))){const r=cp.spawnSync(process.execPath,['--check',path.join(temp,p)],{encoding:'utf8',maxBuffer:1024*1024});if(r.status!==0)throw Error('JS syntax check failed '+p+' '+r.stderr);checks++;}
report.validation={files:files.length,settlements:189,wasm:files.filter(p=>p.endsWith('.wasm')).length,javascriptSyntaxChecks:checks,staticScriptStyleMissing:missing.length,architectureViolations:violations.length,fullBrowserTest:'not executed'};
stage('docs/guides/project/MASTER_ARCHITECTURE_VALIDATION.txt',JSON.stringify(report,null,2)+'\n');
for(const p of original)fs.rmSync(path.join(root,p),{force:true});
function prune(d){for(const e of fs.readdirSync(d,{withFileTypes:true}))if(e.isDirectory()){const f=path.join(d,e.name);prune(f);if(!fs.readdirSync(f).length)fs.rmdirSync(f);}}prune(root);
for(const p of allTemp()){write(p,fs.readFileSync(path.join(temp,p)));}
for(const d of dirs)if(!fs.existsSync(path.join(root,d)))fs.mkdirSync(path.join(root,d),{recursive:true});
// Git cannot track empty directories. Preserve the font directory and empty guide categories with Markdown notes only in docs; fonts stay empty until provided.
fs.rmSync(temp,{recursive:true,force:true});
console.log(JSON.stringify({moved:report.moves.length,converted:report.converted.length,retired:report.retired.length,rewritten:report.rewritten.length,validation:report.validation},null,2));

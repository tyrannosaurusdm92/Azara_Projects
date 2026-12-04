'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),cp=require('node:child_process'),crypto=require('node:crypto'),zlib=require('node:zlib');
const root=path.resolve(process.argv[2]||'Rise_Of_Ruqorakai'),P=path.posix;
const read=p=>fs.readFileSync(path.join(root,p),'utf8'),write=(p,s)=>{fs.mkdirSync(path.dirname(path.join(root,p)),{recursive:true});fs.writeFileSync(path.join(root,p),s);},json=p=>JSON.parse(read(p)),exists=p=>fs.existsSync(path.join(root,p));
function walk(d=''){return fs.readdirSync(path.join(root,d),{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(P.join(d,e.name)):[P.join(d,e.name)]);}
const before=walk(),oldData=read('script/js/atlas/atlas-data.js'),marker='window.ATLAS_PROVINCES = ',start=oldData.indexOf(marker)+marker.length,end=oldData.indexOf('];',start)+1;
const provinces=JSON.parse(oldData.slice(start,end)),sites=provinces.flatMap(p=>p.settlements),byId=new Map(sites.map(s=>[s.id,s])),moves=new Map(),corrections=new Map();
assert.equal(provinces.length,28);assert.equal(sites.length,189);assert.equal(byId.size,189);
for(const s of sites){assert(exists(s.page),s.page);const dest='assets/game/'+P.basename(s.page);assert(!exists(dest),dest);moves.set(s.page,dest);}
const originalPageIndex=json('json/game/settlement-page-manifest.json'),originalAtlas=json('json/atlas/atlas_provinces.json');
let repaired=0;for(const s of originalPageIndex){const actual=byId.get(s.id);assert(actual,s.id);if(s.page!==actual.page){corrections.set(s.page,actual.page);repaired++;}}
assert.equal(repaired,69);
for(const p of originalAtlas.provinces)for(const s of p.settlements){const actual=byId.get(s.id);assert(actual,s.id);if(s.page!==actual.page)corrections.set(s.page,actual.page);}
const replacements=new Map(moves);
for(const [bad,good] of corrections)replacements.set(bad,moves.get(good));
for(const [a,b] of [...replacements]){const enc=encodeURI(a);if(enc!==a)replacements.set(enc,encodeURI(b));}
const esc=s=>s.replace(/[.*+?^\${}()|[\]\\]/g,'\\$&');
const re=new RegExp([...replacements.keys()].sort((a,b)=>b.length-a.length).map(esc).join('|'),'g');
const rewrite=s=>s.replace(re,m=>replacements.get(m));
const flatPath='script/js/app/flat-paths.js',resourcePath='script/js/app/resource-map.js',standalone='json/app/resource-manifest.json';
const flat=read(flatPath),tag='alias=window.RRQ_FLAT_PATHS=',i=flat.indexOf(tag)+tag.length,j=flat.indexOf(';\nfunction rewrite',i),aliases=JSON.parse(flat.slice(i,j));
const changed=[];
for(const p of before){
 if([flatPath,resourcePath,standalone].includes(p)||!/\.(?:html|css|js|cjs|mjs|json|md|txt|csv|webmanifest)$/i.test(p)||/\/artpack_\d+\.js$/.test(p))continue;
 if(p==='docs/guides/project/MASTER_ARCHITECTURE_VALIDATION.txt')continue; // historical migration evidence, not a live manifest
 const old=read(p);let s=rewrite(old);
 if(moves.has(p))s=s.replace(/(\bhref=["'])atlas\.html(?=[?#"'])/g,'$1../atlas/atlas.html');
 if(p==='assets/atlas/atlas.html'){
  let count=0;
  s=s.replace(/("(?:href|page)":")([^"]+\.html)"/g,(all,prefix,file)=>{const old='assets/atlas/'+file;if(!moves.has(old))return all;count++;return prefix+'../game/'+P.basename(moves.get(old))+'"';});
  assert.equal(count,378,'active atlas inline page and href records');
 }

 if(p==='script/js/atlas/atlas.js'){
  const anchor="a.href=encodeURI(s.page.split('/').pop())";assert(s.includes(anchor));s=s.replace(anchor,"a.href=encodeURI('../game/'+s.page.split('/').pop())");
 }
 if(p==='json/app/game_config.json'){const d=JSON.parse(s);d.dicePresentation.entry='assets/game/dice.html';s=JSON.stringify(d,null,2)+'\n';}
 if(p==='script/js/app/ruqorakai-sw.js')s=s.replace('ruqorakai-pass37-architecture-v4','ruqorakai-pass37-architecture-v5');
 if(p=== 'docs/guides/project/MASTER_ARCHITECTURE.md')s+='\n## Audit correction\n\nInteractive settlement HTML belongs in assets/game/. Continental atlas navigation and map artwork remain in assets/atlas/. Both runtime and standalone resource manifests use the same physical paths. Historical archive member IDs remain unchanged. See the audit report for outstanding historical Python test parity.\n';
 if(s!==old){write(p,s);changed.push(p);}
}
for(const [a,b] of moves)fs.renameSync(path.join(root,a),path.join(root,b));
const current=new Set(walk());
const map=JSON.parse(read(resourcePath).replace(/^window\.RRQ_RESOURCE_MAP=/,'').trim().replace(/;$/,''));
for(const row of Object.values(map.packed||{}))if(replacements.has(row.path))row.path=replacements.get(row.path);
for(const row of Object.values(map.svg||{}))if(replacements.has(row[0]))row[0]=replacements.get(row[0]);
const expectedCorrections={
'json/routes.json':[1018463,'e12cd8b1643d747831a0a2cf76f8261f7a81f47a4fad473eb5f2764b7128b631'],
'json/settlements.json':[93365,'d7da3f56856205dbb05d0952875665f3ca09b78bf9366a32ffff440065c9aa84'],
'json/transport/direct_services_timetables.csv':[569654,'c56949ef8575078aa0b81936f1b92600e4f1f7e195af7497c79dc5ab12975fbb'],
'json/transport/all_pairs_settlement_distances_and_connections.csv':[12868905,'a9552af5da64e609a63c567691cf8b7989e2f92116457317a112f923374b1133'],
'json/transport/province_capital_pair_itineraries.json':[339097,'cd5dac64e352d0c845cd77cccb3fb53c0d1673baffb7ebb19b28955702b6053c'],
'json/transport/all_settlement_pairs_public_itineraries.json':[18727357,'5e34217359fd79fb4ddfd648f81b9101a4f8e22c7a4c0a96d64073ad5fad3fe6']};
for(const [key,[size,sha256]] of Object.entries(expectedCorrections)){const row=map.packed[key];assert(row,key);const data=zlib.gunzipSync(fs.readFileSync(path.join(root,row.path)));assert.equal(data.length,size,key);assert.equal(crypto.createHash('sha256').update(data).digest('hex'),sha256,key);if(key.endsWith('.json'))JSON.parse(data);row.size=size;row.sha256=sha256;}
console.log('PASS six stale original gzip manifest entries corrected against supplied ZIP checksums');

for(const row of Object.values(map.packed||{}))assert(current.has(row.path),row.path);
for(const row of Object.values(map.svg||{}))assert(current.has(row[0]),row[0]);
for(const [k,v] of Object.entries(aliases)){const newValue=replacements.get(v)||v;if(current.has(newValue)||map.packed[newValue]||map.svg[newValue]||map.virtual[newValue]||map.aliases[newValue])aliases[k]=newValue;else delete aliases[k];}
for(const [k,v] of replacements)if(current.has(v))aliases[decodeURI(k)]=v;
aliases['assets/dice/index.html']='assets/game/dice.html';
write(flatPath,flat.slice(0,i)+JSON.stringify(aliases)+flat.slice(j));
write(resourcePath,'window.RRQ_RESOURCE_MAP='+JSON.stringify(map)+';\n');write(standalone,JSON.stringify(map,null,2)+'\n');
const updated=json('json/game/settlement-page-manifest.json'),atlas=json('json/atlas/atlas_provinces.json');
for(const records of [updated,atlas.provinces.flatMap(p=>p.settlements)]){assert.equal(records.length,189);for(const r of records)assert.equal(r.page,moves.get(byId.get(r.id).page));}
assert.equal(walk('assets/atlas').filter(p=>p.endsWith('.html')).length,1);
assert.equal(walk('assets/game').filter(p=>moves.has('assets/atlas/'+P.basename(p))).length,189);
const violations=walk().filter(p=>p.startsWith('assets/code/')||/\.py$/i.test(p)||p.startsWith('docs/')&&!/\.(md|txt)$/i.test(p)||/\.(js|cjs|mjs)$/i.test(p)&&p!=='ruqorakai-sw.js'&&!/^script\/js\/(images|atlas|app|avatar|game)\//.test(p)||/\.css$/i.test(p)&&!/^style\/(atlas|app|avatar|game)\//.test(p)||/\.json(?:\.gz)?$/i.test(p)&&!/^json\/(atlas|app|avatar|game)\//.test(p)||/^assets\/(app|avatar|game|atlas)\/[^/]+\//.test(p));
assert.deepEqual(violations,[]);
const archiveChecks=sites.map(s=>{const dest=moves.get(s.page),html=read(dest),m=html.match(/<script[^>]*id="provinceArchive"[^>]*>([\s\S]*?)<\/script>/);assert(m,dest);const prior=cp.execFileSync('git',['show','HEAD:'+path.basename(root)+'/'+s.page],{maxBuffer:24*1024*1024}).toString().match(/<script[^>]*id="provinceArchive"[^>]*>([\s\S]*?)<\/script>/);assert(prior,dest);assert.equal(m[1],prior[1],dest+' archive changed');return s.id;});
const missing=[];for(const p of walk().filter(p=>p.endsWith('.html')&&!p.startsWith('assets/avatar/'))){const s=read(p),base=p==='assets/app/index.html'?'':P.dirname(p);for(const m of s.matchAll(/<(?:script|link)\b[^>]*?\b(?:src|href)\s*=\s*["']([^"']+)["']/gi)){let v=m[1].split(/[?#]/)[0];if(!v||/^(?:[a-z]+:|\/\/|#|\$|\{)/i.test(v)||v.includes('\${'))continue;try{v=decodeURI(v)}catch{}const target=P.normalize(P.join(base,v));if(!exists(target))missing.push([p,v,target]);}}
assert.deepEqual(missing,[]);
write('docs/QA/ARCHITECTURE_AUDIT_CORRECTIONS.txt',JSON.stringify({restoredEmptyArtwork:{file:'assets/game/bestiary_directional__creature-kelpies.webp',source:'script/js/images/bestiary_directional__creature-kelpies.webp.js',gitBlob:'dba8014a65c7bf530258d791058dbcbe93cee940'},sourceCommit:'52fe86089bdbcd563e0fead943c482a3b88e729d',originalZipGitTree:'907aac7d6747c6a6a850616c083bc1dee50cfbe3',settlementMoves:[...moves],incorrectStandalonePathsRepaired:repaired,settlementArchivePayloadsUnchanged:archiveChecks.length,changedTextFiles:changed,resourceManifestsSynchronized:true,originalPackedMetadataCorrections:expectedCorrections,packedResources:Object.keys(map.packed).length,svgResources:Object.keys(map.svg).length,aliases:Object.keys(map.aliases).length,staticScriptStyleMissing:missing.length,architectureViolations:violations.length,rootExceptions:['index.html','ruqorakai-sw.js','manifest.webmanifest','.nojekyll']},null,2)+'\n');
console.log('PASS architecture, 189 settlement archives, 69 stale paths, synchronized resource map, static references',changed.length);

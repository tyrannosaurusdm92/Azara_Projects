'use strict';
// Run from any directory with Node. This is developer QA, not a game runtime.
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../../..'),read=p=>fs.readFileSync(path.join(root,p),'utf8'),exists=p=>fs.existsSync(path.join(root,p))&&fs.statSync(path.join(root,p)).isFile();
const resource=JSON.parse(read('json/app/resource-manifest.json'));
assert.deepEqual(resource,JSON.parse(read('script/js/app/resource-map.js').replace(/^window\.RRQ_RESOURCE_MAP=/,'').trim().replace(/;$/,'')));
const flat=JSON.parse(read('script/js/app/flat-paths.js').split('alias=window.RRQ_FLAT_PATHS=')[1].split(';\nfunction rewrite')[0]);
function terminal(p){const seen=new Set();while(resource.aliases[p]){assert(!seen.has(p),'Resource alias cycle: '+p);seen.add(p);p=resource.aliases[p];}return p;}
function valid(p){p=terminal(p);return exists(p)||Boolean(resource.packed[p]||resource.svg[p]||resource.virtual?.[p]);}
for(const [from,to] of Object.entries(resource.aliases))assert(valid(to),from+' -> '+to);
for(const [from,to] of Object.entries(flat))assert(valid(to),from+' -> '+to);
for(const [from,row] of Object.entries(resource.packed))assert(exists(row.path),from+' -> '+row.path);
for(const [from,row] of Object.entries(resource.svg))assert(exists(row[0]),from+' -> '+row[0]);
const allowed={script:['js','wasm'],style:['atlas','app','avatar','game'],assets:['app','avatar','game','atlas','images','audio','ttf'],json:['atlas','app','avatar','game'],docs:['guides','QA','references']};
const rootFiles=new Set(['index.html','.nojekyll','ruqorakai-sw.js','manifest.webmanifest']);
const categories=['atlas','app','avatar','game'],jsCategories=[...categories,'images'];
let count=0;
function walk(dir=''){for(const item of fs.readdirSync(path.join(root,dir),{withFileTypes:true})){const p=dir?dir+'/'+item.name:item.name,parts=p.split('/');if(item.isDirectory()){if(!dir)assert(allowed[item.name],'Unexpected root directory '+p);if(parts.length===2)assert(allowed[parts[0]]?.includes(parts[1]),'Unexpected category '+p);if(parts[0]==='assets'&&categories.includes(parts[1]))assert(parts.length<=2,'Nested asset directory '+p);walk(p);continue;}count++;const e=path.extname(p).toLowerCase();if(parts.length===1)assert(rootFiles.has(p),'Unexpected root file '+p);assert(!p.startsWith('assets/code/'),'Retired code directory '+p);assert(!['.py','.pyc','.pyo'].includes(e),'Python artifact '+p);if(parts[0]==='docs')assert(['.md','.txt'].includes(e),'Invalid documentation '+p);if(['.js','.cjs','.mjs'].includes(e)&&p!=='ruqorakai-sw.js')assert(parts[0]==='script'&&parts[1]==='js'&&jsCategories.includes(parts[2]),'Misplaced JS '+p);if(e==='.css')assert(parts[0]==='style'&&categories.includes(parts[1]),'Misplaced CSS '+p);if(e==='.json')assert(parts[0]==='json'&&categories.includes(parts[1]),'Misplaced JSON '+p);if(e==='.wasm')assert(p.startsWith('script/wasm/'),'Misplaced WASM '+p);if(e==='.html'&&p!=='index.html'){assert(path.basename(p)!=='index.html','Duplicate index '+p);assert(parts[0]==='assets'&&categories.includes(parts[1])&&parts.length===3,'Misplaced HTML '+p);}if(e==='.ttf')assert(p.startsWith('assets/ttf/'),'Misplaced font '+p);if(['.mp3','.wav','.ogg','.m4a'].includes(e))assert(p.startsWith('assets/audio/'),'Misplaced audio '+p);}}
walk();
console.log('PASS architecture paths:',count,'files;',Object.keys(flat).length,'flat aliases;',Object.keys(resource.aliases).length,'resource aliases;',Object.keys(resource.packed).length,'packed assets;',Object.keys(resource.svg).length,'embedded SVG resources.');

const {pathToFileURL,fileURLToPath}=require('node:url');
const manifestPath='manifest.webmanifest', manifest=JSON.parse(read(manifestPath));
const manifestURL=pathToFileURL(path.join(root,manifestPath)),rootURL=pathToFileURL(root+path.sep);
for(const key of ['id','scope'])assert.equal(new URL(manifest[key],manifestURL).href,rootURL.href,key);
assert.equal(fileURLToPath(new URL(manifest.start_url,manifestURL)),path.join(root,'index.html'));
for(const icon of manifest.icons)assert(fs.existsSync(fileURLToPath(new URL(icon.src,manifestURL))),icon.src);
for(const p of ['index.html'])assert(read(p).includes('href="'+manifestPath+'"'),p+' manifest');
assert(read('script/js/app/ruqorakai-sw.js').includes(manifestPath),'Service worker manifest cache path');
for(const name of ['appearance_catalog.js','appearance_sheet.js']){
 const target='script/js/avatar/'+name;
 assert(exists(target),target);
 assert(!exists('script/js/app/'+name),'Misplaced avatar script '+name);
 assert(read('index.html').includes(target),target+' launcher reference');
}
assert(!exists('assets/app/index.html'),'Nested index must not exist');
assert(!read('index.html').includes('location.replace("assets/app/index.html"'),'Root must run the actual game');
console.log('PASS PWA manifest paths, unchanged root scope, icon URLs and categorized avatar scripts.');

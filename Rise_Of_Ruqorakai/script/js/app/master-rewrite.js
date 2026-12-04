/* Isolated master-structure rewrite helper; not a browser dependency. */
function makeRewriter(map,flat,resources){
 const dir=f=>f.includes('/')?f.slice(0,f.lastIndexOf('/')):'';
 const base=f=>f.split('/').pop();
 const norm=s=>{const out=[];for(const v of s.split('/')){if(!v||v==='.')continue;if(v==='..'){if(out.length&&out.at(-1)!=='..')out.pop();else out.push(v);}else out.push(v);}return out.join('/');};
 const rel=(from,to)=>{const a=from.split('/').filter(Boolean),b=to.split('/').filter(Boolean);while(a.length&&b.length&&a[0]===b[0]){a.shift();b.shift();}return '../'.repeat(a.length)+b.join('/');};
 const getNew=k=>map[k]||k;
 const logical=k=>map[k]||(map[k+'.gz']?map[k+'.gz'].replace(/\.gz$/,''):k);
 const alias={};for(const [k,v] of Object.entries(flat))alias[k]=getNew(v);
 for(const [k,v] of Object.entries(map))if(k!==v&&!['index.html','ruqorakai-sw.js'].includes(k)&&!k.endsWith('.docx'))alias[k]=v;
 const newResources=JSON.parse(JSON.stringify(resources));
 for(const [k,v] of Object.entries(newResources.packed)){v.path=getNew(v.path);const next=logical(k);if(next!==k)newResources.packed[next]=v;}
 for(const [k,v] of Object.entries(newResources.svg))v[0]=getNew(v[0]);
 for(const [k,v] of Object.entries(newResources.aliases))newResources.aliases[k]=logical(v);
 for(const [k,v] of Object.entries(newResources.virtual)){const next=logical(k);if(next!==k)newResources.virtual[next]=v;}
 const replacements=new Map();
 function add(k,v){if(k===v||!k||!v)return;replacements.set(k,v);replacements.set(encodeURI(k),encodeURI(v));}
 for(const [k,v] of Object.entries(map)){if(!['index.html','ruqorakai-sw.js'].includes(k))add(k,v);}
 // Canonical logical gzip URLs: the compressed file's original archive identity is retained.
 for(const k of Object.keys(resources.packed)){const next=logical(k);if(next!==k)add(k,next);}
 // Historic flat paths that resolve to real files (not virtual ZIP members).
 for(const [k,v] of Object.entries(flat))if(Object.hasOwn(map,v))add(k,getNew(v));
 const esc=s=>s.replace(/[.*+?^$(){}|[\]\\]/g,'\\$&');
 const re=new RegExp([...replacements.keys()].sort((a,b)=>b.length-a.length).map(esc).join('|'),'g');
 function exact(s){return s.replace(re,m=>replacements.get(m)).replace(/assets\/code\//g,'assets/atlas/').replace(/assets\/images\/artpack_/g,'script/js/images/artpack_');}
 function localLink(raw,f,to){
  if(!raw||/^(?:[a-z][a-z0-9+.-]*:|\/\/|#|\$)/i.test(raw))return raw;
  const i=raw.search(/[?#]/),suffix=i<0?'':raw.slice(i),v=i<0?raw:raw.slice(0,i);let decoded;try{decoded=decodeURIComponent(v)}catch{return raw;}
  const old=norm(dir(f)+'/'+decoded),target=map[old]||((flat[old]&&map[flat[old]])||null);
  if(!target)return raw;
  const from=f==='index.html'?'':dir(to),next=rel(from,target);return (v.includes('%')?encodeURI(next):next)+suffix;
 }
 function rewrite(s,f,to){
  if(f==='script/js/flat-paths.js'){
   s=s.slice(0,s.indexOf('window.RRQ_FLAT_PATHS=')+22)+JSON.stringify(alias)+s.slice(s.indexOf(';\nfunction rewrite'));
   s=s.replace("new URL('../../',document.currentScript.src)","new URL('../../../',document.currentScript.src)");
   s=s.replace("[HTMLMediaElement,'src']","[HTMLMediaElement,'src'],[HTMLIFrameElement,'src'],[HTMLAnchorElement,'href'],[HTMLSourceElement,'src']");
   s=s.replace("function rewrite(v){","function rewrite(v){");
   // Intercept dynamic URL attributes and expose a resolver for paths supplied by archived data.
   s=s.replace("const originalFetch=", "window.RRQ_PATH=Object.freeze({resolve:rewrite,root:prefix});\nconst nativeSetAttribute=Element.prototype.setAttribute;Element.prototype.setAttribute=function(name,value){if(['src','href','poster','data'].includes(String(name).toLowerCase()))value=rewrite(value);return nativeSetAttribute.call(this,name,value);};\nconst originalFetch=");
   return s;
  }
  if(f==='script/js/resource-map.js')return 'window.RRQ_RESOURCE_MAP='+JSON.stringify(newResources)+';\n';
  if(f==='script/js/art-index.js'||/^assets\/images\/artpack_/.test(f))return s;
  if(f==='manifest.webmanifest'){const o=JSON.parse(s);o.id='../../';o.start_url='../../index.html';o.scope='../../';o.icons.forEach(i=>i.src='../../assets/app/'+base(i.src));return JSON.stringify(o,null,2)+'\n';}
  if(f==='ruqorakai-sw.js')return s.replace('launcher-v3','launcher-v4').replace(/\.\/manifest\.webmanifest/g,'./json/app/manifest.webmanifest').replace(/\.\/rrq-icon-/g,'./assets/app/rrq-icon-').replace("relative==='manifest.webmanifest'","relative==='json/app/manifest.webmanifest'||relative==='assets/app/game-shell.html'").replace('/^rrq-icon-','/^assets\\/app\\/rrq-icon-');
  if(f.endsWith('.html'))s=s.replace(/(\b(?:src|href|poster)=)(["'])([^"']+)\2/g,(m,a,q,v)=>a+q+localLink(v,f,to)+q);
  if(f.endsWith('.css'))s=s.replace(/url\(\s*(["']?)([^)'"]+)\1\s*\)/g,(m,q,v)=>'url('+q+localLink(v.trim(),f,to)+q+')');
  if(/\.(md|txt)$/.test(f))s=s.replace(/(\]\()([^)\n]+)(\))/g,(m,a,v,b)=>a+localLink(v,f,to)+b);
  s=exact(s);
  if(f.startsWith('script/js/')||f.startsWith('assets/images/')&&f.endsWith('.js'))s=s.replace(/new URL\((['"])\.\.\/\.\.\/\1,\s*document\.currentScript\.src\)/g,"new URL('../../../',document.currentScript.src)");
  if(f==='index.html'){s=s.replace(/<head>/i,'<head><base href="../../">');s=s.replace(/href="#main"/g,'href="assets/app/game-shell.html#main"');}
  return s;
 }
 return {rewrite,alias,resources:newResources};
}
return makeRewriter;
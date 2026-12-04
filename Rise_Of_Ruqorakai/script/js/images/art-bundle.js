/* Lossless, lazily mounted WebP ZIP shards. The archive contents are the original WebP bytes. */
(()=>{'use strict';
const root=new URL('../../../',document.currentScript.src),pending=new Map(),mounted=new Map();
window.RRQ_ART_PACKS=Object.create(null);
const index=window.RRQ_ART_INDEX||{};
async function pack(id){if(!pending.has(id)){pending.set(id,new Promise((resolve,reject)=>{
  const script=document.createElement('script');script.async=true;script.src=new URL(`script/js/images/artpack_${id}.js`,root).href;
  script.onload=()=>{script.remove();const source=window.RRQ_ART_PACKS[id];delete window.RRQ_ART_PACKS[id];if(!source||!window.FixedArchive)return reject(Error('Artwork ZIP decoder or shard unavailable'));
    try{resolve(window.FixedArchive.open(source))}catch(err){reject(err)}};
  script.onerror=()=>{script.remove();reject(Error('Artwork shard could not be loaded: '+id))};document.head.append(script)
 }))}return pending.get(id)}
window.RRQ_ART_PACK_LOAD=async path=>{if(!Object.prototype.hasOwnProperty.call(index,path))return null;
  if(mounted.has(path))return mounted.get(path);
  let work=pack(index[path]).then(z=>z.bytes(path)).then(bytes=>URL.createObjectURL(new Blob([bytes],{type:'image/webp'})));
  mounted.set(path,work);try{return await work}catch(e){mounted.delete(path);throw e}}
})();

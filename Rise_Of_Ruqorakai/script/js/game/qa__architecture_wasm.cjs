'use strict';
// Node hosts filesystem and JSON; actual byte, image header, encoding and numeric checks run in WASM.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),zlib=require('node:zlib'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'../../..'),read=p=>fs.readFileSync(path.join(root,p)),json=p=>JSON.parse(read(p)),exists=p=>fs.existsSync(path.join(root,p));
async function main(){
 const e=(await WebAssembly.instantiate(read('script/wasm/architecture_qa.wasm'))).instance.exports,mem=e.memory;
 const base=131072;
 function put(b,at=base){const need=at+b.length;if(need>mem.buffer.byteLength)mem.grow(Math.ceil((need-mem.buffer.byteLength)/65536));new Uint8Array(mem.buffer,at,b.length).set(b);return at;}
 function crc(b){return e.crc32(put(b),b.length)>>>0;}
 function b64(b){let out=base+b.length+16;put(b);const len=Math.ceil(b.length/3)*4;put(new Uint8Array(len),out);const n=e.base64_encode(base,b.length,out);return Buffer.from(mem.buffer,out,n).toString('ascii');}
 function dimensions(b){put(b);const out=base+b.length+16;put(new Uint8Array(8),out);assert(e.webp_dimensions(base,b.length,out),'Invalid WebP');return [...new Uint32Array(mem.buffer,out-(out%4),0),new DataView(mem.buffer).getUint32(out,true),new DataView(mem.buffer).getUint32(out+4,true)];}
 assert.equal(crc(Buffer.from('123456789')),0xcbf43926);
 for(const s of ['','a','ab','abc','Belavadós'])assert.equal(b64(Buffer.from(s)),Buffer.from(s).toString('base64'));
 const flat=read('script/js/app/flat-paths.js').toString(),tag='alias=window.RRQ_FLAT_PATHS=',i=flat.indexOf(tag)+tag.length,aliases=JSON.parse(flat.slice(i,flat.indexOf(';\nfunction rewrite',i)));
 const resolve=p=>exists(p)?p:aliases[p]||p;
 const args=process.argv.slice(2);
 if(args[0]==='wrapper'){const src=resolve(args[1]||'');assert(/^assets\/(?:avatar|game|images)\/[^/]+\.webp$/.test(src),'Only categorized WebP files are supported');const data=read(src);assert.equal(b64(data),data.toString('base64'));const name='script/js/images/wrapper__'+path.basename(src)+'.js';assert(!exists(name),'Refusing to overwrite an existing wrapper');fs.writeFileSync(path.join(root,name),'window.RUQ_REGISTER_ATLAS('+JSON.stringify(args[1])+','+JSON.stringify('data:image/webp;base64,'+b64(data))+');\n');console.log('WASM encoded wrapper:',name);return;}
 const sprites=json('json/avatar/complete_sprite_index.json'),avatars=json('json/avatar/avatar_manifest.json'),bestiary=json('json/avatar/complete_bestiary_index.json'),gallery=json('json/avatar/bestiary_gallery.json'),weapons=json('json/avatar/weapon_directional_index.json');
 assert.equal(avatars.lineages.length,54);assert.equal(Object.keys(sprites.lineages).length,54);assert.equal(Object.keys(sprites.armorFamilies).length,35);assert.equal(Object.keys(bestiary.creatures).length,372);assert.equal(gallery.records.length,372);assert.equal(Object.keys(weapons).length,59);
 const sheets=[];for(const l of avatars.lineages){const r=sprites.lineages[l.id];assert(r,l.id);assert.deepEqual(Object.keys(r.presentations).sort(),['androgynous','feminine','masculine']);for(const p of [...Object.values(r.presentations),...Object.values(r.aquaticPresentations||{})]){assert.equal(p.sheets.length,4);sheets.push(...p.sheets);}}
 for(const r of gallery.records){assert.equal(resolve(r.sprite.sheet),resolve(bestiary.creatures[r.id].sheet));sheets.push(bestiary.creatures[r.id].sheet);}
 for(const r of Object.values(weapons))sheets.push(r.sheet);
 for(const it of avatars.items.filter(x=>x.category==='weapons'||x.category==='armor'&&x.slot==='offhand'))assert(weapons[it.id],it.id);
 assert.equal(sheets.length,1103);const uniqueSheets=[...new Set(sheets.map(resolve))];assert.equal(uniqueSheets.length,995,'Original flattened asset alias deduplication');
 let bytes=0,crcXor=0;for(const p of uniqueSheets){const b=read(p);const [w,h]=dimensions(b);assert.equal(w,240,p);assert.equal(h,360,p);crcXor=(crcXor^crc(b))>>>0;bytes+=b.length;}
 const r=json('json/app/resource-manifest.json');assert.deepEqual(r,JSON.parse(read('script/js/app/resource-map.js').toString().replace(/^window\.RRQ_RESOURCE_MAP=/,'').trim().replace(/;$/,'')));
 let packed=0;for(const v of Object.values(r.packed)){const b=read(v.path),expanded=b[0]===31&&b[1]===139?zlib.gunzipSync(b):b;assert.equal(expanded.length,v.size,v.path);if(v.sha256)assert.equal(crypto.createHash('sha256').update(expanded).digest('hex'),v.sha256,v.path);packed++;}
 for(const n of [0,9,10,99,100,99999,100000,123456,4294967295]){let sum=0;for(let k=0;k<6;k++)sum+=e.coin_digit(n,k)*10**k;assert.equal(sum,n);}
 for(let rank=0;rank<=16;rank+=4)for(let cost=1;cost<=5;cost++)assert(e.valid_rank_cost(rank,cost));
 assert(!e.valid_rank_cost(3,2));assert(!e.valid_rank_cost(16,6));assert(e.valid_power_cost(3,4));assert(!e.valid_power_cost(5,4));
 console.log('PASS WASM: directional sheet dimensions and CRC32',sheets.length,'logical sheets;',uniqueSheets.length,'physical sheets; bytes',bytes,'CRC XOR',crcXor,'expanded resources',packed,'base64 and numeric fixtures');
}
main().catch(e=>{console.error(e);process.exitCode=1});

'use strict';
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{chromium}=require('playwright');
const root=path.resolve(process.argv[2]),prefix='/Azara_Projects/Rise_Of_Ruqorakai/';
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.json':'application/json','.webmanifest':'application/manifest+json','.wasm':'application/wasm','.png':'image/png','.svg':'image/svg+xml','.webp':'image/webp','.jpg':'image/jpeg','.mp3':'audio/mpeg','.txt':'text/plain'};
const server=http.createServer((req,res)=>{try{let p=decodeURIComponent(new URL(req.url,'http://localhost').pathname);if(!p.startsWith(prefix))return res.writeHead(404).end();p=p.slice(prefix.length)||'index.html';let f=path.resolve(root,p);if(!f.startsWith(root+path.sep)||!fs.existsSync(f)||!fs.statSync(f).isFile())return res.writeHead(404).end('Missing '+p);let n=fs.statSync(f).size;res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Content-Length':n,'Cache-Control':'no-cache'});fs.createReadStream(f).pipe(res);}catch(e){res.writeHead(500).end(String(e));}});
(async()=>{await new Promise(ok=>server.listen(0,'127.0.0.1',ok));const url='http://127.0.0.1:'+server.address().port+prefix;const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const context=await browser.newContext({viewport:{width:1440,height:900},serviceWorkers:'allow'});await context.route('**/*',r=>r.request().url().startsWith(url)||!/^https?:/.test(r.request().url())?r.continue():r.abort());
const page=await context.newPage();const missing=[],errors=[];page.on('response',r=>{if(r.url().startsWith(url)&&r.status()>=400)missing.push([r.status(),r.url().slice(url.length)]);});page.on('pageerror',e=>errors.push(e.stack||String(e)));page.on('console',m=>{if(m.type()==='error'&&!m.text().includes('ERR_FAILED'))console.log('browser console:',m.text().slice(0,500));});
try{
 await page.goto(url,{waitUntil:'domcontentloaded',timeout:90000});await page.waitForFunction(()=>window.RR_BRIDGE&&window.RRQ_HUD&&window.RRQ_CLOUD&&window.RRQ_RESOURCES,{},{timeout:90000});
 assert.equal(await page.evaluate(()=>document.baseURI),url);console.log('PASS app launcher and main game globals');
 const packed=await page.evaluate(async()=>{await window.RRQ_RESOURCES.ready;const a=await fetch('json/classical/sheet.json'),b=await fetch('json/avatar/classical__sheet.json');const x=await a.text(),y=await b.text();return {a:a.status,b:b.status,length:x.length,same:x===y};});assert.equal(packed.a,200);assert.equal(packed.b,200);assert(packed.same&&packed.length>1000);console.log('PASS legacy logical and categorized gzip JSON URLs',packed);
 const manifest=await page.evaluate(async()=>{const m=await (await fetch('manifest.webmanifest')).json();return Promise.all(m.icons.map(async i=>({src:i.src,ok:(await fetch(i.src)).ok})));});assert(manifest.every(x=>x.ok));console.log('PASS manifest and icons');
 const sw=await page.evaluate(async()=>{const r=await Promise.race([navigator.serviceWorker.ready,new Promise((_,bad)=>setTimeout(()=>bad(Error('Service worker not ready')),20000))]);return {scope:r.scope,script:r.active?.scriptURL};});assert.equal(sw.scope,url);assert(sw.script.endsWith('/ruqorakai-sw.js'));console.log('PASS PWA root-scope service worker');
 await page.evaluate(()=>window.RRQ_CLOUD.openDialog());await page.locator('#rrq-account-dialog[open]').waitFor();assert((await page.locator('#rrq-account-dialog').innerText()).includes('Sign in or create an account'));await page.evaluate(()=>document.getElementById('rrq-account-dialog').close());console.log('PASS account dialog in guest mode; no email sent');
 await page.evaluate(()=>document.getElementById('new-game').click());await page.waitForFunction(()=>{const e=document.getElementById('creator-screen');return e&&!e.hidden&&getComputedStyle(e).display!=='none'},{},{timeout:30000});console.log('PASS character creation opened');
 await page.goto(url+'assets/atlas/atlas.html',{waitUntil:'domcontentloaded',timeout:90000});await page.waitForFunction(()=>Array.isArray(window.PROVINCE_SETTLEMENT_ATLAS)&&window.PROVINCE_SETTLEMENT_ATLAS.length===28,{},{timeout:30000});console.log('PASS continental atlas 28 provinces');

 const links=[];
 for(let n=1;n<=28;n++){
   await page.evaluate(n=>{location.hash='province='+n},n);
   await page.waitForFunction(n=>document.getElementById('province-picker')?.value===String(n),n,{timeout:15000});
   links.push(...await page.locator('a[data-settlement-key]').evaluateAll(as=>as.map(a=>a.href)));
 }
 assert.equal(new Set(links).size,189);assert(links.every(p=>p.startsWith(url+'assets/game/')));
 for(let i=0;i<links.length;i+=12){const checks=await Promise.all(links.slice(i,i+12).map(x=>context.request.head(x)));assert(checks.every(r=>r.ok()));}
 console.log('PASS all 189 settlement navigation URLs from actual rendered atlas');


 await page.goto(url+'assets/game/Aelvanyr_Drakesylva.html',{waitUntil:'domcontentloaded',timeout:90000});await page.waitForFunction(()=>window.FixedProvince?.settlement,{},{timeout:90000});assert.equal(await page.evaluate(()=>window.FixedProvince.settlement.id),'aelvanyr-drakesylva');assert(await page.locator('#map svg').count());console.log('PASS settlement archive decoded and map initialized');
 await page.evaluate(()=>document.getElementById('openChronicle').click());await page.waitForFunction(()=>[...document.querySelectorAll('iframe')].some(f=>{try{return !!f.contentWindow.RuqorakaiChronicle}catch{return false}}),{},{timeout:30000});console.log('PASS standalone settlement Chronicle using WASM calendar');
 await page.goto(url+'assets/game/dice.html',{waitUntil:'domcontentloaded',timeout:60000});await page.waitForFunction(()=>document.querySelector('#stage canvas'),{},{timeout:30000});console.log('PASS 3D dice renderer');
 }finally{console.log('HTTP missing:',JSON.stringify([...new Set(missing.map(x=>x.join(' ')))]));console.log('Page errors:',JSON.stringify(errors));await browser.close();server.close();}
 if(missing.length||errors.length)throw Error('Browser smoke had missing local resources or JavaScript errors; inspect diagnostics before production deployment.');
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});

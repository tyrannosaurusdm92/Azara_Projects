#!/usr/bin/env python3
from pathlib import Path
import importlib.util
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
spec=importlib.util.spec_from_file_location('base',Path(__file__).with_name('Pass_10_Browser_Regression.py'));base=importlib.util.module_from_spec(spec);spec.loader.exec_module(base)
SEED='''()=>{const D=RR_DATA,R=RR_RULES,site=D.sheet_world.settlements[0],p=D.class_paths.records[0],facets={might:2,finesse:3,vigor:3,awareness:3,reason:3,resolve:2,presence:2,attunement:2},skills={inquiry:1,navigation:1,care:1,warding:1,engineering:2};const c={name:'Pass 30',speciesId:'azaraan',provinceId:site.provinceId,settlementId:site.id,classId:p.classId,pathId:p.id,facets,skills,axes:Object.fromEntries(D.alignment_scoring.axes.map(x=>[x,1500]))};const s=R.create(c);s.character.ancestry=RR_ANCESTRY.makeRecord(c);s.character.sheetExtras={diceCollection:'moonspire'};s.schools.spirit=16;s.schools.dream=16;s.schools.arcane=16;s.schools.illusion=16;s.spells=['spell-echo-witness','spell-night-map','spell-painted-door','spell-counterweight-script'];s.deck={number:0,cursor:0,scene:'p30',revision:0,order:[2,1,1,1,0,0,0,-1,-1,-1,-2,-2]};const cs=D.deity_classes.records.slice(0,3).map(x=>x.id),p2=D.class_paths.records.find(x=>x.classId===cs[1]),p3=D.class_paths.records.find(x=>x.classId===cs[2]);s.paths[p2.id]={rank:1,marks:0,retired:false,perkIds:[]};s.selectedDeityArchetypeIds=cs.slice(0,2);s.resources.vitality-=5;RR_BRIDGE.restoreCampaign(s);return {classes:cs,target:p3.id};}'''
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage']);page=browser.new_page(viewport={'width':1280,'height':850});page.set_default_timeout(15000);page.add_init_script(base.STUB);errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_content(base.inline_app(),wait_until='domcontentloaded',timeout=120000);ev=page.evaluate
 data=ev(SEED);a,b,c=data['classes'];target=data['target'];assert ev('RR_VALIDATION.check(RR_BRIDGE.state)') is None
 def close_dice():
  if page.locator('#dice-reliquary-dialog').evaluate('e=>e.open'):page.locator('#dice-reliquary-close').click()
 # Prepare with the actual class-trial API, use a legitimate safe trial outcome.
 assert ev('(id)=>RR_TRIAL_JOURNEYS.perform("start",id)',target)
 for k in ['cost','people']:assert ev('(k)=>RR_TRIAL_JOURNEYS.perform("observe",k)',k)
 assert ev('RR_TRIAL_JOURNEYS.perform("next","")')
 for x in ev('(c)=>RR_DATA.class_paths.records.filter(p=>p.classId===c).slice(0,2).map(p=>p.id)',c):assert ev('(x)=>RR_TRIAL_JOURNEYS.perform("sample",x)',x)
 assert ev('RR_TRIAL_JOURNEYS.perform("next","")');assert ev('RR_TRIAL_JOURNEYS.perform("decide","mundane")');close_dice()
 if not ev('RR_BRIDGE.state.scene.result.success'):assert ev('RR_TRIAL_JOURNEYS.perform("remedy","")')
 assert page.locator('#rr30-reconsider').count()==1
 page.locator('#rr30-enable').check();page.locator('[data-rr30-facet="vigor"]').select_option('2');page.locator('[data-rr30-facet="attunement"]').select_option('3');assert 'Total 20/20' in page.locator('#rr30-preview').inner_text()
 before=ev('structuredClone(RR_BRIDGE.state)');assert not ev('(a)=>RR_TRIAL_JOURNEYS.perform("accept",a,{...RR_BRIDGE.state.facets,vigor:6})',a)
 page.locator('[data-trial-action="accept:'+a+'"]').click();page.locator('#confirm-no').click();assert ev('RR_BRIDGE.state.revision')==before['revision']
 page.locator('[data-trial-action="accept:'+a+'"]').click();page.locator('#confirm-yes').click();after=ev('structuredClone(RR_BRIDGE.state)');assert after['selectedDeityArchetypeIds']==[b,c];assert after['facets']['vigor']==2 and after['facets']['attunement']==3
 for k in ['vitality','breath','aether','focus']:assert after['resources'][k]<=before['resources'][k]
 for k in ['axes','inventory','schools','spells','deck','year','day','conditions','alignmentLedger']:assert after.get(k)==before.get(k),k
 assert after['character']['ancestry']==before['character']['ancestry'];assert after['character']['sheetExtras']['diceCollection']=='moonspire';assert ev('RR_VALIDATION.check(RR_BRIDGE.state)') is None
 assert ev('RR_RECONSIDER.budget(RR_BRIDGE.state).total')==20
 assert ev('''()=>{const s=structuredClone(RR_BRIDGE.state);s.facets.might++;RR_RULES.log(s,'reflect:might:999','Journey reflection');const b=RR_RECONSIDER.budget(s);return b.total===21&&RR_RECONSIDER.preview(s,s.facets).allowed&&!RR_RECONSIDER.preview(s,{...s.facets,reason:1}).allowed}''')
 print('PASS actual replacement UI, cancellation, fixed ancestry floors, conserved facets, earned milestone budget and no refill',flush=True)
 for sp,zone,kind,clue in [('spell-echo-witness','gate','gate','echo:survey-gate'),('spell-counterweight-script','gate','gate','arcane:gate-load'),('spell-night-map','forest','forest','dream:route:forest'),('spell-painted-door','cave','stream','illusion:cave-contrast')]:
  ev(SEED);ev('(zone)=>{RR_BRIDGE.state.location.zone=zone}',zone);cursor=ev('RR_BRIDGE.state.deck.cursor');ev('(sp)=>RR_BRIDGE.action("magic:scene:"+sp)',sp);close_dice();assert ev('RR_BRIDGE.state.flags.fieldInquiryPrep?.spellId')==sp,sp;assert ev('RR_BRIDGE.state.deck.cursor')==cursor+1;assert ev('RR_VALIDATION.check(RR_BRIDGE.state)') is None
  assert ev('''()=>{const s=structuredClone(RR_BRIDGE.state);s.flags.fieldInquiryPrep.kind='bogus';return !!RR_VALIDATION.check(s)}''')
  ev('(kind)=>RR_BRIDGE.action("attempt:"+kind)',kind);close_dice();assert ev('RR_BRIDGE.state.flags.fieldInquiryPrep') is None;assert ev('(kind)=>RR_BRIDGE.state.events.find(x=>x.id==="attempt:"+kind).check.prep',kind)==1;assert ev('(k)=>RR_BRIDGE.state.clues[k].status',clue) in ['unverified','uncertain','uncertain measurement'];assert ev('RR_BRIDGE.state.deck.cursor')==cursor+2;assert ev('RR_VALIDATION.check(RR_BRIDGE.state)') is None
 ev(SEED);ev("RR_BRIDGE.state.location.zone='gate';RR_BRIDGE.action('magic:scene:spell-echo-witness')");close_dice();ev("RR_BRIDGE.action('zone:market')");assert ev('RR_BRIDGE.state.flags.fieldInquiryPrep') is None;assert not errors,errors
 print('PASS four actual learned spells, one-use preparation, no false clue certainty, two draws, save validation, scene expiration',flush=True)
 prov=browser.new_page(viewport={'width':390,'height':844});prov.add_init_script(base.STUB);err=[];prov.on('pageerror',lambda e:err.append(str(e)));prov.set_content((ROOT/'assets/code/locations/aelvanyr.html').read_text(),wait_until='domcontentloaded',timeout=120000);prov.wait_for_function('document.querySelectorAll("#rr30-site option").length>0',timeout=60000)
 prov.locator('#rr30-cast').click();assert prov.locator('#rr30-cast').is_disabled();prov.locator('#rr30-verify').click();assert prov.locator('#rr30-verify').is_disabled();s=prov.evaluate('RR_PROVINCE_INQUIRY30.state()');assert s['aether']==6 and s['breath']==3 and len(s['actions'])==2;rec=next(iter(s['records'].values()));assert rec['verify']['prep']==int(rec['cast']['success']);assert not err,err;assert prov.evaluate('document.documentElement.scrollWidth<=window.innerWidth+2');print('PASS decoded mobile province, one cast, one verification, finite resource pool and correct preparation',flush=True);browser.close()

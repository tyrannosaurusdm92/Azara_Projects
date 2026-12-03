#!/usr/bin/env python3
"""Pass 21 offline browser tests. Launch with python docs/QA/Pass_21_Browser_Regression.py"""
import importlib.util
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
spec=importlib.util.spec_from_file_location('base',Path(__file__).with_name('Pass_10_Browser_Regression.py'))
base=importlib.util.module_from_spec(spec);spec.loader.exec_module(base)

FIXTURE='''([category='crossbow',hp=60,position='near'])=>{const D=RR_DATA,R=RR_RULES,site=D.sheet_world.settlements[0],p=D.class_paths.records[0];let f=Object.fromEntries(D.attributes.facets.map(x=>[x.id,6]));let sk=Object.fromEntries(D.skills.records.map(x=>[x.id,4]));const w=D.weapons.records.find(x=>x.category===category),s=R.create({name:'Pass 21 Ranger',speciesId:'azaraan',provinceId:site.provinceId,settlementId:site.id,classId:p.classId,pathId:p.id,facets:f,skills:sk,weaponId:w.id,axes:Object.fromEntries(D.alignment_scoring.axes.map(x=>[x,1500]))});s.character.sheetExtras={diceCollection:'moonspire'};s.location.zone='hall';const foe=D.creatures.records.find(x=>x.id==='creature-latchroot-colony');s.battle={instanceId:'pass21-shots',encounterId:null,originZone:'hall',creatureId:foe.id,hp,beat:0,intent:'observe',last:null,positionBand:position};s.deck={number:0,cursor:0,scene:'test21',revision:0,order:[2,1,1,1,0,0,0,-1,-1,-1,-2,-2]};RR_BRIDGE.restoreCampaign(s);RR_BRIDGE.showTab('explore');}'''

def main():
 with sync_playwright() as p:
  browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
  page=browser.new_page(viewport={'width':1280,'height':840});page.add_init_script(base.STUB);errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(base.inline_app(),wait_until='domcontentloaded',timeout=120000)
  page.evaluate(FIXTURE,['crossbow',60,'near'])
  assert page.evaluate('RR_BRIDGE.state.projectiles')=={'arrows':8,'bolts':6,'stones':10}
  assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
  assert page.evaluate("RR_COMBAT.available(RR_BRIDGE.state,RR_BRIDGE.state.battle,'tech-measured-shot').allowed") is False
  assert page.evaluate("RR_BRIDGE.state.character.sheetExtras.diceCollection")=='moonspire'
  page.evaluate("RR_BRIDGE.action('battle:strike')")
  assert page.evaluate('RR_BRIDGE.state.projectiles.bolts')==5,'shot must consume a real bolt'
  assert page.evaluate('RR_BRIDGE.state.battle.crossbowReady') is False
  assert page.evaluate('RR_BRIDGE.state.diceHistory.length')==2
  assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
  prior=page.evaluate('RR_BRIDGE.state.projectiles.bolts')
  page.evaluate("RR_BRIDGE.action('battle:strike')")
  assert page.evaluate('RR_BRIDGE.state.projectiles.bolts')==prior,'unspanned crossbow must not fire'
  page.evaluate("RR_BRIDGE.action('battle:reload')")
  assert page.evaluate('RR_BRIDGE.state.battle.crossbowReady') is True
  assert page.evaluate('RR_BRIDGE.state.diceHistory.length')==4,'preparation must be a committed exchange, both Current tokens drawn'
  page.evaluate("RR_BRIDGE.action('battle:strike')")
  assert page.evaluate('RR_BRIDGE.state.projectiles.bolts')==4
  assert page.evaluate('RR_BRIDGE.state.diceHistory.length')==6
  assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
  assert page.evaluate("RR_BRIDGE.state.events.some(x=>String(x.text).includes('physical ammunition'))")
  print('PASS crossbow spent ammo on shot, blocked unloaded shot, separately spanned one exchange, Moonspire equipped, six committed Current records')
  page.evaluate(FIXTURE,['bow',60,'reach'])
  assert page.evaluate("RR_COMBAT.available(RR_BRIDGE.state,RR_BRIDGE.state.battle,'tech-measured-shot').allowed")
  page.evaluate("RR_BRIDGE.action('battle:tech:tech-measured-shot')")
  assert page.evaluate('RR_BRIDGE.state.projectiles.arrows')==7
  assert page.evaluate('RR_BRIDGE.state.diceHistory.length')==2
  assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
  print('PASS documented Measured Shot target distance/weapon/Breath rules and physical arrow cost')
  page.evaluate(FIXTURE,['shortsword',1,'near'])
  assert page.evaluate("RR_COMBAT.available(RR_BRIDGE.state,RR_BRIDGE.state.battle,'tech-controlled-end').allowed")
  page.evaluate("RR_BRIDGE.action('battle:tech:tech-controlled-end')")
  assert page.evaluate('RR_BRIDGE.state.battle') is None,'successful nonlethal capture resolves this encounter'
  assert page.evaluate("RR_BRIDGE.state.events.some(x=>String(x.text).includes('remains at one Vitality'))"),'no lethal finishing impact is applied'
  assert page.evaluate('RR_BRIDGE.state.flags.watcherPassed') is True
  assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
  print('PASS Controlled End sets nonlethal capture and preserves one living target Vitality')
  assert not errors,errors
  prov=browser.new_page(viewport={'width':390,'height':840});perrors=[];prov.on('pageerror',lambda e:perrors.append(str(e)))
  prov.set_content((ROOT/'assets/code/locations/aelvanyr.html').read_text(),wait_until='domcontentloaded',timeout=120000)
  prov.wait_for_selector('#rr-pass21-academy',timeout=60000)
  prov.wait_for_function('document.querySelectorAll("#rr21-study-venue option").length>0',timeout=60000)
  assert prov.locator('#rr21-school-a option').count()==11
  assert prov.locator('#rr21-school-d option').count()==11
  assert prov.evaluate('document.documentElement.scrollWidth<=innerWidth+2'),'new province panel must be mobile safe'
  assert prov.evaluate('RR_PROVINCE_SCHOOL_STUDY.relation("holy","holy")')==0
  prov.locator('#rr21-check').click()
  assert prov.locator('#rr21-check').is_disabled(),'duplicate checks blocked'
  assert 'Local practice records: 1' in prov.locator('#rr21-history').inner_text()
  prov.locator('summary').filter(has_text='Finite Totoafi').click()
  prov.locator('#rr21-pulse').fill('15')
  assert 'Pulse blocked' in prov.locator('#rr21-power').inner_text()
  prov.locator('#rr21-pulse').fill('2')
  assert 'Totoafi reserve 6 CU' in prov.locator('#rr21-power').inner_text()
  assert not perrors,perrors
  print('PASS Aelvanyr 11-school ward study, indexed venues, seeded local Current one-attempt journal, 390px layout and Totoafi finite supply')
  browser.close()
if __name__=='__main__':main()

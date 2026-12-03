#!/usr/bin/env python3
"""Pass 23 offline Chromium checks, no network requests and no GM."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import importlib.util
ROOT=Path(__file__).resolve().parents[2]
spec=importlib.util.spec_from_file_location('base',Path(__file__).with_name('Pass_10_Browser_Regression.py'))
base=importlib.util.module_from_spec(spec);spec.loader.exec_module(base)
F='''()=>{const D=RR_DATA,R=RR_RULES,site=D.sheet_world.settlements[0],p=D.class_paths.records[0],facets=Object.fromEntries(D.attributes.facets.map(x=>[x.id,6])),skills=Object.fromEntries(D.skills.records.map(x=>[x.id,5])),w=D.weapons.records.find(x=>x.category==='shortsword');const s=R.create({name:'Pass 23 Etching',speciesId:'azaraan',provinceId:site.provinceId,settlementId:site.id,classId:p.classId,pathId:p.id,facets,skills,weaponId:w.id,axes:Object.fromEntries(D.alignment_scoring.axes.map(x=>[x,1500]))});s.character.sheetExtras={diceCollection:'moonspire'};s.copper=40;s.schools.elemental=4;s.schools.arcane=4;s.resources.aether=RR_RULES.pools(s.facets).aether;s.deck={number:0,cursor:0,scene:'p23',revision:0,order:[2,1,1,1,0,0,0,-1,-1,-1,-2,-2]};s.location.zone='market';RR_BRIDGE.restoreCampaign(s);RR_BRIDGE.showTab('inventory');}'''
def main():
 with sync_playwright() as p:
  browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
  page=browser.new_page(viewport={'width':1200,'height':850});page.add_init_script(base.STUB);errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(base.inline_app(),wait_until='domcontentloaded',timeout=120000)
  page.evaluate(F)
  assert page.locator('[data-game-action^="etch:"]').count()>=2
  assert page.evaluate('RR_BRIDGE.state.character.sheetExtras.diceCollection')=='moonspire'
  itemid=page.evaluate('RR_BRIDGE.state.inventory.find(x=>x.category==="weapon"&&x.equipped).instanceId')
  assert page.evaluate('RR_ETCHING.eligible(RR_BRIDGE.state,RR_BRIDGE.state.inventory.find(x=>x.category==="weapon").instanceId,"enchant-short-circuit").allowed')
  copper=page.evaluate('RR_BRIDGE.state.copper');aether=page.evaluate('RR_BRIDGE.state.resources.aether')
  page.evaluate('(id)=>RR_BRIDGE.action("etch:"+id+":enchant-short-circuit")',itemid)
  assert page.locator('#confirm-dialog').evaluate('e=>e.open')
  page.locator('#confirm-yes').click()
  assert page.evaluate('RR_BRIDGE.state.copper')==copper-12
  assert page.evaluate('RR_BRIDGE.state.resources.aether')==aether-2
  assert page.evaluate('RR_BRIDGE.state.inventory.find(x=>x.category==="weapon").etchingId')=='enchant-short-circuit'
  assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
  assert page.evaluate('''()=>{const t=structuredClone(RR_BRIDGE.state);t.inventory.find(i=>i.etchingId).etchingId='fake';return !!RR_VALIDATION.check(t)}''')
  assert page.evaluate('''()=>{const t=structuredClone(RR_BRIDGE.state);t.inventory.find(i=>i.etchingId).etchingStatus='unknown';return !!RR_VALIDATION.check(t)}''')
  assert page.evaluate('RR_ETCHING.eligible(RR_BRIDGE.state,RR_BRIDGE.state.inventory.find(x=>x.category==="weapon").instanceId,"enchant-etched-return").allowed') is False
  print('PASS source etching, school prerequisite, paid resource changes, anti-double etch and forged-save rejection')
  # A known weak-point clue creates the bounded preparation needed for a decisive result.
  page.evaluate('''()=>{let s=RR_BRIDGE.state;s.location.zone='hall';s.clues.watcher_isolator={id:'watcher_isolator',source:'observed'};let e=RR_DATA.creatures.records.find(x=>x.id==='creature-cinderfield-watcher');s.battle={instanceId:'p23-construct',creatureId:e.id,encounterId:null,originZone:'hall',hp:e.vitality,beat:0,intent:'guard',positionBand:'near'};RR_BRIDGE.render();}''')
  assert page.evaluate('RR_COMBAT.available(RR_BRIDGE.state,RR_BRIDGE.state.battle,"tech-strain-cut").allowed')
  assert page.evaluate('RR_COMBAT.available(RR_BRIDGE.state,RR_BRIDGE.state.battle,"tech-plain-contact").allowed')
  before=page.evaluate('RR_BRIDGE.state.resources.aether');h=page.evaluate('RR_BRIDGE.state.battle.hp')
  page.evaluate("RR_BRIDGE.action('battle:tech:tech-strain-cut')")
  assert page.evaluate('RR_BRIDGE.state.resources.aether')==before-1
  assert page.evaluate('RR_BRIDGE.state.battle.hp')<h
  assert page.evaluate('RR_BRIDGE.state.battle.foeOffbalance')==1
  assert page.evaluate('RR_BRIDGE.state.diceHistory.length')==2
  assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
  assert page.evaluate('''()=>{const t=structuredClone(RR_BRIDGE.state);t.battle.foeOffbalance=9;return !!RR_VALIDATION.check(t)}''')
  page.evaluate("RR_BRIDGE.action('battle:tech:tech-plain-contact')")
  assert page.evaluate('RR_BRIDGE.state.battle.foeOffbalance') in (0,None)
  assert page.evaluate('RR_BRIDGE.state.diceHistory.length')==4
  assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
  assert page.evaluate('RR_BRIDGE.state.character.sheetExtras.diceCollection')=='moonspire'
  print('PASS source Strain Cut, decisive Short Circuit condition, next-contact single use, two-sides Current each beat and Moonspire unchanged')
  page.evaluate(F)
  page.evaluate('''()=>{const s=RR_BRIDGE.state;const i=s.inventory.find(x=>x.category==='weapon');i.etchingId='enchant-etched-return';i.etchingStatus='source-indexed-prototype';s.resources.breath=RR_RULES.pools(s.facets).breath-3;s.location.zone='hall';const e=RR_DATA.creatures.records.find(x=>x.id==='creature-latchroot-colony');s.battle={instanceId:'p23-return',creatureId:e.id,originZone:'hall',hp:e.vitality,beat:0,intent:'press',positionBand:'near'};s.deck.order=[-2,-2,-1,-1,-1,0,0,0,1,1,1,2];RR_BRIDGE.render();}''')
  # Force an actual non-decisive miss against the documented source pressure.
  page.evaluate("RR_BRIDGE.state.facets.finesse=1; RR_BRIDGE.state.skills.edgecraft=0; RR_BRIDGE.state.resources.breath=RR_RULES.pools(RR_BRIDGE.state.facets).breath-3;")
  assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
  assert page.evaluate('RR_COMBAT.available(RR_BRIDGE.state,RR_BRIDGE.state.battle,"tech-strain-cut").allowed') is False
  breath=page.evaluate('RR_BRIDGE.state.resources.breath')
  page.evaluate("RR_BRIDGE.action('battle:tech:tech-plain-contact')")
  assert page.evaluate('RR_BRIDGE.state.resources.breath')==breath+1,'Etched Return must restore one Breath on an actual missed contact'
  assert page.evaluate('RR_BRIDGE.state.battle.etchedReturnUsed') is True
  page.evaluate("RR_BRIDGE.action('battle:tech:tech-plain-contact')")
  assert page.evaluate('RR_BRIDGE.state.resources.breath')==breath+1,'Etched Return must never trigger twice in same encounter'
  assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
  assert page.evaluate('RR_BRIDGE.state.diceHistory.length')==4
  print('PASS Etched Return on missed contact, one Breath once per encounter, saved anti-repeat and opponent draws')
  assert not errors,errors
  province=browser.new_page(viewport={'width':390,'height':844});perrors=[];province.on('pageerror',lambda e:perrors.append(str(e)))
  province.set_content((ROOT/'assets/code/locations/aelvanyr.html').read_text(),wait_until='domcontentloaded',timeout=120000)
  province.wait_for_selector('#rr23-engine',timeout=60000)
  province.wait_for_function('document.querySelectorAll("#rr23-site option").length>0',timeout=60000)
  assert province.evaluate('document.documentElement.scrollWidth<=window.innerWidth+2')
  assert province.evaluate('RR_PROVINCE_ENGINE23.commit()')
  assert province.locator('#rr23-commit').is_disabled()
  assert province.evaluate('RR_PROVINCE_ENGINE23.records().length')==1
  province.locator('#rr23-mode').select_option('skyship')
  province.locator('#rr23-demand').fill('15')
  assert province.locator('#rr23-commit').is_disabled()
  province.locator('#rr23-demand').fill('3')
  assert province.locator('#rr23-commit').is_enabled()
  assert province.evaluate('RR_PROVINCE_ENGINE23.commit()')
  assert province.evaluate('RR_PROVINCE_ENGINE23.records().length')==2
  assert not perrors,perrors
  print('PASS indexed province pulse, finite Totoafi reserve, coupling limit, no repeated site/mode, 390px mobile')
  browser.close()
if __name__=='__main__':main()

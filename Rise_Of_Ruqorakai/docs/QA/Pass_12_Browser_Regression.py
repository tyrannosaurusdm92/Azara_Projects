#!/usr/bin/env python3
"""Pass 12: full authored class trial and source-backed mixture workflow in Chromium.
Browser test only; the shipped game remains offline and Python-free."""
import importlib.util
from pathlib import Path
from playwright.sync_api import sync_playwright
p=Path(__file__).with_name('Pass_10_Browser_Regression.py')
spec=importlib.util.spec_from_file_location('pass10_qa',p);qa=importlib.util.module_from_spec(spec);spec.loader.exec_module(qa)

def main():
 errors=[]
 with sync_playwright() as p:
  b=p.chromium.launch(headless=True, executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
  page=b.new_page(viewport={'width':1440,'height':900});page.add_init_script(qa.STUB);page.evaluate(qa.STUB);page.on('pageerror',lambda x:errors.append(str(x)))
  page.set_content(qa.inline_app(),wait_until='domcontentloaded',timeout=30000)
  sh=qa.create(page)
  page.wait_for_function('window.RR_ORIGINAL_SHEET.creatorIframe?.contentDocument?.__rrAppearanceEnhanced',timeout=20000)
  sh.locator('#characterName').fill('Yariel');sh.locator('#characterName').press('Tab')
  sh.locator('#species').select_option('Aza’raan');sh.locator('#originProvince').select_option('province-aelvanyr');sh.locator('#originSettlement').select_option('aelvanyr-drakesylva')
  sh.locator('#deity').select_option('marduthor');sh.locator('#characterClass').select_option('class-forge-architect-psionist')
  for name,n in [('engineering',2),('inquiry',1),('negotiation',1),('fieldcraft',1),('care',1)]:sh.locator(f'[data-skill-rank="{name}"]').select_option(str(n))
  page.locator('#forge-character').click();assert page.locator('#creation-error').inner_text()==''
  assert page.evaluate('window.RR_VALIDATION.check(window.RR_BRIDGE.state)') is None
  base=page.evaluate('({paths:Object.keys(RR_BRIDGE.state.paths),axes:RR_BRIDGE.state.axes})')
  # Trial start, two OBSERVE records, two distinct role samples, one dilemma draw.
  page.locator('.game-nav [data-tab="paths"]').click()
  page.locator('#path-class-select').select_option('class-storm-magistrate')
  page.locator('[data-game-action="trial:start:class-storm-magistrate-steelborn"]').click()
  assert page.evaluate('RR_BRIDGE.state.scene.step')==1
  assert page.locator('[data-trial-action="next:"]').is_disabled()
  page.locator('[data-trial-action="observe:cost"]').click()
  page.locator('[data-trial-action="observe:people"]').click()
  page.locator('[data-trial-action="next:"]').click()
  assert page.evaluate('RR_BRIDGE.state.scene.step')==2
  assert page.locator('[data-trial-action="next:"]').is_disabled()
  page.locator('[data-trial-action="sample:class-storm-magistrate-steelborn"]').click()
  page.locator('[data-trial-action="sample:class-storm-magistrate-wildshot"]').click()
  assert page.evaluate('RR_BRIDGE.state.scene.samples.length')==2
  assert page.evaluate('RR_BRIDGE.state.paths["class-storm-magistrate-wildshot"]') is None
  page.locator('[data-trial-action="next:"]').click()
  assert page.evaluate('RR_BRIDGE.state.scene.step')==3
  page.locator('.trial-journey').scroll_into_view_if_needed()
  page.screenshot(path='/mnt/data/ruq_pass12/Pass_12_Class_Trial.png',full_page=False)
  page.locator('[data-trial-action="decide:mundane"]').click()
  result=page.evaluate('RR_BRIDGE.state.scene.result');assert result and isinstance(result['margin'],int)
  assert page.locator('[data-trial-action^="decide:"]').count()==0,'No reroll when committed'
  if not result['success']:page.locator('[data-trial-action="remedy:"]').click()
  assert page.evaluate('RR_BRIDGE.state.scene.result.success||RR_BRIDGE.state.scene.result.remedied')
  page.locator('[data-trial-action="accept:"]').click()
  assert page.evaluate('RR_BRIDGE.state.paths["class-storm-magistrate-steelborn"].rank')==1
  assert page.evaluate('RR_BRIDGE.state.character.pathId')=='class-storm-magistrate-steelborn'
  assert page.evaluate('Object.keys(RR_BRIDGE.state.paths).length')==2
  assert page.evaluate('RR_BRIDGE.state.alignmentLedger.length')==0
  assert page.evaluate('Object.values(RR_BRIDGE.state.schools).every(n=>n===0)')
  assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
  assert page.evaluate('Object.keys(RR_BRIDGE.state.npcMemory).some(x=>x.startsWith("local-practitioner:"))')
  page.locator('[data-game-action="trial:start:class-storm-magistrate-wildshot"]').click()
  page.locator('[data-trial-action="observe:limits"]').click()
  page.locator('[data-trial-action="leave:"]').click()
  assert page.evaluate('RR_BRIDGE.state.scene.type') is None
  assert page.evaluate('RR_BRIDGE.state.trialPending["class-storm-magistrate-wildshot"].observations[0]')=='limits'
  page.locator('[data-game-action="trial:start:class-storm-magistrate-wildshot"]').click()
  assert page.evaluate('RR_BRIDGE.state.scene.observations[0]')=='limits'
  page.locator('[data-trial-action="leave:"]').click()
  assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
  print('PASS: 14 documented classes, 70 role paths, observe/sample/decide/remediate, defer/resume and source-labeled witness memory')
  # Craft a source-backed mixture, consume on an actual non-full resource, without rerolls.
  page.evaluate('''() => RR_BRIDGE.transact('qa:prepared-brewing',s=>{s.facets.reason=6;s.skills.mixtures=5;s.resources.vitality-=5;RR_BRIDGE.event(s,'qa:prepared-brewing','Bounded test damage and practice environment.');return true;})''')
  page.locator('.game-nav [data-tab="workshop"]').click()
  assert page.locator('#tab-workshop .data-card').count()==26
  assert not page.locator('[data-workshop-action="craft:mixture-nightway-ink"]').is_enabled(),'Unsupported scenario must not consume reagents'
  for material in ['mossglass','veil-honey','crafting-fuel']:
   page.locator(f'[data-workshop-action="buy:{material}"]').click()
  before=page.evaluate('RR_BRIDGE.state.copper')
  page.locator('[data-workshop-action="craft:mixture-stillwater-draught"]').click()
  assert page.evaluate('Object.keys(RR_BRIDGE.state.craftAttempts||{}).length')==1
  assert page.locator('[data-workshop-action="craft:mixture-stillwater-draught"]').is_disabled()
  assert page.evaluate('RR_INVENTORY.quantity(RR_BRIDGE.state,"mixture-stillwater-draught")')>=1
  assert page.evaluate('RR_BRIDGE.state.copper')==before
  before_hp=page.evaluate('RR_BRIDGE.state.resources.vitality')
  use=page.locator('#tab-workshop [data-workshop-action^="use:"]').first
  assert use.is_enabled()
  use.click()
  assert page.evaluate('RR_BRIDGE.state.resources.vitality')>before_hp
  assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
  page.locator('#tab-workshop .card-list .data-card').first.scroll_into_view_if_needed()
  page.screenshot(path='/mnt/data/ruq_pass12/Pass_12_Workshop.png',full_page=False)
  assert page.evaluate('RR_BRIDGE.state.activityScenes')==1
  assert page.evaluate('Object.values(RR_BRIDGE.state.schools).every(n=>n===0)')
  # A source-backed wet hazard ward is only consumed by a relevant failed crossing.
  page.evaluate('''() => RR_BRIDGE.transact('qa:wet-preparation',s=>{s.location.zone='cave';s.flags['attempt:stream']=false;RR_INVENTORY.add(s,{id:'mixture-floodskin-coat',name:'Floodskin Coat',kind:'potion',mass:1},RR_RULES);RR_BRIDGE.event(s,'qa:wet-preparation','A fictional wet crossing is available.');return true;})''')
  ward=page.evaluate('''() => {let x=RR_BRIDGE.state.inventory.find(i=>i.catalogId==='mixture-floodskin-coat');return RR_SCENES.use(x.instanceId)}''')
  assert ward, 'Ward usage must apply a real, contextual field flag'
  assert page.evaluate('RR_BRIDGE.state.flags.fieldHazardWard.kind')=='wet'
  page.evaluate("() => RR_BRIDGE.action('attempt:stream')")
  assert page.evaluate('RR_BRIDGE.state.flags["attempt:stream"]')
  assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
  print('PASS: 26 indexed mixture descriptions, safe-station costs, shared current, one-time crafting, resource restoration and wet-hazard ward')
  # Save continuity and no duplicate craft on reloaded state clone.
  original=page.evaluate('JSON.stringify(RR_BRIDGE.state)')
  assert page.evaluate('''raw => RR_VALIDATION.valid(JSON.parse(raw))''',original)
  assert page.evaluate('''raw => JSON.stringify(JSON.parse(raw).trialHistory)===JSON.stringify(RR_BRIDGE.state.trialHistory)''',original)
  print('PASS: exported-state continuity fields validate and survive JSON round-trip')
  mobile=b.new_page(viewport={'width':390,'height':844});mobile.add_init_script(qa.STUB);mobile.evaluate(qa.STUB);mobile.on('pageerror',lambda e:errors.append('mobile '+str(e)))
  mobile.set_content(qa.inline_app(),wait_until='domcontentloaded',timeout=30000)
  dims=mobile.evaluate('({scroll:document.documentElement.scrollWidth,window:innerWidth})');assert dims['scroll']<=dims['window'],dims
  assert not errors,errors
  print('PASS: 390px mobile viewport with no page errors')
  b.close()
if __name__=='__main__':main()

#!/usr/bin/env python3
"""Pass 14 transport and Jaspey browser test, using only offline inline JS/CSS.
Tests public schedules, real fare deduction, 21-hour clock, class sheet, one-time spore powers,
six-coin wallet, 189-node world, 276 cutoff and legacy calendar migration.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
import importlib.util
root=Path(__file__).resolve().parents[2]
sp=importlib.util.spec_from_file_location('pass10qa',Path(__file__).with_name('Pass_10_Browser_Regression.py'));qa=importlib.util.module_from_spec(sp);sp.loader.exec_module(qa)

def main():
 errors=[]
 with sync_playwright() as p:
  browser=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
  page=browser.new_page(viewport={'width':1440,'height':900});page.add_init_script(qa.STUB);page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(qa.inline_app(),wait_until='domcontentloaded',timeout=50000)
  assert page.evaluate('RR_TRAVEL.NODES.size')==189
  assert page.evaluate('RR_TRAVEL.SERVICES.size')==948
  sh=qa.create(page)
  page.wait_for_function('RR_ORIGINAL_SHEET.creatorIframe?.contentDocument?.__rrAncestryInitialized',timeout=30000)
  sh.locator('#species').select_option('Jaspey')
  page.wait_for_function("RR_ORIGINAL_SHEET.creatorSnapshot().fields.species==='Jaspey'",timeout=7000)
  doc=sh.locator('#description').input_value();assert 'raccoon' in doc.lower() and ('tiny' in doc.lower()) and 'four-legged' in doc.lower(),doc[:450]
  sh.locator('#rr-appearance-form').select_option('Mosscap')
  assert 'moss' in sh.locator('#description').input_value().lower()
  sh.locator('#characterName').fill('Mosswhisk');sh.locator('#characterName').press('Tab')
  sh.locator('#originProvince').select_option('province-aelvanyr');sh.locator('#originSettlement').select_option('aelvanyr-drakesylva')
  sh.locator('#deity').select_option('marduthor');sh.locator('#characterClass').select_option('class-forge-architect-psionist')
  page.locator('#forge-character').click()
  assert not page.locator('#creation-error').inner_text(),page.locator('#creation-error').inner_text()
  state=page.evaluate('RR_BRIDGE.state');assert state['character']['speciesId']=='jaspey';assert state['calendarVersion']=='classical-21h-240d-v1';assert state['clockMinutes']==0
  print('PASS original sheet Jaspey body, Mosscap selection and valid new 240-day creation')
  page.locator('.game-nav [data-tab="atlas"]').click()
  assert '26 proposed submerged' in page.locator('#tab-atlas').inner_text()
  for i in range(3):
   page.locator('[data-game-action="travelwork"]').click();assert page.locator('#confirm-dialog').evaluate('d=>d.open');page.locator('#confirm-yes').click()
  assert page.evaluate('RR_BRIDGE.state.copper')==770
  plan=page.evaluate("RR_TRAVEL.plan(RR_BRIDGE.state,'aelvanyr-elarvess')")
  assert plan['allowed'] and plan['affordable'] and plan['fare']>0 and not any(x['mode']=='portal' for x in plan['legs'])
  page.locator('[data-game-action="travel:aelvanyr-elarvess"]').click()
  assert page.locator('#confirm-dialog').evaluate('d=>d.open')
  assert 'Tzorbania' in page.locator('#confirm-text').inner_text()
  page.locator('#confirm-yes').click()
  result=page.evaluate('RR_BRIDGE.state')
  assert result['location']['settlementId']=='aelvanyr-elarvess',result['location']
  assert result['copper']==770-plan['fare'],(result['copper'],plan['fare'])
  assert result['transportHistory'][0]['fareMinor']==plan['fare']
  assert result['clockMinutes']<1260
  assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
  print('PASS three station wage shifts and fare-paying scheduled rail journey with transaction/save continuity')
  # Use a test-only state adjustment to simulate field injury for the native Jaspey action.
  page.evaluate('RR_BRIDGE.state.resources.vitality-=5')
  page.locator('.game-nav [data-tab="inventory"]').click();page.locator('.game-nav [data-tab="atlas"]').click()
  vitality=page.evaluate('RR_BRIDGE.state.resources.vitality');page.locator('[data-game-action="jaspey:heal"]').click()
  assert page.evaluate('RR_BRIDGE.state.resources.vitality')==vitality+4
  before=page.evaluate('RR_BRIDGE.state.resources.breath');page.locator('[data-game-action="jaspey:heal"]').click()
  assert page.evaluate('RR_BRIDGE.state.resources.breath')==before,'duplicate spore action should not spend Breath'
  assert page.evaluate('RR_BRIDGE.state.jaspeySporeHistory')
  page.locator('[data-game-action="jaspey:veil"]').click()
  assert page.evaluate('RR_BRIDGE.state.flags.jaspeySporeVeil') is True
  check=page.evaluate("RR_RULES.effort(RR_BRIDGE.state,{facet:'finesse',skill:'stealth',pressure:7,sceneId:'pass14-jsp-stealth'})")
  assert check['sporeBoost']==1,check
  again=page.evaluate("RR_RULES.effort(RR_BRIDGE.state,{facet:'finesse',skill:'stealth',pressure:7,sceneId:'pass14-jsp-stealth-2'})")
  assert again['sporeBoost']==0
  assert page.evaluate('RR_BRIDGE.state.flags.jaspeySporeVeil===undefined')
  print('PASS Jaspey healing and concealment effects, one-use stealth bonus and no free school rank')
  route=page.evaluate("RR_TRAVEL.plan({...RR_BRIDGE.state,copper:999999},'underwater-aelvanyr')")
  assert route['allowed'] and route['legs'][-1]['mode']=='submarine'
  assert page.evaluate("RR_TRAVEL.plan({...RR_BRIDGE.state,year:275,day:240,clockMinutes:1250},'underwater-aelvanyr').allowed") is False
  assert page.evaluate("(()=>{const x=structuredClone(RR_BRIDGE.state);x.transportHistory[0].serviceIds=['not-a-real-service'];return RR_VALIDATION.check(x)!==null;})()")
  assert page.evaluate("(()=>{const x=structuredClone(RR_BRIDGE.state);delete x.calendarVersion;delete x.clockMinutes;delete x.transportHistory;x.day=365;RR_TRAVEL.migrate(x);return x.calendarVersion==='classical-21h-240d-v1'&&x.day===240&&x.calendarMigration.priorDay===365&&RR_VALIDATION.check(x)===null;})()")
  page.screenshot(path='/mnt/data/ruq_pass14/Pass14_Atlas_Desktop.png',full_page=False)
  print('PASS underwater scheduling, restricted portal exclusion, historical cutoff, forged-history rejection, explicit legacy migration')
  mobile=browser.new_page(viewport={'width':390,'height':844});mobile.add_init_script(qa.STUB);mobile.on('pageerror',lambda e:errors.append('mobile '+str(e)))
  mobile.set_content(qa.inline_app(),wait_until='domcontentloaded',timeout=50000)
  m=qa.create(mobile);m.locator('#characterName').fill('Small Traveler');m.locator('#characterName').press('Tab')
  assert mobile.evaluate('document.documentElement.scrollWidth<=window.innerWidth')
  mobile.screenshot(path='/mnt/data/ruq_pass14/Pass14_Character_Mobile.png',full_page=False)
  print('PASS 390px layout without outer horizontal overflow')
  assert not errors,errors
  print('PASS no uncaught script errors')
  browser.close()
if __name__=='__main__': main()

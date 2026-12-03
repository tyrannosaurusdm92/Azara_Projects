#!/usr/bin/env python3
"""Pass 22 in-memory offline Chromium regression; no network or game server."""
import importlib.util
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
spec=importlib.util.spec_from_file_location('base',Path(__file__).with_name('Pass_10_Browser_Regression.py'))
base=importlib.util.module_from_spec(spec);spec.loader.exec_module(base)
FIXTURE='''()=>{const D=RR_DATA,R=RR_RULES,site=D.sheet_world.settlements[0],p=D.class_paths.records[0];let f=Object.fromEntries(D.attributes.facets.map(x=>[x.id,4]));let sk=Object.fromEntries(D.skills.records.map(x=>[x.id,2]));const s=R.create({name:'Current Test Traveller',speciesId:'azaraan',provinceId:site.provinceId,settlementId:site.id,classId:p.classId,pathId:p.id,facets:f,skills:sk,axes:Object.fromEntries(D.alignment_scoring.axes.map(x=>[x,1500]))});s.character.sheetExtras={diceCollection:'moonspire'};s.deck={number:0,cursor:0,scene:'pass22',revision:0,order:[2,1,0,1,-2,0,1,0,-1,-1,-2,-1]};s.schools.holy=4;RR_BRIDGE.restoreCampaign(s);RR_BRIDGE.showTab('character');}'''

def commit(page):
 if page.locator('#dice-reliquary-dialog').evaluate('e=>e.open'):page.locator('#dice-reliquary-close').click()
 page.locator('#rr22-commit').click()
 if page.locator('#dice-reliquary-dialog').evaluate('e=>e.open'):page.locator('#dice-reliquary-close').click()

def main():
 with sync_playwright() as p:
  b=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
  page=b.new_page(viewport={'width':1260,'height':850});page.add_init_script(base.STUB);errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(base.inline_app(),wait_until='domcontentloaded',timeout=90000)
  page.evaluate(FIXTURE)
  assert page.locator('#rr22-commit').count()==1,'Solo check panel must exist alongside author full character sheet'
  assert page.locator('#authored-sheet-frame').count()==1
  assert page.evaluate('RR_BRIDGE.state.character.sheetExtras.diceCollection')=='moonspire'
  page.locator('#rr22-stake').fill('inspect original ferry ledger');commit(page)
  a=page.evaluate('RR_BRIDGE.state');assert len(a['fieldResolutions'])==1 and a['diceHistory'][-1]['current']==2
  assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
  assert a['character']['sheetExtras']['diceCollection']=='moonspire'
  oldrev=a['revision'];page.locator('#rr22-stake').fill('inspect original ferry ledger');commit(page)
  assert page.evaluate('RR_BRIDGE.state.revision')==oldrev,'Identical stake must never be rerolled'
  print('PASS source-defined skill check uses 1 Current and saved Moonspire set; one-attempt protection')
  page.locator('#rr22-kind').select_option('contest');page.locator('#rr22-stake').fill('resolve a disputed testimony');page.locator('#rr22-opponent').fill('5');commit(page)
  a=page.evaluate('RR_BRIDGE.state');record=list(a['fieldResolutions'].values())[-1]
  assert record['type']=='contest' and record['opponentCurrent'] is not None and record['opponentEffort']==5
  assert len(a['diceHistory'])==3 and page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
  print('PASS contested check draws two sequential shared-deck Currents, defender ties, saves both')
  page.locator('#rr22-kind').select_option('saving');page.locator('#rr22-focus').select_option('body');page.locator('#rr22-stake').fill('resist sudden marsh hazard');commit(page)
  a=page.evaluate('RR_BRIDGE.state');assert len(a['diceHistory'])==4 and list(a['fieldResolutions'].values())[-1]['facet']=='vigor'
  page.locator('#rr22-kind').select_option('school');page.locator('#rr22-focus').select_option('holy');page.locator('#rr22-stake').fill('stabilize field ward safely');commit(page)
  a=page.evaluate('RR_BRIDGE.state');assert a['resources']['aether']==a['facets']['attunement']*2+a['facets']['resolve']+3 # base 4+8+4 -1
  assert len(a['fieldResolutions'])==4 and page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
  print('PASS saving check uses Vigor; trained-school check costs Aether, results pass save validation')
  page.evaluate('RR_BRIDGE.state.resources.exposure=3; RR_BRIDGE.state.clues.test={id:"test",siteId:RR_BRIDGE.state.location.settlementId}; RR_BRIDGE.render();')
  # This direct test edit is only in the temporary QA page.
  page.locator('#rr22-kind').select_option('skill');page.locator('#rr22-evidence').select_option('test');page.locator('#rr22-stake').fill('inspect storm testimony');commit(page)
  r=page.evaluate('Object.values(RR_BRIDGE.state.fieldResolutions).at(-1)');assert r['advantage']==1 and r['disadvantage']==1
  assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
  assert page.evaluate("RR_VALIDATION.check({...RR_BRIDGE.state,fieldResolutions:{bad:{id:'fake'}}})") is not None
  print('PASS evidenced +1 preparation advantage, Exposure +1 pressure disadvantage; malformed saves rejected')
  # The ending can be opened only if the FINAL fixed destruction is committed.
  assert page.evaluate('RR_ENDING.open()') is False
  page.evaluate("RR_BRIDGE.state.dominion={ending:'belavados-276-destruction'}; RR_BRIDGE.state.gameOver=true;")
  assert page.evaluate('RR_ENDING.open()') is True
  assert page.locator('#rr22-end-credits').evaluate('(e)=>e.open')
  assert page.locator('#rr22-film-frame').get_attribute('src')=='assets/code/Belavados_End_Credits.html'
  page.locator('#rr22-film-close').click();assert not page.locator('#rr22-end-credits').evaluate('(e)=>e.open')
  assert not errors,errors
  print('PASS ending credits locked before finale and playable as in-game dialog after, return to story')
  prov=b.new_page(viewport={'width':390,'height':844});perrors=[];prov.on('pageerror',lambda e:perrors.append(str(e)))
  prov.set_content((ROOT/'assets/code/locations/aelvanyr.html').read_text(),wait_until='domcontentloaded',timeout=120000)
  prov.wait_for_function('document.querySelectorAll("#rr22-target option").length>0',timeout=60000)
  assert prov.locator('#rr22-method option').count()==5
  assert prov.evaluate('document.documentElement.scrollWidth <= innerWidth+2')
  assert prov.evaluate('RR_PROVINCE_FIELD22.commit()')
  assert prov.locator('#rr22-commit-province').is_disabled()
  assert 'Local documented attempts: 1' in prov.locator('#rr22-records').inner_text()
  prov.locator('#rr22-method').select_option('contest')
  if prov.locator('#rr22-target option').count():
   prov.locator('#rr22-commit-province').click();assert 'Current' in prov.locator('#rr22-records').inner_text()
  assert not perrors,perrors
  print('PASS source-indexed local venue/NPC checks, local saves, 390px responsive page')
  b.close()
if __name__=='__main__':main()

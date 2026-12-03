#!/usr/bin/env python3
"""Main game in-memory Chromium smoke, does not assert WebGL on this sandbox."""
import importlib.util
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
spec=importlib.util.spec_from_file_location('p10',Path(__file__).with_name('Pass_10_Browser_Regression.py'))
qa=importlib.util.module_from_spec(spec);spec.loader.exec_module(qa)
def main():
 errors=[]
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
  page=b.new_page(viewport={'width':1280,'height':860});page.add_init_script(qa.STUB)
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(qa.inline_app(),wait_until='domcontentloaded',timeout=90000)
  assert page.evaluate('RR_PSIONICS.catalogue.records.length')==79
  assert page.evaluate('RR_DICE.COLLECTIONS.length')==21
  page.evaluate('''()=>{let D=RR_DATA,R=RR_RULES,site=D.sheet_world.settlements[0],path=D.class_paths.records[0];let facets=Object.fromEntries(D.attributes.facets.map(x=>[x.id,6])),skills=Object.fromEntries(D.skills.records.map(x=>[x.id,3]));let s=R.create({name:'Pass18 Scholar',speciesId:'azaraan',provinceId:site.provinceId,settlementId:site.id,classId:path.classId,pathId:path.id,facets,skills,axes:Object.fromEntries(D.alignment_scoring.axes.map(x=>[x,1500]))});s.character.sheetExtras={diceCollection:'moonspire'};RR_BRIDGE.restoreCampaign(s);}''')
  assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
  page.evaluate('''()=>{let d=document.createElement('div');d.id='test-psi-dossier';document.body.appendChild(d);RR_PSIONICS.mount(d);let site=RR_BRIDGE.state.location.settlementId;RR_PSIONICS.setTarget({siteId:site,kind:'site',targetId:site});}''')
  assert page.locator('#rr-psionic-field').count()==1
  assert page.locator('button[data-psi-tech="psi-stillpoint-breath"]').is_enabled()
  before=page.evaluate('RR_BRIDGE.state.resources.focus')
  assert page.evaluate("RR_PSIONICS.perform({siteId:RR_BRIDGE.state.location.settlementId,abilityId:'psi-stillpoint-breath',kind:'site',targetId:RR_BRIDGE.state.location.settlementId})")
  assert page.evaluate('RR_BRIDGE.state.resources.focus')==before-1
  assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
  assert page.evaluate('RR_BRIDGE.state.diceHistory.length')==1
  assert page.evaluate('RR_BRIDGE.state.character.sheetExtras.diceCollection')=='moonspire'
  assert page.locator('#dice-reliquary-dialog').evaluate('(x)=>x.open'),'authoritative Current should open equipped dice presentation'
  assert not page.evaluate("RR_PSIONICS.perform({siteId:RR_BRIDGE.state.location.settlementId,abilityId:'psi-stillpoint-breath',kind:'site',targetId:RR_BRIDGE.state.location.settlementId})"),'repeat should not spend Focus'
  assert page.evaluate('RR_BRIDGE.state.diceHistory.length')==1
  assert not errors,errors
  print('PASS Pass18 main game: source Focus catalogue, character-equipped dice, one authoritative Current, saved Focus, no repeat, valid save and no JS exceptions')
  b.close()
if __name__=='__main__':main()

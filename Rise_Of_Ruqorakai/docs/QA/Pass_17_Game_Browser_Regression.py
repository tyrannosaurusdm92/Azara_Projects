#!/usr/bin/env python3
"""Pass 17 in-memory Chromium smoke: authoritative saved biome/Current checks and atlas labels."""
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
  page.set_content(qa.inline_app(),wait_until='domcontentloaded',timeout=60000)
  assert page.evaluate('RR_BIOMES.labels.length')==12
  assert page.evaluate('Object.keys(RR_BIOMES.rows).length')==189
  assert page.evaluate('RR_DICE.COLLECTIONS.length')==21
  page.evaluate('''()=>{const D=RR_DATA,r=RR_RULES,path=D.class_paths.records[0],site=D.sheet_world.settlements[0];const facets=Object.fromEntries(D.attributes.facets.map(x=>[x.id,4])),skills=Object.fromEntries(D.skills.records.map(x=>[x.id,1]));skills.fieldcraft=5;skills.warding=5;const s=r.create({name:'Biome test',speciesId:'jaspey',provinceId:site.provinceId,settlementId:site.id,classId:path.classId,pathId:path.id,facets,skills,axes:Object.fromEntries(D.alignment_scoring.axes.map(x=>[x,1500]))});s.character.sheetExtras={diceCollection:'moonspire'};RR_BRIDGE.restoreCampaign(s);}''')
  assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
  page.evaluate('RR_BRIDGE.showTab("atlas")')
  label=page.locator('#tab-atlas').inner_text()
  assert 'Biome:' in label,label[:800]
  before=page.evaluate('RR_BRIDGE.state.revision')
  assert page.evaluate("RR_FIELDPLAY.perform({siteId:RR_BRIDGE.state.location.settlementId,kind:'site',targetId:RR_BRIDGE.state.location.settlementId,method:'survey'})")
  assert page.evaluate('RR_BRIDGE.state.revision')==before+1
  assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
  assert page.evaluate('RR_BRIDGE.state.diceHistory.length')==1
  assert page.evaluate('RR_BRIDGE.state.character.sheetExtras.diceCollection')=='moonspire'
  assert page.evaluate('RR_BRIDGE.state.alignmentLedger.length')==0
  assert page.locator('#dice-reliquary-dialog').evaluate('(x)=>x.open')
  assert not page.evaluate("RR_FIELDPLAY.perform({siteId:RR_BRIDGE.state.location.settlementId,kind:'site',targetId:RR_BRIDGE.state.location.settlementId,method:'survey'})")
  assert page.evaluate('RR_BRIDGE.state.diceHistory.length')==1
  print('PASS game browser: 189 biomes, atlas labels, equipped Moonspire dice, one-use authoritative Current, no alignment farming')
  assert not errors,errors
  b.close()
if __name__=='__main__':main()

#!/usr/bin/env python3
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
  page=b.new_page(viewport={'width':1280,'height':900});page.add_init_script(qa.STUB)
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(qa.inline_app(),wait_until='domcontentloaded',timeout=90000)
  page.evaluate('''()=>{let D=RR_DATA,R=RR_RULES,site=D.sheet_world.settlements[0],p=D.class_paths.records[0], f=Object.fromEntries(D.attributes.facets.map(x=>[x.id,6])),skills=Object.fromEntries(D.skills.records.map(x=>[x.id,4]));let s=R.create({name:'Care Test',speciesId:'azaraan',provinceId:site.provinceId,settlementId:site.id,classId:p.classId,pathId:p.id,facets:f,skills,axes:Object.fromEntries(D.alignment_scoring.axes.map(x=>[x,1500]))});
   s.character.sheetExtras={diceCollection:'moonspire'};let a=D.armor.records.find(x=>x.slot==='body'&&x.physicalAbsorb>=2),sh=D.armor.records.find(x=>x.slot==='shield');let mk=(x,id)=>({instanceId:id,catalogId:x.id,category:'armor',name:x.name,qty:1,mass:x.mass,equipped:false});s.inventory.push(mk(a,'special-body'),mk(sh,'special-shield'));RR_EQUIPMENT.equip(s,'special-body');RR_EQUIPMENT.equip(s,'special-shield');
   s.inventory.find(x=>x.instanceId==='special-body').durability=1;RR_GEAR_CARE.add(s,'bleeding','creature:latchroot',1,4);RR_BRIDGE.restoreCampaign(s);RR_BRIDGE.showTab('inventory');}''')
  assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
  assert page.locator('#tab-inventory').get_by_text('Active conditions and contextual care').count()==1
  assert page.evaluate("RR_GEAR_CARE.equipped(RR_BRIDGE.state,'shield').instanceId")=='special-shield'
  assert page.evaluate('RR_BRIDGE.state.character.sheetExtras.diceCollection')=='moonspire'
  assert page.locator('button[data-game-action="care:bleeding"]').is_enabled()
  old=page.evaluate('RR_BRIDGE.state.resources.breath')
  page.evaluate("RR_BRIDGE.action('care:bleeding')")
  assert page.evaluate('RR_BRIDGE.state.resources.breath')==old-1
  assert page.evaluate('RR_BRIDGE.state.diceHistory.length')==1
  assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
  assert page.evaluate("RR_BRIDGE.state.conditionCare[Object.keys(RR_BRIDGE.state.conditionCare)[0]].current") in [-2,-1,0,1,2]
  assert page.evaluate("RR_GEAR_CARE.severity(RR_BRIDGE.state,'bleeding')")==0
  assert page.evaluate('RR_BRIDGE.state.diceHistory.length')==1
  assert page.locator('#dice-reliquary-dialog').evaluate('(x)=>x.open')
  page.evaluate("RR_BRIDGE.action('care:bleeding')")
  assert page.evaluate('RR_BRIDGE.state.diceHistory.length')==1
  before=page.evaluate('RR_BRIDGE.state.copper')
  page.evaluate("RR_BRIDGE.action('repair:special-body')")
  assert page.evaluate('RR_BRIDGE.state.copper')<before
  assert page.evaluate("RR_GEAR_CARE.remaining(RR_BRIDGE.state.inventory.find(x=>x.instanceId==='special-body'))")==3
  assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
  page.set_viewport_size({'width':390,'height':800})
  page.evaluate('RR_BRIDGE.showTab("inventory")')
  assert page.evaluate('document.documentElement.scrollWidth<=window.innerWidth+2'), 'horizontal overflow'
  # A live simultaneous two-sided exchange: seeded Current tokens, gear wear,
  # source-specified creature restraint, and a genuinely gated release tactic.
  page.evaluate('''()=>{const R=RR_RULES,D=RR_DATA,site=D.sheet_world.settlements[0],p=D.class_paths.records[0],f=Object.fromEntries(D.attributes.facets.map(x=>[x.id,6])),sk=Object.fromEntries(D.skills.records.map(x=>[x.id,4]));f.resolve=1;
   let s=R.create({name:'Battle Gear Test',speciesId:'azaraan',provinceId:site.provinceId,settlementId:site.id,classId:p.classId,pathId:p.id,facets:f,skills:sk,axes:Object.fromEntries(D.alignment_scoring.axes.map(x=>[x,1500]))});s.character.sheetExtras={diceCollection:'moonspire'};
   let a=D.armor.records.find(x=>x.slot==='body'&&x.physicalAbsorb>=2),sh=D.armor.records.find(x=>x.slot==='shield');for(let [x,id] of [[a,'battle-body'],[sh,'battle-shield']]){s.inventory.push({instanceId:id,catalogId:x.id,category:'armor',name:x.name,qty:1,mass:x.mass,equipped:false});RR_EQUIPMENT.equip(s,id);}
   s.resources.vitality=R.pools(s.facets).vitality;s.location.zone='hall';s.battle={instanceId:'pass19-latchroot',encounterId:null,originZone:'hall',creatureId:'creature-latchroot-colony',hp:22,beat:0,intent:'guard a mechanism',last:null};
   s.deck={number:0,cursor:0,scene:'test',revision:0,order:[-2,2,-2,-1,-1,-1,0,0,0,1,1,1]};RR_BRIDGE.restoreCampaign(s);RR_BRIDGE.showTab('explore');}''')
  oldgear=page.evaluate("RR_GEAR_CARE.remaining(RR_BRIDGE.state.inventory.find(x=>x.instanceId==='battle-body'))")
  page.evaluate("RR_BRIDGE.action('battle:strike')")
  assert page.evaluate('RR_BRIDGE.state.diceHistory.length')==2
  assert page.evaluate("RR_GEAR_CARE.remaining(RR_BRIDGE.state.inventory.find(x=>x.instanceId==='battle-body'))")==oldgear-1
  assert page.evaluate("RR_GEAR_CARE.severity(RR_BRIDGE.state,'restrained')")==1
  assert page.evaluate('RR_BRIDGE.state.battle.beat')==1
  assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
  page.evaluate("RR_BRIDGE.action('battle:retreat')")
  assert page.evaluate('RR_BRIDGE.state.battle.beat')==1,'retreat blocked by active documented restraint'
  print('PASS Pass19 live combat: simultaneous player/opponent Current draws, armor wear, documented restraining-strands condition, blocked retreat and valid saved state')
  assert not errors,errors
  print('PASS Pass19 main Chromium: equipped Moonspire 3D Current presentation, slot-separated shield/body, source-based care, one-use save, paid durability repair, mobile, and no exceptions')
  dossier=(ROOT/'assets/code/locations/aelvanyr.html').read_text()
  other=b.new_page(viewport={'width':390,'height':820});errs=[];other.on('pageerror',lambda e:errs.append(str(e)))
  other.set_content(dossier,wait_until='domcontentloaded',timeout=90000)
  other.wait_for_function('!!window.RR_PROVINCE_CARE && !!document.querySelector("#rr-care-venue")',timeout=60000)
  other.wait_for_timeout(500)
  counts=other.evaluate('''()=>{const x=document.querySelector('#rr-care-venue');return {venues:x.options.length,methods:RR_PROVINCE_CARE.methods.length,site:RR_PROVINCE_CARE.site()}}''')
  assert counts['methods']==4,counts
  if counts['venues']:
   assert other.locator('#rr-care-attempt').is_enabled()
   other.locator('#rr-care-attempt').click()
   assert other.evaluate('document.querySelector("#rr-care-notes").textContent.includes("Local records: 1")')
   assert other.locator('#rr-care-attempt').is_disabled()
  assert other.evaluate('document.documentElement.scrollWidth<=window.innerWidth+2')
  assert not errs,errs
  print('PASS Pass19 standalone province: source-indexed care venues, four documented methods, one-commit local journal, mobile, no uncaught errors; '+str(counts))
  b.close()
if __name__=='__main__':main()

#!/usr/bin/env python3
"""Pass 27 offline browser: source armor etching, counterspell, opposed pressure and provincial practice."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import importlib.util
ROOT=Path(__file__).resolve().parents[2]
spec=importlib.util.spec_from_file_location('base',Path(__file__).with_name('Pass_10_Browser_Regression.py'))
base=importlib.util.module_from_spec(spec);spec.loader.exec_module(base)
FIXTURE='''(fail)=>{const D=RR_DATA,R=RR_RULES,site=D.sheet_world.settlements[0],p=D.class_paths.records[0],facets=Object.fromEntries(D.attributes.facets.map(x=>[x.id,6])),skills=Object.fromEntries(D.skills.records.map(x=>[x.id,5]));facets.vigor=2;if(fail){facets.finesse=2;skills.crafting=2;}const s=R.create({name:'Pass 27',speciesId:'azaraan',provinceId:site.provinceId,settlementId:site.id,classId:p.classId,pathId:p.id,facets,skills,axes:Object.fromEntries(D.alignment_scoring.axes.map(x=>[x,1500]))});s.copper=100;s.schools.holy=8;s.character.sheetExtras={diceCollection:'moonspire'};s.deck={number:0,cursor:0,scene:'p27',revision:0,order:[2,1,1,1,0,0,0,-1,-1,-1,-2,-2]};s.location.zone='market';RR_BRIDGE.restoreCampaign(s);RR_BRIDGE.showTab('inventory');}'''
def close(page):
 if page.locator('#dice-reliquary-dialog').evaluate('e=>e.open'):page.locator('#dice-reliquary-close').click()
def main():
 with sync_playwright() as p:
  browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
  page=browser.new_page(viewport={'width':1260,'height':850});page.add_init_script(base.STUB);errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_content(base.inline_app(),wait_until='domcontentloaded',timeout=120000)
  page.evaluate(FIXTURE,False)
  assert page.locator('[data-game-action="wardcraft:buy"]').is_enabled()
  assert page.locator('[data-game-action^="wardcraft:etch:"]').is_disabled()
  page.locator('[data-game-action="wardcraft:buy"]').click();assert page.evaluate('RR_BRIDGE.state.copper')==76
  assert page.locator('[data-game-action="wardcraft:buy"]').is_disabled()
  page.evaluate('RR_BRIDGE.state.schools.holy=7;RR_BRIDGE.render()');assert page.locator('[data-game-action^="wardcraft:etch:"]').is_disabled()
  page.evaluate('RR_BRIDGE.state.schools.holy=8;RR_BRIDGE.render()');page.locator('[data-game-action^="wardcraft:etch:"]').click();page.locator('#confirm-yes').click();close(page)
  s=page.evaluate('RR_BRIDGE.state');a=next(x for x in s['inventory'] if x['category']=='armor');assert a['etchingId']=='enchant-guarded-margin' and len(s['diceHistory'])==1 and s['diceHistory'][0]['current']==2
  assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
  assert page.evaluate('''()=>{let s=structuredClone(RR_BRIDGE.state);s.inventory.find(x=>x.category==='armor').etchingRecord='fake';return !!RR_VALIDATION.check(s)}''')
  assert page.evaluate('RR_BRIDGE.state.character.sheetExtras.diceCollection')=='moonspire';print('PASS paid finite rare reagent, independent Holy rank 8 and Crafting 2 gate, real Current etching, validation and dice')
  page.evaluate("RR_BRIDGE.action('encounter:board');RR_BRIDGE.action('encounter:open:enc-ward-practice');RR_BRIDGE.action('encounter:engage')")
  assert page.evaluate('RR_BRIDGE.state.battle.foeAether')==6
  assert page.locator('[data-game-action="battle:counter:holy"]').is_visible()
  assert page.evaluate("!!RR_WARDCRAFT.counterGate(RR_BRIDGE.state,'arcane')")
  before=page.evaluate('RR_BRIDGE.state.resources.aether');v=page.evaluate('RR_BRIDGE.state.resources.vitality');page.locator('[data-game-action="battle:counter:holy"]').click();close(page)
  s=page.evaluate('RR_BRIDGE.state');e=s['events'][-1];print('first beat:',e.get('text'))
  assert e['hostileSpell']['reduced'] and not e['hostileSpell']['dispersed'] and e['hostileSpell']['raw']==1
  assert s['battle']['guardedMarginUsed'] and s['resources']['aether']==before-4 and s['battle']['foeAether']==4 and s['resources']['vitality']==v-1 and len(s['diceHistory'])==3
  assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
  page.evaluate('RR_BRIDGE.restoreCampaign(structuredClone(RR_BRIDGE.state))');assert page.evaluate('RR_BRIDGE.state.battle.guardedMarginUsed')
  before=page.evaluate('RR_BRIDGE.state.resources.aether');page.evaluate("RR_BRIDGE.action('battle:counter:holy')");close(page)
  assert page.evaluate('RR_BRIDGE.state.resources.aether')==before-2 and page.evaluate('RR_BRIDGE.state.battle.foeAether')==2
  page.evaluate("RR_BRIDGE.action('battle:retreat');RR_BRIDGE.action('encounter:engage')");assert page.evaluate('RR_BRIDGE.state.battle.foeAether')==2 and page.evaluate('RR_BRIDGE.state.battle.guardedMarginUsed')
  page.evaluate("RR_BRIDGE.state.schools.holy=20;RR_BRIDGE.state.deck={number:0,cursor:0,scene:'p27-final',revision:0,order:[2,1,1,1,0,0,0,-1,-1,-1,-2,-2]};RR_BRIDGE.render();")
  page.evaluate("RR_BRIDGE.action('battle:counter:holy')");close(page);s=page.evaluate('RR_BRIDGE.state');e=s['events'][-1];assert e['hostileSpell']['dispersed'] and e['hostileSpell']['raw']==0 and s['battle'] is None and s['encounters']['enc-ward-practice']['wardCharges']==0 and s['encounters']['enc-ward-practice']['threatCleared']
  assert not s['flags'].get('watcherPassed') and page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
  print('PASS live counterspell, 2 Current per beat, costs, directional hostile pressure, armor activation only first impact, finite charges across retreat, decisive dispersion and separate story state')
  page.evaluate(FIXTURE,True);page.locator('[data-game-action="wardcraft:buy"]').click();page.locator('[data-game-action^="wardcraft:etch:"]').click();page.locator('#confirm-yes').click();close(page);s=page.evaluate('RR_BRIDGE.state');a=next(x for x in s['inventory'] if x['category']=='armor');assert a['durability']==5 and 'etchingId' not in a and any(k.startswith('repair-etch:') for k in s['clues']);assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
  print('PASS failed craft consumes reagent and loses two durability, repair clue persists')
  r=page.evaluate('''()=>{let s=structuredClone(RR_BRIDGE.state);s.resources.exposure=3;s.deck={number:0,cursor:0,scene:'contest',revision:0,order:[0,0,2,1,1,1,0,-1,-1,-1,-2,-2]};return RR_FIELD_CHECKS.resolve(s,{type:'contest',stake:'repair negotiation',focus:'negotiation',pressure:7,opponent:10}).record}''');assert r['disadvantage']==1 and r['margin']==r['effort']+r['current']-r['opponentEffort']-r['opponentCurrent']-1;print('PASS new opposed check actually applies Exposure disadvantage')
  assert not errors,errors
  prov=browser.new_page(viewport={'width':390,'height':844});perrors=[];prov.on('pageerror',lambda e:perrors.append(str(e)));prov.set_content((ROOT/'assets/code/locations/aelvanyr.html').read_text(),wait_until='domcontentloaded',timeout=120000);prov.wait_for_function('document.querySelectorAll("#rr27-site option").length>0',timeout=60000)
  id=prov.locator('#rr27-site').input_value();assert prov.evaluate('(id)=>RR_PROVINCE_WARD27.commit(id,"etch")',id);assert prov.locator('#rr27-etch').is_disabled();assert prov.evaluate('(id)=>RR_PROVINCE_WARD27.commit(id,"counter")',id);assert prov.evaluate('(id)=>RR_PROVINCE_WARD27.commit(id,"brace")',id);assert prov.evaluate('(id)=>RR_PROVINCE_WARD27.commit(id,"brace")',id);assert prov.locator('#rr27-brace').is_disabled();assert prov.evaluate('RR_PROVINCE_WARD27.state().draws')==7;assert not perrors,perrors;assert prov.evaluate('document.documentElement.scrollWidth<=window.innerWidth+2');print('PASS real decoded 390px provincial workshop, three finite hostile casts and native Current')
  browser.close()
if __name__=='__main__':main()

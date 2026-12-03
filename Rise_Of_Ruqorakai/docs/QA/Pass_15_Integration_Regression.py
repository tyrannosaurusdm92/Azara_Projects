#!/usr/bin/env python3
"""Browser smoke of the real Pass 15 creator/game sheet, save and deterministic deck.
The supplied renderer itself cannot initialize in sandbox Chromium without WebGL;
its presence/licenses/standalone fallback are verified separately."""
import importlib.util
from pathlib import Path
from playwright.sync_api import sync_playwright
spec=importlib.util.spec_from_file_location('pass10',Path(__file__).with_name('Pass_10_Browser_Regression.py'))
qa=importlib.util.module_from_spec(spec);spec.loader.exec_module(qa)
with sync_playwright() as p:
 b=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 page=b.new_page(viewport={'width':1200,'height':850});page.add_init_script(qa.STUB);errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content(qa.inline_app(),wait_until='domcontentloaded',timeout=40000)
 page.locator('#new-game').click()
 f=page.frame_locator('#creator-original-sheet-frame')
 f.locator('#rr-dice-collection').wait_for(timeout=30000)
 assert f.locator('#rr-dice-collection option').count()==21
 f.locator('#rr-dice-collection').select_option('solstice-alchemy')
 assert page.evaluate('RR_ORIGINAL_SHEET.creatorDiceCollection()')=='solstice-alchemy'
 assert page.evaluate('RR_DICE.COLLECTIONS.length')==21
 print('PASS creator original full sheet contains 20 dice palettes + mixed and stores chosen set',flush=True)
 f.locator('#characterName').fill('Dicekeeper');f.locator('#characterName').press('Tab')
 f.locator('#species').select_option('Jaspey')
 f.locator('#originProvince').select_option('province-aelvanyr');f.locator('#originSettlement').select_option('aelvanyr-drakesylva')
 f.locator('#deity').select_option('marduthor');f.locator('#characterClass').select_option('class-forge-architect-psionist')
 page.locator('#forge-character').click()
 assert not page.locator('#creation-error').inner_text(),page.locator('#creation-error').inner_text()
 assert page.evaluate('RR_BRIDGE.state.character.sheetExtras.diceCollection')=='solstice-alchemy'
 assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
 print('PASS creator choice saved to campaign without changing ancestry facets/Covenant',flush=True)
 page.locator('.game-nav [data-tab="character"]').click()
 gf=page.frame_locator('#authored-sheet-frame');gf.locator('#rr-dice-collection').wait_for(timeout=25000)
 assert gf.locator('#rr-dice-collection').input_value()=='solstice-alchemy'
 gf.locator('#rr-dice-collection').select_option('fateweaver')
 page.wait_for_function("RR_BRIDGE.state.character.sheetExtras.diceCollection==='fateweaver'")
 assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
 print('PASS in-game full sheet changes equipped dice without changing rules',flush=True)
 page.evaluate("RR_BRIDGE.transact('pass15-qa-effort',s=>{const result=RR_RULES.effort(s,{facet:'reason',skill:'inquiry',pressure:6,sceneId:'pass15-test'});RR_BRIDGE.event(s,'pass15-qa-effort','Verified check '+result.current);return result;})")
 assert page.evaluate('RR_BRIDGE.state.diceHistory.length')==1
 current=page.evaluate('RR_BRIDGE.state.diceHistory[0].current')
 assert current in [-2,-1,0,1,2]
 assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
 assert page.locator('#dice-reliquary-dialog').evaluate('e=>e.open')
 assert f'{current:+d}' in page.locator('#dice-current-note').inner_text()
 page.locator('#dice-reliquary-close').click()
 page.evaluate("RR_BRIDGE.transact('pass15-qa-combat-pair',s=>{RR_RULES.effort(s,{facet:'finesse',skill:'edgecraft',pressure:6,sceneId:'qa-ally'});RR_RULES.effort(s,{facet:'resolve',skill:'warding',pressure:6,sceneId:'qa-enemy'});RR_BRIDGE.event(s,'pass15-qa-combat-pair','Two Current draws in one simultaneous exchange');return true;})")
 assert page.evaluate('RR_BRIDGE.state.diceHistory.length')==3
 assert page.evaluate('RR_BRIDGE.state.diceHistory.slice(-2).map(x=>x.draw).join(",")')=='1,2'
 assert page.locator('#dice-current-note').inner_text().count(' · ')>=2
 page.locator('#dice-reliquary-close').click()
 page.locator('.game-nav [data-tab="chronicle"]').click()
 assert page.locator('#rr-dice-history li').count()==3
 assert page.evaluate("(()=>{const s=structuredClone(RR_BRIDGE.state);s.diceHistory[0].current=50;return !!RR_VALIDATION.check(s)})()")
 assert page.evaluate("(()=>{const s=structuredClone(RR_BRIDGE.state);s.character.sheetExtras.diceCollection='bogus';return !!RR_VALIDATION.check(s)})()")
 print('PASS audited deterministic Current draw, physical dice panel activation and forged-save rejection',flush=True)
 assert not errors,errors
 b.close()

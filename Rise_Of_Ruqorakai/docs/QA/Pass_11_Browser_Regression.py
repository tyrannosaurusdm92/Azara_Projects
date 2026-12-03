#!/usr/bin/env python3
"""Pass 11: source-locked ancestry appearance and initial-character restrictions.
Runs game in offline in-memory Chromium page; no extra player dependency.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
import importlib.util
p=Path(__file__).with_name('Pass_10_Browser_Regression.py')
spec=importlib.util.spec_from_file_location('pass10_qa',p)
mod=importlib.util.module_from_spec(spec);spec.loader.exec_module(mod)

def main():
 errors=[]
 with sync_playwright() as p:
  browser=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
  page=browser.new_page(viewport={'width':1440,'height':920})
  page.add_init_script(mod.STUB);page.on('pageerror',lambda e: errors.append(str(e)))
  page.set_content(mod.inline_app(),wait_until='domcontentloaded')
  sh=mod.create(page)
  page.wait_for_function('window.RR_ORIGINAL_SHEET.creatorIframe?.contentDocument?.__rrAppearanceEnhanced',timeout=20000)
  assert sh.locator('#heritage').is_disabled()
  assert sh.locator('#campaign').is_disabled() and sh.locator('#inworldDate').is_disabled()
  assert sh.locator('#campaign').input_value()=='Rise of Ruqorakai'
  assert sh.locator('#inworldDate').input_value()=='Classical Era · 213 CE'
  assert sh.locator('#personalTitle').is_disabled()
  assert sh.locator('#species option[value="__enter_custom_choice__"]').count()==0
  print('PASS: one campaign and era, no custom unearned title or species')
  sh.locator('#species').select_option(label="Dril'thar")
  assert sh.locator('#heritage').is_disabled()
  assert sh.locator('#rr-appearance-form option').count()>=7
  assert sh.locator('#background').input_value()=='Independent investigator'
  assert sum(page.evaluate('window.RR_ORIGINAL_SHEET.creatorSnapshot().facets').values())==20
  sh.locator('#rr-appearance-form').select_option('Reef')
  t=sh.locator('#description').input_value()
  assert 'Reef' in t and 'Brilliant reds' in t and 'Small to modestly sized amphibious people' in t,t
  print('PASS: race auto-fills appearance, sourced form, background and legal balanced facets')
  sh.locator('#species').select_option('Aza’raan')
  assert sh.locator('#heritage').is_enabled()
  opts=sh.locator('#heritage option').all_text_contents()
  assert any('Kalus’aan' in x for x in opts) and not any('Kalusogal' in x for x in opts),opts
  sh.locator('#heritage').select_option('Kalus’aan')
  sh.locator('#rr-appearance-form').select_option('Tideborn')
  assert 'Kalus’aan' in sh.locator('#description').input_value()
  assert 'Tideborn' in sh.locator('#description').input_value()
  assert page.evaluate("window.RR_APPEARANCE_ENHANCE.validHeritage('Tamhiogal','Kalusogal')")
  sh.locator('#species').select_option("Dril'thar")
  assert not sh.locator('#heritage').input_value(), 'Invalid mixed heritage must clear immediately'
  assert 'Kalus’aan' not in sh.locator('#description').input_value(), 'Old lineage must disappear from description'
  sh.locator('#species').select_option('Aza’raan')
  sh.locator('#heritage').select_option('Kalus’aan')
  sh.locator('#rr-appearance-form').select_option('Tideborn')
  assert not page.evaluate("() => window.RR_APPEARANCE_ENHANCE.validHeritage(String.fromCharCode(68,114,105,108,39,116,104,97,114),'Kalusogal')")
  print('PASS: only attested parentage determines mixed lineage, including documented subtypes')
  assert not page.evaluate("window.RR_APPEARANCE_ENHANCE.isEligibleTitle('Doctor')")
  assert not page.evaluate("window.RR_APPEARANCE_ENHANCE.isEligibleTitle('Professor')")
  assert not page.evaluate("window.RR_APPEARANCE_ENHANCE.isEligibleTitle('Your Majesty')")
  assert not page.evaluate("window.RR_APPEARANCE_ENHANCE.isEligibleTitle('Duke')")
  assert sh.locator('#background option[value="__enter_custom_choice__"]').count()==0
  assert page.evaluate("() => {try{window.RR_APPEARANCE_ENHANCE.validateCreator({fields:{species:'Aza’raan',heritage:'Kalusogal'}});return false;}catch{return true;}}")
  assert page.evaluate("() => {try{window.RR_APPEARANCE_ENHANCE.validateCreator({fields:{species:'Aza’raan',personalTitle:'Professor'}});return false;}catch{return true;}}")
  sh.locator('#characterName').fill('Savarai')
  sh.locator('#characterName').press('Tab')
  sh.locator('#originProvince').select_option('province-aelvanyr')
  sh.locator('#originSettlement').select_option('aelvanyr-drakesylva')
  sh.locator('#deity').select_option('marduthor')
  sh.locator('#characterClass').select_option('class-forge-architect-psionist')
  for name,n in [('engineering',2),('inquiry',1),('negotiation',1),('fieldcraft',1),('care',1)]:
   sh.locator(f'[data-skill-rank="{name}"]').select_option(str(n))
  page.locator('#forge-character').click()
  err=page.locator('#creation-error').inner_text()
  assert not err,err
  state=page.evaluate('window.RR_BRIDGE.state')
  assert state['character']['heritage']=='kalusaan'
  assert 'Tideborn' in state['character']['description']
  assert state['character']['sheetExtras']['appearanceForm']=='Tideborn'
  assert state['character']['sheetExtras']['campaign']=='Rise of Ruqorakai'
  assert state['character']['sheetExtras']['personalTitle']==''
  assert page.evaluate('window.RR_VALIDATION.check(window.RR_BRIDGE.state)') is None
  print('PASS: newly forged game state persists authored appearance and no illicit titles')
  page.locator('[data-tab="character"]').first.click()
  gs=page.frame_locator('#authored-sheet-frame')
  gs.locator('#characterName').wait_for(timeout=20000)
  page.wait_for_function('window.RR_ORIGINAL_SHEET.iframe?.contentDocument?.__rrAppearanceEnhanced',timeout=20000)
  assert gs.locator('#rr-appearance-form').input_value()=='Tideborn'
  assert gs.locator('#personalTitle').is_disabled()
  assert gs.locator('#campaign').is_disabled()
  print('PASS: full character sheet retains appearance controls and game titles stay read-only')
  page.screenshot(path='/mnt/data/ruq_pass11/Pass11_Game_Sheet_Desktop.png',full_page=False)
  mobile=browser.new_page(viewport={'width':390,'height':844});mobile.add_init_script(mod.STUB)
  mobile.on('pageerror',lambda e: errors.append('mobile '+str(e)))
  mobile.set_content(mod.inline_app(),wait_until='domcontentloaded')
  m=mod.create(mobile);mobile.wait_for_function('window.RR_ORIGINAL_SHEET.creatorIframe?.contentDocument?.__rrAppearanceEnhanced',timeout=20000)
  m.locator('#species').select_option('Kaluseban')
  assert m.locator('#rr-appearance-form option').count()>=7
  dims=mobile.evaluate('({outer:document.documentElement.scrollWidth,viewport:innerWidth})')
  assert dims['outer']<=dims['viewport'],dims
  assert not errors,repr(errors)
  mobile.screenshot(path='/mnt/data/ruq_pass11/Pass11_Creation_Mobile.png',full_page=False)
  print('PASS: mobile selection at 390px and no uncaught browser errors')
  browser.close()
if __name__=='__main__':main()

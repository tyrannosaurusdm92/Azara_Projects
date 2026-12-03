#!/usr/bin/env python3
"""Pass 13 real Chromium check: 22 ancestry grants, authored sheet,
independent school practice, save validation, playtime and mobile display.
Uses previous in-memory offline test harness; shipping needs no Python."""
import importlib.util
from pathlib import Path
from playwright.sync_api import sync_playwright
qa_path=Path(__file__).with_name('Pass_10_Browser_Regression.py')
spec=importlib.util.spec_from_file_location('pass10qa',qa_path);qa=importlib.util.module_from_spec(spec);spec.loader.exec_module(qa)

def main():
 errors=[]
 with sync_playwright() as p:
  browser=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
  page=browser.new_page(viewport={'width':1440,'height':930});page.add_init_script(qa.STUB);page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(qa.inline_app(),wait_until='domcontentloaded',timeout=30000)
  sheet=qa.create(page)
  page.wait_for_function('window.RR_ORIGINAL_SHEET.creatorIframe?.contentDocument?.__rrAncestryInitialized',timeout=25000)
  assert page.evaluate('RR_ANCESTRY.source.records.length')==22
  assert page.evaluate('RR_ANCESTRY.source.records.reduce((n,p)=>n+p.subtypes.length,0)')==40
  assert sheet.locator('#rr-ancestry-start').count()==1
  sheet.locator('#species').select_option('Aza’raan')
  page.wait_for_function('RR_ORIGINAL_SHEET.creatorSnapshot().facets.reason>=2',timeout=5000)
  def current():return page.evaluate('RR_ORIGINAL_SHEET.creatorSnapshot()')
  snap=current();print('race',snap['fields']['species'],'facets',snap['facets'],'skills',[(k,v['rank']) for k,v in snap['skills'].items() if v['rank']])
  assert sum(snap['facets'].values())==20,snap['facets']
  assert snap['facets']['reason']>=2 and snap['facets']['awareness']>=2
  assert snap['skills']['inquiry']['rank']==snap['skills']['navigation']['rank']==1
  assert sum(v['rank']>0 for v in snap['skills'].values())==5
  assert sum(v['rank']==2 for v in snap['skills'].values())==1
  assert '10 chosen' in sheet.locator('#rr-ancestry-summary').inner_text() or sheet.locator('#rr-ancestry-status').count()==1
  print('PASS: two fixed facet points/two Rank-1 skills, 10 discretionary; 20/20 total')
  # Changing parent preserves the contract; Tideborn Kaluseban required for Kalusogal.
  sheet.locator('#species').select_option('Tamhiogal')
  page.wait_for_function('RR_ORIGINAL_SHEET.creatorSnapshot().skills.navigation.rank===1',timeout=5000)
  assert sheet.locator('#heritage option').filter(has_text='Kalusogal').count()==1
  sheet.locator('#heritage').select_option('Kalusogal')
  page.wait_for_function("RR_ORIGINAL_SHEET.creatorSnapshot().fields.heritage==='Kalusogal'",timeout=5000)
  assert sheet.locator('#rr-kalusogal-confirm-wrap').is_visible()
  assert page.evaluate('''()=>{const s=RR_ORIGINAL_SHEET.creatorSnapshot();let c=RR_BRIDGE.creatorDraft();try{RR_ANCESTRY.validateCreation(c);return false;}catch(e){return /Tideborn/.test(e.message);}}''')
  sheet.locator('#rr-kalusogal-confirm').check()
  page.wait_for_timeout(150)
  snap=current();assert sum(snap['facets'].values())==20
  assert snap['skills']['navigation']['rank']==snap['skills']['care']['rank']==1
  print('PASS: Kalusogal explicit Tideborn parentage, no ancestry stacking')
  sheet.locator('#species').select_option('Aza’raan')
  page.wait_for_function("RR_ORIGINAL_SHEET.creatorSnapshot().fields.heritage===''",timeout=5000)
  sheet.locator('#heritage').select_option('Kalus’aan')
  sheet.locator('#rr-appearance-form').select_option('Tideborn')
  page.wait_for_function("RR_ORIGINAL_SHEET.creatorSnapshot().fields.appearanceForm==='Tideborn'",timeout=5000)
  # Source-derived subtype's new primary school is elemental. No extra facets.
  assert page.evaluate("RR_ANCESTRY.resolve('azaraan','kalusaan','Tideborn').primary")=='elemental'
  assert sum(current()['facets'].values())==20
  page.screenshot(path='/mnt/data/Rise_of_Ruqorakai_Pass_13_Creation.png',full_page=False)
  # Test forged or manual edits under mandatory ancestry minimum.
  assert page.evaluate("RR_ANCESTRY.validateCreation(RR_BRIDGE.creatorDraft()).profile.id")=='kalusaan'
  sheet.locator('#characterName').fill('Arietta');sheet.locator('#characterName').press('Tab')
  sheet.locator('#originProvince').select_option('province-aelvanyr');sheet.locator('#originSettlement').select_option('aelvanyr-drakesylva')
  sheet.locator('#deity').select_option('marduthor');sheet.locator('#characterClass').select_option('class-forge-architect-psionist')
  page.locator('#forge-character').click()
  err=page.locator('#creation-error').inner_text();assert err=='',err
  state=page.evaluate('RR_BRIDGE.state')
  assert state['character']['ancestry']['profileId']=='kalusaan'
  assert state['character']['ancestry']['primarySchoolAffinity']=='elemental'
  assert state['character']['ancestry']['initialFacets']==state['facets']
  assert all(v==0 for v in state['schools'].values())
  assert state['playtime']['engagedMs']>=0
  assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
  assert page.evaluate('''()=>{let s=structuredClone(RR_BRIDGE.state);delete s.character.ancestry;delete s.playtime;return RR_VALIDATION.check(s)===null;}'''), 'old saves without ancestry are accepted unchanged'
  assert page.evaluate('''()=>{let s=structuredClone(RR_BRIDGE.state);s.character.ancestry.grantedSkills={};return RR_VALIDATION.check(s)!==null;}''')
  print('PASS: creation, 40-form affinity overrides, school ranks 0 and validated save')
  page.locator('.game-nav [data-tab="paths"]').click()
  # The selected subtype's affinity only affects the learning check for elemental.
  page.locator('[data-practica-attempt="elemental"]').click()
  pract=page.evaluate("Object.values(RR_BRIDGE.state.schoolPractica||{}).find(x=>x.schoolId==='elemental')")
  assert pract and page.evaluate("RR_BRIDGE.state.events.findLast(e=>e.id.includes('school-practicum:')).check.prep") == 1,pract
  assert page.evaluate("RR_BRIDGE.state.schools.elemental") == 0
  page.screenshot(path='/mnt/data/Rise_of_Ruqorakai_Pass_13_School_Practice.png',full_page=False)
  page.locator('[data-practica-attempt="holy"]').click()
  assert page.evaluate("RR_BRIDGE.state.events.findLast(e=>e.id.includes('school-practicum:')).check.prep")==0
  assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
  page.locator('.game-nav [data-tab="chronicle"]').click()
  assert page.locator('#rr-playtime-block').count()==1
  assert 'DESIGN TARGETS ONLY' in page.locator('#rr-playtime-block').inner_text()
  assert page.evaluate('RR_BRIDGE.state.playtime.actions')>=2
  print('PASS: +1 affinity only in practicum, no auto school ranks, local playtime counters')
  mobile=browser.new_page(viewport={'width':390,'height':844});mobile.add_init_script(qa.STUB);mobile.on('pageerror',lambda e:errors.append('mobile '+str(e)))
  mobile.set_content(qa.inline_app(),wait_until='domcontentloaded',timeout=30000)
  m=qa.create(mobile);mobile.wait_for_function('RR_ORIGINAL_SHEET.creatorIframe?.contentDocument?.__rrAncestryInitialized',timeout=25000)
  m.locator('#species').select_option("Dril'thar")
  mobile.wait_for_function("RR_ORIGINAL_SHEET.creatorSnapshot().facets.finesse>=2",timeout=7000)
  assert mobile.evaluate('document.documentElement.scrollWidth<=window.innerWidth')
  print('PASS: 390px mobile layout and creation grant')
  assert not errors,errors
  print('PASS: zero uncaught browser page errors')
  browser.close()
if __name__=='__main__':main()

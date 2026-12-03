#!/usr/bin/env python3
import importlib.util
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
spec=importlib.util.spec_from_file_location('base',Path(__file__).with_name('Pass_10_Browser_Regression.py'))
base=importlib.util.module_from_spec(spec);spec.loader.exec_module(base)

def main():
 with sync_playwright() as p:
  browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
  page=browser.new_page(viewport={'width':1280,'height':840});page.add_init_script(base.STUB)
  errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(base.inline_app(),wait_until='domcontentloaded',timeout=120000)
  fixture='''()=>{const D=RR_DATA,R=RR_RULES,site=D.sheet_world.settlements[0],p=D.class_paths.records[0];let f=Object.fromEntries(D.attributes.facets.map(x=>[x.id,6]));let sk=Object.fromEntries(D.skills.records.map(x=>[x.id,4]));let blade=D.weapons.records.find(x=>x.category==='shortsword');let s=R.create({name:'Tactics Regression',speciesId:'azaraan',provinceId:site.provinceId,settlementId:site.id,classId:p.classId,pathId:p.id,facets:f,skills:sk,weaponId:blade.id,axes:Object.fromEntries(D.alignment_scoring.axes.map(x=>[x,1500]))});s.character.sheetExtras={diceCollection:'moonspire'};let shield=D.armor.records.find(x=>x.slot==='shield');s.inventory.push({instanceId:'p20-shield',catalogId:shield.id,name:shield.name,category:'armor',qty:1,mass:shield.mass,equipped:false});RR_EQUIPMENT.equip(s,'p20-shield');s.location.zone='hall';const foe=D.creatures.records.find(x=>x.id==='creature-latchroot-colony');s.battle={instanceId:'pass20-tech',encounterId:null,originZone:'hall',creatureId:foe.id,hp:foe.vitality,beat:0,intent:'press into cover',last:null,positionBand:'near'};s.deck={number:0,cursor:0,scene:'regression',revision:0,order:[2,1,1,1,0,0,0,-1,-1,-1,-2,-2]};RR_BRIDGE.restoreCampaign(s);RR_BRIDGE.showTab('explore');}'''
  page.evaluate(fixture)
  assert page.evaluate('RR_COMBAT.available(RR_BRIDGE.state,RR_BRIDGE.state.battle,"tech-cover").allowed')
  page.evaluate("RR_BRIDGE.action('battle:tech:tech-cover')")
  assert page.evaluate('RR_BRIDGE.state.battle.coverAbsorb')==1
  assert page.evaluate('RR_BRIDGE.state.battle.coverReadyBeat')==1
  assert page.evaluate('RR_BRIDGE.state.diceHistory.length')==2
  assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
  assert page.evaluate('RR_BRIDGE.state.character.sheetExtras.diceCollection')=='moonspire'
  assert page.locator('#dice-reliquary-dialog').evaluate('(x)=>x.open')
  assert page.evaluate('RR_COMBAT.available(RR_BRIDGE.state,RR_BRIDGE.state.battle,"tech-return-cut").allowed')
  hp_before=page.evaluate('RR_BRIDGE.state.battle.hp')
  page.evaluate("RR_BRIDGE.action('battle:tech:tech-return-cut')")
  assert page.evaluate('RR_BRIDGE.state.battle?.hp ?? 0')<hp_before,'Return Cut must apply its source-backed impact once'
  assert page.evaluate('RR_BRIDGE.state.events.some(e=>String(e.text).includes("Return Cut"))')
  assert page.evaluate('RR_BRIDGE.state.diceHistory.length')==4
  assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
  assert page.evaluate('''()=>{let t=structuredClone(RR_BRIDGE.state);t.battle.coverAbsorb=7;return !!RR_VALIDATION.check(t)}'''),'forged cover buffer accepted'
  assert page.evaluate('''()=>{let t=structuredClone(RR_BRIDGE.state);t.battle.foeRestraint={severity:3,remainingBeats:99,source:'fake'};return !!RR_VALIDATION.check(t)}'''),'forged foe restraint accepted'
  page.evaluate(fixture)
  before=page.evaluate('RR_BRIDGE.state.battle.hp')
  page.evaluate("RR_BRIDGE.action('battle:tech:tech-hold-fast')")
  assert page.evaluate('RR_BRIDGE.state.battle.hp')==before,'grapple cannot duplicate weapon impact'
  assert page.evaluate('RR_BRIDGE.state.battle.foeRestraint.severity')==1
  assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
  page.evaluate(fixture)
  page.evaluate("RR_BRIDGE.action('battle:tech:tech-low-slip')")
  assert page.evaluate('RR_BRIDGE.state.battle.positionBand')=='reach'
  assert page.evaluate('RR_BRIDGE.state.events.some(e=>String(e.text).includes("Low Slip"))')
  assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
  page.evaluate(fixture)
  page.evaluate("RR_BRIDGE.action('battle:tech:tech-false-opening')")
  assert page.evaluate('RR_BRIDGE.state.events.some(e=>String(e.text).includes("False Opening"))')
  assert page.evaluate('RR_BRIDGE.state.diceHistory.length')==2
  page.evaluate(fixture)
  page.evaluate("RR_BRIDGE.action('battle:tech:tech-withdraw-under-cover')")
  assert page.evaluate('RR_BRIDGE.state.battle.positionBand')=='reach'
  assert page.evaluate('RR_BRIDGE.state.diceHistory.length')==2
  page.evaluate('''()=>{const D=RR_DATA,R=RR_RULES,site=D.sheet_world.settlements[0],p=D.class_paths.records[0],f=Object.fromEntries(D.attributes.facets.map(x=>[x.id,6])),skills=Object.fromEntries(D.skills.records.map(x=>[x.id,2]));let s=R.create({name:'Dispel Test',speciesId:'azaraan',provinceId:site.provinceId,settlementId:site.id,classId:p.classId,pathId:p.id,facets:f,skills,axes:Object.fromEntries(D.alignment_scoring.axes.map(x=>[x,1500]))});s.character.sheetExtras={diceCollection:'moonspire'};s.location.zone='gate';s.schools.arcane=4;s.deck={number:0,cursor:0,scene:'dispel',revision:0,order:[2,1,1,1,0,0,0,-1,-1,-1,-2,-2]};RR_BRIDGE.restoreCampaign(s);RR_BRIDGE.showTab('explore');}''')
  assert page.evaluate('RR_MAGIC.dispelPreview(RR_BRIDGE.state,"arcane").allowed')
  before_aether=page.evaluate('RR_BRIDGE.state.resources.aether')
  page.evaluate("RR_BRIDGE.action('dispel:gate:arcane')")
  assert page.evaluate('RR_BRIDGE.state.resources.aether')==before_aether-2
  assert page.evaluate('RR_BRIDGE.state.flags["dispel:survey-gate"].success')
  assert page.evaluate('RR_BRIDGE.state.clues.watcher_isolator') is not None
  assert page.evaluate('RR_BRIDGE.state.diceHistory.length')==1
  assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
  page.evaluate("RR_BRIDGE.action('dispel:gate:arcane')")
  assert page.evaluate('RR_BRIDGE.state.diceHistory.length')==1,'one post-application Dispel check only'
  assert not errors,errors
  print('PASS Pass20 main game: source Cover→Return Cut, grapple no doubled damage, Low Slip, False Opening, protected withdrawal, separate Current draws, equipped Moonspire, valid saves')
  page2=browser.new_page(viewport={'width':390,'height':840});errs=[];page2.on('pageerror',lambda e:errs.append(str(e)))
  page2.set_content((ROOT/'assets/code/locations/aelvanyr.html').read_text(),wait_until='domcontentloaded',timeout=120000)
  page2.wait_for_selector('#rr-techniques-pass20',timeout=60000)
  page2.wait_for_timeout(400)
  assert page2.locator('#rr20-tech option').count()==10
  assert page2.evaluate('document.documentElement.scrollWidth<=window.innerWidth+2'),'province mobile horizontal overflow'
  if page2.locator('#rr20-site option').count()>0:
   assert page2.locator('#rr20-attempt').is_enabled()
   page2.locator('#rr20-attempt').click()
   assert page2.locator('#rr20-attempt').is_disabled()
   assert 'Study journal: 1' in page2.locator('#rr20-results').inner_text()
  assert not errs,errs
  print('PASS Pass20 province: 10 source-indexed martial assessments, one-attempt journal, indexed venue, mobile width, no uncaught errors')
  browser.close()
if __name__=='__main__':main()

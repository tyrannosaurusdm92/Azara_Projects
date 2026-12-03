#!/usr/bin/env python3
from pathlib import Path
import importlib.util
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
spec=importlib.util.spec_from_file_location('base',Path(__file__).with_name('Pass_10_Browser_Regression.py'));base=importlib.util.module_from_spec(spec);spec.loader.exec_module(base)
SEED="""(biome)=>{const D=RR_DATA,R=RR_RULES,site=D.sheet_world.settlements.find(x=>RR_BIOMES.get(x.id)?.biome===biome),p=D.class_paths.records[0],facets=Object.fromEntries(D.attributes.facets.map(x=>[x.id,6])),skills=Object.fromEntries(D.skills.records.map(x=>[x.id,5]));const s=R.create({name:'Pass 25',speciesId:'azaraan',provinceId:site.provinceId,settlementId:site.id,classId:p.classId,pathId:p.id,facets,skills,weaponId:D.weapons.records[0].id,axes:Object.fromEntries(D.alignment_scoring.axes.map(x=>[x,1500]))});s.character.sheetExtras={diceCollection:'moonspire'};s.schools.nature=16;s.schools.elemental=16;s.spells=['spell-rootbridge','spell-stonewake-route','spell-adapt-pressure-sheath'];s.deck={number:0,cursor:0,scene:'p25',revision:0,order:[2,1,1,1,0,0,0,-1,-1,-1,-2,-2]};RR_BRIDGE.restoreCampaign(s);return site.id;}"""
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage']);page=browser.new_page(viewport={'width':1280,'height':850});page.add_init_script(base.STUB);errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_content(base.inline_app(),wait_until='domcontentloaded',timeout=120000)
 ev=page.evaluate;site=ev(SEED,'Forest');assert ev('RR_VALIDATION.check(RR_BRIDGE.state)') is None
 survey='(id)=>RR_FIELDPLAY.perform({siteId:id,kind:"site",targetId:id,method:"survey"})';hazard=survey.replace('"survey"','"save"')
 assert ev('(id)=>!!RR_CROSSING.preview(RR_BRIDGE.state,id,"spell-rootbridge")',site);assert ev(survey,site)
 ev("RR_BRIDGE.showTab('classical')");assert page.locator('#rr-crossing-magic').count()==1
 assert ev('(id)=>RR_CROSSING.preview(RR_BRIDGE.state,id,"spell-rootbridge")===null',site);assert ev('(id)=>!!RR_CROSSING.preview(RR_BRIDGE.state,id,"spell-stonewake-route")',site)
 before=ev('RR_BRIDGE.state.resources.aether');c=ev('RR_BRIDGE.state.deck.cursor');assert ev('(id)=>RR_CROSSING.cast(id,"spell-rootbridge")',site);assert ev('RR_BRIDGE.state.resources.aether')==before-2;assert ev('RR_BRIDGE.state.deck.cursor')==c+1
 assert ev('(id)=>!!RR_CROSSING.active(RR_BRIDGE.state,id)',site);assert not ev('(id)=>RR_CROSSING.cast(id,"spell-rootbridge")',site)
 assert ev('(id)=>{const s=structuredClone(RR_BRIDGE.state);s.transportHistory.push({});return RR_CROSSING.active(s,id)===null}',site)
 assert ev(hazard,site);assert ev('(id)=>RR_BRIDGE.state.crossingCasts[id].consumed',site);assert ev('(id)=>RR_BRIDGE.state.provincialFieldwork[`${id}::site::${id}::save`].crossingSpell',site)=='spell-rootbridge'
 assert ev('RR_VALIDATION.check(RR_BRIDGE.state)') is None;assert ev('(id)=>{const s=structuredClone(RR_BRIDGE.state);s.crossingCasts[id].margin+=1;return !!RR_VALIDATION.check(s)}',site);assert ev('RR_BRIDGE.state.character.sheetExtras.diceCollection')=='moonspire'
 ev('()=>RR_BRIDGE.restoreCampaign(JSON.parse(JSON.stringify(RR_BRIDGE.state)))');assert ev('(id)=>RR_BRIDGE.state.crossingCasts[id].consumed',site);assert ev('RR_BRIDGE.state.character.sheetExtras.diceCollection')=='moonspire'
 print('PASS: campaign survey -> Rootbridge -> hazard, one Current per action, terrain gate, expiration, no reroll, save validation, dice preserved',flush=True)
 site=ev(SEED,'Wetland');assert ev(survey,site);assert ev('(id)=>RR_CROSSING.cast(id,"spell-adapt-pressure-sheath")',site)
 ev('()=>{const s=RR_BRIDGE.state;s.facets.resolve=1;s.skills.warding=0;s.resources.exposure=2;s.deck.cursor=11;}');assert ev(hazard,site);assert ev('(id)=>!RR_BRIDGE.state.provincialFieldwork[`${id}::site::${id}::save`].success',site);assert ev('RR_BRIDGE.state.resources.exposure')==2;assert ev('RR_VALIDATION.check(RR_BRIDGE.state)') is None
 print('PASS: wetland Pressure-Sheath prevents one failure Exposure',flush=True)
 site=ev(SEED,'Wetland');assert ev(survey,site);assert ev('(id)=>RR_CROSSING.cast(id,"spell-stonewake-route")',site);assert ev('(id)=>RR_CROSSING.active(RR_BRIDGE.state,id).mode',site)=='prep';ev("RR_BRIDGE.action('zone:forest');RR_BRIDGE.action('zone:market')");assert ev('(id)=>RR_CROSSING.active(RR_BRIDGE.state,id)===null',site);assert ev('RR_VALIDATION.check(RR_BRIDGE.state)') is None
 print('PASS: Stonewake wetland cast expires on leaving the scene, even after returning',flush=True)
 ev(SEED,'Forest');ev("RR_BRIDGE.state.location.zone='cave';RR_BRIDGE.state.flags['attempt:crystal']=true");assert ev('RR_MAGIC.fieldPreview(RR_BRIDGE.state,RR_DATA.spells.records.find(x=>x.id==="spell-stonewake-route"),RR_RULES).allowed');ev("RR_BRIDGE.action('magic:scene:spell-stonewake-route')");assert ev('RR_BRIDGE.state.flags.fieldPrep.spellId')=='spell-stonewake-route';assert ev('RR_VALIDATION.check(RR_BRIDGE.state)') is None
 print('PASS: expedition Stonewake Route sets stream preparation',flush=True);assert not errors,errors
 prov=browser.new_page(viewport={'width':390,'height':844});prov.add_init_script(base.STUB);prov.set_content((ROOT/'assets/code/locations/aelvanyr.html').read_text(),wait_until='domcontentloaded',timeout=120000);prov.wait_for_function('document.querySelectorAll("#rr25-site option").length>0',timeout=120000);assert prov.locator('#rr25-survey').is_enabled();prov.locator('#rr25-survey').click();assert not prov.locator('#rr25-survey').is_enabled();assert prov.locator('#rr25-save').is_enabled()
 if prov.locator('#rr25-cast').is_enabled():prov.locator('#rr25-cast').click();assert not prov.locator('#rr25-cast').is_enabled()
 prov.locator('#rr25-save').click();assert not prov.locator('#rr25-save').is_enabled();assert prov.evaluate('Object.values(RR_PROVINCE_CROSSING25.records())[0].hazard!==undefined');print('PASS: decoded Aelvanyr mobile survey/hazard practice',flush=True);browser.close()

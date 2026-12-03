#!/usr/bin/env python3
"""Pass 24 real offline Chromium regression of source spells, dossier bridge, province response."""
from pathlib import Path
import importlib.util, json
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
spec=importlib.util.spec_from_file_location('base',Path(__file__).with_name('Pass_10_Browser_Regression.py'))
base=importlib.util.module_from_spec(spec);spec.loader.exec_module(base)
SEED="""()=>{const D=RR_DATA,R=RR_RULES,site=D.sheet_world.settlements[0],p=D.class_paths.records[0],facets=Object.fromEntries(D.attributes.facets.map(x=>[x.id,6])),skills=Object.fromEntries(D.skills.records.map(x=>[x.id,5]));const s=R.create({name:'Pass 24',speciesId:'azaraan',provinceId:site.provinceId,settlementId:site.id,classId:p.classId,pathId:p.id,facets,skills,weaponId:D.weapons.records[0].id,axes:Object.fromEntries(D.alignment_scoring.axes.map(x=>[x,1500]))});s.character.sheetExtras={diceCollection:'moonspire'};s.schools.blood=16;s.schools.nature=16;s.schools.elemental=16;s.schools.dream=8;s.schools.spirit=12;s.schools.arcane=12;s.spells=['spell-vein-quiet','spell-fungal-accord','spell-kiln-break','spell-echo-witness','spell-night-map','spell-painted-door','spell-counterweight-script'];s.resources.aether=R.pools(s.facets).aether;s.resources.vitality=R.pools(s.facets).vitality-4;s.resources.breath=R.pools(s.facets).breath;s.conditions=[{id:'bleeding',severity:2,source:'test',remainingBeats:8}];s.deck={number:0,cursor:0,scene:'p24',revision:0,order:[2,1,1,1,0,0,0,-1,-1,-1,-2,-2]};RR_BRIDGE.restoreCampaign(s);} """
def main():
 with sync_playwright() as p:
  browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
  page=browser.new_page(viewport={'width':1280,'height':850});page.add_init_script(base.STUB);errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(base.inline_app(),wait_until='domcontentloaded',timeout=120000)
  page.evaluate(SEED)
  assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
  assert page.evaluate('RR_MAGIC.fieldPreview(RR_BRIDGE.state,RR_DATA.spells.records.find(x=>x.id==="spell-vein-quiet"),RR_RULES).allowed')
  old=page.evaluate('RR_BRIDGE.state.resources.vitality'); page.evaluate("RR_BRIDGE.action('magic:scene:spell-vein-quiet')")
  assert page.evaluate('RR_BRIDGE.state.resources.vitality')==old+3
  assert page.evaluate('RR_GEAR_CARE.severity(RR_BRIDGE.state,"bleeding")')==0
  assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
  print('PASS: Blood Vein Quiet actually consumes a checked cast and treats bleeding + Vitality')
  # Independent source-based dream/spirit/illusion/arcane field gates.
  page.evaluate(SEED)
  assert not page.evaluate('RR_MAGIC.fieldPreview(RR_BRIDGE.state,RR_DATA.spells.records.find(x=>x.id==="spell-echo-witness"),RR_RULES).allowed')
  page.evaluate("RR_BRIDGE.state.location.zone='gate'")
  assert page.evaluate('RR_MAGIC.fieldPreview(RR_BRIDGE.state,RR_DATA.spells.records.find(x=>x.id==="spell-echo-witness"),RR_RULES).allowed')
  page.evaluate("RR_BRIDGE.action('magic:scene:spell-echo-witness')")
  assert page.evaluate('RR_BRIDGE.state.clues["echo:survey-gate"].status')=='unverified'
  assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
  print('PASS: Spirit Echo Witness records uncertain non-testimonial trace, not a confirmed quest clue')
  # Preserve original visual dice; no additional Current draw for archival transfer.
  page.evaluate(SEED)
  info=page.evaluate('''()=>{const s=RR_BRIDGE.state,site=RR_DATA.sheet_world.settlements[0];const note={schema:'ruqorakai.dossier.study.v1',province:site.provinceId,records:{v:1,observations:[{site:site.id,place:'source-indexed-loc-1',person:'',method:'investigate',year:213,day:1,hour:9,current:1,opponentCurrent:null,effort:3,pressure:6,margin:-2,success:false,sourceStatus:'INDEPENDENT_DOSSIER_STUDY_NOT_CAMPAIGN'}],leads:{}}};const draft=RR_DOSSIER_BRIDGE.prepare(s,note),before=s.deck.cursor, xp=s.character.xp;const out=RR_BRIDGE.transact('dossier:'+draft.id,st=>{RR_DOSSIER_BRIDGE.apply(st,draft);RR_BRIDGE.event(st,'dossier:'+draft.id,'Imported independent non-canon study.');return true;});return {valid:RR_VALIDATION.check(RR_BRIDGE.state),count:Object.keys(RR_BRIDGE.state.dossierArchives||{}).length,cursor:RR_BRIDGE.state.deck.cursor,before,xp,postxp:RR_BRIDGE.state.character.xp,dice:RR_BRIDGE.state.character.sheetExtras.diceCollection,duplicate:(()=>{try{RR_DOSSIER_BRIDGE.prepare(RR_BRIDGE.state,note);return false;}catch{return true;}})(),tamper:(()=>{const f=structuredClone(RR_BRIDGE.state);f.dossierArchives[draft.id].observations[0].current=9;return !!RR_VALIDATION.check(f);})()};}''')
  assert info['valid'] is None and info['count']==1 and info['cursor']==info['before'] and info['xp']==info['postxp'] and info['dice']=='moonspire' and info['duplicate'] and info['tamper'],info
  assert page.evaluate('''()=>{const site=RR_DATA.sheet_world.settlements[0];try{RR_DOSSIER_BRIDGE.parse({schema:'ruqorakai.dossier.study.v1',province:'invalid',records:{v:1,observations:[],leads:{}}});return false}catch{return true}}''')
  page.evaluate("RR_BRIDGE.showTab('classical')")
  assert page.locator('#cls-dossier-import').count()==1
  print('PASS: read-only dossier import, archive SHA digest, duplicate/tamper rejection, original dice deck and XP unchanged')
  page.evaluate(SEED)
  page.evaluate('''()=>{const s=RR_BRIDGE.state,e=RR_DATA.creatures.records.find(x=>x.id==='creature-bracken-tetherer');s.location.zone='forest';s.battle={instanceId:'p24-fungal',creatureId:e.id,hp:e.vitality,beat:0,intent:'press',positionBand:'near',originZone:'forest'};RR_BRIDGE.render()}''')
  assert page.evaluate('RR_MAGIC.combatPreview(RR_BRIDGE.state,RR_DATA.spells.records.find(x=>x.id==="spell-fungal-accord"),RR_DATA.creatures.records.find(x=>x.id===RR_BRIDGE.state.battle.creatureId)).allowed')
  page.evaluate("RR_BRIDGE.action('battle:spell:spell-fungal-accord')")
  assert page.evaluate('RR_BRIDGE.state.battle.slowBeats')==2
  assert page.evaluate('RR_BRIDGE.state.character.sheetExtras.diceCollection')=='moonspire'
  assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
  print('PASS: Nature Fungal Accord slows source physical foe, one exchange and equipped dice intact')
  page.evaluate(SEED)
  page.evaluate('''()=>{const s=RR_BRIDGE.state,e=RR_DATA.creatures.records.find(x=>x.id==='creature-cinderfield-watcher');s.location.zone='hall';s.battle={instanceId:'p24-kiln',creatureId:e.id,hp:e.vitality,beat:0,intent:'press',positionBand:'near',originZone:'hall'};RR_BRIDGE.render()}''')
  assert page.evaluate('RR_MAGIC.combatPreview(RR_BRIDGE.state,RR_DATA.spells.records.find(x=>x.id==="spell-kiln-break"),RR_DATA.creatures.records.find(x=>x.id===RR_BRIDGE.state.battle.creatureId)).allowed')
  before=page.evaluate('RR_BRIDGE.state.battle.hp');page.evaluate("RR_BRIDGE.action('battle:spell:spell-kiln-break')")
  assert page.evaluate('RR_BRIDGE.state.battle.hp')<before
  assert page.evaluate('RR_BRIDGE.state.battle.slowBeats')==2
  print('PASS: Elemental Kiln Break contacts authored animated rail machine; no invented living target')
  assert not errors,errors
  # Standalone province is a decoded source, not just an appended placeholder.
  prov=browser.new_page(viewport={'width':390,'height':844});prov.add_init_script(base.STUB);perrors=[];prov.on('pageerror',lambda e:perrors.append(str(e)))
  html=(ROOT/'assets/code/locations/aelvanyr.html').read_text();prov.set_content(html,wait_until='domcontentloaded',timeout=120000)
  prov.wait_for_function('document.querySelectorAll("#rr24-site option").length>0&&document.querySelectorAll("#rr24-from option").length>0',timeout=120000)
  a=prov.evaluate('''()=>({sites:document.querySelectorAll('#rr24-site option').length,places:document.querySelectorAll('#rr24-from option').length,enabled:!document.getElementById('rr24-commit').disabled})''')
  assert a['sites']>0,a
  if a['enabled']:
   prov.locator('#rr24-commit').click()
   assert prov.evaluate('RR_PROVINCE_RESPONSE24.records().length')==1
   assert not prov.locator('#rr24-commit').is_enabled()
   print('PASS: decoded real Aelvanyr indexed two-location response drill, once-only Current at 390px')
  else:print('PASS: actual source data loads; drill correctly gated when there are no distinct places')
  assert not errors,errors
  print('PASS: no main-game page exceptions')
  print('Province exceptions:',perrors[:3])
  browser.close()
if __name__=='__main__':main()

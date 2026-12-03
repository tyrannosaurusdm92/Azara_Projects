#!/usr/bin/env python3
"""Stdlib-only structural regression for Rise of Ruqorakai 2026-11-21 full expansion."""
import json,math,re,collections,hashlib
from pathlib import Path
R=Path(__file__).resolve().parents[1]
DB=R/'references/data'
def get(n):return json.loads((DB/(n+'.json')).read_text(encoding='utf8'))
def ids(records):
 keys=[x['id'] for x in records];assert len(keys)==len(set(keys)), 'duplicate stable IDs';return set(keys)
files=list(R.rglob('*.json'))
for file in files: json.loads(file.read_text(encoding='utf-8-sig'))
assert len(files)>=50
p=get('psionic_abilities')['records'];assert len(p)==79; ids(p)
assert collections.Counter(x['discipline'] for x in p)=={'telekinetic':26,'telepathic':26,'psionic':27}
for x in p:
 assert x['requiredDisciplineRank'] in (0,4,8,12,16) and 1<=x['focusCost']<=5
 assert all(x.get(q) for q in ('areaOfEffect','resistance','countermeasure','limitations','duration','explorationUse','decisiveMargin6Plus','failurePolicy','areaResolution'))
sp=get('spells')['records'];assert len(sp)==123; allsp=ids(sp)
assert len(get('magic_schools')['schools'])==11
assert {x['schoolId'] for x in sp}<={s['id'] for s in get('magic_schools')['schools']}
forms=get('shapeshift_forms')['records'];assert len(forms)==35; ids(forms)
creatures=get('creature_registry')['records'];assert len(creatures)==372; crid=ids(creatures)
for x in forms:
 assert x['spellId'] in allsp and x['canonicalCreatureId'] in crid
 spell=next(s for s in sp if s['id']==x['spellId'])
 assert spell['schoolId']=='nature' and spell.get('formContract',{}).get('creatureId')==x['canonicalCreatureId']
 assert spell.get('signatureLimitedEffect') and x.get('playerCombatRole')
rp=get('racial_starting_profiles')['records'];assert len(rp)==22; ids(rp)
ra=get('racial_abilities');innate=ra['records'];assert len(innate)==106; rai=ids(innate)
base=ra['subtypeExpressions']; assert len(base)==40; bid=ids(base)
assert len([x for x in innate if x['kind']=='heritageSignature'])==22
assert len([x for x in innate if x['kind']=='lineagePracticedActive'])==40
count=0
for x in rp:
 assert len(x['innateAbilityIds'])==3 and set(x['innateAbilityIds'])<=rai
 for sub in x['subtypes']:
  assert sub['bloodlineAbilityId'] in bid and sub['practicedAbilityId'] in rai
  y=next(z for z in innate if z['id']==sub['practicedAbilityId'])
  assert y['raceId']==x['id'] and y['subtype']==sub['name'];count+=1
assert count==40
az=next(x for x in rp if x['id']=='azaraan');assert az['innateAbilityIds']
assert 'Uxrowo' in next(x for x in innate if x['id']=='race-azaraan-passive')['name']
assert 'underwater' in next(x for x in innate if x['id']=='race-dril-thar-passive')['effect']
assert 'shift' in next(x for x in innate if x['id']=='race-deorbasun-passive')['effect'].lower()
weapons=get('weapons')['records'];assert len(weapons)==57;ids(weapons)
th=[x for x in weapons if x.get('powered')];assert len(th)==9
for x in th:
 y=x['powered'];assert y['fuelSourceId']=='resource-totoafi'
 assert y['couplerId']=='resource-azaraan-periodic-table-elements-dothwebia'
 assert y['separatedCellChambers'] and y['standardCostCU']<=y['capacityCU']
 assert len(y['modeRecords'])>=2
 for mode in y['modeRecords']:
  assert 0<=mode['costCU']<=y['capacityCU']
  if mode['costCU']==0:assert y['unpoweredAllowed'] or mode['id'] not in ('powered','arc')
assert len(get('techniques')['records'])==40
assert len(get('skill_mastery_paths')['records'])==80
assert len(get('archery_ammunition')['records'])==12
assert len(get('potions')['records'])==38
assert len(get('resources')['records'])==253
res={x['id'] for x in get('resources')['records']};assert 'resource-totoafi' in res and 'resource-azaraan-periodic-table-elements-dothwebia' in res
for po in get('potions')['records']:
 assert set(po['ingredients'])<={x['id'] for x in get('ingredients')['records']}
cu=get('currency');den=cu['denominations'];assert len(den)==6
assert [x['name'] for x in den]==['Tzorbania','Eucolonia','Gargetia','Veneirosa','Isilvora','Mahovia']
assert [x['emoji'] for x in den]==['🟠','🟤','⚪','🟢','🟡','🔷']
assert [int(x['valueInTzorbania']) for x in den]==[1,10,100,1000,10000,100000]
def breakdown(v):
 v=int(v);assert v>=0
 return [(v//10**i)%10 if i<5 else v//100000 for i in range(6)]
for n in [0,9,10,99,100,99999,100000,123456,10**50]:
 d=breakdown(n);assert sum(a*10**i for i,a in enumerate(d))==n
 assert all(x<=9 for x in d[:5])
assert breakdown(123456)==[6,5,4,3,2,1]
assert breakdown(10**50)[5]==10**45
engine=get('totoafi_power_system')
assert engine['canonicalLaw']['allPoweredEnginesUseTotoafi']
assert engine['canonicalLaw']['allThundercoilsUseTotoafi']
assert engine['canonicalLaw']['fuelSourceId'] in res
calc=.05*1_000_000*.9*.95*.75*.85*.7
assert math.isclose(calc,engine['qualityWorkedExample']['deliveredEnergy_Jeq'],abs_tol=.00001)
assert math.floor(calc/2000)==9
hauler=720/(20*.9*.95*.75*.85*.70)
ship=14400/(100*.9*.95*.75*.85)
assert math.isclose(hauler,94.35,abs_tol=.01)
assert math.isclose(ship,264.19,abs_tol=.01)
assert math.isclose(hauler*1.25,117.94,abs_tol=.01)
assert math.isclose(ship*1.25,330.24,abs_tol=.01)
trans=get('transport_power_and_routes');assert len(trans['models'])==8
assert all(x['energySourceId']=='resource-totoafi' for x in trans['models'])
assert len(get('campaign_content_depth_blueprints')['questBlueprints'])==24
assert len(get('npc_memory_and_society')['eventTypes'])==29
assert get('relationships_and_families')['safety']['allRomanticPartnersMustBeAdults']
assert get('relationships_and_families')['relationshipModel']['noConsentOnSkillCheck']
assert get('projected_playtime_targets')['mainStoryHours']==[15,40]
assert get('projected_playtime_targets')['mainPlusFactionsAndSideQuestsHours']==[50,120]
assert get('projected_playtime_targets')['singlePlaythroughCompletionistHours']==[200,275]
for p in (R/'guides').rglob('*.md'):
 text=p.read_text(encoding='utf8')
 # Only check new successor links and main guide index; preexisting source historical links may have migrated paths.
 if p.name=='README_INDEX.md' or 'integrated successor' in text:
  for target in re.findall(r'\]\(([^)]+\.md)\)',text):
   if not (p.parent/target).resolve().exists():
    raise AssertionError(f'broken current guide link {p}: {target}')
print(json.dumps({'status':'PASS','jsonFiles':len(files),'psionics':79,'spells':123,'shapeshifts':35,'ancestryAbilities':106,'raceProfiles':22,'bloodlines':40,'weapons':57,'Thundercoils':9,'skillMasteries':80,'potions':38,'transportModels':8,'coinDenominations':6,'questBlueprints':24,'creatureIDs':372},indent=2))

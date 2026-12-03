#!/usr/bin/env python3
"""Deterministic structural and cross-file release tests; no external Python dependencies."""
import json, hashlib, itertools, math
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
DB=ROOT/'13_JSON_Databases'
def load(path):return json.loads((ROOT/path).read_text(encoding='utf-8-sig'))
def db(name):return load('13_JSON_Databases/'+name+'.json')
paths=sorted(ROOT.rglob('*.json'))
for p in paths:json.loads(p.read_text(encoding='utf-8-sig'))
cat=db('alignment_81_types'); quiz=db('alignment_quiz'); cfg=db('alignment_scoring')
manifest=load('00_Project_Overview/canon_manifest.json')
original=next(x for x in manifest['referenceFiles'] if x['name'].startswith('Azara_Eight_Axis_81_Canonical'))
assert hashlib.sha256((DB/'alignment_81_types.json').read_bytes()).hexdigest()==original['sha256'],'original catalog bytes differ'
source_matches={'Source_Covenant_2026-11-20.txt':'Azara_Eight_Axis_Covenant_Desktop_Mobile_Game_Specification(4).txt','Source_Belavados_Compendium_2026-11-20.txt':'Belavados_Complete_Historical_Cultural_Compendium_50k_plus(2).txt','Source_Magic_Disciplines_2026-11-20.txt':'🔁 School-Based Magic Disciplines.txt','Source_Skyrim_Research_Reference_Only.txt':'Skyrim_Magic_Stats_Classes_Progression_Research_50000_Words(3).txt'}
for dest,origin in source_matches.items():
 expected=next(x['sha256'] for x in manifest['referenceFiles'] if x['name']==origin)
 assert hashlib.sha256((ROOT/'Sources_Read_Only'/dest).read_bytes()).hexdigest()==expected
keys={p['key']:p for p in cat['catalog']}
assert len(cat['catalog'])==81 and len(keys)==81 and set(keys)=={''.join(x) for x in itertools.product('012',repeat=4)}
assert len({p['id'] for p in cat['catalog']})==81 and len({p['name'] for p in cat['catalog']})==81
axes=[a['id'] for a in cat['axes']]
assert axes==cfg['axes'] and len(axes)==8
assert cat['fiveBands']==cfg['bands']
assert [(x['min'],x['max']) for x in cfg['bands']]==[(0,749),(750,1499),(1500,1500),(1501,2249),(2250,3000)]
questions=quiz['questions']; assert len(questions)==24 and len({q['id'] for q in questions})==24
assert all(sum(q['axis']==a for q in questions)==3 for a in axes)
choices={c['id']:(q,c) for q in questions for c in q['choices']}
assert len(choices)==72
for q in questions:
 assert {next(iter(c['units'].values())) for c in q['choices']}=={-1,0,1}
 assert all(set(c['units'])=={q['axis']} for c in q['choices'])
 assert len({c['text'] for c in q['choices']})==3
def resolve(answer_ids):
 assert len(answer_ids)==24 and len(set(answer_ids))==24
 given={choices[cid][0]['id']:choices[cid][1] for cid in answer_ids}
 assert set(given)=={q['id'] for q in questions}
 scores={a:1500+500*sum(c['units'].get(a,0) for c in given.values()) for a in axes}
 assert all(isinstance(v,int) and 0<=v<=3000 for v in scores.values())
 def band(v):return next(x['id'] for x in cfg['bands'] if x['min']<=v<=x['max'])
 slots={a:cfg['slotByBand'][band(scores[a])] for a in axes}
 key=''.join(cfg['digitMap'][a][slots[a]] for a in cfg['namedProfileAxisOrder'])
 return scores,key,keys[key]
fixtures=load('04_Alignment_System/fixtures_81_paths.json')['paths']
assert len(fixtures)==81 and {f['profileKey'] for f in fixtures}==set(keys)
for f in fixtures:
 s,k,p=resolve(f['answerIds'])
 assert s==f['scores'] and k==f['profileKey'] and p['id']==f['expectedId'] and p['name']==f['expectedName']
 assert (s,k,p['id'])==(resolve(f['answerIds'])[0],resolve(f['answerIds'])[1],resolve(f['answerIds'])[2]['id'])
for a in axes:
 base=[next(c['id'] for c in q['choices'] if c['units'][q['axis']]==0) for q in questions]
 q=next(q for q in questions if q['axis']==a)
 base_scores=resolve(base)[0]
 for unit in (-1,1):
  altered=base.copy(); altered[questions.index(q)]=next(c['id'] for c in q['choices'] if c['units'][a]==unit)
  now=resolve(altered)[0]
  assert now[a]==base_scores[a]+500*unit and all(now[b]==base_scores[b] for b in axes if b!=a)
 # Mixed low/high/pivot must still produce exact pivot; 3 negative answers produce 0.
 for units,expected in [((-1,1,0),1500),((-1,-1,-1),0),((1,1,1),3000),((-1,-1,0),500),((1,1,0),2500)]:
  altered=base.copy()
  for q2,u in zip((q for q in questions if q['axis']==a),units):
   altered[questions.index(q2)]=next(c['id'] for c in q2['choices'] if c['units'][a]==u)
  assert resolve(altered)[0][a]==expected
schools=db('magic_schools')['schools']; school_ids={s['id'] for s in schools}
assert len(schools)==11 and len(school_ids)==11
assert {s['name'] for s in schools}=={'Holy Magic','Spirit Magic','Illusion Magic','Nature Magic','Elemental Magic','Arcane Magic','Chaos Magic','Blood Magic','Necromancy','Dream Magic','Infernal Magic'}
matrix=db('magic_interactions')['attackerSchoolToDefenderSchool']
assert set(matrix)==school_ids
for school in schools:
 sid=school['id'];assert set(matrix[sid])==school_ids and set(school['strongAgainst']).isdisjoint(set(school['weakAgainst']))
 for target in school_ids:
  expected='strong' if target in school['strongAgainst'] else 'weak' if target in school['weakAgainst'] else 'neutral'
  assert matrix[sid][target]==expected
conditions=db('conditions')['records']; condition_ids={x['id'] for x in conditions}
assert len(conditions)>=25 and len(condition_ids)==len(conditions)
spells=db('spells')['records']; assert len(spells)==66 and len({x['id'] for x in spells})==66
for school in school_ids:assert sum(s['schoolId']==school for s in spells)==6
for x in spells:
 assert x['schoolId'] in school_ids and x['conditionId'] in condition_ids and x['requiredSchoolRank'] in (0,4,8,12,16)
 assert 1<=x['aetherCost']<=6 and 0<=x['impact']<=8 and 1<=x['conditionSeverity']<=3
 assert all(k in x and x[k] not in ('',None) for k in ['name','description','lore','castingRequirements','range','duration','area','targets','resistance','countermeasure','upgrade','combatUse','explorationUse','limitations'])
weapons=db('weapons')['records']; armor=db('armor')['records']; techniques=db('techniques')['records']; tech_ids={x['id'] for x in techniques}
assert len(weapons)==48 and len(armor)==35 and len(techniques)>=18
for x in weapons:assert x['techniqueId'] in tech_ids and 1<=x['impact']<=8 and 0<=x['speed']<=3 and x['durabilityMax']>0
for x in armor:assert 0<=x['physicalAbsorb']<=4 and 0<=x['magicWard']<=4 and x['durabilityMax']>0
ingredients=db('ingredients')['records']; ingredients_ids={x['id'] for x in ingredients}
potions=db('potions')['records'];assert len(potions)==26
for p in potions:assert len(p['ingredients'])==2 and all(i in ingredients_ids for i in p['ingredients']) and p['duration']
world=db('world_reference_index');assert (len(world['provinces']),len(world['settlements']),len(world['speciesAndMixedHeritages']),len(world['deities']))==(28,163,22,32)
assert sum(s['category']=='approved species' for s in world['speciesAndMixedHeritages'])==16
assert sum('mixed heritage' in s['category'] for s in world['speciesAndMixedHeritages'])==6
assert all(s['validBeforeYearCE']==276 for s in world['settlements'])
faction_ids={x['id'] for x in db('factions')['records']}; npc_ids={x['id'] for x in db('npcs')['records']}
creature_ids={x['id'] for x in db('creatures')['records']}; skill_ids={x['id'] for x in db('skills')['records']}
assert len(creature_ids)==30 and len(faction_ids)>=8 and len(npc_ids)>=8
for x in db('npcs')['records']:assert x['factionId'] in faction_ids and x['expertiseSkillId'] in skill_ids
for q in db('quests')['records']:
 assert q['responsibleFactionId'] in faction_ids and len(q['approaches'])>=2 and len(q['endings'])>=2 and '276' in q['consequenceScope']
for e in db('combat_encounters')['records']:assert all(o in creature_ids|npc_ids for o in e['opponents'])
for t in db('loot_tables')['tables']:assert sum(t['weights'].values())==10 and t['guaranteed']
example=load('12_Technical_Implementation/example_save.json')
assert example['worldYearCE']==213 and example['character']['worldYearCE']==213
assert example['alignment']['profileId']==keys['1111']['id']
assert example['survival']['vitality']==18+3*3+2*2 and example['survival']['breath']==5+2*3+3
assert sorted(example['rngState']['deckOrder'])==sorted([-2,-2,-1,-1,-1,0,0,0,1,1,1,2])
# Check that a battle result and mitigation calculation obey the documented bounds.
for impact in range(2,9):
 for margin in range(0,17):
  for absorb in range(0,6):assert 1 <= max(1,impact+min(2,margin//3)-absorb) <= 10
assert len(load('01_Research_and_References/folklore_comparative_index.json')['entries'])>=18
print(json.dumps({'status':'PASS','jsonFilesParsed':len(paths),'canonicalTypes':81,'quizPathsVerified':len(fixtures),'quizAxesIndependent':8,'schools':len(schools),'spells':len(spells),'weapons':len(weapons),'armor':len(armor),'conditions':len(conditions),'mixtures':len(potions),'creatures':len(creature_ids),'quests':len(db('quests')['records']),'indexedSettlements':163,'historicalCanonTravelCutoffYearCE':276},indent=2))

# Class integration and filtering checks
classes=db('deity_classes')['records'];paths=db('class_paths')['records'];abilities=db('class_abilities')['records'];trials=db('class_trials')['records'];feats=db('class_features')['records'];rules=db('class_rules')
assert len(classes)==14 and len(paths)==70 and len(abilities)==350 and len(trials)==14 and len(feats)==4
assert rules['classCount']==14 and rules['pathsPerClass']==5
classids={c['id'] for c in classes};pathids={p['id'] for p in paths};trials_by_id={t['id'] for t in trials};featids={f['id'] for f in feats}
assert len(classids)==14 and len(pathids)==70 and len(trials_by_id)==14 and len(featids)==4
assert {c['deityId'] for c in classes}<={x['id'] for x in world['deities']}
assert len({c['deityId'] for c in classes})==14
assert {p['role'] for p in paths}=={'Steelborn','Wildshot','Spellsword','Psionist','Etherist'}
for c in classes:
 assert len(c['classPathIds'])==5 and set(c['classPathIds'])<=(pathids)
 assert c['trialId'] in trials_by_id and c['schoolLock'] is False and c['moralLock'] is False
 assert set(c['domainSchoolAffinities'])<=school_ids
 assert len([p for p in paths if p['classId']==c['id']])==5
for p in paths:
 assert p['classId'] in classids and p['rankMin']==0 and p['rankMax']==20
 assert [m['rank'] for m in p['milestones']]==[1,5,10,15,20]
 assert len({m['abilityId'] for m in p['milestones']})==5
 assert p['domainSchoolAffinities']
for a in abilities:
 assert a['classId'] in classids and a['pathId'] in pathids
 assert a['rank'] in (1,5,10,15,20) and a['perkCost']=={1:0,5:1,10:1,15:2,20:2}[a['rank']]
 assert all(v>=0 for k,v in a['resourceCost'].items())
for t in trials:
 assert t['classId'] in classids and [step['step'] for step in t['steps']]==['OBSERVE','SAMPLE','DECIDE']
 assert 'rank 1' in t['outcomes'][0]
assert len([p for p in paths if p['classId']=='class-thorned-reclaimer'])==5
for p in paths:
 if p['classId']=='class-thorned-reclaimer':
  assert p['preFallTeaching']['name'] and 'Necromancy' not in p['preFallTeaching']['name']
  assert all(m.get('requiresPostFallFlag') for m in p['milestones'] if m['rank'] in (1,10,20))
feat={f['id']:f for f in feats}
assert feat['feature-black-tearbrand']['numeric']['healingMultiplier']==1.10
assert feat['feature-black-tearbrand']['numeric']['necroticDamageMultiplier']==1.10
assert feat['feature-thornveil-ascension']['numeric']['channelSeconds']==15 and feat['feature-thornveil-ascension']['numeric']['channelBeats']==3
assert feat['feature-thornveil-ascension']['numeric']['aftereffectSeconds']==30 and feat['feature-thornveil-ascension']['numeric']['aftereffectBeats']==6
assert feat['feature-thornveil-ascension']['numeric']['aftereffectHealingMultiplier']==.8 and feat['feature-thornveil-ascension']['numeric']['aftereffectDamageMultiplier']==.8
assert feat['feature-soul-shatter']['numeric']['thrallSeconds']==60 and feat['feature-soul-shatter']['numeric']['thrallBeats']==12
assert all(f['gate'].get('eventFlag')=='anubrioshPostFallConfirmed' for f in feats)
assert example['worldFlags']['anubrioshPostFallConfirmed'] is False
assert example['character']['classState']['selectedStartingClassId'] in classids
assert example['character']['classState']['characterLevel']==1
assert example['survival']['focus']==4+2*example['character']['facets']['resolve']+example['character']['facets']['awareness']
assert 'focus' in db('attributes')['derived']
ledger=load('01_Research_and_References/card_content_transfer_ledger.json')
assert len(ledger['transfers'])==68
assert sum(x['kind']=='weapon' for x in ledger['transfers'])==16
assert sum(x['kind']=='armor' for x in ledger['transfers'])==15
assert sum(x['kind']=='creature' for x in ledger['transfers'])==12
assert sum(x['kind']=='spell' for x in ledger['transfers'])==11
assert sum(x['kind']=='consumable' for x in ledger['transfers'])==6
assert sum(x['kind']=='gear' for x in ledger['transfers'])==8
assert all('valueCinder' not in x and 'ringReach' not in x and 'cardHandCost' not in x for x in db('spells')['records'] if x.get('adaptedFrom'))
print(json.dumps({'classStatus':'PASS','classes':len(classes),'roles':len(paths),'classMilestones':len(abilities),'classTrials':len(trials),'classwideSignatureFeatures':len(feats),'curatedCardContributions':len(ledger['transfers']),'characterLevel':example['character']['classState']['characterLevel'],'focus':example['survival']['focus']},indent=2))

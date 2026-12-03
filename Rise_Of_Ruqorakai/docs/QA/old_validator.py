#!/usr/bin/env python3
"""Rise of Ruqorakai 2026-11-21 expansion cross-link validation (stdlib)."""
import json,hashlib
from pathlib import Path
D=Path(__file__).resolve().parents[1]; B=D/'references/data'
def get(n): return json.loads((B/(n+'.json')).read_text(encoding='utf-8'))
for f in D.rglob('*.json'): json.loads(f.read_text(encoding='utf-8-sig'))
races=get('racial_starting_profiles')['records'];ra=get('racial_abilities')
assert len(races)==22 and len(ra['records'])==44 and len(ra['subtypeExpressions'])==40
allr={a['id'] for a in ra['records']}; allb={a['id'] for a in ra['subtypeExpressions']}
for r in races:
 assert len(r['innateAbilityIds'])==2 and set(r['innateAbilityIds'])<=allr
 for s in r['subtypes']:assert s['bloodlineAbilityId'] in allb
p=get('psionic_abilities')['records'];assert len(p)==43
assert all(x['areaOfEffect'] and x['countermeasure'] and x['resistance'] and x['limitations'] and x['requiredDisciplineRank'] in (0,4,8,12,16) and x['focusCost'] in range(1,6) for x in p)
assert {x['discipline'] for x in p}=={'psionic','telekinetic','telepathic'}
s=get('spells')['records'];assert len(s)==101 and len({x['id'] for x in s})==101
c=get('conditions')['records']; condition_ids={x['id'] for x in c}
assert len(condition_ids)==len(c)
creatures=get('creature_registry')['records']; ids={x['id'] for x in creatures}
assert len(creatures)==372 and len(ids)==372
shapes=get('shapeshift_forms')['records']; assert len(shapes)==35
for form in shapes:
 spell=next(x for x in s if x['id']==form['spellId'])
 assert spell['canonicalCreatureId']==form['canonicalCreatureId'] in ids
 assert spell['schoolId']=='nature' and spell['conditionId'] in condition_ids
 assert spell['range']=='reach' and spell['targets'].startswith('self only')
 assert spell['description'] and spell['borrowedTraitsContext'] and spell['signatureLimitedEffect']
assert len(get('resources')['records'])==252
assert not (D/'guides/bestiary/Bestiary & Resource Guide.txt').exists()
fam=get('relationships_and_families')
assert fam['safety']['allRomanticPartnersMustBeAdults']
assert 'Consent' in fam['safety']['consent'] or 'consent' in fam['safety']['consent'].lower()
for k in ['relationshipModel','childModel','exampleEvents']:assert fam[k]
print(json.dumps({'status':'PASS','races':22,'innateAbilities':44,'forms':40,'psionics':43,'shapeSpells':35,'creatureIdentities':372,'resourceEntries':252},indent=2))

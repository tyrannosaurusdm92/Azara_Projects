#!/usr/bin/env python3
"""Pass 9 source fidelity. Optional development QA; no Python is used at runtime."""
from pathlib import Path
import json, hashlib, re, zlib
root=Path(__file__).resolve().parents[2]
source_manifest=json.loads((root/'docs/references/Classical_Source_Fidelity_Manifest.json').read_text())

def check(test,label):
  if not test: raise AssertionError(label)
  print('PASS:', label)

def sha(path):return hashlib.sha256(path.read_bytes()).hexdigest()

js=(root/'script/js/original_sheet_source.js').read_text(encoding='utf-8')
embedded=json.loads(js.split('window.RR_ORIGINAL_SHEET_HTML=',1)[1].rsplit(';',1)[0])
check(hashlib.sha256(embedded.encode('utf-8')).hexdigest()==source_manifest['authoredCharacterSheetHTMLSHA256'], 'Exact author-uploaded character sheet preserved, SHA256')
check(embedded.count('class="module"')>=10,'Original full multi-panel character sheet preserved')
for name in ('identity','addressing','covenant','facets','skills','health','magic','inventory','story','axisGroups','sheetMenuBubble','sheetNavigation'):
  check(bool(re.search(r'\bid=["\']'+name+r'["\']',embedded)), 'Original field/section '+name)
idx=json.loads((root/'json/classical_living_index.json').read_text());records=idx['settlements']
check(len(records)==163 and len({x['id'] for x in records})==163,'All 163 original settlement identities')
files=list((root/'assets/classical/living_maps').glob('*.js'))
check(len(files)==162 and {p.stem for p in files}=={x['id'] for x in records if x['id']!='aelvanyr-elarvess'},'All 162 full source V9 maps retained')
for rel,info in source_manifest['files'].items():
  path=root/rel
  check(path.exists() and sha(path)==info['sha256'] and zlib.crc32(path.read_bytes())==info['crc32'],'Original asset integrity '+rel) if rel in {'assets/classical/maps/elarvess.png','assets/classical/elarvess_population_data.js'} else None
check(all(sha(root/rel)==info['sha256'] for rel,info in source_manifest['files'].items()),'All 169 local Classical files match source fidelity manifest')
for script,expr,key,n in [('elarvess_buildings.js','window.ELARVESS_MAP_BUILDINGS=','',1312),('elarvess_population_data.js','window.ELARVESS_POPULATION=','npcs',2016)]:
 raw=(root/'assets/classical'/script).read_text();obj=json.loads(raw.split(expr,1)[1].rsplit(';',1)[0]);check(len(obj[key] if key else obj)==n,f'Elarvess intact {n} {key or "buildings"}')
index=(root/'index.html').read_text()
for ref in ('script/js/original_sheet_bridge.js','script/js/classical.js','data-tab="classical"'):
 check(ref in index,'Playable interface link '+ref)
for module in ('branches.js','practica.js','dominion.js','app.js'):
 check((root/'script/js'/module).exists(),'Previous playable module preserved '+module)
print('PASS: Pass 9 restored source sheet and Classical archive integrated; full source-fidelity regression complete')

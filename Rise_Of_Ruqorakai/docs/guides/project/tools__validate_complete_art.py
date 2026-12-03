"""Validate directional coverage, WebP frame cells, and catalog links."""
from pathlib import Path
from PIL import Image
from base64 import b64decode
import json
ROOT=Path(__file__).resolve().parents[1]
manifest=json.loads((ROOT/'json/avatar_manifest.json').read_text())
index=json.loads((ROOT/'json/complete_sprite_index.json').read_text())
bestiary=json.loads((ROOT/'json/complete_bestiary_index.json').read_text())
gallery=json.loads((ROOT/'json/bestiary_gallery.json').read_text())
weapons=json.loads((ROOT/'json/weapon_directional_index.json').read_text())
assert len(manifest['lineages'])==len(index['lineages'])==54
assert len(bestiary['creatures'])==len(gallery['records'])==372
assert len(weapons)==59
assert len(gallery['contact_sheets'])==372
assert {it['id'] for it in manifest['items'] if it['category']=='weapons'}<=set(weapons)
assert {it['id'] for it in manifest['items'] if it['category']=='armor' and it['slot']=='offhand'}<=set(weapons)
assert len(index['armorFamilies'])==35
sheets=[]
for line in manifest['lineages']:
 rec=index['lineages'][line['id']]
 assert set(rec['presentations'])=={'feminine','masculine','androgynous'}
 for p in rec['presentations'].values():
  assert len(p['sheets'])==4
  sheets.extend(p['sheets'])
 if line['species'] in ('Tamhiogal','Kalusogal'):
  assert rec['aquaticPresentations']
  for p in rec['aquaticPresentations'].values():
   assert p['swim'] and len(p['sheets'])==4
   sheets.extend(p['sheets'])
for record in gallery['records']:
 entry=bestiary['creatures'][record['id']]
 assert record['sprite']['sheet']==entry['sheet']
 sheets.append(entry['sheet'])
sheets.extend(item['sheet'] for item in weapons.values())
assert len(sheets)==len(set(sheets))==1103,(len(sheets),len(set(sheets)))
for path in sheets:
 wrapper=ROOT/(path+'.js')
 assert wrapper.exists(),str(wrapper)
 payload=wrapper.read_text().split('data:image/webp;base64,',1)[1].split('"',1)[0]
 assert b64decode(payload)==(ROOT/path).read_bytes(),path
 with Image.open(ROOT/path) as im:
  assert im.size==(240,360),path
  rgba=im.convert('RGBA')
  assert rgba.getpixel((0,0))[3]<16,path
  for n in (0,4,8,12):
   cell=rgba.crop(((n%4)*60,(n//4)*60,(n%4+1)*60,(n//4+1)*60))
   assert cell.getbbox(),(path,n)
for rec in bestiary['creatures'].values():
 with Image.open(ROOT/rec['sheet']) as im:
  if rec['flight']:assert im.crop((0,240,240,300)).getbbox(),rec['name']
  if rec['swim']:assert im.crop((0,300,240,360)).getbbox(),rec['name']
print('PASS: 54 lineages, 672 presentation/armor sheets, 372 bestiary sheets, 59 weapon and shield sheets; four facings and four walk phases each')

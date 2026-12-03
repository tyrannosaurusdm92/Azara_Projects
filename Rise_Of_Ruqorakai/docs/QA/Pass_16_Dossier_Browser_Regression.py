import asyncio
from pathlib import Path
from playwright.async_api import async_playwright
s=(Path(__file__).resolve().parents[2]/'script/js/province_dossier_fieldplay_standalone.js').read_text()
html='''<!doctype html><html><body><select id="settlement"><option value="test-place">Test</option></select><div id="site-buttons"></div><footer>Footer</footer>
<script>const selectedId='test-place';const core={province:{id:'province-test',name:'Test'},locations:[{id:'test-place-loc-01',name:'Public archive',settlementId:'test-place'}],npcs:[{id:'test-place-npc-01',name:'Nerin',job:'Clerk',settlementId:'test-place',schedules:[{day:1,blocks:[{start:7,end:16,placeId:'test-place-loc-01',activity:'Archiving'}]}]}],quests:[{id:'q-1',title:'Visit the public archive',settlementId:'test-place',type:'visit'}]};const ready=Promise.resolve();</script><script>'''+s+'''</script></body></html>'''
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
  page=await b.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  await page.set_content(html,wait_until='domcontentloaded',timeout=15000)
  await page.locator('#rr-place option').first.wait_for(state='attached',timeout=15000)
  assert await page.locator('#rr-place option').count()==1
  await page.click('#rr-observe'); v=await page.locator('#rr-observation').inner_text();assert 'Nerin' in v,v
  await page.click('#rr-check');v=await page.locator('#rr-observation').inner_text();assert 'Current' in v,v
  await page.click('#rr-check');v=await page.locator('#rr-observation').inner_text();assert 'already been resolved' in v,v
  await page.click('#rr-accept');v=await page.locator('#rr-field-history').inner_text();assert 'q-1' in v,v
  assert not errors,errors
  print('PASS browser dossier standalone: source schedule, check, no-repeat and quest lead')
  await b.close()
asyncio.run(main())

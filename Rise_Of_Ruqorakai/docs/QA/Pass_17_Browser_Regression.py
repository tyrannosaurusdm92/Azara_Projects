#!/usr/bin/env python3
"""Pass 17: real Chromium standalone province test. file:// navigation is sandbox-blocked;
use same document's HTML in memory and measure UI + script behaviors instead."""
import asyncio
from pathlib import Path
from playwright.async_api import async_playwright
ROOT=Path(__file__).resolve().parents[2]
async def main():
    errors=[]
    async with async_playwright() as p:
        browser=await p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
        for width in (1180,390):
            page=await browser.new_page(viewport={'width':width,'height':850})
            page.on('pageerror',lambda e:errors.append(str(e)))
            html=(ROOT/'assets/code/locations/aelvanyr.html').read_text()
            await page.set_content(html,wait_until='domcontentloaded',timeout=60000)
            await page.wait_for_function('!!window.RR_BIOME_DOSSIER',timeout=45000)
            assert await page.locator('#rr-biome-current').count()==1
            assert await page.locator('#rr-biome-facet option').count()==8
            assert await page.locator('#rr-biome-skill option').count()==6
            assert await page.locator('#rr-biome-current').inner_text()
            sites=await page.evaluate('RR_BIOME_DOSSIER.all.map(x=>x.id)')
            assert 'aelvanyr-drakesylva' in sites and 'underwater-aelvanyr' in sites
            await page.locator('#settlement').select_option('underwater-aelvanyr')
            await page.wait_for_timeout(850)
            assert 'Deep Ocean' in await page.locator('#rr-biome-current').inner_text()
            await page.locator('#rr-biome-facet').select_option('8')
            await page.locator('#rr-biome-skill').select_option('5')
            await page.locator('#rr-biome-study').click()
            assert 'Current' in await page.locator('#rr-biome-journal').inner_text()
            initial=await page.locator('#rr-biome-journal').inner_text()
            await page.locator('#rr-biome-study').click()
            assert initial==await page.locator('#rr-biome-journal').inner_text(), 'standalone check must not reroll'
            assert await page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),f'Unexpected horizontal overflow at {width}px'
            await page.close()
            print('PASS standalone province browser',width,'px; underwater biome, controlled Current check, no reroll')
        assert not errors,errors
        await browser.close()
    print('PASS browser: no uncaught script exceptions')
if __name__=='__main__':asyncio.run(main())

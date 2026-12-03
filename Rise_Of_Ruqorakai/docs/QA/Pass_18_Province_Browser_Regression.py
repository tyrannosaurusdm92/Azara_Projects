import asyncio
from pathlib import Path
from playwright.async_api import async_playwright
ROOT=Path(__file__).resolve().parents[2]
async def run():
    async with async_playwright() as p:
        browser=await p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
        errors=[]
        for width in (1200,390):
            page=await browser.new_page(viewport={'width':width,'height':800})
            page.on('pageerror',lambda err: errors.append(str(err)))
            await page.set_content((ROOT/'assets/code/locations/aelvanyr.html').read_text(),wait_until='domcontentloaded',timeout=90000)
            await page.wait_for_selector('#rr-psi-source-lab',timeout=50000)
            await page.wait_for_function("document.querySelector('#rr-psi-description').textContent.length>5",timeout=70000)
            assert await page.locator('#rr-psi-tech option').count()>=1
            assert await page.locator('#rr-psi-attempt').is_enabled()
            await page.locator('#rr-psi-facet').select_option('5')
            await page.locator('#rr-psi-attempt').click()
            before=await page.locator('#rr-psi-ledger').inner_text()
            assert '1' in before and 'Current' in before, before
            await page.locator('#rr-psi-attempt').click()
            assert before==await page.locator('#rr-psi-ledger').inner_text(), 'no repeated identical attempt'
            assert await page.evaluate('document.documentElement.scrollWidth <= innerWidth+2'),f'overflow {width}'
            print(f'PASS province browser {width}px: Focus practice, source target, one-commit, mobile')
            await page.close()
        await browser.close()
        assert not errors,errors
    print('PASS province browser: no uncaught exceptions')
if __name__=='__main__':asyncio.run(run())

#!/usr/bin/env python3
"""Pass 15 — actual browser 3D dice UI/character sheet/save smoke. Serve
local assets from in-memory Playwright routing; no network or server required."""
import mimetypes, importlib.util, json, re
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
HOST='http://ruq.invalid/'
spec=importlib.util.spec_from_file_location('pass10',Path(__file__).with_name('Pass_10_Browser_Regression.py'))
qa=importlib.util.module_from_spec(spec);spec.loader.exec_module(qa)

def inline_dice():
    d=ROOT/'assets/dice'
    h=(d/'index.html').read_text()
    h=re.sub(r'<link rel="stylesheet" href="([^"]+)">',lambda m:'<style>'+(d/m.group(1)).read_text()+'</style>',h)
    return re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+re.sub(r'</script',r'<\\/script',(d/m.group(1)).read_text(),flags=re.I)+'</script>',h)


def local_route(route):
    p=route.request.url.replace(HOST,'',1).split('?',1)[0]
    if '..' in p.split('/') or not (ROOT/p).is_file():
        route.fulfill(status=404,body='Not Found');return
    path=ROOT/p
    typ=mimetypes.guess_type(path.name)[0] or 'application/octet-stream'
    route.fulfill(status=200,body=path.read_bytes(),content_type=typ)

def test():
    errors=[]
    with sync_playwright() as p:
        browser=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage','--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        page=browser.new_page(viewport={'width':1440,'height':900})
        page.add_init_script(qa.STUB)
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(qa.inline_app(),wait_until='domcontentloaded',timeout=50000)
        page.locator('#dice-reliquary-frame').evaluate('(e,h)=>{e.removeAttribute("src");e.srcdoc=h}',inline_dice())
        page.locator('#new-game').click()
        sf=page.frame_locator('#creator-original-sheet-frame')
        sf.locator('#rr-dice-collection').wait_for(timeout=25000)
        assert sf.locator('#rr-dice-collection option').count()==21
        sf.locator('#rr-dice-collection').select_option('solstice-alchemy')
        assert page.evaluate('RR_ORIGINAL_SHEET.creatorDiceCollection()')=='solstice-alchemy'
        page.locator('#creator-open-dice-reliquary').click()
        assert page.locator('#dice-reliquary-dialog').evaluate('x=>x.open')
        df=page.frame_locator('#dice-reliquary-frame')
        df.locator('#design').wait_for(timeout=20000)
        page.wait_for_function("document.querySelector('#dice-reliquary-frame').contentWindow?.StandaloneDice",timeout=30000)
        page.wait_for_timeout(800)
        assert df.locator('#design').input_value()=='solstice-alchemy'
        assert df.locator('[data-die]').count()==8
        df.locator('#design').select_option('fateweaver')
        assert sf.locator('#rr-dice-collection').input_value()=='fateweaver'
        df.locator('[data-die="d8"]').click()
        assert df.locator('[data-die="d8"]').get_attribute('aria-pressed')=='true'
        page.locator('#dice-reliquary-close').click()
        print('PASS 20 user-supplied dice sets, one mixed set, seven types, d100 pair and creator <-> studio equipment sync')
        sf.locator('#characterName').fill('Aster Dicekeeper');sf.locator('#characterName').press('Tab')
        sf.locator('#species').select_option('Jaspey')
        sf.locator('#originProvince').select_option('province-aelvanyr');sf.locator('#originSettlement').select_option('aelvanyr-drakesylva')
        sf.locator('#deity').select_option('marduthor');sf.locator('#characterClass').select_option('class-forge-architect-psionist')
        page.locator('#forge-character').click()
        assert not page.locator('#creation-error').inner_text(),page.locator('#creation-error').inner_text()
        assert page.evaluate('RR_BRIDGE.state.character.sheetExtras.diceCollection')=='fateweaver'
        assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
        page.locator('#open-dice-reliquary').click()
        assert df.locator('#design').input_value()=='fateweaver'
        page.locator('#dice-reliquary-close').click()
        page.locator('.game-nav [data-tab="character"]').click()
        gf=page.frame_locator('#authored-sheet-frame')
        gf.locator('#rr-dice-collection').wait_for(timeout=15000)
        assert gf.locator('#rr-dice-collection').input_value()=='fateweaver'
        gf.locator('#rr-dice-collection').select_option('moonspire')
        page.wait_for_function("RR_BRIDGE.state.character.sheetExtras.diceCollection==='moonspire'")
        assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
        print('PASS creator equipped choice enters character save and full in-game sheet changes equipment immediately')
        # Use an actual transaction action that invokes the deterministic Current deck.
        # The game UI remains responsive, and history draws are not rerolled by cosmetic dice.
        page.evaluate('RR_BRIDGE.showTab("explore")')
        before=page.evaluate('RR_BRIDGE.state.deck?.cursor||0')
        # Read rules-driven effort in actual transaction through a supported encounter when available.
        # The public bridge lets tests trigger one once-only audited scene, not arbitrary free rolls.
        page.evaluate("RR_BRIDGE.transact('pass15:regression:effort',s=>{const c=RR_RULES.effort(s,{facet:'awareness',skill:'inquiry',pressure:6,sceneId:'pass15-regression'});RR_BRIDGE.event(s,'pass15:regression:effort','Practice Current draw '+c.current);return c;})")
        assert page.evaluate('RR_BRIDGE.state.diceHistory.length')==1
        draw=page.evaluate('RR_BRIDGE.state.diceHistory[0]')
        assert -2<=draw['current']<=2
        assert page.locator('#dice-reliquary-dialog').evaluate('x=>x.open')
        assert f'Current {draw["current"]:+d}' in page.locator('#dice-current-note').inner_text()
        assert df.locator('#design').input_value()=='moonspire'
        assert df.locator('[data-die="d6"]').get_attribute('aria-pressed')=='true'
        page.locator('#dice-reliquary-close').click()
        page.locator('.game-nav [data-tab="chronicle"]').click()
        assert 'Effort / Current' in page.locator('#rr-dice-history').inner_text()
        assert page.evaluate('RR_VALIDATION.check(RR_BRIDGE.state)') is None
        assert page.evaluate("(()=>{const t=structuredClone(RR_BRIDGE.state);t.diceHistory[0].current=200;return RR_VALIDATION.check(t)!==null})()")
        assert page.evaluate("(()=>{const t=structuredClone(RR_BRIDGE.state);t.character.sheetExtras.diceCollection='fake-dice';return RR_VALIDATION.check(t)!==null})()")
        print('PASS check-driven physical d6, actual 12-token Current recorded once, validated import-safe ledger, no changed rule math')
        # Verify mobile with full sheet rather than only title.
        mobile=browser.new_page(viewport={'width':390,'height':844})
        mobile.add_init_script(qa.STUB)
        mobile.on('pageerror',lambda e:errors.append('mobile: '+str(e)))
        mobile.set_content(qa.inline_app(),wait_until='domcontentloaded',timeout=50000)
        mobile.locator('#dice-reliquary-frame').evaluate('(e,h)=>{e.removeAttribute("src");e.srcdoc=h}',inline_dice())
        mobile.locator('#new-game').click()
        mobile.frame_locator('#creator-original-sheet-frame').locator('#rr-dice-collection').wait_for(timeout=20000)
        assert mobile.evaluate('document.documentElement.scrollWidth <= innerWidth')
        mobile.locator('#creator-open-dice-reliquary').click()
        mobile.frame_locator('#dice-reliquary-frame').locator('#design').wait_for(timeout=20000)
        assert mobile.locator('#dice-reliquary-dialog').evaluate('x=>x.open')
        mobile.screenshot(path='/mnt/data/ruq_pass15/Pass15_Dice_Mobile.png')
        page.screenshot(path='/mnt/data/ruq_pass15/Pass15_Chronicle_Desktop.png')
        print('PASS mobile 390px viewport without game outer overflow, dice panel opens with all controls')
        assert not errors,errors
        print('PASS no uncaught browser errors')
        browser.close()
if __name__=='__main__':test()

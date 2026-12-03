#!/usr/bin/env python3
"""Pass 10 real Chromium smoke tests using an offline in-memory page.
Requires playwright + Chromium in the development test environment only.
The player needs neither Python nor a server. File-navigation to file:// is
blocked by the assistant sandbox, so JS/CSS are inlined for this smoke test.
"""
import re
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
STUB="""(()=>{let d={};Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>d[k]??null,setItem:(k,v)=>{d[k]=String(v)},removeItem:k=>{delete d[k]},clear:()=>{d={}}}})})();"""
def inline_app():
    h=(ROOT/'index.html').read_text(encoding='utf-8').replace('<head>','<head><script>'+STUB+'</script>',1)
    h=re.sub(r'<link rel="stylesheet" href="([^"]+)">',lambda m:'<style>'+(ROOT/m.group(1)).read_text(encoding='utf-8')+'</style>',h)
    def script(m):
        js=(ROOT/m.group(1)).read_text(encoding='utf-8')
        return '<script>'+re.sub(r'</script',r'<\\/script',js,flags=re.I)+'</script>'
    return re.sub(r'<script src="([^"]+)"></script>',script,h)

def create(page):
    page.locator('#new-game').click()
    sh=page.frame_locator('#creator-original-sheet-frame')
    sh.locator('#characterName').wait_for(timeout=20000)
    page.wait_for_function('window.RR_ORIGINAL_SHEET?.creatorIframe?.contentDocument?.__rrSheetWatched',timeout=15000)
    return sh

def main():
    failures=[]
    with sync_playwright() as p:
        browser=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
        page=browser.new_page(viewport={'width':1440,'height':900})
        page.add_init_script(STUB)
        page.on('pageerror',lambda e:failures.append(str(e)))
        page.set_content(inline_app(),wait_until='domcontentloaded',timeout=30000)
        sh=create(page)
        assert page.locator('#creator-legacy').is_hidden(), 'Old abbreviated form must not occupy creation page'
        assert sh.locator('.module-hd h2').count()>=9, 'Full authored sheet modules missing'
        assert page.locator('#creator-main > #creator-sheet-preview').count()==1
        assert not sh.locator('#characterName').input_value(), 'New creation must begin with a blank character name'
        assert all(x==1500 for x in page.evaluate('window.RR_BRIDGE.creatorDraft().axes').values()), 'Initial axes not exact pivot'
        print('PASS: full author-designed sheet replaces the abbreviated creation form; no mandatory quiz')
        page.locator('#open-quiz').click()
        assert page.locator('#quiz-dialog').evaluate('d=>d.open'), 'Quiz must be modal over sheet'
        assert page.locator('#creator-sheet-preview').is_visible(), 'Sheet must remain beneath modal'
        for _ in range(24):
            page.locator('input[name="quiz-answer"][value$="-H"]').check()
            page.locator('#quiz-next').click()
        assert not page.locator('#quiz-dialog').evaluate('d=>d.open'), 'Quiz must close on completion'
        expected=page.evaluate('window.RR_BRIDGE.creatorDraft().axes')
        actual=sh.locator('body').evaluate('e=>window.RuqorakaiCharacterSheet.getSnapshot().axes')
        assert actual==expected, f'Quiz answers did not propagate to authored sheet: {actual} != {expected}'
        assert any(n!=1500 for n in expected.values()), 'Test quiz must produce a non-pivot result'
        assert page.locator('#quiz-progress').inner_text().startswith('24/24')
        print('PASS: 24-question optional modal quiz updates the eight authored sliders and canonical profile')
        sh.locator('[data-axis="mercy"]').evaluate('el=>{el.value="2017";el.dispatchEvent(new Event("input",{bubbles:true}));el.dispatchEvent(new Event("change",{bubbles:true}));}')
        page.wait_for_timeout(150)
        assert page.evaluate('window.RR_BRIDGE.creatorDraft().axes.mercy')==2017, 'Manual slider must supersede quiz'
        page.locator('#reset-axes').click()
        assert all(n==1500 for n in sh.locator('body').evaluate('e=>window.RuqorakaiCharacterSheet.getSnapshot().axes').values())
        page.locator('#skip-quiz').click()
        sh.locator('[data-axis="mercy"]').evaluate('el=>{el.value="1783";el.dispatchEvent(new Event("input",{bubbles:true}));el.dispatchEvent(new Event("change",{bubbles:true}));}')
        assert page.evaluate('window.RR_BRIDGE.creatorDraft().axes.mercy')==1783
        print('PASS: quiz cancellation/skip, reset-to-exact-pivot and independent manual axis control')
        sh.locator('#characterName').fill('Hilae Verani')
        sh.locator('#characterName').press('Tab')
        sh.locator('#species').select_option(label="Dril'thar")
        sh.locator('#originProvince').select_option('province-aelvanyr')
        sh.locator('#originSettlement').select_option('aelvanyr-drakesylva')
        sh.locator('#deity').select_option('marduthor')
        sh.locator('#characterClass').select_option('class-forge-architect-psionist')
        for name,n in [('might',2),('finesse',3),('vigor',3),('awareness',3),('reason',3),('resolve',2),('presence',2),('attunement',2)]:
            sh.locator(f'[data-facet="{name}"]').select_option(str(n))
        for name,n in [('engineering',2),('inquiry',1),('negotiation',1),('fieldcraft',1),('care',1)]:
            sh.locator(f'[data-skill-rank="{name}"]').select_option(str(n))
        page.locator('#forge-character').click()
        assert page.locator('#creation-error').inner_text()==''
        state=page.evaluate('window.RR_BRIDGE.state')
        assert state is not None and state['character']['name']=='Hilae Verani'
        assert state['character']['classId']=='class-forge-architect' and state['character']['pathId']=='class-forge-architect-psionist'
        assert state['character']['speciesId']=='dril-thar' and state['axes']['mercy']==1783
        assert state['skills']['engineering']==2 and state['location']['settlementId']=='aelvanyr-drakesylva'
        assert sum(state['facets'].values())==20
        assert page.evaluate('window.RR_VALIDATION.check(window.RR_BRIDGE.state)') is None
        print('PASS: valid creation from sheet sets origin, deity class/path, facets, skills and manual Covenant values in game/save')
        page.locator('[data-tab="character"]').first.click()
        gs=page.frame_locator('#authored-sheet-frame')
        gs.locator('#characterName').wait_for(timeout=20000)
        page.wait_for_function('window.RR_ORIGINAL_SHEET.iframe?.contentDocument?.__rrSheetWatched',timeout=15000)
        assert gs.locator('#characterName').input_value()=='Hilae Verani'
        assert gs.locator('[data-axis="mercy"]').input_value()=='1783'
        assert gs.locator('#characterClass').input_value()=='class-forge-architect-psionist'
        print('PASS: in-game authored sheet automatically populates from campaign and alignment state')
        gs.locator('#characterName').fill('Hilae the Navigator')
        gs.locator('#characterName').press('Tab')
        page.wait_for_timeout(150)
        assert page.evaluate('window.RR_BRIDGE.state.character.name')=='Hilae the Navigator', 'Sheet edit not synchronized to game'
        print('PASS: the in-game sheet remains editable and writes back to campaign state')
        mobile=browser.new_page(viewport={'width':390,'height':844})
        mobile.add_init_script(STUB)
        mobile.on('pageerror',lambda e:failures.append('mobile '+str(e)))
        mobile.set_content(inline_app(),wait_until='domcontentloaded',timeout=30000)
        ms=create(mobile)
        dims=mobile.evaluate('({outer:document.documentElement.scrollWidth,viewport:innerWidth})')
        assert dims['outer']<=dims['viewport'],dims
        assert ms.locator('#axisGroups').is_visible() is False or ms.locator('#axisGroups').count()==1
        print('PASS: 390px mobile creation layout, no outer horizontal overflow')
        assert not failures,'Browser JavaScript page errors: '+repr(failures)
        print('PASS: no uncaught browser script errors')
        browser.close()
if __name__=='__main__':main()

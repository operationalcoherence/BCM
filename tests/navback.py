"""v354: the browser's Back and Forward through tabs, Mapping Context questions, card full screen and a walk.
Usage: python3 -I navback.py WORKBOOK.json"""
import json, sys
from playwright.sync_api import sync_playwright
SRC = open('../gsm-preview.js', 'rb').read(); REL = open('../gsm-relief.js', 'rb').read()
HTML = b'<!doctype html><html><head><meta charset="utf-8"></head><body><div id="gsm-mount">L</div><script>window.GSM_ESRI_KEY="";var t=document.createElement("script");t.src="http://t.local/gsm-preview.js";document.body.appendChild(t);</script></body></html>'
OUT=[]
def ok(c, m): print(('PASS ' if c else 'FAIL ') + m)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
    wb = json.load(open(sys.argv[1]))['data']; pg = b.new_page(viewport={'width': 1500, 'height': 950}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    def route(r):
        u = r.request.url
        if u.startswith('http://t.local/gsm-preview.js'): r.fulfill(status=200, content_type='application/javascript', body=SRC)
        elif u.startswith('http://t.local/gsm-relief.js'): r.fulfill(status=200, content_type='application/javascript', body=REL)
        elif u.startswith('http://t.local/'): r.fulfill(status=200, content_type='text/html', body=HTML)
        else: r.abort()
    pg.route('**/*', route)
    pg.add_init_script("localStorage.setItem('groundsmith-web-v1',%s);localStorage.setItem('groundsmith-web-welcomed','1');localStorage.setItem('groundsmith-web-privacy',JSON.stringify({solo:{v:'9999'},join:{v:'9999'},lead:{v:'9999'}}));localStorage.setItem('groundsmith-web-tab','5');" % json.dumps(json.dumps(wb)))
    pg.goto('http://t.local/start'); pg.goto('http://t.local/'); pg.wait_for_selector('#gsm'); pg.wait_for_timeout(1500)
    st = lambda: pg.evaluate("[window.gsmTabGet(), window.gsmCStepGet(), window.gsmMStepGet(), history.length, location.pathname]")
    print('start', st())
    def clicktab(v): pg.click('#gsm .jump .jrow:first-child button[data-v="%d"]' % v); pg.wait_for_timeout(400)
    clicktab(0); pg.click('#gsm-cnx'); pg.wait_for_timeout(300); pg.click('#gsm-cnx'); pg.wait_for_timeout(300)
    print('ctx q2', st())
    clicktab(2); clicktab(4)
    print('ta', st())
    pg.go_back(); pg.wait_for_timeout(500); s=st(); ok(s[0]==2, 'Back: Taking Action -> Landscape Analysis %s' % s)
    pg.go_back(); pg.wait_for_timeout(500); s=st(); ok(s[0]==0 and s[1]==2, 'Back: -> Mapping Context question 2 %s' % s)
    pg.go_back(); pg.wait_for_timeout(500); s=st(); ok(s[0]==0 and s[1]==1, 'Back: -> question 1 %s' % s)
    pg.go_forward(); pg.wait_for_timeout(500); s=st(); ok(s[0]==0 and s[1]==2, 'Forward: -> question 2 %s' % s)
    pg.go_back(); pg.go_back(); pg.wait_for_timeout(500); s=st(); ok(s[0]==0 and s[1]==0, 'Back: -> goal step %s' % s)
    pg.go_back(); pg.wait_for_timeout(500); s=st(); ok(s[0]==5, 'Back: -> Start Here %s' % s)
    pg.go_back(); pg.wait_for_timeout(800); ok(pg.evaluate("location.pathname")=='/start', 'Back from the first page leaves BCM: %s' % pg.evaluate("location.pathname"))
    pg.go_forward(); pg.wait_for_selector('#gsm'); pg.wait_for_timeout(1500)
    # card full screen and walk
    pg.evaluate("window.gsmTab(4)"); pg.wait_for_timeout(1200)
    n = pg.evaluate("document.querySelectorAll('#gsm .coa').length"); CI=-1
    for i in range(n):
        pg.evaluate("i=>{var c=document.querySelectorAll('#gsm .coa')[i];c.scrollIntoView()}", i); pg.wait_for_timeout(1500)
        if pg.evaluate("i=>[...document.querySelectorAll('#gsm .coa')[i].querySelectorAll('.grel .wgo')].some(b=>b.style.display!=='none')", i): CI=i; break
    print('walk card', CI)
    c = pg.query_selector_all('#gsm .coa')[CI]
    fsb = c.query_selector('.gtfsb'); fsb.click(); pg.wait_for_timeout(800)
    ok(pg.evaluate("i=>document.querySelectorAll('#gsm .coa')[i].classList.contains('gtfs-on')", CI), 'card full screen opens')
    pg.go_back(); pg.wait_for_timeout(800)
    ok(not pg.evaluate("i=>document.querySelectorAll('#gsm .coa')[i].classList.contains('gtfs-on')", CI), 'Back closes card full screen')
    ok(pg.evaluate("window.gsmTabGet()")==4, 'still on Taking Action')
    W = "i=>{var g=document.querySelectorAll('#gsm .coa')[i].querySelector('.grel');var c=g.querySelector('.tourcap');return [g.classList.contains('walking'), document.querySelectorAll('#gsm .coa')[i].classList.contains('gtfs-on'), ((c.querySelector('.tt')||{}).textContent||'').slice(0,40)]}"
    c.query_selector('.grel .wgo').evaluate('e=>e.click()'); pg.wait_for_timeout(2000)
    print(' walk start', pg.evaluate(W, CI))
    nx = lambda: pg.evaluate("i=>document.querySelectorAll('#gsm .coa')[i].querySelector('.grel .walkbar .wnx').click()", CI)
    nx(); pg.wait_for_timeout(700); nx(); pg.wait_for_timeout(700)
    s3 = pg.evaluate(W, CI); print(' step 3', s3)
    pg.go_back(); pg.wait_for_timeout(800); s2 = pg.evaluate(W, CI); print(' back', s2); ok(s2[0] and s2[2]!=s3[2], 'Back steps back in the walk')
    pg.go_back(); pg.wait_for_timeout(800); s1 = pg.evaluate(W, CI); print(' back', s1); ok(s1[0], 'Back again: still walking, step 1')
    pg.go_back(); pg.wait_for_timeout(1200); s0 = pg.evaluate(W, CI); print(' back', s0); ok(not s0[0] and not s0[1], 'Back again ends the walk and its full screen')
    ok(pg.evaluate("window.gsmTabGet()")==4, 'still on Taking Action')
    # walk ended by Stop walking, then Back goes to the previous tab
    c.query_selector('.grel .wgo').evaluate('e=>e.click()'); pg.wait_for_timeout(1500); nx(); pg.wait_for_timeout(600)
    pg.keyboard.press('Escape'); pg.wait_for_timeout(1500)
    print(' after Escape', pg.evaluate(W, CI))
    pg.go_back(); pg.wait_for_timeout(900); s=st(); ok(s[0]!=4, 'after a walk is closed by hand, Back goes to the previous page %s' % s)
    for e in dict.fromkeys(errs): print('  !!', e[:300])
    b.close()

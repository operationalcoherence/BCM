"""v356: Open workbook and Clear ask in a pop-out over the page, on every tab; Replace loads the new workbook; Clear empties it and reloads.
Usage: python3 -I tests/v356.py      (prints PASS/FAIL per case)"""
import json, os
from playwright.sync_api import sync_playwright
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..') + '/'
SRC = open(R + 'gsm-preview.js', 'rb').read(); REL = open(R + 'gsm-relief.js', 'rb').read()
HTML = b'<!doctype html><html><head><meta charset="utf-8"></head><body><div id="gsm-mount">L</div><script>window.GSM_ESRI_KEY="";var t=document.createElement("script");t.src="http://t.local/gsm-preview.js";document.body.appendChild(t);</script></body></html>'
A = json.load(open(R + 'tests/wb_clinic.json'))['data']
B = json.load(open(R + 'tests/wb_broadview_spatial.json')); B = B.get('data', B); B['goal'] = 'ZZ other goal'
FB = '/tmp/v356_b.json'; open(FB, 'w').write(json.dumps({'app': 'groundsmith', 'data': B}))
res = []
def ok(name, c): res.append(c); print(('PASS ' if c else 'FAIL ') + name)
def boot(p, tab):
    b = p.chromium.launch(executable_path='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome', args=['--no-sandbox'])
    pg = b.new_page(viewport={'width': 1300, 'height': 900})
    def route(r):
        u = r.request.url
        if u == 'http://t.local/': r.fulfill(status=200, content_type='text/html', body=HTML)
        elif u.startswith('http://t.local/gsm-preview.js'): r.fulfill(status=200, content_type='application/javascript', body=SRC)
        elif u.startswith('http://t.local/gsm-relief.js'): r.fulfill(status=200, content_type='application/javascript', body=REL)
        else: r.abort()
    pg.route('**/*', route)
    pg.add_init_script("if(!sessionStorage.getItem('seeded')){sessionStorage.setItem('seeded','1');localStorage.setItem('groundsmith-web-v1',%s);localStorage.setItem('groundsmith-web-welcomed','1');localStorage.setItem('groundsmith-web-privacy',JSON.stringify({solo:{v:'9999'},join:{v:'9999'},lead:{v:'9999'}}));}" % json.dumps(json.dumps(A)))
    pg.goto('http://t.local/'); pg.wait_for_timeout(2500)
    pg.evaluate('window.gsmTab(%d)' % tab); pg.wait_for_timeout(500)
    return b, pg
GOAL = "JSON.parse(localStorage.getItem('groundsmith-web-v1')||'{}').goal||''"
def inview(pg, sel):
    return pg.evaluate("(()=>{var r=document.querySelector('%s').getBoundingClientRect();return r.width>0&&r.top>=0&&r.bottom<=innerHeight})()" % sel)
with sync_playwright() as p:
    for tab in (5, 0, 1, 2, 4):
        b, pg = boot(p, tab)
        y0 = pg.evaluate('pageYOffset')
        pg.set_input_files('#gsm-file', FB); pg.wait_for_timeout(500)
        ok('tab %d: open asks in a pop-out, in view' % tab, inview(pg, '#gsm-oconfirm') and inview(pg, '#gsm-oyes') and pg.evaluate("document.getElementById('gsm-cback').classList.contains('show')"))
        ok('tab %d: page did not jump away' % tab, pg.evaluate('pageYOffset') == y0)
        if tab == 2: pg.screenshot(path='/tmp/v356_open.png')
        if tab == 0:
            pg.keyboard.press('Escape'); pg.wait_for_timeout(200)
            ok('Escape closes and keeps mine', not pg.evaluate("document.getElementById('gsm-oconfirm').classList.contains('show')") and 'Broad Street' in pg.evaluate(GOAL))
            b.close(); continue
        if tab == 1:
            pg.mouse.click(20, 20); pg.wait_for_timeout(200)
            ok('click outside closes and keeps mine', not pg.evaluate("document.getElementById('gsm-oconfirm').classList.contains('show')") and 'Broad Street' in pg.evaluate(GOAL))
            b.close(); continue
        pg.click('#gsm-oyes'); pg.wait_for_timeout(2500)
        ok('tab %d: Replace loads the opened workbook' % tab, pg.evaluate(GOAL) == 'ZZ other goal' and pg.evaluate("document.querySelector('#gsm .goal').value") == 'ZZ other goal')
        b.close()
    for tab in (0, 1, 2, 4):
        b, pg = boot(p, tab)
        pg.click('#gsm-clear'); pg.wait_for_timeout(300)
        ok('tab %d: clear asks in a pop-out, in view' % tab, inview(pg, '#gsm-confirm') and inview(pg, '#gsm-yes'))
        if tab == 4: pg.screenshot(path='/tmp/v356_clear.png')
        pg.click('#gsm-yes'); pg.wait_for_timeout(2500)
        ok('tab %d: Clear empties the workbook and the page' % tab, pg.evaluate(GOAL) == '' and pg.evaluate("document.querySelector('#gsm .goal').value") == '' and pg.evaluate("!document.querySelector('#gsm .confirm.show')"))
        b.close()
print('%d/%d PASS' % (sum(res), len(res)))

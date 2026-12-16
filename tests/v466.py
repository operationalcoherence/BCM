"""v466: the problem map comes first, Revisit the goal, the conclusion on Taking Action, the emotion wording, who designs.
Usage: python3 tests/v466.py JS  (reads tests/wb_*.json)"""
import json, os, sys
from playwright.sync_api import sync_playwright
T = os.path.dirname(os.path.abspath(__file__)) + '/'; SRC = open(sys.argv[1], 'rb').read()
HTML = b'<!doctype html><html><head><meta charset="utf-8"></head><body><div id="gsm-mount">L</div><script>window.GSM_ESRI_KEY="";var t=document.createElement("script");t.src="http://t.local/gsm-preview.js";document.body.appendChild(t);</script></body></html>'
bad = []
def ok(n, v): print(' ', 'ok  ' if v else 'FAIL', n); v or bad.append(n)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome', args=['--no-sandbox'])
    for f in ('wb_empty.json', 'wb_1120.json', 'wb_broadview_spatial.json', 'wb_clinic.json'):
        pg = b.new_page(viewport={'width': 1100, 'height': 900}); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        def route(r):
            u = r.request.url
            if u == 'http://t.local/': r.fulfill(status=200, content_type='text/html', body=HTML)
            elif 'gsm-preview.js' in u: r.fulfill(status=200, content_type='application/javascript', body=SRC)
            else: r.abort()
        pg.route('**/*', route)
        pg.add_init_script("localStorage.setItem('groundsmith-web-v1',%s);localStorage.setItem('groundsmith-web-welcomed','1');localStorage.setItem('groundsmith-web-privacy',JSON.stringify({solo:{v:'9999'},join:{v:'9999'},lead:{v:'9999'}}));" % json.dumps(json.dumps(json.load(open(T + f))['data'])))
        pg.goto('http://t.local/'); pg.wait_for_selector('#gsm', timeout=25000); pg.wait_for_timeout(700); print('==', f)
        vis = lambda s: pg.evaluate("s=>{const e=document.querySelector(s);return !!e&&e.offsetParent!==null}", s)
        pg.evaluate('window.gsmTab(1)'); pg.evaluate('window.gsmMStep(1)'); pg.wait_for_timeout(400)
        pl = 'spatial' in f
        ok('place search showing', vis('#gsm-q')); ok('the right map showing', vis('#gsm-mz') != pl)
        ok('no "line map" left', 'line map' not in pg.evaluate("()=>document.getElementById('gsm').textContent.toLowerCase()"))
        pg.evaluate('window.gsmTab(4)'); pg.wait_for_timeout(3500)
        ok('conclusion on Taking Action only where there is one', vis('.gsmcon') == (f != 'wb_empty.json'))
        t = pg.evaluate("()=>(document.querySelector('.gsmcon')||{textContent:''}).textContent"); ok('conclusion never says you', not any(w in ' ' + t.lower() for w in (' you ', ' your ')))
        all_ = pg.evaluate("()=>document.getElementById('gsm').textContent"); ok('"this reverses" gone', 'this reverses' not in all_)
        if f == 'wb_1120.json': ok('who designs, and what', 'Settle who does the designing first' in all_ and 'Settle who designs it first' not in all_)
        pg.click('#gsm-jsub [data-goal]'); pg.wait_for_timeout(500)
        ok('Revisit the goal lands on the goal', pg.evaluate("()=>{const g=document.querySelector('#gsm textarea.goal'),r=g.getBoundingClientRect();return window.gsmTabGet()===0&&document.activeElement===g&&r.top>0&&r.bottom<innerHeight}"))
        pg.evaluate('window.gsmTab(2)'); pg.wait_for_timeout(600); ok('conclusion not on Landscape Analysis', not vis('.gsmcon')); ok('v469: How to read the landscape is on the page once, where there is a bare landscape', pg.evaluate("()=>{const b=document.querySelector('.gtbare .bri');return b?document.querySelectorAll('.gsmread').length===1:true}")); ok('no page errors', not errs); errs and print(errs)
        pg.close()
    b.close()
print('ALL PASS' if not bad else 'SOME FAILED'); sys.exit(bool(bad))

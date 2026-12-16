"""v339: shared start-up for the project leader scripts. Opens the sample project (20 people) on fake Firebase and
waits for At a glance to be read.  from leadlib import boot;  pw, b, pg, errs = boot(JS, WIDTH)"""
import os, time
from playwright.sync_api import sync_playwright
_T = os.path.dirname(os.path.abspath(__file__))
_S = open(os.path.join(_T, 'samplepj.py')).read()
HTML = eval(_S.split('HTML = ', 1)[1].split('\n')[0])
APP = eval(_S.split('APP = ', 1)[1].split('\n')[0])
AUTH = _S.split("AUTH = b'''")[1].split("'''")[0].encode()
FS = _S.split("FS = b'''")[1].split("'''")[0].encode()
def boot(JS, W, H=900, wait=True, sample=None):
    SRC = open(JS, 'rb').read(); ROOT = os.path.dirname(os.path.abspath(JS))
    REL = open(os.path.join(ROOT, 'gsm-relief.js'), 'rb').read()
    SAMPLE = open(os.path.join(ROOT, 'tests', 'sample_project_fuel_break.json'), 'rb').read()
    if sample: SAMPLE = sample  # v456: a changed copy of the sample project (bytes)
    pw = sync_playwright().start()
    b = pw.chromium.launch(executable_path='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
    pg = b.new_page(viewport={'width': W, 'height': H}, is_mobile=W < 600, has_touch=W < 600); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e).split('\n')[0]))
    def route(r):
        u = r.request.url
        if u.split('#')[0].split('?')[0] == 'http://t.local/': r.fulfill(status=200, content_type='text/html', body=HTML)
        elif u.startswith('http://t.local/gsm-preview.js'): r.fulfill(status=200, content_type='application/javascript', body=SRC)
        elif u.startswith('http://t.local/gsm-relief.js'): r.fulfill(status=200, content_type='application/javascript', body=REL)
        elif u.startswith('http://t.local/tests/sample_project_fuel_break.json'): r.fulfill(status=200, content_type='application/json', body=SAMPLE)
        elif u.endswith('/firebase-app.js'): r.fulfill(status=200, content_type='application/javascript', body=APP, headers={'access-control-allow-origin': '*'})
        elif u.endswith('/firebase-auth.js'): r.fulfill(status=200, content_type='application/javascript', body=AUTH, headers={'access-control-allow-origin': '*'})
        elif u.endswith('/firebase-firestore.js'): r.fulfill(status=200, content_type='application/javascript', body=FS, headers={'access-control-allow-origin': '*'})
        else: r.abort()
    pg.route('**/*', route)
    pg.add_init_script("if(!sessionStorage.getItem('i')){sessionStorage.setItem('i','1');localStorage.setItem('groundsmith-web-welcomed','1');localStorage.setItem('groundsmith-web-privacy',JSON.stringify({solo:{v:'9999'},join:{v:'9999'},lead:{v:'9999'}}));}")
    pg.goto('http://t.local/?f8test=1'); pg.wait_for_selector('#gsm-wlead', timeout=25000)
    pg.evaluate("()=>document.querySelector('#gsm-wlead').click()"); pg.wait_for_timeout(500); pg.click('[data-l=signin]'); pg.wait_for_timeout(1500)
    pg.click('[data-l=open]'); pg.wait_for_timeout(1500)
    if wait:
        t0 = time.time()
        try:
            pg.wait_for_selector('#gsm-lstory .lsb', state='attached', timeout=90000); pg.wait_for_timeout(3000)
            print('glance read in %.1fs' % (time.time() - t0))
        except Exception as e: print('glance not read', str(e)[:120])
    return pw, b, pg, errs

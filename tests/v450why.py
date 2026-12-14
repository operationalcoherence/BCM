"""v450: WHY IT BEHAVES THIS WAY off Landscape Analysis; TWO WAYS OF RUNNING asked under Q.6.
Usage: python3 -I tests/v450why.py [WORKBOOK.json ...]"""
import json, os, re, sys
from playwright.sync_api import sync_playwright
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..') + '/'
SRC = open(R + 'gsm-preview.js', 'rb').read(); REL = open(R + 'gsm-relief.js', 'rb').read()
HTML = b'<!doctype html><html><head><meta charset="utf-8"></head><body><div id="gsm-mount">L</div><script>window.GSM_ESRI_KEY="";var t=document.createElement("script");t.src="http://t.local/gsm-preview.js";document.body.appendChild(t);</script></body></html>'
import io

FILES = sys.argv[1:] or [R + 'tests/' + f for f in ('wb_1120.json', 'wb_clinic.json', 'fuel_break_20.json', 'wb_big.json', 'wb_broadview_spatial.json')]
ok_all = True
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
    for f in FILES:
        d = json.load(open(f))['data']; name = os.path.basename(f)
        for vw in (1280, 390):
            pg = b.new_page(viewport={'width': vw, 'height': 900}); errs = []
            pg.on('pageerror', lambda e: errs.append(str(e).split('\n')[0]))
            def route(r):
                u = r.request.url
                if u == 'http://t.local/': r.fulfill(status=200, content_type='text/html', body=HTML)
                elif u.startswith('http://t.local/gsm-preview.js'): r.fulfill(status=200, content_type='application/javascript', body=SRC)
                elif u.startswith('http://t.local/gsm-relief.js'): r.fulfill(status=200, content_type='application/javascript', body=REL)
                else: r.abort()
            pg.route('**/*', route)
            pg.add_init_script("localStorage.setItem('groundsmith-web-v1',%s);localStorage.setItem('groundsmith-web-welcomed','1');localStorage.setItem('groundsmith-web-privacy',JSON.stringify({solo:{v:'9999'},join:{v:'9999'},lead:{v:'9999'}}));" % json.dumps(json.dumps(d)))
            pg.goto('http://t.local/'); pg.wait_for_selector('#gsm', timeout=25000)
            pg.evaluate('window.gsmTab(2)'); pg.wait_for_timeout(5000)
            A = pg.evaluate("document.querySelector('#gsm-pat').innerText")
            built = pg.evaluate("!!document.querySelector('#gsm-pat .plab.whyx')")
            fv = pg.evaluate("(window.gsmFind&&window.gsmFind().why&&window.gsmFind().why.v||[]).length")
            ck = [('WHY IT BEHAVES THIS WAY not shown', 'WHY IT BEHAVES THIS WAY' not in A.upper(), ''),
                  ('still read as data when built', (not built) or fv > 0, fv),
                  ('seven-question box shown', 'Q.6' in A and 'Q.1' in A, '')]
            two = pg.evaluate("!!document.querySelector('#gsm-pat .sqr[data-q=\"6\"] .sqask .ech')")
            hidden_two = pg.evaluate("[...document.querySelectorAll('#gsm-pat .sread .srl')].some(x=>x.textContent.trim()==='TWO WAYS OF RUNNING')")
            ck.append(('two ways: question under Q.6 when the card exists', two == hidden_two, (two, hidden_two)))
            if two and vw == 1280:
                ck.append(('question visible', 'Which ways stay?' in A and 'Only 2 stays' in A, ''))
                pg.evaluate("[...document.querySelectorAll('#gsm-pat .sqr[data-q=\"6\"] .ech')].find(b=>/both stay/.test(b.textContent)).click()"); pg.wait_for_timeout(3500)
                A2 = pg.evaluate("document.querySelector('#gsm-pat').innerText")
                ck.append(('answered: says so, with a way to change it', 'You said both ways stay' in A2 and 'Change your answer' in A2, ''))
                pg.evaluate("[...document.querySelectorAll('#gsm-pat .sqr[data-q=\"6\"] a')].find(a=>/Change your answer/.test(a.textContent)).click()"); pg.wait_for_timeout(3500)
                A3 = pg.evaluate("document.querySelector('#gsm-pat').innerText")
                ck.append(('change your answer asks again', 'Which ways stay?' in A3, ''))
            ow = pg.evaluate("document.documentElement.scrollWidth > window.innerWidth + 1")
            ck.append(('no overflow', not ow, ''))
            ck.append(('no page errors', not errs, errs[:2]))
            for lab, ok, why in ck:
                ok_all &= ok; print('PASS' if ok else 'FAIL', name, vw, '-', lab, '' if ok else why)
            pg.close()
print('ALL PASS' if ok_all else 'SOME FAILED')

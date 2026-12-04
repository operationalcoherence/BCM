"""v361: TWO WAYS made plain; designing-for-the-context label; hard-ground line tied to its questions; goal end state named with context; "plans" defined as what you would design; research-to-practice note.
Usage: python3 -I tests/v361.py [WORKBOOK.json ...]"""
import json, os, re, sys
from playwright.sync_api import sync_playwright
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..') + '/'
SRC = open(R + 'gsm-preview.js', 'rb').read(); REL = open(R + 'gsm-relief.js', 'rb').read()
HTML = b'<!doctype html><html><head><meta charset="utf-8"></head><body><div id="gsm-mount">L</div><script>window.GSM_ESRI_KEY="";var t=document.createElement("script");t.src="http://t.local/gsm-preview.js";document.body.appendChild(t);</script></body></html>'
FILES = sys.argv[1:] or [R + 'tests/' + f for f in ('wb_1120.json', 'fuel_break_20.json', 'wb_big.json')]
ok_all = True
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
    for f in FILES:
        d = json.load(open(f))['data']; name = os.path.basename(f)
        pg = b.new_page(viewport={'width': 1300, 'height': 900}); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e).split('\n')[0]))
        pg.on('console', lambda m: m.type == 'error' and 'Failed to load' not in m.text and errs.append(m.text[:120]))
        def route(r):
            u = r.request.url
            if u == 'http://t.local/': r.fulfill(status=200, content_type='text/html', body=HTML)
            elif u.startswith('http://t.local/gsm-preview.js'): r.fulfill(status=200, content_type='application/javascript', body=SRC)
            elif u.startswith('http://t.local/gsm-relief.js'): r.fulfill(status=200, content_type='application/javascript', body=REL)
            else: r.abort()
        pg.route('**/*', route)
        pg.add_init_script("localStorage.setItem('groundsmith-web-v1',%s);localStorage.setItem('groundsmith-web-welcomed','1');localStorage.setItem('groundsmith-web-privacy',JSON.stringify({solo:{v:'9999'},join:{v:'9999'},lead:{v:'9999'}}));" % json.dumps(json.dumps(d)))
        pg.goto('http://t.local/'); pg.wait_for_selector('#gsm', timeout=25000)
        txt = {}
        for t in (5, 2, 4):
            pg.evaluate('window.gsmTab(%d)' % t); pg.wait_for_timeout(5000)
            txt[t] = pg.evaluate("document.querySelector('#gsm').innerText")
        A, T = txt[2], txt[4]
        goalend = 'complex adaptive system' in d.get('goal', '')
        checks = [
            ('research-to-practice note on Start Here', 'A RESEARCH-TO-PRACTICE PROJECT' in txt[5] and 'Vigneaux (2026)' in txt[5], ''),
            ('column label renamed', 'WHAT YOU WOULD DESIGN FOR THAT CONTEXT' not in A, ''),
            ('no "your plans" anywhere', not re.search(r'\b[Yy]our plans\b|\bThe plans\b', A + T), re.findall(r'.{40}[Yy]our plans.{20}', A + T)[:2]),
            ('no "Some of the ground already helps"', 'of the ground already helps' not in T, ''),
            ('hard-ground line names questions', 'something you would do, placed in hard ground' not in A, ''),
            ('no "of them carry indifference"', 'of them carry indifference' not in A, ''),
            ('goal end state said with context', (not goalend) or ('the transition to a complex adaptive system' in T and not re.search(r'(toward|of|expect) the complex adaptive system', T)), re.findall(r'.{30}the complex adaptive system.{20}', T)[:2]),
            ('two ways card quotes its sentence', ('TWO WAYS OF RUNNING' not in A) or ('Is the goal two ways of working' in A), ''),
            ('no page errors', not errs, errs[:2]),
        ]
        for lab, ok, why in checks:
            ok_all &= ok; print('PASS' if ok else 'FAIL', name, '-', lab, '' if ok else why)
        pg.close()
print('ALL PASS' if ok_all else 'SOME FAILED')

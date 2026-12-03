"""v360: the map's phrase readings (THE HIGH GROUND, THE LOW GROUND, WHAT KEEPS IT THIS WAY) are told as stories:
no quoted fragment in the title, no note numbers in the story (they move to "read more").
Usage: python3 -I tests/v360.py [WORKBOOK.json ...]"""
import json, os, re, sys
from playwright.sync_api import sync_playwright
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..') + '/'
SRC = open(R + 'gsm-preview.js', 'rb').read(); REL = open(R + 'gsm-relief.js', 'rb').read()
HTML = b'<!doctype html><html><head><meta charset="utf-8"></head><body><div id="gsm-mount">L</div><script>window.GSM_ESRI_KEY="";var t=document.createElement("script");t.src="http://t.local/gsm-preview.js";document.body.appendChild(t);</script></body></html>'
FILES = sys.argv[1:] or [R + 'tests/' + f for f in ('fuel_break_20.json', 'wb_clinic.json', 'wb_big.json')]
JS = r"""() => [...document.querySelectorAll('#gsm .rd')].map(e => {
  const b = e.querySelector('b'), d = b.nextElementSibling;
  return {t: b.textContent, s: d.firstChild ? d.firstChild.textContent : '', m: (d.parentNode.lastElementChild || {}).textContent || ''};
})"""
ok_all = True
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
    for f in FILES:
        d = json.load(open(f))['data']; name = os.path.basename(f)
        pg = b.new_page(viewport={'width': 1300, 'height': 900}); errs = []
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
        pg.evaluate('window.gsmTab(2)'); pg.wait_for_timeout(4500)
        rows = pg.evaluate(JS)
        ph = [r for r in rows if re.search(r'(has footing|holds the landscape down|told two ways|pull both ways)$', r['t'])]
        checks = [
            ('phrase readings found', len(ph) > 0, len(ph)),
            ('no old fragment titles', not [r for r in rows if re.search(r'stands on both kinds of ground|holds the ground down$|^“.*” has footing', r['t'])], ''),
            ('no note numbers in the phrase stories', not [r for r in ph if re.search(r'\b[NP]\d+\b', r['s'])], [r['s'][:80] for r in ph if re.search(r'\b[NP]\d+\b', r['s'])][:2]),
            ('note numbers kept under read more', all(re.search(r'\b[NP]\d+\b', r['m']) for r in ph), ''),
            ('no page errors', not errs, errs[:2]),
        ]
        for lab, ok, why in checks:
            ok_all &= ok; print('PASS' if ok else 'FAIL', name, '-', lab, '' if ok else why)
        pg.close()
print('ALL PASS' if ok_all else 'SOME FAILED')

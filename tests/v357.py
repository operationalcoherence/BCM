"""v357: stories, not fragments (Gregory, 1 Dec 2026). Checks on Taking Action and Landscape Analysis that the visible
text outside Evidence / Which notes / The notes behind it carries no note numbers or bracketed question numbers, that
WHERE THE READING SPLITS is a story, and that the Evidence folds still hold the notes.
Usage: python3 -I tests/v357.py [WORKBOOK.json ...]   (defaults: fuel_break_20.json wb_clinic.json wb_big.json)"""
import json, os, re, sys
from playwright.sync_api import sync_playwright

R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..') + '/'
SRC = open(R + 'gsm-preview.js', 'rb').read()
REL = open(R + 'gsm-relief.js', 'rb').read()
HTML = b'<!doctype html><html><head><meta charset="utf-8"></head><body><div id="gsm-mount">L</div><script>window.GSM_ESRI_KEY="";var t=document.createElement("script");t.src="http://t.local/gsm-preview.js";document.body.appendChild(t);</script></body></html>'
FILES = sys.argv[1:] or [R + 'tests/fuel_break_20.json', R + 'tests/wb_clinic.json', R + 'tests/wb_big.json']
ID = re.compile(r'\b[NP]\d+\b|\(Q\.\d')

# visible card text outside the folds that keep evidence
JS_TA = r"""() => [...document.querySelectorAll('#gsm .coa')].map(c => {
  const parts = [...c.querySelectorAll('.hd .taact, .bd .tastrip > div')].filter(e => !e.closest('.taev, .tswn'));
  return parts.map(e => e.innerText).join(' | ');
})"""
JS_SPLIT = r"""() => { const s = document.querySelector('#gsm .tsstory'); return [s ? s.innerText : '', !!document.querySelector('#gsm .tswn'), document.querySelector('#gsm').innerText.indexOf('Each split, and the cards it lands on') >= 0]; }"""
JS_EV = r"""() => [...document.querySelectorAll('#gsm .coa .taev')].some(e => /\bN\d+\b|\bP\d+\b/.test(e.textContent))"""
JS_AN = r"""() => [...document.querySelectorAll('#gsm .sread .srm')].map(e => e.innerText)"""

ok_all = True
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
    for f in FILES:
        d = json.load(open(f))['data']
        pg = b.new_page(viewport={'width': 1300, 'height': 900})
        errs = []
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
        pg.evaluate('window.gsmTab(2)'); pg.wait_for_timeout(3500)
        an = pg.evaluate(JS_AN)
        pg.evaluate('window.gsmTab(4)'); pg.wait_for_timeout(4500)
        ta = pg.evaluate(JS_TA)
        sp = pg.evaluate(JS_SPLIT)
        ev = pg.evaluate(JS_EV)
        name = os.path.basename(f)
        checks = [
            ('card tops carry no note numbers', [t for t in ta if ID.search(t)] == []),
            ('Landscape Analysis readings carry no note numbers', [t for t in an if ID.search(t)] == []),
            ('the splits list of fragments is gone', not sp[2]),
            ('splits: a story when there are splits', (not sp[1]) or len(sp[0].split()) > 20),
            ('Evidence still names the notes', ev or not ta),
            ('no page errors', not errs),
        ]
        for lab, ok in checks:
            ok_all &= ok
            print('PASS' if ok else 'FAIL', name, '-', lab)
            if not ok and 'note numbers' in lab:
                for t in (ta if 'card' in lab else an):
                    ID.search(t) and print('    ', t[:300].replace('\n', ' '))
        errs and print('   ', errs[:3])
        pg.close()
print('ALL PASS' if ok_all else 'SOME FAILED')

"""Answer key for Taking Action (v452): do the cards say what Landscape Analysis already knows, in the right place and
order, and stay silent where a reading is absent? Expectations are in takey.json, written from the workbooks' readings.

    python3 takey.py ../gsm-preview.js          # prints each miss and "TAKING ACTION KEY n of m"

A check is one of: card + line + must / mustnot (a pattern over that line on the matching cards; "." is every card),
before (the first card comes ahead of the second on the page), nocard (no card title matches), page (must / mustnot over THE TEST, v454).
A workbook named "file.json#Q2=1" has TWO WAYS OF RUNNING answered (1, 2, or y for both) on that question (v453)."""
import json, os, re, sys
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = open(sys.argv[1], 'rb').read()
KEY = json.load(open(os.path.join(HERE, 'takey.json')))
HTML = b'<!doctype html><html><head><meta charset="utf-8"></head><body><div id="gsm-mount">L</div><script>window.GSM_ESRI_KEY="";var t=document.createElement("script");t.src="http://t.local/gsm-preview.js";document.body.appendChild(t);</script></body></html>'
GET = """()=>[...document.querySelectorAll('#gsm-pat .coa')].map(c=>{const o={t:(c.querySelector('.taact')||{}).textContent||''};
for(const k of ['tafmr','tacond','tawy','tawatch','tagoalr']){const e=c.querySelector('.bd > .tastrip > .'+k);o[k]=e?e.textContent.replace(/\\s+/g,' ').trim():''}return o})"""
ok = n = 0; errs = []
with sync_playwright() as p:
    b = p.chromium.launch()
    for w, checks in KEY.items():
        f, _, a = w.partition('#')
        wb = json.load(open(os.path.join(HERE, f)))['data']
        if a: wb['asks'] = dict(wb.get('asks') or {}, **{'mode|' + a.split('=')[0]: a.split('=')[1]})
        pg = b.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.route('**/*', lambda r: r.fulfill(body=HTML, content_type='text/html') if r.request.url.rstrip('/') == 'http://t.local'
                 else r.fulfill(body=SRC, content_type='application/javascript') if r.request.url.endswith('gsm-preview.js') else r.abort())
        pg.add_init_script("localStorage.setItem('groundsmith-web-v1',%s);localStorage.setItem('groundsmith-web-welcomed','1');localStorage.setItem('groundsmith-web-privacy',JSON.stringify({solo:{v:'9999'},join:{v:'9999'},lead:{v:'9999'}}));" % json.dumps(json.dumps(wb)))
        pg.goto('http://t.local/'); pg.wait_for_selector('#gsm', timeout=20000); pg.wait_for_timeout(1000)
        pg.evaluate('window.gsmTab(4)'); pg.wait_for_timeout(1500)
        C = pg.evaluate(GET); TST = pg.evaluate("()=>((document.querySelector('#gsm-pat .tatst')||{}).textContent||'')"); TST = re.sub(r'\s+', ' ', TST); pg.close()
        at = lambda rx: next((i for i, c in enumerate(C) if re.search(rx, c['t'])), None)
        for k in checks:
            n += 1
            if 'page' in k: good = bool(TST) and (re.search(k['must'], TST) is not None if 'must' in k else not re.search(k['mustnot'], TST))
            elif 'nocard' in k: good = bool(C) and at(k['nocard']) is None
            elif 'before' in k:
                i, j = at(k['before'][0]), at(k['before'][1]); good = i is not None and j is not None and i < j
            else:
                M = [c for c in C if re.search(k['card'], c['t'])]
                good = bool(M) and (all(not re.search(k['mustnot'], c[k['line']]) for c in M) if 'mustnot' in k else re.search(k['must'], M[0][k['line']]) is not None)
            ok += good
            good or print('MISS', w, '-', k['why'])
    b.close()
errs and print('pageerror', errs[:3])
print('TAKING ACTION KEY %d of %d' % (ok, n))
sys.exit(0 if ok == n and not errs else 1)

"""v358: the folded item lists told as stories (Gregory, 1 Dec 2026: "I don't want any of these fragmented things in my
app. I want stories"). On Landscape Analysis and Taking Action: each of WHAT STANDS OUT, IN THE WORDS, IN YOUR ANSWERS,
NOT ON THE MAP, WHAT IT RESTS ON, WHAT YOU LINKED, WHERE THE CARDS MEET and MORE INFORMATION NEEDED, when shown, opens
with a story that carries no note or question numbers and no cut quotes; the items stay in a closed fold; DOES THIS
SERVE THE GOAL? and WHERE THESE MEET are gone as sections; no card title quotes a sentence; TWO WAYS OF RUNNING names no
question number.
Usage: python3 -I tests/v358.py [WORKBOOK.json ...]   (defaults: fuel_break_20, clinic, big, broadview_spatial)"""
import json, os, re, sys
from playwright.sync_api import sync_playwright

R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..') + '/'
SRC = open(R + 'gsm-preview.js', 'rb').read()
REL = open(R + 'gsm-relief.js', 'rb').read()
HTML = b'<!doctype html><html><head><meta charset="utf-8"></head><body><div id="gsm-mount">L</div><script>window.GSM_ESRI_KEY="";var t=document.createElement("script");t.src="http://t.local/gsm-preview.js";document.body.appendChild(t);</script></body></html>'
FILES = sys.argv[1:] or [R + 'tests/' + f for f in ('fuel_break_20.json', 'wb_clinic.json', 'wb_big.json', 'wb_broadview_spatial.json')]
LABS = ["WHAT STANDS OUT", "IN THE WORDS", "IN YOUR ANSWERS, NOT ON THE MAP", "WHAT IT RESTS ON", "WHAT YOU LINKED", "WHERE THE CARDS MEET", "MORE INFORMATION NEEDED"]
BAD = re.compile(r'\b[NP]\d+\b|Q\.\d|…|\(\s*\)')
JS = r"""(labs) => {
  const o = {gone: [], sec: {}, titles: [], two: ''};
  document.querySelectorAll('#gsm-pat .plab').forEach(p => {
    const t = p.textContent.trim();
    if (/^(DOES THIS SERVE THE GOAL\?|WHERE THESE MEET)/.test(t)) o.gone.push(t);
    const l = labs.find(x => t.indexOf(x) === 0); if (!l) return;
    const s = p.nextElementSibling, st = s && s.querySelector(':scope > .fstory'), f = s && s.querySelector(':scope > details.fsev');
    o.sec[l] = [st ? st.textContent : null, f ? !f.open : null, (p.querySelector('.psum') || {}).textContent || ''];
  });
  o.titles = [...document.querySelectorAll('#gsm .coa .taact')].map(e => e.innerText);
  const pt = document.querySelector('#gsm-pat').innerText, i = pt.indexOf('two ways of running, not one');
  o.two = i < 0 ? '' : pt.slice(i, i + 140);
  return o;
}"""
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
        pg.evaluate('window.gsmTab(4)'); pg.wait_for_timeout(4500)
        o = pg.evaluate(JS, LABS)
        name = os.path.basename(f)
        checks = [('DOES THIS SERVE THE GOAL? and WHERE THESE MEET are gone', not o['gone'])]
        for l, (st, closed, psum) in o['sec'].items():
            checks.append((l + ': opens with a story', bool(st and len(st.split()) >= 8)))
            checks.append((l + ': no numbers or cut quotes in the story', bool(st) and not BAD.search(st)))
            checks.append((l + ': the items sit in a closed fold, or there are none', closed is not False))
            checks.append((l + ': no item count in the heading', 'item' not in psum))
        checks.append(('no card title quotes a sentence', not [t for t in o['titles'] if re.search(r'“(?:\S+\s+){7,}\S+”', t)]))
        checks.append(('two ways of running names no question number', not re.search(r'Q\.\d sets', o['two'])))
        checks.append(('no page errors', not errs))
        for lab, ok in checks:
            ok_all &= ok
            print('PASS' if ok else 'FAIL', name, '-', lab)
        pg.close()
print('ALL PASS' if ok_all else 'SOME FAILED')

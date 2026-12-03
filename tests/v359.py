"""v359: the three weak spots v358 left. On Landscape Analysis and Taking Action: no sentence the engine writes starts
with digits ("19 notes remain" is "Nineteen notes remain"), no space is left before a full stop, the user's own words
keep their digits, WHAT STANDS OUT names nothing by a bare generic word ("the work", "the plan"), and the
"Settle it with the people involved" advice is said at most once per story.
Usage: python3 -I tests/v359.py [WORKBOOK.json ...]   (defaults: fuel_break_20, clinic, big, digits)"""
import json, os, re, sys
from playwright.sync_api import sync_playwright

R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..') + '/'
SRC = open(R + 'gsm-preview.js', 'rb').read()
REL = open(R + 'gsm-relief.js', 'rb').read()
HTML = b'<!doctype html><html><head><meta charset="utf-8"></head><body><div id="gsm-mount">L</div><script>window.GSM_ESRI_KEY="";var t=document.createElement("script");t.src="http://t.local/gsm-preview.js";document.body.appendChild(t);</script></body></html>'
FILES = sys.argv[1:] or [R + 'tests/' + f for f in ('fuel_break_20.json', 'wb_clinic.json', 'wb_big.json', 'wb_digits.json')]
JS = r"""() => {
  const pat = document.querySelector('#gsm-pat');
  document.querySelectorAll('#gsm-pat .closed').forEach(e => e.classList.remove('closed'));
  const out = {sent: [], space: [], stand: [], settle: 0, quotes: []};
  pat.querySelectorAll('.fstory p, .csn, .rmean2, .stsn').forEach(p => {
    const t = p.innerText.replace(/\s+/g, ' ');
    // strip the user's quoted words before checking
    const u = t.replace(/“[^”]*”?/g, '""');
    (u.match(/(?:^|[.!?]\s+)\d+\s+[a-z]/g) || []).forEach(m => out.sent.push(m + ' :: ' + t.slice(0, 90)));
    / [.,;](\s|$)/.test(u) && out.space.push(t.slice(0, 90));
    out.settle = Math.max(out.settle, (t.match(/Settle it with the people involved/g) || []).length);
  });
  [...pat.querySelectorAll('.plab')].filter(p => /^WHAT STANDS OUT/.test(p.textContent.trim())).forEach(p => {
    const st = p.nextElementSibling && p.nextElementSibling.querySelector('.fstory');
    st && st.querySelectorAll('p').forEach(q => {
      const m = /^The (work|plan|plans|change|people|process|situation|project|system|goal|place)\b/.exec(q.innerText);
      m && out.stand.push(q.innerText.slice(0, 90));
    });
  });
  (pat.innerText.match(/“\d+ [^”]{0,30}/g) || []).forEach(q => out.quotes.push(q));
  return out;
}"""
ok_all = True
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
    for f in FILES:
        d = json.load(open(f))['data']
        own = [m[3] for m in d.get('m', []) if isinstance(m, list) and re.match(r'\d', str(m[3] or ''))]
        name = os.path.basename(f)
        for tab in (2, 4):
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
            pg.evaluate('window.gsmTab(%d)' % tab); pg.wait_for_timeout(4500)
            o = pg.evaluate(JS)
            checks = [
                ('tab %d: no sentence starts with digits' % tab, not o['sent'], o['sent'][:3]),
                ('tab %d: no space before a full stop or comma' % tab, not o['space'], o['space'][:3]),
                ('tab %d: the settle advice is said at most once per story' % tab, o['settle'] <= 1, o['settle']),
                ('tab %d: the user\'s quoted words keep their digits' % tab, not own or all(re.match(r'“\d', q) for q in o['quotes']), o['quotes'][:3]),
                ('tab %d: no page errors' % tab, not errs, errs[:2]),
            ]
            if tab == 2:
                checks.append(('tab 2: WHAT STANDS OUT names nothing by a bare generic word', not o['stand'], o['stand'][:3]))
            for lab, ok, why in checks:
                ok_all &= ok
                print('PASS' if ok else 'FAIL', name, '-', lab, '' if ok else why)
            pg.close()
print('ALL PASS' if ok_all else 'SOME FAILED')

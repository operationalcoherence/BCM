"""v440 check: BCM's own search (Ctrl+F). Fails on v439 (no search).
(1) Ctrl+F opens the box and stops the browser's find; a second Ctrl+F closes it; Esc closes it;
(2) matching: a typo, words out of order, a partly typed word, and synonyms find the right row in the right group;
(3) Enter jumps: switches tab, opens the fold the spot sits in (a closed section, a slim card's full reading), lights it,
    and the browser's Back returns to the page you were on; (4) the user's own note is found and opened;
(5) on a phone the search button shows and opens the box; (6) no page errors.
    python3 -I v440search.py ../gsm-preview.js WORKBOOK.json ... [--shot OUT.png]"""
import json, sys
from playwright.sync_api import sync_playwright
JS = sys.argv[1]
SHOT = None
A = sys.argv[2:]
if '--shot' in A:
    i = A.index('--shot'); SHOT = A[i + 1]; A = A[:i] + A[i + 2:]
WBS = A
SRC = open(JS, 'rb').read()
HTML = b'<!doctype html><html><head><meta charset="utf-8"></head><body><div id="gsm-mount">L</div><script>window.GSM_ESRI_KEY="";var t=document.createElement("script");t.src="http://t.local/gsm-preview.js";document.body.appendChild(t);</script></body></html>'
def boot(b, wb, W=1280, H=900, mobile=False):
    pg = b.new_page(viewport={'width': W, 'height': H}, is_mobile=mobile, has_touch=mobile); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
    pg.route('**/*', lambda r: r.fulfill(status=200, content_type='text/html', body=HTML) if r.request.url == 'http://t.local/' else (r.fulfill(status=200, content_type='application/javascript', body=SRC) if 'gsm-preview' in r.request.url else r.abort()))
    pg.add_init_script("localStorage.setItem('groundsmith-web-v1',%s);localStorage.setItem('groundsmith-web-welcomed','1');localStorage.setItem('groundsmith-web-privacy',JSON.stringify({solo:{v:'9999'},join:{v:'9999'},lead:{v:'9999'}}));" % json.dumps(json.dumps(wb)))
    pg.goto('http://t.local/'); pg.wait_for_selector('#gsm'); pg.wait_for_timeout(1800)
    return pg, errs
def query(pg, q):
    pg.fill('.gsmsr input', q); pg.wait_for_timeout(120)
    return pg.evaluate("""()=>{const out=[];let g='';document.querySelectorAll('.gsmsr .sres>*').forEach(x=>{if(x.classList.contains('sg'))g=x.textContent;else if(x.classList.contains('si'))out.push([g,x.querySelector('b').textContent])});return out}""")
def first_in(rows, group, want):
    L = [t for g, t in rows if g.startswith(group)]
    return bool(L) and L[0].lower().startswith(want.lower())
VIS = "(s)=>{const el=document.querySelector('.gsmsr-hit');return el?{vis:el.getClientRects().length>0,txt:el.textContent.slice(0,80),tab:gsmTabGet()}:{vis:false,tab:gsmTabGet()}}"
bad = 0
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome', args=['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader'])
    for WB in WBS:
        wb = json.load(open(WB))['data']; f = []
        pg, errs = boot(b, wb)
        # (1) keys
        pg.keyboard.press('Control+f'); pg.wait_for_timeout(150)
        if not pg.query_selector('.gsmsr'): f.append('Ctrl+F did not open the search')
        pg.keyboard.press('Control+f'); pg.wait_for_timeout(150)
        if pg.query_selector('.gsmsr'): f.append('a second Ctrl+F did not close it')
        pg.keyboard.press('Meta+f'); pg.wait_for_timeout(150)
        if not pg.query_selector('.gsmsr'): f.append('Cmd+F did not open the search')
        pg.keyboard.press('Escape'); pg.wait_for_timeout(150)
        if pg.query_selector('.gsmsr'): f.append('Esc did not close it')
        pg.evaluate("document.querySelectorAll('.gsmsr-hit').forEach(x=>x.classList.remove('gsmsr-hit'));gsmSearch.open()"); pg.wait_for_timeout(150)
        # (2) matching
        checks = [('agression', 'BCM TERMS', 'Aggression'), ('angry', 'BCM TERMS', 'Aggression'), ('feeling', 'BCM TERMS', 'Emotion'),
                  ('indiference ridge', 'BCM TERMS', 'Indifference ridge'), ('change my goal', 'THINGS YOU CAN DO', 'Revise goal'),
                  ('combine', 'THINGS YOU CAN DO', 'Combine workbooks'), ('landscape bare', 'PAGES AND SECTIONS', 'THE BARE LANDSCAPE'),
                  ('bare lands', 'PAGES AND SECTIONS', 'THE BARE LANDSCAPE'), ('hinterland', 'BCM TERMS', 'Hinterlands'),
                  ('placed one way', 'BCM TERMS', 'PLACED ONE WAY'), ('tipping', 'BCM TERMS', 'Tipping point'),
                  ('taking action', 'PAGES AND SECTIONS', 'Taking Action')]
        hasbare = pg.evaluate("[...document.querySelectorAll('#gsm-pat .plab span')].some(x=>x.textContent==='THE BARE LANDSCAPE')")
        for q, g, w in checks:
            if w == 'THE BARE LANDSCAPE' and not hasbare: continue
            r = query(pg, q)
            if not first_in(r, g, w): f.append('%r: wanted %s first under %s, got %s' % (q, w, g, [x for x in r if x[0].startswith(g)][:2] or r[:2]))
        # the user's own note, by three words from it, out of order and one typed short
        note = next((m[3] for m in wb.get('m', []) if m and len(str(m[3] or '').split()) >= 6), None)
        if note:
            ws = [w for w in __import__('re').findall(r'[A-Za-z]{5,}', note)][:3]
            q = ' '.join(reversed(ws[:2])) + ' ' + ws[2][:-1] if len(ws) >= 3 else ' '.join(ws)
            r = query(pg, q)
            if not any(g.endswith('NOTES AND STORIES') for g, t in r): f.append('own note not found for %r' % q)
        # (3) Enter jumps to a section on another page; Back returns
        if hasbare: pg.evaluate("gsmSearch.close()"); pg.evaluate("gsmTab(0)"); pg.wait_for_timeout(400)
        if hasbare:
            pg.evaluate("document.querySelectorAll('.gsmsr-hit').forEach(x=>x.classList.remove('gsmsr-hit'));gsmSearch.open()"); query(pg, 'bare landscape'); pg.keyboard.press('Enter'); pg.wait_for_timeout(700)
            v = pg.evaluate(VIS)
            if not (v['vis'] and v['tab'] in (2, 3)): f.append('Enter on THE BARE LANDSCAPE did not land on it: %s' % v)
            pg.go_back(); pg.wait_for_timeout(800)
            if pg.evaluate("gsmTabGet()") != 0: f.append('Back did not return to Mapping Context (tab %s)' % pg.evaluate("gsmTabGet()"))
        # a closed section opens
        cl = pg.evaluate("(()=>{const s=[...document.querySelectorAll('#gsm-pat .secb.closed')].find(x=>x.previousElementSibling&&x.previousElementSibling.classList.contains('pfold'));return s?s.previousElementSibling.querySelector('span').textContent:null})()")
        if cl:
            pg.evaluate("document.querySelectorAll('.gsmsr-hit').forEach(x=>x.classList.remove('gsmsr-hit'));gsmSearch.open()"); query(pg, cl.lower()); pg.keyboard.press('Enter'); pg.wait_for_timeout(700)
            v = pg.evaluate(VIS)
            op = pg.evaluate("(t)=>{const p=[...document.querySelectorAll('#gsm-pat .plab.pfold')].find(x=>x.querySelector('span').textContent===t);return p&&!p.nextElementSibling.classList.contains('closed')}", cl)
            if not (v['vis'] and op): f.append('closed section %r was not opened and shown: %s' % (cl, v))
        # a slim card's hidden part (LOOKING AHEAD) opens through The full reading
        if pg.evaluate("!!document.querySelector('.coa.slim .tala')"):
            pg.evaluate("gsmTab(2)"); pg.wait_for_timeout(300)
            pg.evaluate("document.querySelectorAll('.gsmsr-hit').forEach(x=>x.classList.remove('gsmsr-hit'));gsmSearch.open()"); query(pg, 'looking ahead')
            pg.click('.gsmsr .si:has-text("LOOKING AHEAD") .swh span >> nth=0'); pg.wait_for_timeout(700)
            v = pg.evaluate(VIS)
            if not (v['vis'] and v['tab'] == 4): f.append('LOOKING AHEAD on a slim card was not shown: %s' % v)
        # (4) a note opens on Mapping Landscape
        if note:
            pg.evaluate("document.querySelectorAll('.gsmsr-hit').forEach(x=>x.classList.remove('gsmsr-hit'));gsmSearch.open()"); query(pg, note[:40]);
            pg.evaluate("(()=>{const b=[...document.querySelectorAll('.gsmsr .si')].find(x=>/^(Note|Place note)/.test(x.querySelector('b').textContent));b&&b.click()})()"); pg.wait_for_timeout(700)
            v = pg.evaluate(VIS)
            if not (v['vis'] and v['tab'] == 1): f.append('the note did not open on Mapping Landscape: %s' % v)
        if errs: f += ['PAGEERR ' + e for e in errs[:3]]
        pg.close()
        # (5) phone
        pg, errs = boot(b, wb, 390, 800, True)
        fab = pg.evaluate("(()=>{const b=document.getElementById('gsm-sfab');return b&&b.getClientRects().length>0})()")
        if not fab: f.append('no search button on a phone')
        else:
            pg.click('#gsm-sfab'); pg.wait_for_timeout(200)
            if not pg.query_selector('.gsmsr'): f.append('the phone search button did not open the search')
            elif SHOT and WB == WBS[0]:
                query(pg, 'agression'); pg.wait_for_timeout(200); pg.screenshot(path=SHOT.replace('.png', '_phone.png'))
        if errs: f += ['PAGEERR ' + e for e in errs[:3]]
        pg.close()
        if SHOT and WB == WBS[0]:
            pg, errs = boot(b, wb)
            pg.keyboard.press('Control+f'); pg.wait_for_timeout(150); query(pg, 'agression'); pg.wait_for_timeout(200)
            pg.screenshot(path=SHOT); pg.close()
        bad += bool(f)
        print('=====', WB, 'OK' if not f else 'FAIL')
        for x in f[:12]: print('  ', x)
print('ALL PASS' if not bad else 'FAILED %d' % bad)

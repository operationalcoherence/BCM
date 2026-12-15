"""v457: what each pathway sets off, and the walk following the TWO WAYS OF RUNNING answer. Needs the 3D.
  python3 -I v457sets.py JS [print]
(1) 11-20, the card on what holds: pathways A and B say different things in WHO PUSHES BACK and WHAT THIS OPENS, THE PATHWAYS
compares them in consequence, and choosing All pathways takes the pathway's own lines off again; nothing says "will".
(2) the walk on a workbook whose notes rest on the two ways: unanswered, it says nothing of an answer; with only way 2 staying,
START and where it settles
say the forecast follows it, and the run has acceptance that held to the other way going by distrust. (3) a place map says none of it."""
import json, os, re, sys
from playwright.sync_api import sync_playwright
H = os.path.dirname(os.path.abspath(__file__)); JS = os.path.abspath(sys.argv[1]); SHOW = len(sys.argv) > 2
SRC = open(JS, 'rb').read(); REL = open(os.path.join(H, '..', 'gsm-relief.js'), 'rb').read()
HTML = b'<!doctype html><html><head><meta charset="utf-8"></head><body><div id="gsm-mount">L</div><script>window.GSM_ESRI_KEY="";var t=document.createElement("script");t.src="http://t.local/gsm-preview.js";document.body.appendChild(t);</script></body></html>'
bad = 0
def check(ok, what):
    global bad
    bad += not ok; print('ok  ' if ok else 'FAIL', what)
ROWS = """i=>{const c=document.querySelectorAll('#gsm .coa')[i],o={};[...c.querySelectorAll('.tala-r')].forEach(r=>{o[r.querySelector('.tsl').textContent.trim()]=r.textContent.replace(/\\s+/g,' ').trim()});o.cmp=((c.querySelector('.tawcmp')||{}).textContent||'');o.watch=((c.querySelector('.tastrip > .tawatch')||{}).textContent||'');return o}"""
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
    def page(f, ask=None):
        wb = json.load(open(os.path.join(H, f)))['data']
        if ask: wb['asks'] = dict(wb.get('asks') or {}, **ask)
        pg = b.new_page(viewport={'width': 1280, 'height': 860}); pg.errs = []
        pg.on('pageerror', lambda e: pg.errs.append(str(e).split('\n')[0]))
        def route(r):
            u = r.request.url
            if u == 'http://t.local/': r.fulfill(status=200, content_type='text/html', body=HTML)
            elif u.startswith('http://t.local/gsm-preview.js'): r.fulfill(status=200, content_type='application/javascript', body=SRC)
            elif u.startswith('http://t.local/gsm-relief.js'): r.fulfill(status=200, content_type='application/javascript', body=REL)
            else: r.abort()
        pg.route('**/*', route)
        pg.add_init_script("localStorage.setItem('groundsmith-web-v1',%s);localStorage.setItem('groundsmith-web-welcomed','1');localStorage.setItem('groundsmith-web-privacy',JSON.stringify({solo:{v:'9999'},join:{v:'9999'},lead:{v:'9999'}}));" % json.dumps(json.dumps(wb)))
        pg.goto('http://t.local/'); pg.wait_for_selector('#gsm'); pg.wait_for_timeout(1500); pg.evaluate('window.gsmTab(4)'); pg.wait_for_timeout(1500)
        return pg
    at = lambda pg, rx: next(i for i, t in enumerate(pg.evaluate("()=>[...document.querySelectorAll('#gsm .coa')].map(c=>(c.querySelector('.taact')||{}).textContent||'')")) if re.search(rx, t))
    def card(pg, i):
        pg.evaluate("i=>document.querySelectorAll('#gsm .coa')[i].scrollIntoView()", i)
        pg.wait_for_function("i=>!!document.querySelectorAll('#gsm .coa')[i].querySelector('.grel canvas')", arg=i, timeout=60000); pg.wait_for_timeout(1500)
    def way(pg, i, k):
        pg.evaluate("([i,k])=>[...document.querySelectorAll('#gsm .coa')[i].querySelectorAll('.gtrb button')].find(b=>k?b.textContent.trim().indexOf(k+':')===0:/^All/.test(b.textContent.trim())).click()", [i, k]); pg.wait_for_timeout(500)
        return pg.evaluate(ROWS, i)
    # 1. pathways
    pg = page('wb_1120.json'); i = at(pg, '^Change what keeps'); card(pg, i)
    al = way(pg, i, ''); A = way(pg, i, 'A'); B = way(pg, i, 'B'); al2 = way(pg, i, '')
    if SHOW: print(json.dumps([al, A, B], indent=1, ensure_ascii=False))
    P, O = 'WHO PUSHES BACK', 'WHAT THIS OPENS'
    check('set off different things' in al['cmp'] and 'leaves them as they are' not in al['cmp'], 'THE PATHWAYS compares them in consequence')
    check('If pathway A is followed to the end' in A[P] and 'If pathway B is followed to the end' in B[P] and 'pathway B is' not in A[P], 'each pathway speaks for itself')
    check('meets all of this card’s resistance' in A[P] and re.search(r'leaves 16 of this card’s 18 notes of resistance alone.*may harden', B[P]), 'A and B differ in who may harden')
    check(re.search(r'all 18 of this card', A[O]) and re.search(r'two of this card’s 18', B[O]), 'A and B differ in what may open')
    check(al2[P] == al[P] and al2[O] == al[O], 'All pathways takes the pathway’s own lines off')
    check('goes around' not in B['watch'], 'what is left is said once')
    w = pg.evaluate("()=>gsmFind().sets"); check(w and w['g'] == 'inferred' and any('ways' in x and 'A' in x['ways'] for x in w['v']), 'the finding holds each pathway')
    check(not re.search(r'\bwill\b', ' '.join([al['cmp'], A[P], A[O], B[P], B[O]]).replace('what it will take', '')), 'no "will"')
    check(not pg.errs, 'no page errors ' + str(pg.errs[:2])); pg.close()
    # 2. the walk follows the answer
    for ask in (None, {'mode|Q2': '2'}):
        pg = page('wb_twoways_notes.json', ask); i = at(pg, '^Change what keeps'); card(pg, i)
        pg.evaluate("i=>document.querySelectorAll('#gsm .coa')[i].querySelector('.grel .wgo').click()", i); pg.wait_for_timeout(2000)
        t = pg.evaluate("()=>document.querySelector('.tourcap .tx').textContent"); F = pg.evaluate("()=>(gsmFind().follow||{}).v||null")
        pg.evaluate("()=>{var s=document.querySelector('.tourcap .wsld');s.value=s.max;s.dispatchEvent(new Event('input',{bubbles:true}))}"); pg.wait_for_timeout(1500)
        e = pg.evaluate("()=>document.querySelector('.tourcap .tx').textContent")
        mv = pg.evaluate("()=>{const I=gsmSimIn();I.cards=[{i:'w',ids:['note 5','note 6','note 10'],care:1}];const S=gsmSim(I),R=S.runs[2];return S.notes.map((n,j)=>[n.id,R.steps.map(s=>s[j]).join('')]).filter(x=>/note (5|6|10)$/.test(x[0]))}")
        if SHOW: print(t, '\n', e, '\n', mv)
        mv = dict(mv)
        if not ask:
            check(F is None and 'You said' not in t + e, 'unanswered: the walk speaks of no answer')
            check('2' not in mv['note 5'], 'unanswered: acceptance goes straight to indifference')
        else:
            check(F and sorted(F['turn']) == ['note 5', 'note 6'], 'answered: the notes that hold to the way that goes are found')
            check(all('You said the way of working on normal days goes' in x and 'So in the forecast the' in x for x in (t, e)), 'answered: START and where it settles say so')
            check('2' in mv['note 5'] and '2' in mv['note 6'] and mv['note 5'][-1] == '3', 'answered: the run goes by distrust, then lets go')
        check(not pg.errs, 'no page errors ' + str(pg.errs[:2])); pg.close()
    # 3. a place map
    pg = page('wb_broadview_spatial.json')
    check(pg.evaluate("()=>!gsmFind().sets&&!gsmFind().follow&&!document.querySelector('.taset,.tasetw')"), 'a place map has no forecast, so nothing is said'); pg.close()
    b.close()
print('ALL PASS' if not bad else '%d FAILED' % bad); sys.exit(1 if bad else 0)

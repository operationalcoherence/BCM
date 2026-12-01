"""v355: A LOOP BETWEEN GROUPS settled by the engine (no question), TWO WAYS OF RUNNING offers Revise goal after a Yes.
Usage: python3 -I tests/v355.py      (builds its cases from wb_clinic.json; prints PASS/FAIL per case)"""
import json, os, copy
from playwright.sync_api import sync_playwright

R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..') + '/'
SRC = open(R + 'gsm-preview.js', 'rb').read()
REL = open(R + 'gsm-relief.js', 'rb').read()
HTML = b'<!doctype html><html><head><meta charset="utf-8"></head><body><div id="gsm-mount">L</div><script>window.GSM_ESRI_KEY="";var t=document.createElement("script");t.src="http://t.local/gsm-preview.js";document.body.appendChild(t);</script></body></html>'
BASE = json.load(open(R + 'tests/wb_clinic.json'))['data']

SUP = [2, 40, 160, 'Supporters hold aggression toward those who are defiant, aggressive, or distrustful.', None, 0, None, None, 'c9']
BACK = [2, 60, 165, 'Aggression is aimed at supporters.', None, 0, None, None, 'c10']
OTHER = [2, 80, 175, 'The council holds aggression toward the shuttle plan.', None, 0, None, None, 'c11']
Q2 = 'The hospital board opposes a satellite site. On normal days the front desk runs by appointment only, but during flu season walk-ins are seen first.'


def wb(notes=(), asks=None, q2=None, goal=None):
    d = copy.deepcopy(BASE)
    d['m'] += [list(n) for n in notes]
    if q2: d['a'][1] = q2
    if goal: d['goal'] = goal
    if asks: d['asks'] = asks
    return d


CASES = [
    ('loop, one carrier: stated, no question', wb([SUP, BACK]),
     lambda t: 'A LOOP BETWEEN GROUPS' in t and 'toward each other' in t and 'only ones here who carry aggression' in t and 'Does the aggression' not in t),
    ('loop, two carriers: silent', wb([SUP, BACK, OTHER]),
     lambda t: 'LOOP BETWEEN GROUPS' not in t and 'Does the aggression' not in t),
    ('loop, earlier Yes still stands', wb([SUP, BACK], {'loop|c10|e024': 'y'}),
     lambda t: 'you said the aggression' in t and 'Does the aggression' not in t),
    ('loop, earlier No still stands', wb([SUP, BACK], {'loop|c10|e024': 'n'}),
     lambda t: 'LOOP BETWEEN GROUPS' not in t),
    ('two ways, not answered: question kept', wb(q2=Q2),
     lambda t: 'Is the goal two ways of running' in t and 'Revise goal' not in t.split('TWO WAYS OF RUNNING')[1][:1500]),
    ('two ways, Yes, goal names one way: Revise goal offered', wb(q2=Q2, asks={'mode|Q2': 'y'}),
     lambda t: 'you said the goal is two ways of running' in t and 'doesn’t say this yet' in t),
    ('two ways, Yes, goal names both: no Revise goal', wb(q2=Q2, asks={'mode|Q2': 'y'}, goal=BASE['goal'] + ' Appointments on normal days, walk-ins during flu season.'),
     lambda t: 'you said the goal is two ways of running' in t and 'doesn’t say this yet' not in t),
    ('two ways, No: gone', wb(q2=Q2, asks={'mode|Q2': 'n'}),
     lambda t: 'TWO WAYS OF RUNNING' not in t),
]


def boot(p, d):
    b = p.chromium.launch(executable_path='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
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
    pg.goto('http://t.local/')
    pg.wait_for_selector('#gsm', timeout=25000)
    pg.evaluate("window.gsmTab(2)")
    pg.wait_for_timeout(2500)
    for _ in range(3):
        pg.evaluate("document.querySelectorAll('.closed').forEach(e=>e.classList.remove('closed'));document.querySelectorAll('details').forEach(d=>d.open=true)")
        pg.wait_for_timeout(300)
    return b, pg, errs


with sync_playwright() as p:
    for name, d, ok in CASES:
        b, pg, errs = boot(p, d)
        t = pg.evaluate("document.querySelector('#gsm').innerText")
        res = ok(t)
        if name.startswith('two ways, Yes, goal names one'):
            # the button opens the goal editor; saving reads Taking Action again
            pg.click('#gsm .gsm-tab-body .tagoal, #gsm .tagoal >> nth=0')
            pg.fill('#gsm .tagoaled textarea', d['goal'] + ' Appointments on normal days, walk-ins during flu season.')
            pg.click('#gsm .tagsave')
            pg.wait_for_timeout(2500)
            res = res and 'flu season' in pg.evaluate("document.querySelector('#gsm textarea.goal').value")
        print('PASS' if res and not errs else 'FAIL', '-', name, errs or '')
        if not res:
            for key in ('LOOP BETWEEN GROUPS', 'TWO WAYS OF RUNNING'):
                if key in t: print('   ', t[t.index(key):t.index(key) + 900].replace('\n', ' | '))
        b.close()

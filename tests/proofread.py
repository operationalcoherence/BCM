"""v374: the proofreading check. Opens Landscape Analysis and Taking Action for each workbook (and, with --lead, the
project leader's copy of both on the sample project) and flags the four things that must never show:
  REPEAT  the same sentence twice in one section, card, or paragraph
  ISARE   "is" against a plural, "are" against a single thing ("three notes is", "it are")
  VAGUE   a Taking Action title that names nothing, or only one plain word
  FRAG    a cut piece of a sentence named as a thing ("around already doing", "work keeps")
Run before every push, with the other checks.
    python3 -I proofread.py ../gsm-preview.js WORKBOOK.json ... [--lead]
"""
import json, re, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from playwright.sync_api import sync_playwright

JS = sys.argv[1]
WBS = [a for a in sys.argv[2:] if not a.startswith('--')]
LEAD = '--lead' in sys.argv
SRC = open(JS, 'rb').read()
HTML = b'<!doctype html><html><head><meta charset="utf-8"></head><body><div id="gsm-mount">L</div><script>window.GSM_ESRI_KEY="";var t=document.createElement("script");t.src="http://t.local/gsm-preview.js";document.body.appendChild(t);</script></body></html>'

# ---- the rules (kept in step with gsmTAFrag in gsm-readable.js) ----
FA = re.compile(r"^(already|still|just|also|not|never|always|don'?t|doesn'?t|didn'?t|can'?t|won'?t|isn'?t|aren'?t|up|down|here|there|very|really|so|too|even|only|glad|angry|furious|happy|sad|afraid|worried)$", re.I)
FZ = re.compile(r"^(where|when|what|who|whom|which|why|how|whether|if|that|up|down|here|there|in|out|on|off|of|to|for|with|at|by|from|near|into|onto|over|under|through|across|around|toward|towards|against|between|like|than|as|about|after|before|behind|below|above|beside|within|without|already|too|again|now|keeps|is|are|was|were|be|been|has|have|had|does|do|did|gets|goes|runs|makes|takes|works|needs|feels|looks|seems|might|could|would|should|will|can|must|the|a|an|and|or|but)$", re.I)
MID = re.compile(r"^(might|could|would|will|can|should|must|is|are|was|were|keeps|has|have|had|does|did)$", re.I)
ING = re.compile(r"^(thing|ring|spring|string|building|meeting|morning|evening|funding|planning|training|housing|parking|clearing|crossing|landing|setting|siting|thinning|clothing|ceiling|wedding)$", re.I)
def frag(p):
    w = p.replace('“', '').replace('”', '').split()
    if len(w) < 2: return False
    a = re.sub(r"[^a-z']", '', w[0], flags=re.I); z = re.sub(r"[^a-z']", '', w[-1], flags=re.I)
    if len(w) >= 3 and any(MID.match(x) for x in w[1:-1]): return True
    return bool(FA.match(a) or FZ.match(z) or (len(w) <= 3 and z.lower().endswith('ing') and not ING.match(z)))
NUM = r"(?:two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|\d+|many|several|both|few)"
PRE = r"(?<!\bin )(?<!\bof )(?<!\bon )(?<!\bby )(?<!\bwith )(?<!\bfrom )(?<!\bacross )"
ISARE = [re.compile(PRE + r"\b" + NUM + r"\s+(?:[a-z-]+\s+)?([a-z]+[^su\W]s)\s+is\b", re.I),
         re.compile(PRE + r"\b(?:people|they|these|those|we)\s+is\b", re.I),
         re.compile(r"(?:^|[.!?:;]\s+|,\s+|\band\s+)(?:it|he|she|this)\s+are\b", re.I),
         re.compile(r"\b(?:there|here)\s+is\s+" + NUM + r"\s+[a-z]+s\b", re.I),
         re.compile(r"\b(?:there|here)\s+are\s+(?:a|an|one)\s", re.I),
         re.compile(r"\b([a-z]+[^su\W]s)\s+is\s+read\b", re.I)]
LIST = re.compile(r"\b(?:around|including|gathers around|gathered around)\s+([^.;:!?()“]+)", re.I)
VS = re.compile(r"^(resists|opposes|splits|supports|blocks|says|works|needs|wants|makes|takes|keeps|runs|drives|drive|helps|hinders|refers|holds|fears|trusts|distrusts|rejects|accepts|ignores|slows|stops|pushes|leads|follows|seems|feels|looks|gets|goes|comes|lost|rose|fell|said|told|asked|thinks|knows|believes|expects|depends|relies|lacks)$", re.I)
EMO = re.compile(r'^(accept|indiffer|distrust|aggress|defian)', re.I)
VAGUE = re.compile(r'^(Build on what already helps|Scale the alternative that already exists|Reinforce the support you have not backed yet|Change what holds the situation in place|Carry out what you designed)\s*$')
def unq(s): return re.sub(r'“[^”]*(”|$)', '“”', s)
def sents(t): return [s.strip() for s in re.split(r'(?<=[.!?])\s+|\n+', t) if len(s.split()) >= 5 and not s.strip().startswith('“')]

def check(scopes, titles, goal, tag, ctx=()):
    out = [('FRAG', 'card name ' + repr(c)) for c in ctx if frag(c) or VS.match(c.split()[0] if c.split() else '')]
    for sc in scopes:
        seen = {}
        for s in sents(sc):
            k = re.sub(r'\s+', ' ', s)
            if k in seen and not re.match(r'^(The right goal can emerge|Read more|Show )', k): out.append(('REPEAT', k[:160]))
            seen[k] = 1
        for line in sc.split('\n'):
            u = unq(line)
            for r in ISARE:
                for m in r.finditer(u): out.append(('ISARE', m.group(0) + '  |  ' + line[:140]))
            for m in LIST.finditer(u):
                for it in re.split(r",\s*(?:and\s+|or\s+)?|\s+and\s+", m.group(1)):
                    it = it.strip()
                    if 2 <= len(it.split()) <= 4 and frag(it): out.append(('FRAG', repr(it) + '  |  ' + line[:140]))
    g = ' ' + re.sub(r'\s+', ' ', re.sub(r'[^a-z0-9 -]', ' ', goal.lower())) + ' '
    for t in titles:
        why = 'names nothing' if VAGUE.match(t) else ''
        for x in re.findall(r'“([^”]+)”', t):
            if ' ' not in x.strip() and not EMO.match(x): why = 'single word: ' + x
            elif ' ' + x.lower() + ' ' in g: why = "only the goal's own words: " + x
            elif frag(x) and len(x.split()) <= 4: why = 'cut piece: ' + x
        why and out.append(('VAGUE', t[:140] + ' (' + why + ')'))
    uniq = []
    [uniq.append(o) for o in out if o not in uniq]
    for k, v in uniq: print('  %-6s %s: %s' % (k, tag, v))
    return len(uniq)

SCOPE_JS = """()=>{document.querySelectorAll('#gsm-pat .closed,#gsm-ldash .closed').forEach(e=>e.classList.remove('closed'));
 document.querySelectorAll('#gsm .coa.slim').forEach(e=>e.classList.remove('slim'));
 var sel='.secb,.coa,.glance,.tatst,.gterr,.fstory,p,li';
 var root=document.getElementById('gsm-pat');
 var els=[].slice.call(root.querySelectorAll(sel)).filter(e=>e.offsetParent!==null||e.closest('details'));
 return {scopes:els.map(e=>e.innerText||e.textContent),
  titles:[].map.call(root.querySelectorAll('.coa .taact'),e=>e.textContent),
  ctx:[].filter.call(root.querySelectorAll('.coa .tactx > b'),e=>e.offsetParent!==null).map(e=>e.textContent)};}"""

bad = 0
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome', args=['--no-sandbox'])
    for f in WBS:
        wb = json.load(open(f))['data']
        pg = b.new_page(viewport={'width': 1400, 'height': 900}); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        def route(r):
            u = r.request.url
            if u == 'http://t.local/': r.fulfill(status=200, content_type='text/html', body=HTML)
            elif u.startswith('http://t.local/gsm-preview.js'): r.fulfill(status=200, content_type='application/javascript', body=SRC)
            else: r.abort()
        pg.route('**/*', route)
        pg.add_init_script("localStorage.setItem('groundsmith-web-v1',%s);localStorage.setItem('groundsmith-web-welcomed','1');localStorage.setItem('groundsmith-web-privacy',JSON.stringify({solo:{v:'9999'},join:{v:'9999'},lead:{v:'9999'}}));" % json.dumps(json.dumps(wb)))
        pg.goto('http://t.local/'); pg.wait_for_selector('#gsm', timeout=20000); pg.wait_for_timeout(1200)
        n = 0
        for tab, nm in ((2, 'Landscape Analysis'), (4, 'Taking Action')):
            pg.evaluate('window.gsmTab&&window.gsmTab(%d)' % tab); pg.wait_for_timeout(2500 if tab == 4 else 1200)
            r = pg.evaluate(SCOPE_JS); pg.wait_for_timeout(400); r = pg.evaluate(SCOPE_JS)
            n += check(r['scopes'], r['titles'] if tab == 4 else [], str(wb.get('goal', '')), f.split('/')[-1] + ' ' + nm, r['ctx'] if tab == 4 else ())
        errs and print('  PAGE ERROR', f, errs[:2])
        print(('ok   ' if not n and not errs else 'FLAG ') + f.split('/')[-1] + ('' if not n else ' (%d)' % n))
        bad += n + len(errs); pg.close()
    b.close()
if LEAD:
    from leadlib import boot
    pw, b, pg, errs = boot(JS, 1280)
    n = 0
    for nm, lab in (('t2', 'Landscape Analysis'), ('t3', 'Taking Action')):
        pg.click('#gsm-lnav button[data-n=%s]' % nm); pg.wait_for_timeout(4000); pg.wait_for_selector('#gsm-lnav', timeout=30000)
        if nm == 't3': pg.click('#gsm-lnav button[data-n=t3]')
        pg.wait_for_timeout(9000)
        r = pg.evaluate(SCOPE_JS)
        goal = pg.evaluate("(window.gsmData&&window.gsmData().goal)||''")
        n += check(r['scopes'], r['titles'] if nm == 't3' else [], goal, 'project leader ' + lab, r['ctx'] if nm == 't3' else ())
    errs and print('  PAGE ERROR lead', errs[:2])
    print(('ok   ' if not n and not errs else 'FLAG ') + 'project leader' + ('' if not n else ' (%d)' % n))
    bad += n + len(errs); b.close(); pw.stop()
print('ALL CLEAN' if not bad else '%d TO FIX' % bad)
sys.exit(1 if bad else 0)

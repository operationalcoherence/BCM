"""v468: the anonymous daily counts (started, finished, exported), and what the admin page says of them. No network.
python3 -I v468tally.py JS WIDTH OUTPREFIX"""
import json, os, re, sys
from playwright.sync_api import sync_playwright
JS, W, OUT = sys.argv[1], int(sys.argv[2]), sys.argv[3]
H = os.path.dirname(os.path.abspath(__file__)); SRC = open(JS, 'rb').read()
src = open(os.path.join(H, 'v459share.py')).read()
APP = b'export function initializeApp(c,n){return {c,n}}'
AUTH = eval(re.search(r"AUTH = (b'''.*?''')", src, re.S).group(1)); FS = eval(re.search(r"FS = (b'''.*?''')", src, re.S).group(1))
SITE = 'http://www.operationalcoherence.com/bcm'; bad, posts, other = [], [], []; state = {'status': 200, 'tally': []}
PAGE = '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0"><div id="gsm-mount">L</div><script>window.GSM_ESRI_KEY=""</script><script src="/gsm-preview.js"></script></body></html>'
def ok(n, c): print(('PASS ' if c else 'FAIL ') + n); c or bad.append(n)
def fakedb(op, p, d): return json.dumps({'v': state['tally'] if p == 'tally' else []})
def route(r):
    u = r.request.url; js = lambda b: r.fulfill(body=b, content_type='application/javascript', headers={'Access-Control-Allow-Origin': '*'})
    if 'firestore.googleapis.com' in u: posts.append((u, r.request.post_data, r.request.headers)); r.fulfill(status=state['status'], body='{}', headers={'Access-Control-Allow-Origin': '*'})
    elif 'firebasejs' in u: other.append(u); js(APP if 'firebase-app' in u else AUTH if 'firebase-auth' in u else FS)
    elif 'gsm-preview.js' in u: js(SRC)
    elif re.match(r'https?://(www\.operationalcoherence\.com|t\.local)/', u): r.fulfill(body=PAGE, content_type='text/html')
    else: r.abort()
def adds(i=-1): return {t['fieldPath']: int(t['increment']['integerValue']) for t in json.loads(posts[i][1])['writes'][0]['updateTransforms']}
wb = json.load(open(os.path.join(H, 'wb_clinic.json'))); wb = wb.get('data', wb); wb['others'] = []; wb['wid'] = 'wSECRET'
part = dict(wb, a=[wb['a'][0] or 'x'] + [''] * 6); full = dict(wb, a=[x or 'x' for x in (wb['a'] + [''] * 7)[:7]]); empty = dict(wb, goal='', a=[''] * 7, m=[], p={'m': []})
with sync_playwright() as p:
    b = p.chromium.launch()
    def page(w, url=SITE, agreed=True, robot=False, extra=''):
        cx = b.new_context(viewport={'width': W, 'height': 900}); cx.expose_function('fakedb', fakedb); cx.route('**/*', route); pg = cx.new_page()
        pg.add_init_script(("" if robot else "Object.defineProperty(navigator,'webdriver',{get:()=>false});") + "if(!localStorage.getItem('seeded')){localStorage.setItem('seeded','1');localStorage.setItem('groundsmith-web-v1',%s);localStorage.setItem('groundsmith-web-welcomed','1');%s%s}" % (json.dumps(json.dumps(w)), "localStorage.setItem('groundsmith-web-privacy',JSON.stringify({solo:{v:'2026-12-16.1'},share:{v:'2026-12-16.1'}}));sessionStorage.setItem('groundsmith-web-shareasked','1');" if agreed else '', extra))
        pg.errs = []; pg.on('pageerror', lambda e: pg.errs.append(str(e))); pg.goto(url); pg.wait_for_selector('#gsm-ways', state='attached', timeout=30000); pg.wait_for_timeout(1500); return pg
    go = lambda pg, x='': (pg.evaluate('()=>window.gsmTally&&window.gsmTally(%s)' % x), pg.wait_for_timeout(500))
    setw = lambda pg, w: pg.evaluate("w=>localStorage.setItem('groundsmith-web-v1',w)", json.dumps(w))
    pg = page(part, agreed=False); go(pg)
    t = pg.inner_text('#gsm-priv'); ok('the notice says what is counted', 'BCM counts workbooks, not people.' in t and 'Nothing is sent to' not in t); pg.screenshot(path=OUT + '_notice.png')
    ok('nothing is counted before the notice is agreed', not posts)
    pg.click('[data-pv=ok]'); pg.wait_for_timeout(200); go(pg); ok('counted once it is', len(posts) == 1 and adds() == {'started': 1, 'finished': 0, 'exported': 0})
    go(pg); go(pg); ok('once only', len(posts) == 1)
    pg.reload(); pg.wait_for_selector('#gsm-ways', state='attached', timeout=30000); pg.wait_for_timeout(1500); go(pg); ok('once only after a reload', len(posts) == 1)
    setw(pg, full); go(pg); ok('finished at seven answers', len(posts) == 2 and adds() == {'started': 0, 'finished': 1, 'exported': 0})
    go(pg, 'true'); ok('exported with the first PDF', len(posts) == 3 and adds() == {'started': 0, 'finished': 0, 'exported': 1})
    go(pg, 'true'); ok('a second PDF is not counted', len(posts) == 3)
    setw(pg, dict(part, wid='wOTHER')); go(pg); ok('a new workbook counts again', len(posts) == 4 and adds()['started'] == 1)
    sent = ' '.join(x[0] + x[1] for x in posts)
    ok('nothing that identifies anyone is sent', 'wSECRET' not in sent and 'wOTHER' not in sent and not any('cookie' in x[2] or 'authorization' in x[2] for x in posts))
    ok('the request holds a day and three numbers only', all(set(json.loads(x[1])) == {'writes'} and set(json.loads(x[1])['writes'][0]) == {'update', 'updateMask', 'updateTransforms'} and re.search(r'/tally/\d{4}-\d\d-\d\d$', json.loads(x[1])['writes'][0]['update']['name']) for x in posts))
    ok('no Firebase script is loaded and nobody signs in', not other); ok('no page errors', not pg.errs); print(posts[0][1])
    posts.clear(); state['status'] = 403; pg = page(full); go(pg); n = len(posts); go(pg); ok('refused: waits, does not repeat', n == 1 and len(posts) == 1)
    state['status'] = 200; pg.reload(); pg.wait_for_selector('#gsm-ways', state='attached', timeout=30000); pg.wait_for_timeout(1500); go(pg); ok('refused, then sent later', len(posts) == 2 and adds()['started'] == 1); posts.clear()
    pg = page(empty); go(pg, 'true'); ok('an empty workbook is not counted', not posts)
    pg = page(dict(full, others=[{'name': 'A', 'goal': '', 'a': []}])); go(pg); ok('a combined workbook is not counted', not posts)
    pg = page(full, robot=True); go(pg); ok('an automated browser is not counted', not posts)
    pg = page(full, 'http://t.local/'); go(pg); ok('another website is not counted', not posts)
    pg = page(full, extra="localStorage.setItem('groundsmith-web-tallyoff','1');"); go(pg); ok('the admin’s own browser is not counted', not posts)
    pg = page(full); pg.wait_for_timeout(11000); ok('the page counts by itself', len(posts) == 1); posts.clear()
    from datetime import datetime, timedelta, timezone
    D = lambda n: (datetime.now(timezone.utc) - timedelta(days=n)).strftime('%Y-%m-%d')
    state['tally'] = [{'p': 'tally/' + D(n), 'd': {'started': s, 'finished': f, 'exported': x}} for n, s, f, x in ((0, 3, 1, 1), (10, 5, 2, 0), (40, 4, 0, 0))]
    pg = page(full, SITE + '#bcmadmin'); pg.click('#gsm-admin [data-a=in]'); pg.wait_for_timeout(1500); t = pg.inner_text('#gsm-admin'); print(t)
    ok('the admin sees totals, 7 days, and 30 days', re.search(r'12\s*started\s*3\s*finished \(7 of 7\)\s*1\s*exported as a PDF', t) and 'Last 7 days: 3 started, 1 finished, and 1 exported. Last 30 days: 8 started, 3 finished, and 1 exported.' in t)
    ok('signing in as admin marks that browser as not counted', pg.evaluate("()=>localStorage.getItem('groundsmith-web-tallyoff')") == '1'); pg.screenshot(path=OUT + '_admin.png'); ok('no errors on the admin page', not pg.errs); b.close()
print('ALL PASS' if not bad else 'FAILED: ' + '; '.join(bad)); sys.exit(bool(bad))

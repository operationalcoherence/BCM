"""v459: Share my workbook (solo), and SHARED SOLO WORKBOOKS on the admin page, against fake Firebase (no network).
python3 -I v459share.py JS WORKBOOK.json WIDTH OUTPREFIX
The fake database lives in this script, so it is shared between the sharer's browser and the admin's."""
import json, os, sys
from playwright.sync_api import sync_playwright
JS, WB, W, OUT = sys.argv[1], sys.argv[2], int(sys.argv[3]), sys.argv[4]
SRC = open(JS, 'rb').read(); REL = open(os.path.join(os.path.dirname(os.path.abspath(JS)), 'gsm-relief.js'), 'rb').read()
HTML = b'<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0"><div id="gsm-mount">L</div><script>window.GSM_ESRI_KEY="";var t=document.createElement("script");t.src="http://t.local/gsm-preview.js";document.body.appendChild(t);</script></body></html>'
APP = b'export function initializeApp(c,n){return {c,n}}'
AUTH = b'''let cur=JSON.parse(localStorage.getItem('fauth')||'null'),subs=[];const fire=()=>{localStorage.setItem('fauth',JSON.stringify(cur));subs.forEach(f=>f(cur))};
export function getAuth(){return {get currentUser(){return cur},authStateReady:()=>Promise.resolve()}}
export function onAuthStateChanged(a,f){subs.push(f);setTimeout(()=>f(cur),0)}
export class GoogleAuthProvider{setCustomParameters(){}}
export function signInWithPopup(){cur={uid:'adm1',isAnonymous:false,displayName:'G',email:'operationalcoherence@gmail.com'};fire();return Promise.resolve({user:cur})}
export function signInAnonymously(){cur={uid:'anon12345',isAnonymous:true};fire();return Promise.resolve({user:cur})}
export function signOut(){cur=null;fire();return Promise.resolve()}'''
FS = b'''const path=a=>a.join('/');const call=async(op,p,d)=>{const r=await window.fakedb(op,p,d===undefined?null:JSON.stringify(d));const o=JSON.parse(r);if(o.err)throw {code:o.err};return o.v};
export function getFirestore(){return {}}
export function collection(db,...p){return {kind:'col',path:path(p)}}
export function collectionGroup(db,id){return {kind:'grp',path:id}}
export function doc(x,...p){const q=path(p);return {kind:'doc',path:q,id:q.split('/').pop()}}
export function serverTimestamp(){return {seconds:Math.floor(Date.now()/1000)}}
export function increment(n){return n}export function where(){}export function query(c){return c}
export async function setDoc(r,d){await call('set',r.path,d)}
export async function deleteDoc(r){await call('delete',r.path)}
export async function updateDoc(){}
export async function getDoc(r){const v=await call('get',r.path);return {exists:()=>!!v,data:()=>v}}
export async function getDocs(q){const v=await call(q.kind,q.path);return {docs:v.map(x=>({id:x.p.split('/').pop(),ref:{path:x.p,parent:{parent:{id:x.p.split('/')[1]}}},data:()=>x.d}))}}'''
DB, LOG, FAIL = {}, [], {'set': '', 'delete': '', 'col solo': ''}
def fakedb(op, p, d):
    LOG.append(op + ' ' + p)
    e = FAIL.get(op) or FAIL.get(op + ' ' + p)
    if e: return json.dumps({'err': e})
    if op == 'set': DB[p] = json.loads(d); v = 1
    elif op == 'delete': DB.pop(p, None); v = 1
    elif op == 'get': v = DB.get(p)
    elif op == 'col': v = [{'p': k, 'd': x} for k, x in DB.items() if k.startswith(p + '/') and k.count('/') == p.count('/') + 1]
    else: v = [{'p': k, 'd': x} for k, x in DB.items() if k.split('/')[-2] == p]
    return json.dumps({'v': v})
bad = []
def ok(n, c): print(('PASS ' if c else 'FAIL ') + n); c or bad.append(n)
wb = json.load(open(WB)); wb = wb.get('data', wb); wb['wid'] = 'wTEST1'; wb['who'] = 'Pat Tester'; wb['others'] = []
wb['a'][0] += ' Sarah Johnson of 1352 Marys Lake Rd, Estes Park called (303) 555-1212 and wrote to sarah@quaker.org about the Ember Trust.'
wb['voices'] = ['Mine', 'Mayor Quimby']; wb['log'] = [{'w': 'Pat Tester', 't': '2026-12-01T10:00:00.000Z', 'k': 'note+', 'i': 'n1', 'd': 'note 1 (Q1) Sarah'}]
for L in (wb['m'], wb['p']['m']):
    if L: L[0][7] = 'Mayor Quimby'; L[0][3] = 'Pat says the Tester family will not move from Bluebell.'
PII = ['Pat', 'Tester', 'Sarah', 'Johnson', 'Marys', 'Estes', '555-1212', 'quaker', 'Ember', 'Quimby', 'Bluebell', '40.35', '105.5', 'wTEST1', 'Greg']
import re
def leaks(x): return [p for p in PII if re.search(r'(?<![A-Za-z])' + re.escape(p), x if isinstance(x, str) else json.dumps(x, ensure_ascii=False))]
gets = []
def route(r):
    u = r.request.url; gets.append(u)
    js = lambda b: r.fulfill(body=b, content_type='application/javascript', headers={'Access-Control-Allow-Origin': '*'})
    if 'firebase-app' in u: js(APP)
    elif 'firebase-auth' in u: js(AUTH)
    elif 'firebase-firestore' in u: js(FS)
    elif 'gsm-preview.js' in u: js(SRC)
    elif 'gsm-relief.js' in u: js(REL)
    elif u.startswith('http://t.local/'): r.fulfill(body=HTML, content_type='text/html')
    else: r.abort()
with sync_playwright() as p:
    b = p.chromium.launch()
    def fresh(seed):
        cx = b.new_context(viewport={'width': W, 'height': 900}, accept_downloads=True); cx.expose_function('fakedb', fakedb); cx.route('**/*', route)
        pg = cx.new_page(); pg.add_init_script("if(!localStorage.getItem('seeded')){localStorage.setItem('seeded','1');%s}" % seed)
        pg.errs = []; pg.on('pageerror', lambda e: pg.errs.append(str(e))); return pg
    S = "localStorage.setItem('groundsmith-web-v1',%s);localStorage.setItem('groundsmith-web-welcomed','1');" % json.dumps(json.dumps(wb))
    pg = fresh(S)
    LS = lambda k: pg.evaluate('k=>localStorage.getItem(k)', k)
    ready = lambda: (pg.wait_for_selector('#gsm-share', state='attached', timeout=25000), pg.wait_for_timeout(700))
    txt = lambda q: pg.inner_text(q)
    tab = lambda i: pg.evaluate('i=>window.gsmTab(i)', i)
    pg.goto('http://t.local/'); ready()
    ok('use at your own risk is in the notice', 'Use at your own risk' in txt('#gsm-priv') and 'I understand and agree' in txt('#gsm-priv'))
    ok('solo notice is shown and says sharing is a choice', 'unless you choose to share it' in txt('#gsm-priv'))
    pg.click('[data-pv=ok]'); tab(5); pg.wait_for_timeout(300)
    ok('ON MY OWN says the notice was agreed, and when', 'You agreed to the privacy and risk notice on' in txt('#gsm-pvline'))
    pg.click('#gsm-pvread'); ok('Read it opens the notice', 'WORKING ON YOUR OWN' in txt('#gsm-priv')); pg.click('[data-pv=ok]')
    pg.evaluate("()=>localStorage.removeItem('groundsmith-web-privacy')"); pg.reload(); ready(); pg.evaluate("()=>{document.getElementById('gsm-priv').remove()}"); pg.evaluate("()=>{document.getElementById('gsm').inert=false}"); pg.click('[data-pv=ok]') if pg.query_selector('[data-pv=ok]') else None; tab(5); pg.click('#gsm-wsolo'); pg.wait_for_timeout(200)
    ok('Begin on my own asks if nothing was agreed', pg.is_visible('#gsm-priv')); pg.click('[data-pv=ok]'); pg.wait_for_timeout(300)
    ok('then it asks about sharing', 'SHARE WITH OPERATIONAL' in txt('#gsm-priv')); pg.click('[data-pv=close]'); pg.wait_for_timeout(300)
    ok('and then begins', pg.is_visible('#gsm textarea.goal')); tab(5); pg.wait_for_timeout(200)
    ok('card on Start Here, no bar', pg.is_visible('#gsm-share') and not pg.is_visible('#gsm-sharebar'))
    pg.locator('#gsm-share').scroll_into_view_if_needed(); pg.screenshot(path=OUT + '_card.png')
    pg.click('#gsm-share [data-s=go]'); pg.wait_for_timeout(200)
    print(txt('#gsm-priv')); pg.screenshot(path=OUT + '_notice.png')
    ok('the notice opens at its top', pg.evaluate("()=>document.querySelector('#gsm-priv .pvb').scrollTop===0"))
    ok('research box starts unticked', not pg.is_checked('#gsm-pvrc'))
    pg.click('[data-pv=close]'); pg.wait_for_timeout(300)
    ok('Not now: nothing sent, Google never loaded', not LOG and not any('firebase' in u for u in gets) and LS('groundsmith-web-share') is None)
    pg.click('#gsm-share [data-s=go]'); pg.check('#gsm-pvrc'); pg.click('[data-pv=full]'); pg.wait_for_timeout(100)
    ok('full page has the sharing section', 'SHARING WHEN YOU WORK ON YOUR OWN' in txt('#gsm-priv') and 'undefined' not in txt('#gsm-priv'))
    pg.click('[data-pv=back]'); ok('Back keeps the tick', pg.is_checked('#gsm-pvrc'))
    pg.uncheck('#gsm-pvrc'); pg.click('[data-pv=ok]'); pg.wait_for_timeout(1200)
    R = DB.get('solo/anon12345') or {}
    ok('the workbook is sent', len([x for x in json.loads(R['data']['json'])['a'] if x.strip()]) == 7 and R['name'] == '' and sorted(R) == ['data', 'name', 'saved', 'started', 'uid'])
    print('leaks sent:', leaks(R)); ok('nothing that identifies anyone leaves the device', not leaks(R) and '▮▮▮' in R['data']['json'] and 'Voice 1' in R['data']['json'])
    ok('their own workbook is not changed', 'Sarah Johnson' in LS('groundsmith-web-v1') and 'Quimby' in LS('groundsmith-web-v1'))
    pg.click('.shsee > summary'); pg.wait_for_timeout(200); sv = txt('.shout'); ok('See what is sent shows the cleaned words', '▮▮▮' in sv and 'Q.1' in sv and not leaks(sv)); pg.screenshot(path=OUT + '_seen.png'); pg.click('.shsee > summary')
    ok('research: no, as left', R['data']['privacy']['rc'] == 0 and R['data']['privacy']['v'])
    ok('the workbook number is shown', pg.inner_text('#gsm-shnum') == 'anon12')
    ok('bar shows saved; card gone', 'Saved to Operational Coherence just now' in txt('#gsm-sharebar') and not pg.is_visible('#gsm-share'))
    pg.screenshot(path=OUT + '_bar.png')
    ok('the save line says a copy is shared', 'a copy is shared' in pg.text_content('#gsm .savehint'))
    pg.click('#gsm-sharebar [data-s=rc]'); pg.wait_for_timeout(700)
    ok('research yes is sent', DB['solo/anon12345']['data']['privacy']['rc'] == 1)
    n = len(LOG); hide = "()=>{Object.defineProperty(document,'visibilityState',{value:'hidden',configurable:true});document.dispatchEvent(new Event('visibilitychange'))}"
    edit = "x=>{const w=JSON.parse(localStorage.getItem('groundsmith-web-v1'));Object.assign(w,x);localStorage.setItem('groundsmith-web-v1',JSON.stringify(w))}"
    pg.evaluate(hide); pg.wait_for_timeout(500); ok('no change, nothing sent', len(LOG) == n)
    pg.evaluate(edit, {'goal': 'Edited goal'}); pg.evaluate(hide); pg.wait_for_timeout(600)
    ok('an edit is sent', json.loads(DB['solo/anon12345']['data']['json'])['goal'] == 'Edited goal')
    pg.click('[data-s=pause]'); pg.evaluate(edit, {'goal': 'While paused'}); pg.evaluate(hide); pg.wait_for_timeout(500)
    ok('Pause sends nothing', json.loads(DB['solo/anon12345']['data']['json'])['goal'] == 'Edited goal')
    pg.click('[data-s=resume]'); pg.wait_for_timeout(700); ok('Resume sends', json.loads(DB['solo/anon12345']['data']['json'])['goal'] == 'While paused')
    pg.evaluate(edit, {'wid': 'wOTHER', 'goal': 'Someone else'}); pg.evaluate(hide); pg.wait_for_timeout(500)
    ok('a different workbook is never sent by itself', json.loads(DB['solo/anon12345']['data']['json'])['goal'] == 'While paused' and 'Share this one instead' in txt('#gsm-sharebar'))
    pg.evaluate(edit, {'wid': 'wTEST1', 'others': [{'name': 'Kim', 'a': []}]}); pg.evaluate(hide); pg.wait_for_timeout(500)
    ok('other people’s answers are never sent', json.loads(DB['solo/anon12345']['data']['json'])['goal'] == 'While paused' and 'other people' in txt('#gsm-sharebar'))
    pg.evaluate(edit, {'others': [], 'goal': 'Mine again'}); FAIL['set'] = 'resource-exhausted'; pg.evaluate(hide); pg.wait_for_timeout(600)
    ok('daily limit said plainly', 'limit is used up' in txt('#gsm-sharebar')); FAIL['set'] = ''
    pg.reload(); ready(); pg.wait_for_timeout(1000)
    ok('carries on after a reload, with no notice', json.loads(DB['solo/anon12345']['data']['json'])['goal'] == 'Mine again' and not pg.is_visible('#gsm-priv'))
    # an invite link: the solo copy must not take the project's workbook
    n = len(LOG); pg.goto('http://t.local/#bcmjoin=PID1.' + 'K' * 24); pg.wait_for_timeout(3000)
    ok('silent while answering an invite', not any(x.startswith('set solo') for x in LOG[n:]) and not pg.query_selector('#gsm-sharebar'))
    pg.goto('http://t.local/'); pg.wait_for_timeout(2500); ready(); tab(5)
    # admin, in another browser
    ad = fresh("localStorage.setItem('groundsmith-web-privacy',JSON.stringify({solo:{v:'9'}}))")
    DB['projects/PA'] = {'name': 'Quaker Clinic', 'lead': 'l1', 'leadName': 'Quimby Lee', 'goal': wb['goal'], 'created': {'seconds': 1790000000}}
    DB['projects/PB'] = {'name': 'My own project', 'lead': 'adm1', 'leadName': 'G', 'goal': 'x', 'created': {'seconds': 1790000000}}
    DB['solo/oldcopy9'] = {'uid': 'oldcopy9', 'name': 'Pat Tester', 'started': '2026-12-15T20:00:00.000Z', 'saved': {'seconds': 1790000000}, 'data': {'json': json.dumps(wb), 'privacy': {'v': 'x', 'rc': 1}}}
    DB['projects/PA/workbooks/q1'] = {'uid': 'q1', 'name': 'SECRETNAME', 'voice': 'Mayor Quimby', 'saved': {'seconds': 1790000000}, 'data': {'json': json.dumps(wb), 'privacy': {'rc': 1}}}
    FAIL['col solo'] = 'permission-denied'
    ad.goto('http://t.local/#bcmadmin'); ad.wait_for_selector('[data-a=in]', timeout=25000); ad.click('[data-a=in]'); ad.wait_for_timeout(1500)
    t = ad.inner_text('#gsm-admin'); ok('before the rules are published, projects still show', 'Project PA' in t and 'Couldn’t read these' in t)
    FAIL['col solo'] = ''; ad.click('[data-a=ref]'); ad.wait_for_timeout(1500)
    t = ad.inner_text('#gsm-admin'); i = t.index('SHARED SOLO'); print(t[:i + 900])
    ok('admin lists the shared workbook by name', 'Solo workbook anon12' in t and '7 of 7' in t)
    ok('project counts leave it out', ad.inner_text('.agrid').split()[:2] == ['2', 'projects'] and 'SECRETNAME' not in t)
    print('leaks admin:', leaks(t)); ok('admin page: nothing that identifies anyone, own project named', not leaks(t) and 'My own project' in t)
    with ad.expect_download() as d: ad.locator('[data-a=sfile]').first.click()
    f = json.load(open(d.value.path())); ok('Save as a file holds the workbook', f['app'] == 'groundsmith' and f['data']['goal'] == 'Mine again' and not leaks(f))
    ok('file name carries no name', not leaks(d.value.suggested_filename))
    with ad.expect_download() as d: ad.click('[data-a=csv]')
    c = open(d.value.path(), encoding='utf-8-sig').read(); ok('research export: one solo row, no name', c.count('Solo workbook anon12') == 1 and not leaks(c) and 'Mine again' not in c and 'My own' not in c); print(leaks(c))
    with ad.expect_download() as d: ad.click('[data-a=json]')
    ok('data export is clean', not leaks(open(d.value.path(), encoding='utf-8').read()))
    ad.evaluate("()=>document.querySelectorAll('details.abp').forEach(d=>d.open=true)"); ad.locator('details.abp .abr [data-a=bst]').first.click(); ad.wait_for_function("()=>!/is writing the story/.test(document.getElementById('gsm-ast').innerText)", timeout=90000); st = ad.inner_text('#gsm-ast'); ok('a story is told, and is clean', len(st) > 400 and not leaks(st) and '▮' not in st); print(st[:700])
    ad.locator('details.abp .abr [data-a=b3d]').first.click(); ad.wait_for_function("()=>/Drag to turn|couldn/.test(document.getElementById('gsm-a3d').innerText)", timeout=90000); g3 = ad.inner_text('#gsm-a3d'); ok('3D is built', 'Drag to turn' in g3); ad.screenshot(path=OUT + '_3d.png')
    ad.evaluate("()=>document.querySelectorAll('details.abp').forEach(d=>d.open=true)"); ad.wait_for_timeout(200); ad.screenshot(path=OUT + '_admin.png', full_page=True)
    ok('admin: no sideways scroll', ad.evaluate('()=>document.documentElement.scrollWidth<=innerWidth+1'))
    # stop
    pg.click('[data-s=stop]'); FAIL['delete'] = 'unavailable'; pg.click('[data-s=stopyes]'); pg.wait_for_timeout(600)
    ok('a failed delete is said, and nothing more is sent', 'couldn’t be deleted yet' in txt('#gsm-sharebar') and json.loads(LS('groundsmith-web-share'))['paused'])
    FAIL['delete'] = ''; pg.click('[data-s=stopyes]'); pg.wait_for_timeout(600)
    ok('Stop deletes the copy and keeps the workbook', 'solo/anon12345' not in DB and LS('groundsmith-web-share') is None and 'Mine again' in LS('groundsmith-web-v1') and pg.is_visible('#gsm-share'))
    ok('its consent is forgotten', 'share' not in json.loads(LS('groundsmith-web-privacy')))
    ok('no sideways scroll', pg.evaluate('()=>document.documentElement.scrollWidth<=innerWidth+1'))
    # the tester's link, on a brand new device
    nw = fresh(''); nw.goto('http://t.local/#bcmshare'); nw.wait_for_selector('#gsm-priv', timeout=25000); nw.wait_for_timeout(1800)
    ok('link: the solo notice comes first', 'WORKING ON YOUR OWN' in nw.inner_text('#gsm-priv'))
    nw.click('[data-pv=ok]'); nw.wait_for_timeout(1500)
    ok('link: then the sharing notice', 'SHARE WITH OPERATIONAL' in nw.inner_text('#gsm-priv') and 'bcmshare' not in nw.url)
    nw.click('[data-pv=ok]'); nw.wait_for_timeout(800); nw.screenshot(path=OUT + '_link.png')
    ok('link: sharing is on from the first word', nw.is_visible('#gsm-sharebar'))
    nw.evaluate("()=>window.gsmTab(0)"); nw.wait_for_timeout(300); g = nw.locator('#gsm textarea.goal').first; g.fill('A brand new goal'); g.blur(); nw.wait_for_timeout(1200)
    nw.evaluate(hide); nw.wait_for_timeout(700); ok('link: first words are sent', 'A brand new goal' in (DB.get('solo/anon12345') or {}).get('data', {}).get('json', ''))
    nw.reload(); nw.wait_for_selector('#gsm-share', state='attached'); nw.wait_for_timeout(1500); ok('link: a new workbook is still the same one after a reload', 'isn’t the workbook' not in nw.inner_text('#gsm-sharebar'))
    ok('no page errors', not (pg.errs + ad.errs + nw.errs)); print(pg.errs + ad.errs + nw.errs)
    b.close()
print('ALL PASS' if not bad else 'FAILED: ' + '; '.join(bad)); sys.exit(bool(bad))

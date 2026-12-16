"""F8 step 5, EVERY WORKBOOK (v312; v320: cards, one person, Project at a glance), against fake Firebase modules (no network).
python3 -I f8dash.py JS WORKBOOK.json WIDTH OUTPREFIX
(based on f8lead.py) F8 step 3, Lead a project (v309, v310), against fake Firebase modules (no network).
python3 -I f8lead.py JS WORKBOOK.json WIDTH OUTPREFIX
Signs in as a fake Google lead, creates a project, edits it, shows the QR code, deletes it,
and prints every write the page made, in order, so the delete order can be checked."""
import json, sys, os
from playwright.sync_api import sync_playwright
JS, WB, W, OUT = sys.argv[1], sys.argv[2], int(sys.argv[3]), sys.argv[4]
SRC = open(JS, 'rb').read()
HTML = b'<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0"><div id="gsm-mount">L</div><script>window.GSM_ESRI_KEY="";var t=document.createElement("script");t.src="http://t.local/gsm-preview.js";document.body.appendChild(t);</script></body></html>'
APP = b'export function initializeApp(c,n){return {c,n}}'
AUTH = b'''let cur=null,subs=[];const fire=()=>subs.forEach(f=>f(cur));
export function getAuth(){return {get currentUser(){return cur},authStateReady:()=>Promise.resolve()}}
export function onAuthStateChanged(a,f){subs.push(f);setTimeout(()=>f(cur),0)}
export class GoogleAuthProvider{setCustomParameters(){}}
export function signInWithPopup(){cur={uid:'lead1',isAnonymous:false,displayName:'Test Lead',email:'lead@example.com'};fire();return Promise.resolve({user:cur})}
export function signInAnonymously(){cur={uid:'anon1',isAnonymous:true};fire();return Promise.resolve({user:cur})}
export function signOut(){cur=null;fire();return Promise.resolve()}'''
FS = b'''const D=window.__fsdb={},L=window.__fslog=[];let n=0;
const path=a=>a.join('/');
export function getFirestore(){return {}}
export function collection(db,...p){return {kind:'col',path:path(p)}}
export function doc(x,...p){if(x&&x.kind==='col'&&!p.length){n++;return {kind:'doc',path:x.path+'/AUTO'+n,id:'AUTO'+n}}const q=path(p);return {kind:'doc',path:q,id:q.split('/').pop()}}
export function serverTimestamp(){return {seconds:Math.floor(Date.now()/1000)}}
export function where(f,o,v){return {f,v}}
export function query(c,w){return {kind:'col',path:c.path,w}}
export function setDoc(r,d){L.push('set '+r.path);if(JSON.stringify(d).length>1e6)throw {code:'too-big'};D[r.path]=JSON.parse(JSON.stringify(d));return Promise.resolve()}
export function updateDoc(r,d){L.push('update '+r.path);if(!D[r.path])return Promise.reject({code:'not-found'});Object.assign(D[r.path],JSON.parse(JSON.stringify(d)));return Promise.resolve()}
export function getDoc(r){return Promise.resolve({exists:()=>!!D[r.path],data:()=>D[r.path]})}
export function deleteDoc(r){L.push('delete '+r.path);delete D[r.path];return Promise.resolve()}
export function getDocs(q){const pre=q.path+'/';const docs=Object.keys(D).filter(k=>k.startsWith(pre)&&!k.slice(pre.length).includes('/')).filter(k=>!q.w||D[k][q.w.f]===q.w.v).map(k=>({id:k.slice(pre.length),ref:{kind:'doc',path:k},data:()=>D[k]}));return Promise.resolve({docs})}'''
wb = json.load(open(WB))['data']
import os; T = os.path.dirname(os.path.abspath(WB)) + '/'
def wbj(f): return json.dumps(json.load(open(T+f))['data'])
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome', args=['--no-sandbox','--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
    ctx = b.new_context(viewport={'width': W, 'height': 900}, is_mobile=W < 600, has_touch=W < 600, accept_downloads=True)
    pg = ctx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e).split('\n')[0]))
    pg.on('console', lambda m: m.type == 'error' and 'Failed to load resource' not in m.text and errs.append('console: ' + m.text[:150]))
    def route(r):
        u = r.request.url
        if u.startswith('http://t.local/?') or u == 'http://t.local/': r.fulfill(status=200, content_type='text/html', body=HTML)
        elif u.startswith('http://t.local/gsm-preview.js'): r.fulfill(status=200, content_type='application/javascript', body=SRC)
        elif u.startswith('http://t.local/gsm-relief.js'): r.fulfill(status=200, content_type='application/javascript', body=open(os.path.join(os.path.dirname(os.path.abspath(JS)), 'gsm-relief.js'), 'rb').read())
        elif u.endswith('/firebase-app.js'): r.fulfill(status=200, content_type='application/javascript', body=APP, headers={'access-control-allow-origin': '*'})
        elif u.endswith('/firebase-auth.js'): r.fulfill(status=200, content_type='application/javascript', body=AUTH, headers={'access-control-allow-origin': '*'})
        elif u.endswith('/firebase-firestore.js'): r.fulfill(status=200, content_type='application/javascript', body=FS, headers={'access-control-allow-origin': '*'})
        else: r.abort()
    pg.route('**/*', route)
    pg.add_init_script("localStorage.setItem('groundsmith-web-v1',%s);localStorage.setItem('groundsmith-web-welcomed','1');localStorage.setItem('groundsmith-web-privacy',JSON.stringify({solo:{v:'9999'},join:{v:'9999'},lead:{v:'9999'}}));" % json.dumps(json.dumps(wb)))
    pg.goto('http://t.local/?f8test=1'); pg.wait_for_selector('#gsm-wlead', timeout=25000)
    D = lambda: pg.inner_text('#gsm-ldash')
    pg.evaluate("()=>document.querySelector('#gsm-wlead').click()"); pg.wait_for_timeout(500)
    pg.click('[data-l=signin]'); pg.wait_for_timeout(500)
    pg.click('[data-l=new]'); pg.wait_for_timeout(300)
    pg.fill('#gsm-lpn', 'Broad Street test'); pg.fill('#gsm-lpd', '2026-12-15')
    pg.click('[data-l=save]'); pg.wait_for_timeout(700)
    print('--- new project, empty table\n' + D())
    now = int(__import__('time').time())
    seed = {'p1': ('Ana', 'Residents', wbj('wb_clinic.json'), now - 60),
            'p2': ('Ben', 'Fire crews', wbj('wb_big.json'), now - 7200),
            'p3': ('Cy', 'Other: school board', wbj('wb_empty.json'), now - 3 * 86400),
            'p4': ('', '', '{not json', now - 30),
            'p5': ('Dee', 'Residents', wbj('wb_places_names.json'), now - 600)}
    pg.evaluate("""(seed)=>{const k=Object.keys(__fsdb).find(k=>k.includes('/keys/'));const pid=k.split('/')[1];
      for(const u in seed){const [n,v,j,t]=seed[u];__fsdb['projects/'+pid+'/workbooks/'+u]={uid:u,key:'x',name:n,voice:v,data:{fmt:'bcm-workbook',sv:2,json:j},saved:{seconds:t}}}}""", seed)
    pg.click('[data-l=dref]'); pg.wait_for_timeout(500)
    ok_all = True
    def ok(lab, c, why=''):
        global ok_all
        ok_all &= bool(c); print('PASS' if c else 'FAIL', lab, '' if c else why)
    pg.click('#gsm-lnav [data-n=people]'); pg.wait_for_timeout(300)
    ok('Add a saved workbook offered on Respondents', pg.locator('[data-l=dadd]').count() == 1)
    # a file that isn't a workbook
    pg.set_input_files('#gsm-dfile', files=[{'name': 'x.json', 'mimeType': 'application/json', 'buffer': b'{"hello":1}'}]); pg.wait_for_timeout(400)
    ok('not a workbook is refused', 'isn’t a Bear Canyon workbook' in D(), D()[:300])
    # a file as Save as a file makes it
    d = json.load(open(T + 'wb_1120.json'))['data']; d['who'] = 'Eve'
    buf = json.dumps({'app': 'groundsmith', 'v': 1, 'data': d}).encode()
    pg.set_input_files('#gsm-dfile', files=[{'name': 'bear-canyon-eve.json', 'mimeType': 'application/json', 'buffer': buf}]); pg.wait_for_timeout(400)
    ok('asks name and voice, name from the file', pg.input_value('#gsm-dfn') == 'Eve', D()[:400])
    ok('says it stays on this device', 'stays on this device' in D())
    nopt = pg.locator('#gsm-dfv option').count(); print('voice options:', nopt)
    nopt > 1 and pg.select_option('#gsm-dfv', index=1); pg.wait_for_timeout(100)
    pg.click('[data-l=daddyes]'); pg.wait_for_timeout(500)
    t = D()
    ok('added message', 'Eve’s workbook was added, on this device only.' in t, t[:300])
    ok('card shows it is from a file', 'added from a file, on this device only' in t)
    ok('counted in respondents started', '6 respondents started' in t, t[:200])
    ok('nothing sent to the database', not any('file-' in k for k in pg.evaluate('()=>Object.keys(__fsdb)')))
    ok('kept on the device', len(pg.evaluate("()=>{const k=Object.keys(localStorage).find(k=>k.startsWith('groundsmith-web-f8files-'));return JSON.parse(localStorage.getItem(k))}")) == 1)
    card = pg.locator('.ecard', has_text='Eve')
    ok('no Remind on a file card', card.locator('text=Remind').count() == 0)
    ok('not working now', 'NOW' not in card.inner_text())
    # survives Refresh (which re-reads the database)
    pg.click('[data-l=dref]'); pg.wait_for_timeout(600)
    ok('kept after Refresh', 'Eve' in D() and '6 respondents started' in D())
    # in Project at a glance
    pg.click('#gsm-lnav [data-n=glance]'); pg.wait_for_timeout(500)
    try:
        pg.wait_for_selector('#gsm-lstory .lsb', state='attached', timeout=90000); pg.wait_for_timeout(1500)
    except Exception as e: print('glance not read', str(e)[:100])
    g = D()
    ok('glance counts the file', '6 workbooks' in g or 'Read from 6 workbooks' in g or '6 respondents' in g, g[:600])
    pg.locator('#gsm-ldash').screenshot(path=OUT + '_glance.png')
    # her page: Remove, no Remind
    pg.click('#gsm-lnav [data-n=people]'); pg.wait_for_timeout(300)
    pg.locator('.ecard', has_text='Eve').locator('.ecn').click(); pg.wait_for_timeout(300)
    t = D()
    ok('person page: from a file, Remove, no Remind', 'added from a file' in t and 'Remove their workbook' in t and 'Remind' not in t, t[:400])
    pg.locator('#gsm-ldash').screenshot(path=OUT + '_person.png')
    pg.click('[data-l=ddel]'); pg.wait_for_timeout(200)
    ok('remove ask says the file is untouched', 'The file itself is not touched' in pg.inner_text('#gsm-ldash .warn'))
    pg.click('[data-l=ddelyes]'); pg.wait_for_timeout(400)
    ok('removed', 'removed from this device' in D() and 'Eve' not in pg.inner_text('#gsm-ldash .ecards') if pg.locator('#gsm-ldash .ecards').count() else True, D()[:300])
    ok('device copy gone', not any(k.startswith('groundsmith-web-f8files-') for k in pg.evaluate('()=>Object.keys(localStorage)')))
    # add again, then delete the project: the device copy goes too
    pg.set_input_files('#gsm-dfile', files=[{'name': 'e.json', 'mimeType': 'application/json', 'buffer': buf}]); pg.wait_for_timeout(300)
    pg.click('[data-l=daddyes]'); pg.wait_for_timeout(300)
    pg.locator('#gsm-ldash').screenshot(path=OUT + '_people.png')
    pg.click('[data-l=del]'); pg.wait_for_timeout(200); pg.click('[data-l=delyes]'); pg.wait_for_timeout(800)
    ok('project delete clears the device copy', not any(k.startswith('groundsmith-web-f8files-') for k in pg.evaluate('()=>Object.keys(localStorage)')))
    ok('no page errors', not errs, errs[:3])
    print('ALL PASS' if ok_all else 'SOME FAILED')
    b.close()

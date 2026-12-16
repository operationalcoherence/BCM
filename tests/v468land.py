"""v468: Share my landscape only: what is sent, switching, and the admin page. No network; fake Firebase from v459share.py.
python3 -I v468land.py JS WIDTH OUTPREFIX"""
import json, os, re, sys
H = os.path.dirname(os.path.abspath(__file__)); src = open(os.path.join(H, 'v459share.py')).read()
JS, W, OUT = sys.argv[1], int(sys.argv[2]), sys.argv[3]
sys.argv = ['x', JS, os.path.join(H, 'wb_1120.json'), str(W), OUT]
exec(src[:src.index('with sync_playwright() as p:')].replace('os.path.abspath(JS)', 'os.path.abspath(JS)'))
hide = "()=>{Object.defineProperty(document,'visibilityState',{value:'hidden',configurable:true});document.dispatchEvent(new Event('visibilitychange'))}"
R = lambda: DB['solo/anon12345']['data']; J = lambda: json.loads(R()['json'])
SAFE = set('land sv g q view m p z r eh ls d n c h map place line Mine Voice null'.split())
def words(o): return [x for x in re.findall(r'[^\W\d_]{2,}', json.dumps(o, ensure_ascii=False)) if x not in SAFE]
E1 = next(n for n in wb['m'] if n[5] == 1); wb['eh'] = {str(E1[8]): [['2026-12-01T10:11:12.000Z', 2], ['2026-12-03T10:11:12.000Z', 1]]}; wb['ls'] = [{'d': '2026-12-01', 'n': 3, 'c': [1, 1, 1, 0, 0], 'h': [0, 1, 0, 0, 0], 'map': 'line', 'x': 'SECRET'}]
with sync_playwright() as p:
    b = p.chromium.launch()
    def fresh(w, ex=''):
        cx = b.new_context(viewport={'width': W, 'height': 900}, accept_downloads=True); cx.expose_function('fakedb', fakedb); cx.route('**/*', route); pg = cx.new_page(); pg.errs = []; pg.on('pageerror', lambda e: pg.errs.append(str(e)))
        pg.add_init_script("if(!localStorage.getItem('seeded')){localStorage.setItem('seeded','1');localStorage.setItem('groundsmith-web-v1',%s);localStorage.setItem('groundsmith-web-welcomed','1');localStorage.setItem('groundsmith-web-privacy',JSON.stringify({solo:{v:'2026-12-16.1'}}));%s}" % (json.dumps(json.dumps(w)), ex))
        return pg
    def op(pg): pg.goto('http://t.local/'); pg.wait_for_selector('#gsm-share', state='attached', timeout=25000); pg.wait_for_timeout(1500); pg.evaluate('()=>window.gsmTab(5)'); pg.wait_for_timeout(300)
    pg = fresh(wb); op(pg); pg.click('#gsm-wsolo'); pg.wait_for_timeout(300)
    t = pg.inner_text('#gsm-priv'); ok('Begin offers the three choices', all(x in t for x in ('Share my landscape', 'Share my whole workbook', 'Not now'))); pg.screenshot(path=OUT + '_notice.png'); ok('the choices are in view without scrolling', pg.evaluate("()=>[...document.querySelectorAll('#gsm-priv [data-pv]')].every(b=>b.getBoundingClientRect().bottom<=innerHeight)"))
    pg.click('[data-pv=land]'); pg.wait_for_timeout(1500)
    ok('sent as a landscape', R()['fmt'] == 'bcm-landscape'); o = J(); print(json.dumps(o, ensure_ascii=False)[:700])
    ok('no word of theirs is sent', not words(o)); print(words(o)[:20]); ok('nothing that identifies anyone', not leaks(DB['solo/anon12345']))
    want = [n for n in wb['m'] if n[5] is not None]; ok('every note with an emotion, where it sits', [(n[0], n[1], n[2], n[5]) for n in o['m']] == [(n[0], n[1], n[2], n[5]) for n in want])
    ok('how the emotions changed is kept, by day', list(o['eh'].values())[0] == [['2026-12-01', 2], ['2026-12-03', 1]] and o['ls'][0]['d'] == '2026-12-01'); ok('days, not times', not re.search(r'T\d\d:', R()['json']))
    pg.evaluate('()=>window.gsmTab(5)'); pg.wait_for_timeout(300); t = pg.inner_text('#gsm-sharebar'); ok('the bar says only the landscape', 'SHARING YOUR LANDSCAPE WITH' in t and 'Saved to Operational Coherence' in t and 'Only your landscape is shared' in pg.text_content('#gsm .savehint')); pg.screenshot(path=OUT + '_bar.png')
    pg.click('.shsee > summary'); pg.wait_for_timeout(200); ok('See what is sent is what was sent', json.loads(re.search(r'\{"land".*\}', pg.text_content('.shout'), re.S).group(0)) == o); pg.click('.shsee > summary')
    seven = pg.evaluate("()=>{const a=JSON.parse(localStorage.getItem('groundsmith-web-v1')),q=gsmLand.open(gsmLand(a));return [a.m.filter(n=>n[5]!=null).map(n=>gsmNoteStrength(n[3])),q.m.map(n=>gsmNoteStrength(n[3]))]}")
    ok('the ground goes as high and low as with the words', all(abs(x - y) < .026 for x, y in zip(*seven)) and len(set(seven[0])) > 1); print(seven[1])
    pg.click('#gsm-sharebar [data-s=notice]'); pg.click('[data-pv=close]'); pg.wait_for_timeout(400); ok('Not now leaves it as it was', R()['fmt'] == 'bcm-landscape')
    pg.click('#gsm-sharebar [data-s=notice]'); pg.click('[data-pv=ok]'); pg.wait_for_timeout(1200); ok('changed to the whole workbook', R()['fmt'] == 'bcm-workbook' and 'YOUR WORKBOOK' in pg.inner_text('#gsm-sharebar'))
    pg.click('#gsm-sharebar [data-s=notice]'); pg.check('#gsm-pvrc'); pg.click('[data-pv=land]'); pg.wait_for_timeout(1200); ok('changed back: the words are gone from the shared copy', R()['fmt'] == 'bcm-landscape' and not words(J()) and R()['privacy']['rc'] == 1)
    pg.reload(); pg.wait_for_timeout(3000); pg.evaluate(hide); pg.wait_for_timeout(500); ok('still the landscape after a reload', R()['fmt'] == 'bcm-landscape')
    DB['solo/full5678'] = {'uid': 'full5678', 'name': '', 'started': '2026-12-15T20:00:00.000Z', 'saved': {'seconds': 1790000000}, 'data': {'fmt': 'bcm-workbook', 'json': json.dumps(wb), 'privacy': {'v': 'x', 'rc': 1}}}
    # a place map
    br = json.load(open(os.path.join(H, 'wb_broadview_spatial.json'))); br = br.get('data', br); keep = DB.pop('solo/anon12345')
    pl = fresh(br); op(pl); pl.click('#gsm-share [data-s=go]'); pl.click('[data-pv=land]'); pl.wait_for_timeout(1500); o = J(); s = json.dumps(o)
    ok('a place map goes without its place, words, or outlines', len(o['p']) > 20 and '40.35' not in s and '105.5' not in s and not words(o) and not any(n[4] for n in o['p'])); print(s[:300])
    DB['solo/place999'] = dict(DB['solo/anon12345'], uid='place999'); DB['solo/anon12345'] = keep; DB['solo/place999']['data']['privacy']['rc'] = 1
    em = fresh(dict(wb, m=[], p={'m': []})); n = len(LOG); op(em); em.click('#gsm-share [data-s=go]'); em.click('[data-pv=land]'); em.wait_for_timeout(1200); ok('no emotion yet, nothing sent, and said', not any(x.startswith('set') for x in LOG[n:]) and 'no note has an emotion' in em.inner_text('#gsm-sharebar'))
    # admin
    ad = fresh(wb); ad.goto('http://t.local/#bcmadmin'); ad.wait_for_selector('[data-a=in]', timeout=25000); ad.click('[data-a=in]'); ad.wait_for_timeout(2000); ad.evaluate("()=>document.querySelectorAll('details.abp').forEach(d=>d.open=true)")
    t = ad.inner_text('#gsm-admin'); i = t.index('SHARED SOLO'); print(t[i:i + 900])
    ok('admin says which shared what', 'Landscape' in t and 'Under BARE LANDSCAPES' in t and 'Shared without words' in t and '▮▮▮▴' not in t)
    with ad.expect_download() as d: ad.click('[data-a=csv]')
    import csv; C = {r['project']: r for r in csv.DictReader(open(d.value.path(), encoding='utf-8-sig'))}; a, f = C['Solo workbook anon12'], C['Solo workbook full56']
    diff = {k: (a[k], f[k]) for k in a if a[k] != f[k]}; print('differs:', diff); ok('its record matches the whole workbook’s, but for what was not shared', a['shared'] == 'landscape only' and a['questions_answered'] == '7' and all(a[k] == f[k] for k in a if k.split('_')[0] in ('acceptance', 'aggression', 'distrust', 'indifference', 'defiance', 'toward', 'low', 'holds', 'can', 'source', 'emotion', 'rock', 'map')) and a['actions_logged'] == '')
    shot = {}
    for code in ('anon12', 'full56', 'place9'):
        D = ad.locator('details.abp', has_text='Solo workbook ' + code); D.locator('[data-a=b3d]').first.click(); ad.wait_for_timeout(1000)
        ad.wait_for_function("()=>/Drag to turn|couldn/.test(document.getElementById('gsm-a3d').innerText)", timeout=90000); ad.wait_for_timeout(5000); ok(code + ': 3D is built', 'Drag to turn' in ad.inner_text('#gsm-a3d'))
        fr = ad.frame_locator('#gsm-a3d iframe'); tx = fr.locator('body').inner_text(); ok(code + ': no marks on screen', '▮' not in tx); cv = fr.locator('.gtbare .grel canvas').first; shot[code] = cv.screenshot(path=OUT + '_3d_' + code + '.png'); 
        if code == 'place9': ok('a place map shows the landscape, not land that is not theirs', not fr.locator('button', has_text='Real land').first.is_visible() and fr.locator('button[aria-pressed=true]', has_text='Your landscape').count() == 1)
        ad.click('[data-a=bx]')
    ok('no page errors', not (pg.errs + pl.errs + em.errs + ad.errs)); print(pg.errs + pl.errs + em.errs + ad.errs); ad.screenshot(path=OUT + '_admin.png', full_page=True); b.close()
print('ALL PASS' if not bad else 'FAILED: ' + '; '.join(bad)); sys.exit(bool(bad))

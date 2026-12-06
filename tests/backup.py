"""v384: never lose work. Quiet earlier copies (groundsmith-web-v1-bak, at most 3) and Restore an earlier copy on
Mapping Context. Seeds two older copies, checks the snapshot on open, restores one through the replace-confirm,
and checks the copy that was replaced is kept so the restore can be undone. Prints PASS/FAIL lines.
Usage: python3 -I backup.py WORKBOOK.json [OUTPNG]"""
import json, sys, time
from playwright.sync_api import sync_playwright
SRC = open('../gsm-preview.js', 'rb').read()
HTML = b'<!doctype html><html><head><meta charset="utf-8"></head><body><div id="gsm-mount">L</div><script>window.GSM_ESRI_KEY="";var t=document.createElement("script");t.src="http://t.local/gsm-preview.js";document.body.appendChild(t);</script></body></html>'
wb = json.load(open(sys.argv[1]))['data']; OUT = sys.argv[2] if len(sys.argv) > 2 else '/tmp/backup.png'
old1 = dict(wb, goal='OLDER COPY ONE ' + wb.get('goal', '')); old2 = dict(wb, goal='OLDER COPY TWO', m=wb.get('m', [])[:3])
now = int(time.time() * 1000)
bak = [{'t': now - 20 * 60000, 'd': json.dumps(old1)}, {'t': now - 3 * 3600000, 'd': json.dumps(old2)}]
ok = lambda c, m: print(('PASS ' if c else 'FAIL ') + m)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome', args=['--no-sandbox'])
    pg = b.new_page(viewport={'width': 420, 'height': 900}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e).split('\n')[0]))
    pg.route('**/*', lambda r: r.fulfill(status=200, content_type='text/html', body=HTML) if r.request.url == 'http://t.local/' else r.fulfill(status=200, content_type='application/javascript', body=SRC) if r.request.url.startswith('http://t.local/gsm-preview.js') else r.abort())
    pg.add_init_script("if(!sessionStorage.getItem('seeded')){sessionStorage.setItem('seeded','1');localStorage.setItem('groundsmith-web-v1',%s);localStorage.setItem('groundsmith-web-v1-bak',%s);localStorage.setItem('groundsmith-web-welcomed','1');localStorage.setItem('groundsmith-web-privacy',JSON.stringify({solo:{v:'9999'},join:{v:'9999'},lead:{v:'9999'}}));}" % (json.dumps(json.dumps(wb)), json.dumps(json.dumps(bak))))
    pg.goto('http://t.local/'); pg.wait_for_selector('#gsm', timeout=25000); pg.wait_for_timeout(800)
    L = lambda: pg.evaluate("JSON.parse(localStorage.getItem('groundsmith-web-v1-bak')||'[]')")
    l = L(); ok(len(l) == 3 and l[0]['d'] == pg.evaluate("localStorage.getItem('groundsmith-web-v1')"), 'the workbook as opened is kept as the newest copy (%d copies)' % len(l))
    pg.evaluate("window.gsmTab(0)"); pg.wait_for_timeout(500)
    ok(pg.is_visible('#gsm-rest'), 'Restore an earlier copy shows beside Open workbook')
    pg.click('#gsm-rest'); pg.wait_for_timeout(300)
    rows = pg.eval_on_selector_all('#gsm-restlist .restrow', 'r=>r.map(x=>x.textContent)'); print('  rows:', rows)
    ok(len(rows) == 2, 'two earlier copies listed (the one equal to now is not)')
    pg.screenshot(path=OUT, full_page=False, clip=None) if False else pg.locator('#gsm-restlist').screenshot(path=OUT)
    pg.click('#gsm-restlist [data-rk="1"]'); pg.wait_for_timeout(300)
    ok(pg.inner_text('#gsm-oct') == 'Restore this copy?', 'the replace-confirm asks: ' + pg.inner_text('#gsm-oct'))
    pg.click('#gsm-ono'); pg.wait_for_timeout(200)
    ok(pg.evaluate("JSON.parse(localStorage.getItem('groundsmith-web-v1')).goal") == wb.get('goal'), 'Keep mine leaves the workbook alone')
    pg.click('#gsm-restlist [data-rk="1"]'); pg.wait_for_timeout(300)
    with pg.expect_navigation(): pg.click('#gsm-oyes')
    pg.wait_for_selector('#gsm', timeout=25000); pg.wait_for_timeout(800)
    ok(pg.evaluate("JSON.parse(localStorage.getItem('groundsmith-web-v1')).goal") == 'OLDER COPY TWO', 'Replace restores the chosen copy')
    l = L(); ok(len(l) <= 3 and any(json.loads(x['d']).get('goal') == wb.get('goal') for x in l), 'the copy that was replaced is kept, so the restore can be undone (%d copies)' % len(l))
    print('  bytes in the copies:', len(pg.evaluate("localStorage.getItem('groundsmith-web-v1-bak')")))
    print('errors:', errs)
    b.close()

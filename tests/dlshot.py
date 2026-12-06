"""v384: every map download, at a given width (390 = a phone). Saves each PNG and prints its size and the title it
carries. 3D: every map on Landscape Analysis and the first Taking Action card. 2D: the line or place map on Mapping
Landscape. Usage: python3 -I dlshot.py WORKBOOK.json WIDTH OUTPREFIX"""
import json, sys
from playwright.sync_api import sync_playwright
SRC = open('../gsm-preview.js', 'rb').read(); REL = open('../gsm-relief.js', 'rb').read()
HTML = b'<!doctype html><html><head><meta charset="utf-8"></head><body><div id="gsm-mount">L</div><script>window.GSM_ESRI_KEY="";var t=document.createElement("script");t.src="http://t.local/gsm-preview.js";document.body.appendChild(t);</script></body></html>'
wb = json.load(open(sys.argv[1]))['data']; W = int(sys.argv[2]); OUT = sys.argv[3]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
    pg = b.new_page(viewport={'width': W, 'height': 844 if W < 600 else 900}, device_scale_factor=2 if W < 600 else 1, accept_downloads=True); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e).split('\n')[0]))
    def route(r):
        u = r.request.url
        if u == 'http://t.local/': r.fulfill(status=200, content_type='text/html', body=HTML)
        elif u.startswith('http://t.local/gsm-preview.js'): r.fulfill(status=200, content_type='application/javascript', body=SRC)
        elif u.startswith('http://t.local/gsm-relief.js'): r.fulfill(status=200, content_type='application/javascript', body=REL)
        else: r.abort()
    pg.route('**/*', route)
    pg.add_init_script("localStorage.setItem('groundsmith-web-v1',%s);localStorage.setItem('groundsmith-web-welcomed','1');localStorage.setItem('groundsmith-web-privacy',JSON.stringify({solo:{v:'9999'},join:{v:'9999'},lead:{v:'9999'}}));" % json.dumps(json.dumps(wb)))
    pg.goto('http://t.local/'); pg.wait_for_selector('#gsm', timeout=25000)
    def size(path):
        from struct import unpack
        d = open(path, 'rb').read(24); return unpack('>II', d[16:24])
    n = [0]
    def grab3d(tab, limit):
        pg.evaluate("window.gsmTab(%d)" % tab); pg.wait_for_timeout(1500)
        for _ in range(60):
            pg.mouse.wheel(0, 600); pg.wait_for_timeout(250)
        pg.wait_for_timeout(1500)
        rels = [x for x in pg.query_selector_all('.grel') if x.is_visible()][:limit]
        for g in rels:
            g.scroll_into_view_if_needed(); pg.wait_for_timeout(1200)
            dl = [x for x in g.query_selector_all('.bt') if x.inner_text() == 'Download']
            if not dl: continue
            dl[0].click(); pg.wait_for_timeout(200)
            with pg.expect_download(timeout=60000) as d: g.query_selector('.dlm [data-k=png]').click()
            f = '%s3d%d.png' % (OUT, n[0]); n[0] += 1; d.value.save_as(f); print('3D', tab, d.value.suggested_filename, size(f), f)
    grab3d(2, 4); grab3d(4, 1)
    pg.evaluate("window.gsmTab(1)"); pg.wait_for_timeout(1500)
    for i in ['gsm-ldl', 'gsm-pdl']:
        if pg.is_visible('#' + i):
            with pg.expect_download(timeout=60000) as d: pg.click('#' + i)
            f = '%s%s.png' % (OUT, i); d.value.save_as(f); print('2D', d.value.suggested_filename, size(f), f)
    print('errors:', errs)
    b.close()

import json, sys
from playwright.sync_api import sync_playwright
JS, RJ, WB, OUT, W, TAB = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4], int(sys.argv[5]), int(sys.argv[6])
SRC = open(JS, 'rb').read(); REL = open(RJ, 'rb').read()
HTML = b'<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0"><div id="gsm-mount">L</div><script>window.GSM_ESRI_KEY="";var t=document.createElement("script");t.src="http://t.local/gsm-preview.js";document.body.appendChild(t);</script></body></html>'
wb = json.load(open(WB))['data']
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
    pg = b.new_context(viewport={'width': W, 'height': 900}, is_mobile=W < 600, has_touch=W < 600, device_scale_factor=2 if W < 600 else 1).new_page(); errs = []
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
    pg.evaluate("window.gsmTab(%d)" % TAB); pg.wait_for_timeout(1500)
    for _ in range(40):
        if pg.query_selector('.grel canvas'): break
        pg.mouse.wheel(0, 600); pg.wait_for_timeout(400)
    els = pg.query_selector_all('.grel')
    if not els: print('NO 3D', errs); sys.exit(1)
    el = els[0]; el.scroll_into_view_if_needed(); pg.wait_for_timeout(5000)
    bb = el.bounding_box()
    # side labels: positions and overlaps
    info = pg.evaluate("""()=>{const g=document.querySelector('.grel');const R=g.getBoundingClientRect();return [...g.querySelectorAll('.lb')].filter(e=>e.style.display!=='none'&&e.offsetWidth).map(e=>{const r=e.getBoundingClientRect();return [e.textContent.slice(0,12),Math.round(r.left-R.left),Math.round(r.top-R.top),Math.round(r.width),Math.round(r.height)]}).filter(a=>/HELP|HINDER|PRESENT|FUTURE|GOAL/.test(a[0]))}""")
    print(W, 'map box h', round(bb['height']), info, errs[:3])
    pg.screenshot(path=OUT, clip={'x': 0, 'y': bb['y'], 'width': W, 'height': min(900 - bb['y'], bb['height'] + 260)})
    b.close()

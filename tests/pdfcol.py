# The PDF report's gathered text (no pictures) as JSON. Build the JS with tests/pdfhack.sh first (exposes collect, skips image waits).
# python3 pdfcol.py /tmp/hack_min.js WORKBOOK.json OUT.json ; compare two OUT files before/after a change.
import json, sys
from playwright.sync_api import sync_playwright
JS, WB, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
SRC=open(JS,'rb').read()
HTML=b'<!doctype html><html><head><meta charset="utf-8"></head><body><div id="gsm-mount">L</div><script>window.GSM_ESRI_KEY="";var t=document.createElement("script");t.src="http://t.local/gsm-preview.js";document.body.appendChild(t);</script></body></html>'
wb=json.load(open(WB))['data']
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':1400,'height':900})
    errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)))
    def route(r):
        u=r.request.url
        if u=='http://t.local/': r.fulfill(status=200,content_type='text/html',body=HTML)
        elif u.startswith('http://t.local/gsm-preview.js'): r.fulfill(status=200,content_type='application/javascript',body=SRC)
        else: r.abort()
    pg.route('**/*',route)
    pg.add_init_script("localStorage.setItem('groundsmith-web-v1',%s);localStorage.setItem('groundsmith-web-welcomed','1');localStorage.setItem('groundsmith-web-privacy',JSON.stringify({solo:{v:'9999'},join:{v:'9999'},lead:{v:'9999'}}));"%json.dumps(json.dumps(wb)))
    pg.goto('http://t.local/'); pg.wait_for_selector('#gsm',timeout=20000); pg.wait_for_timeout(1000)
    R=pg.evaluate("delete window.gsmPlaceCapture; window.__col(function(){}).then(function(R){['bareImg','placeImg'].forEach(function(k){delete R[k]});R.cards.forEach(function(c){delete c.img});return R})")
    json.dump(R,open(OUT,'w'),indent=1,ensure_ascii=False)
    print(OUT, 'errors:', errs[:3])
    b.close()

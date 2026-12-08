"""Card terrain check (v408): scroll every card map into view and report data-fail (should be None) and canvas (should be True).
    python3 terrcards.py ../gsm-preview.js WORKBOOK.json ..."""
import json, sys
from playwright.sync_api import sync_playwright
JS, WBS = sys.argv[1], sys.argv[2:]
SRC=open(JS,'rb').read()
HTML=b'<!doctype html><html><head><meta charset="utf-8"></head><body><div id="gsm-mount">L</div><script>window.GSM_ESRI_KEY="";var t=document.createElement("script");t.src="http://t.local/gsm-preview.js";document.body.appendChild(t);</script></body></html>'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome',args=['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader'])
    for WB in WBS:
        wb=json.load(open(WB))['data']; pg=b.new_page(viewport={'width':1280,'height':900}); log=[]
        pg.on('console',lambda m: log.append(m.type+': '+m.text[:200]) if m.type in('warning','error') else None)
        pg.on('pageerror',lambda e: log.append('PAGEERR '+str(e)[:200]))
        pg.route('**/*',lambda r: r.fulfill(status=200,content_type='text/html',body=HTML) if r.request.url=='http://t.local/' else (r.fulfill(status=200,content_type='application/javascript',body=SRC) if 'gsm-preview' in r.request.url else r.abort()))
        pg.add_init_script("localStorage.setItem('groundsmith-web-v1',%s);localStorage.setItem('groundsmith-web-welcomed','1');localStorage.setItem('groundsmith-web-privacy',JSON.stringify({solo:{v:'9999'},join:{v:'9999'},lead:{v:'9999'}}));"%json.dumps(json.dumps(wb)))
        pg.goto('http://t.local/'); pg.wait_for_selector('#gsm'); pg.wait_for_timeout(1500)
        pg.evaluate("gsmTab(4)"); pg.wait_for_timeout(1500)
        pg.evaluate("document.querySelectorAll('details').forEach(d=>d.open=true)"); pg.wait_for_timeout(300)
        n=pg.evaluate("document.querySelectorAll('.gterr-card').length")
        for i in range(n):
            pg.evaluate("document.querySelectorAll('.gterr-card')[%d].scrollIntoView({block:'center'})"%i); pg.wait_for_timeout(1500)
        pg.wait_for_timeout(2000)
        r=pg.evaluate("[...document.querySelectorAll('.gterr-card')].map(h=>[h.getAttribute('data-m'),h.getAttribute('data-fail'),!!h.querySelector('svg.cpath'),!!h.querySelector('canvas'),(h.getAttribute('data-ids')||'').length, h.closest('.coa')?((window.gsmFind&&1)):0])")
        print('=====',WB,n,r); print('\n'.join(log[:8]))
        pg.close()

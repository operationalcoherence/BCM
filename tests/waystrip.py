"""v354: prints each Taking Action card's top text for All ways and for each way. Usage: python3 -I waystrip.py WORKBOOK.json [N]"""
import json, sys
from playwright.sync_api import sync_playwright
SRC = open('../gsm-preview.js', 'rb').read(); REL = open('../gsm-relief.js', 'rb').read()
HTML = b'<!doctype html><html><head><meta charset="utf-8"></head><body><div id="gsm-mount">L</div><script>window.GSM_ESRI_KEY="";var t=document.createElement("script");t.src="http://t.local/gsm-preview.js";document.body.appendChild(t);</script></body></html>'
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
    wb = json.load(open(sys.argv[1]))['data']; pg = b.new_page(viewport={'width': 1400, 'height': 900}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    def route(r):
        u = r.request.url
        if u == 'http://t.local/': r.fulfill(status=200, content_type='text/html', body=HTML)
        elif u.startswith('http://t.local/gsm-preview.js'): r.fulfill(status=200, content_type='application/javascript', body=SRC)
        elif u.startswith('http://t.local/gsm-relief.js'): r.fulfill(status=200, content_type='application/javascript', body=REL)
        else: r.abort()
    pg.route('**/*', route)
    pg.add_init_script("localStorage.setItem('groundsmith-web-v1',%s);localStorage.setItem('groundsmith-web-welcomed','1');localStorage.setItem('groundsmith-web-privacy',JSON.stringify({solo:{v:'9999'},join:{v:'9999'},lead:{v:'9999'}}));" % json.dumps(json.dumps(wb)))
    pg.goto('http://t.local/'); pg.wait_for_selector('#gsm'); pg.wait_for_timeout(1500)
    pg.evaluate("window.gsmTab(4)"); pg.wait_for_timeout(800)
    n = pg.evaluate("document.querySelectorAll('#gsm .coa').length")
    lim = int(sys.argv[2]) if len(sys.argv)>2 else n
    for i in range(min(n,lim)):
        pg.evaluate("i=>{var c=document.querySelectorAll('#gsm .coa')[i];for(var e=c;e;e=e.parentElement){if(e.tagName=='DETAILS')e.open=true;} c.scrollIntoView()}", i); pg.wait_for_timeout(2500)
        S = "i=>{var c=document.querySelectorAll('#gsm .coa')[i];var s=c.querySelector('.tastrip');return s?[...s.children].filter(x=>x.offsetParent!==null||x.style.display!=='none').filter(x=>x.style.display!=='none').map(x=>'   | '+x.innerText.replace(/\\n/g,' ')).join('\\n'):'(no strip)'}"
        print('=== CARD', i, pg.evaluate("i=>document.querySelectorAll('#gsm .coa')[i].querySelector('.hd').innerText.split('\\n')[0]", i))
        btns = pg.evaluate("i=>[...document.querySelectorAll('#gsm .coa')[i].querySelectorAll('.gtrb button')].map(b=>b.textContent)", i)
        print(' bar:', btns)
        print(pg.evaluate(S, i))
        for j, lab in list(enumerate(btns))[1:]:
            pg.evaluate("([i,j])=>document.querySelectorAll('#gsm .coa')[i].querySelectorAll('.gtrb button')[j].click()", [i, j]); pg.wait_for_timeout(300)
            print(' -- selected', lab); print(pg.evaluate(S, i))
        if btns:
            pg.evaluate("i=>document.querySelectorAll('#gsm .coa')[i].querySelectorAll('.gtrb button')[0].click()", i)
    for e in dict.fromkeys(errs): print('  !!', e[:300])
    b.close()

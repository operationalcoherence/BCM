"""v362: Two Ways numbered with three answers and their effects; the designed PDF report (cover, summary, sections, course maps, appendix, Operational Coherence footer).
Usage: python3 -I tests/v361.py [WORKBOOK.json ...]"""
import json, os, re, sys
from playwright.sync_api import sync_playwright
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..') + '/'
SRC = open(R + 'gsm-preview.js', 'rb').read(); REL = open(R + 'gsm-relief.js', 'rb').read()
HTML = b'<!doctype html><html><head><meta charset="utf-8"></head><body><div id="gsm-mount">L</div><script>window.GSM_ESRI_KEY="";var t=document.createElement("script");t.src="http://t.local/gsm-preview.js";document.body.appendChild(t);</script></body></html>'
import io
from pypdf import PdfReader
JSPDF = open('/home/claude/tools/jspdf.umd.min.js','rb').read() if os.path.exists('/home/claude/tools/jspdf.umd.min.js') else None
FILES = sys.argv[1:] or [R + 'tests/' + f for f in ('wb_1120.json', 'wb_empty.json')]
ok_all = True
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
    for f in FILES:
        d = json.load(open(f))['data']; name = os.path.basename(f)
        pg = b.new_page(viewport={'width': 1300, 'height': 900}, accept_downloads=True); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e).split('\n')[0]))
        def route(r):
            u = r.request.url
            if u == 'http://t.local/': r.fulfill(status=200, content_type='text/html', body=HTML)
            elif u.startswith('http://t.local/gsm-preview.js'): r.fulfill(status=200, content_type='application/javascript', body=SRC)
            elif u.startswith('http://t.local/gsm-relief.js'): r.fulfill(status=200, content_type='application/javascript', body=REL)
            elif 'jspdf' in u and JSPDF: r.fulfill(status=200, content_type='application/javascript', body=JSPDF)
            else: r.abort()
        pg.route('**/*', route)
        pg.add_init_script("localStorage.setItem('groundsmith-web-v1',%s);localStorage.setItem('groundsmith-web-welcomed','1');localStorage.setItem('groundsmith-web-privacy',JSON.stringify({solo:{v:'9999'},join:{v:'9999'},lead:{v:'9999'}}));" % json.dumps(json.dumps(d)))
        pg.goto('http://t.local/'); pg.wait_for_selector('#gsm', timeout=25000)
        pg.evaluate('window.gsmTab(2)'); pg.wait_for_timeout(5000)
        A = pg.evaluate("document.querySelector('#gsm').innerText")
        checks = []
        if 'TWO WAYS OF RUNNING' in A:
            checks.append(('two ways numbered, three answers', 'Way 1' in A and 'Only 2 stays' in A and 'What your answer changes' in A, ''))
            pg.evaluate("[...document.querySelectorAll('#gsm .sread .ech')].find(b=>/Only 2 stays/.test(b.textContent)).click()"); pg.wait_for_timeout(2500)
            A2 = pg.evaluate("document.querySelector('#gsm').innerText")
            checks.append(('only 2: says what has to change, with an undo', 'You said only way 2 stays' in A2 and 'change your answer' in A2, ''))
            pg.evaluate('window.gsmTab(4)'); pg.wait_for_timeout(4000)
            T = pg.evaluate("document.querySelector('#gsm').innerText")
            checks.append(('Taking Action carries the way that stays', 'THE WAY THAT STAYS' in T.upper(), ''))
            pg.evaluate('window.gsmTab(2)'); pg.wait_for_timeout(2500)
            pg.evaluate("[...document.querySelectorAll('#gsm a')].find(a=>/change your answer/.test(a.textContent)).click()"); pg.wait_for_timeout(2500)
            checks.append(('change your answer asks again', 'Which ways stay?' in pg.evaluate("document.querySelector('#gsm').innerText"), ''))
        if JSPDF:
            with pg.expect_download(timeout=240000) as di:
                pg.evaluate('window.gsmReportPdf()')
            pth = '/tmp/v362_' + name + '.pdf'; di.value.save_as(pth)
            rd = PdfReader(pth); txt = ' '.join(pp.extract_text() or '' for pp in rd.pages)
            checks.append(('report made', len(rd.pages) >= 2, len(rd.pages)))
            checks.append(('footer on every page', all('OPERATIONAL COHERENCE' in (pp.extract_text() or '').replace('  ', ' ') or 'O P E R A T I O N A L' in (pp.extract_text() or '') for pp in rd.pages), ''))
            checks.append(('cover and appendix', 'Landscape reading' in txt and 'The workbook it was read from' in txt, ''))
            if 'Way 1' in A:
                checks.append(('courses of action with maps', 'Courses of action' in txt and sum(len(pp.images) for pp in rd.pages) >= 3, sum(len(pp.images) for pp in rd.pages)))
        checks.append(('no page errors', not errs, errs[:2]))
        for lab, ok, why in checks:
            ok_all &= ok; print('PASS' if ok else 'FAIL', name, '-', lab, '' if ok else why)
        pg.close()
print('ALL PASS' if ok_all else 'SOME FAILED')

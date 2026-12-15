"""v451: PDF section 2 is the seven rows' full stories, not WHY IT BEHAVES THIS WAY. Was v362: Two Ways numbered with three answers and their effects; the designed PDF report (cover, summary, sections, course maps, appendix, Operational Coherence footer).
Usage: python3 -I tests/v361.py [WORKBOOK.json ...]"""
import json, os, re, sys
from playwright.sync_api import sync_playwright
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..') + '/'
SRC = open(R + 'gsm-preview.js', 'rb').read(); REL = open(R + 'gsm-relief.js', 'rb').read()
HTML = b'<!doctype html><html><head><meta charset="utf-8"></head><body><div id="gsm-mount">L</div><script>window.GSM_ESRI_KEY="";var t=document.createElement("script");t.src="http://t.local/gsm-preview.js";document.body.appendChild(t);</script></body></html>'
import io
from pypdf import PdfReader
JSPDF = open('/home/claude/tools/jspdf.umd.min.js','rb').read() if os.path.exists('/home/claude/tools/jspdf.umd.min.js') else None
FILES = sys.argv[1:] or [R + 'tests/' + f for f in ('wb_1120.json', 'wb_clinic.json', 'fuel_break_20.json', 'wb_broadview_spatial.json', 'wb_empty.json')]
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
        with pg.expect_download(timeout=240000) as di:
            pg.evaluate('window.gsmReportPdf()')
        pth = '/tmp/v451_' + name + '.pdf'; di.value.save_as(pth)
        n_full = pg.evaluate("window.gsmSevenQ.build().querySelectorAll('.sqf').length")
        rd = PdfReader(pth); pages = [pp.extract_text() or '' for pp in rd.pages]; txt = ' '.join(pages)
        flat = re.sub(r'\s+', ' ', txt)
        checks = [('report made', len(rd.pages) >= 2, len(rd.pages)),
                  ('no Why it behaves this way', 'Why it behaves this way' not in flat and 'WHY IT BEHAVES' not in flat.upper().replace(' ', '') , ''),
                  ('section 2 when the page has full stories', ('The seven questions, in full' in flat) == (n_full > 0), n_full),
                  ('no page errors', not errs, errs[:2])]
        open('/tmp/v451_' + name + '.txt', 'w').write(txt)
        for lab, ok, why in checks:
            ok_all &= ok; print('PASS' if ok else 'FAIL', name, '-', lab, '' if ok else why)
        pg.close()
print('ALL PASS' if ok_all else 'SOME FAILED')

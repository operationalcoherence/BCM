"""Everything on the pages against everything in the PDF. Lists each sentence a reader can open on Mapping Context, Mapping Landscape,
Landscape Analysis, or Taking Action that the report does not carry.
Usage: python3 -I tests/pdfall.py JS WORKBOOK.json ..."""
import json, os, re, sys, unicodedata
from playwright.sync_api import sync_playwright
from pypdf import PdfReader
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..') + '/'
SRC = open(sys.argv[1], 'rb').read(); REL = open(R + 'gsm-relief.js', 'rb').read()
JSPDF = open('/home/claude/tools/jspdf.umd.min.js', 'rb').read()
HTML = b'<!doctype html><html><head><meta charset="utf-8"></head><body><div id="gsm-mount">L</div><script>window.GSM_ESRI_KEY="";var t=document.createElement("script");t.src="http://t.local/gsm-preview.js";document.body.appendChild(t);</script></body></html>'
norm = lambda s: re.sub(r'[^a-z0-9]+', '', s.lower())
fail = 0
os.makedirs('/tmp/a', exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
    for f in sys.argv[2:]:
        f = f if os.path.exists(f) else R + 'tests/' + f
        d = json.load(open(f))['data']; name = os.path.basename(f)[:-5]
        pg = b.new_page(viewport={'width': 1300, 'height': 900}, accept_downloads=True); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e).split('\n')[0]))
        pg.on('console', lambda m: 'gsm report' in m.text and errs.append(m.text))
        def route(r):
            u = r.request.url
            if u == 'http://t.local/': r.fulfill(status=200, content_type='text/html', body=HTML)
            elif u.startswith('http://t.local/gsm-preview.js'): r.fulfill(status=200, content_type='application/javascript', body=SRC)
            elif u.startswith('http://t.local/gsm-relief.js'): r.fulfill(status=200, content_type='application/javascript', body=REL)
            elif 'leaflet' in u and u.split('?')[0].endswith(('.js', '.css')): r.fulfill(status=200, content_type='application/javascript' if '.js' in u else 'text/css', headers={'Access-Control-Allow-Origin': '*'}, body=open('/home/claude/tools/node_modules/leaflet/dist/leaflet.' + ('js' if '.js' in u else 'css'), 'rb').read())
            elif 'jspdf' in u: r.fulfill(status=200, content_type='application/javascript', body=JSPDF)
            else: r.abort()
        pg.route('**/*', route)
        pg.add_init_script("localStorage.setItem('groundsmith-web-v1',%s);localStorage.setItem('groundsmith-web-welcomed','1');localStorage.setItem('groundsmith-web-privacy',JSON.stringify({solo:{v:'9999'},join:{v:'9999'},lead:{v:'9999'}}));" % json.dumps(json.dumps(d)))
        pg.goto('http://t.local/'); pg.wait_for_selector('#gsm', timeout=25000)
        with pg.expect_download(timeout=400000) as di: pg.evaluate('window.gsmReportPdf(true)')
        pth = '/tmp/a/' + name + '.pdf'; di.value.save_as(pth); pg.wait_for_timeout(800)
        rd = PdfReader(pth); txt = ' '.join(x.extract_text() or '' for x in rd.pages)
        # footers fall inside paragraphs that cross a page
        txt = re.sub(r'THE BEAR CANYON METHOD\s+·[^\n]*\n', ' ', txt)
        txt2 = re.sub(r'The Bear Canyon Method\s+·[^\n]*\n|Page \d+ of \d+\s*|operationalcoherence\.com', ' ', txt)
        print('=====', name, len(rd.pages), 'pages', 'place map' if 'withthenoteswheretheyweremarked' in norm(txt) else 'no place map', errs)
        # everything the person wrote or marked, from the file itself
        pl = lambda x: re.sub(r'[\u0300-\u036f]', '', unicodedata.normalize('NFD', x.replace('ł', 'l').replace('Ł', 'L')))
        T = norm(pl(txt2))
        have = lambda what, x: norm(pl(x)) in T or any(norm(pl(x))[:i] in T and norm(pl(x))[i:] in T for i in range(4, len(norm(x)) - 3)) or print('  DATA MISS', what, x[:120]) or bad.append(what)
        bad = []; miss = 0; W = d.get('asks') or {}
        for x in [d.get('goal') or '', d.get('who') or '', ((d.get('p') or {}).get('loc') or {}).get('name') or ''] + [l for a in d.get('a') or [] for l in a.split('\n')]: x.strip() and have('goal, name, place, or answer', x)
        for o in d.get('others') or []:
            for x in [o['name'], o.get('goal') or ''] + [l for a in o.get('a') or [] for l in a.split('\n')]: x.strip() and have('from ' + o['name'], x)
        for r in (d.get('m') or []) + ((d.get('p') or {}).get('m') or []):
            (r[3] or '').strip() and have('note', r[3])
            for vo in [r[7]] + (r[10] if len(r) > 10 and r[10] else []): vo and have('voice', 'Voice: ' + (r[7] or vo)) and have('voice', vo)
            r[6] is not None and have('source', 'Source: ' + ["I saw it", "Someone told me", "A document or record", "An assumption"][r[6]])
        for k, v in W.items(): k.startswith('cons|') and v and have('what holds it', v)
        for k, v in (d.get('decisions') or {}).items(): have('decision', v.get('w') or ''); have('decision', k.split('|')[1])
        for a in d.get('acts') or []: have('what you did', a['x'])
        'could not be drawn' in txt and bad.append('a map') or None
        for tab in (2, 4):
            pg.evaluate('window.gsmTab(%d)' % tab); pg.wait_for_timeout(5000)
            rows = pg.evaluate("""()=>{const o=[],P=document.getElementById('gsm-pat');
              for(let i=0;i<4;i++)P.querySelectorAll('details:not([open])').forEach(d=>{d.open=true});
              P.querySelectorAll('p,li,h2,h3,h4,.sqa,.tafmr,.tala-r,.taact,.coacall,.csec,.tacost,.tawatch,.tatip,.tatime,.tacond,.tachk,.tawy').forEach(e=>{
                if(e.querySelector('p,li')||e.offsetParent===null||e.closest('.leaflet-container'))return;
                let s=[],x=e;while(x&&x!==P){if(x.className&&typeof x.className=='string')s.unshift(x.className.split(' ')[0]);x=x.parentElement}
                if(e.matches('.tamap')||e.querySelector('textarea')||e.closest('.pempty,.tafields,.gfold.gthow,.brh,.fhelp,.wad')||/^THE PATHWAYS THROUGH/.test(e.textContent))return;const c=e.cloneNode(true);c.querySelectorAll('button,.tsl,.csl,.cq,.csmore,.srnb,.stn,svg,style').forEach(z=>z.remove());
                o.push([s.slice(-4).join('>'),c.textContent.replace(/\\s+/g,' ').trim()])});return o}""")
            seen = set(); n = 0
            for path, t in rows:
                for s in re.split(r'(?<=[.!?])\s+', t):
                    k = norm(pl(s))
                    if len(k) < 16 or k in seen: continue
                    seen.add(k); n += 1
                    # a sentence that crosses a page has the page's head or foot inside it
                    if k not in T and not any(k[:i] in T and k[i:] in T for i in range(4, len(k) - 3)): miss += 1; print('  T%d MISS [%s] %s' % (tab, path, s[:170]))
            print('  tab', tab, 'sentences', n)
        fail += bool(miss or bad or errs); print('  ', 'FAIL' if miss or bad or errs else 'ok', 'missing from the page', miss, 'from the file', len(bad))
        pg.close()
    b.close()
print('ALL PASS' if not fail else 'SOME FAILED'); sys.exit(bool(fail))

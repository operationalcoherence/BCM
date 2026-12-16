"""v463: the short report. Makes it for each workbook; fails on page errors, over 30 pages (v466 added pages he asked for), or a main course left out.
Usage: python3 -I tests/v463short.py JS WORKBOOK.json ...   (PDFs go to /tmp/v463_*.pdf)"""
import os, re, sys
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'pdfall.py')).read()
i = src.index("        # everything the person wrote"); j = src.index("        pg.close()\n    b.close()")
src = src[:i].replace("'/tmp/a/' + name", "'/tmp/v463_' + name").replace('gsmReportPdf(true)', 'gsmReportPdf()') + '''
        pg.evaluate('window.gsmTab(4)'); pg.wait_for_timeout(1500)
        want = pg.evaluate("()=>[...document.querySelectorAll('#gsm-pat .coa')].filter(c=>!c.closest('.tamore')&&c.offsetParent).map(c=>c.querySelector('.taact').textContent).slice(0,6)")
        left = [t for t in want if norm(t) not in T0]
        ok = not errs and not left and len(rd.pages) <= 30
        fail += not ok; print('  ', 'ok' if ok else 'FAIL', 'left out', left)
''' + src[j:]
src = src.replace("        print('=====', name", "        T0 = norm(txt)\n        print('=====', name", 1).replace("__file__", repr(os.path.abspath(__file__)))
if os.path.exists('/home/claude/tools/Questrial.ttf'):
    src = src.replace("            elif 'jspdf' in u", "            elif u.endswith('Questrial-Regular.ttf'): r.fulfill(status=200, headers={'Access-Control-Allow-Origin': '*'}, body=open('/home/claude/tools/Questrial.ttf','rb').read())\n            elif 'jspdf' in u", 1)
if '--phone' in sys.argv:
    sys.argv.remove('--phone'); src = src.replace("'width': 1300, 'height': 900", "'width': 390, 'height': 844")
src = src.replace("        pg.evaluate('window.gsmTab(4)'); pg.wait_for_timeout(1500)", '''        left0 = pg.evaluate("()=>({veil:[...document.body.children].some(e=>e.style&&e.style.zIndex=='2147483647'),fs:document.querySelectorAll('#gsm .fs.grel').length,ov:document.documentElement.style.overflow||(window.innerWidth===1500?'window size':''),msg:document.getElementById('gsm-pdfmsg').textContent})")
        if left0['veil'] or left0['fs'] or left0['ov'] or 'PDF saved' not in left0['msg']: errs.append('page not given back: ' + str(left0))
        pg.evaluate('window.gsmTab(4)'); pg.wait_for_timeout(1500)''', 1)
if '--land' in sys.argv:
    # stand-in mountains and imagery: the real map servers cannot be reached from the test browser
    sys.argv.remove('--land')
    src = src.replace("fail = 0\n", """fail = 0
import numpy as np, io
from PIL import Image
def land(u):
    z, a, b = [int(v) for v in re.findall(r'/(\\d+)/(\\d+)/(\\d+)(?:\\.png)?$', u.split('?')[0])[0]]
    X, Y = (a, b) if 'terrarium' in u else (b, a)
    n = 2 ** z; g = (np.arange(256) + .5) / 256
    px, py = np.meshgrid((X + g) / n * 26000, (Y + g) / n * 26000)
    h = 2400 + 70 * np.sin(px * 4.1 + np.sin(py * 2.3) * 1.4) * np.cos(py * 3.3) + 25 * np.sin(px * 9.7 + py * 6.1) + 8 * np.sin(px * 23 - py * 19) + 3 * np.sin(px * 61 + py * 47)
    if 'terrarium' in u:
        v = h + 32768; A = np.stack([v // 256, v % 256, (v % 1) * 256], -1)
        m = 'RGB'
    elif 'World_Imagery' in u:
        k = np.clip((h - 2200) / 400, 0, 1)[..., None]; r = np.random.RandomState(X * 7 + Y).rand(256, 256, 1) * 34
        A = np.clip(np.array([96, 122, 78]) * (1 - k) + np.array([206, 190, 160]) * k + r - 17, 0, 255); m = 'RGB'
    else:
        A = np.zeros((256, 256, 4)); A[126:130, :, :] = [255, 255, 255, 220]; m = 'RGBA'
    f = io.BytesIO(); Image.fromarray(A.astype('uint8'), m).save(f, 'PNG'); return f.getvalue()
""", 1).replace("            elif 'jspdf' in u", "            elif 'elevation-tiles' in u or 'arcgisonline' in u: r.fulfill(status=200, content_type='image/png', headers={'Access-Control-Allow-Origin': '*'}, body=land(u))\n            elif 'jspdf' in u", 1)
exec(compile(src, 'v463short', 'exec'))

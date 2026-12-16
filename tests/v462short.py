"""v462: the short report. Makes it for each workbook; fails on page errors, over 17 pages, or a main course left out.
Usage: python3 -I tests/v462short.py JS WORKBOOK.json ...   (PDFs go to /tmp/v462_*.pdf)"""
import os, re, sys
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'pdfall.py')).read()
i = src.index("        # everything the person wrote"); j = src.index("        pg.close()\n    b.close()")
src = src[:i].replace("'/tmp/a/' + name", "'/tmp/v462_' + name").replace('gsmReportPdf(true)', 'gsmReportPdf()') + '''
        pg.evaluate('window.gsmTab(4)'); pg.wait_for_timeout(1500)
        want = pg.evaluate("()=>[...document.querySelectorAll('#gsm-pat .coa')].filter(c=>!c.closest('.tamore')&&c.offsetParent).map(c=>c.querySelector('.taact').textContent).slice(0,6)")
        left = [t for t in want if norm(t) not in T0]
        ok = not errs and not left and len(rd.pages) <= 17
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
exec(compile(src, 'v462short', 'exec'))

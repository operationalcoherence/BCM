"""v461: the short report. Makes it for each workbook; fails on page errors, over 17 pages, or a main course left out.
Usage: python3 -I tests/v461short.py JS WORKBOOK.json ...   (PDFs go to /tmp/v461_*.pdf)"""
import os, re, sys
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'pdfall.py')).read()
i = src.index("        # everything the person wrote"); j = src.index("        pg.close()\n    b.close()")
src = src[:i].replace("'/tmp/a/' + name", "'/tmp/v461_' + name").replace('gsmReportPdf(true)', 'gsmReportPdf()') + '''
        pg.evaluate('window.gsmTab(4)'); pg.wait_for_timeout(1500)
        want = pg.evaluate("()=>[...document.querySelectorAll('#gsm-pat .coa')].filter(c=>!c.closest('.tamore')&&c.offsetParent).map(c=>c.querySelector('.taact').textContent).slice(0,6)")
        left = [t for t in want if norm(t) not in T0]
        ok = not errs and not left and len(rd.pages) <= 17
        fail += not ok; print('  ', 'ok' if ok else 'FAIL', 'left out', left)
''' + src[j:]
src = src.replace("        print('=====', name", "        T0 = norm(txt)\n        print('=====', name", 1).replace("__file__", repr(os.path.abspath(__file__)))
if os.path.exists('/home/claude/tools/Questrial.ttf'):
    src = src.replace("            elif 'jspdf' in u", "            elif u.endswith('Questrial-Regular.ttf'): r.fulfill(status=200, headers={'Access-Control-Allow-Origin': '*'}, body=open('/home/claude/tools/Questrial.ttf','rb').read())\n            elif 'jspdf' in u", 1)
exec(compile(src, 'v461short', 'exec'))

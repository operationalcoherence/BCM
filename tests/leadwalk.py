"""v339 walk of the project leader screens on the sample project: At a glance, People, and the project's
Landscape Analysis and Taking Action, each a screenshot plus text.  python3 -I leadwalk.py JS WIDTH OUTPREFIX [gpat]"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from leadlib import boot
JS, W, OUT = sys.argv[1], int(sys.argv[2]), sys.argv[3]
only = sys.argv[4] if len(sys.argv) > 4 else 'gpat'
pw, b, pg, errs = boot(JS, W)
H = lambda: pg.evaluate('document.documentElement.scrollHeight')
if 'g' in only:
    print('GLANCE page height', H(), '| dash height', pg.evaluate("document.getElementById('gsm-ldash').getBoundingClientRect().height"))
    pg.query_selector('#gsm-ldash').screenshot(path=OUT + '_glance.png')
    open(OUT + '_glance.txt', 'w').write(pg.inner_text('#gsm-ldash'))
if 'p' in only:
    pg.click('#gsm-lnav button[data-n=people]'); pg.wait_for_timeout(1000)
    print('PEOPLE dash height', pg.evaluate("document.getElementById('gsm-ldash').getBoundingClientRect().height"))
    pg.query_selector('#gsm-ldash').screenshot(path=OUT + '_people.png')
    open(OUT + '_people.txt', 'w').write(pg.inner_text('#gsm-ldash'))
for k, nm in (('a', 't2'), ('t', 't3')):
    if k not in only: continue
    pg.click('#gsm-lnav button[data-n=%s]' % nm)
    pg.wait_for_timeout(4000); pg.wait_for_selector('#gsm-lnav', timeout=30000)
    if nm == 't3': pg.click('#gsm-lnav button[data-n=t3]')
    pg.wait_for_timeout(9000)
    print(nm, 'height', H())
    pg.screenshot(path=OUT + '_' + nm + '.png', full_page=True)
    open(OUT + '_' + nm + '.txt', 'w').write(pg.inner_text('body'))
print('errors', errs[:5]); b.close(); pw.stop()

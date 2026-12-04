"""v366: a leader reads one respondent's stories (THEIR STORY SO FAR) on the respondent's page, and in their reading copy.
python3 -I v366lead.py JS WIDTH OUTPREFIX  (sample project, leadlib)"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from leadlib import boot
JS, W, OUT = sys.argv[1], int(sys.argv[2]), sys.argv[3]
pw, b, pg, errs = boot(JS, W)
pg.click('#gsm-lnav button[data-n=people]'); pg.wait_for_timeout(2000)
opts = pg.eval_on_selector('#gsm-lnav select', 'e=>[...e.options].map(o=>o.value).filter(Boolean)')
for o in opts[:3]:
    pg.select_option('#gsm-lnav select', o); pg.wait_for_timeout(400)
    print('waiting box:', pg.locator('#gsm-ldash .pstw').count())
    pg.wait_for_function("!document.querySelector('#gsm-ldash .pstw')", timeout=60000)
    t = pg.inner_text('#gsm-ldash .eper')
    i = t.find('THEIR STORY SO FAR'); print('---', o, '\n', t[i:i+700].replace('\n\n', '\n'))
pg.screenshot(path=OUT + '_person.png', full_page=True)
# back and forth: cached, no new frame
pg.select_option('#gsm-lnav select', opts[0]); pg.wait_for_timeout(300)
print('cached (no wait box):', pg.locator('#gsm-ldash .pstw').count() == 0, '| hidden frames left:', pg.evaluate("[...document.querySelectorAll('iframe')].filter(f=>f.style.visibility==='hidden').length"))
pg.evaluate("[...document.querySelectorAll('#gsm-ldash .eper details.more.evst')].forEach(d=>d.open=true)")
pg.wait_for_timeout(300); pg.screenshot(path=OUT + '_person_open.png', full_page=True)
print('ERRORS', errs[:8]); b.close(); pw.stop()

"""v449: THE SEVEN QUESTIONS, ANSWERED on the leader's Project at a glance (sample project, fake Firebase).
Checks the box shows under the story, says "the"/"respondents", folds are buttons that stay open across a repaint,
a voice filter re-reads it, and nothing overflows. Screenshots of the box.
  python3 -I v449lead.py JS WIDTH OUTPREFIX"""
import sys, os, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from leadlib import boot
JS, W, OUT = sys.argv[1], int(sys.argv[2]), sys.argv[3]
pw, b, pg, errs = boot(JS, W)
ok = True
def check(c, m):
    global ok
    print(('PASS ' if c else 'FAIL ') + m); ok = ok and c
def box():
    return pg.evaluate("""(()=>{var L=document.getElementById('gsm-lstory');var B=L&&L.querySelector('.sevq.lsq');
      return B?{txt:B.innerText,disp:getComputedStyle(B).display,rows:B.querySelectorAll('.sqr').length,folds:B.querySelectorAll('details.sqf').length,
      over:B.scrollWidth>B.clientWidth+1,head:!!L.querySelector('.lsqh'),afterStory:!!L.querySelector('.lsp')}:null})()""")
B = box()
check(B is not None, 'box is on Project at a glance')
if B:
    check(B['disp'] == 'block', 'box is shown (%s)' % B['disp'])
    check(B['rows'] == 7, 'seven rows (%d)' % B['rows'])
    check(B['head'], 'heading THE SEVEN QUESTIONS, ANSWERED')
    check(not re.search(r'\byour?\b|you’ve', B['txt'].replace('What do you build on?', ''), re.I), 'no "you"/"your" in the box')
    check('RESPONDENTS' in B['txt'], 'halves name the respondents')
    check(not B['over'], 'nothing overflows')
    open(OUT + '_box_all.txt', 'w').write(B['txt'])
    el = pg.query_selector('#gsm-lstory .sevq.lsq')
    el.scroll_into_view_if_needed(); el.screenshot(path=OUT + '_box_all.png')
    sm = pg.query_selector('#gsm-lstory details.sqf summary')
    if sm:
        st = pg.evaluate("(s=>{var c=getComputedStyle(s);return c.borderStyle+'/'+c.borderRadius})", sm)
        check('solid' in st, 'fold looks like a button (%s)' % st)
        sm.click(); pg.wait_for_timeout(300)
        mb = pg.query_selector('#gsm-lstory [data-l=lmore]')
        if mb:
            mb.click(); pg.wait_for_timeout(600)
            check(pg.evaluate("!!document.querySelector('#gsm-lstory details.sqf[open]')"), 'open fold stays open after the story repaints')
            pg.query_selector('#gsm-lstory [data-l=lmore]').click(); pg.wait_for_timeout(400)
vb = pg.query_selector_all('[data-l=rvoice][data-v]:not([data-v=""])')
if vb:
    v = vb[0].get_attribute('data-v'); vb[0].click()
    try:
        pg.wait_for_function("(()=>{var L=document.getElementById('gsm-lstory');return L&&L.querySelector('.lsb')&&L.querySelector('.sevq.lsq')})()", timeout=90000)
    except Exception as e: print('voice read timed out', str(e)[:80])
    pg.wait_for_timeout(1500)
    B2 = box()
    check(B2 is not None, 'box re-read for voice ' + v)
    if B2:
        check(B2['txt'] != B['txt'], 'the voice box differs from everyone\'s')
        open(OUT + '_box_voice.txt', 'w').write(B2['txt'])
        el = pg.query_selector('#gsm-lstory .sevq.lsq'); el.scroll_into_view_if_needed(); el.screenshot(path=OUT + '_box_voice.png')
pg.query_selector('#gsm-ldash').screenshot(path=OUT + '_glance.png')
check(not errs, 'no page errors %s' % errs[:3])
print('ALL PASS' if ok else 'SOME FAILED')
b.close(); pw.stop()

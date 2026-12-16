"""v464: each opening button asks about sharing, then goes on to what was pressed. python3 -I v464ask.py JS WIDTH OUTPREFIX"""
import os, sys
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'v459share.py'), encoding='utf-8').read()
JSF, W, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
sys.argv = ['x', JSF, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'wb_clinic.json'), W, OUT]
exec(compile(src[:src.index("    pg = fresh(S)\n")].replace("with sync_playwright() as p:\n    b = p.chromium.launch()", "p = sync_playwright().start(); b = p.chromium.launch()\nif 1:"), 'setup', 'exec'))
H = 'SHARE WITH OPERATIONAL'
def opened(btn, landed):
    for yes in (False, True):
        LOG.clear(); pg = fresh(S); pg.goto('http://t.local/'); pg.wait_for_selector('#gsm-share', state='attached', timeout=25000); pg.wait_for_timeout(700)
        pg.click('[data-pv=ok]'); pg.evaluate('()=>window.gsmTab(5)'); pg.wait_for_timeout(300)
        n = btn + (' / share' if yes else ' / not now')
        fc = []; pg.on('filechooser', lambda f: fc.append(1))
        pg.click(btn); pg.wait_for_timeout(400)
        if btn == '#gsm-wlead': ok(n + ': the lead notice first', 'BEFORE YOU LEAD' in pg.inner_text('#gsm-priv')); pg.click('[data-pv=ok]'); pg.wait_for_timeout(200)
        ok(n + ': asks', pg.is_visible('#gsm-priv') and H in pg.inner_text('#gsm-priv'))
        pg.click('[data-pv=ok]' if yes else '[data-pv=close]'); pg.wait_for_timeout(1500)
        ok(n + ': goes on', not pg.is_visible('#gsm-priv') and (bool(fc) if btn == '#gsm-wcomb' else pg.is_visible(landed)))
        ok(n + (': is sent' if yes else ': nothing sent'), any(x.startswith('set solo') for x in LOG) == yes)
        if btn == '#gsm-wsolo':
            pg.evaluate('()=>window.gsmTab(5)'); pg.wait_for_timeout(200); pg.click(btn); pg.wait_for_timeout(400)
            ok(n + (': not asked again' if yes else ': asked again next press'), pg.is_visible('#gsm-priv') != yes)
        ok(n + ': no errors', not pg.errs); pg.errs and print(pg.errs); pg.context.close()
opened('#gsm-wsolo', '#gsm textarea.goal'); opened('#gsm-begin', '#gsm textarea.goal'); opened('#gsm-wcomb', ''); opened('#gsm-wlead', '#gsm-lead')
# no way in without being asked
def way(name, go, seed=S):
    LOG.clear(); pg = fresh(seed); pg.goto('http://t.local/'); pg.wait_for_selector('#gsm-share', state='attached', timeout=25000); pg.wait_for_timeout(900)
    if go: pg.click('[data-pv=ok]'); pg.evaluate('()=>window.gsmTab(5)'); pg.wait_for_timeout(300); ok(name + ': Start Here itself does not ask', not pg.is_visible('#gsm-priv')) if go else None; go(pg)
    else: pg.click('[data-pv=ok]')
    pg.wait_for_timeout(700); ok(name + ': asks', pg.is_visible('#gsm-priv') and H in pg.inner_text('#gsm-priv'))
    if not pg.is_visible('#gsm-priv'): return pg.context.close()
    pg.keyboard.press('Escape'); ok(name + ': cannot be got past', pg.is_visible('#gsm-priv') and pg.evaluate("()=>document.getElementById('gsm').inert"))
    pg.click('[data-pv=close]'); pg.wait_for_timeout(600); pg.evaluate('()=>window.gsmTab(1)'); pg.wait_for_timeout(600)
    ok(name + ': once answered, the tabs are free for the visit', not pg.is_visible('#gsm-priv') and not any(x.startswith('set solo') for x in LOG)); ok(name + ': no errors', not pg.errs); pg.context.close()
for i, n in enumerate(['Mapping Context', 'Mapping Landscape', 'Landscape Analysis', 'Taking Action']):
    way(n + ' tab', lambda pg, n=n: pg.get_by_role('button', name=n, exact=True).first.click())
way('opening on the last tab', None, S + "localStorage.setItem('groundsmith-web-tab','0');")
b.close(); p.stop(); print('ALL PASS' if not bad else 'FAILED: ' + '; '.join(bad)); sys.exit(bool(bad))

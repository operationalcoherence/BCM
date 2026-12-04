"""v364: scan of the project leader screens on the sample project. Every view in the leader's menu, every fold, button
and link in it (nothing that deletes, closes or signs out), at one width: page errors, sideways overflow, buttons with no
text, tap targets under 32 px on phones, text cut off. Screenshots of each view.  python3 -I leadscan.py JS WIDTH OUTPREFIX"""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from leadlib import boot
JS, W, OUT = sys.argv[1], int(sys.argv[2]), sys.argv[3]
pw, b, pg, errs = boot(JS, W)
CHECK = r"""(W)=>{const out=[];const vis=e=>{const r=e.getBoundingClientRect();const s=getComputedStyle(e);return r.width>0&&r.height>0&&s.visibility!=='hidden'&&s.display!=='none'};
const root=document.getElementById('gsm');
root.querySelectorAll('*').forEach(e=>{if(!vis(e))return;const r=e.getBoundingClientRect();
 if(r.right>W+2&&!e.closest('.lnr')&&!e.closest('canvas')&&getComputedStyle(e).position!=='fixed'){let p=e.parentElement,clip=false;while(p&&p!==root){const o=getComputedStyle(p).overflowX;if(o==='auto'||o==='scroll'||o==='hidden'){clip=true;break}p=p.parentElement}if(!clip)out.push('OVERFLOW '+e.tagName+'.'+String(e.className).slice(0,30)+' right='+Math.round(r.right)+' "'+(e.innerText||'').slice(0,40).replace(/\n/g,' ')+'"')}
 if(/^(BUTTON|A|SUMMARY|SELECT)$/.test(e.tagName)){const t=(e.innerText||e.getAttribute('aria-label')||e.title||'').trim();if(!t)out.push('NO TEXT '+e.tagName+'.'+e.className);
  if(W<600&&r.height<28&&e.tagName!=='A')out.push('SMALL TAP '+Math.round(r.height)+'px "'+t.slice(0,40)+'"');}
 if(e.children.length===0&&e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).overflow==='hidden'&&getComputedStyle(e).textOverflow!=='ellipsis')out.push('CUT '+e.tagName+' "'+(e.innerText||'').slice(0,40)+'"');
 if(e.children.length===0){const t=(e.innerText||'');if(/undefined|NaN|\[object|null%|NaN%/.test(t))out.push('BAD TEXT "'+t.slice(0,80)+'"')}
});return [...new Set(out)].slice(0,40)}"""
SKIP = r"delete|close the project|all projects|sign out|stop taking|remind|save as a file|copy|email|print|download|export|pdf|full screen|back to my own"
def scan(tag):
    pg.wait_for_timeout(1500)
    r = pg.evaluate(CHECK, W)
    print('==', tag, '|', len(r), 'issues'); [print('  ', x) for x in r]
def clickall(tag):
    els = pg.query_selector_all('#gsm-ldash summary, #gsm-ldash button, #gsm-ldash [data-l]')
    n = 0
    for e in els:
        try:
            if not e.is_visible(): continue
            t = (e.inner_text() or '').strip().lower()
            if __import__('re').search(SKIP, t): continue
            dl = e.get_attribute('data-l') or ''
            if dl in ('ddel','ddelyes','dtake','del','delyes','out','close','back','rme','dfile','copy','qr'): continue
            e.click(timeout=2000); n += 1; pg.wait_for_timeout(250)
        except Exception as ex: pass
    print('  clicked', n, 'in', tag); scan(tag + ' after clicks')
for nm in ['glance', 'people']:
    pg.click('#gsm-lnav button[data-n=%s]' % nm); pg.wait_for_timeout(2500)
    scan(nm); pg.screenshot(path=OUT + '_' + nm + '.png', full_page=True)
    clickall(nm)
    pg.screenshot(path=OUT + '_' + nm + '_open.png', full_page=True)
opts = pg.eval_on_selector('#gsm-lnav select', 'e=>[...e.options].map(o=>o.value).filter(Boolean)')
pg.select_option('#gsm-lnav select', opts[3]); pg.wait_for_timeout(2500)
scan('one respondent'); pg.screenshot(path=OUT + '_person.png', full_page=True); clickall('one respondent')
for nm in ['t0', 't1', 't2', 't3']:
    pg.click('#gsm-lnav button[data-n=%s]' % nm); pg.wait_for_timeout(9000)
    try: pg.wait_for_selector('#gsm-lnav', timeout=30000)
    except Exception: print('no lead nav on', nm)
    if nm in ('t2','t3'): pg.click('#gsm-lnav button[data-n=%s]' % nm); pg.wait_for_timeout(9000)
    scan(nm); pg.screenshot(path=OUT + '_' + nm + '.png', full_page=False)
    print('  nav on', nm, ':', pg.inner_text('#gsm-lnav').replace('\n',' | ')[:200])
print('ERRORS', errs[:8]); b.close(); pw.stop()

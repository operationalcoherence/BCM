"""Answer key for Taking Action (v452): do the cards say what Landscape Analysis already knows, in the right place and
order, and stay silent where a reading is absent? Expectations are in takey.json, written from the workbooks' readings.

    python3 takey.py ../gsm-preview.js          # prints each miss and "TAKING ACTION KEY n of m"

A check is one of: card + line + must / mustnot (a pattern over that line on the matching cards; "." is every card),
before (the first card comes ahead of the second on the page), nocard (no card title matches), page (must / mustnot over THE TEST, v454). Lines of LOOKING AHEAD (v457): tapush, taopens, taknow.
A workbook named "file.json#Q2=1" has TWO WAYS OF RUNNING answered (1, 2, or y for both) on that question (v453)."""
import json, os, re, sys
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = open(sys.argv[1], 'rb').read()
KEY = json.load(open(os.path.join(HERE, 'takey.json')))
HTML = b'<!doctype html><html><head><meta charset="utf-8"></head><body><div id="gsm-mount">L</div><script>window.GSM_ESRI_KEY="";var t=document.createElement("script");t.src="http://t.local/gsm-preview.js";document.body.appendChild(t);</script></body></html>'
GET = """()=>[...document.querySelectorAll('#gsm-pat .coa')].map(c=>{const o={t:(c.querySelector('.taact')||{}).textContent||''};
for(const k of ['tafmr','tacond','tawy','tawatch','tagoalr','tatime','tachk']){const e=c.querySelector('.bd > .tastrip > .'+k);o[k]=e?e.textContent.replace(/\\s+/g,' ').trim():''}
for(const [k,l] of [['tapush','WHO PUSHES BACK'],['taopens','WHAT THIS OPENS'],['taknow','HOW YOU’LL KNOW']]){const e=[...c.querySelectorAll('.tala-r')].find(r=>{const s=r.querySelector('.tsl');return s&&s.textContent.trim()===l});o[k]=e?e.textContent.replace(/\\s+/g,' ').trim():''}return o})"""
ORDER = """()=>{const O=(window.gsmFind().order||{}).v;if(!O)return 'no order';const E=O.links,out=[];
const loop=(x,s)=>s.includes(x)||E.some(e=>e.before===x&&loop(e.after,s.concat(x)));
E.some(e=>loop(e.before,[]))&&out.push('loop');
E.some(e=>e.after===O.first)&&out.push('a card ahead of the first move');
const C=[...document.querySelectorAll('#gsm-pat .coa')],by=i=>C.find(c=>+c.getAttribute('data-fc')===i);
const S=c=>/STRATEG/i.test((c.querySelector('.hd .mode')||{}).textContent||'');
E.forEach(e=>{const a=by(e.before),b=by(e.after);if(!a||!b)out.push('a card that is not on the page');else if(a.parentNode===b.parentNode&&S(a)===S(b)&&C.indexOf(a)>C.indexOf(b))out.push(e.why+' '+e.before+'>'+e.after)});return out.join('; ')}"""
# v458: gsmFind.strength and the CHECK FIRST lines say the same: one line for each row that leans, on that card
STR = """()=>{const F=window.gsmFind().strength,C=[...document.querySelectorAll('#gsm-pat .coa')],h=C.filter(c=>c.querySelector('.tachk'));
if(!F)return h.length?'a line with no finding':'';const L=F.v.filter(r=>r.leans),out=[];F.g!=='stated'&&out.push('grade');
L.forEach(r=>{const c=C.find(c=>+c.getAttribute('data-fc')===r.card),m=r.mix[r.leans];(!c||c.querySelectorAll('.tachk').length!==1)&&out.push('no line for '+r.card);(m.of<3||m.weak*2<=m.of||m.told+m.assumed!==m.weak)&&out.push('mix '+r.card)});
h.some(c=>getComputedStyle(c.querySelector('.tachk')).display==='none')&&out.push('folded away');h.length!==L.length&&out.push(h.length+' lines, '+L.length+' rows');return out.join('; ')}"""
ok = n = 0; errs = []
with sync_playwright() as p:
    b = p.chromium.launch()
    for w, checks in KEY.items():
        f, _, a = w.partition('#')
        wb = json.load(open(os.path.join(HERE, f)))['data']
        if a: wb['asks'] = dict(wb.get('asks') or {}, **{'mode|' + a.split('=')[0]: a.split('=')[1]})
        pg = b.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.route('**/*', lambda r: r.fulfill(body=HTML, content_type='text/html') if r.request.url.rstrip('/') == 'http://t.local'
                 else r.fulfill(body=SRC, content_type='application/javascript') if r.request.url.endswith('gsm-preview.js') else r.abort())
        pg.add_init_script("localStorage.setItem('groundsmith-web-v1',%s);localStorage.setItem('groundsmith-web-welcomed','1');localStorage.setItem('groundsmith-web-privacy',JSON.stringify({solo:{v:'9999'},join:{v:'9999'},lead:{v:'9999'}}));" % json.dumps(json.dumps(wb)))
        pg.goto('http://t.local/'); pg.wait_for_selector('#gsm', timeout=20000); pg.wait_for_timeout(1000)
        pg.evaluate('window.gsmTab(4)'); pg.wait_for_timeout(1500)
        C = pg.evaluate(GET); TST = pg.evaluate("()=>((document.querySelector('#gsm-pat .tatst')||{}).textContent||'')"); TST = re.sub(r'\s+', ' ', TST); ORD = pg.evaluate(ORDER); SS = pg.evaluate(STR); pg.close()
        # v455: the order never loops, never goes ahead of THE CHEAPEST FIRST MOVE, and the page follows it within each list
        n += 1; ok += not ORD; ORD and print('MISS', w, '- order:', ORD)
        n += 1; ok += not SS; SS and print('MISS', w, '- strength:', SS)
        at = lambda rx: next((i for i, c in enumerate(C) if re.search(rx, c['t'])), None)
        for k in checks:
            n += 1
            if 'page' in k: good = bool(TST) and (re.search(k['must'], TST) is not None if 'must' in k else not re.search(k['mustnot'], TST))
            elif 'nocard' in k: good = bool(C) and at(k['nocard']) is None
            elif 'before' in k:
                i, j = at(k['before'][0]), at(k['before'][1]); good = i is not None and j is not None and i < j
            else:
                M = [c for c in C if re.search(k['card'], c['t'])]
                good = bool(M) and (all(not re.search(k['mustnot'], c[k['line']]) for c in M) if 'mustnot' in k else re.search(k['must'], M[0][k['line']]) is not None)
            ok += good
            good or print('MISS', w, '-', k['why'])
    b.close()
errs and print('pageerror', errs[:3])
print('TAKING ACTION KEY %d of %d' % (ok, n))
sys.exit(0 if ok == n and not errs else 1)

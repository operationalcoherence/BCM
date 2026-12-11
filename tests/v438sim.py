"""v438 check (F3 finish): cards read the simulator. Fails on v437.
(1) rule 4 widened: the run with nothing changed has a move beyond indifference where the test expects one (wb_1120);
(2) every LOOKING AHEAD with IF NOTHING CHANGES says what the run shows ("Run forward"); HOW YOU'LL KNOW says "in the forecast";
(3) WHAT THIS OPENS reads the run in order ("Run in order"); (4) a card that moves nothing comes after every card that moves something in its list
and says so; (5) no "will" in LOOKING AHEAD.
Was: F3 S1 check: gsmSim on the six. Same input gives the same output (run twice, and on a shuffled copy of the notes);
the input is not changed; Now's step-0 shares match the force bar; a summary per run.
    python3 -I sim.py ../gsm-preview.js WORKBOOK.json ..."""
import json, sys, re
from playwright.sync_api import sync_playwright
JS, WBS = sys.argv[1], sys.argv[2:]
SRC=open(JS,'rb').read()
HTML=b'<!doctype html><html><head><meta charset="utf-8"></head><body><div id="gsm-mount">L</div><script>window.GSM_ESRI_KEY="";var t=document.createElement("script");t.src="http://t.local/gsm-preview.js";document.body.appendChild(t);</script></body></html>'
EV="""()=>{const S=gsmSim(gsmSimIn());const wide=S.runs[1].mv?S.runs[1].mv.filter(m=>m[4]==='w').length:-1;
 const cards=[...document.querySelectorAll('.coa')].map(c=>({par:c.parentNode,kind:!!(c.className.match(/strat/)),still:!!c._still,
  rows:[...c.querySelectorAll('.tala-r')].map(r=>r.textContent.replace(/\\s+/g,' ').trim()),tip:(c.querySelector('.tatip')||{}).textContent||''}));
 const order=[];const pars=[...new Set(cards.map(c=>c.par))];
 pars.forEach(p=>{const L=cards.filter(c=>c.par===p);let seenStill=false;L.forEach(c=>{if(c.still)seenStill=true;else if(seenStill)order.push('moving card after a still one')})});
 return {wide:wide,nstill:cards.filter(c=>c.still).length,order:order,rows:cards.map(c=>({still:c.still,rows:c.rows,tip:c.tip}))}}"""
bad=0
WANT_WIDE={'wb_1120.json'}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome',args=['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader'])
    for WB in WBS:
        wb=json.load(open(WB))['data']; pg=b.new_page(viewport={'width':1280,'height':900}); log=[]
        pg.on('pageerror',lambda e: log.append('PAGEERR '+str(e)[:200]))
        pg.route('**/*',lambda r: r.fulfill(status=200,content_type='text/html',body=HTML) if r.request.url=='http://t.local/' else (r.fulfill(status=200,content_type='application/javascript',body=SRC) if 'gsm-preview' in r.request.url else r.abort()))
        pg.add_init_script("localStorage.setItem('groundsmith-web-v1',%s);localStorage.setItem('groundsmith-web-welcomed','1');localStorage.setItem('groundsmith-web-privacy',JSON.stringify({solo:{v:'9999'},join:{v:'9999'},lead:{v:'9999'}}));"%json.dumps(json.dumps(wb)))
        pg.goto('http://t.local/'); pg.wait_for_selector('#gsm'); pg.wait_for_timeout(1500)
        pg.evaluate("gsmTab(3)"); pg.wait_for_timeout(2500); pg.evaluate("gsmTab(4)"); pg.wait_for_timeout(2500)
        r=pg.evaluate(EV); f=[]
        if r['wide']<0: f.append('no move record (mv) in gsmSim')
        if WB in WANT_WIDE and r['wide']<1: f.append('rule 4 not widened: no move beyond indifference in the run with nothing changed')
        f+=r['order']
        for c in r['rows']:
            T=' '.join(c['rows'])
            for x in c['rows']:
                if x.startswith('IF NOTHING CHANGES') and 'Run forward' not in x: f.append('IF NOTHING CHANGES not from the forecast: '+x[:90])
                if x.startswith('HOW YOU') and 'forecast' not in x: f.append('HOW YOU\'LL KNOW not from the forecast: '+x[:90])
                if x.startswith('WHAT THIS OPENS') and 'Run in order' not in x: f.append('WHAT THIS OPENS not run in order: '+x[:90])
            if c['still'] and 'WHAT IT MOVES' not in T: f.append('a still card does not say so')
            if re.search(r'\bwill\b',T+c['tip']): f.append('"will" in LOOKING AHEAD: '+T[:90])
        bad+=bool(f) or bool(log)
        print('=====',WB,'OK' if not f and not log else 'FAIL','wide moves',r['wide'],'still cards',r['nstill'])
        for x in f[:8]: print('  ',x)
        print('\n'.join(log[:5])); pg.close()
print('ALL PASS' if not bad else 'FAILED %d'%bad)

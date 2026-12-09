"""F3 S1 check: gsmSim on the six. Same input gives the same output (run twice, and on a shuffled copy of the notes);
the input is not changed; Now's step-0 shares match the force bar; a summary per run.
    python3 -I sim.py ../gsm-preview.js WORKBOOK.json ..."""
import json, sys
from playwright.sync_api import sync_playwright
JS, WBS = sys.argv[1], sys.argv[2:]
SRC=open(JS,'rb').read()
HTML=b'<!doctype html><html><head><meta charset="utf-8"></head><body><div id="gsm-mount">L</div><script>window.GSM_ESRI_KEY="";var t=document.createElement("script");t.src="http://t.local/gsm-preview.js";document.body.appendChild(t);</script></body></html>'
EV="""()=>{const I=gsmSimIn(),J=JSON.stringify(I),a=gsmSim(I),b=gsmSim(JSON.parse(J)),
 sh=JSON.parse(J);sh.notes.reverse();sh.conds.reverse();const c=gsmSim(sh);
 const N=['aggression','acceptance','distrust','indifference','defiance'],R=[1,3,2,0,4];
 const pct=B=>{const T=R.reduce((s,k)=>s+B[k].n,0);return R.filter(k=>B[k].n).map(k=>N[k]+' '+Math.round(100*B[k].n/T))};
 const bare=(gsmFind().bare||{}).v, barS=bare?bare.bar.map(x=>x.n.toLowerCase()+' '+x.v):null;
 const sum=r=>{const L=r.steps[12],F=r.steps[0];return {k:r.k,i:r.i,name:r.name,moved:r.moved,changed:L.filter((e,j)=>e!==F[j]).length,b0:pct(r.bar[0]),b12:pct(r.bar[12])}};
 return {same:JSON.stringify(a)===JSON.stringify(b),shuf:JSON.stringify(a)===JSON.stringify(c),untouched:JSON.stringify(I)===J,
  notes:a.notes.length,conds:I.conds.length,cards:I.cards.length,barOK:barS?JSON.stringify(pct(a.runs[0].bar[0]))===JSON.stringify(barS):'nobar',bar:barS,
  now12:JSON.stringify(a.runs[0].steps[12])===JSON.stringify(a.runs[0].steps[0]),runs:a.runs.map(sum)}}"""
bad=0
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome',args=['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader'])
    for WB in WBS:
        wb=json.load(open(WB))['data']; pg=b.new_page(viewport={'width':1280,'height':900}); log=[]
        pg.on('pageerror',lambda e: log.append('PAGEERR '+str(e)[:200]))
        pg.route('**/*',lambda r: r.fulfill(status=200,content_type='text/html',body=HTML) if r.request.url=='http://t.local/' else (r.fulfill(status=200,content_type='application/javascript',body=SRC) if 'gsm-preview' in r.request.url else r.abort()))
        pg.add_init_script("localStorage.setItem('groundsmith-web-v1',%s);localStorage.setItem('groundsmith-web-welcomed','1');localStorage.setItem('groundsmith-web-privacy',JSON.stringify({solo:{v:'9999'},join:{v:'9999'},lead:{v:'9999'}}));"%json.dumps(json.dumps(wb)))
        pg.goto('http://t.local/'); pg.wait_for_selector('#gsm'); pg.wait_for_timeout(1500)
        pg.evaluate("gsmTab(3)"); pg.wait_for_timeout(2500); pg.evaluate("gsmTab(4)"); pg.wait_for_timeout(2500)
        r=pg.evaluate(EV)
        ok=r['same'] and r['shuf'] and r['untouched'] and r['now12'] and r['barOK'] in (True,'nobar') and not log
        bad+= not ok
        print('=====',WB,'OK' if ok else 'FAIL',{k:r[k] for k in ('same','shuf','untouched','now12','barOK','notes','conds','cards')})
        if r['barOK'] is not True: print('  bar',r['bar'])
        for x in r['runs']: print('  ',x)
        print('\n'.join(log[:5])); pg.close()
print('ALL PASS' if not bad else 'FAILED %d'%bad)

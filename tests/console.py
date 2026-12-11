"""v436: fails if a stop does not name WORKS WITHIN and CHANGES (epistemology amendment 6), or if the walk says
"will", "leads to", "led to" or "it causes" outside quote marks.
v434: fails if the last LOOKING AHEAD page says nothing about neighbors (either notes that may follow them, or that none is
disposed to). Pages with no forecast (place maps) are left out.
v433: fails if LOOKING AHEAD says notes in indifference may follow their neighbors but does not show which notes
(each with its words and its move).
v432: fails if two stops on one pathway show the same THE STORY BEING TOLD HERE text, or if the map's canvas
changes size between pages of the walk (START, the stops, LOOKING AHEAD).
v425: also checks the story to bring at each stop (START FROM, BRIDGE, ASK, LEAVE OUT, no note IDs), LOOKING AHEAD
in named moments (no numbered steps), and (v428) the slider on the first workbook: to the end and back, and no more than two buttons in the strip.
F3 S2b (v424): the walk console on Taking Action. For each workbook, the first card with the walk button: press
"Walk through it and look ahead", go stop by stop to the GOAL, then LOOKING AHEAD to the last step, then Done.
Checks: the console is full screen and fixed (page not scrollable), every stop has a story, LOOKING AHEAD reaches its
last step, Done gives the page back. Prints FAIL lines; exit 1 on any.
Usage: python3 -I console.py PREVIEW.js WORKBOOK.json ..."""
import json, re, sys
from playwright.sync_api import sync_playwright
JS, WBS = sys.argv[1], sys.argv[2:]
SRC = open(JS, 'rb').read(); REL = open('../gsm-relief.js', 'rb').read()
HTML = b'<!doctype html><html><head><meta charset="utf-8"></head><body><div id="gsm-mount">L</div><script>window.GSM_ESRI_KEY="";var t=document.createElement("script");t.src="http://t.local/gsm-preview.js";document.body.appendChild(t);</script></body></html>'
bad = 0
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
    for WB in WBS:
        wb = json.load(open(WB))['data']
        pg = b.new_page(viewport={'width': 1280, 'height': 860}); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e).split('\n')[0]))
        def route(r):
            u = r.request.url
            if u == 'http://t.local/': r.fulfill(status=200, content_type='text/html', body=HTML)
            elif u.startswith('http://t.local/gsm-preview.js'): r.fulfill(status=200, content_type='application/javascript', body=SRC)
            elif u.startswith('http://t.local/gsm-relief.js'): r.fulfill(status=200, content_type='application/javascript', body=REL)
            else: r.abort()
        pg.route('**/*', route)
        pg.add_init_script("localStorage.setItem('groundsmith-web-v1',%s);localStorage.setItem('groundsmith-web-welcomed','1');localStorage.setItem('groundsmith-web-privacy',JSON.stringify({solo:{v:'9999'},join:{v:'9999'},lead:{v:'9999'}}));" % json.dumps(json.dumps(wb)))
        pg.goto('http://t.local/'); pg.wait_for_selector('#gsm'); pg.wait_for_timeout(1500)
        pg.evaluate("window.gsmTab(4)"); pg.wait_for_timeout(1500)
        n = pg.evaluate("document.querySelectorAll('#gsm .coa').length"); CI = -1
        slim = pg.evaluate("document.querySelectorAll('#gsm .coa.slim').length")
        for i in range(n):
            pg.evaluate("i=>document.querySelectorAll('#gsm .coa')[i].scrollIntoView()", i); pg.wait_for_timeout(1500)
            if pg.evaluate("i=>{var w=document.querySelectorAll('#gsm .coa')[i].querySelector('.grel .wad');return !!w&&w.style.display!=='none'}", i): CI = i; break
        if CI < 0: print('ok  ', WB, 'cards', n, 'slim', slim, '| no walkable card'); pg.close(); continue
        c = pg.query_selector_all('#gsm .coa')[CI]
        # v429: count repaints of the landscape from here on
        pg.evaluate("i=>{var c=document.querySelectorAll('#gsm .coa')[i],h=[].find.call(c.querySelectorAll('*'),e=>e._rel&&e._rel.repaint);window.__rp=0;if(h){var f=h._rel.repaint;h._rel.repaint=function(){window.__rp++;return f.apply(this,arguments)}}}", CI)
        c.query_selector('.grel .wgo').evaluate('e=>e.click()'); pg.wait_for_timeout(1800)
        S = lambda: pg.evaluate("i=>{var g=document.querySelectorAll('#gsm .coa')[i].querySelector('.grel'),c=g.querySelector('.tourcap'),w=c.querySelector('.wbr');return {cls:g.className,ta:(c.querySelector('.ta')||{}).textContent||'',tx:(c.querySelector('.tx')||{}).textContent||'',nx:(c.querySelector('.wnx')||{}).textContent||'',ov:document.documentElement.style.overflow,fit:g.getBoundingClientRect().height<=innerHeight+1,br:w?[].map.call(w.querySelectorAll('.wbrr b'),b=>b.textContent).join('/'):'',brt:w?w.textContent:'',pl:(c.querySelector('.wpl')||{}).textContent||''}}", CI)
        f = []; steps = 0; ahead = 0; pulls = 0; seen_ahead = False; told = {}; cv0 = None
        TOLD = "()=>{var e=document.querySelector('.tourcap .tx .wtold p');return e?e.textContent:''}"
        CV = "i=>{var v=document.querySelectorAll('#gsm .coa')[i].querySelector('.grel canvas');if(!v)return '';var r=v.getBoundingClientRect();return [v.width,v.height,Math.round(r.left),Math.round(r.top),Math.round(r.width),Math.round(r.height)].join(',')}"
        s0 = S()
        # v429 check 1: the walk opens on START with the landscape unchanged
        if 'START' not in s0['ta']: f.append('walk did not open on START: ' + s0['ta'])
        if pg.evaluate('window.__rp'): f.append('landscape repainted as the console opened')
        for _ in range(30):
            s = S()
            rp = pg.evaluate('window.__rp')
            # v429 check 2: START and the stops show the landscape as it is now; LOOKING AHEAD's first moment shows the change
            if 'LOOKING AHEAD' not in s['ta'] and rp: f.append('landscape changed at a stop: ' + s['ta'])
            if 'LOOKING AHEAD' in s['ta'] and not seen_ahead:
                seen_ahead = True
                if 'WHAT MOVES FIRST' in s['ta'] and not rp: f.append('WHAT MOVES FIRST shows no change')
            # v432 check 1: no two stops on the pathway show the same told text
            tt = pg.evaluate(TOLD)
            if tt and 'LOOKING AHEAD' not in s['ta']:
                if tt in told: f.append('same told text at ' + s['ta'] + ' as at ' + told[tt])
                else: told[tt] = s['ta']
            # v432 check 2: the map's canvas keeps one size and place from START through LOOKING AHEAD
            cv = pg.evaluate(CV, CI)
            if cv0 is None: cv0 = cv
            elif cv != cv0: f.append('map canvas changed at ' + s['ta'] + ': ' + cv0 + ' -> ' + cv)
            # v429 check 3: a note stop shows what the note says, with its emotion
            nq = pg.evaluate("()=>document.querySelectorAll('.tourcap .tx .wnq').length")
            if re.search(r'STOP \d+ OF \d+ · [NP]\d', s['ta']) and not nq: f.append('note stop without its words: ' + s['ta'])
            if 'console' not in s['cls'] or s['ov'] != 'hidden' or not s['fit']: f.append('console not fixed full screen at ' + s['ta'])
            if len(s['tx']) < 40: f.append('short story at ' + s['ta'])
            if 'LOOKING AHEAD' not in s['ta'] and 'intervention here' in s['tx'] and s['br'] != 'START FROM/BRIDGE/ASK/LEAVE OUT': f.append('no story to bring at ' + s['ta'])
            if re.search(r'\b[NP]\d+\b|undefined|\bmood\b', s['brt']): f.append('note ID, undefined, or mood in the story to bring at ' + s['ta'])
            if 'LOOKING AHEAD' in s['ta'] and re.search(r'STEP \d|[Ss]tep \d', s['ta'] + s['tx']): f.append('numbered step in ' + s['ta'])
            # v436 check (amendment 6, kickoff item 1): every stop names the conditions it works within and the one it changes
            if re.search(r'STOP \d+ OF \d+', s['ta']) and 'THE GOAL' not in s['ta']:
                wc = pg.evaluate("()=>[].map.call(document.querySelectorAll('.tourcap .tx .wcd'),e=>e.textContent).join(' ')")
                if 'WORKS WITHIN' not in wc or 'CHANGES' not in wc: f.append('stop without WORKS WITHIN / CHANGES: ' + s['ta'])
            # v436 check (kickoff item 2): no cause-and-effect certainty in the walk's own words (quotes left out)
            wt = re.sub(r'“[^”]*”', ' ', s['tx'])
            # what people fear or ask, in their terms, is not BCM's forecast (same allowlist as conditions_words.py)
            wt = re.sub(r'what the change will ask of them|who will be blamed|what it will cost them|who each person will be|say plainly that it will not|what it will take|WHAT IT WILL TAKE', ' ', wt)
            for m in re.finditer(r"\b(?:[Ww]ill|[Ll]eads? to|led to|(?:it|this|that|which|what) causes)\b", wt):
                f.append('certainty in the walk at ' + s['ta'] + ': …' + wt[max(0, m.start() - 50):m.end() + 30] + '…'); break
            # v433 check: the notes that moved because their neighbors did are shown, each with its move and words
            if 'LOOKING AHEAD' in s['ta'] and re.search(r'may follow (its|their) neighbors', s['tx']):
                pulls += 1
                wp = pg.evaluate("()=>[].map.call(document.querySelectorAll('.tourcap .tx .wnp'),e=>e.textContent)")
                if not [x for x in wp if re.search(r' to .*“.+”', x)]: f.append('neighbors moved notes but none shown at ' + s['ta'])
            # v434 check: where it settles always speaks to rule 4
            if 'LOOKING AHEAD' in s['ta'] and s['nx'] == 'Done' and 'THE DISPOSITION OF THE LANDSCAPE' in s['tx'] and not re.search(r'may follow (its|their) neighbors|no note (?:in indifference )?is disposed to follow its neighbors', s['tx']): f.append('nothing said about neighbors at ' + s['ta'])
            'LOOKING AHEAD' in s['ta'] and (ahead := ahead + 1); steps += 1
            if s['nx'] == 'Done': break
            c.query_selector('.tourcap .wnx').evaluate('e=>e.click()'); pg.wait_for_timeout(900)
        last = S()['ta']
        c.query_selector('.tourcap .wnx').evaluate('e=>e.click()'); pg.wait_for_timeout(1200)
        e = S()
        if 'console' in e['cls'] or 'walking' in e['cls'] or e['ov'] == 'hidden': f.append('Done did not give the page back')
        if not ahead: f.append('no LOOKING AHEAD')
        if WB == WBS[0]:
            # v428: the slider runs the whole walk (stops, then each LOOKING AHEAD moment), both ways
            c.query_selector('.grel .wgo').evaluate('e=>e.click()'); pg.wait_for_timeout(1500)
            SL = "(v)=>{var s=document.querySelector('.tourcap .wsld');s.value=v==='max'?s.max:v;s.dispatchEvent(new Event('input',{bubbles:true}));return [s.min,s.max]}"
            mm = pg.evaluate(SL, 'max'); pg.wait_for_timeout(1200)
            if 'LOOKING AHEAD' not in S()['ta']: f.append('slider to the end did not reach LOOKING AHEAD: ' + S()['ta'])
            pg.evaluate(SL, '2'); pg.wait_for_timeout(1200)
            if 'STOP 2 OF' not in S()['ta']: f.append('slider back to 2 did not show stop 2: ' + S()['ta'])
            if not pg.evaluate("()=>!!document.querySelector('.tourcap .wsld')&&document.querySelector('.tourcap .wsld').value==='2'"): f.append('slider lost or out of step')
            vis = pg.evaluate("()=>[].filter.call(document.querySelectorAll('.tourcap .walkbar .bt'),b=>b.offsetParent).map(b=>b.textContent)")
            if len(vis) > 2: f.append('too many buttons in the strip: ' + str(vis))
            for b2 in c.query_selector_all('.tourcap .walkbar .bt'):
                if b2.text_content() == '✕': b2.evaluate('e=>e.click()'); break
            pg.wait_for_timeout(600)
        f += ['PAGEERROR ' + x for x in errs]
        print(('FAIL' if f else 'ok  '), WB, 'cards', n, 'slim', slim, '| card', CI, 'pages', steps, 'ahead', ahead, 'pulls', pulls, '| last:', last)
        for x in f[:6]: print('     ', x)
        bad += len(f); pg.close()
    b.close()
sys.exit(1 if bad else 0)

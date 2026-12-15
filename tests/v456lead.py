"""v456: who carries it, who backs it, and respondents' TWO WAYS answers, on the project leader's Taking Action.
  python3 -I v456lead.py JS [print]
Three runs on the sample project: as it is; with two respondents who gave the same two-ways answer and agree (the cards
follow it, and say respondents said it, never "you"); and with the two disagreeing (the cards follow neither). In every
run no card line added here names a respondent."""
import json, os, re, sys
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
from leadlib import boot
JS = os.path.abspath(sys.argv[1]); SHOW = len(sys.argv) > 2
S = "Crews were promised that the old plan stays in use on normal days, but a new plan will run during red flag weather."
GET = """()=>[...document.querySelectorAll('#gsm-pat .coa')].map(c=>({t:(c.querySelector('.hd .taact')||{}).textContent||'',x:[...c.querySelectorAll('.bd > .tastrip > .tafmr,.bd > .tastrip > .tachk,.bd > .tastrip > .tawy,.bd > .tastrip > .tawatch,.bd > .tastrip > .tagoalr,.bd > .tastrip .tala-r')].map(e=>e.textContent.replace(/\\s+/g,' ').trim()).join('\\n   ')}))"""
bad = 0
def check(ok, what):
    global bad
    bad += not ok; print('ok  ' if ok else 'FAIL', what)
for run, ans in (('as it is', None), ('agree', ('1', '1')), ('disagree', ('1', 'y'))):
    d = json.load(open(os.path.join(H, 'sample_project_fuel_break.json')))
    if ans:
        # respondent 3 writes a two-ways sentence and leaves it unanswered: the answered one comes first
        for i, v in ((2, None), (5, ans[0]), (9, ans[1])):
            w = json.loads(d['people'][i]['json']); u = w.get('data', w)
            u['a'][1] = (S if v else "The gate stays open on weekdays, but it will be locked during hunting season.") + ' ' + u['a'][1]
            if v: u['asks'] = {'mode|Q2': v, 'mode|k1': 's'}
            # v457: support that rests on the way that goes, so the forecast has something to follow
            if v: n = list(next(m for m in u['m'] if m[5] == 1 and m[2] < 118)); n[3] = 'People like the new plan for red flag weather.'; n[8] = 'v457n%d' % i; n[1] += 4; u['m'].append(n)
            d['people'][i]['json'] = json.dumps(w)
    pw, b, pg, errs = boot(JS, 1280, sample=json.dumps(d).encode(), wait=False)
    pg.wait_for_timeout(2500); pg.click('#gsm-lnav button[data-n=t3]'); pg.wait_for_timeout(4000)
    pg.wait_for_selector('#gsm-lnav', timeout=30000); pg.click('#gsm-lnav button[data-n=t3]'); pg.wait_for_timeout(6000)
    C = pg.evaluate(GET); F = pg.evaluate("()=>{const F=window.gsmFind(),M=F.structure.v.modes;return {carry:(F.carry||{}).v,back:(F.backing||{}).v,sets:(F.sets||{}).v,follow:(F.follow||{}).v,str:F.strength,m:M&&{ask:M.ask,by:M.by,keep:M.keep,say:M.say.replace(/<[^>]+>/g,' ').replace(/\\s+/g,' ')}}}")
    six = pg.evaluate("()=>[...document.querySelectorAll('.sqask')].map(e=>e.textContent).join(' | ')"); tst = pg.evaluate("()=>((document.querySelector('#gsm-pat .tatst')||{}).textContent||'')")
    T = '\n'.join(c['t'] + '\n   ' + c['x'] for c in C)
    if SHOW: print('=====', run); print(T); print('FOLLOW', F['follow']); print(F['m']); print(six); print([x for x in re.split(r'(?<=\.)\s', tst) if ' said ' in x])
    check(len(C) > 4 and F['carry'] and F['back'], run + ': cards are read with who carries and who backs')
    check(not re.search(r'\bPerson \d', T), run + ': no respondent is named on a card')
    check(F['sets'] and 'runs past this card' in T, run + ': what a card sets off is said (v457)')
    L = [r for r in ((F['str'] or {}).get('v') or []) if r['leans']]
    check(F['str'] and F['str']['g'] == 'stated' and T.count('CHECK FIRST') == len(L), run + ': how the notes are known is read, and said on %d cards (v458)' % len(L))
    if run == 'as it is': check(F['m'] is None and 'respondents said' not in T, run + ': no two ways, nothing said of them')
    if run == 'agree':
        check(F['m'] and F['m'].get('by') == 2 and F['m'].get('keep') == 1, run + ': the answer reaches the combined copy')
        check('wo respondents said' in T + tst and not re.search(r'\b[Yy]ou said\b', T + tst + six), run + ': the cards follow it, said as the respondents’ own')
    if run == 'agree': check(F['follow'] and re.search(r'wo respondents said the way of working during red flag weather goes\. So in the forecast the support', T), run + ': the forecast follows it, said as the respondents’ own (v457)')
    else: check(not F['follow'], run + ': the forecast follows no answer (v457)')
    if run == 'disagree':
        check(F['m'] and F['m']['ask'] == 1 and 'answered this differently' in F['m']['say'] and 'respondents said' not in T, run + ': the cards follow neither answer')
    check(not errs, run + ': no page errors ' + str(errs[:2]))
    b.close(); pw.stop()
print('ALL PASS' if not bad else '%d FAILED' % bad); sys.exit(1 if bad else 0)

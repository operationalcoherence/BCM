"""Steady results (F1 S6, F2): fuel_break_20 with its notes shuffled (seeds 7 and 99, plus a typo in one note) must
give the same who-feels-what table as the original, compared by note text. Prints diff lines; exit 1 on any.

    python3 shuffle.py ../gsm-preview.js
"""
import json, random, subprocess, sys, os, difflib
JS = sys.argv[1]
EXPR = r'''(function(){var w=gsmFindWho();var D=JSON.parse(localStorage.getItem('groundsmith-web-v1'));function T(i){var m=/^note (\d+)$/.exec(i);return m?D.m[m[1]-1][3]:i}return w.rows.map(function(r){return [r.cond,r.em,r.side,r.who,r.grp,r.g,r.ids.map(T).sort()]}).sort().map(JSON.stringify).join('\n')+'\nOPEN '+w.open.map(T).sort().join('|')})()'''
base = json.load(open('fuel_break_20.json'))
outs, bad = [], 0
for seed in [None, 7, 99]:
    d = json.loads(json.dumps(base))
    if seed: random.Random(seed).shuffle(d['data']['m'])
    if seed == 7: d['data']['m'][3][3] = d['data']['m'][3][3].replace('the', 'teh', 1)
    json.dump(d, open('/tmp/_shuffle.json', 'w'))
    o = subprocess.run(['python3', 'ev.py', JS, '/tmp/_shuffle.json', '4', EXPR], capture_output=True, text=True, env=dict(os.environ, EV_FULL='1')).stdout
    try: outs.append(json.loads(o))
    except Exception: print('ERROR seed', seed, o[-300:]); sys.exit(1)
for i, seed in ((1, 7), (2, 99)):
    d = [l for l in difflib.unified_diff(outs[0].splitlines(), outs[i].splitlines(), lineterm='', n=0) if l[:1] in '+-' and l[:3] not in ('+++', '---')]
    print('seed %d: %s' % (seed, ('%d lines differ' % len(d)) if d else 'steady'))
    for l in d[:8]: print('   ', l[:200])
    bad += len(d)
sys.exit(1 if bad else 0)

"""Answer-key score (queue item 12, v387): how well the engine's note grouping (gsmClusters, the F8 project map)
matches the planted answer key for the 20-person fuel-break test (fuel_break_20_key.json).

    python3 answerkey.py ../gsm-preview.js [fuel_break_20.json] [fuel_break_20_key.json]

For each planted cluster (C1..C8) the engine cluster holding most of its notes is its match. Reported:
  found      planted cluster notes that land in their match, by how they should be found (same, similar, placed,
             meaning, far); "meaning" needs the AI and is expected to miss
  clusters   planted clusters with a match of 3+ people
  threads    planted 2-person threads (T1..T4) shown as a thread, not a cluster
  traps      trap notes (X-..) that wrongly joined the cluster they look like (lower is better)
  loose      loose notes that wrongly fell into a cluster (lower is better)
  extra      notes in matched clusters that belong to no planted group of theirs (lower is better)
Run after every change to the grouping; the number is the measure, not a feeling.
"""
import json, sys, os
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__))
JS = sys.argv[1]
WB = sys.argv[2] if len(sys.argv) > 2 else os.path.join(HERE, 'fuel_break_20.json')
KEY = sys.argv[3] if len(sys.argv) > 3 else os.path.join(HERE, 'fuel_break_20_key.json')
wb = json.load(open(WB)); wb = wb.get('data', wb)
key = json.load(open(KEY))
HTML = b'<!doctype html><html><head><meta charset="utf-8"></head><body><div id="gsm-mount">L</div><script>window.GSM_ESRI_KEY="";var t=document.createElement("script");t.src="http://t.local/gsm-preview.js";document.body.appendChild(t);</script></body></html>'
src = open(JS, 'rb').read()
ins = [{'id': str(n[8] or 'k%d' % (i + 1)), 't': str(n[3]), 'e': n[5], 'q': n[0], 'x': n[1], 'y': n[2], 'who': n[9] if len(n) > 9 else '', 'voice': n[7] or ''}
       for i, n in enumerate(wb['m']) if isinstance(n, list) and str(n[3] or '').strip()]
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page()
    pg.route('**/*', lambda r: r.fulfill(body=HTML, content_type='text/html') if r.request.url.rstrip('/') == 'http://t.local'
             else r.fulfill(body=src, content_type='application/javascript') if r.request.url.endswith('gsm-preview.js') else r.abort())
    pg.goto('http://t.local/'); pg.wait_for_function('!!window.gsmClusters', timeout=60000)
    R = pg.evaluate('([a,g,l]) => window.gsmClusters(a,g,l)', [ins, wb.get('goal') or '', wb.get('links') or []])
    b.close()
txt2id = {x['t'].strip(): x['id'] for x in ins}
grp = {}
for k in key:
    i = txt2id.get(k['note'].strip())
    if i: grp[i] = k
where = {}
for ci, c in enumerate(R['clusters']):
    for n in c['notes']: where[n['id']] = ('C', ci)
for ti, t in enumerate(R['threads']):
    for n in t['notes']: where[n['id']] = ('T', ti)
by = {}
ok = {}; tot = {}; cl_ok = 0; extra = 0
planted = sorted(set(k['group'] for k in key if k['group'].startswith('C')))
used = set()
for g in planted:
    ids = [i for i, k in grp.items() if k['group'] == g]
    votes = {}
    for i in ids:
        w = where.get(i)
        w and w[0] == 'C' and votes.__setitem__(w[1], votes.get(w[1], 0) + 1)
    m = max(votes, key=votes.get) if votes else None
    m is not None and (cl_ok := cl_ok + 1) and used.add(m)
    for i in ids:
        h = grp[i]['should_match_by']
        tot[h] = tot.get(h, 0) + 1
        if m is not None and where.get(i) == ('C', m): ok[h] = ok.get(h, 0) + 1
    if m is not None:
        extra += sum(1 for n in R['clusters'][m]['notes'] if grp.get(n['id'], {}).get('group') != g)
th_ok = 0; th = sorted(set(k['group'] for k in key if k['group'].startswith('T')))
for g in th:
    ids = [i for i, k in grp.items() if k['group'] == g]
    ws = set(where.get(i) for i in ids)
    th_ok += 1 if len(ws) == 1 and list(ws)[0] and list(ws)[0][0] == 'T' else 0
traps = sum(1 for i, k in grp.items() if k['group'].startswith('X') and where.get(i, ('', ''))[0] == 'C' and
            any(grp.get(n['id'], {}).get('group') == k['group'][2:] for n in R['clusters'][where[i][1]]['notes']))
loose = sum(1 for i, k in grp.items() if k['group'] == 'loose' and where.get(i, ('',))[0] == 'C')
fs = sum(ok.values()); ft = sum(tot.values())
print('matched notes in key: %d of %d' % (len(grp), len(key)))
print('found      %d of %d  (%s)' % (fs, ft, ', '.join('%s %d/%d' % (h, ok.get(h, 0), tot[h]) for h in ['same', 'similar', 'placed', 'far', 'meaning'] if h in tot)))
print('clusters   %d of %d' % (cl_ok, len(planted)))
print('threads    %d of %d' % (th_ok, len(th)))
print('traps      %d wrong of %d' % (traps, sum(1 for k in key if k['group'].startswith('X'))))
print('loose      %d wrong of %d' % (loose, sum(1 for k in key if k['group'] == 'loose')))
print('extra      %d' % extra)

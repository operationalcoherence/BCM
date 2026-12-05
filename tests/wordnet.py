"""Wording safety net (v369). Saves the text of Landscape Analysis and Taking Action for six test workbooks and
reports what changed against the saved copy. Run before every push.

    python3 wordnet.py ../gsm-preview.js          # compare with tests/wordnet/
    python3 wordnet.py ../gsm-preview.js --save   # accept the current text as the new copy
"""
import subprocess, sys, os, difflib, re
JS = sys.argv[1]
SAVE = '--save' in sys.argv
WB = ['fuel_break_20.json', 'wb_1120.json', 'wb_clinic.json', 'wb_broadview_spatial.json', 'wb_places_names.json', 'wb_big.json']
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'wordnet')
os.makedirs(D, exist_ok=True)
bad = 0
for w in WB:
    if not os.path.exists(w):
        print('SKIP', w, '(missing)'); continue
    out = subprocess.run(['python3', 'dump2.py', JS, w, '2,4'], capture_output=True, text=True, timeout=600).stdout
    out = re.sub(r'\bv\d{3}\b', 'vNNN', out)
    f = os.path.join(D, w.replace('.json', '.txt'))
    if 'ERRORS' in out and 'pageerror' in out.split('ERRORS')[-1]:
        print('PAGE ERROR', w); bad += 1
    if SAVE or not os.path.exists(f):
        open(f, 'w').write(out); print('SAVED', w); continue
    old = open(f).read().splitlines()
    d = [l for l in difflib.unified_diff(old, out.splitlines(), lineterm='', n=0) if l[:1] in '+-' and l[:3] not in ('+++', '---')]
    print(('CHANGED %d lines' % len(d)) if d else 'same', w)
    for l in d[:int(os.environ.get('WN_SHOW', '12'))]:
        print('   ', l[:220])
sys.exit(1 if bad else 0)

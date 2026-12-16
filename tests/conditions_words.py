"""v436 (epistemology amendment 6, kickoff 10 Dec 2026, items 0 and 2). Fails if:
  0. the Start Here box is not amendment 6's approved wording, or any page calls an emotion a constraint
     ("Each emotion is a constraint", "emotions are constraints", "It permits." / "It prohibits");
  2. Landscape Analysis or Taking Action states cause and effect with certainty ("will", "leads to", "led to",
     "it causes") in BCM's own words. Left out: the person's own words (goal, answers, notes), anything in quote
     marks (the person's words and the paper's), and the allowlist below (what the software does, what people
     fear or ask, the person's own stated causes, headings).
The walk's text is checked in console.py.
Usage: python3 conditions_words.py ../gsm-preview.js WORKBOOK.json ..."""
import json, re, subprocess, sys

JS, WBS = sys.argv[1], sys.argv[2:]
BOX = ("Each emotion is a sign of the conditions it is about. Where the emotion is acceptance, those conditions permit "
       "change toward the goal; where it is indifference, they neither permit nor prohibit it; where it is distrust, "
       "aggression, or defiance, they prohibit it. The same emotion reads the other way when it is about something that stands in the goal’s way: aggression toward an obstacle can help the goal, and acceptance of that obstacle can hold it back. Those three emotions "
       "cannot be removed by pushing against the people who hold them: they last as long as the conditions that give "
       "rise to them. To reach the goal, and for those emotions to transition in order to attain it, the conditions that "
       "produce the current landscape have to change. An approach that changes the conditions and not the people, is "
       "centered on changing what the emotion is about, and not the emotion itself (Poerksen, 2004; Maturana & Poerksen, 2011).")
CONSTRAINT = re.compile(r"emotion is a constraint|emotions are constraints|\bIt (?:permits|prohibits)\b")
CERTAIN = re.compile(r"\b(?:[Ww]ill|[Ll]eads? to|led to|(?:it|this|that|which|what) causes)\b")
ALLOW = [
    r"the patterns will follow", r"a view you left out will not show up", r"what you will do with them",
    r"what the outcome will be", r"what it will take", r"WHAT IT WILL TAKE", r"say plainly that it will not",
    r"who will be blamed", r"what the change will ask of them", r"what it will cost them", r"who each person will be",
    r"names? what leads to", r"leads to in turn", r"leads to something else", r"Cause and effect: leads to",
    r"where something leads to", r"WILL TAKE", r"a lead to check",
]
bad = 0
# the tap-only readings on THE BARE LANDSCAPE (does(), shown in a panel) are not in the page dump: read the bundle itself
SRC = open(JS, encoding='utf-8').read()
for m in re.finditer(r'"It (?:permits|prohibits)\b|emotion is a constraint|emotions are constraints', SRC):
    print('FAIL bundle calls an emotion a constraint: …%s…' % SRC[max(0, m.start() - 40):m.end() + 60]); bad += 1
for WB in WBS:
    d = json.load(open(WB))['data']
    own = [d.get('goal') or ''] + list(d.get('a') or []) + [r[3] for r in (d.get('m') or []) if r and len(r) > 3 and r[3]]
    own += [r[3] for r in ((d.get('p') or {}).get('m') or []) if r and len(r) > 3 and r[3]]
    out = subprocess.run(['python3', 'dump2.py', JS, WB, '5,2,4'], capture_output=True, text=True, timeout=900).stdout
    parts = out.split('######## TAB ')
    tab = {p.split('\n', 1)[0].strip(): p.split('\n', 1)[1] if '\n' in p else '' for p in parts[1:]}
    f = []
    t0 = tab.get('5', '')  # Start Here is tab 5
    if BOX not in re.sub(r'\s+', ' ', t0): f.append('Start Here box is not amendment 6 wording')
    for k, t in tab.items():
        for m in CONSTRAINT.finditer(t):
            f.append('tab %s calls an emotion a constraint: …%s…' % (k, t[max(0, m.start() - 60):m.end() + 40].replace('\n', ' ')))
    txt = tab.get('2', '') + '\n' + tab.get('4', '').split('######## CARD HEADINGS')[0]
    for o in sorted(set(x for x in own if x), key=len, reverse=True):
        o = o.strip()
        if len(o) > 6: txt = txt.replace(o, ' ')
    txt = re.sub(r'“[^”]*”|"[^"\n]*"', ' ', txt)
    for a in ALLOW: txt = re.sub(a, ' ', txt)
    seen = set()
    for m in CERTAIN.finditer(txt):
        ctx = txt[max(0, m.start() - 70):m.end() + 50].replace('\n', ' ')
        if ctx in seen: continue
        seen.add(ctx); f.append('certainty: …%s…' % ctx)
    if 'pageerror' in out.split('######## ERRORS')[-1]: f.append('page error')
    print(('FAIL' if f else 'ok  '), WB, len(f))
    for x in f[:int(__import__('os').environ.get('CW_SHOW', '8'))]: print('     ', x[:230])
    bad += len(f)
sys.exit(1 if bad else 0)

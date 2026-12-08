# v401: F1 S3 step 3. Taking Action stops reading mode, ids and seed back off the cards; split polling and attr fallbacks deleted.
import sys
F = sys.argv[1] if len(sys.argv) > 1 else 'gsm-readable.js'
s = open(F).read()
def r(a, b, n=1):
    global s
    c = s.count(a)
    assert c == n, (c, a[:80])
    s = s.replace(a, b)
# 1. splits: no polling, no window.gsmSplit
r('''    if (!SP && (tries || 0) < 8)
      return void setTimeout(function () {
        try {
          gsmTAPass(Rt, (tries || 0) + 1);
        } catch (e) {}
      }, 150);
    SP = SP || window.gsmSplit || [];
''', '''    SP = SP || [];
''')
r('/* F1 S3 (v400): split readings come from gsmFind.splits; polling and window.gsmSplit stay only as a fallback */',
  '/* F1 S3 (v401): split readings come from gsmFind.splits only (the record is there on the first pass) */')
r('function gsmTAPass(Rt, tries) {', 'function gsmTAPass(Rt) {')
r('window.gsmSplit = gsmSplitPhrases(window.gsmSplit, N);', 'GSP = gsmSplitPhrases(GSP, N);')
r('''                    window.gsmSplit = [];
                  }''', '''                    GSP = [];
                  }''')
r('window.gsmSplit.map(function (r) {', 'GSP.map(function (r) {')
r('''                  try {
                    window.gsmSplit = R.filter(''', '''                  var GSP;
                  try {
                    GSP = R.filter(''')
# 2. gsmCardQ14: row only
r('''    var fr = gsmFcRow(card),
      el = fr ? null : card.querySelector("[data-ids]"),
      out = [];
    if (!fr && !el) return out;
    (fr ? fr.wayIds.map(String) : String(el.getAttribute("data-ids") || "").split(","))''',
'''    var fr = gsmFcRow(card),
      out = [];
    if (!fr) return out;
    fr.wayIds.map(String)''')
# 3. unread attrs off the .coa
i = s.index('''                  '" data-tv="' +''')
j = s.index('''                  '"><div class="hd"><div class="hdt"><b>' +''', i)
s = s[:i] + s[j:]
# 4. mode in every card row; one reader
r('''<div class="coa" data-fc="' + gsmFcNew() + '"><div class="hd">' +
                    gsmHdT(PT''', '''<div class="coa" data-fc="' + gsmFcNew({ mode: a ? "STRATEGY" : "PROGRAM" }) + '"><div class="hd">' +
                    gsmHdT(PT''')
r('''<div class="coa" data-fc="' + gsmFcNew() + '"><div class="hd">' +
                  gsmHdT(e, CT''', '''<div class="coa" data-fc="' + gsmFcNew({ mode: "PROGRAM" }) + '"><div class="hd">' +
                  gsmHdT(e, CT''')
r('''data-ground="1" data-fc="' + gsmFcNew() + '"''', '''data-ground="1" data-fc="' + gsmFcNew({ mode: S ? "STRATEGY" : "PROGRAM" }) + '"''')
r('''<div class="coa" data-fc="' + gsmFcNew() + '"><div class="hd">' +
                    gsmHdT(l, CT''', '''<div class="coa" data-fc="' + gsmFcNew({ mode: h ? "STRATEGY" : "PROGRAM" }) + '"><div class="hd">' +
                    gsmHdT(l, CT''')
r('''  function gsmWatchJoin(a) {''', '''  function gsmTAS(card) {
    var r = gsmFcRow(card);
    return !!r && "STRATEGY" === r.mode;
  }
  function gsmWatchJoin(a) {''')
r('''/STRATEGY/.test((c.querySelector(".hd .mode") || {}).textContent || "")''', 'gsmTAS(c)', 3)
r('''strat = /STRATEGY/.test(tx(c.querySelector(".hd .mode"))),''', 'strat = gsmTAS(c),')
r('''        var m = c.querySelector(".hd .mode");
        return !!m && /STRATEGY/.test(m.textContent);''', '''        return gsmTAS(c);''')
# 5. seed from the row
r('''      seed = c.getAttribute("data-seed"),''', '''      seed = (gsmFcRow(c) || {}).seed || null,''')
# 6. card 3D map: ids from the row
r('''ids: (h.getAttribute("data-ids") || "")
                  .split(",")''', '''ids: ((gsmFcRow(h.closest(".coa")) || {}).wayIds || [])
                  .map(String)''')
open(F, 'w').write(s)
print('ok')

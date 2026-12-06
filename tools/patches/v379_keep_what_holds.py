"""v379 (6 Dec 2026): WHAT STANDS OUT keeps what holds, and says why when most of it falls away.
v378 dropped a WHAT STANDS OUT finding whole when it did not hold up with one person left out. Now a finding that
names several things keeps the ones that hold up on their own (each found again, under the same finding, in every
run with one person left out) and is reworded around them; it drops only when none hold. Sentences that name a
thing that fell away go with it. When more findings fall away than the story states, it adds one plain sentence: the
rest rests on one person's (in a project: one respondent's) notes. One or two people: nothing changes.
Run from the repo root: python3 tools/patches/v379_keep_what_holds.py"""
E = 'gsm-readable.js'
def rep(s, a, b, n=1):
    assert s.count(a) == n, (s.count(a), a[:80]); return s.replace(a, b)
e = open(E).read()
for nm in ['GSMSVCUT', 'gsmSurvLead', 'gsmSurvTrim', 'GSMSVSG']:
    assert nm not in e, nm

# 1. the cut keeps what holds
e = rep(e, '''  function gsmSurvCut(b) {
    for (var i = b.length - 1; i >= 0; i--) b[i][2] || gsmSurvK(gsmSurvBag("stand|" + b[i][0], b[i][1], 1)) || b.splice(i, 1);
  }''', r'''  /* v379: a finding naming several things keeps the ones that hold up on their own; it drops only when none do */
  var GSMSVCUT = null /* {kept, gone} on the last full run */,
    GSMSVSG = { " are conditions": " is a condition", " are": " is", " show up": " shows up", " run": " runs", " come": " comes" };
  function gsmSurvCut(b) {
    var kept = 0,
      gone = 0;
    for (var i = b.length - 1; i >= 0; i--) {
      if (b[i][2]) continue;
      if (gsmSurvK(gsmSurvBag("stand|" + b[i][0], b[i][1], 1))) {
        kept++;
        continue;
      }
      var h = gsmSurvTrim(b[i][0], b[i][1]);
      h ? ((b[i][1] = h), kept++) : (b.splice(i, 1), gone++);
    }
    GSMSVCUT = GSMSV && GSMSV.ok && !window.gsmSurvOff ? { kept: kept, gone: gone } : null;
  }
  /* the list of things a finding opens with: <b>x</b>, <b>y</b> (a single word may carry its context) */
  function gsmSurvLead(h) {
    var it = [],
      sep = "",
      pos = 0,
      R = /^<b>[\s\S]*?<\/b>(?:: “[^”]*” \([^)]*\))?/;
    for (;;) {
      var m = R.exec(h.slice(pos));
      if (!m) break;
      it.push(m[0]);
      pos += m[0].length;
      var s = /^(, and |, |; and |; | and )(?=<b>)/.exec(h.slice(pos));
      if (!s) break;
      sep = sep || s[1].replace(/ and $/, " ");
      pos += s[1].length;
    }
    return { it: it, sep: sep || ", ", and: / and $/.test(h.slice(0, pos)) || / and <b>/.test(h.slice(0, pos)), rest: h.slice(pos) };
  }
  function gsmSurvTrim(lab, h) {
    var L = gsmSurvLead(h);
    if (L.it.length < 2) return "";
    var keep = L.it.filter(function (x) {
      return gsmSurvK(gsmSurvBag("stand|" + lab, x, 1));
    });
    if (!keep.length || keep.length === L.it.length) return "";
    var gone = L.it.filter(function (x) {
        return keep.indexOf(x) < 0;
      }),
      rest = L.rest;
    /* a sentence about a thing that fell away goes with it */
    gone.forEach(function (x) {
      var bx = /<b>[\s\S]*?<\/b>/.exec(x)[0];
      rest = rest.replace(/(\.\s)([^.]*?)(<b>[\s\S]*?<\/b>)([^.]*\.)/g, function (m, a, pre, bb, post) {
        return bb === bx ? "." : m;
      });
    });
    rest = rest.replace(/\.\.+/g, ".");
    if (1 === keep.length)
      for (var pl in GSMSVSG)
        if (0 === rest.indexOf(pl) && !/^[a-z]/.test(rest.charAt(pl.length))) {
          rest = GSMSVSG[pl] + rest.slice(pl.length);
          break;
        }
    var j = keep.length < 2 ? keep[0] : L.and ? keep.slice(0, -1).join(L.sep) + (keep.length > 2 ? L.sep.trim() + " and " : " and ") + keep[keep.length - 1] : keep.join(L.sep);
    return j + rest;
  }''')

# 2. the story says why, when more fell away than stayed
e = rep(e, '''          " through your answers and notes the same way, as one piece, so a change to any part of " + (1 === anon ? "it" : "them") + " moves the rest.",
      );
    return S;''', '''          " through your answers and notes the same way, as one piece, so a change to any part of " + (1 === anon ? "it" : "them") + " moves the rest.",
      );
    /* v379: when more fell away than stayed, say why */
    var cut = GSMSVCUT,
      who = window.gsmRead ? "respondent" : "person";
    cut &&
      cut.gone > S.length &&
      S.push(
        (1 === cut.gone
          ? "One more pattern turned up, but it rests on one " + who + "’s notes and falls away without them, so it is"
          : "Other patterns turned up too, but each rests on one " + who + "’s notes and falls away without them, so they are") + " left out.",
      );
    return S;''')
# 3. label
e = rep(e, 't && (t.textContent = "v378");', 't && (t.textContent = "v379");')
open(E, 'w').write(e)
print('ok')

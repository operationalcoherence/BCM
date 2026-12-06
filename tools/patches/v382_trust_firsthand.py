"""v382 (6 Dec 2026): trust firsthand notes more (his list, 4 Dec 2026, Taking Action).
A note someone was told, or one that is an assumption, weighs half of one that was seen or is on record when the engine
decides which emotion leads, which way a person leans, and where a card starts. A note with no source keeps full weight,
so a workbook that marks no sources reads as before. Counts that are shown as counts (the tipping point's "how many")
stay whole numbers. A card that rests mostly on what was told or assumed says so: CHECK FIRST.
Run from the repo root: python3 tools/patches/v382_trust_firsthand.py"""
E = 'gsm-readable.js'
def rep(s, a, b, n=1):
    assert s.count(a) == n, (s.count(a), a[:80]); return s.replace(a, b)
e = open(E).read()

# 1. the weight of a note by how it is known, and gsmPS weighs by it
e = rep(e, "  /* how many hold it: people when several people wrote the notes, notes otherwise (a note with no author is a person of its own) */\n  function gsmPN(list) {",
r'''  /* v382: trust firsthand notes more. Told (1) or assumed (3) weighs half of seen (0) or on record (2); no source, full. */
  function gsmSrcOf(x) {
    if (!x) return null;
    if (Array.isArray(x)) return x[6];
    if (null != x.src) return x.src;
    var r = x.line || x.place || x.n;
    return Array.isArray(r) ? r[6] : null;
  }
  function gsmTW(x) {
    var s = gsmSrcOf(x);
    return 1 === s || 3 === s ? 0.5 : 1;
  }
  window.gsmTW = gsmTW;
  /* how many hold it: people when several people wrote the notes, notes otherwise (a note with no author is a person of its own) */
  function gsmPN(list) {''')
e = rep(e, '''  function gsmPS(list, test) {
    if (!gsmPplOn())
      return list.filter(function (x) {
        return test(x);
      }).length;
    var tot = {},
      hit = {};
    list.forEach(function (x, i) {
      var w = gsmWho(x) || "\\\\u0000" + i;
      tot[w] = (tot[w] || 0) + 1;
      test(x) && (hit[w] = (hit[w] || 0) + 1);
    });''', '''  function gsmPS(list, test) {
    /* v382: each note counts by how it is known (gsmTW); a person whose notes here are all told or assumed weighs half */
    if (!gsmPplOn()) {
      var s = 0;
      list.forEach(function (x) {
        test(x) && (s += gsmTW(x));
      });
      return s;
    }
    var tot = {},
      hit = {};
    list.forEach(function (x, i) {
      var w = gsmWho(x) || "\\\\u0000" + i;
      tot[w] = (tot[w] || 0) + 1;
      test(x) && (hit[w] = (hit[w] || 0) + gsmTW(x));
    });''')
# the notes every reading page draws from carry their source
e = rep(e, "          side: null != t[2] ? (t[2] < 118 ? 1 : t[2] > 118 ? -1 : 0) : 0,\n          who: String(t[9] || \"\"),\n",
           "          side: null != t[2] ? (t[2] < 118 ? 1 : t[2] > 118 ? -1 : 0) : 0,\n          who: String(t[9] || \"\"),\n          src: t[6],\n")
e = rep(e, "          side: 2 === t[0] ? -1 : 3 === t[0] || 7 === t[0] ? 1 : 0,\n          who: String(t[9] || \"\"),\n",
           "          side: 2 === t[0] ? -1 : 3 === t[0] || 7 === t[0] ? 1 : 0,\n          who: String(t[9] || \"\"),\n          src: t[6],\n")

# 2. which emotion leads a set (the story's emotions, the strategy's main emotion): weighed for one person too
e = rep(e, "    gsmPplOn() &&\n      (c = c.map(function (z, em) {\n        return gsmPS(list, function (n) {",
           "    (c = c.map(function (z, em) {\n        return gsmPS(list, function (n) {")
e = rep(e, "              gsmPplOn() &&\n                (c = c.map(function (z, em) {\n                  return gsmPS(xs.filter(LOW), function (x) {",
           "              (c = c.map(function (z, em) {\n                  return gsmPS(xs.filter(LOW), function (x) {")

# 3. TIPPING POINT: notes stay counted whole; with several people, where a person leans is weighed by how they know it
e = rep(e, "        A = cnt(pool, 1),\n        U = cnt(pool, 3),",
           "        A = pool.filter(function (r) {\n          return 1 === +r[5];\n        }).length,\n        U = pool.filter(function (r) {\n          return 3 === +r[5];\n        }).length,")
e = rep(e, "          s && ((PS[w] = PS[w] || { a: 0, u: 0, r: 0 })[s]++);",
           "          s && ((PS[w] = PS[w] || { a: 0, u: 0, r: 0 })[s] += gsmTW(r));")

# 4. the note a strategy starts from: among notes tied to as many, one seen or on record comes first
e = rep(e, "d: gsmPN(adj[i]) + (CAUSE.test", "d: gsmPN(adj[i]) + 0.5 * gsmTW(hind[i]) + (CAUSE.test")

# 5. CHECK FIRST on a card that rests mostly on what was told or assumed
e = rep(e, "    /* TIME CHECK: only when the goal states a time */\n",
r'''    /* v382 CHECK FIRST: most of the card's notes with a source were told or assumed (three or more with a source) */
    (function () {
      var ks = R.filter(function (r) {
          return null != r[6] && r[6] >= 0 && r[6] <= 3;
        }),
        hs = ks.filter(function (r) {
          return 1 === r[6] || 3 === r[6];
        });
      if (ks.length < 3 || hs.length * 2 <= ks.length) return;
      /* said on a card only where it leans on hearsay more than the workbook as a whole (by a clear margin) or wholly, so it is not the same line on every card */
      var all = C.m.concat((C.p && C.p.m) || []).filter(function (r) {
          return r && null != r[6] && r[6] >= 0 && r[6] <= 3;
        }),
        wh = all.filter(function (r) {
          return 1 === r[6] || 3 === r[6];
        }).length;
      if (hs.length < ks.length && hs.length / ks.length <= wh / Math.max(1, all.length) + 0.1) return;
      var tl = hs.some(function (r) {
          return 1 === r[6];
        }),
        as = hs.some(function (r) {
          return 3 === r[6];
        }),
        how = tl && as ? "was heard from someone else or assumed" : tl ? "was heard from someone else" : "is assumed",
        t =
          (hs.length === ks.length
            ? "Everything this card rests on " + how
            : gsmLANum(hs.length).replace(/^./, function (c) {
                return c.toUpperCase();
              }) +
              " of the " +
              gsmLANum(ks.length) +
              " notes behind this card " +
              how.replace(/^was /, "were ").replace(/^is /, "are ")) +
          (hs.length === ks.length ? ", so it weighs" : ", more than across the rest of the workbook, so they weigh") +
          " less here. Before the first move, find someone who has seen " +
          (hs.length === ks.length ? "it" : "them") +
          " for themselves.",
        fm = sp.querySelector(":scope > .tafmr");
      ins("tachk", "CHECK FIRST", t, fm ? fm.nextSibling : null);
    })();
    /* TIME CHECK: only when the goal states a time */
''')

# 6. the PDF report carries CHECK FIRST under the first move
e = rep(e, "          tip: pick(\".tatip\"),\n", "          tip: pick(\".tatip\"),\n          chk: pick(\".tachk\"),\n")
e = rep(e, "        field(\"First move\", k.first, { size: 10.5 });\n", "        field(\"First move\", k.first, { size: 10.5 });\n        field(\"Check first\", k.chk);\n")

e = rep(e, 't && (t.textContent = "v381");', 't && (t.textContent = "v382");')
open(E, 'w').write(e); print('v382 applied')

"""v377 (5 Dec 2026): count people, not notes (his list, 4 Dec 2026, Taking Action).
When the notes come from two or more people (a combined workbook or a project), what the engine finds is weighed by
how many people hold it, so one person with ten notes does not outweigh five people with two each. One person working
alone: nothing changes, every count stays a count of notes.
Run from the repo root: python3 tools/patches/v377_count_people.py"""
E = 'gsm-readable.js'
def rep(s, a, b, n=1):
    assert s.count(a) == n, (s.count(a), a[:80]); return s.replace(a, b)
e = open(E).read()

# 1. the helpers, beside the note source every reading page draws from
e = rep(e, "  function gsmMeanSrc() {\n", r'''  /* v377: count people, not notes (his list, 4 Dec 2026). Active only when the notes come from two or more people
     (a combined workbook or a project); one person working alone keeps every count a count of notes. */
  var GSMPCNT; /* set on first use: some readings run before this line does */
  function gsmPplOn() {
    var M = (C && C.m) || [],
      P = (C && C.p && C.p.m) || [];
    if (GSMPCNT && GSMPCNT.m === M && GSMPCNT.l === M.length && GSMPCNT.p === P.length) return GSMPCNT.on;
    var o = {},
      n = 0;
    M.concat(P).forEach(function (r) {
      var w = r && String(r[9] || "").trim();
      w && !o[w] && ((o[w] = 1), n++);
    });
    GSMPCNT = { m: M, l: M.length, p: P.length, on: n >= 2 ? 1 : 0 };
    return GSMPCNT.on;
  }
  function gsmWho(x) {
    if (!x) return "";
    if (Array.isArray(x)) return String(x[9] || "").trim();
    if (null != x.who) return String(x.who).trim();
    var r = x.line || x.place;
    return r ? String(r[9] || "").trim() : "";
  }
  /* how many hold it: people when several people wrote the notes, notes otherwise (a note with no author is a person of its own) */
  function gsmPN(list) {
    if (!gsmPplOn()) return list.length;
    var o = {},
      n = 0;
    list.forEach(function (x, i) {
      var w = gsmWho(x) || "\u0000" + i;
      o[w] || ((o[w] = 1), n++);
    });
    return n;
  }
  /* how much of a set leans one way: each person carries the same weight in all (their notes in the set share it),
     so one person's ten notes weigh what another person's two do; with one person, a plain count of notes */
  function gsmPS(list, test) {
    if (!gsmPplOn())
      return list.filter(function (x) {
        return test(x);
      }).length;
    var tot = {},
      hit = {};
    list.forEach(function (x, i) {
      var w = gsmWho(x) || "\\u0000" + i;
      tot[w] = (tot[w] || 0) + 1;
      test(x) && (hit[w] = (hit[w] || 0) + 1);
    });
    var z = 0;
    for (var w in hit) z += hit[w] / tot[w];
    return z;
  }
  window.gsmPN = gsmPN;
  window.gsmPS = gsmPS;
  window.gsmPplOn = gsmPplOn;
  function gsmMeanSrc() {
''')
e = rep(e, "          side: null != t[2] ? (t[2] < 118 ? 1 : t[2] > 118 ? -1 : 0) : 0,\n",
           "          side: null != t[2] ? (t[2] < 118 ? 1 : t[2] > 118 ? -1 : 0) : 0,\n          who: String(t[9] || \"\"),\n")
e = rep(e, "          side: 2 === t[0] ? -1 : 3 === t[0] || 7 === t[0] ? 1 : 0,\n",
           "          side: 2 === t[0] ? -1 : 3 === t[0] || 7 === t[0] ? 1 : 0,\n          who: String(t[9] || \"\"),\n")

# 2. themes (WHAT HOLDS THE SITUATION IN PLACE, the cards' titles): ranked by how many people use the words
e = rep(e, "        tk = gsmStKey(n.txt);\n      if (same[tk]) return;",
           "        tk = gsmStKey(n.txt),\n        pw = gsmWho(n) || \"#\" + tk;\n      if (same[tk]) return;")
e = rep(e, "              cnt[key] = (cnt[key] || 0) + 1;\n              shown[key] || (shown[key] = g.join(\" \"));",
           "              cnt[key] = (cnt[key] || 0) + 1;\n              (ppl[key] = ppl[key] || {})[pw] = 1;\n              shown[key] || (shown[key] = g.join(\" \"));")
e = rep(e, "        return cnt[b] - cnt[a] || b.split(\" \").length - a.split(\" \").length;",
           "        return PON ? Object.keys(ppl[b]).length - Object.keys(ppl[a]).length || b.split(\" \").length - a.split(\" \").length : cnt[b] - cnt[a] || b.split(\" \").length - a.split(\" \").length;")
e = rep(e, "  function gsmStThemes(list, k) {\n    k = k || 3;\n    var goal = String(C.goal || \"\"),\n      cnt = {},",
           "  function gsmStThemes(list, k) {\n    k = k || 3;\n    var goal = String(C.goal || \"\"),\n      PON = gsmPplOn(),\n      ppl = {},\n      cnt = {},")

# 3. which emotion leads a set: people holding it
e = rep(e, "      null != n.em && n.em >= 0 && n.em < 5 && c[n.em]++;\n    });\n    var o = [0, 1, 2, 3, 4]",
           "      null != n.em && n.em >= 0 && n.em < 5 && c[n.em]++;\n    });\n    gsmPplOn() &&\n      (c = c.map(function (z, em) {\n        return gsmPS(list, function (n) {\n          return n.em === em;\n        });\n      }));\n    var o = [0, 1, 2, 3, 4]")

# 4. the note most tied to the others: tied to the most people, not to one person's other notes
e = rep(e, "d: adj[i].length + (CAUSE.test", "d: gsmPN(adj[i]) + (CAUSE.test")

# 5. Taking Action: the main emotion of a strategy, and the story's "mostly"
e = rep(e, "                null != e && LOW(x) && c[e]++;\n              });\n              var m = Math.max.apply(null, c);",
           "                null != e && LOW(x) && c[e]++;\n              });\n              gsmPplOn() &&\n                (c = c.map(function (z, em) {\n                  return gsmPS(xs.filter(LOW), function (x) {\n                    return EO(x) === em;\n                  });\n                }));\n              var m = Math.max.apply(null, c);")
e = rep(e, "                  return b.xs.length - a.xs.length || b.t.length - a.t.length;",
           "                  return gsmPS(xs, function (x) {\n                    return b.xs.indexOf(x) >= 0;\n                  }) - gsmPS(xs, function (x) {\n                    return a.xs.indexOf(x) >= 0;\n                  }) || b.xs.length - a.xs.length || b.t.length - a.t.length;")
e = rep(e, "                most = g0.xs.length * 2 > n,", "                most = gsmPS(xs, function (x) {\n                  return g0.xs.indexOf(x) >= 0;\n                }) * 2 > gsmPS(xs, function () {\n                  return 1;\n                }),")

# 6. the cards' titles in the user's words: words more people use come first
e = rep(e, "              xs.forEach(function (x) {\n                var seen = {};\n                String(x.txt || \"\")",
           "              var PON = gsmPplOn(),\n                ppl = {};\n              xs.forEach(function (x, xi) {\n                var seen = {},\n                  pw = gsmWho(x) || \"#\" + xi;\n                String(x.txt || \"\")")
e = rep(e, "                        cnt[key] = (cnt[key] || 0) + 1;\n                        shown[key] || (shown[key] = gsmStLow(g.join(\" \")));",
           "                        cnt[key] = (cnt[key] || 0) + 1;\n                        (ppl[key] = ppl[key] || {})[pw] = 1;\n                        shown[key] || (shown[key] = gsmStLow(g.join(\" \")));")
e = rep(e, "                  return cnt[q] - cnt[p] || q.length - p.length;",
           "                  return PON ? Object.keys(ppl[q]).length - Object.keys(ppl[p]).length || q.length - p.length : cnt[q] - cnt[p] || q.length - p.length;")

# 7. the card's LOOKING AHEAD, tipping point, who pushes back: people
e = rep(e, "      cnt = function (rs, e) {\n        return rs.filter(function (r) {\n          return +r[5] === e;\n        }).length;\n      },",
           "      cnt = function (rs, e) {\n        return gsmPS(rs, function (r) {\n          return +r[5] === e;\n        });\n      },")
e = rep(e, "    var pv = hasV ? gsmLATop(res.map(function (r) { return gsmLAVoice(r[7]); })).k : \"\";",
           "    var pvs = {},\n      pv = hasV\n        ? gsmLATop(\n            res\n              .filter(function (r, i) {\n                /* v377: each person once per voice */\n                var w = gsmPplOn() ? (gsmWho(r) || \"#\" + i) + \"|\" + r[7] : i;\n                return !pvs[w] && (pvs[w] = 1);\n              })\n              .map(function (r) {\n                return gsmLAVoice(r[7]);\n              }),\n          ).k\n        : \"\";")
e = rep(e, "        who = pv ? \"the \" + Gt(pv) : \"this card's notes\",\n        und = U === 1 ? \"undecided note\" : \"undecided notes\",\n        t = \"\";",
           "        PP = gsmPplOn(),\n        who = pv ? \"the \" + Gt(pv) : PP ? \"the people behind this card's notes\" : \"this card's notes\",\n        und = \"\",\n        t = \"\";\n      /* v377: with several people, each counts once, by where most of their notes here sit (an even split is undecided) */\n      if (PP) {\n        var PS = {};\n        pool.forEach(function (r, i) {\n          var w = gsmWho(r) || \"#\" + i,\n            e = +r[5],\n            s = 1 === e ? \"a\" : 3 === e ? \"u\" : GSM_LA_RES.indexOf(e) >= 0 ? \"r\" : \"\";\n          s && ((PS[w] = PS[w] || { a: 0, u: 0, r: 0 })[s]++);\n        });\n        A = U = Rs = 0;\n        Object.keys(PS).forEach(function (w) {\n          var p = PS[w];\n          p.a > p.r && p.a >= p.u ? A++ : p.r > p.a && p.r >= p.u ? Rs++ : U++;\n        });\n      }\n      und = PP ? (U === 1 ? \"undecided person\" : \"undecided people\") : U === 1 ? \"undecided note\" : \"undecided notes\";")

# 8. the themes strategies grow from (Landscape Analysis, Taking Action): ranked by how many people raise them, and a
#    strategy needs two or more people behind its theme, not one person saying it many times
e = rep(e, "          t.txt.trim() && h.push({ id: t.id, t: t.t, nk: t.k, raw: t.txt, ys: t.line ? t.line[2] : null });",
           "          t.txt.trim() && h.push({ id: t.id, t: t.t, nk: t.k, raw: t.txt, ys: t.line ? t.line[2] : null, who: gsmWho(t) });")
e = rep(e, "      var g = {},\n        p = {},\n        v = {};\n",
           "      var g = {},\n        p = {},\n        gW = {},\n        pW = {},\n        v = {};\n")
e = rep(e, "            for (var n in ((v[e] = 1), t.t.k)) g[n] = (g[n] || 0) + 1;\n            for (var o in t.t.b) p[o] = (p[o] || 0) + 1;\n",
           "            for (var n in ((v[e] = 1), t.t.k)) g[n] = (g[n] || 0) + 1;\n            for (var o in t.t.b) p[o] = (p[o] || 0) + 1;\n            var tw = t.who || t.id;\n            for (n in t.t.k) (gW[n] = gW[n] || {})[tw] = 1;\n            for (o in t.t.b) (pW[o] = pW[o] || {})[tw] = 1;\n")
e = rep(e, "    function Oo(t) {\n      return t in g ? g[t] : p[t] || 0;\n    }\n",
           "    function Oo(t) {\n      return t in g ? g[t] : p[t] || 0;\n    }\n    /* v377: how many people raise it (with one person, how many places) */\n    function Ow(t) {\n      if (!gsmPplOn()) return Oo(t);\n      var o = t in g ? gW[t] : pW[t];\n      return o ? Object.keys(o).length : 0;\n    }\n")
e = rep(e, "          de = it.slice().sort(function (t, e) {\n            return Oo(e) - Oo(t) ||",
           "          de = it.slice().sort(function (t, e) {\n            return Ow(e) - Ow(t) || Oo(e) - Oo(t) ||")
e = rep(e, "                return Oo(t) >= 3 && (e.dn || \"contested\" === e.c || e.neg || e.goal);",
           "                return Oo(t) >= 3 && Ow(t) >= 2 && (e.dn || \"contested\" === e.c || e.neg || e.goal);")
e = rep(e, "                  r =\n                    Oo(t) +", "                  r =\n                    Ow(t) +")
e = rep(e, "                return (\n                  Oo(e) +\n                  (o.dn ? 2 : 0)", "                return (\n                  Ow(e) +\n                  (o.dn ? 2 : 0)")
# 9. a theme of the holding parts needs two or more people, not one person twice
e = rep(e, "      .filter(function (x) {\n        return cnt[x] >= 2;\n      })\n      .sort(function (a, b) {\n        return PON ?",
           "      .filter(function (x) {\n        return cnt[x] >= 2 && (!PON || Object.keys(ppl[x]).length >= 2);\n      })\n      .sort(function (a, b) {\n        return PON ?")

e = rep(e, 't && (t.textContent = "v376");', 't && (t.textContent = "v377");')
open(E, 'w').write(e); print('v377 applied')

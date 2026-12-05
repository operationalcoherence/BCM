"""v378 (5 Dec 2026): only state findings that hold up (his list, Landscape Analysis).
When the notes come from three or more people (note index 9), every Landscape Analysis finding is found again with one
person's notes left out at a time. A finding that is gone in any of those runs is not stated: it is dropped, not
reworded. Taking Action follows: a strategy grown from a dropped finding or theme does not appear. One or two people:
nothing changes.
What is rechecked: the cards under WHY IT BEHAVES THIS WAY (each group, loop, and target on its own; WHAT HOLDS,
THE KEY TENSION, THE LOOP, THE OPPORTUNITY, TWO WAYS OF RUNNING, RISK AFTER THE GOAL, WHERE IT CAN CROSS as a whole),
which also feed the story and the Taking Action cards grown from them; the WHAT STANDS OUT findings; the themes that
grow Taking Action strategies.
Run from the repo root: python3 tools/patches/v378_leave_one_out.py"""
E = 'gsm-readable.js'
def rep(s, a, b, n=1):
    assert s.count(a) == n, (s.count(a), a[:80]); return s.replace(a, b)
e = open(E).read()
for nm in ['gsmThingSe', 'gsmThingIx', 'GSMTHC', 'gsmThing0', 'GSMSV', 'gsmSurv', 'SVQ', 'SVE', 'SVD', 'svOK', 'SVDROP']:
    assert nm not in e, nm

# 1. helpers, beside v377's people helpers
e = rep(e, "  window.gsmPplOn = gsmPplOn;\n", r'''  window.gsmPplOn = gsmPplOn;
  /* v378: only state findings that hold up (his list, Landscape Analysis). With notes from three or more people,
     each finding is found again with one person's notes left out at a time; a finding gone in any of those runs is
     not stated. One or two people: nothing changes. The runs are kept until the notes change. */
  var GSMSV = null /* {sig, runs: [keys found with one person left out], th: [tallies], ok, n, k, ms} */,
    GSMSVCOL = null /* while a run is being found: the keys it finds */,
    GSMSVCAP = 12; /* at most this many people are left out, those with the most notes first */
  function gsmSurvPpl() {
    var c = {},
      o = [];
    ((C && C.m) || []).concat((C && C.p && C.p.m) || []).forEach(function (r) {
      var w = r && String(r[9] || "").trim();
      w && (c[w] ? c[w]++ : ((c[w] = 1), o.push(w)));
    });
    if (o.length < 3) return null;
    return o
      .map(function (w, i) {
        return { w: w, n: c[w], i: i };
      })
      .sort(function (a, b) {
        return b.n - a.n || a.i - b.i;
      })
      .map(function (x) {
        return x.w;
      });
  }
  function gsmSurvSig() {
    try {
      return JSON.stringify([C.goal, C.a, C.m, C.p && C.p.m, C.links]);
    } catch (e) {
      return "x" + Math.random();
    }
  }
  /* what a finding says, without its counts and note numbers: the same finding found again matches */
  var GSMSVNUM = /^(zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|half|once|twice|times?)$/;
  function gsmSurvBag(lab, s, sub) {
    var o = {},
      B = [];
    s = String(s || "");
    /* a finding that names its subjects (in bold) is the same finding when it names the same subjects */
    sub &&
      s.replace(/<b>([\s\S]*?)<\/b>/g, function (m, x) {
        B.push(x);
      });
    (B.length ? B.join(" ") : s)
      .replace(/<span class="srnb">[\s\S]*?<\/span>/g, " ")
      .replace(/<[^>]*>/g, " ")
      .replace(/“[^”]*”|"[^"]*"|\([^)]*\)/g, " ")
      .toLowerCase()
      .replace(/\b(place )?notes? \d+\b|\b[np]\d+\b/g, " ")
      .split(/[^a-z0-9.’']+/)
      .forEach(function (w) {
        w = w.replace(/^[.’']+|[.’']+$/g, "");
        if (w.length < 3 || /^\d/.test(w) || GSMSVNUM.test(w)) return;
        w.length > 3 && (w = w.replace(/s$/, ""));
        o[w] = 1;
      });
    return lab + "|" + Object.keys(o).sort().join(" ");
  }
  /* while a run is found: note the key. Otherwise: does the finding hold up in every run? */
  function gsmSurvK(k) {
    if (GSMSVCOL) return (GSMSVCOL[k] = 1);
    if (!GSMSV || !GSMSV.ok || window.gsmSurvOff) return 1;
    for (var i = 0; i < GSMSV.runs.length; i++) if (!gsmSurvIn(GSMSV.runs[i], k)) return 0;
    return 1;
  }
  /* found again: the same kind of finding, naming at least everything it named (a run may name more) */
  function gsmSurvIn(run, k) {
    if (run[k]) return 1;
    var j = k.lastIndexOf("|"),
      pre = k.slice(0, j + 1),
      ws = k.slice(j + 1).split(" ").filter(Boolean);
    if (!ws.length) return 0;
    for (var q in run)
      if (0 === q.indexOf(pre) && q.lastIndexOf("|") === j) {
        var o = {};
        q.slice(j + 1)
          .split(" ")
          .forEach(function (w) {
            o[w] = 1;
          });
        if (
          ws.every(function (w) {
            return o[w];
          })
        )
          return 1;
      }
    return 0;
  }
  function gsmSurvList(L, kind, f) {
    var no = L.no,
      o = L.filter(function (x) {
        return gsmSurvK(gsmSurvBag(kind, f(x)));
      });
    no && (o.no = no);
    return o;
  }
  /* the Patterns pass (Ut) runs once per person left out, then once with everyone */
  function gsmSurvBegin() {
    var ppl = gsmSurvPpl();
    if (!ppl) return ((GSMSV = null), null);
    var sig = gsmSurvSig();
    if (GSMSV && GSMSV.sig === sig) return null;
    var Q = { run: 1, i: 0, sig: sig, n: ppl.length, ppl: ppl.slice(0, GSMSVCAP), m: C.m, pm: C.p.m, t0: performance.now(), runs: [], th: [], ok: 1, win: {} };
    Q.sv = [Mt, NmK, NmD].map(function (o) {
      return JSON.stringify(o);
    });
    for (var k in window) 0 === k.indexOf("gsm") && (Q.win[k] = window[k]);
    GSMSV = null;
    gsmSurvSwap(Q);
    return Q;
  }
  function gsmSurvSwap(Q) {
    var w = Q.ppl[Q.i],
      out = function (r) {
        return gsmWho(r) !== w;
      };
    C.m = Q.m.filter(out);
    C.p.m = Q.pm.filter(out);
    GSMUSED = {};
    GSMTHC = null;
    GSMSVCOL = {};
  }
  function gsmSurvTake(Q, b, th) {
    b.forEach(function (t) {
      t[2] || gsmSurvK(gsmSurvBag("stand|" + t[0], t[1], 1));
    });
    try {
      phKeep(gsmStructBuild);
    } catch (e) {
      console.error("v378 leave-one-out (cards):", e);
      Q.ok = 0;
    }
    Q.runs.push(GSMSVCOL);
    Q.th.push(th);
    gsmSurvNext(Q);
  }
  function gsmSurvNext(Q) {
    GSMSVCOL = null;
    if (++Q.i < Q.ppl.length) return gsmSurvSwap(Q);
    gsmSurvEnd(Q);
  }
  /* put everything back exactly as it was */
  function gsmSurvEnd(Q) {
    if (!Q.run) return;
    GSMSVCOL = null;
    C.m = Q.m;
    C.p.m = Q.pm;
    GSMUSED = {};
    GSMTHC = null;
    GSMPCNT = null;
    PhDF = null;
    [Mt, NmK, NmD].forEach(function (o, i) {
      for (var k in o) delete o[k];
      var v = JSON.parse(Q.sv[i]);
      for (k in v) o[k] = v[k];
    });
    var add = [];
    for (var k in window) 0 === k.indexOf("gsm") && !(k in Q.win) && add.push(k);
    add.forEach(function (k) {
      try {
        delete window[k];
      } catch (e) {}
    });
    for (k in Q.win) window[k] !== Q.win[k] && (window[k] = Q.win[k]);
    Q.run = 0;
    GSMSV = { sig: Q.sig, runs: Q.runs, th: Q.th, ok: Q.ok && Q.runs.length === Q.ppl.length, n: Q.n, k: Q.ppl.length, ms: Math.round(performance.now() - Q.t0) };
  }
  /* WHAT STANDS OUT: drop the findings that did not hold up */
  function gsmSurvCut(b) {
    for (var i = b.length - 1; i >= 0; i--) b[i][2] || gsmSurvK(gsmSurvBag("stand|" + b[i][0], b[i][1], 1)) || b.splice(i, 1);
  }
  window.gsmSurvInfo = function () {
    return GSMSV ? { people: GSMSV.n, leftOut: GSMSV.k, ok: GSMSV.ok, ms: GSMSV.ms } : null;
  };
''')

# 2. the cards under WHY IT BEHAVES THIS WAY: a card that did not hold up is not stated, and what it fed is cleared
e = rep(e, '''    function card(lab, html, ev) {
      if ("WHERE IT CAN CROSS" === lab) return; /* v275: the ground and the story say it */
''', '''    /* v378: a card that does not hold up with one person left out is not stated, and what it feeds (the story,
       Taking Action) is cleared with it. Groups, loops, and targets are checked one by one before their card. */
    var SVDROP = {
      "WHAT HOLDS THE SITUATION IN PLACE": ["sys", "sysOn", "low", "D.sys"],
      "THE KEY TENSION": ["tension", "D.ten"],
      "THE LOOP": ["loop", "D.loop"],
      "THE OPPORTUNITY": ["opp", "D.opp", "D.oppN"],
      "WHERE IT CAN CROSS": ["cross"],
      "TWO WAYS OF RUNNING": ["modes"],
      "RISK AFTER THE GOAL": ["after"],
    };
    function svOK(lab) {
      if (!SVDROP[lab]) return 1;
      var sub = "THE KEY TENSION" === lab && SS.D.ten ? SS.D.ten.gc : "THE LOOP" === lab && SS.D.loop ? SS.D.loop.k : "";
      if (gsmSurvK("card|" + lab + "|" + sub)) return 1;
      SVDROP[lab].forEach(function (f) {
        0 === f.indexOf("D.") ? delete SS.D[f.slice(2)] : delete SS[f];
      });
      return 0;
    }
    function card(lab, html, ev) {
      if (!svOK(lab)) return;
      if ("WHERE IT CAN CROSS" === lab) return; /* v275: the ground and the story say it */
''')
e = rep(e, "      SS.loops = LP;\n", "      LP = gsmSurvList(LP, \"loop\", function (l) {\n        return l.say;\n      });\n      SS.loops = LP;\n")
e = rep(e, "      var GR = gsmGroups(src, LPskip);\n", "      var GR = gsmSurvList(gsmGroups(src, LPskip), \"group\", function (g) {\n        return g.say;\n      });\n")
e = rep(e, "      var TG = gsmTargets(src);\n", "      var TG = gsmSurvList(gsmTargets(src), \"target\", function (t) {\n        return t.say;\n      });\n")

# 3. the Patterns pass: once per person left out (up to WHAT STANDS OUT), then once with everyone
e = rep(e, "    ) {\n      var r = Ht(C.goal),\n",
           "    ) {\n      /* v378: leave one person out at a time, then everyone */\n      var SVQ = gsmSurvBegin();\n      for (;;) {\n      try {\n      var r = Ht(C.goal),\n")
e = rep(e, "        }\n        var X = (function (L) {\n",
           "        }\n        if (SVQ && SVQ.run) {\n          gsmSurvTake(SVQ, b, { h: h, g: g, p: p, gW: gW, pW: pW, a: a });\n          continue;\n        }\n        gsmSurvCut(b);\n        var X = (function (L) {\n")
e = rep(e, "              }));\n          }));\n      }\n    }\n",
           "              }));\n          }));\n      }\n      if (SVQ && SVQ.run) {\n        SVQ.ok = 0;\n        gsmSurvNext(SVQ);\n        continue;\n      }\n      } catch (SVE) {\n        if (SVQ && SVQ.run) {\n          console.error(\"v378 leave-one-out:\", SVE);\n          SVQ.ok = 0;\n          gsmSurvEnd(SVQ);\n          continue;\n        }\n        throw SVE;\n      }\n      break;\n      }\n    }\n")

# 4. the themes that grow Taking Action strategies: the same test, with each person left out
e = rep(e, '''          var tn = de
              .filter(function (t) {
                var e = ge[t];
                return Oo(t) >= 3 && Ow(t) >= 2 && (e.dn || "contested" === e.c || e.neg || e.goal);
              })''', '''          var SVD = [],
            tn = de
              .filter(function (t) {
                var e = ge[t];
                return Oo(t) >= 3 && Ow(t) >= 2 && (e.dn || "contested" === e.c || e.neg || e.goal) && (gsmSurvTh(t) || (SVD.push(t), !1));
              })''')
e = rep(e, "                return (\n                  tn.indexOf(t) < 0 &&\n                  Oo(t) <= 3 &&",
           "                return (\n                  tn.indexOf(t) < 0 &&\n                  SVD.indexOf(t) < 0 &&\n                  Oo(t) <= 3 &&")
e = rep(e, "    /* v377: how many people raise it (with one person, how many places) */\n", r'''    /* v378: does a theme still grow a strategy with each person left out in turn? */
    function gsmSurvTh(t) {
      var R = GSMSV;
      if (!R || !R.ok || !R.th.length || window.gsmSurvOff) return 1;
      var sv = [h, g, p, gW, pW, a],
        ok = 1;
      try {
        for (var i = 0; ok && i < R.th.length; i++) {
          var s = R.th[i];
          ((h = s.h), (g = s.g), (p = s.p), (gW = s.gW), (pW = s.pW), (a = s.a));
          var e = Eo(t),
            n = wo(t),
            o = To(t);
          ok =
            Oo(t) >= 3 &&
            Ow(t) >= 2 &&
            (e.some(function (x) {
              return ko(x) < 0;
            }) ||
              "contested" === bo(t) ||
              Object.keys(o).some(function (k) {
                return _t[k];
              }) ||
              !!n.goal);
        }
      } finally {
        ((h = sv[0]), (g = sv[1]), (p = sv[2]), (gW = sv[3]), (pW = sv[4]), (a = sv[5]));
      }
      return ok;
    }
    /* v377: how many people raise it (with one person, how many places) */
''')

# 5. speed: the left-out runs skip the landscape figure's grid (findings do not read it), and gsmThing remembers what
#    it found until the notes change (it read every note for every word: most of the time the runs took)
e = rep(e, "          window.gsmDerive();\n", "          SVQ && SVQ.run ? ((PhDF = null), (PhUsed = {}), (PhTi = {}), (PhNm = {})) : window.gsmDerive();\n")
e = rep(e, """  function gsmThing(stem) {
    stem = String(stem || "").toLowerCase().replace(/[^a-z]/g, "");
""", """  var GSMTHC = null; /* v378: what gsmThing found, until the notes change */
  function gsmThing(stem) {
    stem = String(stem || "").toLowerCase().replace(/[^a-z]/g, "");
    var M = (C && C.m) || [],
      PM = (C && C.p && C.p.m) || [];
    (GSMTHC && GSMTHC.m === M && GSMTHC.l === M.length && GSMTHC.pm === PM && GSMTHC.pl === PM.length && GSMTHC.g === C.goal && GSMTHC.a === (C.a || []).join("\\u0001")) ||
      (GSMTHC = { m: M, l: M.length, pm: PM, pl: PM.length, g: C.goal, a: (C.a || []).join("\\u0001"), o: {} });
    if (stem in GSMTHC.o) return GSMTHC.o[stem];
    return (GSMTHC.o[stem] = gsmThing0(stem));
  }
  function gsmThing0(stem) {
""")
e = rep(e, """    var src = gsmMeanSrc(),
      where = {},
      det = !1,""", """    var where = {},
      det = !1,""")
e = rep(e, """    src.forEach(function (o) {
      String(o.txt)
        .replace(/\\s+/g, " ")
        .split(/(?<=[.!?;])\\s+|\\n+/)
        .forEach(function (se) {
          var w = se.split(" "),
            any = !1;
          w.forEach(function (x, i) {
            if (!hit(x)) return;""", """    gsmThingSe(stem).forEach(function (S) {
      var o = S.o;
      [S.se]
        .forEach(function (se) {
          var w = se.split(" "),
            any = !1;
          w.forEach(function (x, i) {
            if (!hit(x)) return;""")
e = rep(e, "  /* v291: a word may be stated alone only as a phrase, an emotion, or a thing (his rule, 25 Nov) */\n", """  /* v378: the sentences that hold a word starting with the stem, in the order gsmThing read them (it read them all) */
  function gsmThingSe(stem) {
    var X = GSMTHC.ix || (GSMTHC.ix = gsmThingIx()),
      on = {};
    X.keys.forEach(function (k) {
      k.length >= 4 &&
        0 === k.indexOf(stem) &&
        k.length - stem.length <= 3 &&
        X.map[k].forEach(function (i) {
          on[i] = 1;
        });
    });
    return Object.keys(on)
      .map(Number)
      .sort(function (a, b) {
        return a - b;
      })
      .map(function (i) {
        return X.se[i];
      });
  }
  function gsmThingIx() {
    var se = [],
      map = {};
    gsmMeanSrc().forEach(function (o) {
      String(o.txt)
        .replace(/\\s+/g, " ")
        .split(/(?<=[.!?;])\\s+|\\n+/)
        .forEach(function (s) {
          var i = se.length;
          se.push({ o: o, se: s });
          s.split(" ").forEach(function (x) {
            var k = x.toLowerCase().replace(/[^a-z]/g, "");
            k && (map[k] || (map[k] = []), map[k][map[k].length - 1] !== i && map[k].push(i));
          });
        });
    });
    return { se: se, map: map, keys: Object.keys(map) };
  }
  /* v291: a word may be stated alone only as a phrase, an emotion, or a thing (his rule, 25 Nov) */
""")
e = rep(e, "  function P() {\n", "  function P() {\n    GSMTHC = null;\n")

e = rep(e, 't && (t.textContent = "v377");', 't && (t.textContent = "v378");')
open(E, 'w').write(e); print('v378 applied')

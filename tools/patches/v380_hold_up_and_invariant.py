"""v380 (6 Dec 2026): the rest of the leave-one-out check (the v378 not-rechecked list), and what stays the same
across chapters (his 11-24 invariants direction, Landscape Analysis queue).

1. Line map lists. An item under Not in Q.5-Q.7 yet, For and against, Unused support, or Q.5-Q.7 only stays only
   if, with each person left out in turn, it still repeats and still falls in the same list. What the lists feed
   (BIGGEST GAP, Taking Action's reading of them) follows, since the filter is applied where the lists are made.
2. WHAT IT RESTS ON. "X reads differently by voice" stays only if X still reads differently by voice with each
   person left out.
3. Force percentages (THE BARE LANDSCAPE). The numbers are measurements of everyone's notes and stay. A verdict
   drawn from them (mostly high or low; close to even or favoring one side; the largest part of what holds; how much
   of the aggression already works for the goal; whether the design sits higher or lower than the context) is said
   only if it comes out the same with each person left out.
4. What stays the same across chapters. The story's "one thing stays the same" (and AT A GLANCE's WHAT THE SYSTEM
   IS DOING) is now found in the chapters themselves: something every chapter shows (the same kind of reason in its
   notes, acceptance of the present inside it, or the same low emotion leading it), and it has to hold with each
   person left out. If nothing does, the story says that each part protects something of its own, instead of naming
   one thing.
One or two people: items 1-3 change nothing. window.gsmSurvOff=1 turns all of the leave-one-out checks off.
Run from the repo root: python3 tools/patches/v380_hold_up_and_invariant.py"""
E = 'gsm-readable.js'
def rep(s, a, b, n=1):
    assert s.count(a) == n, (s.count(a), a[:90]); return s.replace(a, b)
e = open(E).read()
for nm in ['gsmSurvLm', 'SVLM', 'gsmVoiceHN', 'gsmInvCands', 'gsmInvHold', 'GSMINVC', 'bVerd', 'bUns', 'gsmInvInfo']:
    assert nm not in e, nm

# 1. line map lists
e = rep(e, '''        var st = {};
        (it.forEach(function (t) {
          var e = bo(t);
          (st[e] = st[e] || []).push(t);
        }),''', '''        var st = {},
          SVLM = { unanswered: 1, contested: 1, unused: 1, plan: 1 }; /* v380: the lists the line map states */
        (it.forEach(function (t) {
          var e = bo(t);
          (SVLM[e] && !gsmSurvLm(t, e)) || (st[e] = st[e] || []).push(t);
        }),''')
e = rep(e, "    /* v377: how many people raise it (with one person, how many places) */\n", r'''    /* v380: does a line map list item still repeat, in the same list, with each person left out in turn? */
    function gsmSurvLm(t, cat) {
      var R = GSMSV;
      if (!R || !R.ok || !R.th.length || window.gsmSurvOff) return 1;
      var sv = [h, g, p, gW, pW, a],
        ok = 1;
      try {
        for (var i = 0; ok && i < R.th.length; i++) {
          var s = R.th[i];
          ((h = s.h), (g = s.g), (p = s.p), (gW = s.gW), (pW = s.pW), (a = s.a));
          ok = Oo(t) > 1 && bo(t) === cat;
        }
      } finally {
        ((h = sv[0]), (g = sv[1]), (p = sv[2]), (gW = sv[3]), (pW = sv[4]), (a = sv[5]));
      }
      return ok;
    }
    /* v377: how many people raise it (with one person, how many places) */
''')

# 2. WHAT IT RESTS ON: reads differently by voice
e = rep(e, '''            var hn = {};
            Jt.forEach(function (t) {
              var e = $t(t);
              null != e &&
                te(t).forEach(function (n) {
                  Object.keys(t.t.k).forEach(function (o) {
                    var r = (hn[o] = hn[o] || {}),
                      i = (r[n] = r[n] || { c: {}, ids: [] });
                    ((i.c[e] = (i.c[e] || 0) + 1), i.ids.push(t.id));
                  });
                });
            });
            var fn = [];
            (Object.keys(hn).forEach(function (t) {
              var e = Object.keys(hn[t]);
              if (!(e.length < 2)) {
                var n = e.map(function (e) {
                  return Lo(hn[t][e].c);
                });
                n.every(function (t) {
                  return t === n[0];
                }) || fn.push([t, e, n]);
              }
            }),
              fn.sort(''', '''            /* v380: what each voice leans toward, word by word; kept only where it still differs with each person left out */
            function gsmVoiceHN(L) {
              var hn = {};
              L.forEach(function (t) {
                var e = $t(t);
                null != e &&
                  te(t).forEach(function (n) {
                    Object.keys(t.t.k).forEach(function (o) {
                      var r = (hn[o] = hn[o] || {}),
                        i = (r[n] = r[n] || { c: {}, ids: [] });
                      ((i.c[e] = (i.c[e] || 0) + 1), i.ids.push(t.id));
                    });
                  });
              });
              return hn;
            }
            function gsmVoiceDiff(hn, t) {
              var e = Object.keys(hn[t] || {});
              if (e.length < 2) return null;
              var n = e.map(function (e) {
                return Lo(hn[t][e].c);
              });
              return n.every(function (t) {
                return t === n[0];
              })
                ? null
                : [t, e, n];
            }
            var hn = gsmVoiceHN(Jt),
              SVV = window.gsmSurvOff ? null : gsmSurvPpl(),
              SVH = SVV
                ? SVV.slice(0, GSMSVCAP).map(function (w) {
                    return gsmVoiceHN(
                      Jt.filter(function (x) {
                        return gsmWho(x) !== w;
                      }),
                    );
                  })
                : [];
            var fn = [];
            (Object.keys(hn).forEach(function (t) {
              var d = gsmVoiceDiff(hn, t);
              d &&
                SVH.every(function (H) {
                  return gsmVoiceDiff(H, t);
                }) &&
                fn.push(d);
            }),
              fn.sort(''')

# 3. force percentages: verdicts only where they hold with each person left out
e = rep(e, '''          R = [];
        R.push(
          '<p class="ld">' +''', '''          R = [];
        /* v380: the verdicts drawn from these numbers, found again with each person left out; one that comes out
           differently is not said (the numbers stay: they measure everyone's notes) */
        function bVerd(L) {
          var B = {};
          ORD.forEach(function (k) {
            var Z = L.filter(function (r) {
              return r[5] === k;
            });
            B[k] = { n: Z.length, help: Z.filter(up).length };
            B[k].hinder = B[k].n - B[k].help;
          });
          var T = L.length,
            w = L.filter(up).length,
            lo = pc(B[bT].n + B[bG].n + B[bF].n, T),
            hp = [bA, bT, bF].sort(function (a, b) {
              return B[b].hinder - B[a].hinder;
            }),
            c = L.filter(grasp),
            d = L.filter(function (r) {
              return !grasp(r);
            }),
            ud = "";
          if (c.length && d.length) {
            var l1 = lowOf(c),
              l2 = lowOf(d);
            ud = Math.abs(l1 - l2) >= 8 ? (l2 > l1 ? "lo" : "hi") : "same";
          }
          return {
            hi: lo > 55 ? "low" : lo < 45 ? "high" : "",
            bal: Math.abs(w - (T - w)) <= T * 0.15 ? "even" : w > T - w ? "goal" : "now",
            hp: B[hp[0]].hinder ? hp[0] : -1,
            ag: B[bG].help ? (B[bG].help >= B[bG].hinder ? "much" : "some") : "",
            ud: ud,
          };
        }
        var bUns = {};
        (function () {
          if (window.gsmSurvOff) return;
          var who = {},
            W = [];
          EN.forEach(function (r) {
            var w = String(r[9] || "").trim();
            w && !who[w] && ((who[w] = 1), W.push(w));
          });
          if (W.length < 3) return;
          var V = bVerd(EN);
          W.forEach(function (w) {
            var L = EN.filter(function (r) {
              return String(r[9] || "").trim() !== w;
            });
            if (!L.length) return;
            var U = bVerd(L);
            for (var k in V) U[k] !== V[k] && (bUns[k] = 1);
          });
        })();
        R.push(
          '<p class="ld">' +''')
e = rep(e, '''            (low > 55
              ? "Most of the force on this landscape is low (" + low + "% on distrust, aggression, or defiance). "
              : low < 45''', '''            (bUns.hi
              ? ""
              : low > 55
              ? "Most of the force on this landscape is low (" + low + "% on distrust, aggression, or defiance). "
              : low < 45''')
e = rep(e, '''            "% against it" +
            (Math.abs(tw - ag) <= TOT * 0.15''', '''            "% against it" +
            (bUns.bal
              ? "."
              : Math.abs(tw - ag) <= TOT * 0.15''')
e = rep(e, '''              "% of the force sits on the hindering side as acceptance, distrust, or defiance. The largest part of that is " +
              HP[0][1] +
              " (" +
              pc(by[HP[0][0]].hinder, TOT) +
              "%): " +
              HP[0][2] +
              ".</p>",''', '''              "% of the force sits on the hindering side as acceptance, distrust, or defiance." +
              (bUns.hp
                ? ""
                : " The largest part of that is " +
                  HP[0][1] +
                  " (" +
                  pc(by[HP[0][0]].hinder, TOT) +
                  "%): " +
                  HP[0][2] +
                  ".") +
              "</p>",''')
e = rep(e, '''                    "% of the aggression is pointed at what hinders the goal, so " +
                    (by[bG].help >= by[bG].hinder ? "much" : "some") +
                    " of that energy is already working for it."''', '''                    "% of the aggression is pointed at what hinders the goal" +
                    (bUns.ag ? "." : ", so " + (by[bG].help >= by[bG].hinder ? "much" : "some") + " of that energy is already working for it.")''')
e = rep(e, '''              "%. " +
              (Math.abs(lc - la) >= 8''', '''              "%." +
              (bUns.ud
                ? ""
                : " " +
              (Math.abs(lc - la) >= 8''')
e = rep(e, '''                : "What you would design stands on much the same ground as the context, so it will meet the emotions already there.") +
              "</p>",''', '''                : "What you would design stands on much the same ground as the context, so it will meet the emotions already there.")) +
              "</p>",''')

# 4. what stays the same across chapters
e = rep(e, "  function gsmStories(mt) {\n", r'''  /* v380: what stays the same across chapters (his 11-24 invariants direction). Something counts only if every
     chapter shows it: the same kind of reason in its own notes (and in two or more places in the workbook),
     acceptance of the present inside it, or the same low emotion leading it. In order: the reasons, in the user's
     own words, most places first; then acceptance (legitimacy); then defiance (identity); then distrust or
     aggression (the order of control). */
  function gsmInvCands(Y, HD) {
    var ST = Y.low.slice(0, 3);
    if (!ST.length) return null;
    var HAS = function (k) {
        return (HD[k] || 0) >= 2;
      },
      every = null;
    ST.forEach(function (g) {
      var HG = gsmHolds(
          g.n
            .filter(function (p) {
              return [0, 2, 4].indexOf(p.e) >= 0 || p.side < 0;
            })
            .map(function (p) {
              return p.txt;
            }),
        ),
        o = gsmStEm(
          g.n.filter(function (p) {
            return [0, 2, 4].indexOf(p.e) >= 0;
          }),
        ).o,
        c = gsmStEm(g.n).c,
        lead = [o[0]].concat(o.length > 1 && c[o[1]] * 2 >= c[o[0]] ? [o[1]] : []),
        has = {};
      ["trad", "liv", "fear", "expect"].forEach(function (k) {
        (HG[k] || 0) >= 1 && HAS(k) && (has[k] = 1);
      });
      g.n.some(function (p) {
        return 1 === p.e;
      }) && (has.legit = 1);
      lead.indexOf(4) >= 0 && (has.ident = 1);
      (lead.indexOf(2) >= 0 || lead.indexOf(0) >= 0) && (has.order = 1);
      every = every
        ? every.filter(function (k) {
            return has[k];
          })
        : Object.keys(has);
    });
    var R = { trad: 0, liv: 0, fear: 0, expect: 0, legit: 1, ident: 2, order: 3 };
    return every.sort(function (a, b) {
      return R[a] - R[b] || (R[a] ? 0 : (HD[b] || 0) - (HD[a] || 0));
    });
  }
  var GSMINVC = null;
  /* the same, with each person's notes left out in turn (three or more people); a candidate has to hold in every run */
  function gsmInvHold(cands) {
    if (!cands || !cands.length || window.gsmSurvOff) return cands;
    var ppl = gsmSurvPpl();
    if (!ppl) return cands;
    var sig = gsmSurvSig() + "|" + cands.join(" ");
    if (GSMINVC && GSMINVC.sig === sig) return GSMINVC.res;
    var M = C.m,
      PM = C.p && C.p.m,
      out = cands.slice(),
      t0 = performance.now();
    try {
      ppl.slice(0, GSMSVCAP).forEach(function (w) {
        if (!out.length) return;
        var keep = function (r) {
          return gsmWho(r) !== w;
        };
        C.m = (M || []).filter(keep);
        C.p && PM && (C.p.m = PM.filter(keep));
        var Y2 = gsmSystems();
        if (!Y2.low.length) return;
        var c2 = gsmInvCands(Y2, gsmHolds(gsmHoldTexts())) || [];
        out = out.filter(function (k) {
          return c2.indexOf(k) >= 0;
        });
      });
    } finally {
      C.m = M;
      C.p && PM && (C.p.m = PM);
    }
    GSMINVC = { sig: sig, res: out, ms: Math.round(performance.now() - t0) };
    return out;
  }
  function gsmStories(mt) {
''')
# K: found across the chapters, not over the whole workbook
e = rep(e, '''      wideMid = ind.length >= Math.max(4, 0.15 * Y.pts.length),
      K = anyAcc
        ? "legit"
        : allDef
          ? "ident"
          : ["trad", "liv", "fear", "expect"].sort(function (a, b) {
              return (HD[b] || 0) - (HD[a] || 0);
            }).filter(HAS)[0] || "order",''', '''      wideMid = ind.length >= Math.max(4, 0.15 * Y.pts.length),
      INVC = gsmInvCands(Y, HD) || [],
      INVH = gsmInvHold(INVC) || [],
      K = INVH[0] || null,''')
e = rep(e, "        protects: K,\n", "        protects: K || \"none\",\n")
e = rep(e, '''    }[K];
    EP.push(
      "Underneath, one thing stays the same. From beginning to end the system protects " +
        INV +
        ". That is not unreasonable. " +''', '''    }[K];
    window.gsmInvInfo = { found: INVC.slice(), held: INVH.slice(), K: K };
    /* v380: when no one thing runs through every chapter, say what each part protects instead */
    var WHO = { start: "at the start", mid: "partway to the goal", goal: "close to the goal" };
    K ||
      EP.push(
        "Underneath, no one thing is protected from beginning to end. Each part of the resistance protects something of its own: " +
          (function (L) {
            return L.length > 1 ? L.slice(0, -1).join("; ") + "; and " + L[L.length - 1] : L[0];
          })(
            CH.map(function (c) {
              return (c.second ? "at the start, a second time" : WHO[c.wh]) + ", " + ((c.d && c.d.obj) || SHORT[c.key]);
            }),
          ) +
          ". So no single answer reaches all of it: each part has to be met where it forms, with what it protects provided another way there.",
      );
    K &&
    EP.push(
      "Underneath, one thing stays the same. From beginning to end the system protects " +
        INV +
        ". That is not unreasonable. " +''')
e = rep(e, '''    EP.push(
      "Change succeeds here not when the resistance is overcome but when what it protects is provided another way: " +
        ({''', '''    EP.push(
      (K ? "Change succeeds here not when the resistance is overcome but when what it protects is provided another way: " : "Change succeeds here not when the resistance is overcome but when what each part protects is provided another way.") +
        (K ? ({''')
e = rep(e, '''          expect: "results people can see and come to expect instead.",
        }[K] || "a new order as predictable as the old one.") +
        (LV.length''', '''          expect: "results people can see and come to expect instead.",
        }[K] || "a new order as predictable as the old one.") : "") +
        (LV.length''')
# AT A GLANCE
e = rep(e, '''      var
        gist =
          "The system isn\\u2019t resisting the change itself. It is protecting " +
          GI +
          "." +
          (FP.length >= 2''', '''      var
        gist = !K
          ? "The system isn\\u2019t resisting the change itself, and it isn\\u2019t protecting one thing throughout." +
            (FP.length >= 2
              ? " As the change advances, what it protects moves from " + (2 === FP.length ? FP.join(" to ") : FP.join(", to ")) + "."
              : " It protects several things at once: " + gsmMeanList(FS) + ".") +
            " Each part gives way only where what it protects is provided another way."
          :
          "The system isn\\u2019t resisting the change itself. It is protecting " +
          GI +
          "." +
          (FP.length >= 2''')

e = rep(e, 't && (t.textContent = "v379");', 't && (t.textContent = "v380");')
open(E, 'w').write(e); print('v380 applied')

"""v354 (Gregory, 1 Dec 2026). Run from the repo root, on top of v353:  python3 tools/patches/v354.py
then rebuild:
  npx esbuild@0.24 gsm-readable.js --minify --outfile=gsm-preview.js
  npx esbuild tools/relief/relief.js --bundle --minify --format=iife --outfile=gsm-relief.js   (three@0.187.0)

1. "is it possible to have the web browser back button move back a page in BCM" / "Both": the browser's Back and
   Forward move through BCM's tabs, the Mapping Context questions, the Mapping Landscape steps and the project
   leader's views; Back also closes a full screen and steps back through a walk (then ends it).
2. "Turn the image text into buttons": "Why this action, in full" and "Evidence" are buttons.
3. "The text ... should be reflective of which strategy I select. Each strategy ... should get its own description,
   that includes an 'Ideal Outcome' conclusion": choosing a way on a card's map rewrites the card's top text for that
   way (first move, the way, what it will take, what to watch for, IDEAL OUTCOME); "All ways" shows THE WAYS, each
   a button, with the comparison that sat under Evidence. The strategy/program reason moves up from "in full"."""
R, G = 'tools/relief/relief.js', 'gsm-readable.js'

NAV = r'''/* v354 (Gregory, 1 Dec 2026: "have the web browser back button move back a page in BCM"; "Both"): Back and Forward
   move through the tabs, the Mapping Context questions, the Mapping Landscape steps and the project leader's views;
   Back also closes a full screen and steps back through a walk. Every entry keeps the page's own address. */
!(function () {
  var H = window.history;
  if (!H || !H.pushState || window.gsmNav) return;
  var S = [],
    PQ = [],
    skip = 0,
    busy = 0,
    tmr = 0,
    live = 0,
    stmr = 0;
  var DV = { glance: 1, people: 1, person: 1 };
  function g(f) {
    try {
      return f ? f() : null;
    } catch (e) {
      return null;
    }
  }
  function snap() {
    var ln = document.getElementById("gsm-lnav"),
      ps = ln && ln.querySelector('select[data-n="person"]'),
      cu = ln && ln.isConnected && ln._cur;
    return {
      tab: g(window.gsmTabGet),
      c: g(window.gsmCStepGet),
      m: g(window.gsmMStepGet),
      /* the leader's dashboard views by name; the project's own tabs ("read") go by the tab */
      ld: cu ? (DV[cu] ? cu : "read") : null,
      lp: "person" === cu && ps ? ps.value : "",
    };
  }
  function same(a, b) {
    return !!a && !!b && a.tab === b.tab && a.c === b.c && a.m === b.m && a.ld === b.ld && a.lp === b.lp;
  }
  function mk(d) {
    var s = {},
      o = H.state;
    if (o && "object" === typeof o && !o.bcm) for (var k in o) s[k] = o[k];
    var n = snap();
    for (var k2 in n) s[k2] = n[k2];
    s.bcm = 1;
    s.d = d;
    s.y = window.pageYOffset;
    return s;
  }
  function put(st, rep) {
    try {
      rep ? H.replaceState(st, "") : H.pushState(st, "");
      return 1;
    } catch (e) {
      return 0;
    }
  }
  function first() {
    live || (H.state && H.state.bcm) || put(mk(0), 1);
    live = 1;
  }
  function add(en) {
    first();
    S.push(en);
    put(mk(S.length)) || S.pop();
  }
  function flush() {
    var q = PQ;
    PQ = [];
    q.forEach(add);
  }
  /* entries closed by hand leave history together, in one step, however many closed at once */
  var pend = 0,
    goT = 0;
  function cut(i) {
    var n = S.length - i;
    if (n <= 0) return;
    S.length = i;
    if (busy) return;
    pend += n;
    goT ||
      (goT = setTimeout(function () {
        var k = pend;
        pend = goT = 0;
        skip++;
        try {
          H.go(-k);
        } catch (e) {
          skip--;
        }
        setTimeout(function () {
          skip && ((skip = 0), flush());
        }, 1500);
      }, 0));
  }
  function push(k, u, x) {
    if (busy) return null;
    var en = { k: k, u: u, x: x };
    skip || pend ? PQ.push(en) : add(en);
    return en;
  }
  function drop(en) {
    var q = PQ.indexOf(en);
    if (q >= 0) return void PQ.splice(q);
    var i = S.indexOf(en);
    i >= 0 && cut(i);
  }
  function dropLast(f) {
    for (var i = S.length - 1; i >= 0; i--) if (f(S[i])) return cut(i);
  }
  function dropWhile(f) {
    var i = S.length;
    while (i > 0 && f(S[i - 1])) i--;
    cut(i);
  }
  /* a tab, question, step or leader's view changed: one new entry per change, however many parts moved together */
  function page() {
    if (tmr) return;
    tmr = setTimeout(function () {
      tmr = 0;
      if (busy) return;
      if (skip || pend) return void page();
      var s = snap();
      if (null == s.tab) return;
      var cur = H.state;
      /* coming back to the leader's dashboard (it reloads the page): open the view this entry was on */
      if (!live && cur && cur.bcm && DV[cur.ld] && DV[s.ld] && (cur.ld !== s.ld || cur.lp !== s.lp)) {
        live = 1;
        busy++;
        try {
          restore(cur);
        } finally {
          busy--;
        }
        return;
      }
      if (!live || !cur || !cur.bcm) return void first();
      if (same(s, cur) || null == cur.tab) return;
      S.length = 0;
      PQ = [];
      /* leading a project, the leader's view is the page: the tab it opens is part of it, not a page of its own */
      put(mk(0), (!!s.ld && !cur.ld) || (DV[s.ld] && s.ld === cur.ld && s.lp === cur.lp));
    }, 0);
  }
  function restore(s) {
    var ln = document.getElementById("gsm-lnav"),
      n = snap();
    if (ln && ln._on && DV[s.ld] && DV[n.ld] && (s.ld !== n.ld || s.lp !== n.lp) && ("person" !== s.ld || s.lp)) {
      try {
        ln._on(s.ld, s.lp || "");
      } catch (e) {}
      n = snap();
    }
    DV[s.ld] ? 0 : null != s.tab && window.gsmTab && s.tab !== n.tab && window.gsmTab(s.tab);
    null != s.c && window.gsmCStep && s.c !== g(window.gsmCStepGet) && window.gsmCStep(s.c);
    null != s.m && window.gsmMStep && s.m !== g(window.gsmMStepGet) && window.gsmMStep(s.m);
    var y = +s.y || 0;
    [0, 120].forEach(function (t) {
      setTimeout(function () {
        window.scrollTo(0, y);
      }, t);
    });
  }
  window.addEventListener("popstate", function (e) {
    if (skip) {
      skip--;
      skip || pend || flush();
      return;
    }
    var s = e.state;
    if (!s || !s.bcm) return;
    var d = s.d || 0;
    busy++;
    try {
      if (d < S.length) {
        while (S.length > d) {
          var x = S.pop();
          try {
            x.u && x.u();
          } catch (er) {}
        }
      } else restore(s);
    } finally {
      busy--;
    }
  });
  /* where each page was scrolled, so Back lands there */
  window.addEventListener(
    "scroll",
    function () {
      clearTimeout(stmr);
      stmr = setTimeout(function () {
        var c = H.state;
        if (!busy && !skip && c && c.bcm && !(c.d > 0) && Math.abs((c.y || 0) - window.pageYOffset) > 4) {
          var o = {};
          for (var k in c) o[k] = c[k];
          o.y = window.pageYOffset;
          put(o, 1);
        }
      }, 450);
    },
    { passive: !0 },
  );
  /* any "Full screen" button that opens something: Back closes it */
  var FS = /^full screen$/i,
    tx = function (b) {
      return (b.textContent || "").replace(/\s+/g, " ").trim();
    };
  function fsCheck(b) {
    if (!b._gsmFs) return;
    b._gsmFs = 0;
    if (FS.test(tx(b))) return;
    var en = push("fs", function () {
      FS.test(tx(b)) || b.click();
    });
    if (!en || !window.MutationObserver) return;
    var mo = new MutationObserver(function () {
      FS.test(tx(b)) && (mo.disconnect(), drop(en));
    });
    mo.observe(b, { childList: !0, characterData: !0, subtree: !0 });
  }
  document.addEventListener(
    "click",
    function (ev) {
      var b = ev.target && ev.target.closest && ev.target.closest("button");
      if (!b || busy || !FS.test(tx(b)) || !b.closest("#gsm,#gsm-lead,#gsm-mount")) return;
      b._gsmFs = 1;
      setTimeout(function () {
        fsCheck(b);
      }, 0);
    },
    !0,
  );
  /* once the button's own handler has run, in the same moment, so what opens next stacks above it */
  window.addEventListener("click", function (ev) {
    var b = ev.target && ev.target.closest && ev.target.closest("button");
    b && b._gsmFs && fsCheck(b);
  });
  window.gsmNav = {
    page: page,
    push: push,
    drop: drop,
    dropLast: dropLast,
    dropWhile: dropWhile,
    busy: function () {
      return busy > 0;
    },
    open: function () {
      return S.map(function (x) {
        return x.k;
      });
    },
  };
})();
!(function () {
  var FONT = "https://fonts.googleapis.com/css2?family=Questrial&display=swap",'''

WAYSTRIP = r'''    /* v354 (Gregory, 1 Dec 2026: "The text ... should be reflective of which strategy I select. Each strategy ...
       should get its own description, that includes an 'Ideal Outcome' conclusion"): the card's top text follows the
       way chosen on the map. A way gets its own first move, what the way is, what it will take, what to watch for on
       it, and IDEAL OUTCOME; "All ways" shows THE WAYS, each a button, with how they compare. */
    var WSK = null,
      WEN = ["aggression", "acceptance", "distrust", "indifference", "defiance"];
    function wayShort(R) {
      return "land" === R.kind
        ? "the way the landscape points"
        : "firm" === R.kind
          ? "firm ground only"
          : "sup" === R.kind
            ? "from the support"
            : "through its notes";
    }
    function wayStrip(k) {
      var card = host.closest && host.closest(".coa"),
        sp = card && card.querySelector(".tastrip");
      if (!sp || !ROUTES.length || null == COURSE || !CARDS[COURSE]) return;
      var cd = CARDS[COURSE];
      1 === ROUTES.length && (k = ROUTES[0].key);
      var R = k
          ? ROUTES.filter(function (r) {
              return r.key === k;
            })[0]
          : null,
        sig = (R ? R.key : "-") + ROUTES.length;
      if (sig === WSK && sp.querySelector(".taw")) return;
      WSK = sig;
      [].slice.call(sp.querySelectorAll(".taw")).forEach(function (e) {
        e.parentNode && e.parentNode.removeChild(e);
      });
      var q = function (s) {
          return sp.querySelector(":scope > " + s);
        },
        fm = q(".tafmr"),
        wy = q(".tawy"),
        cs = q(".tacost"),
        wt = q(".tawatch"),
        gr = q(".tagoalr"),
        esc = function (t) {
          return String(null == t ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
        },
        E = function (key) {
          var n = noteById(NP + key);
          return n && null != n.e ? n.e : null;
        },
        ids = function (a, m) {
          a = a.map(function (x) {
            return NP + x;
          });
          m = m || 4;
          return a.length > m ? a.slice(0, m - 1).join(", ") + ", and " + (a.length - m + 1) + " more" : list(a);
        },
        semi = function (a) {
          return a.length < 3 ? a.join(" and ") : a.slice(0, -1).join("; ") + "; and " + a[a.length - 1];
        },
        byEmo = function (a) {
          var gp = {};
          a.forEach(function (x) {
            var e = E(x);
            null != e && (gp[e] = gp[e] || []).push(x);
          });
          return [2, 0, 4, 3, 1]
            .filter(function (e) {
              return gp[e];
            })
            .map(function (e) {
              return "the " + WEN[e] + " at " + ids(gp[e], 3);
            });
        },
        chip = function (R2) {
          var c = "B" === R2.key ? "#fff" : (RCOL && RCOL[R2.key]) || "#111";
          return (
            '<span class="tawk" style="background:' + c + ";color:" + ("B" === R2.key ? "#111" : "#fff") + '">' + R2.key + "</span>"
          );
        },
        add = function (cls, lab, html, before) {
          var d = document.createElement("div");
          d.className = "taw" + (cls ? " " + cls : "");
          d.innerHTML = (lab ? '<span class="tsl">' + lab + "</span> " : "") + html;
          sp.insertBefore(d, void 0 === before ? gr || null : before);
          return d;
        },
        goal = String(("undefined" !== typeof GOALTEXT && GOALTEXT) || (window.gsmData && window.gsmData().goal) || "")
          .replace(/\s+/g, " ")
          .trim()
          .replace(/[.\s]+$/, "");
      goal.length > 170 && (goal = goal.slice(0, 160).replace(/\s+\S*$/, "") + "…");
      goal = goal.replace(/^To /, "to ");
      /* one way only: the card's own first move and cost stay, and the way adds to them */
      var one = 1 === ROUTES.length;
      fm && (fm.style.display = R && !one ? "none" : "");
      /* the map's own rough count ("switches between helping and hindering…") gives way to this way's reading */
      var csMap = cs && /switches between helping and hindering/.test(cs.textContent);
      cs && (cs.style.display = R && (!one || csMap) ? "none" : "");
      sp._tawOn ||
        ((sp._tawOn = 1),
        sp.addEventListener("click", function (ev) {
          var b = ev.target.closest && ev.target.closest("[data-tawk]");
          if (!b) return;
          var want = b.getAttribute("data-tawk"),
            bar = card.querySelector(".gtrb");
          bar &&
            [].slice.call(bar.querySelectorAll("button")).some(function (x) {
              var t = x.textContent.trim();
              return (want ? 0 === t.indexOf(want + ":") : /^All ways$/.test(t)) && (x.click(), !0);
            });
        }));
      if (!R) {
        /* All ways: each way as a button, and how they compare (this sat under Evidence) */
        var cmp = "";
        try {
          courseReadings(COURSE).forEach(function (r) {
            !r.k && /^Comparing/.test(r.title) && (cmp = r.text.replace(/^Sketched side by side: /, ""));
          });
        } catch (e) {}
        cmp && (cmp = cmp.charAt(0).toUpperCase() + cmp.slice(1));
        add(
          "tawall",
          "THE WAYS",
          ROUTES.map(function (R2) {
            return '<button type="button" class="tawpick" data-tawk="' + R2.key + '">' + chip(R2) + " " + esc(wayShort(R2)) + "</button>";
          }).join("") +
            '<div class="tawcmp">' +
            esc((cmp ? cmp + " " : "") + "Choose a way to read its first move, what it will take, and its ideal outcome.") +
            "</div>",
          wt ? wt.nextSibling : gr,
        );
        return;
      }
      var st = R.st,
        o = R.ord || [],
        prog = "PROGRAM" === cd.mode,
        cardN = (cd.ids || []).map(noteById).filter(Boolean),
        skipped = cardN
          .filter(function (n) {
            var mk = String(n.k);
            return (
              hAt(n.x, n.y) < -0.1 &&
              !o.concat(st.hard || [], st.ind || [], st.acc || []).some(function (x) {
                return String(x) === mk;
              })
            );
          })
          .map(function (n) {
            return n.k;
          });
      /* which way this is */
      ROUTES.length > 1 &&
        add(
          "tawh",
          "",
          chip(R) +
            ' <b>Way ' + R.key + ":</b> " + esc(wayShort(R)) +
            ' <button type="button" class="tawback" data-tawk="">All ways</button>',
          sp.firstChild,
        );
      /* FIRST MOVE, on this way */
      var f = o[0],
        fe = null != f ? E(f) : null,
        mv;
      if ("sup" === R.kind && o.length) mv = "Start with the support at " + ids(o, 3) + ": the people already behind it carry the first step.";
      else if (null == f) mv = "Start where the way leaves the present, and keep to the line drawn on the map.";
      else if (1 === fe) mv = "Start with the people at " + NP + f + ", where the acceptance already is, and carry the work out from there.";
      else if (3 === fe) mv = "Start at " + NP + f + ", in the indifference: win it over before it tips the other way.";
      else if (null != fe) mv = "Start at " + NP + f + ", in the " + WEN[fe] + ": bring something people can do, not an argument.";
      else mv = "Start at " + NP + f + ".";
      "sup" !== R.kind && o.length > 1 && (mv += " Then " + ids(o.slice(1), 4) + (o.length > 2 ? ", in that order." : "."));
      one || add("tafmr", "FIRST MOVE", esc(mv), wy || gr);
      /* what the way is, and what it meets */
      var why =
          "land" === R.kind
            ? "It follows the landscape: the low ground first" +
              (o.length > 1 ? ", nearest the ridge first and defiance last" : "") +
              (null != R.rg ? ", then over the ridge of indifference at " + NP + R.rg : ", then straight up over bare rock, with no ridge of indifference to cross on") +
              (null != R.tg ? ", up to the acceptance at " + NP + R.tg : "") +
              ". Below the ridge, bring behaviors first; from the ridge up, emotions first (Vigneaux, 2026)."
            : "firm" === R.kind
              ? "It goes only through this card's notes that sit on raised ground (" + ids(o, 4) + "), the firmest footing this card has."
              : "sup" === R.kind
                ? "It starts from the support this card already has, then takes the firmest ground to the goal."
                : "It runs through this card's own notes in the shortest order.",
        met = byEmo((st.hard || []).concat(st.ind || [], st.acc || []));
      add("", "THE WAY", esc(why + (met.length ? " Along it: " + semi(met) + "." : "")), wy ? wy.nextSibling : gr);
      /* what it will take, on this way */
      var tk = describeRoute(st).replace(/ It passes through [^.]*\./, "");
      if (ROUTES.length > 1) {
        var srt = ROUTES.slice().sort(function (a, b) {
            return a.st.effort - b.st.effort;
          }),
          at = srt.indexOf(R);
        tk +=
          0 === at
            ? " The least effort of the " + ROUTES.length + " ways."
            : at === srt.length - 1
              ? " The most effort of the " + ROUTES.length + " ways."
              : " More effort than way " + srt[at - 1].key + ", less than way " + srt[at + 1].key + ".";
      }
      var rk = (st.rocks || []).filter(function (r) {
        return null != r.a && null != r.b && r.a !== r.b;
      });
      rk.length &&
        (tk +=
          " It climbs bare rock " +
          (1 === rk.length ? "once" : rk.length + " times") +
          ", where the " + WEN[rk[0].ea] + " at " + NP + rk[0].a + " meets the " + WEN[rk[0].eb] + " at " + NP + rk[0].b +
          " with no ridge between them: a big move takes energy either way.");
      if (one && cs && !csMap) {
        var sk = document.createElement("span");
        sk.className = "taw";
        sk.textContent = " " + tk;
        cs.appendChild(sk);
      } else add("", "WHAT IT WILL TAKE", esc(tk), cs || wt || gr);
      /* what to watch for on this way */
      var w = [];
      (st.pits || []).length &&
        w.push("It passes through " + (1 === st.pits.length ? "a place" : st.pits.length + " places") + " where it is easy to get stuck.");
      (st.boom || []).length &&
        w.push("Where it first enters the low ground (" + ids(st.boom, 3) + "), expect resistance: that is where it can stall.");
      skipped.length &&
        w.push(
          "It goes around " + ids(skipped, 3) + (1 === skipped.length ? ", which stays as it is and may need a way of its own." : ", which stay as they are and may need a way of their own."),
        );
      if (w.length)
        if (wt) {
          var sx = document.createElement("span");
          sx.className = "taw";
          sx.textContent = (one ? " On this way: " : " On way " + R.key + ": ") + w.join(" ");
          wt.appendChild(sx);
        } else add("", "WHAT TO WATCH FOR", esc(w.join(" ")), gr);
      /* IDEAL OUTCOME: where this way ends if it works */
      var hard = byEmo(st.hard || []),
        left = byEmo(
          cardN
            .filter(function (n) {
              return (0 === n.e || 2 === n.e || 4 === n.e) && (st.hard || []).indexOf(n.k) < 0 && (st.hard || []).indexOf(+n.k) < 0;
            })
            .map(function (n) {
              return n.k;
            }),
        ),
        acc = (st.acc || []).length ? "the acceptance at " + ids(st.acc, 3) : null != R.tg ? "the acceptance at " + NP + R.tg : "acceptance",
        io;
      if (hard.length)
        io =
          "what pulls against the goal here (" + semi(hard) + ") comes up" +
          ((st.ind || []).length ? " through the indifference at " + ids(st.ind, 3) : "") +
          " to " + acc;
      else if ((st.acc || []).length)
        io = acc + " carries the work" + ((st.ind || []).length ? ", the indifference at " + ids(st.ind, 3) + " is won over on the way" : "");
      else if ((st.ind || []).length) io = "the indifference at " + ids(st.ind, 3) + " is won over before it tips the other way";
      else io = "the work keeps to this line from the present to the goal";
      left.length && (io += ", while the rest (" + semi(left) + ") is left no worse than it is");
      io =
        (prog ? "If it runs to completion, " : "If way " + R.key + " works, ") +
        io +
        ", and the goal is reached" +
        (st.raised >= 0.5 ? " on ground that holds" : "") +
        (goal ? ": " + goal : "") +
        (/\u2026$/.test(goal) ? "" : ".");
      prog && (io += " Decide now what finished looks like, and who says so.");
      add("taideal", "IDEAL OUTCOME", esc(io), gr);
    }
    function wayMoves(k) {'''

EDITS = [
 # ---- 1. browser history ----
 (G, "    if (had !== has || (has && location.hash.indexOf(window.gsmJoin.pid + \".\" + window.gsmJoin.key) < 0) || (!has && rhad !== rhas)) location.reload();",
     "    /* v354: Back out of a project's reading copy returns to the leader's view that entry was on */\n    if (rhad && !rhas && !has)\n      try {\n        var hs = history.state;\n        hs && hs.bcm && /^(glance|people|person)$/.test(hs.ld) && window.gsmRead.pid &&\n          localStorage.setItem(\"groundsmith-web-leadgo\", JSON.stringify(\"glance\" === hs.ld ? { pid: window.gsmRead.pid, tab: \"glance\" } : \"person\" === hs.ld && hs.lp ? { pid: window.gsmRead.pid, tab: \"people\", who: hs.lp } : { pid: window.gsmRead.pid, tab: \"people\" }));\n      } catch (e) {}\n    if (had !== has || (has && location.hash.indexOf(window.gsmJoin.pid + \".\" + window.gsmJoin.key) < 0) || (!has && rhad !== rhas)) location.reload();"),
 (G, "!(function () {\n  var FONT = \"https://fonts.googleapis.com/css2?family=Questrial&display=swap\",", NAV),
 (G, "          (window.gsmTab = function (t, e) {\n            t !== r && A(t, e);\n          }));",
     "          (window.gsmTab = function (t, e) {\n            t !== r && A(t, e);\n          }),\n          (window.gsmTabGet = function () {\n            return r;\n          }));"),
 (G, "        1 === i && window.gsmPlaceShow && setTimeout(window.gsmPlaceShow, 0);\n      }",
     "        1 === i && window.gsmPlaceShow && setTimeout(window.gsmPlaceShow, 0);\n        window.gsmNav && window.gsmNav.page();\n      }"),
 (G, "                      : \"Next: Mapping Landscape →\"));\n            }\n            function w() {",
     "                      : \"Next: Mapping Landscape →\"),\n                window.gsmNav && window.gsmNav.page());\n            }\n            function w() {"),
 (G, "                1 === e && window.gsmPlaceShow && setTimeout(window.gsmPlaceShow, 0));\n            }",
     "                1 === e && window.gsmPlaceShow && setTimeout(window.gsmPlaceShow, 0),\n                window.gsmNav && window.gsmNav.page());\n            }"),
 (G, "              (window.gsmCStep = function (e) {\n                ((t = Math.max(0, Math.min(7, e))), y());\n              }),",
     "              (window.gsmCStep = function (e) {\n                ((t = Math.max(0, Math.min(7, e))), y());\n              }),\n              (window.gsmCStepGet = function () {\n                return t;\n              }),\n              (window.gsmMStepGet = function () {\n                return e;\n              }),"),
 (G, "        b && el._on && el._on(b.getAttribute(\"data-n\"), \"\");\n      });",
     "        b && el._on && (el._on(b.getAttribute(\"data-n\"), \"\"), window.gsmNav && window.gsmNav.page());\n      });"),
 (G, "        t && t.getAttribute(\"data-n\") === \"person\" && t.value && el._on && el._on(\"person\", t.value);",
     "        t && t.getAttribute(\"data-n\") === \"person\" && t.value && el._on && (el._on(\"person\", t.value), window.gsmNav && window.gsmNav.page());"),
 (G, "    el._on = cfg.on;\n    var cur = cfg.cur,", "    el._on = cfg.on;\n    el._cur = cfg.cur;\n    window.gsmNav && window.gsmNav.page();\n    var cur = cfg.cur,"),
 (R, "  function walkShow(i) { const Wk = WALK; if (!Wk) return; const n = Wk.st.length; i = Math.max(1, Math.min(n - 1, i)); Wk.i = i; walkClear();",
     "  /* v354 (Gregory, 1 Dec 2026): the browser's Back steps back through a walk, then ends it */\n  let navI = 0;\n  function navWalk(i) { const N = window.gsmNav; if (!N) return; const from = navI; navI = i; if (N.busy() || i === from) return; if (!from && i) N.push('walk', () => walkEnd(), { h: host }); else if (!i) N.dropLast(x => x.k === 'walk' && x.x && x.x.h === host); else if (i > from) N.push('walkstep', () => walkShow(from), { h: host, f: from }); else N.dropWhile(x => x.k === 'walkstep' && x.x && x.x.h === host && x.x.f >= i); }\n  function walkShow(i) { const Wk = WALK; if (!Wk) return; const n = Wk.st.length; i = Math.max(1, Math.min(n - 1, i)); Wk.i = i; navWalk(i); walkClear();"),
 (R, "  function walkEnd() { if (!WALK) return; WALK = null; walkClear();",
     "  function walkEnd() { if (!WALK) return; WALK = null; navWalk(0); walkClear();"),
 # ---- 2. buttons ----
 (G, "#gsm .tawhy>summary,#gsm .taev>summary{cursor:pointer;font-size:12.5px;letter-spacing:.1em;text-decoration:underline;margin:6px 0}#gsm .tawhy[open]{border-left:1px solid #ddd;padding-left:10px}#gsm .taev{font-size:13px;color:#666}#gsm .taev>summary{color:#666}",
     "#gsm .tawhy>summary,#gsm .taev>summary{display:inline-flex;align-items:center;gap:7px;cursor:pointer;font-size:13.5px;letter-spacing:.03em;text-decoration:none;list-style:none;border:1.5px solid #222;border-radius:18px;padding:5px 14px 5px 11px;margin:8px 0 4px;background:#fff;color:#111}#gsm .tawhy>summary::-webkit-details-marker,#gsm .taev>summary::-webkit-details-marker{display:none}#gsm .tawhy>summary:after,#gsm .taev>summary:after{content:none!important}#gsm .tawhy>summary:before,#gsm .taev>summary:before{content:'+';font-weight:700;width:10px;text-align:center}#gsm .tawhy[open]>summary:before,#gsm .taev[open]>summary:before{content:'\\\\2212'}#gsm .tawhy>summary:hover,#gsm .taev>summary:hover{background:#f1efe9}#gsm .tawhy:not([open]),#gsm .taev:not([open]){display:inline-block;margin-right:8px}#gsm .tawhy[open]{border-left:1px solid #ddd;padding-left:10px}#gsm .taev{font-size:13px;color:#666}#gsm .taev>summary{color:#111}"
     "#gsm .tastrip .tawh{display:flex;align-items:center;flex-wrap:wrap;gap:6px 8px;font-size:15px;margin:0 0 6px}#gsm .tawk{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:50%;border:2px solid #111;font:700 12px Questrial,Helvetica,Arial,sans-serif;flex:none}#gsm .tawback,#gsm .tawpick{display:inline-flex;align-items:center;gap:7px;font:13.5px Questrial,Helvetica,Arial,sans-serif;color:#111;background:#fff;border:1.5px solid #222;border-radius:18px;padding:4px 13px 4px 5px;cursor:pointer;margin:4px 8px 4px 0}#gsm .tawback{padding:4px 13px;margin:0 0 0 auto}#gsm .tawback:hover,#gsm .tawpick:hover{background:#f1efe9}#gsm .tawcmp{font-size:14px;color:#444;margin:4px 0 2px}#gsm .tastrip .taideal{border-top:1px solid #ddd;padding-top:6px;margin-top:8px}#gsm .tastrip .coacall{background:none;border-left:0;padding:0;margin:3px 0;font-size:15px;color:#333}"),
 # ---- 3. the card's top text follows the way ----
 (G, "    why && (h += '<div><span class=\"tsl\">WHY THIS HELPS THE GOAL</span> ' + Gt(why) + \"</div>\");\n    cost && (h += '<div><span class=\"tsl\">WHAT IT WILL TAKE</span> '",
     "    why && (h += '<div class=\"tawy\"><span class=\"tsl\">WHY THIS HELPS THE GOAL</span> ' + Gt(why) + \"</div>\");\n    cost && (h += '<div class=\"tacost\"><span class=\"tsl\">WHAT IT WILL TAKE</span> '"),
 (G, "      ? (h += '<div><span class=\"tsl\">WHAT TO WATCH FOR</span> ' + c._tsp.join(\" \") + \"</div>\")",
     "      ? (h += '<div class=\"tawatch\"><span class=\"tsl\">WHAT TO WATCH FOR</span> ' + c._tsp.join(\" \") + \"</div>\")"),
 (G, "        (h += '<div><span class=\"tsl\">WHAT STILL STANDS IN THE WAY</span> ' + gsmStnLabels(ts) + \"</div>\");",
     "        (h += '<div class=\"tawatch\"><span class=\"tsl\">WHAT STILL STANDS IN THE WAY</span> ' + gsmStnLabels(ts) + \"</div>\");"),
 (G, "    bd.insertBefore(sp, bd.firstChild);\n    var at0 = h ? sp : (sp.parentNode.removeChild(sp), null);",
     "    bd.insertBefore(sp, bd.firstChild);\n    /* v354: why it is a strategy or a program (with its switch) moves up from \"in full\", under WHY THIS HELPS THE GOAL */\n    var cc = h && w.querySelector(\":scope > .coacall\"),\n      wyd = sp.querySelector(\":scope > .tawy\");\n    cc && sp.insertBefore(cc, wyd ? wyd.nextSibling : sp.querySelector(\":scope > .tagoalr\"));\n    var at0 = h ? sp : (sp.parentNode.removeChild(sp), null);"),
 (G, "    function wayMoves(k) {", WAYSTRIP),
 (G, "    function render(st) {\n      CARDH && wayMoves(ROUTESEL);",
     "    function render(st) {\n      CARDH && wayMoves(ROUTESEL);\n      if (CARDH)\n        try {\n          wayStrip(ROUTESEL);\n        } catch (e) {}"),
 (G, "      var aName = \"Its way through its notes\";",
     "      var aName = \"Its way through its notes\",\n        aKind = \"own\",\n        aOrd = shortOrder(ns, [START.x, START.y], [GOAL.x, GOAL.y]).map(function (n) {\n          return n.k;\n        }),\n        aRg = null,\n        aTg = null;"),
 (G, "            (tgN ? \", up to acceptance at N\" + tgN.k : \"\");\n        }\n      }\n      ROUTES.push({ key: \"A\", name: aName, pts: own, st: routeStats(own), dash: [] });",
     "            (tgN ? \", up to acceptance at N\" + tgN.k : \"\");\n          aKind = \"land\";\n          aOrd = lowNs.map(function (n) {\n            return n.k;\n          });\n          aRg = rgN ? rgN.k : null;\n          aTg = tgN ? tgN.k : null;\n        }\n      }\n      ROUTES.push({ key: \"A\", name: aName, pts: own, st: routeStats(own), dash: [], kind: aKind, ord: aOrd, rg: aRg, tg: aTg });"),
 (G, "        if (firmNs.length) {\n          var fb = legs(\n            [[START.x, START.y]]\n              .concat(\n                shortOrder(firmNs, [START.x, START.y], [GOAL.x, GOAL.y]).map(function (n) {\n                  return [n.x, n.y];\n                }),\n              )",
     "        if (firmNs.length) {\n          var fOrd = shortOrder(firmNs, [START.x, START.y], [GOAL.x, GOAL.y]);\n          var fb = legs(\n            [[START.x, START.y]]\n              .concat(\n                fOrd.map(function (n) {\n                  return [n.x, n.y];\n                }),\n              )"),
 (G, "            pts: fb,\n            st: routeStats(fb),\n            dash: [7, 4],\n          });",
     "            pts: fb,\n            st: routeStats(fb),\n            dash: [7, 4],\n            kind: \"firm\",\n            ord: fOrd.map(function (n) {\n              return n.k;\n            }),\n          });"),
 (G, "            pts: r3,\n            st: routeStats(r3),\n            dash: [2, 4],\n          });",
     "            pts: r3,\n            st: routeStats(r3),\n            dash: [2, 4],\n            kind: \"sup\",\n            ord: sup.map(function (n) {\n              return n.k;\n            }),\n          });"),
 (G, "              (/firm ground/.test(R.name)\n                ? \"firm ground only\"",
     "              (/^The way the landscape points/.test(R.name)\n                ? \"the way the landscape points\"\n                : /firm ground/.test(R.name)\n                ? \"firm ground only\""),
]
src = {}
for f, a, b in EDITS:
    s = src.setdefault(f, open(f).read())
    assert s.count(a) == 1, (f, s.count(a), a[:90])
    src[f] = s.replace(a, b)
for f, s in src.items(): open(f, 'w').write(s)
print('v354 applied')

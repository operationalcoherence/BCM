"""v460: Export as PDF carries everything (Gregory, 15 Dec 2026: "ensure the export -> PDF function captures everything").
Run from the repo root on v459's gsm-readable.js."""
F = 'gsm-readable.js'
s = open(F, encoding='utf-8').read()
def rep(a, b, n=1):
    global s
    c = s.count(a)
    assert c == n, (c, a[:120])
    s = s.replace(a, b)

rep('t && (t.textContent = "v459");', 't && (t.textContent = "v460");')

# ---- 1. the whole workbook, for the report
rep('''  function Q() {
    return C.a.map(function (t, e) {
      return q(e);
    });
  }
''', '''  /* v460: the workbook as the person wrote it, for the PDF. gsmData above is the engine's copy: it has no name, no
     place, and no source, voice, or link on a note, so the report lost all of them. */
  window.gsmPdfData = function () {
    var S = function (t) { return String(null == t ? "" : t).trim(); },
      V = v(!1),
      K = y(),
      both = C.m.length && C.p.m.length,
      day = function (t) { return S(t).slice(0, 10); },
      rows = function (A, pl) {
        return (A || []).map(function (r, i) {
          if (!r) return null;
          return {
            id: p(pl, i), place: pl, q: r[0], e: null === r[5] || "" === r[5] ? null : r[5], t: S(r[3]),
            src: null != r[6] && l[r[6]] ? l[r[6]] : "", vo: u(r), by: (C.others || []).length ? S(r[9]) : "",
            at: pl && isFinite(+r[1]) && isFinite(+r[2]) ? (r[4] && r[4].length > 2 ? "area around " : "") + (+r[1]).toFixed(5) + ", " + (+r[2]).toFixed(5) : "",
            links: r[8] ? K.filter(function (k) { return k.f === r[8]; }).map(function (k) { return f[k.r] + " " + w(k.t, V) + (S(k.w) ? " (“" + S(k.w) + "”)" : ""); }) : [],
            holds: r[8] ? S((C.asks || {})["cons|" + r[8]]) : "",
            check: !!(r[8] && C.remap && C.remap[r[8]]),
          };
        }).filter(Boolean);
      },
      nm = function (k) { return S(S(k).split("|").slice(1).join("|") || k); };
    return {
      goal: S(C.goal), who: S(C.who), loc: S((C.p && (C.p.name || (C.p.loc && C.p.loc.name))) || ""), hasLoc: !!(C.p && C.p.loc), hasLine: C.m.length > 0, both: !!both,
      a: (C.a || []).map(S),
      others: (C.others || []).map(function (o) { return { name: S(o.name) || "Another person", goal: S(o.goal), a: (o.a || []).map(S) }; }),
      notes: rows(C.m, !1).concat(rows(C.p.m, !0)),
      glinks: K.filter(function (k) { return "GOAL" === k.f || /^Q\\./.test(k.f); }).map(function (k) { var a = w(k.f, V); return a.charAt(0).toUpperCase() + a.slice(1) + " " + f[k.r] + " " + w(k.t, V) + "."; }),
      dec: Object.keys(C.decisions || {}).map(function (k) { var d = C.decisions[k] || {}; return { card: nm(k), d: null == d.d ? "" : ["Keep", "Change", "Drop"][d.d] || "", w: S(d.w) }; }).filter(function (d) { return d.d || d.w; }),
      acts: (Array.isArray(C.acts) ? C.acts : []).filter(Boolean).map(function (a) {
        return { card: nm(a.k), at: day(a.t), by: S(a.w), x: S(a.x), l: a.l || [], c: (a.c || []).map(function (c) { return S(c.lab) + ": “" + S(c.x) + "”"; }) };
      }),
    };
  };
  function Q() {
    return C.a.map(function (t, e) {
      return q(e);
    });
  }
''')

# ---- 2. the rest of each card goes onto its row
rep('''      title: o(".taact"), ctx: o(".tactx b"),''', '''      /* v460: the whole context line, and the rest of the card: why it was suggested, where its reading splits, its evidence */
      title: o(".taact"), ctx: o(".tactx"), ideal: o(".taideal"), forag: o(".tawhy > .why"), cmp: o(".tawcmp"), quote: o(".taev > .q, .taev .coafold > .q, .bd > .q"),
      secs: [].map.call(c.querySelectorAll(".tawhy .csec, .taev .csec"), function (x) { return x.outerHTML; }),''')
rep('''(n.length > 3 ? '<div class="csmore">and ' + (n.length - 3) + " more</div>" : "") +''',
    '''(n.length > 3 ? '<div class="csmore" data-rest="' + Gt(n.slice(3).map(function (t) { return t.id; }).join(", ")) + '">and ' + (n.length - 3) + " more</div>" : "") +''')

# ---- 3. the walk's words, for the report
rep('''              host._rel = window.gsmRelief.mount(box, DD);
''', '''              host._rel = window.gsmRelief.mount(box, DD);
              /* v460: the walk in writing, for the PDF: the same stops and LOOKING AHEAD the console shows */
              if (CARDH) {
                host._walkText = function (k) {
                  var o = { stops: [], ahead: [] };
                  if (!host._rel) return o;
                  CWK.S = null;
                  host._rel.setWay(k);
                  host._rel.walk(k);
                  try {
                    if (!host._rel.walking() || !CWK.S) return o;
                    CWK.S.forEach(function (I) {
                      var r = I && cwStop(I);
                      r && o.stops.push({ cl: !!I.cl, nt: (I.nt || []).map(function (q) { return q.id; }), name: I.goal ? "The goal" : String(I.name || ""), html: r.story });
                    });
                    var c = cwAhead(0, !0),
                      n = c && c.names ? c.names.length : 1;
                    for (var i = 0; i < n; i++) {
                      var a = cwAhead(i, "text");
                      a && o.ahead.push({ lab: a.label || "", html: a.story, side: a.side || "" });
                    }
                  } finally {
                    host._rel.walkEnd();
                    host._rel.setWay(ROUTESEL);
                  }
                  return o;
                };
              }
''')

rep("""        CARDH && window.WebGLRenderingContext && setTimeout(cwLine, 1200);
""", """        CARDH && window.WebGLRenderingContext && setTimeout(cwLine, 1200);
        CARDH && (host._ways = function () { return ROUTES.map(function (R) { return { key: R.key, name: wayShort(R) }; }); }); /* v460 */
""")

# a map the report is reading stays up until the report is done with it
rep("""      function park() {
        if (!host._rel) return;
""", """      host._go = go;
      host._park = park;
      function park() {
        if (!host._rel || host === window.gsmPdfHold) return; /* v460 */
""")
# the place map in the report shows every note: the saved view can be somewhere else entirely
rep("""            setTimeout(
              function () {
                window.gsmPlacePNG(function (t, r, i) {
                  (o && ((C.view = n), T()), e(t, r, i));
                });
              },
              o ? 400 : 0,
            );
          })();""", """            setTimeout(
              function () {
                /* v460 */
                var B = C.p.m.filter(function (x) { return x && isFinite(+x[1]) && isFinite(+x[2]); }).map(function (x) { return [+x[1], +x[2]]; }),
                  keep = null,
                  shot = function () {
                    window.gsmPlacePNG(function (t, r, i) {
                      keep && f.setView(keep[0], keep[1], { animate: !1 });
                      (o && ((C.view = n), T()), e(t, r, i));
                    });
                  };
                if (f && B.length) f.invalidateSize({ animate: !1 });
                if (f && B.length && B.some(function (x) { return !f.getBounds().contains(x); })) {
                  keep = [f.getCenter(), f.getZoom()];
                  f.fitBounds(B, { animate: !1, padding: [50, 50], maxZoom: 18 });
                  var r2 = Date.now();
                  return void setTimeout(function w() {
                    if (t.querySelectorAll(".leaflet-tile-pane img:not(.leaflet-tile-loaded)").length > 0 && Date.now() - r2 < 7e3) return setTimeout(w, 250);
                    shot();
                  }, 400);
                }
                shot();
              },
              o ? 400 : 0,
            );
          })();""")

# ---- 4. the report: reading
i0 = s.index('/* v362 (Gregory, 4 Dec 2026: "the export PDF is horrendous')
head, R = s[:i0], s[i0:]
def r2(a, b, n=1):
    global R
    c = R.count(a)
    assert c == n, (c, a[:140])
    R = R.replace(a, b)

r2('''      .replace(/[^\\x00-\\xff]/g, function (c) {
        return CP.indexOf(c) >= 0 ? c : "";
      })''', '''      .replace(/[^\\x00-\\xff]/g, function (c) {
        if (CP.indexOf(c) >= 0) return c;
        /* v460: a letter the PDF's fonts lack keeps its plain form (a for ā); what has none is counted, and said so */
        var p = { "ł": "l", "Ł": "L", "ı": "i", "đ": "d", "Đ": "D", "′": "'", "″": '"', "✓": "", "✕": "x", "≥": ">=", "≤": "<=" }[c];
        if (null == p) p = c.normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").replace(/[^\\x00-\\xff]/g, "");
        !p && /[^\\u0300-\\u036f\\u200b-\\u200f\\ufe0f\\u2190-\\u21ff✓]/.test(c) && LOST++;
        return p;
      })''')
r2('  function clean(t) {\n', '  var LOST = 0,\n    MISSED = 0;\n  function clean(t) {\n')
r2('''  function paras(el) {''', '''  /* v460: everything in a block, folds included, without the controls */
  function full(el, drop) {
    if (!el) return "";
    var c = el.cloneNode(true);
    c.querySelectorAll("button,input,textarea,select,label.ccq,.consq,script,style,svg,summary,span.more,.stn" + (drop ? "," + drop : "")).forEach(function (x) {
      x.parentNode && x.parentNode.removeChild(x);
    });
    c.querySelectorAll("p,div,li,br").forEach(function (x) {
      x.insertAdjacentText("beforebegin", " ");
    });
    c.querySelectorAll(".tsk").forEach(function (x) { x.textContent = x.textContent.trim().replace(/[:.]$/, "") + ":"; });
    c.querySelectorAll(".srnb").forEach(function (x) { x.textContent = "(" + x.textContent.trim() + ")"; });
    c.querySelectorAll(".wne").forEach(function (x) { x.insertAdjacentText("beforebegin", " "); });
    return clean(c.textContent.replace(/\\s+/g, " ")).replace(/\\bnote (\\d+)\\b/g, "N$1").replace(/^[·\\s]+/, "");
  }
  function blocks(el) {
    var Q = "p,li,.need > div,.rule > div,.dr";
    var a = [].slice.call(el.querySelectorAll(Q)).filter(function (x) { return !x.querySelector(Q); });
    var o = (a.length ? a : [el]).map(function (x) { return full(x); }).filter(Boolean);
    return o.filter(function (t, i) { return o.indexOf(t) === i; });
  }
  /* the numbers of the notes an element points to, once each, in order */
  function refs(el) {
    var o = [];
    el && el.querySelectorAll("a.ref").forEach(function (a) {
      var t = clean(a.textContent);
      /^[NP]\\d/.test(t) && o.indexOf(t) < 0 && o.push(t);
    });
    return o;
  }
  /* one fold of a card: its label and its words; notes by number, since the appendix has each in full */
  function sect(h) {
    var e = hd0(h),
      x = e.firstElementChild;
    if (!x) return null;
    var l = x.querySelector(".csl"),
      lab = l ? clean(l.textContent) : "";
    if (/^(FIRST MOVES|THE SEQUENCE)/.test(lab) && x.querySelector("li")) return null;
    if (/^(WHAT HOLDS IT IN THE LOW GROUND|THE PATHWAYS THROUGH IT)/.test(lab)) return null;
    var q = [].slice.call(x.querySelectorAll(".cq")),
      ids = q.map(function (c) {
        var w = c.querySelector(".wh"), m = c.querySelector(".cqm");
        return w ? clean(w.textContent) + (m ? " " + clean(m.textContent) : "") : "";
      }).filter(Boolean);
    q.forEach(function (c) { c.parentNode && c.parentNode.removeChild(c); });
    var mo = x.querySelector(".csmore");
    if (mo) {
      var rest = clean(mo.getAttribute("data-rest") || "");
      ids.push(rest || clean(mo.textContent));
      mo.parentNode.removeChild(mo);
    }
    var t = full(x, ".csl");
    ids = ids.map(function (x) { return x.replace(/\\bnote (\\d+)\\b/g, "N$1"); });
    return { lab: lab.charAt(0) + lab.slice(1).toLowerCase(), t: [t, ids.length ? ids.join(", ") + "." : ""].filter(Boolean).join(" ") };
  }
  function hd0(h) {
    var e = document.createElement("div");
    e.innerHTML = h || "";
    return e;
  }
  function untap(t) {
    return t.split(/(?<=[.!?])\\s+/).filter(function (x) { return !/^(Tap|Hover|Click|With all notes shown|The numbers)\\b|^Choose a pathway/.test(x); }).join(" ");
  }
  function paras(el) {''')

a = R.index('    var D = window.gsmData ? window.gsmData() : {},')
b = R.index('    R.emo = EMO;')
R = R[:a] + '''    LOST = 0;
    /* v460: the whole workbook, not the engine's copy of it */
    var D = window.gsmPdfData(),
      R = { goal: clean(D.goal), who: clean([D.who].concat(D.others.map(function (o) { return o.name; })).filter(Boolean).join(", ")), loc: clean(D.loc), a: D.a.map(function (t) { return t.split("\\n").map(clean).join("\\n").trim(); }), cards: [], open: [] },
      EMO = ["Aggression", "Acceptance", "Distrust", "Indifference", "Defiance"];
    R.me = clean(D.who);
    R.others = D.others.map(function (o) { return { name: clean(o.name), goal: clean(o.goal), a: o.a.map(function (t) { return t.split("\\n").map(clean).join("\\n").trim(); }) }; });
    R.notes = D.notes.map(function (n) {
      n.t = clean(n.t);
      n.holds = clean(n.holds);
      n.links = n.links.map(clean);
      n.vo = n.vo.map(clean);
      n.by = clean(n.by);
      return n;
    });
    R.glinks = D.glinks.map(clean);
    R.dec = D.dec.map(function (d) { return { card: clean(d.card), d: d.d, w: clean(d.w) }; });
    R.acts = D.acts.map(function (x) { return { card: clean(x.card), at: x.at, by: clean(x.by), x: clean(x.x), l: x.l.map(clean), c: x.c.map(clean) }; });
    R.lost = LOST;
''' + R[b:]

r2('''    R.stories = (SR ? SR.stories : []).map(function (s) {
      return { k: txt(hd(s.title)), t: txt(hd("<p>" + s.text.join("</p><p>") + "</p>")) };
    })''', '''    var S1 = [].slice.call(P.querySelectorAll(".stories .story1"));
    R.stories = (SR ? SR.stories : []).map(function (s, i, A) {
      /* v460: paragraph by paragraph, with the notes the page lists behind it */
      return { k: txt(hd(s.title)), t: s.text.map(function (p) { return txt(hd("<p>" + p + "</p>")); }).filter(Boolean).join("\\n"), n: S1.length === A.length ? refs(S1[i]) : [] };
    })''')
r2('''    say("Drawing the landscape…");
    var bare = P.querySelector(".gtbare");''', '''    /* v460: a map is waited for until it is drawn (a slow machine takes over ten seconds a map; the report used to go on
       after nine, with a blank or flat one). Without WebGL there is no 3D to wait for, and the flat drawing is taken. */
    var GL3 = (function () {
      try {
        var c = document.createElement("canvas"), g = c.getContext("webgl2") || c.getContext("webgl"), x = g && g.getExtension("WEBGL_lose_context");
        x && x.loseContext();
        return !!g;
      } catch (e) {
        return false;
      }
    })();
    var hold = function (h) {
      var w = window.gsmPdfHold;
      window.gsmPdfHold = h;
      w && w !== h && w._park && w._park();
    };
    var ready = function (h) {
      hold(h);
      h._gone = 0;
      return until(function () {
        var v = h._rel && h.querySelector("canvas");
        if (v && v.getBoundingClientRect().width > 100) return h;
        /* the pages above change height as their maps come and go, so the card can slide off either way before it starts */
        var b = h.getBoundingClientRect();
        h.isConnected && (b.bottom < 60 || b.top > window.innerHeight - 60) && h.scrollIntoView({ block: "center" });
        !h._rel && h._go && Date.now() - (h._gone || 0) > 4000 && ((h._gone = Date.now()), h._go());
        return null;
      }, GL3 ? 45000 : 4000);
    };
    /* the page puts a map away when it leaves the screen, and can do it between the wait and the picture: take it again */
    var shoot = async function (h) {
      for (var i = 0; i < 5; i++) {
        if (!(await ready(h))) return null;
        var rel = h._rel, v = h.querySelector("canvas");
        await sleep(500);
        if (h._rel !== rel || !v.isConnected) continue;
        var p = await snapLand(h);
        if (p && h._rel === rel) return p;
      }
      return null;
    };
    var flat = function (h) {
      var v = [].filter.call(h.querySelectorAll("canvas"), function (x) { return x.getBoundingClientRect().width > 100 && !x.getAttribute("data-engine") && x.getContext("2d"); })[0];
      if (v)
        try {
          return { url: v.toDataURL("image/png"), w: v.width, h: v.height };
        } catch (e) {}
      var g = [].filter.call(h.querySelectorAll("svg"), function (x) { return x.getBoundingClientRect().width > 100; })[0];
      return g ? svgPic(g, 1000) : null;
    };
    /* v460: what the page says that no finding carries */
    var one = function (q) { return P.querySelector(q); };
    R.rests = one(".c445r") ? full(one(".c445r"), "b") : "";
    MISSED = 0;
    /* a workbook with no story gets a plain reading in its place */
    R.plain = [].filter.call(P.querySelectorAll(".storylead .mtext p, .storylead .mtext li"), function (e) { return !e.closest(".stories") && !e.classList.contains("onelta") && !e.querySelector("p,li"); }).map(function (e) { return full(e); }).filter(Boolean);
    P.querySelectorAll(".storylead .mtext").forEach(function (m) {
      if (R.plain.length || m.querySelector(".stories")) return;
      R.plain = [full(m, ".onelta")].filter(Boolean);
    });
    R.lead = one(".stories .stsn") ? full(one(".stories .stsn")) : "";
    R.onTa = [].map.call(P.querySelectorAll(".storylead .onelta"), function (e) { return full(e); }).filter(Boolean);
    var openSecs = function (pv) {
      [].forEach.call(P.querySelectorAll(".plab"), function (h) {
        if (h.closest(".gterr-host,.coa,.mtext") || h.classList.contains("whyx") || h.classList.contains("tabhide")) return;
        var b = h.nextElementSibling;
        if (!b || !b.classList.contains("secb") || b.querySelector(".gterr-host")) return;
        var c = h.cloneNode(true);
        c.querySelectorAll(".psum,.chev").forEach(function (x) { x.parentNode.removeChild(x); });
        var ps = blocks(b);
        ps.length && R.open.push({ k: clean(c.textContent), ps: ps, pv: pv });
      });
    };
    openSecs(2);
    say("Drawing the landscape…");
    var bare = P.querySelector(".gtbare");''')
r2('''    if (window.gsmPlaceCapture && D.p && D.p.loc) {''', '''    /* v460: the landscape with the notes on it, and what its numbers say */
    var land = [].filter.call(P.querySelectorAll(".gterr-host.gtan"), function (h) { return !h.classList.contains("gtbare"); })[0];
    if (land) {
      say("Drawing the landscape, with the notes…");
      (land.querySelector(".grel") || land).scrollIntoView({ block: "center" });
      var lr = await ready(land);
      var lc = land.querySelector("canvas");
      lc && lc.scrollIntoView({ block: "center" });
      R.landImg = (lr && (await shoot(land))) || (await flat(land));
      var sy = land.querySelector(".gtansay");
      R.suggest = sy ? untap(full(sy)) : "";
      R.nums = [];
      [].forEach.call(land.querySelectorAll(".gfold"), function (g) {
        var h = g.querySelector("summary");
        if ("none" === g.style.display || !h || !/WHAT THE NUMBERS/.test(h.textContent)) return;
        [].forEach.call(g.querySelectorAll(".grp,.rd"), function (r) {
          if (r.classList.contains("grp")) return void R.nums.push({ g: clean(r.textContent) });
          var bb = r.querySelector("b");
          R.nums.push({ n: clean(r.querySelector(".rn").textContent), b: bb ? clean(bb.textContent) : "", t: full(r, ".rn,b") });
        });
      });
    }
    /* the line map as it was drawn, symbols and all */
    if (D.hasLine) {
      var lm = document.getElementById("gsm-map");
      if (lm) {
        var lq = lm.cloneNode(true);
        lq.querySelectorAll("#gsm-del,circle[stroke-dasharray]").forEach(function (x) { x.parentNode.removeChild(x); });
        R.lineImg = await svgPic(lq, 1360);
      }
    }
    if (window.gsmPlaceCapture && D.hasLoc) {''')
r2('''    var cards = [].slice.call(P.querySelectorAll(".coa")).filter(function (c) {
      return c.offsetParent !== null && !c.closest("details:not([open])");
    });''', '''    /* v460: which notes the splits rest on, what nothing answers yet, and the closing sections */
    R.splitN = [].map.call(P.querySelectorAll(".tatst .tswn > div"), function (e) { return full(e).replace(/\\bGOAL\\b/, "the goal"); }).filter(Boolean);
    [].forEach.call(P.children, function (d) {
      if ("DETAILS" !== d.tagName || d.classList.contains("tabhide") || d.matches(".tamore,.tafields") || d.querySelector(".coa")) return;
      var h = d.querySelector("summary"), ps = blocks(d);
      h && ps.length && R.open.push({ k: clean(h.textContent), ps: ps, pv: 4 });
    });
    openSecs(4);
    /* v460: every card, the folded ones too (MORE STRATEGIES, MORE PROGRAMS); the folds go back as they were after */
    var shut = [].filter.call(P.querySelectorAll("details"), function (d) { return !d.open && d.querySelector(".coa"); });
    shut.forEach(function (d) { d.open = true; });
    shut.length && (await sleep(500));
    var cards = [].slice.call(P.querySelectorAll(".coa")).filter(function (c) {
      return c.offsetParent !== null;
    });''')
r2('''          img: null,
        };''', '''          img: null,
          /* v460 */
          more: !!c.closest(".tamore"),
          ideal: pick("ideal"),
          idealWhole: full(hd(FP.ideal), ".tsl"),
          forag: full(hd(FP.forag)).replace(/^Why: /, ""),
          quote: full(hd(FP.quote)),
          secs: (FP.secs || []).map(sect).filter(function (x) { return x && x.lab && x.t; }),
          ways: [],
        };''')
r2('''        K.img = h ? await snapLand(h) : null;
        K.img || (K.img = await svgPic(host.querySelector("svg"), 1000));''', '''        var bar = function () { return [].slice.call(c.querySelectorAll(".gtrb button")); },
          was = bar().filter(function (b) { return b.classList.contains("on"); })[0],
          wasT = was ? was.textContent.trim() : "",
          go = function (f) { var b = bar().filter(f)[0]; b && !b.classList.contains("on") && b.click(); return !!b; };
        go(function (b) { return /^All /.test(b.textContent.trim()); }) && (await sleep(250));
        K.cmp = untap(full(c.querySelector(".tawcmp")));
        K.img = h ? await shoot(h) : null;
        K.img || (K.img = await flat(host));
        K.img || MISSED++;
        /* v460: each pathway on its own (his 8-9 Dec ask: stills of pathways A and B, and the walk in writing) */
        var WY = host._ways ? host._ways() : [];
        for (var w = 0; w < WY.length; w++) {
          var X = { key: WY[w].key, name: clean(WY[w].name), img: null, f: [], walk: [], ahead: [] };
          if (WY.length > 1) {
            say("Course of action " + (i + 1) + " of " + cards.length + ", pathway " + X.key + "…");
            go(function (b) { return 0 === b.textContent.trim().indexOf(X.key + ":"); });
            await sleep(250);
            X.img = (h && (await shoot(h))) || (await flat(host));
          }
          [].forEach.call(c.querySelectorAll(".tastrip .taw"), function (e) {
            if (e.classList.contains("tawh") || e.classList.contains("tawall")) return;
            var l = e.querySelector(":scope > .tsl") || (e.parentNode && e.parentNode.querySelector(":scope > .tsl")),
              t = full(e, ".tsl");
            l && t && X.f.push({ lab: clean(l.textContent).toLowerCase(), t: t });
          });
          h && (await ready(h));
          try {
            var WT = h && h._walkText ? h._walkText(X.key) : { stops: [], ahead: [] };
            X.walk = WT.stops.map(function (s) {
              var e = hd(s.html), p = e.querySelector(":scope > p");
              return {
                name: clean(s.name) + (s.cl && s.nt.length ? " (" + s.nt.map(clean).join(", ") + ")" : ""), t: full(p),
                cd: [].map.call(e.querySelectorAll(".wcd"), function (x) {
                  var ch = x.querySelector(".wcdx"), v = ch ? full(ch, "b") : "";
                  ch && ch.parentNode.removeChild(ch);
                  if (/no condition read/.test(x.textContent) && /^no condition/.test(v)) return "";
                  return "Works within " + full(x, "b").replace(/\\.$/, "") + "; changes " + v;
                })[0] || "",
                flag: [].map.call(e.querySelectorAll(".wflag"), function (x) { return full(x, "b"); })[0] || "",
                said: [].map.call(e.querySelectorAll(".wnq"), function (x) { return full(x); }),
                br: [].map.call(e.querySelectorAll(".wbrr"), function (x) { return { lab: clean(x.querySelector("b").textContent), t: full(x, "b") }; }),
              };
            });
            X.ahead = WT.ahead.map(function (a) {
              var e = hd(a.html), sd = hd(a.side);
              return {
                lab: clean(a.lab),
                ps: [].map.call(e.querySelectorAll("p:not(.wnt)"), function (x) { return full(x); }).filter(Boolean),
                /* the notes that follow their neighbors, by number and move: each is quoted in full in the appendix */
                fol: [].map.call(e.querySelectorAll(".wnq"), function (x) { var b = x.querySelector("b"), t = full(x, "b").split(" · ")[0]; return b ? clean(b.textContent) + " (" + t + ")" : full(x); }),
                bar: [].map.call(sd.querySelectorAll(".wfbl span"), function (x) { return clean(x.textContent); }),
              };
            });
          } catch (e) {
            window.console && console.warn("gsm report walk", e);
          }
          K.ways.push(X);
        }
        wasT && go(function (b) { return b.textContent.trim() === wasT; });''')
r2('''    window.gsmTab(t0);
    await sleep(100);''', '''    hold(null);
    shut.forEach(function (d) { d.open = false; });
    window.gsmTab(t0);
    await sleep(100);''')

r2("""      await until(function () {
        return bare._rel;
      }, 12000);
      R.bareImg = await snapLand(bare);""", """      R.bareImg = (await shoot(bare)) || (await flat(bare));""")
r2("""        var h = await until(function () {
          return host._rel ? host : [].slice.call(host.querySelectorAll("*")).filter(function (e) {
            return e._rel;
          })[0];
        }, 9000);
""", """        var h = await ready(host);
""")
# ---- 5. the report: pages
r2('''    function room(h) {
      y + h > BOT && page();
    }''', '''    /* v460: the page head sets its own type, so what was being written gets its type back */
    var FACE = null,
      toc = [],
      nsec = 0;
    function room(h) {
      var f = FACE;
      y + h > BOT && (page(), f && face.apply(null, f));
    }''')
r2('''    function face(kind, size, col) {
''', '''    function face(kind, size, col) {
      FACE = [kind, size, col];
''')
r2('''      section = t;
      page();''', '''      section = t;
      "#" === num && (num = String(++nsec));
      page();
      toc.push({ n: num, t: t, p: doc.getNumberOfPages() });''')
r2('R.notes.length;\n    /* COVER */', '''R.notes.length,
      MAIN = R.cards.filter(function (k) { return !k.more; }),
      MORE = R.cards.filter(function (k) { return k.more; });
    /* COVER */''')
r2('''  nN = R.notes.length''', '''  nN = R.notes.length''', R.count('  nN = R.notes.length'))
r2('''    if (R.cards.length) {
      kicker("Courses of action", { after: 13 });
      R.cards.forEach(function (k, i) {''', '''    if (R.cards.length) {
      kicker("Courses of action", { after: 13 });
      MAIN.forEach(function (k, i) {''')
r2('''        doc.line(MX + 16, y, PAGE_W - MX, y);
        y += 6;
      });
      y += 10;
    }
    if (R.story.length) {''', '''        doc.line(MX + 16, y, PAGE_W - MX, y);
        y += 6;
      });
      MORE.length && para((NUMW(MORE.length)) + " more, built from the words used in the workbook, " + (1 === MORE.length ? "is" : "are") + " in their own section.", { size: 9, col: MUTE });
      y += 10;
    }
    if (R.story.length) {''')
r2('''    var nQ = R.a.filter(''', '''    function NUMW(n) {
      return ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"][n] || String(n);
    }
    var nQ = R.a.filter(''')
r2('''    if (R.land.length || R.placeImg) {
      h1("1", ''', '''    if (R.land.length || R.placeImg || R.landImg) {
      h1("#", ''')
r2('''      R.placeImg && (y += 6, kicker("The place", { after: 8 }), picture(R.placeImg, 300, "The place map, with the notes where they were marked."));
''', '''      if (R.rests) {
        room(40);
        kicker("What it rests on", { after: 9 });
        para(R.rests);
      }
      R.placeImg && (room(330), y += 6, kicker("The place" + (R.loc ? ": " + R.loc : ""), { after: 8 }), picture(R.placeImg, 300, "The place map, with the notes where they were marked."));
      if (R.landImg) {
        room(340);
        y += 6;
        kicker("The landscape, with the notes on it", { col: INK, size: 8.5, after: 10 });
        picture(R.landImg, 320, (R.nums && R.nums.length ? "The numbers are read below. " : "") + "Plain ground with trees and grass is the hinterlands: no notes are near it, so the data set says nothing about it.");
        if (R.suggest) {
          kicker("What this suggests", { col: ACC, after: 9 });
          para(R.suggest);
        }
        (R.nums || []).forEach(function (r) {
          if (r.g) return room(60), (y += 4), kicker(r.g, { col: ACC, after: 10 });
          var L = lines(r.t, TW - 22, 9.5);
          room(16 + Math.min(L.length, 2) * 13.5);
          face("b", 9, ACC);
          doc.text(r.n, MX, y + 8);
          face("b", 9.5, INK);
          doc.text(doc.splitTextToSize(r.b, TW - 22), MX + 22, y + 8);
          y += 14;
          para(r.t, { size: 9.5, lh: 13.5, x: MX + 22, w: TW - 22, after: 8 });
        });
      }
''')
r2('''      h1("2", "The seven questions, in full"''', '''      h1("#", "The seven questions, in full"''')
r2('''    if (R.stories.length) {
      room(120);
      kicker("The story in greater detail", { col: INK, size: 8.5, after: 12 });
      R.stories.forEach(function (s) {
        kicker(s.k, { after: 9 });
        para(s.t);
        y += 4;
      });
    }''', '''    if (R.plain.length && !R.stories.length) {
      SF.length || h1("#", "The reading", "");
      room(60);
      kicker("The reading in full", { col: INK, size: 8.5, after: 12 });
      R.plain.forEach(function (p) { para(p); });
      R.onTa.forEach(function (p) { para(p); });
    }
    if (R.stories.length) {
      SF.length || h1("#", "The story", "");
      room(120);
      kicker("The story in greater detail", { col: INK, size: 8.5, after: 12 });
      R.lead && para(R.lead, { col: MUTE });
      R.stories.forEach(function (s) {
        room(60);
        kicker(s.k, { after: 9 });
        s.t.split("\\n").forEach(function (p) { para(p); });
        s.n.length && para("The notes behind this reading: " + s.n.join(", ") + ".", { size: 8.5, col: MUTE });
        y += 4;
      });
      R.onTa.forEach(function (p) { para(p); });
    }''')
r2('''      h1("3", "What holds it, and what moves"''', '''      h1("#", "What holds it, and what moves"''')
r2('''      R.rows.forEach(function (r) {
        room(70);''', '''      R.rows.forEach(function (r) {
        /splits/i.test(r.k) && R.splitN.length && (r.items = r.items.concat([{ v: "", lab: "", t: "", nn: R.splitN }]));
        room(70);''')
r2('''          para(it.t);
        });
        y += 4;
        rule();''', '''          it.nn ? it.nn.forEach(function (t) { para(t + (/[.]$/.test(t) ? "" : "."), { size: 8.5, col: MUTE, after: 3 }); }) : para(it.t);
        });
        y += 4;
        rule();''')
# labels: room under a kicker, and a label of three lines no longer runs into the next field
r2("""      y += o.after != null ? o.after : 13;
    }
    function rule""", """      y += Math.max(13, o.after || 0);
    }
    function rule""")
r2("""      room(Math.min(L.length, 3) * lh + 4);
      face("b", 7, o.col || MUTE);""", """      face("b", 7, o.col || MUTE);
      var LL = doc.splitTextToSize(clean(lab).toUpperCase(), (LW - 14) / 1.25).length * 10;
      room(Math.max(Math.min(L.length, 3) * lh, LL) + 4);
      var y0 = y, pg0 = doc.getNumberOfPages();
      face("b", 7, o.col || MUTE);""")
r2("""        doc.text(L[i], MX + LW, y + size * 0.8);
        y += lh;
      }
      y += 8;""", """        doc.text(L[i], MX + LW, y + size * 0.8);
        y += lh;
      }
      pg0 === doc.getNumberOfPages() && (y = Math.max(y, y0 + LL));
      y += 8;""")
# courses
a = R.index('    /* COURSES OF ACTION */')
b = R.index('    /* APPENDIX */')
R = R[:a] + '''    /* COURSES OF ACTION */
    var LOW = function (t) { return t.charAt(0).toUpperCase() + t.slice(1); };
    function courses(A, n0) {
      A.forEach(function (k, i) {
        if (i) {
          if (y > BOT - 320) page();
          else {
            y += 8;
            rule(INK, 1);
            y += 22;
          }
        }
        k.no = n0 + i + 1;
        face("b", 8, ACC);
        doc.setCharSpace(1.2);
        doc.text("COURSE " + k.no, MX, y + 7);
        doc.setCharSpace(0);
        k.mode && chip(k.mode.toUpperCase(), MX + 66, y - 2, /STRAT/i.test(k.mode));
        y += 18;
        para(k.title, { size: 15, lh: 20, col: INK, after: 2 });
        k.ctx && para(k.ctx, { size: 9, col: MUTE, after: 10 });
        k.img && picture(k.img, 250, null);
        field("First move", k.first, { size: 10.5 });
        field("Check first", k.chk);
        field("The condition this changes", k.cond);
        field("Why it helps the goal", k.why);
        field(/STRAT/i.test(k.mode) ? "Why a strategy" : "Why a program", k.kind.replace(/^(A|An) (strategy|program),? because /i, "Because "));
        field("What it will take", k.cost);
        field("Tipping point", k.tip);
        field("What to watch for", k.watch);
        field("Time check", k.time);
        k.ways.length || field("Ideal outcome", k.ideal || k.idealWhole);
        if (k.la.length) {
          room(70);
          y += 6;
          kicker("Looking ahead", { col: ACC, size: 8, after: 16 });
          k.la.forEach(function (r) {
            field(r.lab, r.t);
          });
        }
        if (k.steps.length) {
          room(40);
          kicker(/STRAT/i.test(k.mode) ? "First moves" : "The sequence", { after: 10 });
          bullets(k.steps);
        }
        /* v460: the pathways, each with its still and its own reading */
        if (k.ways.length) {
          room(70);
          y += 6;
          kicker(k.ways.length > 1 ? "The pathways through it" : "The pathway through it", { col: ACC, size: 8, after: 14 });
          k.ways.length > 1 && k.cmp && para(k.cmp, { size: 10 });
          k.ways.forEach(function (X) {
            if (k.ways.length > 1) {
              room(X.img ? 230 : 60);
              face("b", 10.5, INK);
              doc.text("Pathway " + X.key + ": " + X.name, MX, y + 9);
              y += 18;
              X.img && picture(X.img, 190, null);
            }
            X.f.forEach(function (f) { field(LOW(f.lab), f.t, { size: 9.5 }); });
          });
        }
        if (k.forag || k.secs.length) {
          room(60);
          y += 6;
          kicker("What this course rests on", { col: ACC, size: 8, after: 14 });
          field("For and against", LOW(k.forag), { size: 9 });
          k.secs.forEach(function (s) { field(s.lab, s.t, { size: 9 }); });
          k.quote && para(k.quote, { size: 8.5, col: MUTE });
        }
      });
    }
    if (MAIN.length) {
      h1("#", "Courses of action", "A program where the ground is settled enough for a set sequence; a strategy where it is not and the course has to change as people respond. Prompts, not findings: talk them through with the people involved. The numbers (N1, N2) are the notes, in full in the appendix.");
      courses(MAIN, 0);
    }
    if (MORE.length) {
      h1("#", "More courses of action, from the words used", "Built from words and phrases that recur in the workbook. They overlap with the courses before them.");
      courses(MORE, MAIN.length);
    }
    /* v460: THE WALK, in writing */
    var WK = R.cards.filter(function (k) { return k.ways.some(function (X) { return X.walk.length; }); });
    if (WK.length) {
      h1("#", "The pathways, walked", "Each pathway stop by stop: the conditions there, the story to tell, and how the landscape may change if it is followed to the end (Vigneaux, 2026). Forecasts are dispositions, not predictions.");
      WK.forEach(function (k) {
        k.ways.forEach(function (X) {
          if (!X.walk.length) return;
          room(110);
          face("b", 8, ACC);
          doc.setCharSpace(1.2);
          doc.text("COURSE " + k.no + (k.ways.length > 1 ? "  ·  PATHWAY " + X.key : ""), MX, y + 7);
          doc.setCharSpace(0);
          y += 14;
          para(k.title + (k.ways.length > 1 ? " (" + X.name + ")" : ""), { size: 12.5, lh: 17, col: INK, after: 8 });
          X.walk.forEach(function (s, i) {
            room(48);
            face("b", 9.5, INK);
            doc.splitTextToSize((i + 1) + ". " + LOW(s.name), TW).forEach(function (l) { doc.text(l, MX, y + 8); y += 13; });
            y += 1;
            var P = { size: 9.5, lh: 13.5, x: MX + 14, w: TW - 14, after: 4 };
            s.said.forEach(function (t) { para(t, { size: 9, lh: 12.5, x: MX + 14, w: TW - 14, col: MUTE, after: 4 }); });
            para([s.t, s.cd, s.flag].filter(Boolean).join(" "), P);
            s.br.length && para("The story to tell here. " + s.br.map(function (b) { return LOW(b.lab.toLowerCase()) + ": " + b.t.replace(/([^.?!”"])$/, "$1."); }).join(" "), P);
            y += 4;
          });
          X.ahead.forEach(function (a) {
            room(50);
            kicker("Looking ahead" + (a.lab ? ": " + a.lab : ""), { col: ACC, after: 9 });
            a.ps.forEach(function (t) { para(t, { size: 9.5, lh: 13.5, after: 4 }); });
            a.fol.length && para("Following their neighbors: " + a.fol.join(", ") + ".", { size: 9, lh: 12.5, col: MUTE, after: 4 });
            a.bar.length && para("The force on the landscape then: " + a.bar.join(", ") + ".", { size: 9, col: MUTE, after: 6 });
          });
          y += 8;
          room(30);
          rule();
          y += 18;
        });
      });
      para("Each stop moves at the pace of its intervention (Vigneaux, 2026); the paces are BCM’s proposal, and the paper gives no numbers or dates. More effort may bring more change, little, or the inverse.", { size: 8.5, col: MUTE });
    }
    /* v460: the closing sections of both reading pages */
    if (R.open.length) {
      h1("#", "What is still open", "What the workbook does not settle yet, and what to ask next.");
      R.open.forEach(function (o) {
        room(50);
        kicker(o.k, { col: ACC, size: 8, after: 11 });
        o.ps.forEach(function (p) { para(p, { size: 10 }); });
        y += 8;
      });
    }
    /* v460: YOUR DECISION, WHAT YOU DID, and what holds each note, as named on the cards */
    var HL = R.notes.filter(function (n) { return n.holds; }),
      CK = R.notes.filter(function (n) { return n.check; });
    if (R.dec.length || R.acts.length || HL.length || CK.length) {
      h1("#", "What was decided, and what was done", "");
      if (R.dec.length) {
        kicker("What you decided and why", { col: ACC, size: 8, after: 12 });
        R.dec.forEach(function (d) { field(d.d || "Not decided", d.card + (d.w ? ": " + d.w : "")); });
        y += 6;
      }
      if (R.acts.length) {
        room(50);
        kicker("What you did", { col: ACC, size: 8, after: 12 });
        R.acts.forEach(function (x) {
          field(x.at + (x.by ? " " + x.by : ""), x.card + ". " + x.x + (x.c.length ? " What holds it, as named: " + x.c.join("; ") + "." : "") + (x.l.length ? " Flagged to check on the map: " + x.l.join(", ") + "." : ""));
        });
        y += 6;
      }
      if (HL.length) {
        room(50);
        kicker("What holds it, as you named it", { col: ACC, size: 8, after: 12 });
        HL.forEach(function (n) { field(n.id, n.holds); });
      }
      CK.length && para("Still to check on the map since acting: " + CK.map(function (n) { return n.id; }).join(", ") + ".", { size: 9, col: MUTE });
    }
''' + R[b:]
# appendix
r2('"The goal, the seven answers, and every note, as written."', '"The goal, the answers, the maps, and every note, as written."')
r2('''    para(R.goal || "—");
    y += 6;''', '''    para(R.goal || "—");
    R.others.forEach(function (o) {
      o.goal && o.goal !== R.goal && para("Goal from " + o.name + ": " + o.goal, { size: 9.5 });
    });
    if (R.loc) {
      kicker("The location", { col: ACC, after: 9 });
      para(R.loc);
    }
    y += 6;''')
a = R.index('''    R.a.forEach(function (a, i) {
      if (!a) return;''')
b = R.index('    y += 16;\n    room(80);\n    kicker("References"')
R = R[:a] + '''    for (var qi = 0; qi < 7; qi++) {
      room(50);
      kicker("Q." + (qi + 1) + (R.qs[qi] ? "  " + R.qs[qi] : ""), { col: ACC, after: 9 });
      var A0 = [{ n: R.others.length ? R.me || "You" : "", t: R.a[qi] || "" }].concat(R.others.map(function (o) { return { n: o.name, t: o.a[qi] || "" }; })).filter(function (x) { return x.t; });
      A0.length || para("No answer yet.", { size: 9.5, col: MUTE, after: 5 });
      A0.forEach(function (x) {
        x.t.split(/\\n+/).forEach(function (p, j) {
          p.trim() && para((x.n && !j ? x.n + ": " : "") + p.trim(), { size: 9.5, after: 5 });
        });
      });
      y += 4;
    }
    if (R.glinks.length) {
      room(50);
      kicker("Links between the answers, the goal, and the notes", { col: ACC, after: 9 });
      R.glinks.forEach(function (t) { para(t, { size: 9.5, after: 4 }); });
    }
    if (R.lineImg) {
      room(360);
      y += 6;
      kicker("The line map, as drawn", { col: INK, size: 8.5, after: 10 });
      picture(R.lineImg, 330, null);
    }
    if (R.notes.length) {
      room(80);
      y += 8;
      kicker("The notes", { col: INK, size: 8.5, after: 12 });
      var EC = {};
      (R.bar || []).forEach(function (b) {
        EC[b.n.toLowerCase()] = b.c;
      });
      var emo = function (n) { return n.e != null && R.emo[n.e] ? R.emo[n.e] : ""; },
        /* v460: how it is known, whose voice, where, and what it links to, under each note */
        sub = function (n) {
          return [n.src && "Source: " + n.src, n.vo.length && "Voice: " + n.vo.join(", "), n.by && "Added by " + n.by, n.at && "Location: " + n.at, n.links.length && "Links: " + n.links.join("; "), n.holds && "What holds it, as named: " + n.holds].filter(Boolean).join("  ·  ");
        },
        row = function (n) {
          var en = emo(n),
            wide = /\\(/.test(n.id) ? 34 : 0,
            L = lines(n.t || "No words on this note.", TW - 150 - wide, 9),
            sb = sub(n),
            SL = sb ? lines(sb, TW - 150 - wide, 7.5) : [],
            X = MX + 150 + wide;
          room(Math.min((L.length * 12.5) + SL.length * 10 + 8, 300));
          face("b", 8.5, INK);
          doc.text(n.id, MX, y + 8);
          face("r", 8.5, MUTE);
          doc.text(n.q ? "Q." + n.q : "", MX + 34 + wide, y + 8);
          if (en) {
            var c = EC[en.toLowerCase()] || [150, 150, 150];
            doc.setFillColor.apply(doc, c);
            doc.circle(MX + 72 + wide, y + 5, 3, "F");
            doc.text(en, MX + 79 + wide, y + 8);
          }
          face("r", 9, n.t ? BODY : MUTE);
          L.forEach(function (l) {
            room(12.5);
            doc.text(l, X, y + 8);
            y += 12.5;
          });
          face("r", 7.5, MUTE);
          SL.forEach(function (l) {
            room(10);
            doc.text(l, X, y + 7);
            y += 10;
          });
          y += 5;
          doc.setDrawColor(235, 233, 228);
          doc.setLineWidth(0.3);
          doc.line(MX, y - 1, PAGE_W - MX, y - 1);
          y += 3;
        },
        bare0 = function (n) { return !n.t && !n.src && !n.vo.length && !n.links.length && !n.holds; },
        BL = R.notes.filter(bare0);
      /* a few wordless notes keep their rows; many are gathered by emotion, none left out */
      var gather = BL.length > 12;
      R.notes.forEach(function (n) { (gather && bare0(n)) || row(n); });
      if (gather) {
        room(60);
        y += 6;
        kicker("Notes with no words yet", { after: 10 });
        R.emo.concat([""]).forEach(function (e) {
          var g = BL.filter(function (n) { return emo(n) === e; });
          g.length && field(e || "No emotion marked", g.map(function (n) { return n.id; }).join(", ") + ".", { size: 9 });
        });
      }
    }
    MISSED && para(MISSED + (1 === MISSED ? " map" : " maps") + " could not be drawn on this device and " + (1 === MISSED ? "is" : "are") + " not in this PDF.", { size: 8.5, col: MUTE });
    R.lost && para("Some characters in the goal, answers, or notes are not in this PDF’s fonts and were left out (" + R.lost + "). The saved workbook has them.", { size: 8.5, col: MUTE });
''' + R[b:]
# references: those the report names
a = R.index('    para("Juarrero, A. (2023).')
b = R.index('    para("This document was generated using')
R = R[:a] + '''    var ALL = JSON.stringify(R, function (k, v) { return "url" === k ? undefined : v; });
    [
      [/Juarrero/, "Juarrero, A. (2023). Context changes everything: How constraints create coherence. Cambridge, MA: The MIT Press.", 1],
      [/Maturana (&|and) P/, "Maturana, H. R., & Poerksen, B. (2011). From being to doing: The origins of the biology of cognition (2nd ed.). (W. K. Koeck, & A. R. Koeck, Trans.) Kaunas, Lithuania: Carl-Auer."],
      [/Verden-Z/, "Maturana, H. R., & Verden-Zöller, G. (2008). The origin of humanness in the biology of love."],
      [/Morin, (19|2)/, "Morin, E. (2008). On complexity. (R. Postel, Trans.). Cresskill, NJ: Hampton Press."],
      [/Morin (&|and) Kern/, "Morin, E., & Kern, A. B. (1999). Homeland earth: A manifesto for the new millennium. (S. M. Kelly, & R. LaPointe, Trans.) Cresskill, NJ: Hampton Press."],
      [/Poerksen, 2004/, "Poerksen, B. (2004). The certainty of uncertainty: Dialogues introducing constructivism. (A. R. Koeck, & W. K. Koeck, Trans.) Exeter: Imprint Academic."],
      [/Thompson/, "Thompson, E. (2007). Mind in life: Biology, phenomenology, and the sciences of mind. Cambridge, MA: The Belknap Press of Harvard University Press."],
      [/Vigneaux/, "Vigneaux, G. J. (2026). Transitioning from biological networks to participation in social networks. Journal of Emergency Management, 24(7), 23-32. doi:10.5055/jem.0952", 1],
    ].forEach(function (r) {
      (r[2] || r[0].test(ALL)) && para(r[1], { size: 8.5, after: 3 });
    });
    y += 7;
''' + R[b:]
r2('''    /* FOOTER on every page''', '''    /* v460: CONTENTS, after the cover: the report is long now, so it says where things are */
    if (toc.length > 3) {
      doc.insertPage(2);
      doc.setPage(2);
      y = TOP + 14;
      face("r", 24, INK);
      doc.text("Contents", MX, y + 20);
      y += 42;
      rule(INK, 1.2);
      y += 18;
      toc.forEach(function (c) {
        face("b", 8, ACC);
        doc.text(/^\\d+$/.test(c.n) ? c.n : "", MX, y + 9);
        face("r", 11.5, INK);
        doc.text(c.t, MX + 22, y + 10);
        doc.text(String(c.p + 1), PAGE_W - MX, y + 10, { align: "right" });
        doc.link(MX, y - 4, TW, 22, { pageNumber: c.p + 1 });
        y += 17;
        rule();
        y += 8;
      });
    }
    /* FOOTER on every page''')
r2("""          done || ((done = 1), res(null));
        }, 15000);""", """          done || ((done = 1), res(null));
        }, 25000);""")
r2("      window.console && console.warn(\"gsm report\", e);", "      window.gsmPdfHold = null;\n      window.console && console.warn(\"gsm report\", e);")
# cover over the page while it works
r2('''      say = function (t) {
        msg && (msg.textContent = t);
      };
    try {''', '''      /* v460: the pages turn and the walks open behind a cover while the report is made */
      veil = document.createElement("div"),
      vt = document.createElement("div"),
      say = function (t) {
        msg && (msg.textContent = t);
        vt.textContent = t;
      };
    veil.setAttribute("role", "status");
    veil.style.cssText = "position:fixed;inset:0;z-index:2147483647;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:24px;text-align:center;font-family:Questrial,Helvetica,Arial,sans-serif;color:#111";
    vt.style.cssText = "font-size:20px";
    veil.appendChild(vt);
    var vs = document.createElement("div");
    vs.style.cssText = "font-size:14px;color:#666";
    vs.textContent = "Every map is drawn again for the report, so this can take a few minutes. Keep this tab open.";
    veil.appendChild(vs);
    document.body.appendChild(veil);
    var unveil = function () { veil.parentNode && veil.parentNode.removeChild(veil); };
    try {''')
r2('''        busy = 0;
        return window.print();''', '''        busy = 0;
        unveil();
        return window.print();''')
r2('''    busy = 0;
  }
  window.gsmReportPdf = run;''', '''    unveil();
    busy = 0;
  }
  window.gsmReportPdf = run;''')
open(F, 'w', encoding='utf-8').write(head + R)

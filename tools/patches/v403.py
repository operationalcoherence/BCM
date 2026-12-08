# v403: F1 S4 step 2. The PDF's other page reads (At a glance, the bare landscape's bar and paragraphs, WHY IT BEHAVES
# THIS WAY, THE TEST on Taking Action, and the one-story fallback) go into gsmFind where the page finishes them.
import sys
F = sys.argv[1] if len(sys.argv) > 1 else 'gsm-readable.js'
s = open(F).read()
def r(a, b, n=1):
    global s
    c = s.count(a)
    assert c == n, (c, a[:80])
    s = s.replace(a, b)

# 1. writers, next to the story's
r('''  function gsmFind() {
    var ver = gsmFindVer();''', '''  /* F1 S4 step 2 (v403): the other sections the PDF reports go into the record when the page finishes them. The
     page's own text rules (gsmTidy) run on the section first, so the record says what the page says. */
  function gsmFindSec(el) {
    try {
      el && gsmTidy(el);
    } catch (e) {}
    return el;
  }
  function gsmFindH(el) {
    return el ? el.innerHTML : "";
  }
  /* Landscape Analysis: AT A GLANCE and WHY IT BEHAVES THIS WAY (called where they are built and where the story
     changes them) */
  function gsmFindLA() {
    var P = document.getElementById("gsm-pat");
    if (!P) return;
    var g = gsmFindSec(P.querySelector(".glance"));
    gsmFindPut("glance", g ? [].map.call(g.querySelectorAll(".gl"), function (x) {
      return { k: gsmFindH(x.querySelector(".gk")), t: gsmFindH(x.querySelector(".gt")) };
    }) : [], "inferred");
    gsmFindPut("why", [].map.call(P.querySelectorAll(".sread"), function (x) {
      gsmFindSec(x);
      return { k: gsmFindH(x.querySelector(".srl")), m: gsmFindH(x.querySelector(".srm")) };
    }), "inferred");
  }
  /* THE BARE LANDSCAPE: the force bar (name, share, color) and the paragraphs under it */
  function gsmFindBare(out, bar) {
    gsmFindSec(out);
    gsmFindPut("bare", {
      bar: bar,
      land: [].map.call(out.querySelectorAll(".brr > p"), function (p) {
        return { h: p.innerHTML, nt: p.classList.contains("nt"), ld: p.classList.contains("ld") };
      }),
    }, "inferred");
  }
  window.gsmFindBare = gsmFindBare; /* the bare landscape is drawn in another module */
  /* Taking Action: THE CHEAPEST FIRST MOVE, THE TEST, and its rows (called when the tension pass finishes them) */
  function gsmFindTA() {
    var P = document.getElementById("gsm-pat"),
      t = P && gsmFindSec(P.querySelector(".tatst"));
    gsmFindPut("test", {
      first: P ? gsmFindH(P.querySelector(".tafm")) : "",
      test: P ? gsmFindH(P.querySelector(".tatqq")) : "",
      rows: t ? [].map.call(t.querySelectorAll(".tatr"), function (x) {
        return {
          k: gsmFindH(x.querySelector(".tatl")),
          items: [].filter.call(x.children, function (c) {
            return !(c.classList.contains("tatl") || c.classList.contains("tskl") || c.tagName === "DETAILS");
          }).map(function (c) {
            return c.outerHTML;
          }),
        };
      }) : [],
    }, "inferred");
  }
  /* the whole workbook read as one story (the fold under the story), kept with the story */
  function gsmFindOne(fd) {
    try {
      gsmFindSec(fd);
      var S = gsmFind().story;
      S && S.v && (S.v.one = [].filter.call(fd.children, function (c) { return c.tagName === "P"; }).map(gsmFindH));
    } catch (e) {}
  }
  function gsmFind() {
    var ver = gsmFindVer();''')

# 2. AT A GLANCE and WHY IT BEHAVES: where the glance is built
r('''                  }));
              }
            }
            function f(t) {''', '''                  }));
              }
              gsmFindLA();
            }
            function f(t) {''')

# 3. the story changes the glance (WHAT THE SYSTEM IS DOING) and drops a card: record again, and the one-story fold
r('''    mt.prepend(fd);
    mt.prepend(box);
  }''', '''    mt.prepend(fd);
    mt.prepend(box);
    gsmFindOne(fd);
    gsmFindLA();
  }''', 2)

# 4. the bare landscape
r('''        var bar = "",
          lab = "",''', '''        var bar = "",
          BR = [],
          lab = "",''')
r('''          lab += '<span><em style="background:' + CL[k] + '"></em>' + NM[k] + " " + pc(by[k].n, TOT) + "%</span>";''',
  '''          lab += '<span><em style="background:' + CL[k] + '"></em>' + NM[k] + " " + pc(by[k].n, TOT) + "%</span>";
          BR.push({ n: NM[k], v: pc(by[k].n, TOT), c: EMO[k][1].slice(0, 3) });''')
r('''        host.appendChild(out);
        var here = out.querySelector(".brh");''', '''        host.appendChild(out);
        window.gsmFindBare && window.gsmFindBare(out, BR);
        var here = out.querySelector(".brh");''')

# 5. Taking Action: the tension pass is the last to touch THE TEST
r('''  function gsmTensApply() {
    window.gsmTensApply = gsmTensApply;''', '''  function gsmTensApply() {
    window.gsmTensApply = gsmTensApply;
    try {
      gsmTensApply0();
    } finally {
      gsmFindTA();
    }
  }
  function gsmTensApply0() {''')

# 6. the PDF reads the record
r('''    R.glance = [].slice.call(P.querySelectorAll(".glance .gl")).map(function (gl) {
      var full = gl.nextElementSibling && gl.nextElementSibling.classList.contains("gx") ? gl.nextElementSibling.querySelector(".gfull") : null;
      return { k: txt(gl.querySelector(".gk")), t: full ? txt(full) : txt(gl.querySelector(".gt")) };
    });
    R.bar = [].slice.call(P.querySelectorAll(".gtbare .brl > span")).map(function (s, i) {
      var m = /^(.*?)\\s+(\\d+)%/.exec(s.textContent.trim()),
        sw = P.querySelectorAll(".gtbare .brb > i")[i],
        col = sw ? getComputedStyle(sw).backgroundColor : "rgb(120,120,120)",
        c = (col.match(/\\d+/g) || [120, 120, 120]).slice(0, 3).map(Number);
      return m ? { n: clean(m[1]), v: +m[2], c: c } : null;
    }).filter(Boolean);
    R.land = [].slice.call(P.querySelectorAll(".gtbare .brr > p")).map(function (p) {
      var b = p.querySelector("b"),
        lead = b ? clean(b.textContent) : "",
        all = txt(p);
      return { b: lead, t: lead && all.indexOf(lead) === 0 ? all.slice(lead.length).trim() : all, nt: p.classList.contains("nt"), ld: p.classList.contains("ld") };
    });
    R.finds = [].slice.call(P.querySelectorAll(".sread")).map(function (s) {
      return { k: txt(s.querySelector(".srl")), ps: paras(s.querySelector(".srm")) };
    }).filter(function (f) {
      return f.k && f.ps.length;
    });
    /* F1 S4 (v402): the story from gsmFind.story, not the page */
    var SR = window.gsmFind && window.gsmFind().story,
      hd = function (h) { var e = document.createElement("div"); e.innerHTML = h || ""; return e; };''', '''    /* F1 S4 (v402, v403): what the report says comes from gsmFind, not the page */
    var FD = window.gsmFind ? window.gsmFind() : {},
      FV = function (k, d) { return FD[k] && FD[k].v ? FD[k].v : d; },
      hd = function (h) { var e = document.createElement("div"); e.innerHTML = h || ""; return e; },
      BA = FV("bare", { bar: [], land: [] });
    R.glance = FV("glance", []).map(function (g) {
      return { k: txt(hd(g.k)), t: txt(hd(g.t)) };
    });
    R.bar = BA.bar.map(function (b) {
      return { n: clean(b.n), v: b.v, c: b.c.map(Math.round) };
    });
    R.land = BA.land.map(function (x) {
      var p = hd(x.h),
        b = p.querySelector("b"),
        lead = b ? clean(b.textContent) : "",
        all = txt(p);
      return { b: lead, t: lead && all.indexOf(lead) === 0 ? all.slice(lead.length).trim() : all, nt: x.nt, ld: x.ld };
    });
    R.finds = FV("why", []).map(function (f) {
      return { k: txt(hd(f.k)), ps: paras(hd(f.m)) };
    }).filter(function (f) {
      return f.k && f.ps.length;
    });
    var SR = FD.story;''')
r('''    if (!R.story.length) R.story = [].slice.call(P.querySelectorAll(".onel > p")).map(txt).filter(Boolean);''',
  '''    if (!R.story.length) R.story = ((SR && SR.one) || []).map(function (h) { return txt(hd(h)); }).filter(Boolean);''')
r('''    R.first = txt(P.querySelector(".tafm"));
    R.test = txt(P.querySelector(".tatqq"));
    R.rows = [].slice.call(P.querySelectorAll(".tatst .tatr")).map(function (r) {
      var k = txt(r.querySelector(".tatl")),
        items = [];
      [].slice.call(r.children).forEach(function (c) {
        if (c.classList.contains("tatl") || c.classList.contains("tskl") || c.tagName === "DETAILS") return;
        var v''', '''    var TS = (window.gsmFind && window.gsmFind().test) || null;
    TS = (TS && TS.v) || { first: "", test: "", rows: [] };
    R.first = txt(hd(TS.first));
    R.test = txt(hd(TS.test));
    R.rows = TS.rows.map(function (r) {
      var k = txt(hd(r.k)),
        items = [];
      r.items.forEach(function (h) {
        var c = hd(h).firstElementChild;
        if (!c) return;
        var v''')
open(F, 'w').write(s)
print('ok')

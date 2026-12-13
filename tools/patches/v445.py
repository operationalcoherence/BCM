"""v445: the cut audit (claude/cut_audit_2026-12-12_v444.md), approved by Gregory 12 Dec 2026 ("Yes").
Landscape Analysis loses what THE SEVEN QUESTIONS, ANSWERED now says, and what was only inventory or a to-do:
  cut   RISK AFTER THE GOAL (its last line joins the Q.2 row), The whole workbook read as one story (its Taking Action
        line stays under the story), Your own words..., WHAT STANDS OUT (its unmet condition joins the Q.5 row),
        WHAT SHAPE THE LINE MAP MAKES, IN YOUR ANSWERS, NOT ON THE MAP, EMERGING
  trim  the instruction, "Where understanding turns into doing" (bare map reading), WHAT THIS SUGGESTS
  move  IN THE WORDS to Mapping Context (under the answer it names), WHAT YOU LINKED to Mapping Landscape (describe step)
  shrink WHAT IT RESTS ON to one line at the foot of the seven-questions box
The engine still computes everything (Taking Action, search data, the stores); only what the page shows changes.
Run from the repo root."""
P = 'gsm-readable.js'
s = open(P, encoding='utf-8').read()
def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:90], s.count(a))
    s = s.replace(a, b)

rep('t && (t.textContent = "v444"); /* bump with every version */', 't && (t.textContent = "v445"); /* bump with every version */')

# instruction: the old list of contents is gone from the page
rep('<p>Landscape Analysis reveals recurrence in words and phrases used, what stands out, what is pressing, top actions to take, the basis, patterns formed by you, gaps, and patterns among questions. This page',
    '<p>Landscape Analysis answers the seven questions from your notes, reads the landscape they make, and tells the story of what the system is doing and why. This page')
# Mapping Landscape instruction: WHAT YOU LINKED now sits on this page
rep('Your links show in Landscape Analysis, under WHAT YOU LINKED, as part of the larger pattern your answers and notes form.',
    'Your links count toward the larger pattern your answers and notes form; notes that nothing ties to yet are listed here, under WHAT YOU LINKED.')

# bare map reading: the Q.1-Q.4 / Q.5-Q.7 comparison is said by the seven-questions box
rep('        if (cT.length && aT.length) {\n          var lc = lowOf(cT),',
    '        if (0 && cT.length && aT.length) { /* v445: said by THE SEVEN QUESTIONS, ANSWERED */\n          var lc = lowOf(cT),')

# RISK AFTER THE GOAL: no card (Taking Action still tests SS.after; the Q.2 row carries its last line)
rep('      if ("WHERE IT CAN CROSS" === lab) return; /* v275: the ground and the story say it */',
    '      if ("WHERE IT CAN CROSS" === lab) return; /* v275: the ground and the story say it */\n      if ("RISK AFTER THE GOAL" === lab) return; /* v445: the Q.2 row, the Q.5 row and Story 3 say it */')
rep('"This low ground waits where the change would already count as done (RISK AFTER THE GOAL). "',
    '"This low ground waits where the change would already count as done. "')

# the whole workbook read as one story: only its Taking Action line stays, under the story; own words goes
OLD_ONE = '''    rest.forEach(function (c) {
      fd.appendChild(c);
    });
    mt.prepend(fd);
    mt.prepend(box);
    gsmFindOne(fd);
    gsmFindLA();
  }'''
NEW_ONE = '''    rest.forEach(function (c) {
      fd.appendChild(c);
    });
    mt.prepend(fd);
    mt.prepend(box);
    gsmFindOne(fd);
    gsmFindLA();
    /* v445: the fold repeated THE SEVEN QUESTIONS, ANSWERED; its Taking Action line stays under the story */
    try {
      var taL = [].filter.call(fd.querySelectorAll("p"), function (p) { return /^On Taking Action/.test(p.textContent.trim()); })[0];
      taL && (taL.className = "onelta", fd.after(taL));
      fd.parentNode.removeChild(fd);
      [].forEach.call(mt.querySelectorAll(".owm"), function (o) { o.parentNode.removeChild(o); });
    } catch (e) {}
  }'''
rep(OLD_ONE, NEW_ONE, 2)

# WHAT THIS SUGGESTS: keep the hard-ground warning and the tap help; the rest is in the box and the bare map
rep('''          t = "Each question's notes sit somewhere on this landscape, and where they sit says how that part of " + gsmWhose("your", "their", "their") + " thinking feels.";
        hi.p.c[1] &&''', '''          t = ""; /* v445: the high and low ground by question are the Q.2 and Q.4 rows */
        0 && hi.p.c[1] &&''')
rep('''        lo !== hi &&
          lo.p.c[0] + lo.p.c[4] &&''', '''        0 && lo !== hi &&
          lo.p.c[0] + lo.p.c[4] &&''')
rep('''        ind.length &&
          (t +=
            " " +
            (ind.length > 1 ? (["", "", "Two",''', '''        0 && ind.length &&
          (t +=
            " " +
            (ind.length > 1 ? (["", "", "Two",''')
rep('''        return (
          t +
          " Tap a question above the map to see only its notes. With all notes shown, tap the landscape to read what gathers there." +
          (READ.length && !PLACE ? " The numbers mark what stands out on the landscape; tap one, or open the list under the map." : "")
        );''', '''        return (
          t +
          " Tap a question above the map to see only its notes. With all notes shown, tap the landscape to read what gathers there." +
          (READ.length && !PLACE ? " The numbers mark what stands out on the landscape; tap one, or open the list under the map." : "")
        ).trim();''')

# the seven-questions box: Q.2 carries RISK AFTER THE GOAL's last line, Q.5 the condition nothing meets yet
rep('''      if (R.line && late >= 2 && early >= 2) s2 += " It gathers at both ends: near the start, and again close to the goal, so the risk may return after the change is declared.";
      else if (R.line && late > early && late >= 2) s2 += " Its lowest ground lies close to the goal, so the greatest risk may come after the change is declared, not before.";''',
'''      if (R.line && late >= 2 && early >= 2) s2 += " It gathers at both ends: near the start, and again close to the goal, so the risk may return after the change is declared.";
      else if (R.line && late > early && late >= 2) s2 += " Its lowest ground lies close to the goal, so the greatest risk may come after the change is declared, not before.";
      /* v445: RISK AFTER THE GOAL's last line, now that the card is gone */
      if (R.line && late >= 2 && opp.some(function (n) { return n.late && n.em === 4; })) s2 += " Decide early what the goal looks like in how people work, and count it reached only when that shows.";''')
rep('''      if (!String(R.a[q - 1] || "").trim()) { s = "Not answered yet. Answer Q." + q + " on Mapping Context."; tag = ""; }''',
'''      /* v445: WHAT STANDS OUT is gone; a condition the goal needs that nothing designed meets joins Q.5 */
      if (q === 5 && window.gsm445 && window.gsm445.unmet) s += " " + window.gsm445.unmet;
      if (!String(R.a[q - 1] || "").trim()) { s = "Not answered yet. Answer Q." + q + " on Mapping Context."; tag = ""; }''')
rep('''    el.innerHTML = h;
    return el;
  }
  var css = "#gsm .sevq{''', '''    el.innerHTML = h;
    el.dataset.u = (window.gsm445 && window.gsm445.unmet) || "";
    return el;
  }
  var css = "#gsm .sevq{''')

# the Q.2 row's one "will" (condwords, exposed once the box is read on fuel_break_20)
rep('" It is strongest near the start, so the first moves will meet the most of it."', '" It is strongest near the start, so the first moves may meet the most of it."')

# the cut module
s = s.rstrip('\n') + '''

/* v445 (Gregory, 12 Dec 2026, "Yes" to the cut audit, claude/cut_audit_2026-12-12_v444.md): with THE SEVEN
   QUESTIONS, ANSWERED at the top, Landscape Analysis drops what it repeats and what was only inventory. The sections
   are still built (Taking Action, search data and the stores read them as they are made); this takes them off the
   page after each draw. Two are moved, not cut: IN THE WORDS goes under the answer it names on Mapping Context, and
   WHAT YOU LINKED to the describe step on Mapping Landscape. WHAT IT RESTS ON becomes one line under the box. */
(function () {
  var CUT = ["WHAT STANDS OUT", "IN THE WORDS", "WHAT SHAPE THE LINE MAP MAKES", "IN YOUR ANSWERS, NOT ON THE MAP", "WHAT IT RESTS ON", "WHAT YOU LINKED"];
  window.gsm445 = { unmet: "", words: "", wordsQ: 0, linked: "", rests: "" };
  function lab(pl) { var sp = pl.querySelector("span"); return String((sp || pl).textContent || "").replace(/\\s+/g, " ").trim(); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); }
  function paras(sec) {
    var f = sec && sec.querySelector(".fstory");
    return f ? [].map.call(f.querySelectorAll("p"), function (p) { return p.textContent.replace(/\\s+/g, " ").trim(); }).filter(Boolean) : [];
  }
  function take(P) {
    var G = window.gsm445, got = {};
    [].slice.call(P.querySelectorAll(":scope > .plab")).forEach(function (pl) {
      var L = lab(pl);
      if (CUT.indexOf(L) < 0) return;
      var sec = pl.nextElementSibling && pl.nextElementSibling.classList.contains("secb") ? pl.nextElementSibling : null;
      got[L] = sec || pl;
      sec && sec.parentNode.removeChild(sec);
      pl.parentNode.removeChild(pl);
    });
    if (got["WHAT STANDS OUT"]) {
      var u = "";
      paras(got["WHAT STANDS OUT"]).some(function (p) {
        var m = /^[^.]*? (?:is a condition|are conditions) the goal needs, and nothing [^.]*? meets (?:it|them) yet\\./.exec(p);
        return m && (u = m[0]);
      });
      G.unmet = u;
    }
    if (got["IN THE WORDS"]) {
      var w = paras(got["IN THE WORDS"]), m = /\\bQ\\.(\\d)\\b/.exec(got["IN THE WORDS"].textContent || "");
      G.words = w.join(" ");
      G.wordsQ = w.length ? (m ? +m[1] : 7) : 0;
    }
    var lk = got["WHAT YOU LINKED"], lp = paras(lk), ids = "";
    if (lk) {
      var mm = /\\(((?:[NP]\\d+(?: \\(place\\))?, )*[NP]\\d+(?: \\(place\\))?)\\)/.exec(lk.textContent || "");
      ids = mm ? mm[1] : "";
    }
    lk && (G.linked = lp.length ? lp.join(" ") + (ids ? " (" + ids + ")" : "") : "");
    if (got["WHAT IT RESTS ON"]) {
      var rs = paras(got["WHAT IT RESTS ON"]);
      G.rests = rs.length ? [rs[0].split(/(?<=\\.)\\s+/)[0]].concat(rs.slice(1)).join(" ") : "";
    }
  }
  function placeMoved() {
    var G = window.gsm445;
    [].forEach.call(document.querySelectorAll("#gsm .c445w"), function (e) {
      var keep = G.words && e.dataset.q === String(G.wordsQ) && e.dataset.t === G.words;
      keep || e.parentNode.removeChild(e);
    });
    if (G.words && !document.querySelector("#gsm .c445w")) {
      var b = document.querySelector('#gsm-qs .qa[data-i="' + (G.wordsQ - 1) + '"] .body');
      if (b) {
        var d = document.createElement("div");
        d.className = "c445w whohelp";
        d.dataset.q = String(G.wordsQ);
        d.dataset.t = G.words;
        d.innerHTML = "<b>IN THE WORDS</b> " + esc(G.words);
        var ta = b.querySelector("textarea");
        ta ? ta.after(d) : b.appendChild(d);
      }
    }
    var host = document.querySelector("#gsm .dnhead"), ex = document.querySelector("#gsm .c445l");
    ex && (!G.linked || ex.dataset.t !== G.linked) && (ex.parentNode.removeChild(ex), ex = null);
    if (G.linked && !ex && host) {
      var l = document.createElement("div");
      l.className = "c445l whohelp";
      l.dataset.t = G.linked;
      l.innerHTML = "<b>WHAT YOU LINKED</b> " + esc(G.linked);
      host.appendChild(l);
    }
  }
  function foot(P) {
    var G = window.gsm445, sq = P.querySelector(".sevq");
    if (!sq) return;
    if ((sq.dataset.u || "") !== G.unmet) { sq.parentNode.removeChild(sq); return; } /* the box redraws with the Q.5 line */
    var r = sq.querySelector(".c445r");
    r && r.dataset.t !== G.rests && (r.parentNode.removeChild(r), r = null);
    if (G.rests && !r) {
      r = document.createElement("div");
      r.className = "c445r";
      r.dataset.t = G.rests;
      r.innerHTML = "<b>WHAT IT RESTS ON</b> " + esc(G.rests);
      sq.appendChild(r);
    }
  }
  function place() {
    var P = document.getElementById("gsm-pat");
    if (!P) return false;
    if (!document.getElementById("gsm-c445-css")) {
      var st = document.createElement("style");
      st.id = "gsm-c445-css";
      st.textContent = "#gsm .c445r{border-top:1px solid #eee;padding:8px 0 0;margin-top:2px;font-size:12.5px;line-height:1.45;color:#666}#gsm .c445r b,#gsm .c445w b,#gsm .c445l b{font-size:10.5px;letter-spacing:.14em;color:#444;margin-right:4px}" +
        "#gsm .c445w{margin:8px 0 2px}#gsm .c445l{margin:8px 0 4px;padding:6px 10px;border-left:3px solid #222}#gsm .onelta{font-size:15px;line-height:1.55;margin:10px 0 4px}";
      document.head.appendChild(st);
    }
    var busy = false;
    function sync() {
      if (busy) return;
      busy = true;
      try {
        var g = P.querySelector(".glance");
        if (g && !g.classList.contains("c445")) {
          var G0 = window.gsm445;
          G0.unmet = G0.words = G0.linked = G0.rests = "";
          G0.wordsQ = 0;
          take(P);
          g.classList.add("c445");
        } else if (!g) {
          var G = window.gsm445;
          G.unmet = G.words = G.linked = G.rests = "";
          G.wordsQ = 0;
        }
        /* a late draw of one section (after the box was read) is taken off too */
        [].slice.call(P.querySelectorAll(":scope > .plab")).some(function (pl) { return CUT.indexOf(lab(pl)) >= 0; }) && take(P);
        foot(P);
        placeMoved();
      } catch (e) {}
      busy = false;
    }
    new MutationObserver(sync).observe(P, { childList: true, subtree: true });
    sync();
    setInterval(function () { try { placeMoved(); } catch (e) {} }, 1500);
    return true;
  }
  var tries = 0,
    tm = setInterval(function () {
      (place() || ++tries > 240) && clearInterval(tm);
    }, 250);
})();
'''
open(P, 'w', encoding='utf-8').write(s)
print("v445 patched")

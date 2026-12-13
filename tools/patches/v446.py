"""v446 (Gregory, 12 Dec 2026: "do 2 and 3 now"): THE SEVEN QUESTIONS, ANSWERED reads meaning, not only emotion and
place, and each row opens its full story.
  - meaning: each row adds one sentence from the shared findings (gsmFind): what each part of the hold protects (Q.1),
    what the opposition is aimed at (Q.2), what the support gathers around (Q.3), which conditions the resistance is
    about (Q.4), who the design turns on and whether they are trusted (Q.5, the 20 Nov "designers are the obstacle"),
    the organization running two ways (Q.6), and what the support needs to last (Q.7).
  - full story: a "The full story" fold under each row, in prose, from the same findings; it never repeats the row.
The page's box and the PDF Summary carry the meaning sentence (same builder). Run from the repo root."""
P = 'gsm-readable.js'
s = open(P, encoding='utf-8').read()
def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:90], s.count(a))
    s = s.replace(a, b)

rep('t && (t.textContent = "v445"); /* bump with every version */', 't && (t.textContent = "v446"); /* bump with every version */')

# meaning and the full story, from the shared findings
rep('''  /* the context you've grasped */
  function ctx(R, q) {''', '''  /* v446: meaning, read from the shared findings (gsmFind), and each row's full story */
  function FV(k) {
    try { var F = window.gsmFind && window.gsmFind(); return F && F[k] ? F[k].v : null; } catch (e) { return null; }
  }
  function plain(h) {
    var d = document.createElement("div");
    d.innerHTML = String(h || "").replace(/<\\/(p|div|li)>/g, "</$1> ");
    [].forEach.call(d.querySelectorAll(".srnb,.tatqw"), function (x) { x.parentNode.removeChild(x); });
    return d.textContent.replace(/\\s+/g, " ").trim();
  }
  function why(k) {
    var W = FV("why") || [], w = W.filter(function (x) { return x && x.k === k; })[0];
    return w ? plain(w.m) : "";
  }
  var NUMW = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
  function nw(n) { return NUMW[n] || String(n); }
  function sents(t, n) {
    var L = String(t || "").match(/[^.!?]+(?:\\([^)]*\\))?[^.!?]*[.!?]+/g) || [];
    return L.slice(0, n).join(" ").replace(/\\s+/g, " ").trim();
  }
  function chap() { var A = FV("storyAt"); return (A && A.chapters) || []; }
  function mean(q) {
    var row = "", fold = [];
    try {
      if (q === 1) {
        var T = FV("tension"), S = FV("story");
        T && T.parts && (row = "Underneath, each part of what holds it protects something of its own: " + T.parts + ".");
        S && S.summary && S.summary[1] && fold.push(plain(S.summary[1]));
      } else if (q === 2) {
        var ST = FV("structure"), tg = (ST && ST.targets) || [];
        tg.slice().sort(function (a, b) { return (b.groups || []).length - (a.groups || []).length; }).slice(0, 1).forEach(function (t) {
          var G = (t.groups || []).slice().sort(function (a, b) { return (b.notes || []).length - (a.notes || []).length; });
          G.length >= 2 && (row = cap(EN[t.em]) + " here is aimed at " + nw(G.length) + " different things, " + (G[0].show || G[0].full) + " most of all, so no single answer is likely to reach it.");
        });
        tg.forEach(function (t) { t.say && fold.push(plain(t.say)); });
        var lp = why("A LOOP BETWEEN GROUPS");
        lp && fold.push(lp);
        chap().forEach(function (c) { c.tell && fold.push(plain(c.tell)); });
      } else if (q === 3) {
        var pos = chap().map(function (c) { return plain(c.pos); }).filter(Boolean), m = null;
        pos.some(function (p) { return (m = /acceptance has (?:gathered|formed) around ([^.:]+?)[.:]/.exec(p)); });
        m && (row = "The support gathers around " + m[1].replace(/^(the )?/, "") + ".");
        var op = why("THE OPPORTUNITY");
        op && fold.push(op);
        pos.forEach(function (p) { fold.push(p); });
      } else if (q === 4) {
        var CN = (FV("conditions") || []).filter(function (c) { return RES.indexOf(c.em) >= 0 && c.name; })
          .sort(function (a, b) { return ((b.held && b.held.w) || 0) - ((a.held && a.held.w) || 0) || String(a.name).localeCompare(String(b.name)); });
        var top = CN.slice(0, 3).map(function (c) { return c.name; });
        top.length && (row = "The resistance is mostly about " + list(top) + ": these are the conditions to change, since the emotions about them change only when they do (Poerksen, 2004; Maturana & Poerksen, 2011).");
        CN.length && fold.push(CN.slice(0, 4).map(function (c, i) {
          var n = (c.ids || []).length, ems = [];
          (c.ids || []).forEach(function (id) { var e = c.emOf && c.emOf[id]; e != null && ems.indexOf(EN[e]) < 0 && ems.push(EN[e]); });
          return (i ? "" : "Taken one at a time, ") + c.name + " is named in " + nw(n) + (n === 1 ? " note" : " notes") + (ems.length ? ", with " + list(ems) : "");
        }).join("; ") + ".");
        var c0 = chap()[0];
        c0 && c0.ridge && fold.push(plain(c0.ridge));
      } else if (q === 5) {
        var ws = why("WHO STANDS WHERE");
        ws && (row = sents(ws, 1), fold.push(sents(ws.slice(row.length), 3)));
        var T5 = FV("tension");
        T5 && T5.lv && T5.lv.length && fold.push("Your own answers already reach part of what the resistance protects: " + list(T5.lv) + ".");
      } else if (q === 6) {
        var md = why("TWO WAYS OF RUNNING");
        if (md) {
          row = "Your answers describe the organization running in two ways, so what has to change depends on which ways stay.";
          var mdr = md.replace(/Which ways stay\\?[\\s\\S]*$/, "").split("\u201d").pop().trim(),
            w12 = /Way 1 (.+?)\\s*Way 2 (.+?)\\s*\u201c/.exec(md);
          mdr && fold.push((w12 ? "Way 1 runs " + w12[1].replace(/[.\\s]+$/, "") + ", and way 2 " + w12[2].replace(/[.\\s]+$/, "") + ". " : "") + mdr);
        }
        var T6 = FV("test");
        md && T6 && T6.first && fold.push(plain(T6.first)); /* without two ways, the first move goes under Q.7 */
      } else if (q === 7) {
        var S7 = FV("story") || {}, p7 = [].concat(S7.summary || [], (S7.stories || []).map(function (x) { return [].concat(x.text || []).join(" "); })).map(plain).join(" "),
          m7 = /it lasts only as long as ([^.]+)\\./.exec(p7);
        m7 && (row = "What you build on does not hold on its own (Vigneaux, 2026): it lasts only as long as " + m7[1] + ".");
        var ch = [/It can be lost [^.]+\\./.exec(p7), /it is lost [^.]+\\./.exec(p7)].filter(Boolean).map(function (x) { return x[0]; });
        ch.length && fold.push(cap(ch[0].replace(/^(It|it) is lost /, "It can be lost ")));
        var T7 = FV("test");
        T7 && T7.first && q === 7 && !why("TWO WAYS OF RUNNING") && fold.push(plain(T7.first));
      }
    } catch (e) {}
    var seen = {};
    fold = fold.filter(function (p) {
      p = String(p || "").trim();
      if (!p || seen[p] || (row && p.indexOf(row) >= 0) || (row && row.indexOf(p) >= 0)) return false;
      return (seen[p] = 1);
    });
    if (window.gsmWhose && window.gsmWhose("y", "p", "p") !== "y") row = row.replace(/^Your answers/, "The answers").replace(/Your own answers/, "The answers");
    return { row: row, fold: fold };
  }
  function msig() {
    return ["tension", "structure", "why", "storyAt", "conditions", "test", "story", "glance"].map(function (k) { return JSON.stringify(FV(k) || "").length; }).join(".");
  }
  window.gsmSevenMean = mean;
  /* the context you've grasped */
  function ctx(R, q) {''')

rep('''      if (q === 5 && window.gsm445 && window.gsm445.unmet) s += " " + window.gsm445.unmet;
      if (!String(R.a[q - 1] || "").trim()) { s = "Not answered yet. Answer Q." + q + " on Mapping Context."; tag = ""; }
      h += '<div class="sqr"><div class="sqq">Q.' + q + " " + QS[q - 1] + tag + '</div><p class="sqa">' + s + "</p></div>";''',
'''      if (q === 5 && window.gsm445 && window.gsm445.unmet) s += " " + window.gsm445.unmet;
      var MN = Q.length ? mean(q) : { row: "", fold: [] }, fd = ""; /* no notes for the question: nothing to read */
      MN.row && (s += " " + MN.row);
      MN.fold.length && (fd = '<details class="more sqf"><summary>The full story</summary><div class="sqfb">' + MN.fold.map(function (p) { return "<p>" + p.replace(/[&<>]/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }) + "</p>"; }).join("") + "</div></details>");
      if (!String(R.a[q - 1] || "").trim()) { s = "Not answered yet. Answer Q." + q + " on Mapping Context."; tag = ""; fd = ""; }
      h += '<div class="sqr"><div class="sqq">Q.' + q + " " + QS[q - 1] + tag + '</div><p class="sqa">' + s + "</p>" + fd + "</div>";''')

rep('''        return String((D.m || []).length) + "|" + JSON.stringify(D.a).length + "|" + JSON.stringify((D.m || []).map(function (r) { return [r[0], r[1], r[2], r[5]]; })).length;''',
'''        return String((D.m || []).length) + "|" + JSON.stringify(D.a).length + "|" + JSON.stringify((D.m || []).map(function (r) { return [r[0], r[1], r[2], r[5]]; })).length + "|" + msig();''')

rep('''"#gsm:not(.onan) .sevq{display:none}@media print{#gsm .sevq{break-inside:avoid}}";''',
'''"#gsm .sqf{margin:2px 0 0}#gsm .sqf>summary{margin:6px 0 2px!important;font-size:12.5px!important;padding:3px 11px 3px 9px!important}#gsm .sqfb{border-left:2px solid #ddd;padding:2px 0 2px 10px;margin:4px 0 2px}#gsm .sqfb p{margin:0 0 7px;font-size:14px;line-height:1.5;color:#333}" +
    "#gsm:not(.onan) .sevq{display:none}@media print{#gsm .sevq{break-inside:avoid}}";''')

open(P, 'w', encoding='utf-8').write(s)
print("v446 patched")

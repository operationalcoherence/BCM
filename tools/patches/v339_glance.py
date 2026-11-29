"""v339: Project at a glance made short and visual (Gregory, 29 Nov 2026: "12 scrolls ... insane for a UI that is
supposed to deliver value over length"; "show only the story on one page: the overview").
- The story shows once: AT A GLANCE (the same sentence again) is no longer copied above it.
- Three tiles at the top: people, how far, emotion. The voices as a compact grid.
- The 3D's legend and its full reading fold; the agree/split readings and COMPARE TWO fold; the chart uses the map's
  help and hinder colours.
- "Open everyone's workbooks together in full" goes (the Pattern Analysis tab does it), and so does "Patterns
  suggests; you decide." (his rule: once, in the opening note of the reading pages)."""
P = 'gsm-readable.js'; s = open(P).read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:90]); s = s.replace(a, b)

# ---- readHtml ----
a0 = s.index('  function readHtml() {'); a1 = s.index('  function draw() {', a0)
s = s[:a0] + r'''  function readHtml() {
    var all = dash.rows.filter(function (r) { return r.ok; });
    if (!all.length) return "";
    var rows = vrows(),
      vs = [];
    all.forEach(function (r) {
      var v = r.voice || "No voice";
      vs.indexOf(v) < 0 && vs.push(v);
    });
    dash.voice && vs.indexOf(dash.voice) < 0 && (dash.voice = "");
    rows = vrows();
    var ans = [0, 0, 0, 0, 0, 0, 0];
    rows.forEach(function (r) {
      for (var i = 0; i < 7; i++) String((r.w.a || [])[i] || "").trim() && (ans[i] = 1);
    });
    var nq = ans.reduce(function (a, b) { return a + b; }, 0),
      h = '<div class="rdg">';
    vs.length > 1 &&
      (h += '<div class="vfl" role="group" aria-label="Voice"><button type="button" data-l="rvoice" data-v=""' + (dash.voice ? "" : ' class="on" aria-pressed="true"') + ">Every voice</button>" +
        vs.map(function (v) { return '<button type="button" data-l="rvoice" data-v="' + esc(v) + '"' + (dash.voice === v ? ' class="on" aria-pressed="true"' : "") + ">" + esc(v) + "</button>"; }).join("") + "</div>");
    h += tilesHtml(rows) + "</div>";
    h +=
      nq === 7
        ? '<div id="gsm-lpeek-slot"></div>'
        : '<div class="lh" style="margin:8px 0 0">The story and the landscape in 3D show here once each of the seven questions has an answer from someone; so far ' + nq + " of 7 do." +
          (rows.some(function (r) { return r.notes; }) ? "" : " Nobody has written a note yet, so there is no landscape.") + "</div>";
    h += '<div class="rdg rdg2">';
    var V = byVoice(rows).filter(function (v) { return v.n; });
    V.length >= 2 && (h += '<div class="rh">EMOTION BY VOICE</div>' + voiceHtml(rows));
    if (rows.length < 2) h += '<div class="lh" style="margin-top:8px">WHERE THEY AGREE and WHERE THEY SPLIT need at least two people' + (dash.voice ? " in this voice" : "") + ".</div>";
    else h += '<div class="rh">WHERE THEY AGREE AND SPLIT</div>' + splitChart(shared(rows));
    var gp = gapsHtml(rows);
    h += /Nothing stands out as missing/.test(gp) ? '<div class="lh" style="margin-top:12px"><b>What nobody has said yet:</b> nothing stands out as missing.</div>' : '<div class="rh">WHAT NOBODY HAS SAID YET</div>' + gp;
    var cm = cmpHtml(rows);
    cm && (h += '<details class="rfold" data-k="cmp"><summary>COMPARE TWO PEOPLE OR VOICES</summary>' + cm.replace('<div class="rh">COMPARE TWO</div>', "") + "</details>");
    return h + "</div>";
  }
  /* v339: three tiles at the top of At a glance: who, how far, and the emotion across them */
  function tilesHtml(rows) {
    var n = rows.length,
      now = rows.filter(isNow).length,
      fin = rows.filter(function (r) { return r.ok && r.answered === 7; }).length,
      c = [0, 0, 0, 0, 0, 0, 0],
      g = 0,
      m = mixOf(rows),
      order = [1, 3, 2, 0, 4];
    rows.forEach(function (r) {
      for (var i = 0; i < 7; i++) r.qa[i] && c[i]++;
      r.qa.slice(0, 4).every(Boolean) && g++;
    });
    var top = order.filter(function (i) { return m.c[i]; }).sort(function (a, b) { return m.c[b] - m.c[a]; });
    return (
      '<div class="gtiles">' +
      '<div class="gti"><div class="gtl">PEOPLE</div><div class="gtn">' + n + "</div>" +
      '<div class="lh">' + now + " working now · " + fin + " finished</div></div>" +
      '<div class="gti"><div class="gtl">HOW FAR</div><div class="gtq" role="img" aria-label="' +
      esc("How many have answered each question: " + c.map(function (v, i) { return "Q." + (i + 1) + " " + v; }).join(", ")) + '">' +
      c.map(function (v, i) {
        return '<span title="Q.' + (i + 1) + ": " + v + '"><b class="' + (i < 4 ? "s1" : "s2") + '" style="height:' + (n ? Math.max(4, Math.round((100 * v) / n)) : 0) + '%"></b><i>' + (i + 1) + "</i></span>";
      }).join("") +
      '</div><div class="lh">' + g + " of " + n + " have grasped the context (Q.1 to Q.4)</div></div>" +
      '<div class="gti"><div class="gtl">EMOTION</div>' +
      (m.n
        ? '<div class="ebar gtb" aria-hidden="true">' + order.map(function (i) { return m.c[i] ? '<span style="width:' + (100 * m.c[i]) / m.n + "%;background:" + EMOS[i][1] + '"></span>' : ""; }).join("") + "</div>" +
          '<div class="lh">' + top.slice(0, 3).map(function (i) { return '<span class="esw" style="background:' + EMOS[i][1] + '"></span>' + EMOS[i][0] + " " + Math.round((100 * m.c[i]) / m.n) + "%"; }).join(" · ") + "</div>" +
          '<div class="lh">' + m.n + " notes with an emotion</div>"
        : '<div class="lh">No emotion marked yet.</div>') +
      "</div></div>"
    );
  }
''' + s[a1:]

# ---- voices: a compact grid, no Whole project row (the tile has it) ----
rep("""    var h = (V.length >= 2 ? [W] : []).concat(V).map(function (v) {
      var order = [1, 3, 2, 0, 4];
      return (
        '<div class="evr"><b>' + esc(v.k) + '</b> <span class="lh">' + v.ppl + (v.ppl === 1 ? " person" : " people") + ", " + v.n + (v.n === 1 ? " note" : " notes") + " with an emotion</span>" +
        '<div class="ebar" aria-hidden="true">' + order.map(function (i) { return v.c[i] ? '<span style="width:' + (100 * v.c[i]) / v.n + "%;background:" + EMOS[i][1] + '"></span>' : ""; }).join("") + "</div>" +
        '<div class="lh">' + order.filter(function (i) { return v.c[i]; }).map(function (i) { return EMOS[i][0] + " " + Math.round((100 * v.c[i]) / v.n) + "%"; }).join(", ") + "</div></div>"
      );
    }).join("");""", """    var h = '<div class="evg">' + V.map(function (v) {
      var order = [1, 3, 2, 0, 4];
      return (
        '<div class="evr"><b>' + esc(v.k) + '</b> <span class="lh">' + v.ppl + (v.ppl === 1 ? " person" : " people") + "</span>" +
        '<div class="ebar" aria-hidden="true">' + order.map(function (i) { return v.c[i] ? '<span style="width:' + (100 * v.c[i]) / v.n + "%;background:" + EMOS[i][1] + '"></span>' : ""; }).join("") + "</div>" +
        '<div class="lh">' + order.filter(function (i) { return v.c[i]; }).map(function (i) { return EMOS[i][0] + " " + Math.round((100 * v.c[i]) / v.n) + "%"; }).join(", ") + "</div></div>"
      );
    }).join("") + "</div>";""")

# ---- the agree/split chart: map colours, a short intro, readings folded ----
rep('var SIDEC = { help: ["#2f6f9f", "helps the goal"], hinder: ["#e0892c", "hinders the goal"]', 'var SIDEC = { help: ["#1f6f66", "helps the goal"], hinder: ["#8a2a22", "hinders the goal"]')
rep("""'<div class="lh" style="margin:2px 0 6px">Each bar is something two or more people name in their own words. Its length is how many people; its colours, which side of the line they put it on. The numbered readings under the chart say what each one means, with everyone\\u2019s words.</div>' +""",
    """'<div class="lh" style="margin:2px 0 6px">Each bar is something two or more people name in their own words: its length is how many people, its colours which side of the line they put it on. Tap one to read it.</div>' +""")
rep("""'<a class="rbr ' + it.k + '" href="#gsm-rb' + it.i + '">""", """'<a class="rbr ' + it.k + '" data-l="rbr" href="#gsm-rb' + it.i + '">""")
rep("""    return h + list("split", "WHERE THEY SPLIT") + list("agree", "WHERE THEY AGREE");""",
    """    return h + '<details class="rfold" data-k="rbx"><summary>What each one means, in everyone\\u2019s words</summary>' + list("split", "WHERE THEY SPLIT") + list("agree", "WHERE THEY AGREE") + "</details>";""")
rep("""    else if (k === "rtog") openTogether();""", """    else if (k === "rtog") openTogether();
    else if (k === "rbr") {
      var rf = document.querySelector('#gsm-ldash details.rfold[data-k="rbx"]');
      rf && (rf.open = true);
    }""")

# ---- folds keep their state when the dashboard is drawn again ----
rep("""    var t = document.createElement("div");
    t.innerHTML = dashHtml();""", """    var keep = {};
    [].forEach.call(el.querySelectorAll("details[data-k]"), function (d) { keep[d.getAttribute("data-k")] = d.open; });
    var t = document.createElement("div");
    t.innerHTML = dashHtml();
    [].forEach.call(t.querySelectorAll("details[data-k]"), function (d) { var k = d.getAttribute("data-k"); k in keep && (d.open = keep[k]); });""")

# ---- the frame: the story first, then the 3D; AT A GLANCE not copied (the story says it) ----
rep("""      '<div class="pkgl"></div><div class="rh pkgh" style="display:none">THE LANDSCAPE THEY MAKE TOGETHER</div>' +
      '<iframe class="pkfr" title="The landscape they make together, in 3D" style="display:block;width:100%;height:0;border:0" tabindex="0"></iframe>' +
      '<div class="pkstory"></div>';""", """      '<div class="pkstory"></div><div class="rh pkgh" style="display:none">THE LANDSCAPE THEY MAKE TOGETHER</div>' +
      '<iframe class="pkfr" title="The landscape they make together, in 3D" style="display:block;width:100%;height:0;border:0" tabindex="0"></iframe>';""")
rep("""    /* AT A GLANCE, as Pattern Analysis has it */
    var g = gl.cloneNode(true);
    g.querySelectorAll("[id]").forEach(function (x) { x.removeAttribute("id"); });
    K.querySelector(".pkgl").appendChild(g);
""", """    /* v339: AT A GLANCE is not copied: it is the story's own sentence, and the story shows below */
""")
# fold the 3D's legend and its full reading inside the frame
rep("""      var fit = function () {
        hide();""", """      /* v339: the legend and the landscape's full reading fold (closed); the tap reading above them stays */
      var fold = function () {
        var lg = box.querySelector(".grleg");
        if (lg && !lg.querySelector("details")) {
          var b0 = lg.querySelector(":scope > b");
          b0 && lg.removeChild(b0);
          lg.innerHTML = '<details class="grlf"><summary>Legend</summary>' + lg.innerHTML + "</details>";
        }
        var rr = box.querySelector(".brr");
        if (rr && !(rr.parentNode && rr.parentNode.classList && rr.parentNode.classList.contains("pkrr"))) {
          var dd = d.createElement("details");
          dd.className = "pkrr";
          dd.innerHTML = '<summary style="cursor:pointer;font:13px Questrial,Helvetica,Arial,sans-serif;color:#111;text-decoration:underline;margin:8px 0 2px">Read the landscape in full</summary>';
          rr.parentNode.insertBefore(dd, rr);
          dd.appendChild(rr);
        }
      };
      var fit = function () {
        hide();
        fold();""")
rep("""      sm && (sm.textContent = "THE STORY SO FAR");""", """      sm && (sm.textContent = "THE STORY SO FAR");
      /* v339: the story leads the page: its own heading, not a fold */
      sm && sm.parentNode.removeChild(sm);""")
rep('''      K.querySelector(".pkstory").appendChild(sc);''', '''      var sh = document.createElement("div");
      sh.className = "rh";
      sh.textContent = "THE STORY SO FAR";
      K.querySelector(".pkstory").appendChild(sh);
      K.querySelector(".pkstory").appendChild(sc);''')

# ---- CSS ----
rep('''    "#gsm-lead #gsm-lpeek .pkstory{margin:14px 0 0}#gsm-lead #gsm-lpeek .pkstory details{margin-bottom:8px}" +''',
    '''    "#gsm-lead #gsm-lpeek .pkstory{margin:14px 0 0}#gsm-lead #gsm-lpeek .pkstory details{margin-bottom:8px}" +
    "#gsm-lead #gsm-lpeek .pkstory>details>.stories>.stsn{margin-top:0}#gsm-lead #gsm-lpeek .pkstory>details{border:0;padding:0}" +
    "#gsm-lead .gtiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:4px 0 6px}" +
    "#gsm-lead .gti{border:1.5px solid #222;padding:10px 12px 9px;background:#fff;min-width:0}#gsm-lead .gti .lh{margin:3px 0 0;font-size:12.5px}" +
    "#gsm-lead .gtl{font-weight:700;letter-spacing:.14em;font-size:10.5px;color:#444;margin:0 0 6px}#gsm-lead .gtn{font-size:34px;line-height:1;font-weight:700}" +
    "#gsm-lead .gtq{display:flex;gap:3px;height:44px;align-items:flex-end}#gsm-lead .gtq span{flex:1;display:flex;flex-direction:column;justify-content:flex-end;height:100%;position:relative;background:#f1efe9;padding-bottom:13px}" +
    "#gsm-lead .gtq b{display:block;background:#222}#gsm-lead .gtq b.s2{background:#7a7a7a}#gsm-lead .gtq i{position:absolute;bottom:0;left:0;right:0;text-align:center;font:10px Helvetica,Arial,sans-serif;font-style:normal;color:#666;background:#fff}" +
    "#gsm-lead .ebar.gtb{height:20px;max-width:none;margin:2px 0 4px}#gsm-lead .gti .esw{margin-left:0}" +
    "#gsm-lead .evg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:2px 18px}#gsm-lead .evg .evr{margin:4px 0}#gsm-lead .evg .ebar{max-width:none}" +
    "#gsm-lead details.rfold{margin:10px 0 0}#gsm-lead details.rfold>summary{cursor:pointer;font-size:13.5px;text-decoration:underline;margin:4px 0}" +
    "#gsm-lead details.rfold[data-k=cmp]>summary{text-decoration:none;font-weight:700;letter-spacing:.12em;font-size:11.5px;margin-top:14px}#gsm-lead details.rfold[data-k=cmp]>summary::after{content:' +';font-weight:400}#gsm-lead details.rfold[data-k=cmp][open]>summary::after{content:' \\\\2212'}" +
    "#gsm-lead .etake{margin:8px 0 12px;align-items:center}" +
    "@media (max-width:600px){#gsm-lead .gtiles{grid-template-columns:1fr 1fr}#gsm-lead .gti:last-child{grid-column:1 / -1}#gsm-lead .evg{grid-template-columns:1fr}}" +''')
open(P, 'w').write(s); print('ok')

  /* v461 (Gregory, 15 Dec 2026, 16:55: "just really long, void of imagery essentially for a visual-based web app, has no real
     cover page ... make it a short deliverable. Im thinking 15 pages", with the stories and the main strategies and
     programs, not every step): the report. The long one (v460) stays as the full record. */
  async function pic(url) {
    return new Promise(function (r) {
      var i = new Image();
      i.onload = function () { r(i); };
      i.onerror = function () { r(null); };
      i.src = url;
    });
  }
  /* a map without its empty margins */
  async function trim(im) {
    var i = im && (await pic(im.url));
    if (!i) return im;
    var c = document.createElement("canvas"), w = (c.width = i.naturalWidth), h = (c.height = i.naturalHeight), g = c.getContext("2d");
    g.drawImage(i, 0, 0);
    var d = g.getImageData(0, 0, w, h).data, x0 = w, x1 = 0, y0 = h, y1 = 0;
    for (var y = 0; y < h; y += 2)
      for (var x = 0; x < w; x += 2) {
        var p = 4 * (y * w + x);
        if (Math.min(d[p], d[p + 1], d[p + 2]) < 225) x < x0 && (x0 = x), x > x1 && (x1 = x), y < y0 && (y0 = y), y > y1 && (y1 = y);
      }
    if (x1 - x0 < 40 || y1 - y0 < 40) return im;
    return cut(i, x0 - 6, y0 - 6, x1 - x0 + 12, y1 - y0 + 12);
  }
  function cut(i, x, y, w, h) {
    x = Math.max(0, Math.round(x)); y = Math.max(0, Math.round(y));
    w = Math.min(i.naturalWidth - x, Math.round(w)); h = Math.min(i.naturalHeight - y, Math.round(h));
    var c = document.createElement("canvas"), g = c.getContext("2d");
    c.width = w; c.height = h;
    g.fillStyle = "#fff"; g.fillRect(0, 0, w, h);
    g.drawImage(i, x, y, w, h, 0, 0, w, h);
    return { url: c.toDataURL("image/jpeg", 0.9), w: w, h: h };
  }
  async function buildShort(R, font) {
    var doc = new window.jspdf.jsPDF({ unit: "pt", format: "letter" }), Q = false, W = PAGE_W, H = PAGE_H, M = 50, CW = W - 2 * M;
    if (font)
      try {
        doc.addFileToVFS("Questrial-Regular.ttf", font);
        doc.addFont("Questrial-Regular.ttf", "Questrial", "normal");
        Q = true;
      } catch (e) {}
    var date = new Date().toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
    function F(b, size, col) {
      b ? doc.setFont("helvetica", "bold") : doc.setFont(Q ? "Questrial" : "helvetica", "normal");
      doc.setFontSize(size);
      doc.setTextColor.apply(doc, col || BODY);
    }
    function T(t, x, y, w, size, o) {
      o = o || {};
      F(o.b, size, o.col);
      var lh = size * (o.lh || 1.42), L = doc.splitTextToSize(clean(t), w);
      if (o.max && L.length > o.max) {
        /* whole sentences only: never a sentence cut in two */
        var S = clean(t).split(/(?<=[.!?]["”]?)\s+(?=[A-Z“"])/);
        while (S.length > 1 && L.length > o.max) S.pop(), (L = doc.splitTextToSize(S.join(" "), w));
      }
      o.dry || L.forEach(function (l, i) { doc.text(l, x, y + size * 0.8 + i * lh); });
      return y + L.length * lh;
    }
    function K(t, x, y, col) {
      F(1, 7.5, col || ACC);
      doc.setCharSpace(1.3);
      doc.text(clean(t).toUpperCase(), x, y + 6);
      doc.setCharSpace(0);
      return y + 15;
    }
    function box(c, x, y, w, h) {
      doc.setFillColor.apply(doc, c);
      doc.rect(x, y, w, h, "F");
    }
    function bar(x, y, w, h) {
      var t = R.bar.reduce(function (a, b) { return a + b.v; }, 0) || 1;
      R.bar.forEach(function (b) {
        box(b.c, x, y, (w * b.v) / t + 0.4, h);
        x += (w * b.v) / t;
      });
    }
    function img(im, x, y, w, h) {
      /* fitted inside the space, centered */
      if (!im) return y;
      var k = Math.min(w / im.w, h / im.h), a = im.w * k, b = im.h * k;
      doc.addImage(im.url, /png/.test(im.url.slice(0, 20)) ? "PNG" : "JPEG", x + (w - a) / 2, y, a, b, undefined, "FAST");
      return y + b;
    }
    /* filled edge to edge, cropped to the space */
    async function fill(im, x, y, w, h, fx, zoom, fy) {
      var i = im && (await pic(im.url));
      if (!i) return;
      var r = w / h, cw = Math.min(i.naturalWidth / (zoom || 1), i.naturalHeight * r), ch = cw / r,
        cx = Math.max(0, Math.min(i.naturalWidth - cw, i.naturalWidth * fx - cw / 2)),
        c = cut(i, cx, Math.max(0, (i.naturalHeight - ch) * (fy || 0.35)), cw, ch);
      doc.addImage(c.url, "JPEG", x, y, w, h, undefined, "FAST");
    }
    function page(k) {
      doc.addPage();
      if (k) K(k, M, 44);
      return 66;
    }
    function title(t, y, size) {
      return T(t, M, y, CW, size || 27, { col: INK, lh: 1.16 }) + 8;
    }
    var main = R.cards.filter(function (c) { return !c.more; }), cards = main.slice(0, 6), strat = function (c) { return /STRAT/i.test(c.mode); };
    var clean0 = await trim(R.bareClean || R.bareImg);

    /* COVER */
    var CH0 = 348;
    box([17, 17, 17], 0, 0, W, H);
    F(1, 8.5, [255, 255, 255]);
    doc.setCharSpace(2.2);
    doc.text("THE BEAR CANYON METHOD", M, 56);
    doc.setCharSpace(0);
    var gs = R.goal.length > 260 ? 16 : R.goal.length > 150 ? 20 : 27;
    K("The goal", M, 104, [205, 200, 190]);
    T(R.goal || "No goal written yet", M, 124, CW - 10, gs, { col: [255, 255, 255], lh: 1.22, max: Math.floor(180 / (gs * 1.22)) });
    bar(0, CH0 - 8, W, 8);
    clean0 && (await fill(clean0, 0, CH0, W, 372, 0.5, 1.2));
    F(0, 10, [235, 232, 225]);
    doc.text([R.who, date].filter(Boolean).join("   \u00b7   "), M, 761);
    try { doc.setFillColor(255, 255, 255); doc.roundedRect(W - M - 32, 739, 32, 32, 3, 3, "F"); doc.addImage(LOGO, "PNG", W - M - 29, 741.5, 26, 24.5); } catch (e) {}
    F(1, 7.5, [255, 255, 255]);
    doc.setCharSpace(1.1);
    var OC = "OPERATIONAL COHERENCE";
    doc.text(OC, W - M - 42 - doc.getTextWidth(OC) - 1.1 * OC.length, 760);
    doc.setCharSpace(0);

    /* AT A GLANCE */
    var g0 = R.glance[0], y = g0 || R.bar.length || R.first || cards.length ? page("At a glance") : 0;
    if (g0) y = T(g0.t, M, y, CW, g0.t.length > 420 ? 15 : 18, { col: INK, lh: 1.36 }) + 20;
    if (R.bar.length) {
      bar(M, y, CW, 26);
      y += 36;
      var bx = M;
      R.bar.forEach(function (b) {
        box(b.c, bx, y, 8, 8);
        F(0, 9.5, BODY);
        var s = b.n + " " + b.v + "%";
        doc.text(s, bx + 12, y + 7.5);
        bx += 12 + doc.getTextWidth(s) + 18;
      });
      y += 18;
      y = T("The emotion in the notes. Each emotion is a sign of the conditions it is about: acceptance permits change toward the goal, indifference does neither, and distrust, aggression, and defiance prohibit it; aimed at what hinders the goal, this reverses (Poerksen, 2004; Maturana & Poerksen, 2011).", M, y, CW, 8.5, { col: MUTE }) + 22;
    }
    if (R.first) {
      var fh = T(R.first, M + 20, 0, CW - 40, 11.5, { dry: 1 }) + 48;
      box([17, 17, 17], M, y, CW, fh);
      K("Where to start", M + 20, y + 16, [205, 200, 190]);
      T(R.first, M + 20, y + 34, CW - 40, 11.5, { col: [255, 255, 255] });
      y += fh + 22;
    }
    if (cards.length) {
      [["Strategies", cards.filter(strat)], ["Programs", cards.filter(function (c) { return !strat(c); })]].forEach(function (g) {
        if (!g[1].length) return;
        y = K(g[0], M, y) + 2;
        g[1].forEach(function (c) {
          F(1, 9.5, ACC);
          doc.text(String(main.indexOf(c) + 1), M, y + 8.5);
          y = T(c.title, M + 18, y, CW - 18, 11, { col: INK }) + 5;
        });
        y += 9;
      });
    }

    /* THE LANDSCAPE */
    if (R.bareImg) {
      page();
      y = 0;
      var bt = await trim(R.bareImg), hgt = Math.min(390, (W * bt.h) / bt.w);
      K("The landscape", M, 44);
      y = img(bt, 14, 62, W - 28, hgt) + 18;
      bar(M, y, CW, 7);
      y += 22;
      var lead = R.land.filter(function (l) { return l.ld; })[0], rest = R.land.filter(function (l) { return l.b; }).slice(0, 4);
      if (lead) y = T(lead.t, M, y, CW, 13.5, { col: INK, lh: 1.36, max: 5 }) + 14;
      var cw = (CW - 24) / 2, y2 = y, lo = y;
      rest.forEach(function (l, i) {
        i && i % 2 === 0 && (y2 = lo + 10);
        if (y2 > 690) return;
        var x = M + (i % 2) * (cw + 24), e = T(l.t, x, K(l.b.replace(/\.$/, ""), x, y2), cw, 9.5, { max: Math.max(2, Math.floor((722 - y2 - 15) / 13.5)) });
        lo = Math.max(lo, e);
      });
    }
    /* THE PLACE */
    if (R.placeImg) {
      y = page("The place");
      R.loc && (y = title(R.loc, y, 20));
      y = img(R.placeImg, M, y, CW, 470) + 12;
      T("Each note where it was marked, colored by its emotion.", M, y, CW, 9, { col: MUTE });
    }
    /* THE SEVEN QUESTIONS */
    if (R.sevq.length) {
      y = page("The seven questions, answered");
      var hs = [];
      R.sevq.forEach(function (q) { hs.indexOf(q.h) < 0 && hs.push(q.h); });
      var size = 10.2, tot = function (s) { return R.sevq.reduce(function (a, q) { return a + T(q.t, 0, 0, CW - 150, s, { dry: 1 }) + 17; }, hs.length * 26); };
      while (tot(size) > 640 && size > 8) size -= 0.2;
      hs.forEach(function (h) {
        y = K(h, M, y) + 3;
        R.sevq.filter(function (q) { return q.h === h; }).forEach(function (q) {
          doc.setDrawColor.apply(doc, RULE);
          doc.setLineWidth(0.6);
          doc.line(M, y, W - M, y);
          y += 8;
          var a = T(q.q.replace(/^(Q\.\d)\s*/, "$1  "), M, y, 132, 11, { col: INK, lh: 1.25 });
          y = Math.max(a, T(q.t, M + 150, y, CW - 150, size)) + 8;
        });
        y += 8;
      });
    }
    /* THE STORIES */
    if (R.story.length) {
      y = page("The story");
      if (clean0) {
        await fill(clean0, 0, 62, W, 215, 0.5, 1.22);
        y = 300;
      }
      var sz = 11.5, st = function (s) { return R.story.reduce(function (a, p) { return a + T(p, 0, 0, CW, s, { dry: 1 }) + 9; }, 0); };
      while (st(sz) > 722 - y && sz > 9) sz -= 0.25;
      R.story.forEach(function (p, i) { y = T(p, M, y, CW, sz, { col: i ? BODY : INK }) + 9; });
    }
    var SA = (window.gsmFind && window.gsmFind().storyAt) || {}, CH = (SA.v && SA.v.chapters) || [], NB = {};
    R.notes.forEach(function (n) { NB[n.id] = n; });
    if (R.stories.length)
      for (var i = 0; i < Math.min(4, R.stories.length); i++) {
        var s = R.stories[i], px = /START/i.test(s.k) ? 0.3 : /CLOSE/i.test(s.k) ? 0.7 : 0.5;
        CH.length === R.stories.length && null != CH[i].x && (px = Math.max(0.3, Math.min(0.7, 0.1 + (CH[i].x / 340) * 0.8)));
        page();
        clean0 && (await fill(clean0, 0, 0, W, 230, px, 1.75, 0.5));
        y = clean0 ? 252 : 50;
        y = title(clean(s.k).replace(/^STORY (\d+)\s*[·:-]?\s*/i, "Story $1: ").replace(/: (.)(.*)$/, function (m, a, b) { return ": " + a.toLowerCase() + b.toLowerCase(); }), y, 22) + 2;
        /* one note, whole, in the words it was written */
        var ec0 = {};
        s.n.forEach(function (id) { var n = NB[id]; n && n.e != null && (ec0[n.e] = (ec0[n.e] || 0) + 1); });
        var dom = Object.keys(ec0).sort(function (a, b) { return ec0[b] - ec0[a]; })[0];
        var qn = s.n.map(function (id) { return NB[id]; }).filter(function (n) { return n && n.t && n.e != null && n.t.length >= 35 && n.t.length <= 170 && String(n.e) === dom; }).sort(function (a, b) { return Math.abs(a.t.length - 95) - Math.abs(b.t.length - 95); })[0],
          qh = 0;
        if (qn) qh = T("“" + qn.t + "”", 0, 0, CW - 22, 13, { dry: 1, lh: 1.34 }) + 34;
        var ps = s.t.split("\n").filter(Boolean), f = 10.8, hh = function (z) { return ps.reduce(function (a, p) { return a + T(p, 0, 0, CW, z, { dry: 1 }) + 7; }, 0); };
        while (hh(f) > 726 - y - qh && f > 8.8) f -= 0.2;
        ps.forEach(function (p, j) {
          y = T(p, M, y, CW, f) + 7;
          if (!j && qn) {
            var ec = (R.bar.filter(function (b) { return b.n.toLowerCase() === R.emo[qn.e].toLowerCase(); })[0] || { c: MUTE }).c;
            y += 5;
            box(ec, M, y, 4, qh - 14);
            var e2 = T("“" + qn.t.replace(/\s+$/, "") + "”", M + 18, y + 1, CW - 22, 13, { col: INK, lh: 1.34 });
            T("From the notes, in " + R.emo[qn.e].toLowerCase(), M + 18, e2 + 2, CW, 8.5, { col: MUTE });
            y += qh - 2;
          }
        });
      }
    else if (R.plain.length) {
      y = page("The reading");
      R.plain.forEach(function (p) { y < 690 && (y = T(p, M, y, CW, 11.5, { max: Math.floor((722 - y) / 16.4) }) + 9); });
    }
    /* THE COURSES: a page each */
    for (var c = 0; c < cards.length; c++) {
      var k = cards[c];
      page();
      F(1, 8, ACC);
      doc.setCharSpace(1.3);
      doc.text((strat(k) ? "STRATEGY " : "PROGRAM ") + (main.indexOf(k) + 1), M, 50);
      doc.setCharSpace(0);
      y = title(k.title, 62, k.title.length > 85 ? 19 : 22);
      var im = await trim(k.img);
      y = img(im, 24, y + 4, W - 48, 300) + 18;
      var io = (k.ways[0] && k.ways[0].io) || k.ideal || k.idealWhole || "";
      io = io.replace(/ The goal: [\s\S]*$/, "").replace(/ \((?:the|an?) [^()]*\)/g, "").replace(/^If pathway A works/, "If it works");
      box([17, 17, 17], M, y, CW, 4);
      y = T(k.first, M, K("First move", M, y + 16), CW, 13, { col: INK, lh: 1.36, max: 6 }) + 16;
      var cells = [["Why it helps the goal", k.why], ["What it will take", k.cost], ["What to watch for", k.watch], ["Ideal outcome", io]].filter(function (z) { return z[1]; }),
        w2 = (CW - 26) / 2, top = y, low = y;
      cells.forEach(function (z, i) {
        i && i % 2 === 0 && (top = low + 12);
        var x = M + (i % 2) * (w2 + 26), left = Math.floor((724 - top - 15) / 13.6), half = i < 2 && cells.length > 2 ? Math.floor((724 - top - 57) / 27.2) : left;
        if (left < 2) return;
        low = Math.max(low, T(z[1], x, K(z[0], x, top), w2, 9.6, { max: Math.max(3, half) }));
      });
    }
    /* CLOSE */
    y = page("Keep going");
    y = title("What is still open", y);
    var op = [];
    R.open.forEach(function (o) { /^(MORE INFORMATION|WHERE THE CARDS|OPEN QUESTIONS)/i.test(o.k) && o.ps[0] && op.push({ k: o.k, t: o.ps[0] }); });
    op.slice(0, 4).forEach(function (o) { y = T(o.t, M, K(o.k, M, y), CW, 10.8, { max: 6 }) + 12; });
    R.rests && (y = T(R.rests, M, K("What this rests on", M, y), CW, 10.8) + 12);
    main.length > cards.length || R.more ? (y = T("The workbook holds " + (main.length - cards.length + R.more) + " more " + (1 === main.length - cards.length + R.more ? "course" : "courses") + " of action. The full record has every course, every pathway, and every note.", M, y, CW, 10.8) + 12) : 0;
    y = T("The goal may change as you act. Act, map again, and read the landscape again: what moved is the next thing to learn.", M, y + 4, CW, 14, { col: INK, lh: 1.36 }) + 18;
    y = Math.max(y, 560);
    doc.setDrawColor.apply(doc, RULE);
    doc.line(M, y, W - M, y);
    y = K("About", M, y + 14, MUTE);
    y = T("The Bear Canyon Method is a research-to-practice project of Operational Coherence, built on Vigneaux (2026). Every landscape and course of action here is drawn from the answers and notes in one workbook. They are prompts, not findings: talk them through with the people involved. Free to use; attribution to Operational Coherence is required.", M, y, CW, 8.5, { col: MUTE }) + 8;
    ["Juarrero, A. (2023). Context changes everything: How constraints create coherence. Cambridge, MA: The MIT Press.",
      "Maturana, H. R., & Poerksen, B. (2011). From being to doing: The origins of the biology of cognition (2nd ed.). Kaunas, Lithuania: Carl-Auer.",
      "Poerksen, B. (2004). The certainty of uncertainty: Dialogues introducing constructivism. Exeter: Imprint Academic.",
      "Vigneaux, G. J. (2026). Transitioning from biological networks to participation in social networks. Journal of Emergency Management, 24(7), 23-32. doi:10.5055/jem.0952"].forEach(function (t) { y = T(t, M, y, CW, 7.5, { col: MUTE }) + 2; });
    /* FOOTER */
    var N = doc.getNumberOfPages();
    for (var p = 2; p <= N; p++) {
      doc.setPage(p);
      R.bar.length ? bar(0, H - 5, W, 5) : 0;
      F(0, 8, MUTE);
      doc.text(String(p), M, 766);
      try { doc.addImage(LOGO, "PNG", W - M - 20, 752, 20, 18.5); } catch (e) {}
      F(1, 7, INK);
      doc.setCharSpace(1);
      doc.text(OC, W - M - 28 - doc.getTextWidth(OC) - OC.length, 766);
      doc.setCharSpace(0);
    }
    return doc;
  }

"""v444: the PDF report's Summary opens with THE SEVEN QUESTIONS, ANSWERED, as the page does since v443: AT A GLANCE's
sentence (WHAT THE SYSTEM IS DOING) first, then the seven rows in their two halves, each with its verdict.
Run from the repo root."""
P = 'gsm-readable.js'
s = open(P, encoding='utf-8').read()
def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:80], s.count(a))
    s = s.replace(a, b)

rep('t && (t.textContent = "v443"); /* bump with every version */', 't && (t.textContent = "v444"); /* bump with every version */')

# collect: the seven rows, read from the same builder the page uses
rep('''    R.glance = FV("glance", []).map(function (g) {
      return { k: txt(hd(g.k)), t: txt(hd(g.t)) };
    });
''', '''    R.glance = FV("glance", []).map(function (g) {
      return { k: txt(hd(g.k)), t: txt(hd(g.t)) };
    });
    /* v444: THE SEVEN QUESTIONS, ANSWERED (the page's box since v443), from the same builder the page uses */
    R.sevq = [];
    try {
      var SQ = window.gsmSevenQ && window.gsmSevenQ.build(), half = "";
      SQ && [].forEach.call(SQ.children, function (c) {
        if (c.classList.contains("sqh")) half = clean(c.textContent);
        else if (c.classList.contains("sqr")) {
          var qq = c.querySelector(".sqq").cloneNode(true), tg = qq.querySelector(".sqt");
          tg && tg.parentNode.removeChild(tg);
          R.sevq.push({ h: half, q: clean(qq.textContent), tag: tg ? clean(tg.textContent) : "", t: clean(c.querySelector(".sqa").textContent) });
        }
      });
    } catch (e) {
      R.sevq = [];
    }
''')

# Summary: one block, as on the page
rep('''    R.glance.forEach(function (g) {
      kicker(g.k, { col: ACC, after: 14 });
      para(g.t, { size: 14, lh: 20, col: INK, after: 14 });
    });
''', '''    R.sevq.length && kicker("The seven questions, answered", { size: 9, col: INK, after: 16 });
    R.glance.forEach(function (g) {
      kicker(g.k, { col: ACC, after: 14 });
      para(g.t, { size: 14, lh: 20, col: INK, after: 14 });
    });
    if (R.sevq.length) {
      var lastH = "";
      R.sevq.forEach(function (r) {
        var L = lines(r.t, TW, 10);
        if (r.h !== lastH) {
          room(44 + Math.min(L.length, 2) * 14.5);
          y += 4;
          kicker(r.h, { col: ACC, after: 10 });
          lastH = r.h;
        }
        room(18 + L.length * 14.5 + 8);
        rule();
        y += 6;
        face("b", 9.5, INK);
        doc.text(r.q, MX, y + 8);
        var qw = doc.getTextWidth(r.q);
        r.tag && chip(r.tag.toUpperCase(), MX + qw + 8, y - 1.5, /low ground/i.test(r.tag));
        y += 16;
        para(r.t, { size: 10, after: 8 });
      });
      y += 8;
    }
''')
open(P, 'w', encoding='utf-8').write(s)
print('ok')

# the two kickers below it sat on their first line
s = open(P, encoding='utf-8').read()
rep('kicker("Courses of action", { after: 8 });', 'kicker("Courses of action", { after: 13 });')
rep('kicker("The story, in brief", { after: 8 });', 'kicker("The story, in brief", { after: 13 });')
open(P, 'w', encoding='utf-8').write(s)
print('ok kickers')

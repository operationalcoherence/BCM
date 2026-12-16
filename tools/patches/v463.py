"""v463: Export as PDF is a short, visual report (Gregory, 15 Dec 2026: "make it a short deliverable. Im thinking 15 pages").
The v460 report stays as the full record, behind a link. Run from the repo root on v460's gsm-readable.js."""
F = 'gsm-readable.js'
s = open(F, encoding='utf-8').read()
def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:100])
    s = s.replace(a, b)
rep('t && (t.textContent = "v462");', 't && (t.textContent = "v463");')
rep('  async function snapLand(host) {', '  var SHORT = 0; /* v463: 1 while the short report is being made */\n  async function snapLand(host, bareOnly) {')
rep('    [].slice.call(host.querySelectorAll(".lb")).forEach(function (lb) {', '    bareOnly || [].slice.call(host.querySelectorAll(".lb")).forEach(function (lb) {')
rep('''        var p = await snapLand(h);
        if (p && h._rel === rel) return p;''', '''        /* v463: the short report prints its maps large, so each is drawn at the size of the window */
        /* one size on every screen: a phone's window would crop the land. The map measures the window when it is full
           screen, so the window reads 1500 by 1000 while the picture is taken, and is put back whatever happens */
        var gr = SHORT && rel._fsOpen && h.querySelector(".grel"), p = null;
        if (gr) {
          var ds = ["innerWidth", "innerHeight"].map(function (k) { return [k, Object.getOwnPropertyDescriptor(window, k)]; });
          try {
            ds.forEach(function (z, i) { Object.defineProperty(window, z[0], { configurable: true, get: function () { return i ? 1000 : 1500; } }); });
            [["width", "1500px"], ["height", "1000px"], ["max-width", "none"], ["max-height", "none"], ["right", "auto"], ["bottom", "auto"]].forEach(function (z) { gr.style.setProperty(z[0], z[1], "important"); });
            rel._fsOpen();
            window.dispatchEvent(new Event("resize"));
            await sleep(900);
            p = await snapLand(h, bareOnly);
          } finally {
            ds.forEach(function (z) { delete window[z[0]]; z[1] && Object.defineProperty(window, z[0], z[1]); });
            ["width", "height", "max-width", "max-height", "right", "bottom"].forEach(function (z) { gr.style.removeProperty(z); });
            rel._fsClose();
            window.dispatchEvent(new Event("resize"));
          }
          await sleep(120);
        } else p = await snapLand(h, bareOnly);
        if (p && h._rel === rel) return p;''')
rep('var shoot = async function (h) {', 'var shoot = async function (h, bareOnly) {')
rep('''      R.bareImg = (await shoot(bare)) || (await flat(bare));''', '''      R.bareImg = (await shoot(bare)) || (await flat(bare));
      SHORT && (R.bareClean = await shoot(bare, true));''')
rep('    if (land) {\n', '''        /* v463 (his ask, 17:31): the map of the notes is in the short report too, with what each symbol marks */
    if (SHORT) {
      R.key = [];
      var kb = [].slice.call(document.querySelectorAll("#gsm-leg > *, #gsm-pleg > *")).filter(function (e) { return e.querySelector("svg") && clean(e.textContent); });
      for (var kq = 0; kq < kb.length && kq < 7; kq++) {
        var ks = kb[kq].querySelector("svg").cloneNode(true);
        ks.setAttribute("xmlns", "http://www.w3.org/2000/svg");
        R.key.push({ t: clean(kb[kq].textContent), im: await svgPic(ks, 96) });
      }
    }
    if (land && !SHORT) {
''')
rep('    if (D.hasLine) {\n', '    if (D.hasLine && !SHORT) {\n')
rep('            src: null != r[6] && l[r[6]] ? l[r[6]] : "", vo: u(r),', '            x: +r[1], y: +r[2], src: null != r[6] && l[r[6]] ? l[r[6]] : "", vo: u(r),')
rep('''    shut.forEach(function (d) { d.open = true; });
    shut.length''', '''    R.more = P.querySelectorAll(".tamore .coa").length;
    SHORT && (shut = []);
    shut.forEach(function (d) { d.open = true; });
    shut.length''')
rep('''      return c.offsetParent !== null;
    });''', '''      return c.offsetParent !== null && !(SHORT && c.closest(".tamore"));
    });
    SHORT && (cards = cards.slice(0, 6).concat(cards.slice(6).map(function (c) { c._nomap = 1; return c; })));''')
rep('''        for (var w = 0; w < WY.length; w++) {''', '''        if (SHORT) {
          /* pathway A's ideal outcome, as the card shows it with every pathway on */
          var ti = c.querySelector(".tastrip .taideal");
          K.ways.push({ io: ti ? full(ti, ".tsl") : "", walk: [], f: [] });
          WY = [];
        }
        for (var w = 0; w < WY.length; w++) {''')
rep('''      var host = c.querySelector(".gterr-card");
      if (host) {''', '''      var host = SHORT && c._nomap ? null : c.querySelector(".gterr-card");
      if (host) {''')
rep('  /* ---- the report itself ---- */\n', open('tools/patches/v463_short.js', encoding='utf-8').read() + '  /* ---- the full record (v460) ---- */\n')
rep('  async function run() {\n    if (busy) return;\n    busy = 1;', '  async function run(whole) {\n    if (busy) return;\n    busy = 1;\n    SHORT = true === whole ? 0 : 1;')
rep('      var doc = build(R, font),', '      var doc = SHORT ? await buildShort(R, font) : build(R, font),')
rep('nm = "Bear Canyon Method report " +', 'nm = "Bear Canyon Method " + (SHORT ? "report " : "full record ") +')
rep('so this can take a few minutes. Keep', 'so this can take a minute or more. Keep')
rep('''      nb.addEventListener("click", function (e) {
        e.preventDefault();
        run();
      });''', '''      nb.addEventListener("click", function (e) {
        e.preventDefault();
        run();
      });
      /* v463: the long one, for the files */
      var fr = document.createElement("div");
      fr.className = "whohelp";
      fr.style.marginTop = "8px";
      fr.innerHTML = 'Export as PDF makes a short report to share. <button type="button" class="lnk sm" id="gsm-pdffull">Export the full record</button> has every course, pathway, answer, and note.';
      nb.parentNode.parentNode.insertBefore(fr, nb.parentNode.nextSibling);
      fr.querySelector("button").addEventListener("click", function () { run(true); });''')
rep("      var fs = parseFloat(s.fontSize) * k;\n", "      var fs = Math.max(parseFloat(s.fontSize) * k, SHORT ? 17 : 0);\n")
# his logo, 15 Dec 2026, with no background (both reports)
import re
s, n = re.subn(r'  var LOGO = "data:image/png;base64,[^"]+"', lambda m: '  var LOGO = "' + open('tools/patches/v463_logo.txt').read() + '"', s)
assert n == 1, n
rep('doc.addImage(LOGO, "PNG", PAGE_W - MX - 26, 753, 26, 24);', 'doc.addImage(LOGO, "PNG", PAGE_W - MX - 26, 753, 26, 23.90);')
# a white badge keeps an edge on a white page
rep("""        g.fillRect(x - w / 2, y - fs * 0.75, w, fs * 1.5);
""", """        g.fillRect(x - w / 2, y - fs * 0.75, w, fs * 1.5);
        /rgba?\\(2[45]\\d, 2[45]\\d, 2[45]\\d/.test(bg) && ((g.lineWidth = Math.max(1.5, fs * 0.12)), (g.strokeStyle = "#111"), g.strokeRect(x - w / 2, y - fs * 0.75, w, fs * 1.5));
""")
open(F, 'w', encoding='utf-8').write(s)

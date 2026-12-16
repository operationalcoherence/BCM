"""v461: Export as PDF is a short, visual report (Gregory, 15 Dec 2026: "make it a short deliverable. Im thinking 15 pages").
The v460 report stays as the full record, behind a link. Run from the repo root on v460's gsm-readable.js."""
F = 'gsm-readable.js'
s = open(F, encoding='utf-8').read()
def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:100])
    s = s.replace(a, b)
rep('t && (t.textContent = "v460");', 't && (t.textContent = "v461");')
rep('  async function snapLand(host) {', '  var SHORT = 0; /* v461: 1 while the short report is being made */\n  async function snapLand(host, bareOnly) {')
rep('    [].slice.call(host.querySelectorAll(".lb")).forEach(function (lb) {', '    bareOnly || [].slice.call(host.querySelectorAll(".lb")).forEach(function (lb) {')
rep('''        var p = await snapLand(h);
        if (p && h._rel === rel) return p;''', '''        /* v461: the short report prints its maps large, so each is drawn at the size of the window */
        SHORT && rel._fsOpen && (rel._fsOpen(), await sleep(900));
        var p = await snapLand(h, bareOnly);
        SHORT && rel._fsClose && (rel._fsClose(), await sleep(120));
        if (p && h._rel === rel) return p;''')
rep('var shoot = async function (h) {', 'var shoot = async function (h, bareOnly) {')
rep('''      R.bareImg = (await shoot(bare)) || (await flat(bare));''', '''      R.bareImg = (await shoot(bare)) || (await flat(bare));
      SHORT && (R.bareClean = await shoot(bare, true));''')
rep('    if (land) {\n', '    if (land && !SHORT) {\n')
rep('    if (D.hasLine) {\n', '    if (D.hasLine && !SHORT) {\n')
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
rep('  /* ---- the report itself ---- */\n', open('tools/patches/v461_short.js', encoding='utf-8').read() + '  /* ---- the full record (v460) ---- */\n')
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
      /* v461: the long one, for the files */
      var fr = document.createElement("div");
      fr.className = "whohelp";
      fr.style.marginTop = "8px";
      fr.innerHTML = 'Export as PDF makes a short report to share. <button type="button" class="lnk sm" id="gsm-pdffull">Export the full record</button> has every course, pathway, answer, and note.';
      nb.parentNode.parentNode.insertBefore(fr, nb.parentNode.nextSibling);
      fr.querySelector("button").addEventListener("click", function () { run(true); });''')
open(F, 'w', encoding='utf-8').write(s)

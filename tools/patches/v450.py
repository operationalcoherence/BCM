# v450 (14 Dec 2026): WHY IT BEHAVES THIS WAY comes off Landscape Analysis (Gregory, 14:37: "yes" to cutting it,
# since the seven-question rows and their full-story folds now say it). The section is still built, hidden, because
# gsmFind.why, the seven rows' meaning lines and folds, and the PDF read it. TWO WAYS OF RUNNING's question moves
# into the Q.6 row.
import sys
p = sys.argv[1] if len(sys.argv) > 1 else "gsm-readable.js"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a)
    assert c == n, (c, a[:80])
    s = s.replace(a, b)

rep('''return R.length >= 1 ? '<div class="plab">WHY IT BEHAVES THIS WAY</div><div class="sreads">' ''',
    '''return R.length >= 1 ? '<div class="plab whyx">WHY IT BEHAVES THIS WAY</div><div class="sreads">' ''')

# search never indexes the hidden section
rep('''var NEVER = ".gtold,.gsm-oldfig,''', '''var NEVER = ".whyx,.whyx+.secb,.gtold,.gsm-oldfig,''')

# Q.6: once answered, the row says so in plain words and the fold carries the card
rep('''        if (md) {
          row = "Your answers describe the organization running in two ways, so what has to change depends on which ways stay.";''',
'''        if (md && !/Which ways stay\\?/.test(md)) {
          row = "Your answers describe the organization running in two ways.";
          fold.push(sents(md, 3));
        } else if (md) {
          row = "Your answers describe the organization running in two ways, so what has to change depends on which ways stay.";''')

# the question (or the answer given, with a way to change it) under the Q.6 row
rep('''      h += '<div class="sqr" data-q="' + q + '"><div class="sqq">Q.' + q + " " + QS[q - 1] + tag + '</div><p class="sqa">' + s + "</p>" + fd + "</div>";''',
'''      h += '<div class="sqr" data-q="' + q + '"><div class="sqq">Q.' + q + " " + QS[q - 1] + tag + '</div><p class="sqa">' + s + "</p>" + (q === 6 ? ask6() : "") + fd + "</div>";''')

rep('''  function build(opt) {
    var R = read(), W = whose(opt);''',
'''  /* v450: WHY IT BEHAVES THIS WAY is off the page (kept hidden as data), so TWO WAYS OF RUNNING's question sits
     under the Q.6 row: the buttons and what each answer changes, or the answer given and a way to change it */
  function ask6() {
    try {
      var c = [].filter.call(document.querySelectorAll("#gsm-pat .sread"), function (x) {
        var l = x.querySelector(".srl");
        return l && l.textContent.trim() === "TWO WAYS OF RUNNING";
      })[0];
      if (!c) return "";
      var b = c.querySelector(".emo");
      if (b) {
        var fx = c.querySelector(".twfx");
        return '<div class="sqask"><p class="sqaq"><b>Which ways stay?</b></p>' + b.outerHTML + (fx ? fx.outerHTML : "") + "</div>";
      }
      var a = c.querySelector(".srnb a");
      if (!a) return "";
      var t = c.textContent, m = /You said only way (\\d) stays/.exec(t),
        said = m ? "You said only way " + m[1] + " stays" : /both ways stay/.test(t) ? "You said both ways stay" : "You answered which ways stay";
      return '<p class="sqask sqasn">' + said + '. <a href="#" onclick="' + a.getAttribute("onclick").replace(/"/g, "&quot;") + '">Change your answer</a></p>';
    } catch (e) { return ""; }
  }
  function build(opt) {
    var R = read(), W = whose(opt);''')

# hide the section; style the moved question
rep('''    "#gsm:not(.onan) .sevq{display:none}@media print{#gsm .sevq{break-inside:avoid}}";''',
'''    "#gsm:not(.onan) .sevq{display:none}@media print{#gsm .sevq{break-inside:avoid}}" +
    "#gsm .plab.whyx,#gsm .plab.whyx+.secb{display:none!important}" +
    "#gsm .sqask{margin:8px 0 2px;padding:8px 10px;background:#f7f7f4;border-left:2px solid #222}#gsm .sqask .sqaq{margin:0 0 4px;font-size:14px}#gsm .sqask .emo{margin:4px 0}#gsm .sqask .twfx{font-size:12.5px;margin:6px 0 0}#gsm p.sqasn{font-size:13px;color:#444}";''')

open(p, "w", encoding="utf-8").write(s)
print("v450 patched")
# (version label bumped to v450 at gsm-ver by sed in the same change)

# second pass: the two ways show above the buttons (no need to open the fold to answer); the moved copy says "this row"
s = open(p, encoding="utf-8").read()
rep('''        return '<div class="sqask"><p class="sqaq"><b>Which ways stay?</b></p>' + b.outerHTML + (fx ? fx.outerHTML : "") + "</div>";''',
'''        var tw = c.querySelector(".twl"), fxh = fx ? fx.outerHTML.replace(/this card (turns|names)/g, "this row $1") : "";
        return '<div class="sqask">' + (tw ? tw.outerHTML : "") + '<p class="sqaq"><b>Which ways stay?</b></p>' + b.outerHTML + fxh + "</div>";''')
rep('''          mdr && fold.push((w12 ? "Way 1 runs " + w12[1].replace(/[.\\s]+$/, "") + ", and way 2 " + w12[2].replace(/[.\\s]+$/, "") + ". " : "") + mdr);''',
'''          mdr && fold.push(mdr); /* v450: the two ways show above the question */''')
open(p, "w", encoding="utf-8").write(s)
print("v450 second pass")

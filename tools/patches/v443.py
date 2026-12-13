"""v443: AT A GLANCE folds into THE SEVEN QUESTIONS, ANSWERED (one box, its sentence opening it), and each design row
(Q.5-Q.7) reads its own question, so two rows no longer say the same sentence. Run from the repo root."""
import re
P = 'gsm-readable.js'
s = open(P, encoding='utf-8').read()
def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:80], s.count(a))
    s = s.replace(a, b)

rep('t && (t.textContent = "v442"); /* bump with every version */', 't && (t.textContent = "v443"); /* bump with every version */')

# design rows: each reads its own question
old_start = '  /* what you would design for it: a verdict against the central test */'
old_end = '  function build() {\n    var R = read();'
i, j = s.index(old_start), s.index(old_end)
s = s[:i] + r'''  /* what you would design for it: a verdict against the central test. v443 (Gregory, 12 Dec 2026, comparing it with
     AT A GLANCE): each row reads its own question, so Q.5, Q.6, and Q.7 never say the same sentence. Q.5 what is needed,
     Q.6 the change named (aimed at what hinders, or not), Q.7 what you build on (accepted ground on the hinder side
     also holds the old way). A row that stands on the same footing as an earlier one says so. */
  var LEAD = ["What you say is needed", "The change you name", "What you build on"];
  function des(R, q, prev) {
    var A = R.N, Q = A.filter(function (n) { return n.q === q; }), lead = LEAD[q - 5];
    if (!Q.length) return { t: "no notes", c: "n", s: "No notes are placed for this design yet, so BCM can’t test whether it meets the landscape." };
    var r = resOf(Q), acc = Q.filter(function (n) { return n.em === 1; }), ind = Q.filter(function (n) { return n.em === 3; }),
      lateRes = R.line && resOf(A.filter(function (n) { return n.hin && n.late; })).length >= 2,
      reaches = Q.some(function (n) { return n.late; }),
      hin = R.line ? Q.filter(function (n) { return n.hin; }) : [], hinAcc = acc.filter(function (n) { return n.hin; }),
      key = [acc.length, ind.length, names(r).join(), hin.length, reaches].join("|");
    if (r.length >= Math.max(1, Q.length / 3))
      return { k: key, t: "heads into low ground", c: "d", s: lead + " rests on ground that prohibits change in part: " + share(r.length, Q.length) + " of its notes carry " + list(names(r)) + ". Change the conditions those notes are about before relying on it." };
    if (lateRes && !reaches)
      return { k: key, t: "a gap", c: "w", s: lead + " starts where the landscape already moves, but none of it reaches the low ground near the goal, where resistance gathers late." };
    var s = acc.length ? lead + " rests on acceptance in " + share(acc.length, Q.length) + " of its notes, where change toward the goal is permitted" : lead + " rests mostly on indifference: it won’t be resisted, but it won’t carry itself either";
    if (R.line && acc.length) {
      var lt = Q.filter(function (n) { return n.late; }).length, er = Q.filter(function (n) { return n.early; }).length;
      s += lt && er ? ", from the start to close to the goal" : lt ? ", reaching close to the goal" : er === Q.length ? ", though all of it sits near the start" : "";
    }
    s += ".";
    if (R.line) {
      if (q === 6) s += hin.length ? (hin.length === Q.length ? " All of it is aimed at what hinders the goal, which is where a change has to land." : " Part of it is aimed at what hinders the goal; the rest adds to what already helps.") : " None of it is aimed at what hinders the goal, so it adds to what helps without changing what holds the old way.";
      else if (q === 7) s += hinAcc.length ? " Some of that accepted ground sits on the hinder side, where it also holds the old way in place, so building there strengthens both." : " All of that accepted ground is on the help side, so building on it doesn’t also strengthen the old way.";
      else if (hin.length && hin.length < Q.length) s += " It reaches both sides of the line, toward what helps and what hinders.";
    }
    if (r.length) s += " Watch the " + list(names(r)) + " beside it, which " + (r.length > 1 ? "pull" : "pulls") + " the other way.";
    for (var p = 0; p < prev.length; p++) if (prev[p].k === key) { s += " It stands on the same footing as Q." + prev[p].q + ", so the two lean on the same conditions."; break; }
    return { k: key, t: "meets it", c: "m", s: s };
  }
''' + s[j:]

rep('''    var h = "<h4>THE SEVEN QUESTIONS, ANSWERED</h4>" + bar + '<div class="sqh">THE CONTEXT YOU’VE GRASPED</div>';
    for (var q = 1; q <= 7; q++) {''', '''    var h = bar + '<div class="sqh">THE CONTEXT YOU’VE GRASPED</div>', prev = [];
    for (var q = 1; q <= 7; q++) {''')
rep('''        var d = des(R, q);
        s = d.s;''', '''        var d = des(R, q, prev);
        d.q = q;
        prev.push(d);
        s = d.s;''')

# one box: AT A GLANCE's sentence opens it, under the one title
rep('''var css = "#gsm .sevq{border:1.5px solid #222;padding:12px 14px;margin:14px 0 6px}''',
    '''var css = "#gsm .sevq{border:1.5px solid #222;border-top:0;padding:4px 14px 12px;margin:0 0 6px}#gsm .glance.sqtop{border-bottom:0;margin-bottom:0;padding-bottom:6px}''')
rep('''      var g = P.querySelector(".glance");
      if (!g) return;
      var prev = g.previousElementSibling;
      if (prev && prev.classList.contains("sevq") && prev.dataset.k === key()) return;
      busy = true;
      try {
        prev && prev.classList.contains("sevq") && prev.parentNode.removeChild(prev);
        var el = build();
        el && ((el.dataset.k = key()), g.parentNode.insertBefore(el, g));
      } catch (e) {}''', '''      var g = P.querySelector(".glance");
      if (!g) return;
      var prev = g.nextElementSibling, h4 = g.querySelector("h4"), T = "THE SEVEN QUESTIONS, ANSWERED";
      if (prev && prev.classList.contains("sevq") && prev.dataset.k === key() && h4 && h4.textContent === T) return;
      busy = true;
      try {
        P.querySelectorAll(".sevq").forEach(function (x) { x.parentNode.removeChild(x); });
        var el = build();
        if (el) {
          el.dataset.k = key();
          g.parentNode.insertBefore(el, g.nextSibling);
          g.classList.add("sqtop");
          h4 && h4.textContent !== T && (h4.textContent = T);
        }
      } catch (e) {}''')
open(P, 'w', encoding='utf-8').write(s)
print('ok')

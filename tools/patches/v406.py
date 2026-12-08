# v406 (F1 S5, step 2): condition lines on more cards, and switched on.
# 1. gsmFindCond waits for the story's tension: a record made before the tension is put is rebuilt once it is, and the
#    card lines are redrawn then, so "what the system protects" reaches the card on what holds the situation.
# 2. More cards: the subject two or more resistant notes share, as a whole phrase in the user's words (never people,
#    never a cut piece of a sentence, never a time phrase). A card's line counts only the notes of one emotion, so
#    "the aggression in two of this card's notes" is exact.
# 3. The line is on (window.GSM_COND = false turns it off).
import sys
P = "gsm-readable.js"
s = open(P, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:80])
    s = s.replace(a, b)

# 1. cache waits for the tension
rep("""    var F = gsmFind();
    if (F.conditions) return F.conditions.v;
    var S = F.structure && F.structure.v;""",
"""    var F = gsmFind(),
      Tn = F.tension && F.tension.v;
    /* v406: a record made before the story's tension was put is made again once it is */
    if (F.conditions && (F.conditions.tn || !Tn)) return F.conditions.v;
    var S = F.structure && F.structure.v;""")
rep("""      x.ids.push(n.ref);
      x.ppl[gsmWho(n) || n.ref] = 1;
      x.e[+n.em] = (x.e[+n.em] || 0) + 1;
    });
    Object.keys(T).sort().forEach(function (k) {
      var x = T[k];
      if (x.ids.length < 2 || (PON && Object.keys(x.ppl).length < 2)) return;
      var em = Object.keys(x.e).sort(function (p, q) { return x.e[q] - x.e[p] || p - q; })[0];
      add({ name: x.name, from: "about", em: +em, ids: x.ids, g: "stated" });
    });""",
"""      x.ids.push(n.ref);
      x.ppl[gsmWho(n) || n.ref] = 1;
      x.e[+n.em] = (x.e[+n.em] || 0) + 1;
      x.emOf[gsmTANorm(String(n.ref))] = +n.em;
    });
    function about(T, k) {
      var x = T[k];
      if (x.ids.length < 2 || (PON && Object.keys(x.ppl).length < 2)) return;
      var em = Object.keys(x.e).sort(function (p, q) { return x.e[q] - x.e[p] || p - q; })[0];
      add({ name: x.name, from: "about", em: +em, ids: x.ids, emOf: x.emOf, g: "stated" });
    }
    Object.keys(T).sort().forEach(function (k) { about(T, k); });
    /* v406: the subject two or more resistant notes share, as a whole phrase in their own words */
    var SJ = gsmCondSubj(gsmMeanSrc().filter(function (n) { return n.note && GSM_LA_RES.indexOf(+n.em) >= 0; }));
    Object.keys(SJ)
      .sort(function (p, q) { return SJ[q].ids.length - SJ[p].ids.length || q.split(" ").length - p.split(" ").length || (p < q ? -1 : 1); })
      .forEach(function (k) { about(SJ, k); });""")
rep("""      var x = (T[k] = T[k] || { name: g.show, ids: [], ppl: {}, e: {} });""",
    """      var x = (T[k] = T[k] || { name: g.show, ids: [], ppl: {}, e: {}, emOf: {} });""")
rep("""    /* what the story says the system protects */
    var Tn = F.tension && F.tension.v;
    Tn && Tn.prot && add({ name: Tn.prot.split(":")[0], full: Tn.prot, from: "protects", ids: [], g: "inferred" });
    gsmFindPut("conditions", L, "placed");
    return L;
  }
  window.gsmFindCond = gsmFindCond;""",
"""    /* what the story says the system protects */
    Tn && Tn.prot && add({ name: Tn.prot.split(":")[0], full: Tn.prot, from: "protects", ids: [], g: "inferred" });
    gsmFindPut("conditions", L, "placed");
    F.conditions && (F.conditions.tn = !!Tn);
    return L;
  }
  window.gsmFindCond = gsmFindCond;
  /* v406: subjects the resistant notes share. A phrase is a whole run of plain words the note itself starts (after
     "the", a preposition, "that", or the start of a clause) and ends (at the next small word), with at most one
     "of / near / on ..." part. Never people (and never a word that only describes people, as in "outside agencies"),
     never a time word, never a verb after "we" or "don't". Matched across notes word for word (plurals as one). */
  var GSM_CS_DET = /^(the|a|an|our|my|their|its|his|her|your|any|all|some|no|every|each|only|whole|entire|own|very|more|most|much|many|few|several|other|such|same|another|one|two|three|both|either|neither|these|those)$/;
  var GSM_CS_PREP = /^(of|near|on|in|at|around|along|by|behind|for|to|from|over|under|through|across|into|onto|about|toward|towards|against|with|without|between|among|close|next|than|like|per|up|down|out|off|after|before)$/;
  var GSM_CS_LOC = /^(near|around|along|by|behind|close|next|beside|across|above|below|under|on|from|through|into|onto|up|down)$/;
  var GSM_CS_LINK = /^(of|near|on|in|at|around|along|by|behind|for)$/;
  var GSM_CS_CONJ = /^(that|and|or|but|if|because|when|while|so)$/;
  var GSM_CS_STOP = /^(i|we|you|they|he|she|it|me|us|them|him|who|whom|whose|which|what|where|why|how|this|is|are|was|were|be|been|being|am|will|would|can|could|should|shall|may|might|must|has|have|had|do|does|did|done|not|never|always|often|rarely|sometimes|ever|again|already|still|just|even|also|too|then|there|here|now|today|once|twice|last|next|year|years|month|months|week|weeks|day|days|night|nights|summer|summers|winter|spring|fall|season|seasons|time|times|since|ago|nor|until|unless|though|although|yet|nobody|somebody|someone|anyone|everyone|everybody|anybody|person|keep|keeps|kept|get|gets|got|make|makes|made|say|says|said|tell|told|let|come|came|go|goes|went|left|leave|seem|seems|well|really|period|halfway|yes|lot|lots|bit|thing|things|way|ways|something|anything|everything|nothing|trust|trusts|trusted|know|knows|knew|think|thinks|want|wants|need|needs|feel|feels|felt|worry|worries|worried|angry|furious|upset|mad)$/;
  var GSM_CS_PPL = /^(people|tourists?|riders?|cutters?|speeders?|company|companies|contractors?|district|association|kids|children|men|women|folks?|guys?|family|individuals?|everyone|ranch|ranchers?|dispatch|crowd)$/;
  function gsmCondSubj(notes) {
    var EMO = new RegExp("^(?:" + GSMEMW.filter(Boolean).join("|") + ")$", "i"),
      GRP = new RegExp("^(?:" + GSMGRP.map(function (G) { return G[0]; }).join("|") + ")$", "i"),
      stem = function (w) { return w.length > 3 && /s$/.test(w) && !/ss$/.test(w) ? w.slice(0, -1) : w; },
      T = {};
    function kind(raw) {
      var w = raw.replace(/’/g, "'").replace(/[^A-Za-z'-]/g, ""),
        l = w.toLowerCase();
      if (!l || /[0-9]/.test(raw)) return { k: "s", w: w, l: l };
      if (/'/.test(l)) return { k: GRP.test(l.replace(/'s?$/, "")) || GSM_CS_PPL.test(l.replace(/'s?$/, "")) ? "g" : "s", w: w, l: l };
      if (GRP.test(l) || GSM_CS_PPL.test(l)) return { k: "g", w: w, l: l };
      if (GSM_CS_DET.test(l)) return { k: "d", w: w, l: l };
      if (GSM_CS_PREP.test(l)) return { k: "p", w: w, l: l };
      if (GSM_CS_CONJ.test(l)) return { k: "j", w: w, l: l };
      if (GSM_CS_STOP.test(l) || EMO.test(l) || GSMTGEN.test(l) || l.length < 3) return { k: "s", w: w, l: l };
      return { k: "c", w: w, l: l };
    }
    notes.forEach(function (n) {
      var seen = {};
      String(n.txt || "")
        .split(/[.;:!?,()"“”—]+|\\s-\\s/)
        .forEach(function (cl) {
          var t = cl.split(/[ \\t\\n]+/).filter(Boolean).map(kind);
          /* a whole run of plain words, the note's own start and end */
          function run(i) {
            if (i >= t.length || "c" !== t[i].k) return null;
            var pv = i ? t[i - 1].k : "";
            if (pv && "d" !== pv && "p" !== pv && "j" !== pv) return null;
            var j = i;
            while (j + 1 < t.length && "c" === t[j + 1].k) j++;
            if (j - i > 3 || (t[j + 1] && "g" === t[j + 1].k)) return null;
            /* the word before it, past "the / our ...": "near the houses" places the anger, it is not aimed there */
            var b = i - 1;
            while (b >= 0 && "d" === t[b].k) b--;
            return { i: i, j: j, the: !!pv && "the" === t[i - 1].l, loc: b >= 0 && (GSM_CS_LOC.test(t[b].l) || ("to" === t[b].l && b > 0 && /^(close|next)$/.test(t[b - 1].l))) };
          }
          function put(ws, the, loc) {
            var k = ws.map(function (x) { return GSM_CS_LINK.test(x.l) || /^(the|a|an)$/.test(x.l) ? x.l : stem(x.l); }).join(" ");
            if (seen[k]) return;
            seen[k] = 1;
            var x = (T[k] = T[k] || { name: "", the: 0, loc: 0, ids: [], ppl: {}, e: {}, emOf: {} });
            x.name || (x.name = ws.map(function (y) { return y.w; }).join(" "));
            x.the += the ? 1 : 0;
            x.loc += loc ? 1 : 0;
            x.ids.push(n.ref);
            x.ppl[gsmWho(n) || n.ref] = 1;
            x.e[+n.em] = (x.e[+n.em] || 0) + 1;
            x.emOf[gsmTANorm(String(n.ref))] = +n.em;
          }
          for (var i = 0; i < t.length; i++) {
            var R = run(i);
            if (!R) continue;
            put(t.slice(R.i, R.j + 1), R.the, R.loc);
            /* "thinning near the houses": one "of / near / on ..." part */
            var a = R.j + 1;
            if (t[a] && GSM_CS_LINK.test(t[a].l)) {
              var b = t[a + 1] && /^(the|a|an)$/.test(t[a + 1].l) ? a + 2 : a + 1,
                R2 = b < t.length && "c" === t[b].k ? (function () {
                  var j = b;
                  while (j + 1 < t.length && "c" === t[j + 1].k) j++;
                  return j - b > 2 || (t[j + 1] && "g" === t[j + 1].k) ? null : j;
                })() : null;
              null != R2 && put(t.slice(R.i, R2 + 1), R.the, R.loc);
            }
            i = R.j;
          }
        });
    });
    Object.keys(T).forEach(function (k) {
      var x = T[k];
      /* one word stands only where a note says "the" before it ("the funding", not "working" or "change") */
      var one = 1 === k.split(" ").length;
      x.name = (x.the ? "the " : "") + x.name.charAt(0).toLowerCase() + x.name.slice(1);
      if (x.ids.length < 2 || x.loc >= x.ids.length || (one && !x.the) || !gsmCondName(x.name)) delete T[k];
    });
    return T;
  }
  /* v406: the card lines are drawn again once the story's tension is put */
  function gsmCondRedraw() {
    try {
      var F = gsmFind();
      if (!F.conditions || F.conditions.tn) return;
      document.querySelectorAll(".bd > .tastrip").forEach(function (sp) {
        var o = sp.querySelector(":scope > .tacond");
        o && o.remove();
        try {
          gsmTACond(sp.parentNode.parentNode);
        } catch (e) {}
      });
    } catch (e) {}
  }""")

# a card's line counts the notes of one emotion; only the approved line ("about") is on for now
rep("""    if (held.length >= 2 && held.filter(function (x) { return hit(x) >= 2; }).length >= 2) {""",
    """    /* v406: only the approved line ("about") is on; the holds, loop and protects lines wait (window.GSM_COND_ALL) */
    var ALL = !!window.GSM_COND_ALL;
    if (ALL && held.length >= 2 && held.filter(function (x) { return hit(x) >= 2; }).length >= 2) {""")
rep("""    var ORD = { about: 0, holds: 1, loop: 2 }, best = null;""", """    var ORD = ALL ? { about: 0, holds: 1, loop: 2 } : { about: 0 }, best = null;""")
rep("""      hit = function (x) { return x.ids.filter(function (i) { return ids[i]; }).length; };""",
"""      hit = function (x) { return x.ids.filter(function (i) { return ids[i]; }).length; },
      /* v406: "the aggression in two of this card's notes": only the notes of the one emotion are counted */
      hitE = function (x) {
        var e = {};
        x.ids.forEach(function (i) { ids[i] && null != x.emOf[i] && (e[x.emOf[i]] = (e[x.emOf[i]] || 0) + 1); });
        var k = Object.keys(e).sort(function (p, q) { return e[q] - e[p] || p - q; })[0];
        return k == null ? { n: 0 } : { n: e[k], em: +k };
      };""")
rep("""    L.forEach(function (x) {
      if (!(x.from in ORD)) return;
      var n = hit(x);
      if (n < 2) return;
      if (!best || n > best.n || (n === best.n && ORD[x.from] < ORD[best.c.from])) best = { c: x, n: n };
    });""",
"""    L.forEach(function (x) {
      if (!(x.from in ORD)) return;
      var h = "about" === x.from && x.emOf ? hitE(x) : { n: hit(x) },
        n = h.n;
      if (n < 2) return;
      if (!best || n > best.n || (n === best.n && (ORD[x.from] < ORD[best.c.from] || (ORD[x.from] === ORD[best.c.from] && x.name.split(" ").length > best.c.name.split(" ").length)))) best = { c: x, n: n, em: h.em };
    });""")
rep("""the " + GSMEMO[x.em] + " in " + n""", """the " + GSMEMO[null != B.em ? B.em : x.em] + " in " + n""")

# 3. on
rep("""    if (!window.GSM_COND) return;
    var sp = c.querySelector(".bd > .tastrip");""",
"""    if (false === window.GSM_COND) return;
    var sp = c.querySelector(".bd > .tastrip");""")

# redraw where the tension is put (two places)
T = """})(window.gsmTension), "inferred");
"""
rep(T, T + "    gsmCondRedraw();\n", 2)

open(P, "w", encoding="utf-8").write(s)
print("v406 patch applied")

# label
s = open(P, encoding="utf-8").read()
assert s.count('t.textContent = "v405"') == 1
s = s.replace('t.textContent = "v405"', 't.textContent = "v406"')
open(P, "w", encoding="utf-8").write(s)

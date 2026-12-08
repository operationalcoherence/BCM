# v405 (F1 S5, step 1): conditions, read once. gsmFind.conditions is built once per workbook from what the resistant
# notes are about (stated), what holds the situation (placed), the loops between groups, and what the story says the
# system protects (inferred). gsmTACond reads it; still off behind window.GSM_COND until Gregory approves the line.
import re, sys
P = "gsm-readable.js"
s = open(P, encoding="utf-8").read()
def rep(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:80])
    s = s.replace(a, b)

# 1. what holds: each theme keeps the notes it comes from
rep("""      SS.D.sys = comp;
""", """      SS.D.sys = comp;
      /* F1 S5 (v405): each theme of what holds keeps its notes (all of the theme's words among the note's keys) */
      SS.sysIds = sysTh.map(function (t) {
        var tk = Object.keys(Ht(t).k || {});
        return comp.filter(function (n) {
          return tk.length && tk.every(function (k) { return n.keys[k]; });
        }).map(function (n) { return n.ref; });
      });
""")
rep("""      gsmFindPut("structure", { targets: SS.targets, loops: SS.loops, modes: SS.modes, groups: SS.groups, cross: SS.cross, opp: SS.opp""",
    """      gsmFindPut("structure", { holds: SS.sysOn ? (SS.sys || []).map(function (t, i) { return { name: t, ids: (SS.sysIds || [])[i] || [] }; }) : [], targets: SS.targets, loops: SS.loops, modes: SS.modes, groups: SS.groups, cross: SS.cross, opp: SS.opp""")

# 2. the conditions record and the card line
a = s.index("  /* v387 (L7, epistemology amendment 1): each card says which condition it changes")
b = s.index("  function gsmLookAhead(c, cards) {")
NEW = r'''  /* F1 S5 (v405): conditions, read once for the whole workbook (epistemology amendment 1: the emotions are not the
     conditions; a condition is what the emotion is about). Never people, never a cut piece of a sentence or a time
     phrase. Each: { name, from: about|holds|loop|protects, ids, g: stated|placed|inferred }. Built after the structure. */
  function gsmCondName(t) {
    t = String(t || "").replace(/\s+/g, " ").trim();
    if (!t || GSM_TIME.test(t) || gsmTAFrag(t) || t.split(" ").length > 8) return "";
    if (/^(including|regarding|about|with|among|where|and|or|but)\b/i.test(t)) return "";
    return t;
  }
  function gsmCondPpl(g) {
    return /^(those|people|anyone|others) who/i.test(g.show) || g.key.some(function (w) {
      return GSMGRP.some(function (G) { return new RegExp("^(?:" + G[0] + ")$", "i").test(w); });
    });
  }
  function gsmFindCond() {
    var F = gsmFind();
    if (F.conditions) return F.conditions.v;
    var S = F.structure && F.structure.v;
    if (!S) return null;
    var L = [], seen = {}, PON = gsmPplOn();
    function add(o) {
      o.name = gsmCondName(o.name);
      var k = o.name.toLowerCase();
      if (!o.name || seen[k]) return;
      seen[k] = 1;
      o.ids = gsmFindIds(o.ids);
      L.push(o);
    }
    /* what the resistant notes are about, in the user's own words (two notes or more; two people when people are on) */
    var T = {};
    gsmMeanSrc().forEach(function (n) {
      if (!n.note || GSM_LA_RES.indexOf(+n.em) < 0) return;
      var g = gsmTarget(n);
      if (!g || !g.show || gsmCondPpl(g)) return;
      var k = g.key[g.key.length - 1];
      var x = (T[k] = T[k] || { name: g.show, ids: [], ppl: {}, e: {} });
      x.ids.push(n.ref);
      x.ppl[gsmWho(n) || n.ref] = 1;
      x.e[+n.em] = (x.e[+n.em] || 0) + 1;
    });
    Object.keys(T).sort().forEach(function (k) {
      var x = T[k];
      if (x.ids.length < 2 || (PON && Object.keys(x.ppl).length < 2)) return;
      var em = Object.keys(x.e).sort(function (p, q) { return x.e[q] - x.e[p] || p - q; })[0];
      add({ name: x.name, from: "about", em: +em, ids: x.ids, g: "stated" });
    });
    /* what holds the situation in place: themes of the hinder-side notes that hang together */
    (S.holds || []).forEach(function (h) {
      var hw = String(h.name).toLowerCase().split(" ");
      /* never people: a theme whose head word names a group ("hospital board") is left out */
      if (gsmCondPpl({ show: h.name, key: [hw[hw.length - 1]] })) return;
      h.ids.length >= 2 && add({ name: h.name, from: "holds", ids: h.ids, g: "placed" });
    });
    /* the loops between groups: one group's emotion is a condition for the other's */
    (S.loops || []).forEach(function (p) {
      if (!p || !p.a || !p.b || !p.x || !p.y) return;
      add({ name: "the loop between " + p.a.show + " and " + p.b.show, from: "loop", ids: [p.x.ref, p.y.ref], g: "placed" });
    });
    /* what the story says the system protects */
    var Tn = F.tension && F.tension.v;
    Tn && Tn.prot && add({ name: Tn.prot.split(":")[0], full: Tn.prot, from: "protects", ids: [], g: "inferred" });
    gsmFindPut("conditions", L, "placed");
    return L;
  }
  window.gsmFindCond = gsmFindCond;
  /* the one condition a card changes: the condition most of its notes are about; the card on what holds the situation
     changes what the story says the system protects. No line when no condition carries two of its notes. */
  function gsmCondFor(c) {
    var L = gsmFindCond();
    if (!L || !L.length) return null;
    var ids = gsmTAIds(c),
      held = L.filter(function (x) { return "holds" === x.from; }),
      hit = function (x) { return x.ids.filter(function (i) { return ids[i]; }).length; };
    if (held.length >= 2 && held.filter(function (x) { return hit(x) >= 2; }).length >= 2) {
      var pr = L.filter(function (x) { return "protects" === x.from; })[0];
      if (pr) return { c: pr, n: 0 };
    }
    var ORD = { about: 0, holds: 1, loop: 2 }, best = null;
    L.forEach(function (x) {
      if (!(x.from in ORD)) return;
      var n = hit(x);
      if (n < 2) return;
      if (!best || n > best.n || (n === best.n && ORD[x.from] < ORD[best.c.from])) best = { c: x, n: n };
    });
    return best;
  }
  function gsmCondLine(B) {
    var x = B.c, n = GSM_NUMW[B.n] || B.n;
    if ("about" === x.from) return Gt(x.name) + ": the " + GSMEMO[x.em] + " in " + n + " of this card’s notes is aimed at it.";
    if ("holds" === x.from) return Gt(x.name) + ", which " + n + " of this card’s notes place among what holds the situation where it is.";
    if ("loop" === x.from) return Gt(x.name) + ": each group’s emotion is a condition for the other’s.";
    return "What the story suggests the system protects: " + x.full + ".";
  }
  function gsmTACond(c) {
    if (!window.GSM_COND) return;
    var sp = c.querySelector(".bd > .tastrip");
    if (!sp || sp.querySelector(".tacond")) return;
    var B = gsmCondFor(c);
    if (!B) return;
    var t = gsmCondLine(B),
      d = document.createElement("div"),
      fm = sp.querySelector(":scope > .tafmr");
    d.className = "tacond";
    d.innerHTML = '<span class="tsl">THE CONDITION THIS CHANGES</span> ' + t.charAt(0).toUpperCase() + t.slice(1);
    sp.insertBefore(d, fm ? fm.nextSibling : sp.firstChild);
  }
'''
s = s[:a] + NEW + s[b:]
s, k = re.subn(r'textContent = "v40\d"', 'textContent = "v405"', s); assert k == 1
open(P, "w", encoding="utf-8").write(s)
print("ok")

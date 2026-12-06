#!/usr/bin/env python3
"""v381: make the two pages agree.

The story on Landscape Analysis names what the system protects (or, with no one thing, what each part
protects), how change succeeds against it, and what the user's own design does and does not yet reach.
It now keeps that as one record, window.gsmTension, and Taking Action reads the same record:
  - THE TEST gets a row "What the system protects" (first under WHAT HOLDS IT), in the story's words,
    with a YES / PARTLY / NOT YET verdict from what the design reaches.
  - The card that acts on what holds (data-seed="sys") says, under WHY THIS HELPS THE GOAL, what those
    parts protect and how change succeeds against it, in the same words.
Applied from both ends (the story is built later than Taking Action, on a timer), so whichever comes
last puts it in. Idempotent (.tatens / .tawyten markers).
"""
import sys

P = "gsm-readable.js"
s = open(P, encoding="utf-8").read()


def rep(old, new, n=1):
    global s
    c = s.count(old)
    if c != n:
        sys.exit("expected %d, found %d: %r" % (n, c, old[:90]))
    s = s.replace(old, new)


# 1. reset the record whenever a story is built afresh
rep(
    """  function gsmStories(mt) {
    if (!mt || mt.querySelector(".stories")) return;
""",
    """  function gsmStories(mt) {
    if (!mt || mt.querySelector(".stories")) return;
    /* v381: the story's tension, read by Taking Action too; null until a story names one */
    window.gsmTension = null;
""",
)

# 2. several stories: the parts list once, used by the story and the record
rep(
    """    var WHO = { start: "at the start", mid: "partway to the goal", goal: "close to the goal" };
    K ||
      EP.push(
        "Underneath, no one thing is protected from beginning to end. Each part of the resistance protects something of its own: " +
          (function (L) {
            return L.length > 1 ? L.slice(0, -1).join("; ") + "; and " + L[L.length - 1] : L[0];
          })(
            CH.map(function (c) {
              return (c.second ? "at the start, a second time" : WHO[c.wh]) + ", " + ((c.d && c.d.obj) || SHORT[c.key]);
            }),
          ) +
          ". So no single answer reaches all of it: each part has to be met where it forms, with what it protects provided another way there.",
      );""",
    """    var WHO = { start: "at the start", mid: "partway to the goal", goal: "close to the goal" },
      PARTS = (function (L) {
        return L.length > 1 ? L.slice(0, -1).join("; ") + "; and " + L[L.length - 1] : L[0];
      })(
        CH.map(function (c) {
          return (c.second ? "at the start, a second time" : WHO[c.wh]) + ", " + ((c.d && c.d.obj) || SHORT[c.key]);
        }),
      );
    K ||
      EP.push(
        "Underneath, no one thing is protected from beginning to end. Each part of the resistance protects something of its own: " +
          PARTS +
          ". So no single answer reaches all of it: each part has to be met where it forms, with what it protects provided another way there.",
      );""",
)

rep(
    """    EP.push(
      (K ? "Change succeeds here not when the resistance is overcome but when what it protects is provided another way: " : "Change succeeds here not when the resistance is overcome but when what each part protects is provided another way.") +
        (K ? ({
          legit: "a new arrangement people can hold as legitimately as the old one.",
          ident: "a new way of working people can recognize themselves in.",
          trad: "a new way people can come to take for granted just as they took the old one.",
          liv: "a way forward that keeps people's work and standing.",
          fear: "a way to take the risk that does not leave people to carry the blame alone.",
          expect: "results people can see and come to expect instead.",
        }[K] || "a new order as predictable as the old one.") : "") +""",
    """    var SUCC = K
      ? {
          legit: "a new arrangement people can hold as legitimately as the old one",
          ident: "a new way of working people can recognize themselves in",
          trad: "a new way people can come to take for granted just as they took the old one",
          liv: "a way forward that keeps people's work and standing",
          fear: "a way to take the risk that does not leave people to carry the blame alone",
          expect: "results people can see and come to expect instead",
        }[K] || "a new order as predictable as the old one"
      : "";
    window.gsmTension = {
      root: mt.closest("#gsm"),
      K: K,
      prot: K ? INV : "",
      parts: K ? "" : PARTS,
      succ: K ? "what it protects is provided another way: " + SUCC : "",
      lv: LV.slice(),
      no: NO.slice(),
    };
    EP.push(
      (K ? "Change succeeds here not when the resistance is overcome but when what it protects is provided another way: " : "Change succeeds here not when the resistance is overcome but when what each part protects is provided another way.") +
        (K ? SUCC + "." : "") +""",
)

# 3. the one-story reading (place maps, and line maps with one low ground)
rep(
    """    EP.push(
      "Change succeeds here not when people are argued out of their reasons but when the work stops costing them what they protect: " +
        gsmMeanList(KEYS.slice(0, 3).map(function (k) { return GIVE[k]; })) +""",
    """    window.gsmTension = {
      root: mt.closest("#gsm"),
      K: K,
      prot: INV,
      parts: "",
      succ: "the work stops costing them what they protect: " + gsmMeanList(KEYS.slice(0, 3).map(function (k) { return GIVE[k]; })),
      lv: LV.slice(),
      no: NO.slice(),
    };
    EP.push(
      "Change succeeds here not when people are argued out of their reasons but when the work stops costing them what they protect: " +
        gsmMeanList(KEYS.slice(0, 3).map(function (k) { return GIVE[k]; })) +""",
)

# 4. Taking Action reads it: THE TEST row and the card that acts on what holds
rep(
    """    window.gsmTAV = (window.gsmTAV || 0) + 1;
  }
  function gsmActUI(card, key, bd) {""",
    """    window.gsmTAV = (window.gsmTAV || 0) + 1;
    try {
      gsmTensApply();
    } catch (e) {}
  }
  /* v381: Taking Action acts on the tension the story names, in the story's words (window.gsmTension) */
  function gsmTensApply() {
    window.gsmTensApply = gsmTensApply;
    var T = window.gsmTension;
    if (!T || !T.root || !document.contains(T.root)) return;
    var tst = T.root.querySelector(".tatst");
    if (!tst) return;
    var Rt = T.root;
    /* the card that acts on what holds says what those parts protect */
    var c = Rt.querySelector('.coa[data-seed="sys"]'),
      w = c && c.querySelector(".tawy");
    if (w && !w.querySelector(".tawyten")) {
      var sp = document.createElement("span");
      sp.className = "tawyten";
      sp.textContent = T.K
        ? " Underneath, they protect " + T.prot.split(":")[0].replace(/^its /, "the system\u2019s ") + ", and change succeeds here when " + T.succ.replace(/^what it protects/, "what they protect") + "."
        : " Each part of it protects something of its own, so each part has to be met where it forms, with what it protects provided another way there.";
      w.appendChild(sp);
    }
    if (tst.querySelector(".tatens")) return;
    var cap = function (x) {
        return x.charAt(0).toUpperCase() + x.slice(1);
      },
      v = T.lv.length ? "partly" : T.no.length ? "not yet" : "",
      body =
        (T.K
          ? "Underneath, the system protects " + T.prot + ". Change succeeds here when " + T.succ + "."
          : "Underneath, no one thing is protected from beginning to end. Each part of the resistance protects something of its own: " +
            T.parts +
            ". Each part has to be met where it forms, with what it protects provided another way there.") +
        (T.lv.length ? " What you would design already reaches part of this: " + gsmMeanList(T.lv) + "." : "") +
        (T.no.length ? " Nothing proposed yet says " + gsmMeanList(T.no) + "." : ""),
      d = document.createElement("div");
    d.className = "tatens";
    d.innerHTML =
      "<i>What the system protects</i> " +
      (v
        ? '<span class="tav tav-' + v.replace(" ", "") + '" title="' +
          { yes: "What you would design (Q.5 to Q.7) reaches all of this", partly: "What you would design (Q.5 to Q.7) reaches part of this, not all", "not yet": "Nothing you would design (Q.5 to Q.7) reaches this yet" }[v] +
          '">' + v.toUpperCase() + "</span> "
        : "") +
      Gt(body);
    var hold = [].slice.call(tst.querySelectorAll(".tatr")).filter(function (r) {
      var l = r.querySelector(".tatl");
      return l && /^what holds it$/i.test(l.textContent.trim());
    })[0];
    if (hold) {
      var l = hold.querySelector(".tatl");
      l.nextSibling ? hold.insertBefore(d, l.nextSibling) : hold.appendChild(d);
    } else {
      hold = document.createElement("div");
      hold.className = "tatr";
      hold.innerHTML = '<div class="tatl">What holds it</div>';
      hold.appendChild(d);
      var first = tst.querySelector(".tatr");
      first ? tst.insertBefore(hold, first) : tst.appendChild(hold);
    }
  }
  function gsmActUI(card, key, bd) {""",
)

# 5. the story is built later than Taking Action (on a timer): it applies too
rep(
    """    /* v251: AT A GLANCE opens with what the system is doing; the gap count is on Taking Action */
    try {""",
    """    try {
      gsmTensApply();
    } catch (e) {}
    /* v251: AT A GLANCE opens with what the system is doing; the gap count is on Taking Action */
    try {""",
)
rep(
    """    /* the story in greater detail: the seven moves */
    var S = [];""",
    """    try {
      gsmTensApply();
    } catch (e) {}
    /* the story in greater detail: the seven moves */
    var S = [];""",
)

rep('t.textContent = "v380"', 't.textContent = "v381"')
open(P, "w", encoding="utf-8").write(s)
print("ok")

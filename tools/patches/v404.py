# v404: F1 S4 step 3. The PDF's per-card reads (title, ctx, mode, first, why, kind, cost, watch, tip, chk, time,
# LOOKING AHEAD, steps) go onto each card's gsmFind.cards row, recorded where the page finishes the card: at the end of
# the Taking Action pass (gsmFindTA) and where a card's way strip is redrawn. The PDF reads the rows, not the card.
import sys
F = sys.argv[1] if len(sys.argv) > 1 else 'gsm-readable.js'
s = open(F).read()
def r(a, b, n=1):
    global s
    c = s.count(a)
    assert c == n, (c, a[:80])
    s = s.replace(a, b)

# 1. the writer, next to gsmFcRow
r('''  function gsmTAS(card) {''', '''  /* F1 S4 step 3 (v404): the card's report fields go onto its row, after the page's text rules (gsmTidy) */
  function gsmFcSnap(c) {
    var r = gsmFcRow(c);
    if (!r) return;
    try {
      gsmTidy(c);
    } catch (e) {}
    var o = function (sel) {
        var e = c.querySelector(sel);
        return e ? e.outerHTML : "";
      },
      st = [];
    [].slice.call(c.querySelectorAll(".csec")).forEach(function (x) {
      var l = x.querySelector(".csl");
      l && /^(FIRST MOVES|THE SEQUENCE)/.test(l.textContent.trim()) && !st.length &&
        (st = [].map.call(x.querySelectorAll("li"), function (li) { return li.outerHTML; }));
    });
    r.pdf = {
      title: o(".taact"), ctx: o(".tactx b"), mode: o(".mode"), first: o(".tafmr"), why: o(".tawy"), kind: o(".coacall"),
      cost: o(".tacost"), watch: o(".tawatch"), tip: o(".tatip"), chk: o(".tachk"), time: o(".tatime"),
      la: [].map.call(c.querySelectorAll(".tala .tala-r"), function (x) { return x.outerHTML; }),
      steps: st,
    };
  }
  window.gsmFcSnap = gsmFcSnap; /* the way strip is redrawn in another scope */
  function gsmTAS(card) {''')

# 2. every card at the end of the Taking Action pass
r('''      }) : [],
    }, "inferred");
  }
  /* the whole workbook read as one story''', '''      }) : [],
    }, "inferred");
    P && [].forEach.call(P.querySelectorAll(".coa"), gsmFcSnap);
  }
  /* the whole workbook read as one story''')

# 3. a card whose way strip was just redrawn
r('''                n !== o && (el.innerHTML = n);
              });
          } catch (e) {}
        } catch (e) {}''', '''                n !== o && (el.innerHTML = n);
              });
            cd0 && window.gsmFcSnap && window.gsmFcSnap(cd0);
          } catch (e) {}
        } catch (e) {}''')

# 4. the PDF reads the row
r('''      var pick = function (sel) {
          return txt(c.querySelector(sel));
        },
        call = c.querySelector(".coacall"),
        K = {
          title: pick(".taact"),
          ctx: pick(".tactx b"),
          mode: pick(".mode"),
          first: pick(".tafmr"),
          why: pick(".tawy"),
          kind: call ? txt(call) : "",
          cost: pick(".tacost"),
          watch: pick(".tawatch"),''', '''      /* F1 S4 step 3 (v404): the card's fields come from its gsmFind.cards row */
      var FR = (window.gsmFcRowOf && window.gsmFcRowOf(c)) || {},
        FP = FR.pdf || { la: [], steps: [] },
        pick = function (k) {
          return txt(hd(FP[k]));
        },
        K = {
          title: pick("title"),
          ctx: pick("ctx"),
          mode: pick("mode"),
          first: pick("first"),
          why: pick("why"),
          kind: pick("kind"),
          cost: pick("cost"),
          watch: pick("watch"),''')
r('''          tip: pick(".tatip"),
          chk: pick(".tachk"),
          time: pick(".tatime"),
          la: [].slice.call(c.querySelectorAll(".tala .tala-r")).map(function (r) {
            var l = r.querySelector(".tsl"),''', '''          tip: pick("tip"),
          chk: pick("chk"),
          time: pick("time"),
          la: (FP.la || []).map(function (h) {
            var r = hd(h).firstElementChild,
              l = r && r.querySelector(".tsl"),''')
r('''          steps: [],
          img: null,
        };
      [].slice.call(c.querySelectorAll(".csec")).forEach(function (s) {
        var l = s.querySelector(".csl");
        l && /^(FIRST MOVES|THE SEQUENCE)/.test(l.textContent.trim()) && !K.steps.length &&
          (K.steps = [].slice.call(s.querySelectorAll("li")).map(txt).filter(Boolean));
      });''', '''          steps: (FP.steps || []).map(function (h) {
            return txt(hd(h));
          }).filter(Boolean),
          img: null,
        };''')
r('''  window.gsmFcSnap = gsmFcSnap;''', '''  window.gsmFcSnap = gsmFcSnap;
  window.gsmFcRowOf = gsmFcRow; /* the PDF is built in another scope */''')
open(F, 'w').write(s)
print('v404 ok')

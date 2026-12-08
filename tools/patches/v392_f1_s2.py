# F1 S2 (cheap part): systems, structure, splits, tension go into gsmFind as data at the one place each is made;
# late:1 pickup goes. Records kept per data version so a passing leave-one-out rebuild doesn't drop them. No output change.
p = "gsm-readable.js"; s = open(p).read()
def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:70]); s = s.replace(a, b)
rep('''  function gsmFind() {
    var ver = gsmFindVer();
    if (!GSMFIND || GSMFIND.ver !== ver) {''', '''  var GSMFINDS = {}, GSMFINDQ = [];
  function gsmFind() {
    var ver = gsmFindVer();
    if (!GSMFIND || GSMFIND.ver !== ver) GSMFIND = GSMFINDS[ver] || null;
    if (!GSMFIND) {''')
rep('''        lastMile: { v: !!lm, g: "placed" },
      };
    }''', '''        lastMile: { v: !!lm, g: "placed" },
        systems: { v: gsmSystems(), g: "placed" },
      };
      GSMFINDS[ver] = GSMFIND;
      GSMFINDQ.push(ver);
      GSMFINDQ.length > 4 && delete GSMFINDS[GSMFINDQ.shift()];
    }
    return GSMFIND;
  }
  /* S2 (v392): a field made while a page draws (structure, splits, tension) is put into the record where it is made */
  function gsmFindPut(k, v, g) {
    try {
      gsmFind()[k] = { v: v, g: g };
    } catch (e) {}
  }''')
# drop the late pickup block
a = s.index('    var F = GSMFIND,\n      T = window.gsmTension,')
b = s.index('    return F;\n  }\n  window.gsmFind = gsmFind;')
s = s[:a] + s[b + len('    return F;\n  }\n'):]
rep('''    var Y = gsmSystems();
    window.gsmSys = Y;
    if (!Y.several) return gsmPlaceStory(mt);''', '''    var Y = gsmFind().systems.v;
    window.gsmSys = Y;
    if (!Y.several) return gsmPlaceStory(mt);''')
rep('''    window.gsmTension = null;
    var HD = gsmHolds''', '''    window.gsmTension = null;
    gsmFindPut("tension", null, "inferred");
    var HD = gsmHolds''')
rep('''      lv: LV.slice(),
      no: NO.slice(),
    };
    EP.push(''', '''      lv: LV.slice(),
      no: NO.slice(),
    };
    gsmFindPut("tension", (function (T) { return { K: T.K, prot: T.prot, parts: T.parts, succ: T.succ, lv: T.lv.slice(), no: T.no.slice() }; })(window.gsmTension), "inferred");
    EP.push(''', 2)
rep('''      return phKeep(gsmStructBuild) || "";''', '''      var r = phKeep(gsmStructBuild) || "",
        SS = window.gsmStructSum || {};
      gsmFindPut("structure", { targets: SS.targets, loops: SS.loops, modes: SS.modes, groups: SS.groups, cross: SS.cross, opp: SS.opp }, "inferred");
      return r;''')
rep('''                    window.gsmSplit = gsmSplitPhrases(window.gsmSplit, N);
                  } catch (e0) {
                    window.gsmSplit = [];
                  }''', '''                    window.gsmSplit = gsmSplitPhrases(window.gsmSplit, N);
                  } catch (e0) {
                    window.gsmSplit = [];
                  }
                  gsmFindPut(
                    "splits",
                    window.gsmSplit.map(function (r) {
                      return { lab: r.lab, names: (r.names || []).slice(), up: r.su, down: r.sd, ids: gsmFindIds(r.ids) };
                    }),
                    "stated",
                  );''')
s = s.replace('textContent = "v391"', 'textContent = "v392"')
open(p, "w").write(s)

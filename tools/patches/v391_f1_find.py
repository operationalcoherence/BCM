# F1 S1: window.gsmFind, one findings record built from what the engine already computes. No output change.
import sys
p = "gsm-readable.js"; s = open(p).read()
def rep(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:60]); s = s.replace(a, b)
rep('  window.gsmLastMile = gsmLastMile;\n', r'''  window.gsmLastMile = gsmLastMile;
  /* F1 (v391): one findings record behind every page. Built once per data version from what the engine
     already computes; pages move onto it step by step (S2 Landscape Analysis, S3 Taking Action, S4 PDF,
     leader, admin). Each field: { v: value, ids: note ids, ppl: people, g: grade }; grade is
     "stated" (the person said it), "placed" (where they put it on the map), or "inferred" (the engine's reading).
     Fields that pages still build while drawing (tension, systems, structure, splits) are picked up when
     present and marked late:1 until S2 moves their builders in front of the pages. */
  var GSMFIND = null,
    GSM_SRCN = ["seen", "told", "documented", "assumed"];
  function gsmFindVer() {
    var D = window.gsmData ? window.gsmData() : C,
      M = (D && D.m) || [],
      P = (C && C.p && C.p.m) || [],
      h = 5381;
    M.concat(P).forEach(function (r) {
      var t = r ? JSON.stringify(r.slice(0, 10)) : "";
      for (var i = 0; i < t.length; i++) h = ((h << 5) + h + t.charCodeAt(i)) | 0;
    });
    return M.length + "." + P.length + "." + h;
  }
  function gsmFindIds(L) {
    var o = {};
    (L || []).forEach(function (x) {
      x = gsmTANorm(x);
      x && (o[x] = 1);
    });
    return Object.keys(o).sort();
  }
  function gsmFind() {
    var ver = gsmFindVer();
    if (!GSMFIND || GSMFIND.ver !== ver) {
      var D = window.gsmData ? window.gsmData() : C,
        M = (D && D.m) || [],
        P = (C && C.p && C.p.m) || [],
        byN = [0, 0, 0, 0],
        byP = {},
        lm = null;
      M.concat(P).forEach(function (r) {
        if (!r) return;
        var k = GSM_SRCN[gsmSrcOf(r)] ? gsmSrcOf(r) : 0,
          w = String(r[9] || "").trim() || "you";
        byN[k]++;
        (byP[w] = byP[w] || [0, 0, 0, 0])[k]++;
      });
      try {
        lm = gsmLastMile();
      } catch (e) {}
      GSMFIND = {
        ver: ver,
        people: { v: gsmPplOn() ? Object.keys(byP).length : 1, g: "stated" },
        sources: { v: { names: GSM_SRCN, notes: byN, people: byP }, g: "stated" },
        lastMile: { v: !!lm, g: "placed" },
      };
    }
    var F = GSMFIND,
      T = window.gsmTension,
      SS = window.gsmStructSum,
      Y = window.gsmSys,
      SP = window.gsmSplit;
    if (T && !F.tension) F.tension = { v: { K: T.K, prot: T.prot, parts: T.parts, succ: T.succ, lv: T.lv, no: T.no }, g: "inferred", late: 1 };
    if (Y && !F.systems) F.systems = { v: Y, g: "placed", late: 1 };
    if (SS && !F.structure)
      F.structure = { v: { targets: SS.targets, loops: SS.loops, modes: SS.modes, groups: SS.groups, cross: SS.cross, opp: SS.opp }, g: "inferred", late: 1 };
    if (SP && !F.splits)
      F.splits = {
        v: SP.map(function (r) {
          return { lab: r.lab, names: (r.names || []).slice(), up: r.su, down: r.sd, ids: gsmFindIds(r.ids) };
        }),
        g: "stated",
        late: 1,
      };
    return F;
  }
  window.gsmFind = gsmFind;
''')
rep('t && (t.textContent = "v390");', 't && (t.textContent = "v391");')
open(p, "w").write(s); print("ok")

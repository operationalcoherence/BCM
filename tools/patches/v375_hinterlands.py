"""v375 (5 Dec 2026): the hinterlands follow the data set (Gregory chose version B of the mockup: "truer to the data set").
One layer, how much the notes inform the land (distance to the nearest emotion note), drives color, rock face, height, and growth.
Wording: the questions and notes are the data set that drives the landscape (Landscape Analysis intro, legends, tap panel).
Run from the repo root: python3 tools/patches/v375_hinterlands.py"""
R = 'tools/relief/relief.js'; E = 'gsm-readable.js'
def rep(s, a, b):
    assert s.count(a) == 1, a[:70]; return s.replace(a, b)
s = open(R).read()
s = rep(s, "  const hRaw = (x, y) => bil(D.hn, x, y) * HS;",
"""  /* v375: the questions and notes are the data set. How much they inform each spot (distance to the nearest emotion note)
     drives everything: color and rock face fade out 12 to 28 units from the nearest note; the height eases to plain,
     gently rolling land over 24 to 65 units (wider, so landforms stay natural); trees and grass grow where the color is
     gone, thicker than before; uncolored slopes are soil, not rock (bare rock means two distant emotions meet). */
  const KN0 = 12, KN1 = 28, KH0 = 24, KH1 = 65, KNOTES = (D.notes || []).filter(n => n.e != null);
  const ndAt = (x, y) => { let nd = 1e9; for (const n of KNOTES) { const d = (n.x - x) ** 2 + (n.y - y) ** 2; if (d < nd) nd = d; } return Math.sqrt(nd); };
  const knownAt = (x, y) => (PL || !KNOTES.length) ? 1 : 1 - sstep(KN0, KN1, ndAt(x, y)), knownH = (x, y) => (PL || !KNOTES.length) ? 1 : 1 - sstep(KH0, KH1, ndAt(x, y));
  let HNEU = 0; if (!PL) { const sv = Array.from(D.hn).sort((a, b) => a - b); HNEU = sv[sv.length >> 1]; }
  const hRaw = (x, y) => { const h0 = bil(D.hn, x, y) * HS; if (PL) return h0; const k = knownH(x, y); return k > 0.999 ? h0 : h0 * k + (HNEU * HS + (fbm(x * 0.02 + 40, y * 0.02 - 9, 3) - 0.5) * 9) * (1 - k); };""")
s = rep(s, "EF.a[o + K] = Math.max(EF.a[o + K], pw); } }",
    "EF.a[o + K] = Math.max(EF.a[o + K], pw); } }\n    { const kn = knownAt(x, y); EF.a[o + K] *= kn; EF.a[o + K + 1] *= kn; }")
s = rep(s, "tR = sstep(0.55, 1.15, s + (n1 - 0.5) * 0.5), tS = sstep(0.25, 0.55, s + (n1 - 0.5) * 0.6) * (1 - tR);",
    "tR0 = sstep(0.55, 1.15, s + (n1 - 0.5) * 0.5), knT = PL ? 1 : knownAt(x, y), tR = tR0 * knT, tS = Math.min(1, sstep(0.25, 0.55, s + (n1 - 0.5) * 0.6) * (1 - tR) + tR0 * (1 - knT) * 0.85);")
s = rep(s, "const far = sstep(20, 40, nd); if (st > 0.34 && far <= 0) continue;", "const far = 0; if (st > 0.34) continue;")
s = rep(s, "if (r < sstep(0.4, 0.65, grove) * 0.8 * clear)", "if (r < Math.min(0.95, sstep(0.28, 0.58, grove) * 1.05 + 0.12) * clear)")
s = rep(s, "<span>The hinterlands: trees, tall grass, and plain ground with no color. No notes are near, so there is no information here.</span>",
    "<span>The hinterlands: trees, tall grass, and soil with no color. Your questions and notes are the data set that drives this landscape; no notes are near here, so the data set says nothing about this land.</span>")
open(R, 'w').write(s)
e = open(E).read()
e = rep(e, '"The hinterlands: plain ground with no color. No notes are near, so there is no information here",',
    '"The hinterlands: trees, grass, and soil with no color. No notes are near, so the data set says nothing about this land",')
e = rep(e, 'panel("THE HINTERLANDS", [], ["No notes are near: nothing was written about this part of the landscape, so the map has no information about it."]);\n            return { head: "The hinterlands", body: "No notes are near, so there is no information here." };',
    'panel("THE HINTERLANDS", [], ["No notes are near: nothing in the data set speaks to this part of the landscape, so the map leaves it plain."]);\n            return { head: "The hinterlands", body: "No notes are near, so the data set says nothing about this land." };')
e = rep(e, 'gsmWhose("Your landscape", "The landscape", "{who}’s landscape") + " with the notes and questions removed: only the emotions from the notes " + gsmWhose("you", "everyone", "they") + " provided earlier. Before reading',
    'gsmWhose("Your", "The", "{who}’s") + " questions and notes are the data set, and the data set drives this landscape. Here it is with the notes and questions taken off: only the emotions in the notes " + gsmWhose("you", "everyone", "they") + " wrote, shaping the land where they sit. Where there are no notes there is no data, so the land is left as hinterlands of trees, grass, and soil. Before reading')
e = rep(e, 't && (t.textContent = "v374");', 't && (t.textContent = "v375");')
open(E, 'w').write(e); print('v375 applied')
# speed: distance to the nearest note read from a precomputed grid (bilinear), not a loop over notes per pixel
s = open(R).read()
s = rep(s, "  const ndAt = (x, y) => { let nd = 1e9; for (const n of KNOTES) { const d = (n.x - x) ** 2 + (n.y - y) ** 2; if (d < nd) nd = d; } return Math.sqrt(nd); };",
"""  const ndRaw = (x, y) => { let nd = 1e9; for (const n of KNOTES) { const d = (n.x - x) ** 2 + (n.y - y) ** 2; if (d < nd) nd = d; } return Math.sqrt(nd); };
  const NDW = 220, NDH = Math.max(2, Math.round(NDW * H / W)), NDG = new Float32Array(NDW * NDH);
  if (!PL && KNOTES.length) for (let j = 0; j < NDH; j++) for (let i = 0; i < NDW; i++) NDG[j * NDW + i] = ndRaw(i / (NDW - 1) * W, j / (NDH - 1) * H);
  const ndAt = (x, y) => { const fx = Math.max(0, Math.min(NDW - 1.001, x / W * (NDW - 1))), fy = Math.max(0, Math.min(NDH - 1.001, y / H * (NDH - 1))), i = fx | 0, j = fy | 0, u = fx - i, v = fy - j, g = (a, b) => NDG[b * NDW + a];
    return g(i, j) * (1 - u) * (1 - v) + g(i + 1, j) * u * (1 - v) + g(i, j + 1) * (1 - u) * v + g(i + 1, j + 1) * u * v; };""")
open(R, 'w').write(s); print('speed patch applied')

# v408: the card's terrain map (THE WAY THROUGH IT) was failing on every card since F1 S3 (v401): the terrain code runs
# in another scope and called gsmFcRow directly, so it fell back to the old flat line chart. It now reads
# window.gsmFcRowOf, with the card's data-ids as a fallback.
P = "gsm-readable.js"
s = open(P, encoding="utf-8").read()
def rep(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:80])
    s = s.replace(a, b)
rep('ids: ((gsmFcRow(h.closest(".coa")) || {}).wayIds || [])',
    'ids: (((window.gsmFcRowOf && window.gsmFcRowOf(h.closest(".coa"))) || {}).wayIds || (h.getAttribute("data-ids") || "").split(","))')
rep('t.textContent = "v407"', 't.textContent = "v408"')
open(P, "w", encoding="utf-8").write(s)
print("v408 patch applied")

# v382 — Trust firsthand notes more (6 Dec 2026)

Queue item (his list, 4 Dec, Taking Action): "notes resting on hearsay or an assumption count for less."

**The rule.** A note someone was told (source 1) or that is an assumption (source 3) weighs half of one that was seen (0)
or is on record (2). A note with no source keeps full weight, so a workbook that marks no sources reads exactly as before.
`gsmTW(x)` gives the weight; `gsmPS` (the v377 "how much of a set leans one way") now sums it, for one person too.
With several people, a person whose notes in the set are all told or assumed weighs half a person.

What it changes:
- **Which emotion leads** a set: the story's emotions and order (`gsmStEm`), the strategy's main emotion (`DOM`), the
  order of WHAT HOLDS THE SITUATION IN PLACE (`GRP` / "mostly"), the card's main resistant emotion (WHO PUSHES BACK).
- **TIPPING POINT**: counts shown stay whole numbers (notes or people). With several people, which way a person leans
  is weighed by how they know it.
- **FIRST MOVE** of the hold card: among notes tied to as many others, one seen or on record comes first.
- **CHECK FIRST** (new card line, under FIRST MOVE): when a card has 3+ notes with a source and most were told or
  assumed, and it leans on them clearly more than the workbook does (10 points above the workbook's share), or wholly:
  "Six of the eight notes behind this card were heard from someone else, more than across the rest of the workbook, so
  they weigh less here. Before the first move, find someone who has seen them for themselves." Not said on every card
  when the whole workbook rests on hearsay (Landscape Analysis WHAT IT RESTS ON already says that once).
- The PDF report carries CHECK FIRST under First move; the project leader's Taking Action shows it (same code).

## Effect

| | |
|---|---|
| wb_1120, wb_clinic | unchanged (sources all seen or unmarked) |
| fuel_break_20 | WHAT HOLDS: distrust now comes before aggression (the aggression notes were mostly told). No CHECK FIRST: every card sits near the workbook's 57% |
| fuel_break_skew | as above, plus CHECK FIRST on one card (24 of 36) |
| wb_big | hold card's FIRST MOVE starts from a different note; CHECK FIRST on one card |
| wb_broadview_spatial | CHECK FIRST on its card: everything it rests on is assumed |
| leader (sample project) | CHECK FIRST on one card (10 of 15) |

Checks: proofread (7 workbooks + --lead) ALL CLEAN; vague_titles ALL PASS; matrix (6 workbooks) no errors, no
injection; leadwalk no errors; v362 PDF ALL PASS and the PDF shows CHECK FIRST.

Still counted by notes: the WHAT TO WATCH FOR picks (from v377) and the hearsay count in WHAT IT RESTS ON on Landscape
Analysis. Theme ranking (WHAT HOLDS, card titles) is not weighed by source; a theme told twice still counts as twice.

Patch: tools/patches/v382_trust_firsthand.py.

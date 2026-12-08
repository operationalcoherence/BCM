# v408 — fix: the card's terrain map (THE WAY THROUGH IT) is back

- Since v401 (F1 S3 step 3) every card's terrain map failed ("gsmFcRow is not defined": the terrain code runs in another scope) and the card fell back to the old flat line chart. Gregory saw it on wb_1120 (12-08 10:41).
- The terrain code now reads window.gsmFcRowOf, with the card's data-ids as a fallback. All cards mount on fuel_break_20 and wb_1120 (canvas, no data-fail).
- New check worth keeping: scroll every .gterr-card into view and count data-fail (none should fail). wordnet can't see this; it reads text only.
- Checks: wordnet same on six; proofread 7 + --lead ALL CLEAN; vague_titles ALL PASS; matrix ok; answerkey 1/150; leadwalk clean.
- Patch: tools/patches/v408.py.

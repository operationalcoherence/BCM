# v403: F1 S4 step 2, the PDF reads the rest of its text from gsmFind

- New record rows, put in where the page finishes each section, with the page's own text rules (gsmTidy) run first: gsmFind.glance (AT A GLANCE), .why (WHY IT BEHAVES THIS WAY), .bare (the force bar's names, shares and colors from the builder's data, and the paragraphs under it), .test (THE CHEAPEST FIRST MOVE, THE TEST, and its rows), and story.one (the whole workbook read as one story).
- Written at: the glance build and the end of both story builders (they add WHAT THE SYSTEM IS DOING and drop a card); the bare landscape after it is drawn (window.gsmFindBare, other module); the tension pass, the last to touch THE TEST (gsmTensApply now wraps gsmTensApply0 and records at every exit).
- The PDF's collect() reads these rows; no more querySelector reads of page text there (the card loop is S4 step 3). The bar color no longer comes from getComputedStyle.
- Probe: the PDF's gathered text (everything but the pictures) is identical before and after on wb_1120, wb_broadview_spatial, wb_clinic, fuel_break_20, and wb_big.
- Checks: wordnet same on six, proofread 7 + lead, vague_titles, matrix, answerkey, leadwalk.
- Left for S4: the PDF's per-card reads (title, first move, why, cost, look-ahead, steps), then the leader copy.

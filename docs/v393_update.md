# v393: F1 S2b step 1, WHAT STANDS OUT part 1 onto gsmFind (8 Dec 2026)

No text change (wordnet same on all six).

- The builder puts each finding of 9 labels (CONDITION NOT IN Q.5–Q.7, CONDITION IN THE WAY, ROOT CONDITION, FOR AND AGAINST, … ON THE MAP, … AND ON THE REDESIGN LIST, CROSSES THE GROUND LINE, RUNS TOGETHER, AT THE CENTER) into gsmFind.stands as a row (gsmStandPush): kind, html, rank, meanWords (the bold words gsmMeanRun reads), otherSide. The tuple carries its row; the rule gets data-fs.
- gsmAnOnce puts the other-side note count into the CROSSES row.
- gsmMeanRun takes its words from the row, and fills the row with the mean line, raw names (word + sentence after it, before gsmFsName), Q tag, and whole text (gsmStandFill, from the row's strings, no page read).
- gsmFsStand reads the row for these kinds; the HTML read stays as fallback for the other 8 kinds and for any rule without a row. gsmFsNames split into gsmFsRaw + gsmFsPick.
- Probe on 7 workbooks: label, mean, names, Q tag, and meanWords match the old page read on every row.
- Checks: wordnet same (6), proofread ALL CLEAN (7 + lead), vague_titles ALL PASS, matrix no errors, dump2 2,4 only the label, leadwalk no errors, answerkey unchanged (0/2, 1/150).

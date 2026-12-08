# v399: F1 S3 step 1, card note ids onto gsmFind (8 Dec 2026)

- Each Taking Action card (all five .coa builders) puts its row in gsmFind.cards where it is built: {seed, mode, test {v,s}, way, seedIds, wayIds}; the card carries data-fc=<i>. The list is reset where the cards are built each render.
- THE WAY THROUGH IT puts its note ids on the row (gsmFcWay) as it writes them.
- gsmTAIds, the card's test/way readers (data-tv/ts/ws), the seed-ids reader, and gsmCardQ14 read the row. Probe: every .coa on the 7 proofread workbooks had its row, equal to its attrs; then the attribute fallback in gsmTAIds and the tv/ts/ws/seedids readers was deleted (gsmCardQ14 keeps one until step 3).
- The attrs are still written: the PDF report and leader copy (S4) may read them.
- No text change: wordnet same on all six.
- Checks: wordnet same (6), proofread ALL CLEAN (7 + lead), vague_titles ALL PASS, matrix ok, leadwalk no errors, answerkey unchanged (0/2, 1/150).

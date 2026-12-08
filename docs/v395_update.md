# v395: F1 S2b step 3, WHAT IT RESTS ON + WHAT YOU LINKED read from gsmFind (8 Dec 2026)

- New rows at the builder (Ut, the one place each section's lines are made):
  - gsmFind.rests (stated): n, marked, src [seen, told, record, assumed], un, voices [[name, count]], nv, diffs [{name, by: [[voice, lean]]}].
  - gsmFind.linked (placed): links, noWords, noLink, notes, orphans.
- gsmFind.sources was not reused: it counts every record (unmarked as seen, project notes too), not the section's written notes, and has no voices or by-voice splits. Using it would change the text.
- gsmFsRests and gsmFsLinked read only the rows. Their page-text parsing is gone (probe first: row and HTML readings matched on all 7 proofread workbooks).
- No later pass rewrites these lines (grep); the ~22700 "copy" only looks the sections up, it doesn't build them.
- Checks: wordnet same (6), proofread ALL CLEAN (7 + lead), vague_titles ALL PASS, matrix ok, leadwalk no errors, answerkey 0/2, 1/150.
- Next: S2b step 4, IN THE WORDS, IN YOUR ANSWERS, WHERE THESE MEET.

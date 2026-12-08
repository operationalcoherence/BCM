# v391 · F1 step 1: one findings record (8 Dec 2026)

- New `window.gsmFind()`: one record of the workbook's findings, rebuilt only when the notes change (hash of every note row).
- Fields so far: people, sources (seen, told, documented, assumed, by note and by person), lastMile, and, picked up once the pages have built them, tension, systems, structure (targets, loops, modes, groups), and splits.
- Each field carries a grade: stated, placed, or inferred. Fields still built while a page draws are marked `late: 1`; S2 moves their builders in front of the pages.
- No output change: wordnet same on all six, proofread ALL CLEAN (7 workbooks and leader), vague_titles ALL PASS, matrix no errors.
- Map of what exists and who reads it: claude/F1_map_2026-12-08.md in the Claude project.
- Patch: tools/patches/v391_f1_find.py.

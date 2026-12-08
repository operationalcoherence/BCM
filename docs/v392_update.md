# v392 (8 Dec 2026): F1 S2, part 1

- gsmFind builds systems itself; the Landscape Analysis story reads systems from it (was its own gsmSystems call).
- Structure, splits, and tension are put into gsmFind (gsmFindPut) at the one place each is made: gsmStruct, the WHERE THE READING SPLITS list, and the two story tension writers. The late:1 pickup is gone; tension in the record holds only data (no DOM node).
- Records are kept per data version (last 4), so a passing leave-one-out rebuild doesn't drop what pages put in.
- Not done: the gsmFs* story readers still read WHAT STANDS OUT and the other sections from page HTML. Those rows are written straight as HTML in 16+ kinds across the page builder; there is no data form to read yet. Moving them costs about 3 to 4 sessions, so it is re-planned as its own step.
- No output change: wordnet same on all six; proofread --lead clean on seven; vague_titles, matrix, answerkey (unchanged from v391), leadwalk clean; dump2 2,4 identical.
- Patch: tools/patches/v392_f1_s2.py.

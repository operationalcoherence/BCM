# v402: F1 S4 step 1, the story read from gsmFind

- The story (opening line, summary, chapters, and its metadata) is put into gsmFind.story where its box is built, on line and place maps. window.gsmStoryMeta is gone (kept in the module).
- The admin's story reader and the PDF report read gsmFind.story instead of the page text. The admin parses it inert (template), text only.
- Probe: record text equals the page text on 5 workbooks with stories (the page later adds only glossary tooltips).
- Admin story JSON identical (fuel_break_20); PDF text identical (wb_1120, wb_broadview_spatial, wb_clinic).
- Leader copy unchanged: it clones the shown story section for display, not a text read.
- Label fixed: v401 had shipped with the v400 label.
- Checks: wordnet same on six, proofread 7 + lead, vague_titles, matrix, leadwalk, answerkey 1/150 (as before).
- Left for S4: the PDF's other page reads (glance, bar, land, finds, Taking Action rows, the .onel fallback).

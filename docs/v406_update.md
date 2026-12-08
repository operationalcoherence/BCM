# v406 — F1 S5 step 2: condition lines on more cards, switched on

- The story's tension now reaches the conditions record: gsmFindCond rebuilds once the tension is put, and the card lines are redrawn then (gsmCondRedraw, called where the tension is put).
- More cards: besides gsmTarget's "toward / in / of" targets, a condition can now be the subject two or more resistant notes share, as a whole phrase in their own words (gsmCondSubj). Never people (nor a word that only describes people, as in "outside agencies"), never a time word, never a verb; a single word only where a note says "the" before it; a phrase that only ever places the anger ("near the houses") is left out.
- A card's line counts only the notes of one emotion, so "the aggression in two of this card's notes" is exact. A card whose shared subject carries two emotions gets no line.
- The line is on for the approved shape only ("THE CONDITION THIS CHANGES X: the <emotion> in N of this card's notes is aimed at it."). The holds, loop and protects lines are built but wait for Gregory's look (window.GSM_COND_ALL); window.GSM_COND = false turns all lines off.
- Lines per workbook (all cards, folded ones included): fuel_break_20 2→1 of 9, wb_1120 1→2 of 12, wb_big 6→0 of 8 (all six were holds lines, now waiting), clinic, Broadview, places_names 0 (the data can't carry it: one or two resistant notes per card, or no subject in common).
- New lines (wordnet, saved): fuel_break_20 "The thinning: the aggression in four…"; wb_1120 "The complex adaptive system: the distrust in two…", "The organization: the distrust in two…".
- Checks: wordnet 3 new lines (explained, saved); proofread 7 + --lead ALL CLEAN; vague_titles ALL PASS; matrix ok; answerkey 1/150; leadwalk clean.
- Patch: tools/patches/v406.py.

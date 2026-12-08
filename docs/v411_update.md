# v411 — closing what v410 left open

- Seed 99 swap fixed: the program cards' "first nearby indifference note" was picked in list order. Now nearest first, ties by note text then id (PWAY). fuel_break_20 shuffled (seeds 7 and 99) plus a typo: same findings and text; only id lists follow note position, as expected.
- Fragments fixed at the source, for every workbook: a phrase no longer ends on a verb it picked up past its key words (phBest, PhVEnd), and names grown from a sentence reject exists/made/happened/been (GSM_VB). broadview now reads "The wildfire risk is part of the opposition…" and "The property and the wildfire risk are…"; wb_1120's title is "Start where people support the highly succinct information, then…".
- Unused support quotes a note that carries acceptance when one exists (gsmThing keeps that pick beside the usual one). fuel_break_20: "I can host a meeting in my barn" in place of "Another plan from the spring meeting, another shrug".
- wordnet now lists every card heading (dump2 tab 4, CARD HEADINGS), since folded cards hide titles from innerText. All six re-saved with that block.
- vague_titles now FAILs a title whose object ends on a verb ("…information made, then"); "that/which/who" clauses pass. Confirmed it catches the v410 title.
- wordnet changes (saved): fuel_break_20 opportunity card now "the school board and the Fire crews" (edge note set changed, counts tie, a to z); wb_1120 "Build on what already helps, around the organizational transformation" (was "…announced as a concept"); the broadview and Unused support lines above.
- Checks: proofread 7 + --lead ALL CLEAN; vague_titles ALL PASS; matrix no errors, no probes; answerkey 2/150; leadwalk clean; terrcards no data-fail, canvas on every card.
- Patch: tools/patches/v411.diff.

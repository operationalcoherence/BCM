# v410 — F1 S6: keep results steady (queue 11)

- Rule: a reorder of notes, or an edit that changes no meaning, gives the same findings in the same order. Every tie is now broken by what the notes say (text, then id), the voices list's own order, or a to z — never by list order.
- Fixed at the sort: phrase finding (phAll), the theme lists (Not in Q.5–Q.7 / For and against / Unused support), the one-word "thing" examples, phrase picks (phBest), leave-one-out (who is left out on a tie: natural name order, so Person 1–12 stay), voice order and the by-voice lines, "may be answered by", which five notes are named, "close by in" (now the emotion most of them carry), the card builder's notes, card quotes (gsmTAFind), the "build on" program card, card split readings, and the clusters (gsmClusters).
- Test: fuel_break_20 with notes shuffled (two seeds) plus a spelling fix in one note, against the base: Landscape Analysis and Taking Action text identical (seed 7); clusters identical. Seed 99 leaves one card line: that card's note set swaps one note (its seed list; not yet found). Open.
- wordnet changed (saved): on a tie, a different note is quoted or named first, so examples and some names change (e.g. FIRST MOVE quotes, "upper canyon" for "upper road"). Counts of themes are unchanged on fuel_break_20. wb_1120's last card is now one drawn from Q.5 (no map; it has no notes).
- Worth a look (reads worse, from a tie now landing elsewhere): broadview "The wildfire risk exists are…" (the phrase cutter runs past a verb); wb_1120 "Start where people support the highly succinct information made" (fragment title vague_titles misses); fuel_break_20 Unused support quotes "Another plan from the spring meeting, another shrug".
- answerkey 2/150 (was 1/150): one note's cluster changed on a tie.
- Checks: proofread 7 + --lead ALL CLEAN; vague_titles ALL PASS; matrix ok; leadwalk clean; terrcards: no data-fail, canvas on every card (six).
- Patch: tools/patches/v410.diff.

# v349 — DOES THIS ANSWER THE GOAL? removed (1 Dec 2026)

His call: the yes/no section on Taking Action was weak ("It shares one word") and few people would use it.
Remove it, keep the associations.

- The section and its Yes/No buttons are gone from Taking Action.
- The engine now decides for itself who responds to a hindering note: an answer in Q.5–Q.7 or a
  design/redesign/reinforce note responds only when it shares TWO or more of the note's own words
  (same word filter as before: not goal words, not words used across Q.1–Q.7, not emotion names, not filler
  verbs or prepositions). One shared word no longer counts. A link the user drew still counts.
- One matcher (gsmNR.by) now feeds all three readers: NOTHING YOU WOULD DO ANSWERS THESE YET,
  gsmAfterReach (Landscape Analysis / Taking Action), and REACH in the Taking Action tests.
- Old Yes/No answers saved in workbooks (asks["resp|<id>"]) are still honoured.

Effect on the 11-20 workbook: N9 and N42 (the "change" matches) and the other one-word matches now read as
not yet answered. WHAT HOLDS THE SITUATION IN PLACE goes from 3 unresolved notes to 19; the indifference
ridge line goes from "reach seven of eight" to "reach one of eight". Landscape Analysis unchanged.
Checks: matrix.py clinic, hostile, broadview_spatial, big, 11-20: no errors, no injection.

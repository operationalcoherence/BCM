# v442 (12 Dec 2026): THE SEVEN QUESTIONS, ANSWERED

Gregory, 12 Dec 2026: "Shouldn't the one answer screen correspond to the initial 7 questions" (after a mockup on his 11-20 workbook; "Yes" to a preview).

- New section at the top of Landscape Analysis, above AT A GLANCE: an emotion bar, then two halves in his own distinction:
  THE CONTEXT YOU'VE GRASPED (Q.1–Q.4) and WHAT YOU WOULD DESIGN FOR IT (Q.5–Q.7). One row per question.
- Each row reads the notes placed for that question against the landscape (emotion, help or hinder side, start or near the goal). It never repeats what the user wrote.
- Context rows: Q.1 what holds the present way (acceptance of what hinders vs resistance; indifference); Q.2 the opposition's layers and where its lowest ground lies (start, near the goal, both); Q.3 how much of the support is acceptance, and support that meets resistance with aggression; Q.4 whether an indifference ridge offers the cheapest crossing (Vigneaux, 2026).
- Design rows carry a verdict against the central test: "meets it", "a gap" (resistance gathers near the goal and the design doesn't reach it), "heads into low ground" (a third or more of its notes are distrust, aggression, or defiance), "no notes".
- "reading splits" tag on a context row when the same emotion sits on both sides of the line for that question.
- Place maps: no help/hinder or start/goal reading, emotion only.
- Unanswered questions say so. Empty workbooks show nothing (no AT A GLANCE either).
- Module at the end of gsm-readable.js (window.gsmSevenQ); a MutationObserver puts it before .glance and rebuilds when notes or answers change. Hidden off Landscape Analysis (#gsm:not(.onan)).
- Not yet: folds into each row's full story; PDF; project-leader view; meaning-level readings (e.g. "the designers are the obstacle") need more than emotions and places.

Checks: wordnet (additions only, saved), proofread + lead ALL CLEAN, vague_titles ALL PASS, matrix no page errors, answerkey 2/150 (unchanged), leadwalk, terrcards, shuffle, condwords clean, v438sim ALL PASS, v440search ALL PASS. console.py timed out without output (Taking Action walk, not touched).

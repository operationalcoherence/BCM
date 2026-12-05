# v374 — the proofreading pass (5 Dec 2026)

Queue: "Both pages: A proofreading pass before anything shows" and the open v373 line ("around bus routes and work keeps").

## At the source (every workbook)
- **Cut pieces never become themes.** `gsmStThemes` and Taking Action's `ABOUT` skip any phrase `gsmTAFrag` reads as a cut piece ("already doing", "up here", "don't trust", "work keeps", "line runs", "grew up", "training staffing") and time words ("last year"). `gsmTAFrag` now also treats a phrase ending in a preposition or a question word as cut ("thinning near", "decides where").
- **Card names.** The small grey name under a card title goes when it is a cut piece ("work keeps", "resists funding"); the person's own sentence stays. With no sentence, the line goes.
- **Advice said once.** WHERE THE READING SPLITS gives "Each group will need its own way in…" once, not after each TWO PEOPLE, TWO SIDES item; WHAT IT RESTS ON gives "The same thing is not the same thing to everyone…" once.
- **Two rows, two tellings.** WHAT ALREADY MOVES no longer repeats "People already accept the change here" and "Nothing proposed builds on it yet…" in its second row; the second says "Acceptance is here as well" and "Nothing proposed builds on this either, so it can slip the same way."
- "Other: school board" in WHAT IT RESTS ON reads "School board" (same as v373's Taking Action fix).

## The safety net (`gsmProof`, runs with `gsmTidy` before a section or card shows)
- In each section, card, At a glance, cheapest-first box, or story: a sentence (five words or more, not the person's own quoted words) said a second time is cut. A line left empty, or with only its label (e.g. IN SERVICE OF THE GOAL repeating WHY THIS HELPS THE GOAL, or the sequence's first step repeating FIRST MOVE), is hidden.
- Ways not picked (hidden panels) are left alone. Pieces inside buttons, headings, labels, and note numbers are never cut.
- "They is", "It are" at the start of a sentence are put right.

## Check
`tests/proofread.py ../gsm-preview.js WORKBOOK… [--lead]` flags REPEAT, ISARE, VAGUE (titles and card names), and FRAG. Clean on all 16 test workbooks and the project leader's Landscape Analysis and Taking Action. Add it to the checks before every push.

Other checks: wordnet (changes reviewed, then saved), vague_titles ALL PASS, matrix clean, leadwalk no errors, v362 PDF ALL PASS.

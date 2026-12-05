# v369: Taking Action cards look ahead

Gregory, 4 Dec 2026, on the one-card mockup: "All of it is worth keeping." Built 5 Dec 2026.

On every Taking Action card, in the visible strip. Each part stays off when the card's notes can't carry it.
- **FIRST MOVE** on the "what holds it" card names its starting note in the user's own words (was "Start with one
  note"). A quote that is a whole sentence now stays quoted on cards.
- **TIPPING POINT** under WHAT IT WILL TAKE: for the voice most present in the card's resistance (or the card's own
  notes when the workbook has fewer than two voices), how many undecided notes tip it each way.
- **TIME CHECK** in WHAT TO WATCH FOR, only when the goal states a time: the goal's clock and the clocks the notes
  set (the seasons, money running out, elections, the calendar). Strategies out of distrust or defiance start first.
- **LOOKING AHEAD**: WHO PUSHES BACK, IF NOTHING CHANGES, WHAT THIS OPENS, HOW YOU'LL KNOW. Dynamics from
  Vigneaux (2026): distrust confirms itself, the undecided tip toward what reaches them first, acceptance doesn't
  hold on its own, defiance is left for last.

Fixed in the same version:
- WHAT TO WATCH FOR no longer repeats a sentence.
- "Build on what already helps, inside what keeps…" (a place, not a thing) now names who already helps, e.g.
  "Build on the help the Fire crews and the Land managers already give". Same for the opportunity cards. Only when
  the workbook has two or more voices.
- "The crew members is read two ways" now "are".
- Combining workbooks says an identical answer once (fuel_break_20 had each answer 5 or 6 times).
- README: /gsmlive link and old project name replaced.

New: **tests/wordnet.py**, the wording safety net. Saves Landscape Analysis and Taking Action text for six test
workbooks in tests/wordnet/ and shows what changed. Run before every push; `--save` accepts the new text.

Checks: wordnet (Landscape Analysis unchanged on all six; Taking Action changes are the above), vague_titles.py
ALL PASS, matrix.py no page errors or injection on fuel_break_20, clinic, hostile, one; leadwalk.py no errors.
Picture: mockups/v369_lookahead_card.png.

Not yet: LOOKING AHEAD in the PDF report and the project leader's Taking Action read the strip by class, so they
don't carry it yet.

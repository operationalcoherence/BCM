# v450 (14 Dec 2026): WHY IT BEHAVES THIS WAY comes off Landscape Analysis

Gregory, 14 Dec 2026 14:37, answering the open v446 question: "yes" to cutting it. The seven-question rows and their
"The full story" folds now say what its cards said (THE OPPORTUNITY, WHO STANDS WHERE, A LOOP BETWEEN GROUPS, TWO WAYS
OF RUNNING, ONE EMOTION, SEVERAL TARGETS).

**What changed.**
- The section no longer shows on Landscape Analysis (solo, combined, and the leader's project copy). It is still built,
  hidden (`.plab.whyx` and its `.secb`), because gsmFind.why feeds the seven rows' meaning lines and folds, the story
  anchor, Taking Action, and the PDF. Search skips it.
- TWO WAYS OF RUNNING's question moves under the Q.6 row: the two ways, "Which ways stay?", the three buttons, and what
  each answer changes ("this row" in place of "this card"). Once answered, the row says "Your answers describe the
  organization running in two ways.", a line says "You said both ways stay" (or "only way N"), with "Change your
  answer", and the fold carries the card's reading. The question still runs Taking Action as before.
- Version label v450.

**Not changed.** The PDF report still has its section 2, "Why it behaves this way" (it has no seven-question folds to
carry those readings). His call whether it goes too.

Checks: tools/checks.sh; new tests/v450why.py (section hidden, still read as data, question under Q.6 when the card
exists, answer and change-your-answer round trip on wb_1120, no overflow at 1280 and 390, no errors) on wb_1120,
wb_clinic, fuel_break_20, wb_big, Broadview.

Patch: tools/patches/v450.py.

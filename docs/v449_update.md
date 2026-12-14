# v449 (14 Dec 2026): the project leader reads the seven questions answered

Gregory, 12 Dec 2026 21:57: "Add 1 to the task queue" (BCM_TASK_QUEUE rev 46, top item; ticked in rev 47).
Kickoff: claude/kickoff_2026-12-13_leader_seven_questions.md (project). It named v448, but v448 went to the
wordless-notes build that morning, so this is v449.

**What changed.** Project at a glance now shows THE SEVEN QUESTIONS, ANSWERED under THE PROJECT'S STORY and WHO
CARRIES IT (after the story's buttons), above the tiles and the landscape. It is the solo box from Landscape Analysis:
the emotion bar and shares, the two halves, each row's answer with v446's meaning line, the design verdict tags, and
each row's "The full story" fold as a button. Silent rows stay silent, as in the solo box.

- Read from the combined copy in the hidden frame (the same one the story comes from), not the leader's own workbook:
  `gsmSevenQ.rows({ proj: 1 })` in the frame returns the box as data (bar, key, rows {half, n, q, tag, tc, answer,
  full}); the leader's page rebuilds it and escapes every string, since respondents' words reach it (peek.sevq, filled
  in peekShow beside peek.told).
- The voice filter re-reads it for that voice, with the story. While reading, it shares the story's "Reading …
  together" line. A repaint (opening "Read the story in greater detail") keeps open folds open.

**Wording for copies that aren't the user's own** (new `theirs()` in the box module, used by `build(opt)`):
- Project (leader's glance, and a project copy where the owner is ""): THE CONTEXT THE RESPONDENTS HAVE GRASPED; WHAT THE
  RESPONDENTS WOULD DESIGN FOR IT; "What the respondents say is needed", "The change the respondents name", "What the
  respondents build on"; "Your notes/answers" → "The notes/answers"; any other your → the. Not answered: "No respondent
  has answered Q.n yet." No notes at all: "No respondent has placed a note yet, so the landscape can't answer it."
- A respondent's copy (owner named): "they" in place of "the respondents".
- The question labels stay the method's own ("What do you build on?").
- The solo box is unchanged in wording.

**One fix in every box:** "Watch the distrust beside it, which pull the other way" counted notes, not emotions; now
"pulls" when one emotion is named.

**Not changed:** "people" in the box's sentences means people in the situation (e.g. "how people work"), not
respondents, so it stays. Nothing v445 cut comes back: the box carries only the rows and folds.

Checks: tools/checks.sh; tests/v449lead.py (new) at 1280 and 390: the box is there, seven rows, no you/your, folds are
buttons and stay open across a repaint, the voice filter re-reads it, nothing overflows, no page errors.

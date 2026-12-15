# v454 (15 Dec 2026): the goal check and coverage (Taking Action, Part 2, build 1)

STATUS: built and checked. HELD on branch v454-held for his yes on the wording; main is still v453.

## What changed (THE TEST on Taking Action; no new section or button; silent when there is nothing to say)
- Coverage (gsmTACover, gsmFind.coverage), under "What holds it":
  - What no card reaches: two or more resisting notes, and a quarter or more of them, are on no card and answered by nothing
    in Q.5 to Q.7. The notes' own words are in a "What they say" fold.
  - What one card carries alone: conditions only the broad card ("Change what keeps ...") takes up, or half or more of the
    resistance on that card only.
- Goal check (gsmGoalCheck, gsmFind.goalCheck), a row "The goal itself" and each card's Revise goal line. Speaks only when
  two or more of these agree: the way said to stay is the one the goal leaves; the last mile is empty; a third or more of
  the resistance that names its target is aimed at the change the goal asks for; most of what the goal needs (Q.4), or most
  of what resists it, is on no card; what the system may protect is mostly given nothing in its place.
- Changed from the plan: "the story protects something the goal works against" can't be read from words alone. Two readings
  stand in for it: resistance aimed at the goal's own change, and nothing offered in place of what is protected.

## On the test workbooks
- 11-20: one sign (resistance aimed at the change), so no goal row; with "only way 1 stays", two signs, so it shows.
- Broadview: four of six resisting notes with words are on no card. fuel_break_20 and wb_big: most resistance on one card.
- Clinic, places_names: nothing said. wb_goalcheck.json (new) is the only workbook where the goal row shows unanswered.

## Checked
tools/checks.sh in full on a build two wording edits earlier (walk, forecast, search, matrix, leader walk clean); on the final
build: answer key 48 of 48 (10 new), wordnet (only the new lines), proofread solo and leader, vague titles, matrix. Revise
goal clicked live: the goal row clears.

## v453 loose ends
- PDF: the "only 1" goal warning is there, in The way that stays. The new lines are there too.
- Leader's copy: respondents' TWO WAYS answers do not reach the combined copy, so its cards never follow one. No error.

## Limits
- Counts only notes with words. A note with one countable word ("Cited financial reasons.") can't be matched by an answer
  (the two-word rule), so it stays listed until the note says more or a card takes it up.
- "Reaches" means a card holds the note, not that it would work.
- The goal check does not say what the new goal should be.

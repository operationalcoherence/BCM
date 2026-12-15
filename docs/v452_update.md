# v452 (15 Dec 2026): Taking Action takes full advantage of the engine, Part 1

STATUS: SHIPPED to main 15 Dec 2026, after his yes (08:09) on the card wording.

## What changed (only lines the cards already have; every reading is silent when absent)
- Several targets: THE CONDITION THIS CHANGES says the condition is one of N things the emotion is aimed at, which draws
  the most, and the page puts that card ahead of the others of its kind (gsmTATarget, gsmTAOrder).
- Trust: Design, Redesign, and Carry out cards that rest on a distrusted group say so in FIRST MOVE.
- What keeps support: WHAT TO WATCH FOR names what the support lasts only as long as; HOW YOU'LL KNOW gives it as the
  earlier sign; "Keep ... going" asks about those conditions in FIRST MOVE.
- Where support gathers: FIRST MOVE names the gathering (or, if none, the voices it comes from). Titles that rest on a
  stretch of time ("the last year") or a rating phrase ("highly succinct information") are replaced.
- THE OPPORTUNITY answered in kind: the Scale card says to reach across. A LOOP BETWEEN GROUPS: the card for the
  aggression on the helping side says what weakens it.
- Read on each card's own notes with the story's own table (GSMPK, gsmPosRead), so cards differ from one another.
- Ctrl+F finds the cards' own lines (it never did). The PDF carries THE CONDITION THIS CHANGES (it was missing).
- tests/takey.py + takey.json: answer key for Taking Action, in tools/checks.sh. v451 scored 5 of 24; v452 24 of 24.
  The key was written with this build, so it guards these gaps; it is not an independent measure of card quality.

Correction to the kickoff: on 11-20 it is the DISTRUST that has five targets, leadership most; aggression has four, tied.

## The "not yet audited" list, checked
| Item | Finding |
|---|---|
| Project mode | GAP. A card names the voice that pushes back, and two-voice splits; it never says who backs it. The leader's WHERE THEY AGREE AND SPLIT does not reach the cards. (Part 2, backing by voice) |
| Place maps | GAP. Cards and pathways work; the forecast runs on line maps only, and no card line uses distance or clusters on the place map. |
| TWO WAYS answered | GAP. Answering "only way 1" or "only way 2" on 11-20 changed no card line at all. |
| Emotion-only notes | Partly. LOOKING AHEAD, tipping point, and forecast count them; picking a card's notes still needs words. By design (14 Dec rule); worth one look. |
| The goal itself | GAP. THE TEST says when the last mile is empty; nothing says the cards together point to a new goal. (Part 2, goal check) |
| Emotion dynamics | Used on the three system cards (steps between emotions, two more where there is no ridge). Word cards give only a count of line crossings. |
| Walk and forecast | Use the story; not targets, trust, or what keeps support. |
| PDF walk | GAP. Never built: no walk in writing, no pathway A and B stills. |
| Search | Was a gap; fixed here. |
| A way to judge cards | Built (takey.py). |

Read from the code rather than run: project mode, place-map distance, emotion-only, dynamics, walk and forecast.

## Next
1. TWO WAYS answered: every card should follow "only way 1" or "only way 2" (recommended first; his call).
2. Part 2 of claude/kickoff_2026-12-15_TA_full_engine.md, order to pick with him. Then F4.

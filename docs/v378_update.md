# v378 — Only state findings that hold up (5 Dec 2026)

Queue item (Landscape Analysis): "Only state findings that hold up: rerun each finding with one person left out at a time; keep only what survives."

Active only when the notes come from three or more people (note index 9). With one or two people nothing changes: wb_1120, wb_clinic, wb_big read word for word as v377.

## What it does

For each person, their notes are taken out of `C.m` and `C.p.m`, the findings are found again, and everything is put back as it was. A finding that is gone in any of those runs is dropped from the page: not reworded, not turned into a question. Nothing is added: no new questions, no lists of notes, no new wording.

What is rechecked:
- **WHY IT BEHAVES THIS WAY** cards. Each group under WHO STANDS WHERE, each loop between groups, and each target under ONE EMOTION, SEVERAL TARGETS is checked on its own. WHAT HOLDS, THE KEY TENSION (same goal clause), THE LOOP (same loop), THE OPPORTUNITY, TWO WAYS OF RUNNING, RISK AFTER THE GOAL, and WHERE IT CAN CROSS are checked as wholes. A dropped card's summary is cleared too, so the story and the Taking Action cards grown from it go with it.
- **WHAT STANDS OUT.** A finding counts as found again when the same kind of finding names at least the same subjects (a run may name more). Counts, note numbers, and quoted notes don't count toward the match. The ranking runs on what survives. The closing "Several of these findings keep pointing…" line is recounted over the survivors, or goes away when too few are left.
- **Themes that grow Taking Action strategies.** The same test (three or more places, two or more people, and contested, hindering, negative, or in the goal) has to pass with each person left out. A theme that fails is not handed on to the "few places" strategies either.

Not rechecked: the landscape's force percentages, AT A GLANCE's "what the system is doing", the line map lists (open questions, for and against, unused support), and WHAT IT RESTS ON.

## Cost

The Patterns pass now loops: once for each person left out (up to the end of WHAT STANDS OUT, plus the cards), then once with everyone. It is capped at **12 people, those with the most notes first**. With more than 12 people, the rest are never left out. The runs are kept until the notes change, so switching tabs doesn't repeat them.

Two speedups make it affordable. The left-out runs skip the landscape figure's grid, which no finding reads. And `gsmThing` remembers what it found until the notes change, reading only the sentences that hold the word instead of every note for every word. That second change also applies to solo workbooks, with the same text.

First Patterns pass at boot (median of 3; `Ut` timed):

| | v377 | v378 |
|---|---|---|
| wb_1120 (solo) | ~0.83 s | ~0.82 s |
| fuel_break_20 (20 people) | ~1.97 s | ~2.56 s |
| fuel_break_skew (21 people) | ~1.97 s | ~2.69 s |

The left-out runs take about 0.8–0.9 s of that (12 runs at about 70 ms each). Before the speedups, they took 2.2–2.8 s.

## Effect

**fuel_break_20.** Dropped:
- WHO STANDS WHERE: "Aggression runs both ways around the board…" (Person 4)
- WHAT STANDS OUT: the fire thread (Q.1 → Q.4 → design), "the fire crew and the shaded fuel break are conditions…", "the high school science club and the fire are already helping…" (all three need Person 7's note for "fire" to count as a thing)
- WHAT STANDS OUT: "Last spring's plan … strongest lever" (Persons 3, 7, 11 each)
- WHAT STANDS OUT: "The fire crews … strongest lever" (Person 6)
- the "Several of these findings…" line, since too few findings are left

Kept: "The houses sit on both sides of the line". Taking Action is unchanged: its cards grow from WHAT HOLDS and THE OPPORTUNITY, which held, and its theme strategies held.

**fuel_break_skew** (one loud person among 21). Everything resting on Person 21 alone goes: "Agencies is not one block", "The sets foot and the property … biggest single risk", "Our land and period … biggest single risk". The same Person 4 and Person 7 findings go too.

## Checks
- With the filter off (`window.gsmSurvOff = 1`), the text equals v377 on all five workbooks. The runs leave no trace in caches, tallies, or `window.gsm*` globals.
- With a left-out "person" who has no notes, the runs are on and filtering is live, yet every finding survives and both tabs equal v377. This held on fuel_break_20 and on solo wb_1120.
- Swallowed errors: catch blocks rewritten to `console.error` in a /tmp copy showed none, before or after.
- Proofread ALL CLEAN (wb_1120, fuel_break_20, fuel_break_skew, wb_clinic, --lead).

New top-level names were grepped first: `GSMSV*`, `gsmSurv*`, `GSMTHC`, `gsmThing0`, `gsmThingSe`, `gsmThingIx`. `gsmLoo*` was avoided because it is too close to `gsmLoop*`/`gsmLook*`. Label v378. Patch: tools/patches/v378_leave_one_out.py.

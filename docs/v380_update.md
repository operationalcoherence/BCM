# v380 — The rest of the leave-one-out check, and what stays the same across chapters (6 Dec 2026)

Patch: `tools/patches/v380_hold_up_and_invariant.py`.

## 1. The v378 not-rechecked list

With notes from three or more people, these are now found again with each person's notes left out in turn
(up to 12 people, most notes first, as in v378). One or two people: nothing changes. `window.gsmSurvOff=1` turns all
of it off.

- **Line map lists** (Not in Q.5–Q.7 yet, For and against, Unused support, Q.5–Q.7 only). An item stays only if it
  still repeats and still falls in the same list in every left-out run. The filter is applied where the lists are made,
  so what reads them (AT A GLANCE's gap count, BIGGEST GAP, Taking Action's reading of them) follows.
- **WHAT IT RESTS ON.** "X reads differently by voice" stays only if X still reads differently by voice in every run.
- **Force percentages** (THE BARE LANDSCAPE). The numbers stay: they measure everyone's notes. The verdicts drawn
  from them are said only if they come out the same in every run (people counted over all who wrote notes with an
  emotion): mostly high or low; close to even, favoring the goal, or favoring the present; the largest part of what
  holds; how much of the aggression already works for the goal; whether the design sits higher or lower than the
  context.
- **AT A GLANCE, WHAT THE SYSTEM IS DOING.** Now rests on the invariant below, which is itself rechecked.
- OPEN QUESTIONS is not filtered: it lists notes written as questions, which is a fact about each note, not a pattern.

## 2. What stays the same across chapters (queue: Landscape Analysis)

Before, "one thing stays the same … from beginning to end" was chosen over the whole workbook: any chapter with
acceptance inside made it legitimacy, otherwise the reason family named most often anywhere. It did not have to
appear in every chapter. On fuel_break_20 it said "safety from blame", though neither chapter's notes speak of fear
or blame.

Now it has to be in every chapter. In order:
1. the same kind of reason in each chapter's own notes (tradition, livelihoods, fear and blame, public expectation),
   also in two or more places in the workbook; most places first
2. acceptance of the present inside every chapter (legitimacy)
3. defiance leading every chapter (identity)
4. distrust or aggression leading every chapter (the order of control)

With three or more people it must also hold with each person left out. When nothing runs through every chapter, the
story says so: each part protects something of its own (named per chapter), no single answer reaches all of it, and
AT A GLANCE says what is protected moves from one form to the next.

## Effect

| | v379 | v380 |
|---|---|---|
| fuel_break_20, what stays the same | safety from blame | the present order of control |
| wb_1120 (his 11-20), what stays the same | legitimacy | none: each part protects its own |
| wb_big | legitimacy | legitimacy (unchanged) |
| fuel_break_20 lists | 7 / 25 / 18 / 9 | 5 / 15 / 7 / 2 |
| fuel_break_skew force verdicts | "favors the present state"; "largest part … defiance (16%)" | both dropped (rest on Person 21) |
| wb_clinic, place maps (broadview, places_names) | — | text-identical |
| Taking Action, fuel_break_20 | — | unchanged |

Checks: proofread (wb_1120, fuel_break_20, fuel_break_skew, wb_clinic, w20, --lead) ALL CLEAN; vague_titles ALL PASS;
matrix (fuel_break_20, clinic, hostile, one, big) no page errors, no injection. Extra cost: 12 runs of the low-ground
finder, ~150 ms on fuel_break_20, once per change to the notes.

Not covered: the place-map story (one chapter, so nothing to compare across); the leader of the force percentages
("X carries the most") is a measurement and is not rechecked.

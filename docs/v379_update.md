# v379 — WHAT STANDS OUT keeps what holds (6 Dec 2026)

Follow-up to v378 (leave one person out). Patch: `tools/patches/v379_keep_what_holds.py`.

## What changed

- **Keep what holds.** A WHAT STANDS OUT finding that names several things no longer drops whole when one of them fails the leave-one-out check. Each thing is checked alone, under the same finding, in every left-out run. The ones that hold stay, and the finding is reworded around them: the list is rebuilt, "are" becomes "is" (and likewise for "show up", "run", "come") when only one is left, and any sentence about a thing that fell away goes with it. The finding drops only when none hold.
- **Say why.** When more findings fall away than the story states, WHAT STANDS OUT ends with one sentence saying that the other patterns each rest on one person's notes (in a project, one respondent's) and fall away without them.
- One or two people: nothing changes. `window.gsmSurvOff=1` still turns the whole filter off.

## Effect

| | v378 | v379 |
|---|---|---|
| fuel_break_20, WHAT STANDS OUT | 1 finding | 3 findings + the "say why" sentence |
| fuel_break_skew | 1 finding | 3 findings + the "say why" sentence |
| wb_1120, wb_clinic, wb_big | — | text-identical (tabs 2 and 4) |
| Taking Action, both samples | — | unchanged |

Back on fuel_break_20: "The high school science club is already helping the goal…" (the fire fell away) and "The fire crew and the shaded fuel break…" (the fire fell away from a list of three). Proofread (with `--lead`): ALL CLEAN.

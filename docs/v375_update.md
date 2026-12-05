# v375 — the hinterlands follow the data set (5 Dec 2026)

Gregory (5 Dec): trees marked the hinterlands (no data) but emotion color ran under them, most of all near the goal. He chose version B of the mockup ("truer to the data set"), and named the idea: **the questions and notes are the data set that drives the visual.**

## Line maps (relief.js; place maps unchanged)
- **One layer drives everything:** how much the notes inform each spot, from the distance to the nearest emotion note (precomputed on a 220-wide grid).
- **Color and rock face** fade out 12 to 28 units from the nearest note, instead of spreading to the model's edges. The indifference band is unchanged.
- **Height** eases to plain, gently rolling land over 24 to 65 units (wider than the color, so landforms stay natural; a tighter fade made each note an island with cliffs).
- **Trees and grass** grow where the color is gone, thicker than v344. The v344 rule that planted trees 20 to 40 units out over spread color is gone, so no tree stands on colored land.
- **Uncolored slopes are soil, not grey rock**, since bare rock means two distant emotions meet.

## Wording
- Landscape Analysis, THE BARE LANDSCAPE intro: "Your questions and notes are the data set, and the data set drives this landscape. … Where there are no notes there is no data, so the land is left as hinterlands of trees, grass, and soil." (Project and person versions via gsmWhose.)
- Hinterlands legend lines (page and 3D) and the tap panel say the data set says nothing about this land.

## Checks
Bare landscape on wb_1120, w20, wb_big, wb_clinic; Taking Action card map (wb_1120); proofread ALL CLEAN (wb_1120, wb_clinic, w20, wb_big); mount time within ~5% of v374 on wb_1120. tests/tour.py fails on v374 too (scrollIntoView of undefined): stale harness, not this change.
Patch: tools/patches/v375_hinterlands.py. Mockup notes: project doc claude/hinterlands_mockup_2026-12-05.md.

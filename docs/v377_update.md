# v377 — Count people, not notes (5 Dec 2026)

Queue item (his list, 4 Dec, Taking Action): "one person with ten notes must not outweigh five people with two each; weigh costs, splits, and first moves by person."

Active only when the notes come from two or more people (a combined workbook or a project, note index 9). One person working alone: nothing changes (wb_1120, wb_clinic, wb_big text identical to v376).

What now counts people:
- **Which emotion leads** (the strategy's "mostly distrust", the story's "mostly"/"largely", WHO PUSHES BACK, IF NOTHING CHANGES, HOW YOU'LL KNOW, TIME CHECK): each person carries the same weight in all; their notes in the set share it (`gsmPS`).
- **Themes** (WHAT HOLDS THE SITUATION IN PLACE, card titles in the user's words): ranked by how many people use the words; a theme needs two or more people, not one person twice.
- **Which themes grow strategies** (Landscape Analysis themes feeding Taking Action): ranked by people; a strategy needs two or more people behind its theme.
- **The note most tied to the others** (the strategy's FIRST MOVE): tied to the most people, not to one person's other notes.
- **TIPPING POINT**: each person counts once, by where most of their notes sit (an even split is undecided); it says "undecided people".
- **The voice most present** on a card: each person once per voice.

Test (tests/fuel_break_skew.json: the 20-person sample plus one person with 30 defiance notes; tests/fuel_break_one.json: the same person saying each thing once): Taking Action differed in 46 lines between "said once" and "said 30 times" on v376, 12 on v377. Card set, titles, first moves, "mostly", and tipping points now match.

Still counted by notes (left for later): the WHAT TO WATCH FOR lines on cards (which split or crossing a card picks up), and the hearsay count (the next item, "trust firsthand notes more").

Effect on the 20-person sample: two tipping points went away. By notes, resistance outweighed acceptance among the Residents; by people, most Residents lean to acceptance and none is mainly undecided, so there is nothing to tip.

Fixed on the way: the new cache variable first collided with an existing `GSMPPL` (a regex), which silently dropped A LOOP BETWEEN GROUPS on solo workbooks; renamed `GSMPCNT`.

Label v377. Proofread ALL CLEAN (wb_1120, fuel_break_20, fuel_break_skew, wb_clinic, --lead). Patch: tools/patches/v377_count_people.py.

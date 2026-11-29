# v341 — way A no longer zig-zags

## Taking Action card maps

- **Way A takes the shortest line through its stops.** It still goes through the low ground band by band, in the
  order the data gives (distrust, then aggression, then defiance, then over the ridge to acceptance and the goal),
  and still passes every note. Inside each band the notes are now taken nearest first and then untangled, instead
  of left to right, so the way stops jumping back across the map. On the sample's biggest card (64 stops) the
  sharp turns go from 31 to 16 and the line is 30% shorter.
- **The plain way through a card's notes, and way B (firm ground only),** get the same shortest order from the
  present to the goal (sample: 21 stops, sharp turns 13 → 3).
- "Walk way A, step by step" follows the new order. Applies to every workbook.

## Checks

- matrix.py on clinic, fuel_break_20, places_names, empty, one, big: no page errors, no injection.
- dump2 (Taking Action, Landscape Analysis) on fuel_break_20, clinic, big: identical to v340.
- walk.py on fuel_break_20: steps, Back, Next, arrow keys, last stop, Done, Escape all work; 60 fps.
- Patch: tools/patches/v341_way_a_order.py.

## Not changed, for his eye

- The biggest card is still busy on its left side: 64 stops in three emotion bands means three passes over that
  ground. Going further would mean drawing a simpler line than the stops (the walk would still visit each note).

# v344 — bar hover text; At a glance full screen with the bar; denser hinterlands; Revise goal; cluster walk

- **Bars (WHERE THEY AGREE AND SPLIT):** hovering a bar shows each person's full sentence (the same words once, up
  to three, then "…and N more"), shared words in bold. Not on touch screens, where tapping opens the item as before.
- **Full screen on the leader's At a glance map** works: the frame follows the map to the whole window. In full
  screen on THE BARE LANDSCAPE (At a glance and Landscape Analysis) the emotion bar sits on the map with its
  percentages; tapping a color lights its ground and gives a one-line reading. The bar goes back on closing.
- **Tree encroachment:** the forest reaches lightly colored land (thinning as the color strengthens) and land far
  from every note, so the 20-person maps show forest along the back edge and right side. Rock faces, steep ground,
  the goal, the present, and the ways stay clear. 61 fps. tools/relief/relief.js.
- **Revise goal** on every Taking Action card (only where the goal is the person's own): rewrite it in place, Save
  the goal and read again; the goal is stored, Taking Action is read again, a note says so for 9 seconds, and every
  other page and map reads the new goal when opened. Checked: a new goal changes 24 lines of the cards.
- **Cluster walk:** a way with more than 9 stops is walked cluster by cluster: its stops, in order, are cut where the
  way jumps furthest or the emotion changes, into at most 7 clusters, each ringed on the map in its main emotion's
  color. Each step lists its notes and emotions and quotes the note nearest its middle. Sample's first card: 57
  notes, 8 steps (was 58). Short ways walk stop by stop as before.

## Checks

- matrix.py on all 12 workbooks: no page errors, no injection. f8join 24, privacy 20, privacy_lead 8 PASS; f8dash,
  walk (clinic and fuel_break_20), navtest: no errors. Hover, full screen, Revise goal, and cluster walk checked on
  screen.
- groundtap.py fails 4 checks on v343 and v344 alike: it looks for a sentence ("tap the ground to read what gathers
  there") no longer in the code. Stale test, not a regression.
- Patch: tools/patches/v344.py (reproduces gsm-readable.js from v343).

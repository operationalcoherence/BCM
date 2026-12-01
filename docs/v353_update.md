# v353 — Taking Action full screen: nothing overlaps

Gregory, 1 Dec 2026: "full screen mode in taking action bugs. overlapping walk through text, overlapping upper text"

1. In full screen, the walk caption (and the Landscape Analysis tour caption) sits under the map, not over it.
   The map shrinks by the caption's height and re-sizes when a step's caption changes height. Tour
   Back/Pause/Next/End sits just above the caption.
2. Card full screen: a white bar behind "Close full screen", so the card's text scrolls under it.

Patch: tools/patches/v353.py. Tested: walk.py (wb_big, 1900x958), tour_an.py, matrix.py clinic/hostile/broadview_spatial — no errors.

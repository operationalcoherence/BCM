# v347 — note editor buttons, place map fixes, downloads (Gregory, 1 Dec 2026)

- **Done** and **Remove** in the note editor are buttons (Done filled dark, Remove outlined), on both maps.
- **Place map, full screen:** the map no longer covers the note editor. With a note open the map shrinks above the
  editor (as the line map leaves room), the editor sits over the map's layers, and the selected note is panned into
  view with room for its pop-up.
- **Place map cursor:** after a note or area is placed, the symbol is let go: the cursor is the hand and the map
  pans again. Pick a symbol again to place the next one.
- **ON THE PURSUIT OF GOALS IN SOCIAL ENVIRONMENTS** shows on the goal step only, not under every question.
- **THE BARE LANDSCAPE legend on a place map** no longer says PRESENT/FUTURE and HELP/HINDER: "The green flag is the
  start; the checkered flag is the goal. North is at the back."
- **Download** on every map:
  - Every 3D map (Landscape Analysis, Taking Action cards, the lead's maps): Download → *Picture of this view (PNG)*,
    at 2× the screen. Where the map has a tour: *Video of the tour* (MP4 in Chrome and Safari, WebM in Firefox):
    the tour plays full screen and is recorded with its captions. Both carry the section's name, the labels on the
    map, the full legend, the method's name over the image (corner mark and a faint diagonal), the imagery credit on
    place maps, the Vigneaux (2026) / Juarrero (2023) credit, and the attribution line with the site and date.
  - Mapping Landscape: Download next to Full screen, on the line map and the place map: a PNG with the goal, the
    map as it is now (place map: imagery, emotional landscape, drawn areas, pins), a legend of the symbols and
    emotions it uses, the watermark, and the credits.
- Version stamp reads v347 (it had been left at v338).

## Checks

- matrix.py on clinic, empty, hostile: no page errors, no injection. pagewalk: the goal reading shows on step 0 only.
- New harness (kept in the session workspace, not the repo): local Leaflet plus synthetic imagery and Terrarium
  elevation tiles, so the place map and the 3D place model render offline. Used for the place full-screen editor, the
  cursor, and every download (PNG on bare, landscape and card maps, line map, place map; tour video decoded with
  ffprobe, 16 s H.264).
- Patch: tools/patches/v347.py (reproduces gsm-readable.js from v346). Relief: tools/relief/relief.js, rebuilt.

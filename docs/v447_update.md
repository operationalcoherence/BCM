# v447 (13 Dec 2026): "Real land | Your landscape" on every 3D place map

Gregory, 13 Dec 2026 (09:26–09:35): option A (notes stay where pinned; the emotion relief built from the notes replaces
the real elevation); build it into the engine; keep street names and roads as a thin layer over the data landscape,
no satellite photo. Mockup notes: claude/mockup_place_data_landscape_2026-12-13.md (project).

- **The toggle.** "Real land | Your landscape" sits in the map's button bar on every 3D place map (Landscape Analysis
  maps, Taking Action cards; on slim cards it hides with the other buttons, as they do). Default: Real land. The choice
  holds for the rest of the visit. Switching remounts the map in the same spot; full screen opens again if it was open
  (Back still closes it); the selected way, focused question, clusters and loops are set again.
- **Your landscape.** The land is drawn as on a line map (PL null): heights from the notes' emotions (D.hn), rock face
  where distant emotions meet, the indifference band, hinterland trees and grass, and the walk's repaint. What belongs
  to the place stays: START is the note farthest from the goal, no HELP/HINDER or PRESENT/FUTURE labels, the legend's
  pin row with the place's name, North at the back.
- **Roads and names.** Esri Reference/World_Transportation and World_Boundaries_and_Places load in prep() beside the
  elevation, into one canvas, and lie on the terrain's own surface (a second mesh on the same geometry, so a walk's
  repaint carries them). Areas drawn on the place map go on as dashed outlines. No tree or tall grass stands on a road or
  a name. The credit line switches to the Esri reference credit, on the map and in the download.
- **Legend.** A row says the land is built from the notes' emotions, not the real land; pins stay where pinned; roads
  and names are for finding your way. The line-map rows (emotion order, rock face, how high a note's words take it,
  hinterlands) apply.
- **Defiance (checked, not changed).** On Broadview (12% defiance) the two defiance notes (N1, N18) sit among aggression
  notes; their pit is the lowest ground and their pins are blue, but the blue barely shows on the ground. Weighting
  defiance up in this view (2.6) changed almost nothing; at 4 it painted blue onto aggression ground with no defiance
  notes near. Kept the line-map rule (1.6). His call.
- Cache: landKey includes the view, so the two grounds never share an entry. Real land is byte-for-byte the old path.

Engine: gsm-readable.js go() hands the legend touch-ups (BAREAFTER, the Numbered row) to the map as D.__after, so they
run again after a switch. Relief: tools/relief/relief.js (mountT wrapper; gsmRelief.version r3), rebuilt to
gsm-relief.js with three@0.187.0 (the unchanged source reproduced the live file byte for byte first).

Tested with stand-in road tiles (the test browser blocks Esri and AWS): Broadview Landscape Analysis (bare and notes
maps, both views, full screen across a switch), a Taking Action card walk in Your landscape, phone width 390 (Full
screen wraps to a second row). wb_places_names draws its 3D maps from its line map, so it has no toggle.

Patch: tools/patches/v447.diff.

# v460 (15 Dec 2026): Export as PDF captures everything

STATUS: SHIPPED to main 15 Dec 2026, after his yes (16:49).

His ask (14:42): "ensure the export -> PDF function captures everything".

## What was being lost (v458, 11-20 workbook: 5 of 12 courses, 25 pages)
- The report read gsmData, the engine's copy of the workbook, which has no name, place, source, voice, or links. So: "Prepared by" was
  blank; the place map never appeared; each note lost its source, voice, location, and links; with both maps filled, the place notes
  were missing. The older export (before v362) had carried these.
- Courses inside MORE STRATEGIES and MORE PROGRAMS were skipped, as were a card's ideal outcome, pathways, and evidence.
- Never carried: the landscape with the notes on it and its numbered readings, WHAT IT RESTS ON, WHAT THIS SUGGESTS, STILL OPEN, SCALE,
  OPEN QUESTIONS, WHERE THE CARDS MEET, MORE INFORMATION NEEDED, NOTHING YOU WOULD DO ANSWERS THESE YET, YOUR DECISION, WHAT YOU DID,
  what holds each note as named, other people's goals and answers by name, the line map, and the plain reading a small workbook gets.
- A map slow to draw was printed blank or flat after 9 seconds. A paragraph crossing a page went on in the page head's small type.
  Letters outside Western European were dropped silently.

## Now
- window.gsmPdfData gives the report the whole workbook. Cards put the rest of themselves on their gsmFind.cards row (gsmFcSnap).
- The pathways (queued since 9 Dec, the "PDF walk" gap in v452): a still of each pathway, its own reading, and the walk in writing, stop
  by stop, with LOOKING AHEAD. Words come from the console's own functions (host._walkText), so page and PDF cannot drift.
- Order: cover, contents (new, linked), summary, landscape, seven questions, what holds it, courses, more courses, pathways walked,
  still open, decided and done, appendix. Sections with nothing in them are left out and the numbering closes up.
- Maps are waited for and held until pictured (gsmPdfHold). One that still cannot be drawn is said in the appendix.
- The place map picture moves to show every note when the saved view leaves some out, then puts the view back.
- A cover sits over the page while the report is made, since it turns the pages and opens the walks. It says what it is doing.
- References list those the report names.

## Left out on purpose
Button and hover help, WHAT EACH PART OF A CARD DOES, HOW THIS MAP IS MADE, text the page itself hides, the blank constraint prompts, and
THE STORY BEING TOLD HERE at each stop (it repeats the stories, which are in full in their section). Evidence gives note numbers, since the
appendix has each note in full.

## Checks
tests/pdfall.py compares every sentence on Landscape Analysis and Taking Action, folds open, and every entry in the workbook file, with the
PDF; fails on anything missing or any map not drawn. tests/wb_pdfall.json holds every kind of entry. Needs jspdf and leaflet in
/home/claude/tools (npm i jspdf@2 leaflet@1.9.4; copy dist/jspdf.umd.min.js up).

## Limits
- Long: the 11-20 workbook runs 79 pages. The summary still comes first.
- Map tiles were not tested here (no access to the tile servers), only the notes on the place map.
- Characters with no plain form (other scripts, emoji) cannot be drawn; the appendix says how many were left out.

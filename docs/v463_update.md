# v463 (15 Dec 2026): Export as PDF is a short, visual report

STATUS: SHIPPED to main 15 Dec 2026, after his go-ahead (18:08), on top of v461 and v462.

His ask (16:55), after v460's 79 pages: "just really long, void of imagery essentially for a visual-based web app, has no real cover
page ... make it shorter, richer, include the stories, the main strategies and programs, but not every step of them ... make it a
short deliverable. Im thinking 15 pages."

- Export as PDF: cover (the goal over the bare landscape, edge to edge), at a glance, the landscape, the place (where there is one),
  the seven questions on one page, the story, a page for each story (its stretch of the landscape, and one whole note from it), a page
  for each main course (its map; first move, why, what it will take, what to watch for, ideal outcome), and what is still open.
- 11-20 is 14 pages. Up to 4 stories and 6 main courses; the rest are counted on the last page. Text that does not fit loses whole
  sentences from its end, never part of one.
- Maps are drawn at 1500 by 1000 for print on every screen, phones included (full screen, behind the cover that hides the page while it works).
- The v460 report stays as "Export the full record", a link under the buttons. One line of new page text says which is which.
- Built by buildShort (tools/patches/v463_short.js). Test: tests/v463short.py; tests/pdfall.py now tests the full record.

## Added 17:24 to 17:35 (his notes on the example: "use this logo", "make the image fit", "it looks good. debug and look for errors", "include the
mapping of the notes when line map", "same with spatial?")
- His logo with no background, in both reports, straight on the black cover.
- The cover shows the whole landscape, cut out of its white page and base, at full page width. Story pictures hold land only.
- THE NOTES, MAPPED: the line map drawn for print (same places; markers that overlap step apart a little; no note numbers), or the
  place map, or both, with what each symbol marks.
- Errors fixed: a story quoted a note of the wrong emotion; "card" in a PDF is now "course"; a white pathway badge vanished on white; mixed
  apostrophes; a long goal or many authors could print over other things.
- Numbered v463 because v461 and v462 went live first. Label on the page: v463.

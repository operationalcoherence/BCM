# v461 (15 Dec 2026): Export as PDF is a short, visual report

His ask (16:55), after v460's 79 pages: "just really long, void of imagery essentially for a visual-based web app, has no real cover
page ... make it shorter, richer, include the stories, the main strategies and programs, but not every step of them ... make it a
short deliverable. Im thinking 15 pages."

- Export as PDF: cover (the goal over the bare landscape, edge to edge), at a glance, the landscape, the place (where there is one),
  the seven questions on one page, the story, a page for each story (its stretch of the landscape, and one whole note from it), a page
  for each main course (its map; first move, why, what it will take, what to watch for, ideal outcome), and what is still open.
- 11-20 is 14 pages. Up to 4 stories and 6 main courses; the rest are counted on the last page. Text that does not fit loses whole
  sentences from its end, never part of one.
- Maps are drawn at window size for print (the map's own full screen, behind the cover that hides the page while it works).
- The v460 report stays as "Export the full record", a link under the buttons. One line of new page text says which is which.
- Built by buildShort (tools/patches/v461_short.js). Test: tests/v461short.py; tests/pdfall.py now tests the full record.

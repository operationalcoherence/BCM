# v362 — 4 Dec 2026

1. TWO WAYS OF RUNNING: the ways are numbered (Way 1, Way 2) and the answers say which stays: "1 and 2 both stay",
   "Only 1 stays", "Only 2 stays". Under the buttons, WHAT YOUR ANSWER CHANGES says what each does. Both: the card turns to
   the switch and Taking Action adds "The switch". Only 1 / only 2: the card names the way that has to change (and what is
   tied to it), and Taking Action adds "The way that stays". Every answered card has "change your answer". Old "n" answers
   still set the card aside.
2. Export as PDF is a designed report, not a print of the page (gsmReportPdf, at the end of gsm-readable.js): cover (goal,
   prepared by, date, what it was read from, the bare landscape with its labels, the emotion bar), Summary (what the system
   is doing, where to start, the courses of action at a glance, the story in brief), 1 The landscape, 2 Why it behaves this
   way, 3 What holds it and what moves, 4 Courses of action (each with its own 3D map, captured with its labels), Appendix
   (goal, seven answers, every note with its emotion), references and attribution. Footer on every page: date, page n of N,
   OPERATIONAL COHERENCE and the logo in the lower right. Questrial when it loads; Helvetica otherwise.
3. UI: the card map caption no longer sits under "Building the landscape…" while a map loads; card split lines name the goal's
   end state with context too. Click-through of every button, fold and link on every tab (11-20, fuel break 20, Broadview
   spatial, empty) at desktop and phone width: no errors, no dead links, nothing wider than the screen.

Tests: v362 (new), v361, v360, v359, v358, v357, v356 23/23, v355, vague_titles, navback, switch: pass.
v362's PDF checks need jspdf.umd.min.js at /home/claude/tools (npm pack jspdf@2.5.1); without it only the UI checks run.

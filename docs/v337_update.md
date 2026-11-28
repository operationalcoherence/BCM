# v337: project leader screens, debug and clean-up

Gregory's ask (28 Nov 2026): debug the project leader UI; look at ease of view, cost of entry for new users,
obviousness, coherence, smoothness, and legibility. Walked on the 20-person sample at 390 px (phone) and 1400 px:
At a glance, People, One person, then Mapping Context, Mapping Landscape, Pattern Analysis, and Taking Action.

## Bugs fixed

- **False "No one has answered as Other: school board".** People's voices had "Other:" taken off before matching;
  the project's own voice list didn't, so a write-in voice never matched. Both sides are now matched the same way.
- **Phone page wider than the screen (427 px on a 390 px phone).** "Open everyone's workbooks together in full →"
  wouldn't wrap. Leader buttons now wrap.
- **The dashboard's 3D frame showed Pattern Analysis's own heading, intro, and the reading-copy notice while it
  loaded.** The frame now hides everything around the ground each time it changes, not only once.
- **Page landing in the wrong place.** With the solo parts hidden (below), the page now scrolls to the dashboard
  after they go, and the browser no longer shifts the page as the 3D frame grows (scroll anchoring off in project
  mode). Measured: the page stays put for 20 s at both widths.

## Coherence and load

- **Project mode shows only the project.** While a project's dashboard is open, Start Here hides the name box, the
  three ways to work, How to use the Bear Canyon Method, Begin, the solo Save/Open/Combine buttons, and the
  "LEAD A PROJECT" heading. Everything comes back when the project closes (checked).
- **One menu.** The second set of tabs inside the dashboard (Project at a glance · People) is gone; the leader's
  menu at the top already does this. The sample's "Back to your projects" is gone too (All projects is in the menu).
- **The story speaks to the project.** In a reading copy and on the dashboard: "This project holds two stories",
  "THE STORY, SUMMARIZED", "The story in greater detail", "The whole project read as one story", "Everyone's own
  words, in the order the method asks for them". One person's copy names them ("Person 5's workbook holds…").
  The solo workbook is unchanged (`window.gsmWhose`).

## Legibility

- **Same words, shown once.** In WHERE THEY AGREE, people who wrote the very same sentence are listed together
  ("Person 5, Person 13, Person 9, and Person 1 · Residents, in the same words: …") instead of four identical quotes.
- **One person first.** On a person's page, each agreement starts with that person's own words.
- **AT A GLANCE on a phone** stacks its label over its text instead of squeezing the text into a narrow column.
- The ground's reading in the frame no longer touches the box's left edge.

## Checks

- matrix.py on clinic, fuel_break_20, wb_one, and wb_places_names: page text identical to v336 (solo unchanged).
- f8join, privacy_lead: all PASS. f8dash, f8cmp, f8read, f8lead: output the same as v336 except the intended
  changes. Tests updated: f8dash, f8cmp, and f8read use the leader's menu instead of the removed inner tabs;
  f8dash measures the dashboard instead of the removed tabs; privacy_lead closes the project before pressing
  Lead a project again.
- No page errors at either width.

## Not changed (for his eye): see claude/lead_ui_review_2026-11-28.md in the project.

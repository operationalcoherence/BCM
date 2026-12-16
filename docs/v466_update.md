# v466 (16 Dec 2026): the report, reworked for a reader who has never used BCM

STATUS: HELD on branch v466-report, for his look. Checks: tools/checks.sh; its proofread and condwords findings were fixed and rerun clean.

His review of the v465 exports (06:59), and "what the bear canyon method is and does" after the contents (07:08).

## Both reports
- Cover: the method's name, not the goal. Then the goal, with "The goal may change as you act..." and a short version of ON THE PURSUIT OF
  GOALS. Then Contents (tappable), then What the Bear Canyon Method is and does: ask, map, read; qualitative and visual data; the colors.
- Each page says at its top right which kind of data it shows. Quoted notes are labelled as qualitative data.
- Where the notes were placed, then straight after it the 3D landscape with the notes on it, then the bare landscape.
- The seven questions say how they were answered.
- The story's heading sits on the story. Each story has its own picture of the stretch it is about (START or GOAL in it when the story is about
  that end), drawn for it, not cut out of one image. The goal close-up is gone.
- From the story to action: what the next pages are, strategy and program defined (Morin & Kern, 1999; Morin, 2008), Where to start, the list.
- Conclusion & findings, then What is still open.
- "You" is gone from the short report. The emotion line no longer says "this reverses".
- 11-20: 24 pages. Broadview: 18. Up from 15 and 10, from the pages he asked for.

## Place maps
- The actual map is turned to the side the notes are best seen from (relief `_best`), with no words on it; under it the same land with the
  notes and their emotions. The 2D map shows the area around the notes, with smaller markers.
- The old line drawing on course pages can no longer be printed. It was the fallback when a 3D map did not come up. Now the map is put away
  and drawn again, and failing that, the landscape is used, with a line saying so. One likely cause is fixed: each map made a throwaway
  WebGL context and never freed it, and browsers drop the oldest map past sixteen. Not reproduced here, so his live export is the test.

## On the page
- CONCLUSION & FINDINGS at the end of Taking Action, the same text as the reports (`gsmConclusion`, `GSM_SAYS`). Counted from the notes or read
  from gsmFind; under five notes with an emotion, it does not show.
- Mapping Landscape: "Place-based map" with the search, then "Or use problem-focused mapping below" with the problem map. The problem map is the
  default. "Line map" is "problem map" everywhere on screen.
- Revisit the goal, under Back to the map, on every page but Start Here.
- First move, where the plan rests on those the notes distrust: says who designs and what is being designed.
- The note a "Scale the support" card begins with is one that carries acceptance.

Relief: `_pose`, `_best`, `_spots`. Build both files with tools/relief/build.sh. Test: tests/v466.py, tests/v463short.py.

## v467 (16 Dec, 08:43 message; held with v466)
- The place page: the real land as it is, then the same land with the emotions, GOAL, START, and road names, seen low from its best side.
- The next page: the same view with the notes as pins, and the landscape those notes make.
- The map of the notes is put together from Esri's imagery, roads, and place names, with the original large markers and more of the surrounding land. If the tiles cannot be had, the page's own capture is used.
- Conclusion & findings is a story with headings: Where it began, What holds it in place, What is already moving, The way across, Advanced Insights, Where the story goes next. Same text on Taking Action and in both PDFs. Advanced Insights replaces "How this leaves us better informed".
- A dark picture of real land is fitted to its peaks, so none is cut off.
- Real pictures were checked by making the Broadview report in Chrome with tools/preview/index.html.

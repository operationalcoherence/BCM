# v343 — the hinterlands; Lead a project open with an AI disclosure; whole sentences, not fragments

## 3D: the hinterlands

- Land with no notes near, so no information, is now called **the hinterlands** (legend, the flat legend, the tap
  reading "THE HINTERLANDS", the place legend).
- About twice as many pines, young pines, and tall grass there, and growth reaches land with only a faint trace of
  emotion color, thinning as the color strengthens. Still nothing grows where notes give the landscape its color,
  on rock faces, steep ground, the goal, the present, or the ways. 60 fps unchanged. tools/relief/relief.js.

## Leading a project

- **Lead a project is open** on Start Here (no more COMING SOON, no ?f8test). The sample project and the F8 test
  panel stay behind ?f8test=1, so a real leader sees only their own projects. Rules unchanged since published 26 Nov.
- **AI disclosure** in the leader's and the respondent's notices and on the full privacy page (AI section). It says:
  no AI reads what anyone writes; readings come from fixed rules in the browser; nothing is sent to an AI service or
  used to train one; rules can misread; BCM was designed and built with help from an AI assistant (Claude, made by
  Anthropic). Checked against the code: no AI model or service is called anywhere. Draft for the lawyer.
- Notice version 2026-11-29.1 for the two project notices (they are asked again); the solo notice is unchanged and
  is not asked again.
- The respondent menu reads **Select Respondent**.

## Fragments out (WHERE THEY SPLIT, WHERE THEY AGREE, COMPARE TWO, Taking Action)

- Project at a glance: when the shared words read as a thing ("canyon road") they stay in the headline; when they are
  a cut piece ("line runs", "thinning near", "people expect") the headline says it in a whole sentence and the
  shared words are in bold inside each respondent's own sentence. Bars show the thing or the start of the sentence.
  Time words ("last year") are no longer a shared thing. The same answer word for word is quoted once, and shown
  once. Q.4 to Q.7 have plain names. COMPARE TWO lists only things.
- Taking Action titles: a cut piece from an answer, not only from a note, becomes the person's sentence; a name that
  runs on is completed ("volunteer fire department"); a "They ..." sentence brings the one before it so the title
  says who ("The hospital board opposes a satellite site. They say it splits referrals"). Real things stay
  ("stable lease", "missed visits"). A title lists at most three note numbers ("N1, N14, N16, and 54 more notes").
- WHAT TO WATCH FOR and WHY THIS HELPS THE GOAL use the same rule; DOES THIS ANSWER THE GOAL? no longer asks about
  words like "nobody", and shows "County Board" as written.

## Checks

- matrix.py on all 12 workbooks: no page errors, no injection.
- vague_titles.py on 6 workbooks: ALL PASS, and no cut pieces by eye.
- f8join 24 PASS (1400 and 420 wide), privacy 20 PASS, privacy_lead 8 PASS (both now expect 2026-11-29.1), f8lead,
  f8dash, f8admin, walk, navtest, switch, waymoves, groundtap, tour_an, pagewalk: no errors.
- Lead a project without ?f8test: button live, AI paragraph in the notice, no sample project, solo not asked again.
- Key check OK. Patch: tools/patches/v343_market.py (reproduces gsm-readable.js from v342).

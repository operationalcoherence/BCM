# v339: the project leader screens, shorter; a bare map on Taking Action cards; HINDER always shown

Gregory, 29 Nov 2026 (eight asks).

## At a glance (project leader)

- **The story shows once.** AT A GLANCE (WHAT THE SYSTEM IS DOING) is no longer copied above the story: it said the
  story's own sentence again. THE STORY SO FAR now leads the page under its own heading.
- **Shorter and more visual.** Three tiles at the top: PEOPLE (how many, working now, finished), HOW FAR (seven small
  bars), EMOTION (one bar and the top three). Then the story, then the landscape in 3D. EMOTION BY VOICE is a
  two-column grid (the whole project is in the tile). The 3D's legend and its full reading fold (Legend; Read the
  landscape in full). The agree/split chart stays open; its readings fold under "What each one means"; tapping a bar
  opens them. WHAT NOBODY HAS SAID YET is one line when nothing is missing. COMPARE TWO folds. Folds stay open or shut
  when the page redraws.
- Gone from the dashboard: "Open everyone's workbooks together in full" (the Pattern Analysis tab does it) and
  "Patterns suggests; you decide." (his rule: once, in the opening note).
- The chart uses the map's help and hinder colours (teal, dark red), not blue and orange.
- Measured on the 20-person sample: 5,840 px to 2,460 px at 1,400 px wide; about 10,000 px to 3,680 px on a phone.

## People

- **Stop taking answers** is a button at the top of People, no longer a small link at the foot of every view.

## Where the story shows

- Solo and combined workbooks: Pattern Analysis only (unchanged).
- Project leader: At a glance and the project's Pattern Analysis. One person's copy ("See their landscape →", was
  "See their landscape and their story →") leaves the story out.

## "Your" in a project copy

- THE STORY SO FAR (was YOUR STORY SO FAR), "What Pattern Analysis makes of the project", THE LANDSCAPE, ONE QUESTION
  AT A TIME, "The landscape with the notes and questions removed", "Their plans sit on higher ground", "In what they
  have grasped", "Their own answers already reach part of this", "that part of their thinking". Solo text unchanged.

## 3D

- **↓ HINDER (and ↑ HELP, ← PRESENT, FUTURE →) never disappear.** They were hidden whenever their spot fell outside
  the view (a narrow map, a card, a turned camera); now they are kept inside it. tools/relief/relief.js, gsm-relief.js
  rebuilt with three@0.187.0.
- **Taking Action card maps are bare:** the landscape and the ways (A, B, C) only, following its contours. No note
  pins, no labels, no question flags. Step numbers stay on a short way (14 stops or fewer) and go on a long one (the
  sample's way A had 47). The legend says so; "Walk way A, step by step" still names each note it passes. Applies to
  every workbook.

## Taking Action

- WHERE THE READING SPLITS explains each kind of split in a line: TWO PEOPLE, TWO SIDES; THE HIDDEN CHANNELS; PLACED
  ONE WAY, TIED THE OTHER; ONE IDEA UNDER TWO NAMES.
- The ways-compared note on each card no longer repeats "Patterns suggests; you decide."

## Checks

- matrix.py on clinic, fuel_break_20, places_names, empty, one: no page errors, no injection.
- dump2 on fuel_break_20 (solo), Pattern Analysis and Taking Action: identical to v338 except the split meanings.
- f8dash, f8cmp, f8read, f8lead against v338: only the intended changes. f8join 24 PASS, privacy_lead 8 PASS.
- Tests changed: f8read opens the reading copy from the menu (the button is gone); f8cmp opens the COMPARE fold.
- New: tests/leadlib.py (shared start-up on the sample project) and tests/leadwalk.py (screens and text).
- Patches: tools/patches/v339_*.py.

## Not changed, for his eye

- On a long way (the sample's 47 stops) way A still zig-zags across the map, because it goes through every stop. A
  smoother line would mean changing how the way is drawn.
- On a phone, PRESENT and FUTURE still run into each other under the 3D (the line map's own visual).

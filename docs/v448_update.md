# v448 (14 Dec 2026): notes with no words still count

Gregory, 14 Dec 2026: Broadview has 84 place notes; 66 carry an emotion and a place but no words, and the maps and
readings used only the 18 with words ("I should have tons of notes on it"). Approved the mockup (08:34, "build it!").
Kickoff: claude/kickoff_2026-12-14_empty_notes_count.md; mockup notes: claude/mockup_empty_notes_2026-12-14.md (project).

**The rule.** A note with an emotion and a place counts, with or without words, wherever the reading needs only emotion
and place. Readings that need words skip it. Every workbook, line and place maps.

Counts now (emotion + place): the 3D land, colors and pins (both views, every map, THE BARE LANDSCAPE, cards); the map's
bounds (gsmPlaceView); the emotion bar, its shares and its readings; START; systems/hollows (the line-map ground
reading); the F3 forecast and walk (gsmSimIn); question buttons and per-question counts; voices' emotion counts; source
counts; which maps a workbook has (line/place/both); the admin landscape record (C.ls) and the lead/admin note counts;
NO LANDSCAPE YET now shows only when no note has words or an emotion.

Skips (needs words): themes and threads (terrain members(), word nets), stories' wording, quotes, clusters, card titles,
note strength (a note with no words keeps 1.0), WHERE THEY AGREE AND SPLIT (lead spots()).

Shown for a note with no words:
- 3D maps: a pin in its emotion's color, slightly smaller (2.2 against 2.8), no N label. Hover or tap: "N47 · AGGRESSION
  · Q.2" and "No words on this note." The 2D fallback draws no label either.
- Legend (pins row, place and line maps, only when such a note is on the map): "A pin with no number is a note with an
  emotion and no words; hover or tap it to see its number and emotion."
- Tap the landscape (WHAT GATHERS HERE): quotes only notes with words, then "N notes here with an emotion and no words".
- Stories, "The notes behind this reading": quotes only notes with words, then "Also N notes with an emotion and no
  words: …" by emotion.
- Walk stop that is a note: "No words on this note." in place of its quote; F3 notes that follow their neighbors: "no
  words on this note".
- Lead's per-person notes list: "No words on this note."

Wording changed: the bar's footnote now reads "Force here means how many notes carry each emotion, with or without
words." (it said "how much of what was written", no longer true). When under 10% of the aggression points at what
hinders the goal, the line ends "so little of that energy is working for it yet." (it said "some… already working").

What it changes on Broadview: the bar goes from acceptance 41 / indifference 18 / distrust 6 / aggression 24 / defiance 12
to 16 / 8 / 7 / 61 / 7. THE BARE LANDSCAPE reading flips from "favors the goal" (59% toward) to "favors the present
state" (14% toward, 86% against). Your landscape is mostly aggression low ground; Real land is washed in aggression.
Taking Action's ideal outcomes now name the aggression they cross (e.g. "the aggression in nine notes").

Line maps: no test workbook (fuel_break_20, wb_big, wb_1120, wb_clinic) has a note with an emotion and no words, so their
pages are unchanged but for the footnote. Tested with a copy of wb_1120 with half its notes' words removed and one with
all removed, and Broadview with all removed: no page errors. Readings on line maps still name notes with no words by
number (e.g. "around N3, N13, N15"); the number shows on hover, not on the map.

Version text: gsm-ver was still v446 in v447; now v448. Relief r4 (tools/relief/relief.js, three@0.187.0).

Patch: tools/patches/v448.diff.

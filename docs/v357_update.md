# v357: stories, not fragments

Gregory, 1 Dec 2026: "instead of fixing the fragments, have it write a story. I don't want any of these fragmented
things in my app. I want stories ... i like 'evidence' in taking action, but in general we can transform fragmented use
of quotes and notes into stories."

## Taking Action
- **WHERE THE READING SPLITS** (page section): the split-by-split list ("carried onto 'process unfolds' ...") is gone.
  A short story now says what splits and what to do about it (gsmSplitStory): where the plans and the situation feel
  differently about the same things, who reads one thing two ways, which notes may be footholds or may give way. Note
  numbers sit in a closed "Which notes" fold.
- **Per-card split lines** say "A note here that carries acceptance looks like help but is tied to aggression…", with
  no note number and no quoted piece of the note.
- **Card titles** no longer quote a piece of a note with its number and "and 3 more". Seed cards are named by what their
  notes share ("Scale the support that already exists, in what you would reinforce"); ground cards by their place
  ("Keep the aggression on the helping side from spreading…"); short phrases are said plainly ("Start where people
  support the organizational transformation initiative…"); only a phrase over seven words keeps quotation marks.
- **WHAT IT WILL TAKE** is a sentence ("Moderate effort. Start in the distrust, cross the ridge of indifference, and
  climb from there to acceptance; leave the defiance for last."), not an arrow chain of quoted notes.
- **WHY THIS HELPS THE GOAL**: "Also already in place: '…' (N15); '…' (N21)" is gone; "What you would design says
  '…' (Q.5)" is "What you would design already speaks to it."
- **FIRST MOVE**: "Start from the support in N1, N2, N3" is "Start from the support already there, in your notes";
  "ask the people there what they see in N2" is "…what they see in the aggression beside them".
- **"Named on this card, not on the map: Q.6, Q.5, Q.7, Q.4"** is "This card also draws on your answers to four of the
  seven questions, which do not appear on the map."
- A story pass (gsmStoryText / gsmStoryCard) runs over what a card shows outside Evidence, including "Why this
  action, in full" and the per-way strip under the map: bracketed note and question numbers go, lists of quoted
  pieces go, short quoted phrases are said plainly, and a bare list of notes is said as a count ("in nine notes").
  Evidence is untouched.

## Landscape Analysis
- WHY IT BEHAVES THIS WAY readings are passed through the same story pass; note numbers stay in "The notes behind it".
- ONE EMOTION, SEVERAL TARGETS names what each emotion is aimed at plainly ("aimed at the leadership, the
  transformation, …"), not as quoted fragments with numbers.
- WHAT THIS SUGGESTS says "Three of your notes are something you would do, placed in hard ground", not "N23, N24, and
  N27 are …".

## Not yet
- The folded item lists (WHAT STANDS OUT, IN THE WORDS, IN YOUR ANSWERS, NOT ON THE MAP, WHAT IT RESTS ON, WHAT YOU
  LINKED on Landscape Analysis; WHERE THE CARDS MEET, DOES THIS SERVE THE GOAL?, MORE INFORMATION NEEDED on Taking
  Action) are still lists.
- A title built from a whole sentence over seven words keeps it in quotation marks (fuel-break sample: "Change what
  keeps 'Promises of road repair near the school were broken twice' in place").

## Checks
- tests/v357.py (new): on fuel_break_20, clinic, big, and the real 11-20 workbook: no note numbers in card tops or
  Landscape Analysis readings, no splits fragment list, a splits story, Evidence still names notes. ALL PASS.
- matrix.py on clinic, big, broadview_spatial, hostile, empty, legacy, places_names, fuel_break_20: no errors, xss clean.
- v355.py 8/8, v356.py 23/23, navback, walk, tour_an, switch, vague_titles: pass.
- Patch: tools/patches/v357.diff.

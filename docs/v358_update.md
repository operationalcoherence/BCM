# v358: the folded lists, told as stories

Gregory, 1 Dec 2026: "I don't want any of these fragmented things in my app. I want stories ... transform fragmented
use of quotes and notes into stories." v357 did the cards and the splits; v358 does the folded item lists it left.

## How every section now works
Each section opens with a short story in plain words, one sentence or two per finding, with no note numbers, no
question numbers, and no cut quotes. The items it used to list (with their numbers and quoted pieces) sit under a closed
"Which notes" button ("Which cards" on WHERE THE CARDS MEET). The "7 items" count is gone from the heading.

A word or phrase is named in a story only when it reads as a thing. A single word is widened by the sentence it stands in
when that gives a phrase ("science" becomes "the complexity philosophy and science"); a phrase with a verb or an emotion in
it is not a name ("school nurse refers families", "residents distrust"). When nothing passes, the sentence is said without
a name ("One condition the goal needs is not met yet by anything you would design...").

## Landscape Analysis
- **WHAT STANDS OUT**: one sentence per finding, in rank order. Findings with no nameable subject are gathered into one
  sentence ("Two more ideas run through your answers and notes the same way...").
- **WHERE THESE MEET** is no longer its own section. It is the last sentence of the WHAT STANDS OUT story, naming the
  places by what they are: "Four of them touch a note on the opposition that carries aggression, and three touch your
  answer on the opposition."
- **IN THE WORDS**: "Your answer on what you would reinforce is much shorter than the others: 19 words against about 103."
  Several over-used words are one sentence, not one each.
- **IN YOUR ANSWERS, NOT ON THE MAP**: counts and two named examples at most ("15 things are both resisted and supported,
  among them the organizational transformation and the complex adaptive system").
- **WHAT IT RESTS ON**: "All 46 of your notes were seen firsthand ... They are all in your own voice, so no one else's view
  is here yet." On the 20-person sample: "The road reads differently by voice: for Residents it leans toward aggression,
  for Fire crews and Land managers toward acceptance, and for Other: school board toward indifference."
- **WHAT YOU LINKED**: the links you drew and the notes with no thread, said as counts. The "came up once" phrases are no
  longer repeated here; they are in MORE INFORMATION NEEDED.

## Taking Action
- **WHERE THE CARDS MEET**: "Three of your cards rest on each other's notes, so they may be one argument under three names
  rather than three courses of action. Decide them together."
- **MORE INFORMATION NEEDED**: "The prevailing fear and the clear lines each came up only once, so it is not yet clear who
  raised them or how widely they are felt." "No links yet. Pick a note..." and the no-thread list are dropped (the second
  is on Landscape Analysis). When nothing is left, the section does not show.
- **DOES THIS SERVE THE GOAL?** is retired. It listed notes that share no word with the goal: the same one-word test he
  called "unbelievably weak" on 1 Dec. Anything a person decided there would stay; in every test workbook there was none.

## Also
- **Card titles** no longer quote a whole sentence. "Change what keeps 'Promises of road repair near the school were broken
  twice' in place" is now named by what the notes share ("Change what holds the situation in place, around last spring's
  plan and the evacuation route"); "Start where people support 'Bus routes might shift while the road work is going on'"
  is "Start where people support the bus routes...". Seed titles no longer say "around up here and don't trust" or
  "starting with school nurse refers families".
- **TWO WAYS OF RUNNING**: "Q.2 sets one way..." is "Your answer on the opposition sets one way...".

## Checks
- tests/v358.py (new), on fuel_break_20, clinic, big, broadview_spatial, hostile, places_names, same, legacy, empty,
  cause, questions, and the real 11-20 workbook: ALL PASS.
- v357.py ALL PASS (fuel_break_20, clinic, big, real 11-20); v355 8/8; v356 23/23; matrix.py on 8 workbooks, no errors,
  xss clean; vague_titles, navback, switch, walk, tour_an: pass.
- Patch: tools/patches/v358.diff.

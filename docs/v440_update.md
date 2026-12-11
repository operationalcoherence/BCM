# v440: BCM's own search (Ctrl+F)

Kickoff: `claude/kickoff_2026-12-11_search.md` (his "the full version, not lean", 11 Dec 2026).
One module, appended to the end of `gsm-readable.js` (`window.gsmSearch`). In the browser only: no AI, no cost,
nothing sent anywhere.

## What it does
- **Opening and closing.** Ctrl+F or Cmd+F opens the BCM search box (the browser's find is stopped). A second press
  while it is open closes it and lets the browser's own find run. Esc closes it; so does a click outside it or Close.
  It does not open while the privacy notice is up. A round search button (bottom right) shows on phones and touch
  screens (`hover:none`, `pointer:coarse`, or under 760 px wide); it hides while the box or the privacy notice is open,
  and in print.
- **Four groups, in this order.**
  1. PAGES AND SECTIONS: read from the page as it stands each time the box opens: the five page tabs, Start Here's
     headings, the questions Q.1 to Q.7 with their wording, every section, story heading, fold, Taking Action group
     and card title. Anything kept out of view on purpose (`.gtold`, the old figures, `.pdfonly`, `[hidden]`) is
     never offered.
  2. THINGS YOU CAN DO: a hand-kept list of 20 (Revise goal, Write the goal, Answer the seven questions, Combine
     workbooks, Walk the pathway, Export as PDF, Save, Open, Restore an earlier copy, Open a project I lead, Select
     Respondent, Full screen, Find a place, Show emotional landscape, Describe your notes, Your name, Print,
     References, Privacy, Send feedback), each with plain phrasings ("change my goal" finds Revise goal). An action
     shows only where its control exists (Select Respondent only while leading a project). Enter goes to the control
     and lights it; it does not press it.
  3. BCM TERMS: a hand-kept list of 28 with a one-line plain meaning and chips for where each shows (a chip is shown
     only when that place exists in this workbook). Emotion meanings are paraphrased from the approved definitions
     (the quotes in WHAT EACH EMOTION MEANS, from Vigneaux, 2026); the split terms use the on-screen plain
     explanations (GSMSPLIT); ridge, bare rock face, high and low ground, strategy, and program use the existing
     glossary (GSMGL); conditions use the Start Here box.
  4. YOUR NOTES AND STORIES (THE RESPONDENTS' NOTES AND STORIES in project mode): the goal, the answers, every line and
     place note (from `gsmData()`), and the stories the engine wrote for this workbook (Landscape Analysis and Taking
     Action paragraphs, labelled by their section or card). Evidence folds (`.srev`, `.fsev`) are left out, since they
     quote notes already listed.
- **Matching.** Any length, words in any order, stop words dropped. Per word: exact (1), same stem (.9), the start of
  a word (.8, so partly typed words match), a near miss (.6: one edit for 4 to 6 letters, two for 7 or more, swaps
  counted as one). A synonym list maps words people type to BCM's words (angry, anger, mad, hostile → aggression;
  feeling, feelings, mood, moods → emotion; mistrust → distrust; map, ground → landscape; path, route → pathway…).
  Ranking: exact phrase (100) > all words (50 to 90) > some words (10 to 40), times the field's weight (label 1, other
  phrasings .95, the term's meaning .35). In each group, rows under 40% of the group's best are left out. Matched
  words, near misses included, are marked; a long text shows the part around the first match.
- **Jumping.** Enter or a click: switches tab, sets the Mapping Context question or Mapping Landscape step, opens any
  `details` fold, a closed section (`.plab.pfold`), an AT A GLANCE row, and a slim card's "The full reading" when the
  spot is inside it; scrolls it under the tab bar and lights it for 2.6 s. A term's chips jump to that place.
  **Back:** a jump that changes the tab or step uses the existing Back rule (gsmNav.page); a jump on the same page
  pushes one entry (`gsmNav.push("search", …)`) that scrolls back to where you were.
- **Every workbook, and project mode.** The index is rebuilt from the page each time the box opens. On the leader's
  dashboard it searches the dashboard's sections and stories (THE PROJECT'S STORY, WHO CARRIES IT, the comparisons),
  and its menu (At a glance, Respondents, the four project tabs); a project tab opens through the menu. In the
  project's reading copy it searches the project's pages and notes.
- **The data block.** The action rows, term rows, and synonyms sit in one block at the top of the module (`D`).
  Rows can also be added from the page block without a new build: `window.GSM_SEARCH_ROWS = {act: [...], term: [...],
  syn: {...}}` set before the workbook script loads (same row shapes; documented in the code).

## Checks
- New `tests/v440search.py` (in `tools/checks.sh`, on wb_1120, clinic, Broadview spatial, empty): keys (Ctrl+F,
  Cmd+F, second press, Esc); twelve matching cases (a typo, synonyms, out of order, partly typed, actions, terms,
  pages); the user's own note by three of its words, reversed and one cut short; Enter on THE BARE LANDSCAPE from
  Mapping Context, then Back returns to Mapping Context; a closed section opened and shown; LOOKING AHEAD inside a slim
  card shown through The full reading; a note opened on Mapping Landscape; the phone button; no page errors. Fails on
  v439 (no search). Also passed on fuel_break_20, wb_big, and wb_hostile.
- Project mode checked by hand on the 20-respondent sample (dashboard and reading copy).
- checks.sh: see the handoff.

## Wording that is Claude's (for his end pass)
Every action description and term meaning; the group labels; the empty-box line ("Search pages and sections, things
you can do, BCM terms, and your notes and the stories your workbook tells. Any words, in any order."); the no-match
line; the footer ("Nothing you type leaves this device."). Tipping point's meaning ("the step on a card's pathway
where the landscape may begin to shift toward the goal") and Pathways A and B's are Claude's readings of the cards.

Version label: v440 (v439 had not bumped it; it read v438).

## v441 (same day): a labelled way in
His ask (10:07): "maybe we need a symbol, or a phrase, for those that don't know the control/cmd + f trick?"
The round phone button is gone. In its place, under the progress line in BCM's own sticky tab bar, on every screen:
a magnifier, "Search this workbook", and the key (Ctrl+F, or ⌘F on a Mac) in a small box; the key hides on touch
screens. It stays in view as the page scrolls and shows in project mode too. Same id (`gsm-sfab`), so
`tests/v440search.py` still checks it. Checked: v440search on 11-20, clinic, empty; matrix on 11-20 and hostile.

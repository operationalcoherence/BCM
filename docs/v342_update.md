# v342 — the emotion bar under the map; the new goal prompt; "respondents" for the project leader

## THE BARE LANDSCAPE (Landscape Analysis, and Project at a glance)

- **The emotion bar sits right under the map.** The legend under the map is folded into a one-line "Legend" (as on
  Taking Action card maps; full screen still shows it open), and the bar now comes before the reading box, so the box
  growing or shrinking with each tap no longer moves the bar. Gap from the bottom of the map to the bar: 407px to
  58px on a desktop, 566px to 72px on a phone. Tap a color and the lit ground, the bar, and the start of the reading
  are on one screen. The prompt reads "Tap the landscape or a color in the bar above to read it."
- tools/relief/relief.js folds the legend when the engine says the map is bare (D.bare, new); gsm-relief.js rebuilt
  with three@0.187.0.

## Mapping Context

- The goal prompt is Gregory's wording: "Describe the goal you are working to accomplish, in as much detail as you
  can. This is a starting goal: the right one to pursue may emerge as you work, so come back and rewrite it here if it
  does."

## Project leader screens

- "People" is "Respondents" throughout: the menu tab, the cards page, One respondent, counts ("3 respondents
  started"), the project setup and invite text, Project at a glance (the shared-words bars, COMPARE TWO RESPONDENTS
  OR VOICES, the PEOPLE tile), the reading copy's note, the lead's privacy notice, and the admin screen's counts.
  Left as they were: what a respondent sees (their own notice says "the other people invited"), and BCM's general
  terms that also show in Combine workbooks (e.g. TWO PEOPLE, TWO SIDES).

## Checks

- matrix.py on clinic, fuel_break_20, places_names, empty, one: no page errors, no injection.
- dump2 (Mapping Context, Landscape Analysis, Taking Action) on fuel_break_20 and places_names against v341: only the
  goal prompt and the bar/reading order differ.
- f8dash, f8read, f8cmp against v341: only the wording (f8read: Landscape Analysis 150 words shorter, the folded
  legend). f8join 24 PASS, privacy_lead 8 PASS (its check now looks for "holding respondents").
- Bar measured and screenshot at 1400 and 420 wide (tap a color: no errors).
- Patch: tools/patches/v342_bar_goal_respondents.py.

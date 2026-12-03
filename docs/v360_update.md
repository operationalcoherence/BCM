# v360 — the map's phrase readings are told as stories

On Landscape Analysis, under WHAT THE NUMBERS ON THE MAP SAY, a phrase reading used to be a cut quote with note
numbers ("“last year” stands on both kinds of ground. Its notes sit on both kinds of ground: raised at N14 and N154,
sunk at N90 and N179."). By the "I want stories" rule (1 Dec 2026) it is now a short story:

> **What happened last year is told two ways.** In two notes from fire crews and the school board it sits on raised
> ground, among acceptance, holding the change up; in two notes from residents and fire crews it sits in sunk ground,
> among aggression, holding it back. So the same memory carries both the change and the resistance to it, and which
> way it pulls depends on who is telling it. Before leaning on it, find out what each side means by it.

- `phraseStory(th, r)` writes all three kinds (has footing, holds the landscape down, told two ways): who raised it
  (voices), which emotions it sits among (the one or two that carry most of it, never a list of five), and whether it
  lies on the line to the goal.
- The phrase is named with the v359 naming (`gsmFsName`); time phrases read as "what happened last year". When it
  cannot be named, the title says "Words that pull both ways" and the story names the words once, in full.
- Note numbers moved under "read more" for checking.
- `groundStory` reads the phrase items by a new `ph` field instead of matching titles.
- Naming helpers are shared with the map's closure as `window.gsmFsKit`.

Tests: tests/v360.py (new), v359, v358, v357, v356, v355, vague_titles, navback, switch, matrix, f8dash: pass.

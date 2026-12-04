# v366: reading the stories Landscape Analysis writes (leaders and admin)

Gregory, 4 Dec 2026: "I would also like to be able to read the stories generated in Landscape Analysis" — "leaders yes,
but also admin". For admin: "maybe just show to admin a summary (no notes …) or the meta-data of each story".

## Leaders
- One respondent's page now has **THEIR STORY SO FAR**: the stories Landscape Analysis writes from that respondent's
  workbook alone (summary, "The story in greater detail", the notes behind each reading). Read in a hidden frame, as AT A
  GLANCE is, about 10 to 15 seconds the first time; kept until their workbook changes.
- Their reading copy ("See their landscape →") keeps the story again (v339 had taken it out).
- "you" in the story's AT A GLANCE lines says "they" / "the project" in project copies ("In the context they have
  grasped", "where they have looked", "Most of what they would do").

## Admin (#bcmadmin, BARE LANDSCAPES)
- **Read the story** beside See it in 3D, for Everyone together and each respondent. Honours "Only respondents who said
  yes to research" (a respondent who said no shows "story: no research consent").
- Shows the story **without anyone's words**: WHAT EACH STORY IS MADE OF (where it sits, notes, emotions, lowest ground,
  acceptance of the present inside it, a ridge of indifference out of it, what it protects; across the landscape: low
  grounds, what is protected, loop, support answering resistance in kind), then the method's own prose (summary and each
  story). No notes, no note numbers, no names, no goal. Any sentence with quote marks, or sharing five words in a row with
  the respondent's goal, answers, notes, or voice, is left out and counted.
- Save story (JSON); **Save every story (JSON and CSV)**: reads them one after another (CSV: one row per story).
- Engine: window.gsmStoryMeta (line and place maps), words-free.

## Privacy
- Research text on the join notice and the lead notice now names "the story Landscape Analysis writes about them, in the
  method's own words". Version 2026-12-04.2 (respondents and leads asked again; solo not). **Goes to the lawyer with the
  rest.**

Tests: tests/v366.py (admin, leak check: no 5-word runs, no quotes, no names), tests/v366lead.py (1100/390);
leadscan 1100/390, v365.py, v365join.py: no errors.

# v437: told stories for the project leader and the admin page

Kickoff `claude/kickoff_2026-12-11_stories_leader_admin.md`; approved texts `claude/mockup_stories_leader_admin_2026-12-11.md`
(Gregory, 11 Dec 2026, 06:31: "yes it does. throw in a bare landscape and we are good.").

## The writer (engine)
- Landscape Analysis now records the parts of its story in the method's own words only (`GSMSMETA.tell`): what the system
  protects (K) or each part's key, what keeps it going (mechanism keys), the shape (closer / meets / again), the wide middle,
  the loop, the acceptance already in place (where, what it gathers around, whether it sits by the low ground), the levers the
  answers reach (LV) and do not (NO), and the route (SUCC). `gsmFindStory` adds emotion counts by voice (`meta.voices`).
- `gsmTellOne(meta, {names, whose})` writes three paragraphs (what holds it; what already moves and the middle; where it may
  go) and, with two or more voices, WHO CARRIES IT (named) or one anonymous sentence (admin). `gsmTellAcross(metas)` writes the
  story across many workbooks and returns its counts. "May", never "will". No note, answer, goal or name is ever an input.

## Admin (#bcmadmin)
- **ACROSS ALL WORKBOOKS (N WITH A STORY)** at the top of BARE LANDSCAPES. Each respondent workbook (those who said yes to
  research, when the box is ticked) is read once in a hidden frame and kept for the session; the counts go only into
  "Save every story" (`across_all_workbooks.counts`).
- **One story:** a small row (project · respondent, map, notes · respondents · voices, chapters, top emotion shares, goal set /
  revised), then THE STORY (told, no one's words) with **THE BARE LANDSCAPE** in 3D beside it (side by side from 960 px; the
  story panel widens to 1180 px there; stacked on phones). WHAT EACH STORY IS MADE OF is gone; the story Landscape Analysis
  wrote is under "Read the story in greater detail". The saved story record gains `told`.
- Story reads no longer share one frame, so an open story and the across reading can run together. The 3D view can be open in
  two places at once (B3 keyed by box).

## Project leader (Project at a glance)
- **THE PROJECT'S STORY** at the top (under the voice filter, above the tiles): "Read from all N respondents' notes together
  (M notes, K voices). It changes as respondents keep working.", the told story, **WHO CARRIES IT** (by voice, named), then
  "Read the story in greater detail" (the engine's story, which used to sit under the tiles as THE STORY SO FAR) and "See
  everyone's landscape together" (scrolls to THE LANDSCAPE THEY MAKE TOGETHER).

## Checks
- `tests/v437admin.py JS WIDTH OUT` (new): across story, one story with the bare landscape beside it, 5-word leak check against
  every respondent's text, no quotes, no names or voices, no "will", saved record has `told`, export has the across counts.
- `leadlib.py` and `f8dash.py` now wait for `#gsm-lstory .lsb` (the story no longer sits in the frame box).

## Wording that is Claude's (for his end pass)
Every sentence the writer produces, the sub-line, WHO CARRIES IT, the row, the button labels.

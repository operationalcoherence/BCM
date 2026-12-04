# v364: bare landscapes on the admin page

Gregory, 4 Dec 2026: "write into the admin page a way to record bare landscapes without notes."

www.operationalcoherence.com/bcm#bcmadmin now has **BARE LANDSCAPES** under the project table.

- One fold per project: Everyone together, then Respondent 1, 2, … (numbered within the project, never named; the
  voice is shown). Each row: the emotion bar, % toward the goal, % on low ground, notes with an emotion.
- **See it in 3D**: the workbook builds THE BARE LANDSCAPE in a frame of its own (as on the lead's At a glance; storage
  in the frame is a plain object, nothing saved on the device). Only the bare map, its bar and its reading show.
  **Save image** (JPEG of the 3D view) and **Save record** (that landscape's numbers, JSON).
  Needs a goal and all seven questions answered; otherwise the row says "3D after Q.1 to Q.7".
- **Save all as a spreadsheet (CSV)** / **as data (JSON)**: one dated row per project and per respondent. Columns:
  map kind, last saved, questions answered, notes, notes with/without emotion, per emotion its count and how many lean
  toward the goal, toward-goal %, low-ground %, holds-in-place %, can-move-now %, Q.1–Q.4 vs Q.5–Q.7 counts and lean,
  sources (saw, told, record, assumed, unmarked), links. No note text, answer text or name is ever included.
- Records saved over time are the time series (the admin stays read-only; nothing is written to Firebase).

Test: tests/v364.py (based on f8admin.py; checks no note text or names in the CSV or the frame), 1100 and 390 px.
Also new: tests/leadscan.py, a scan of every leader view (errors, overflow, empty buttons, phone tap sizes).

# v381 — Make the two pages agree (6 Dec 2026)

Patch: `tools/patches/v381_pages_agree.py`.

The story on Landscape Analysis names the tension: what the system protects (or, when no one thing runs through every
chapter, what each part protects), how change succeeds against it, and what the user's own design does and does not
yet reach. Taking Action did not say any of this; it read the hold only as emotions, and on place maps it had no
WHAT HOLDS IT row at all.

Now the story keeps that as one record, `window.gsmTension` (set by both story readings: several chapters, and the
one-story reading used by place maps). Taking Action reads the same record, so the words are the story's own:

- **THE TEST, WHAT HOLDS IT** gets a first row, *What the system protects*: "Underneath, the system protects …
  Change succeeds here when … What you would design already reaches part of this: … Nothing proposed yet says …".
  Verdict: PARTLY when the design reaches some of it, NOT YET when it reaches none. On place maps the row is new
  (the heading WHAT HOLDS IT appears with it).
- **The card that acts on what holds** ("Change what keeps … in place") adds to WHY THIS HELPS THE GOAL:
  "Underneath, they protect …, and change succeeds here when what they protect is provided another way: …"
  With no one thing protected: "Each part of it protects something of its own, so each part has to be met where it
  forms, with what it protects provided another way there."
- The PDF report and the project leader's Taking Action pick both up (they read the same page).

The story is built on a timer, after Taking Action, so `gsmTensApply()` runs from both ends (end of the story and
end of `gsmTAPass`) and is idempotent (`.tatens`, `.tawyten`).

## Effect

| | Taking Action |
|---|---|
| fuel_break_20 | new row: the present order of control, PARTLY; hold card names it |
| wb_1120 (his 11-20) | new row: each part protects its own (what is right; who each person will be; how the work is done), PARTLY; hold card says each part is met where it forms |
| wb_big | new row: legitimacy, PARTLY, "Nothing proposed yet says how the order people rely on is kept while the change goes in"; hold card names it |
| broadview (place) | new WHAT HOLDS IT row: home as people know it, PARTLY (no hold card on this workbook) |
| wb_clinic, fuel_break_skew | unchanged: their story is the older reading and names nothing protected |
| Landscape Analysis, every workbook | unchanged |

Checks: proofread (7 workbooks + --lead) ALL CLEAN; vague_titles ALL PASS; matrix (6 workbooks) no page errors, no
injection; leader walk shows the row and the card line.

Not done: THE CHEAPEST FIRST MOVE does not repeat it (said once in THE TEST, once on the card). The older story
(clinic, skew) has no protected thing, so nothing to carry over.

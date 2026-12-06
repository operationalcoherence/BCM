# v384 (6 Dec 2026): Part A of the 6 Dec kickoff

- A1 wording. A time ("last year", "next spring", "this winter", anything GSM_TIME matches) never becomes a theme:
  dropped where the term index is built (gsmFS idx, `h()` filter), so no split, title or finding is built on it in any
  workbook. fuel_break_20 and skew lose "The last year is read two ways" and "more resistance toward the last year".
  Raw findings: `ho()` counts what `uo()` shows (single words that are not things are filtered), so one shown item
  takes "is". WHAT TO WATCH FOR: a second "A note here …" reads "Another note here …".
- A2 tests/tour.py points at YOUR LANDSCAPE, ONE QUESTION AT A TIME (THE LAY OF THE LAND was retired) and passes on
  fuel_break_20: 15 stops, pause, resume, Back/Next, Escape, full screen, no errors.
- A4 never lose work: up to 3 earlier copies in `groundsmith-web-v1-bak` (a copy when the workbook opens if the newest
  is 5+ minutes old or it changed, every minute after that at 5-minute spacing, on leaving the page, and always just
  before Open or Restore replaces it). "Restore an earlier copy" sits beside Open workbook (shown only when an earlier
  copy differs from now); it lists each copy (age, notes, goal) and uses the Open dialog's replace-confirm, titled
  "Restore this copy?". Off in a live project and the lead's reading copy (gsmJoin / gsmRead). 200-note workbook:
  about 100 KB for the copies. Test: tests/backup.py (all PASS).
- A5 map downloads on a phone. 2D (gsmDlFrame) and 3D (tools/relief/relief.js, rebuilt to gsm-relief.js with
  three@0.187.0; the old source reproduced the live file byte for byte first): the mark goes on two centered lines
  when it doesn't fit (3D: in its own strip above the model), never cut. The 3D picture is titled by its section
  (hidden headings skipped, so never THE LAY OF THE LAND; the fold's "figure" summary dropped), a long title shrinks
  to fit, and the model is cropped to its ink plus labels. Test: tests/dlshot.py WORKBOOK WIDTH OUT (wb_1120 and
  Broadview at 390 and 1280: titles right, no errors).

Checks: proofread 7 + --lead ALL CLEAN; vague_titles ALL PASS; matrix no errors, no injection; leadwalk no errors.
dump2 2,4 diffs only where "last year" was, plus one new WHAT TO WATCH FOR line each on fuel_break_20 and skew.
Open: fuel_break_20's new watch line "Two groups read the same thing two ways, as in Furious about the thinning near
the houses." loses its quote marks somewhere after gsmTAShort (gsmTAQ returns them quoted); not found yet.

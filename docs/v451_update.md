# v451 (14 Dec 2026)

His ask (16:31): "pdf section 2 and f8 finish".

## PDF section 2
WHY IT BEHAVES THIS WAY left the page in v450. The PDF now matches: section 2 is "The seven questions, in full", each
row's "The full story" fold (what now says why the situation behaves as it does). Rows with no fold stay silent; no
section when no row has one. The Summary page is unchanged. The story in greater detail still follows section 2.
tests/v451pdf.py: wb_1120, wb_clinic, fuel_break_20, Broadview, wb_empty all pass.

## F8 finish
- File route (his question 3, open since 26 Nov; decided in the build, reversible): Respondents → "Add a saved
  workbook". The lead picks a file a respondent gave them (the format Save and Save as a file make), confirms name and
  voice. It stays on the lead's device only: never sent to the project or Google, so no rule change and nothing to
  publish. It counts in Respondents, Project at a glance and everyone together; no Remind, never "working now"; its
  page says "added from a file, on this device only" and offers Remove (the file itself untouched). Deleting the
  project clears it. Not on the sample project. tests/f8file.py passes at 1000 and 390.
- privacy.py and privacy_lead.py expected the old notice 2026-11-29.1; now 2026-12-04.2 (the current one). Both pass.
- Whole F8 suite re-run: f8lead, f8join, f8dash, f8read, f8cmp, f8admin, privacy, privacy_lead, v365, v365join,
  v366, v366lead, v367admin, v437admin, v449lead at 1280 and 390: clean.

Still his: the lawyer's read, App Check in the Firebase console, the long-term owner account, a test with one real team.

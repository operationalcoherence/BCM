# v468 (16 Dec 2026, HELD): counting workbooks started, finished, and exported

STATUS: HELD on branch v468-counts, built on v465 (main), separate from the held report (v466-report, v466 and v467).

Gregory, 16 Dec: "can you make this change?", of an anonymous count of workbooks started, finished, and exported, with the privacy
notice updated to match. This reverses the 26 Nov call (no solo counter, because an open counter can be filled with junk).

- tally/{yyyy-mm-dd} (UTC): started, finished, exported. Each workbook adds one to each, once, remembered on the device.
  Started: something is written. Finished: 7 of 7. Exported: its first PDF. Save workbook is not an export.
- One plain request. No sign-in, no Firebase script, no identifier, no content.
- Not counted: before the solo notice is agreed; respondents and project readings; combined workbooks; other websites; automated
  browsers; any browser the admin has signed in on from v468 on. Workbooks begun earlier count when next opened.
- Admin page: WORKBOOKS PEOPLE KEEP ON THEIR OWN DEVICES: totals, last 7 days, last 30 days.
- Solo notice: "Nothing is sent to Operational Coherence or anyone else" came out; "BCM counts workbooks, not people." went in.
  Version 2026-12-16.1: solo users are asked again, nobody else. For the lawyer with the rest.

## To put it live, in this order
1. His yes to the notice wording.
2. Publish firebase/firestore.rules in the Firebase console (he does this, or says to).
3. Merge to main.
Until the rules are published, counts are refused quietly and tried again later.

## Limits
- Anyone can send false counts: rules allow only +1 at a time. Junk also uses the free daily writes that live projects need.
- App Check, if enforced on Firestore, would refuse these requests: the count would then have to go through the Firebase script.
- Clearing the browser, or opening the same file on another device, counts again.

Tests: tests/v468tally.py (in tools/checks.sh); firebase/rules.test.mjs.

# v468 (16 Dec 2026): counting workbooks started, finished, and exported

STATUS: SHIPPED to main 16 Dec 2026, after his yes (11:39). Rules published 11:39. The report (v466-report, v466 and v467) is still held.

Gregory, 16 Dec: "can you make this change?", of an anonymous count of workbooks started, finished, and exported, with the privacy
notice updated to match. This reverses the 26 Nov call (no solo counter, because an open counter can be filled with junk).

- tally/{yyyy-mm-dd} (UTC): started, finished, exported. Each workbook adds one to each, once, remembered on the device.
  Started: something is written. Finished: 7 of 7. Exported: its first PDF. Save workbook is not an export.
- One plain request. No sign-in, no Firebase script, no identifier, no content.
- Not counted: before the solo notice is agreed; respondents and project readings; combined workbooks; other websites; automated
  browsers; any browser the admin has signed in on from v468 on. Workbooks begun earlier count when next opened.
- Admin page: WORKBOOKS PEOPLE KEEP ON THEIR OWN DEVICES: totals, last 7 days, last 30 days.
- Solo notice: "Nothing is sent to Operational Coherence or anyone else" came out; "What BCM receives." went in.
  Version 2026-12-16.1: solo users are asked again, nobody else. For the lawyer with the rest.

## Share my landscape only (his yes, 10:46, to the plan and the wording)
He turned down the first wording ("This isn't true, or I wish it wasn't. My goal is to collect bare landscape maps").
- The sharing notice offers Share my landscape, Share my whole workbook, and Not now, always in view. Change what I share, in the
  sharing box, replaces the copy already shared. Anyone sharing before v468 carries on with the whole workbook, not asked again.
- gsmLand(w), built from a list of what may go: each note with an emotion (question, place, emotion, what it rests on, voice number,
  how strongly it is put), which questions are answered, whether there is a goal, emotion changes and counts by day. No words, no
  outlines, place maps moved off their real location. See what is sent shows exactly that. fmt "bcm-landscape" in solo/{uid}; no
  further rule change.
- noteStrength (v335) moved to the top of the file, so the 3D landscape is the same picture as with the words (no pixel differs on 11-20).
- Admin: SHARED column; 3D, Save image, Save record, and the exports work. No story, since the story needs the words. What was not
  shared is blank in the exports, not 0; new column "shared".
- Admin place maps open on the landscape the notes make, with no Real land: the location is taken out, so that land was not theirs.
- Nothing is sent until a note has an emotion.

## To put it live, in this order
1. His yes to the notice wording.
2. Publish firebase/firestore.rules in the Firebase console (he does this, or says to).
3. Merge to main.
Until the rules are published, counts are refused quietly and tried again later.

## Limits
- Anyone can send false counts: rules allow only +1 at a time. Junk also uses the free daily writes that live projects need.
- App Check, if enforced on Firestore, would refuse these requests: the count would then have to go through the Firebase script.
- Clearing the browser, or opening the same file on another device, counts again.

Tests: tests/v468tally.py and tests/v468land.py (both in tools/checks.sh); firebase/rules.test.mjs.

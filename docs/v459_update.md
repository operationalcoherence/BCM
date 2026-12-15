# v459 (15 Dec 2026): share my workbook, from the solo version

STATUS: HELD on branch v459-solo-share, waiting for his yes on the wording. Rules published 15 Dec, 14:53.

Gregory, 15 Dec: he asked whether the admin page would show a tester's solo project if they consent. It could not: solo
workbooks never left the device. "Lets build that, just as we did with the lead a project capability."

## For the person working alone
- SHARE YOUR WORKBOOK, one row under HOW WILL YOU WORK? on Start Here, with one button. #bcmshare at the end of the page's
  address opens its notice directly (after the solo notice, if that is still to be read).
- Its own notice (privacy kind "share"): what is shared, who reads it, what for, where it is saved, control, other people's
  details, research, AI. Buttons: Share my workbook, Not now. The research box is separate and starts unticked.
- A bar at the top on every tab while sharing: last saved, Pause sharing, Stop sharing, the research box.
- Sent about every 30 seconds when changed, and when the page is hidden. Stop sharing deletes the shared copy and keeps theirs.
- Never sent: a different workbook from the one they chose (by wid), a workbook holding other people's answers, or anything
  while answering an invite or reading a project.
- Before Share my workbook is pressed, Firebase is not loaded and nothing is sent.

## For the admin (#bcmadmin)
- SHARED SOLO WORKBOOKS: name, started sharing, questions, notes, research yes/no, last change, Save as a file.
- Each also appears under BARE LANDSCAPES as "Solo workbook xxxxx", never by name, and follows the research box.
- Project counts leave solo workbooks out. PROJECTS now has a heading.
- If the new rules are not published, the rest of the page still works.

## Rules and privacy
- firebase/firestore.rules: solo/{uid}. Only its author writes, reads, or deletes it; the admin reads; nobody else. 17 new tests.
- Privacy version 2026-12-15.1. Solo users are asked again (their notice now mentions sharing). Respondents and leads are not.
  The full page gains SHARING YOUR OWN WORKBOOK. **Goes to the lawyer with the rest.**
- Every notice now opens at its top; long ones opened scrolled to the button.

- What it is for (his correction, 14:57): improving BCM and the next method, anonymously, for everyone who shares; published
  results, such as a paper, only where the research box is ticked, and then the emotions only.

## Limits
- Anyone can sign in anonymously and write one record, so junk is possible (the 26 Nov reason for no solo counter). App Check
  would close that.
- The admin cannot delete a shared workbook from the page; use the Firebase console if someone writes to ask.
- Someone who signs in with Google as a lead while sharing gets a second copy; Stop sharing says the first must be asked for.

Tests: tests/v459share.py (1100 and 390), in tools/checks.sh.

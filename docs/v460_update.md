# v460 (15 Dec 2026): what identifies someone is taken out before the admin gets it

STATUS: HELD on branch v460-deidentify, waiting for his yes on the wording.

Gregory, 15 Dec 16:12: "make sure all PII and DII is removed from the admin/research feature when i get it and thats clear in
the liability".

## The cleaning (window.gsmDeId, one function for both places)
- Runs on the sharer's device before a solo workbook is sent, and on the admin page on every workbook as it is read.
- Fields are copied from a list. Dropped: names, who did what, others' answers, the workbook id, figure settings, log text.
- Text: removed by default. A capitalized word inside a sentence goes unless it is on a short list (days, months, emotions, a
  few common acronyms). Also common given names in any case, people and places recorded in the workbook, titles with names,
  emails, phones, links, street addresses, numeric dates, coordinates, and long numbers. Each becomes ▮▮▮.
- Voices become Voice 1, Voice 2 (one numbering per project). "Mine" stays.
- Place maps: notes keep their positions relative to each other, moved off the real location. So the admin's 3D of a place map
  shows flat land, not the real terrain.

## Sharing
- No name is sent. The bar shows a workbook number, and See what is sent shows the exact words that leave the device.
- A copy shared under v459 is replaced by a cleaned one when its author reads the new notice.

## Admin page and exports
- Projects show as "Project xxxxxx"; his own also show their name, on screen only. Leads and respondents are not named.
- Every export uses numbers, and dates to the day. Stories are written from cleaned text.

## Notices
- Sharing notice: what is taken out first, what this can miss, and what happens if something gets through. Full privacy page:
  the same for research on projects. Version 2026-12-15.2 (sharers asked again; solo, respondents, and leads are not).
  **Goes to the lawyer with the rest.**

## The privacy notice and Begin on my own
- He saw nothing to agree to in an incognito window. The notice shows on opening until it is agreed, and incognito windows share that
  until all are closed. Now the ON MY OWN card says when it was agreed, with Read it, and the opening buttons ask if it was not.

## Limits
- Fixed rules cannot catch everything: an uncommon name in lowercase or opening a sentence, or a description only one person fits.
- Live projects still hold names and full text in the database, because their leads need them. The admin account can open
  them in the Firebase console, as the respondents' and leads' notices already say.

Tests: tests/v459share.py (planted names, addresses, contacts; page, files, and exports checked), in tools/checks.sh.

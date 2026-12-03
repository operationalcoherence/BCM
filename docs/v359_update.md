# v359: the three weak spots v358 left

v358 told the folded lists as stories but left three known weak spots. v359 fixes all three, for every workbook.

## 1. Single words naming findings
"The fire runs from…", "The crew and the break are conditions…", "The work and the houses sit on both sides…".

A single word now names a finding only when the user's own words use it for one thing (`gsmFsCompound`, called from
`gsmFsName`):
- **When one pairing carries the word, that pairing is the name.** "crew" is "the fire crew", "risk" is "the wildfire
  risk", "work" is "the mitigation work", "nurse" is "the school nurse", "center" is "the senior center".
- **When the goal uses the word, it is named as the goal names it.** "break" is "the shaded fuel break", "clinic" is
  "the Broad Street clinic".
- **When the word is split across different pairings, it names nothing**, and the sentence is said without a name.
- **Generic words never name anything on their own**: work, plan, change, people, process, situation, system, and
  similar.
- **A phrase that ends in a past-tense verb is a clause, not a name** ("residents signed").
- **Concrete words that users write the same way every time still name things**: lease, referrals, residents, houses,
  fire (in the fuel-break sample, "the fire" stands alone 19 times out of 26).

## 2. "Settle it with the people involved" repeated
In one WHAT STANDS OUT story, the FOR AND AGAINST advice is given once. A second FOR AND AGAINST finding ends with
"…so what it means is still open too."

## 3. Sentences starting with digits
A new house-style pass (`gsmTidy`) runs on everything the engine writes on Landscape Analysis and Taking Action, as it
is added to the page:
- A sentence never starts with digits. "19 notes remain unresolved" is now "Nineteen notes remain unresolved". Past 99
  it reads "In all, 114 notes…".
- No space is left before a full stop where a hidden note label used to sit. "reach six notes ." is now "reach six
  notes.".
- **The user's own words are never touched.** That covers anything in quotation marks and any sentence that matches
  their goal, answers, or notes.

The AT A GLANCE "Biggest gap" tile is now a full sentence: "Eight things you name as standing in the way have nothing
designed, redesigned, or reinforced for them yet, among them the stable lease." It has no cut-off quote and no "Tap to
see them…".

The gloss and tidy pass on the page now runs at most every 250 ms, rather than 250 ms after the last change. A page
that kept changing (the 3D landscape loading) used to put it off.

## Checks
- tests/v359.py (new; includes tests/wb_digits.json, a clinic copy whose notes start with digits, which must stay as
  written): ALL PASS on all 12 workbooks plus digits and the real 11-20.
- v358 ALL PASS (12 workbooks plus real 11-20), v357 ALL PASS, v356 23/23, v355 8/8, vague_titles, navback, switch, and
  f8dash: pass. matrix on 8 workbooks: no errors, xss clean, same timings.
- Patch: tools/patches/v359.diff.

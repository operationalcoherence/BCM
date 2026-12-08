# v405: F1 S5 step 1, conditions read once (off)
- gsmFind.conditions: built once per workbook from what resistant notes are about (stated, user's own words, 2+ notes, 2+ people when people are on), what holds the situation (placed; each theme keeps its notes), loops between groups, and what the story says the system protects (inferred). Never people (group words dropped, e.g. "hospital board"), never a cut piece or a time phrase.
- gsmTACond reads it: the condition most of a card's notes are about (2+ notes), else no line. Still off behind window.GSM_COND.
- Patch: tools/patches/v405.py. Label v405 (v404 had shipped with the v403 label).
- Checks: wordnet same on six; proofread 7 + lead ALL CLEAN; vague_titles ALL PASS; matrix ok; answerkey 1/150; leadwalk clean (args: leadwalk.py ../gsm-preview.js 1280 /tmp/lw).
- Known: the story's tension is put after the cards are built, so "protects" never reaches a card yet; coverage is thin (0 to 6 cards per workbook).

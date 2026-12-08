# v400 — F1 S3 step 2 (8 Dec 2026)
- Taking Action reads split readings from gsmFind.splits (rows now keep the split key and ids as made). Polling and window.gsmSplit stay only as a fallback for when Taking Action draws before Landscape Analysis.
- gsmTensApply reads the tension from gsmFind.tension and finds #gsm itself; window.gsmTension's DOM node is no longer read.
- gsmFind.lastMile keeps the goal point (at); THE TEST, the bare-landscape intro, and the goal tap read gsmFindLM() instead of recomputing gsmLastMile.
- gsmFindVer also hashes the place location, place goal, and drawn areas, so a place change rebuilds the record.
- Probe: emptying the record's splits changes wb_1120 and wb_big text, so the record path is live.
- Checks: wordnet same on six; proofread 7 + lead ALL CLEAN; vague_titles ALL PASS; matrix no page errors; answerkey 0/2, 1/150; leadwalk no errors.
- Next: S3 step 3 (sweep the remaining Taking Action text read-backs; delete fallbacks).

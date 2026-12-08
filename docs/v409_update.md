# v409 — scope sweep after F1 (no change to what the pages say)

- Swept every separate scope (terrain, clusters, PDF/leader, gsm-relief.js) for names called from outside the code that defines them, with ESLint no-undef over gsm-readable.js and gsm-relief.js.
- One real break: the way text (THE WAY THROUGH IT, WHAT IT WILL TAKE / WHAT TO WATCH FOR) read GSM_NUMW from another scope. It threw when a way climbs bare rock 3+ times or passes 2+ stretches of low ground. Now window.GSM_NUMW.
- One harmless slip: a stray ";" leaked mcsn as a global. Fixed.
- Runtime proof: every catch block instrumented on a test copy; tabs 1–4, every card map, the PDF gather and the leader pages on the six workbooks: 0 errors caught, 0 warnings, no ReferenceError.
- Checks: wordnet same on six; proofread 7 + --lead ALL CLEAN; vague_titles ALL PASS; matrix ok; answerkey 1/150; leadwalk clean; terrcards: no data-fail, canvas on every card (six).
- Patch: tools/patches/v409.py.

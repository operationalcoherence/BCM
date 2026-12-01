# v354 — Back button, buttons, a description for each way

Gregory, 1 Dec 2026: "is it possible to have the web browser back button move back a page in BCM" / "Both" /
"Turn the image text into buttons" / "The text ... should be reflective of which strategy I select. Each strategy
... should get its own description, that includes an 'Ideal Outcome' conclusion."

1. **Browser Back and Forward.** Move through the tabs, the Mapping Context questions, the Mapping Landscape steps
   and the leader's dashboard views (At a glance, Respondents, one respondent). Back also closes any full screen and
   steps back through a walk, then ends it. Back from the first page leaves BCM as before. Back out of a project's
   reading copy returns to the leader's view it came from (same route as the leader's menu). The address never changes.
   `window.gsmNav` in gsm-readable.js; walk hooks in relief.js (`navWalk`).
2. **Buttons.** "Why this action, in full" and "Evidence" are pill buttons (+/−), side by side when closed.
3. **Each way has its own description.** Choosing a way above a card's map rewrites the card's top text: a header
   (Way A, with an All ways button), FIRST MOVE on that way, WHY THIS HELPS THE GOAL (the card's), THE WAY (what it
   follows and what it meets), WHAT IT WILL TAKE (its numbers, its effort against the other ways, bare rock),
   what to watch for on it, and IDEAL OUTCOME. "All ways" shows THE WAYS as buttons with the comparison that sat
   under Evidence. A card with one way shows its way under the card's own first move. The strategy/program reason
   (with its switch) moves up from "in full". Way A on a strategy is named "the way the landscape points" in the bar.

Patch: tools/patches/v354.py. Tests: tests/navback.py, tests/waystrip.py; walk.py (wb_big), switch.py, tour_an.py,
vague_titles.py, matrix.py on clinic/hostile/broadview_spatial/big/empty/one/legacy — no errors. The leader's
Back-out-of-the-reading-copy can't be checked in the harness (its fake sign-in doesn't survive a reload; the
leader's own menu lands the same way there).

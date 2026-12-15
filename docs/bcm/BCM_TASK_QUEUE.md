# BCM_TASK_QUEUE.md
Rev 49 · 2026-12-14 (v451) · Source: 11-17 review, then the 11-18 review plan · ✔ = shipped (version)

Categories: BUG · UI · VIZ · ENG · CONTENT · NARR · ARCH · RES · FUT
Page keys: GLB (all) · MAP (Mapping Landscape) · PA (Pattern Analysis) · PAR (In Parallel) · PS (Pattern Synthesis) · TA (Taking Action)
Source: repo operationalcoherence/BCM (attached 2026-11-17).

## Added 12-12 21:57 · UI/F8: leader view gets the seven questions (his ask: "Add 1 to the task queue")
- ✔v449 Project at a glance (the leader's opening screen) gets THE SEVEN QUESTIONS, ANSWERED, with v446's meaning lines and full-story folds, and the v445 cuts, so the leader reads the project the way a solo user reads a workbook. About a session. Check with leadwalk.py and proofread.py --lead.
- ✔v445 cut audit on Landscape Analysis (solo and the leader's project copy). ✔v446 meaning lines and full-story folds in the seven rows. ✔v450 WHY IT BEHAVES THIS WAY off the page (his yes 12-14 14:37), kept hidden as data; TWO WAYS OF RUNNING asked under Q.6. ✔v451 PDF section 2 is now "The seven questions, in full" (the rows' full stories), not WHY IT BEHAVES THIS WAY (his "pdf section 2", 12-14 16:31).

## Added 12-15 · TA: Taking Action follows the engine (claude/kickoff_2026-12-15_TA_full_engine.md in the project)
- ✔v452 Part 1, the engine's unused readings on the cards. ✔v453 (his yes 12-15 08:49) TWO WAYS OF RUNNING answered: the cards follow the answer (gsmModeWays, gsmTAMode). Part 2, order agreed 12-15 08:55:
  1. ✔v454 goal check + coverage (his yes 12-15 09:57). 2. Order + chapter per card. 3. Who carries it + who backs it.
  4. What a card sets off (with it: the walk and forecast follow the TWO WAYS answer). 5. Source strength. Then F4.

## Added 12-14 16:31 · F8 finish (his ask)
- ✔v451 file route, device-only (tests/f8file.py); stale privacy tests now expect notice 2026-12-04.2; whole F8 suite re-run clean at desktop and phone width.
- Still open, his: lawyer's read; App Check in the Firebase console; the long-term owner account; a test with one real team.

## Added 12-06 11:32 · LIGHT BUILDS before Tuesday (his ask: "group together all the low-token intensive builds")
Plan and order: claude/kickoff_2026-12-07_light_builds.md in the Claude project. Done today: ✔v384 Part A (time phrases, tour.py, earlier copies, phone map downloads); ✔v385 the last mile (goal in the hinterlands) and change the conditions, not the people (Maturana & Poerksen, 2011; epistemology amendment 1). ✔v386 W: his 13:35/13:40 wording (qualified for the both-sides rule; Poerksen, 2004 cited and referenced; Start Here box replaced). ✔v387 L1–L6, L8, L9 (L7 built, off, moved to F1). ✔v388 Start Here box in his 14:26 wording. ✔v389 qualification back in the box (14:31).
- [x] L1 Quote marks lost on one WHAT TO WATCH FOR line (fuel_break_20 "as in Furious about …")
- [x] L2 THE CHEAPEST FIRST MOVE names the tension (v382 open)
- [x] L3 WHO PUSHES BACK names the aggressor, not the reporter (light slice of item 2)
- [x] L4 The last mile on place maps (only when the goal has a place)
- [x] L5 Emotion colors safe for color blindness: check only (item 15); a change to the look goes to him first
- [x] L6 Weigh by person and source what still counts notes: WHAT IT RESTS ON hearsay count, WATCH FOR picks
- [x] L7 Each course of action says which condition it changes (amendment 1) — built in v387, left off; moved to F1 (Conditions, read once), his call 12-06 14:26
- [x] L8 Catch contradictions between cards: the wb_1120 strategy/program pair on the same notes (say both, what each costs; never merge)
- [x] L9 Housekeeping: place-map story re-check, wordnet copies, answer-key score script run after each change (item 12)

## Added 12-04 22:09 · ARCH/ENG: the foundation track, four big changes (his yes, 12-04 22:09)
Most of the 12-04 under-the-hood items are parts of these; each is listed under the one it belongs to. Order: F1, then F2, then F3, then F4, each standing on the one before. Each is several days, not an evening. Build tomorrow's LOOKING AHEAD so it can later read from F3 instead of being thrown away.

**Estimates (Claude, 12-04 22:11; about 3 to 4 weeks of steady work in all):**
- F1: 4 to 6 days. ~40,000-line engine; move one page at a time, wording safety net first, so nothing breaks.
- F2: 4 to 6 days. Grouping the same thing said in different words is the hard part; test on several kinds of workbooks, not only wildfire.
- F3: 3 to 5 days. Core is quick; most of the time is checking its rules against the paper and that forecasts read sensibly on real workbooks. Gregory reviews the rules.
- F4: 2 to 3 days to build; useful only once people act and re-map, so its value arrives over weeks of use.
- What can stretch it: his review time at each change; surprises in the old code (say so at once when one changes the estimate).
- Option for value sooner: a light F3 on today's engine in about 2 days, rebuilt on F1 and F2 later. Not decided.

**F1. One shared set of findings behind every page.** **Core build starts Tuesday 8 Dec 2026** (his call, 6 Dec 09:57). Open F1 items to fold in: keep results steady (11), let confidence choose the words (6); done: proofreading pass (v374), two pages agree (v381), wording safety net (v369). The engine works out findings once, as structured data; every page reads them (Landscape Analysis, Taking Action, the PDF report, the project leader, admin). Ends the late text-rewriting pass (gsmStoryText turned "Start with N34" into "one note"). Pages agree by design; proofreading and steady results become easy.
- ✔v391 S0 map (claude/F1_map_2026-12-08.md) and S1 the record, window.gsmFind (docs/v391_update.md).
- ✔v392 S2 part 1: systems, structure, splits, and tension in gsmFind as data, no late pickup (docs/v392_update.md). Open: the gsmFs* stories still read WHAT STANDS OUT and the other sections from page HTML, because those rows exist only as HTML (16+ row kinds in the page builder). Moving them is about 3 to 4 sessions; re-plan with him (8 Dec).
- ✔v393 S2b step 1: WHAT STANDS OUT part 1 (conditions, FOR AND AGAINST x3, CROSSES, RUNS TOGETHER, AT THE CENTER) read from gsmFind.stands, mean words captured (docs/v393_update.md). Next: step 2, the other 8 kinds, then drop the HTML fallback (plan: claude/F1_S2b_plan.md).
- ✔v394 S2b step 2: WHAT STANDS OUT fully read from gsmFind.stands (all builder kinds incl. default), HTML fallback deleted, row follows the leave-one-out trim (docs/v394_update.md). Next: step 3, WHAT IT RESTS ON + WHAT YOU LINKED
- ✔v395 S2b step 3: WHAT IT RESTS ON + WHAT YOU LINKED read from new gsmFind.rests / .linked rows made at the builder; page-text parsing deleted, no output change (docs/v395_update.md). Next: step 4, IN THE WORDS, IN YOUR ANSWERS, WHERE THESE MEET
- ✔v396 fix: WHAT IT RESTS ON voices sentence says "School board", not "Other: school board" (docs/v396_update.md)
- ✔v397 F1 S2b step 4: IN THE WORDS, WHERE THESE MEET, IN YOUR ANSWERS read gsmFind (docs/v397_update.md)
- ✔v398 F1 S2b step 5: WHERE THE CARDS MEET, MORE INFORMATION NEEDED read gsmFind; S2 done (docs/v398_update.md)
- ✔v399 F1 S3 step 1: card note ids, test and way text onto gsmFind.cards; gsmTAIds reads the row (docs/v399_update.md)
- ✔v400 F1 S3 step 2: split readings, tension, and last mile read from gsmFind; polling kept as fallback (docs/v400_update.md)
- ✔v401 F1 S3 step 3: split polling gone, card rows carry mode, the rest of the card text read-backs onto the rows; S3 done
- ✔v402 F1 S4 step 1: the story into gsmFind.story; PDF and admin read it (docs/v402_update.md)
- ✔v403 F1 S4 step 2: the PDF reads AT A GLANCE, the bare landscape, WHY IT BEHAVES, THE TEST, and the one-story fold from gsmFind (docs/v403_update.md)
- ✔v404 F1 S4 step 3: PDF card fields from gsmFind.cards rows. Leader copy: no change needed (it embeds the page, reads no findings as text); leadwalk clean. S4 done
- ✔v405 F1 S5 step 1: gsmFind.conditions read once (about, holds, loops, protects; never people); card line reads it; still off (GSM_COND) until Gregory approves the line (docs/v405_update.md)
- ✔v406 F1 S5 step 2: tension reaches the conditions (rebuild + redraw); shared-subject conditions from each card's resistant notes; one-emotion count; approved line on, holds/loop/protects lines wait for his look (docs/v406_update.md)
- ✔v407 F1 S5: holds/loop/protects condition lines on (his yes 12-08 10:31); protects line without the second colon (docs/v407_update.md)
- ✔v409 scope sweep (GSM_NUMW out of scope fixed; 0 caught errors on the six)
- ✔v410 F1 S6 keep results steady (ties broken by text then id everywhere)
- ✔v411 S6 leftovers: program cards' edge note steady under reorders; no phrase ends on a stray verb; Unused support quotes acceptance; wordnet lists card headings; vague_titles catches verb endings
- ✔v412 F1 S7 let confidence choose the words (gsmSayG: inferred says "may"; "suggests" only in the opening note). **F1 done.**
- ✔v408 fix: card terrain maps failed since v401 (gsmFcRow out of scope) and fell back to the old line chart; back on; tests/terrcards.py (docs/v408_update.md)
- Belongs here: proofreading pass · make the two pages agree · keep results steady (11) · let confidence choose the words (6) · wording safety net.
- **Conditions, read once (L7 moves here; his yes 12-06 14:26).** What a deeper version would do: read the conditions once for the whole workbook, from what the resistant notes are about, what the story says the system protects, and the loops between groups. Then each card would say which of those it changes. That's the F1 work you're starting Tuesday (one shared set of findings behind every page), so I'd leave L7 switched off and build it there properly, rather than patch the word-matching version now. (v387's gsmTACond stays off behind window.GSM_COND.)

**F2. A model of who feels what about what.** People and groups × the things they talk about (same thing in different words counted as one) × the emotion each holds toward each thing. Findings become about people and what they care about, not notes linked by shared words.
- **Started 8 Dec 14:09** (his call; F3 after). Plan: S1 table, S2 counting by people and source, S3 aimed at people vs the idea, S4 bridges / thin voices / one-person support, S5 contradictions (rules only).
- ✔v413 S1: gsmFind.who, the table of who feels what about what; condition is the key; no page change (docs/v413_update.md)
- ✔v414 S2: conditions weighed by people and source; card condition line says one person's or N people's (docs/v414_update.md)
- ✔v415 S3: aimed at people, the condition is the relationship; cards' first move works on it, never on the people (docs/v415_update.md)
- ✔v416 S4: bridges, thin or missing voices (MORE INFORMATION NEEDED), support resting on one person flagged (docs/v416_update.md)
- ✔v417 S5: contradictions between cards on the same condition caught and said on both (docs/v417_update.md)
- Belongs here: count people, not notes · trust firsthand notes more · recognize the same thing said in different words · tell apart what an emotion is aimed at (2) · strength (1) · certainty in the words (9) · who is missing or thin (4) · find the bridges (7) · support resting on one person (8) · only state findings that hold up (leave one person out) · what stays the same across chapters · merge cards that rest on the same notes · catch contradictions between cards.

**F3. A simulator built from his paper (Vigneaux, 2026).** The landscape moves by the paper's rules: most change passes through indifference; distant moves (distrust to acceptance and back) take more energy; acceptance decays without care; neighbors spread to each other. The engine runs the future: do nothing, do card A, do A then B. BCM goes from describing the situation to forecasting it, the decision-support system the paper describes. Rules must stay consistent with the paper; no water imagery in anything it draws.
- ✔v418 S1: gsmSim, pure and deterministic, the rules sheet's numbers in one table; Now, If nothing changes, and each card, steps 0 to 12; no page change (docs/v418_update.md). Hinder-side notes go to indifference, never defiance (his call 12-08 17:51). Open for his look: acceptance slipping everywhere in If nothing changes.
- ✔v420 the page's version label had stayed at v410 since v410; now v420. Bump it every version (docs/v420_update.md).
- ✔v422 S2a (his call 12-08 18:57: the forecast goes on Taking Action with the card walk, not on Landscape Analysis): the relief module gets repaint() (new heights and colors in place, no remount; his yes to edit tools/relief/relief.js for this), and on a card that changes a condition, each walk stop advances that card's forecast one step: only the notes resting on its condition move, the ground shifts under them, and the walk and camera carry on. One line on the card says so. - ✔v423 (his asks 12-08 20:14 and 21:04): the change shows and the page stays live. The ground eases into its new shape over about 0.7 s; where it changed is lit with a thin white line around it while the rest dims, then fades. The ground is painted again only where it changed, a few tiles a frame, spreading out from the notes that moved. A walk's forecast keeps the landscape's own scale (heights are not rescaled when notes move).
- ✔v424 S2b: the walk console: map full screen and fixed, one strip with the stops, a short story, and LOOKING AHEAD as the landscape's disposition to change
- ✔v425 the walk with the paper's interventions: a story to bring at each stop (START FROM, BRIDGE, ASK, LEAVE OUT), LOOKING AHEAD in named moments, Play
- ✔v426 Play shows it is running (a bar fills while it waits; 5 to 14 seconds)
- ✔v427 a calmer walk: one sentence per stop, the card's blocks left on the card, fewer buttons
- ✔v428 one slider runs the walk, every stop and each LOOKING AHEAD moment
- ✔v429 the walk opens on START with the landscape as it is now; only LOOKING AHEAD repaints; note stops show the note's words
- ✔v430 the stories tell the positive disposition already in place (acceptance on the side that helps), in the nearest chapter
- ✔v431 THE STORY BEING TOLD HERE at START and each stop; THE STORY TO TELL HERE in two columns
- ✔v432 no stop repeats an earlier stop's told text; the strip keeps one height for the walk, so the map no longer jumps (docs/v432_update.md)
- Belongs here: IF NOTHING CHANGES · TIPPING POINT · WHAT THIS OPENS / order cards by what they unlock · neighbors (3) · test each card before showing it (10) · HOW YOU'LL KNOW.

**F4. Learning from each re-map.** Compare what F3 predicted with what moved between saves, and adjust its rules for that workbook. With consent, the same data across projects supports the follow-up paper (admin capture).
- Belongs here: read change between saves (5) · SINCE YOU ACTED.

## Added 12-05 · open from v369
- [x] ✔v372 (docs/v372_update.md) LOOKING AHEAD in the PDF report and the project leader's Taking Action. The PDF carries TIPPING POINT, TIME CHECK, and LOOKING AHEAD row by row. The leader's Taking Action already ran the look-ahead (same code); its wording now says "the project's next re-map".
- [x] ✔v373 (docs/v373_update.md) Leader Taking Action copy, seen in the v372 leader walk (fuel_break_20 sample): FIRST MOVE says "in your notes" (should be "the"); WHERE THE READING SPLITS names "Other: school board" with its "Other:" prefix; "The work keeps are read two ways" is a fragment.
- [x] ✔v374 Seen in the v373 leader walk: the ridge line on Taking Action (PARTLY …) says "around bus routes and work keeps"; "work keeps" is a fragment there too.

## Added 12-04 22:02 · ENG/TA/PA/GLB: make Taking Action and Landscape Analysis stronger (NEXT, starting 12-05)
His call 12-04 21:57: "Lets wait until tomorrow to deploy." Full plan and code notes: claude/handoff_2026-12-04_2200_lookahead_mockup.md in the Claude project.

✔v369 (docs/v369_update.md) **First: LOOKING AHEAD on every Taking Action card** (mockup approved 12-04 21:56, "All of it is worth keeping"; mockups/ta_lookahead_mockup.png). FIRST MOVE names its starting note in the user's words; TIPPING POINT under WHAT IT WILL TAKE; TIME CHECK in WHAT TO WATCH FOR (only when the goal states a time); a visible LOOKING AHEAD block with four stories: WHO PUSHES BACK, IF NOTHING CHANGES, WHAT THIS OPENS, HOW YOU'LL KNOW. Each part stays off when the workbook can't support it. Fix in the same version (seen on fuel_break_20): the sys card's FIRST MOVE says "one note"; the second strategy repeats its watch-for line; "Build on what already helps…" is a vague title; "The crew members is read" (agreement).

**Also with tomorrow's version (his yes, 12-04 22:05):**
- [x] ✔v369 A wording safety net: save every page's text for six test workbooks (fuel_break_20, a solo line map, the clinic, a place map, both maps, 200 notes) and flag anything that changes after each build. Run it before every push.
- [x] ✔v369 Check that combining workbooks removes identical answers: in fuel_break_20 each Q.1 to Q.7 answer is the same sentence 5 or 6 times. Find out whether the sample was built that way or the combine step repeats them; fix if it's the combine step.
- [x] ✔v369 README: replace the /gsmlive link with www.operationalcoherence.com/bcm and the old "Wildfire Design Industry" project name with "Bear Canyon Method".

**Then, under the hood (his list, 12-04 22:02). Claude's order: proofreading pass and counting people first, then leaving one person out.**

Both pages
- [x] ✔v374 (docs/v374_update.md) A proofreading pass before anything shows: repeated sentences, "is" versus "are", vague titles, leftover fragments, in every workbook.

Taking Action
- [x] ✔v377 (docs/v377_update.md) Count people, not notes: one person with ten notes must not outweigh five people with two each; weigh costs, splits, and first moves by person. Still by notes: the cards' WHAT TO WATCH FOR picks.
- [x] ✔v382 (docs/v382_update.md) Trust firsthand notes more: notes resting on hearsay or an assumption count for less (114 of 200 in the fuel-break sample). Told or assumed weighs half; CHECK FIRST on a card that leans on them more than the workbook does.
- [x] DROPPED 12-06 (his call: strategies and programs are never merged; same-kind merging measured near-useless). Replaced by removing the wrong WHERE THE CARDS MEET warning and showing a repeated card once (claude/kickoff_2026-12-06_cards_order.md). Was: The engine merges cards itself when they rest on the same notes, instead of asking the user to "decide them together" (WHERE THE CARDS MEET).
- [x] v383 12-06: Order cards by what they unlock: the card that makes the others cheaper comes first (gsmTAOrder; within each list of one kind; no change on the samples, where every WHAT THIS OPENS already runs strategy to program in order). Also in v383: WHERE THE CARDS MEET chained warning and same-notes line removed; a repeated card shows once (gsmTAOnce).
- [x] ✔v417 Catch contradictions between cards: same condition, opposite directions (order clashes on one note, e.g. one presses the defiance first and another leaves it for last, not yet).

Landscape Analysis
- [x] Only state findings that hold up: rerun each finding with one person left out at a time; keep only what survives. (v378)
  - [x] WHAT STANDS OUT keeps the subjects that hold up, and says why when most fall away. (v379)
- [x] Recognize the same thing said in different words: tested 12-06, nothing shipped (his call 12-06: "fix slip, move on"). Workbook-only word pairs found no real matches on fuel_break_20; a free word list (Open English WordNet) gave +1 match and +2 wrong ones; "meaning" matches (13 of 48 in the answer key) need a language model. The stemmer fix in gsmClusters measured worse on the key (27/48 against 28/48; the match sits on a knife edge at 0.34), so it was dropped too. Findings: claude/same_words_findings_2026-12-06.md in the Claude project.
- [x] Find what stays the same across chapters (his 11-24 invariants direction). (v380: must appear in every chapter and hold with each person left out; otherwise the story says each part protects its own)
  - [x] The v378 not-rechecked list: line map lists, WHAT IT RESTS ON voices, force-percentage verdicts, AT A GLANCE. (v380)
- [x] Make the two pages agree: the tension a story names is the one Taking Action acts on, in the same words. (v381: THE TEST gets "What the system protects" in the story's words; the hold card names it)

More under the hood (his add, 12-04 22:03). Claude's ranking for value: 2, then 6, then 5.
- [ ] 1. Read how strongly something is said ("furious", "makes my blood boil" against "not sure about it"); strength sets how deep a note's emotion sits, sharpening costs and tipping points. Builds on gsmNoteStrength.
- [ ] 2. Tell apart what an emotion is aimed at: distrust of the people doing the work needs trust built; distrust of the idea needs it shown working (his paper makes this distinction). Read it from the note's words (agencies, crews, "they" versus the work itself) and pick the move to match.
- [ ] 3. Use who sits next to whom: emotions close together on the map tend to spread to each other, so neighbors tell IF NOTHING CHANGES which way the undecided are likely to drift.
- [x] ✔v416 4. Notice who is missing or thin: a group with few notes, or speaking on one side of the line only, gets findings stated more carefully; the same for a group the goal depends on that doesn't appear at all.
- [ ] 5. Read change between saves: compare earlier saves to show what is moving and how fast, the real test of whether an action worked.
- [x] ✔v412 6. Let confidence choose the words: an internal score per finding (people counted, firsthand notes, holding up with one person left out) decides "will", "likely", or "may".

More under the hood (his add, 12-04 22:07). Claude's pick: 4, then 1.
- [x] ✔v416 7. Find the bridges: people who hold acceptance and share words, places, or groups with those who resist; first moves go through them.
- [x] ✔v416 8. Spot support that rests on one person: count the people behind each piece of support; a program built on one respondent is flagged as a risk.
- [ ] 9. Read certainty in the words ("never", "period", "always", "will not"): the certainty his paper ties to the severe emotions sits deeper and costs more to move than the same emotion said with doubt.
- [ ] 10. Test each card before showing it: play the first move forward (shift the card's notes one step, mostly through indifference), re-read the landscape; a card that barely changes the hold is dropped or ranked lower.
- [x] 11. Keep results steady: small edits must not reshuffle cards or reword stories; stable tie-breaks everywhere, so change between saves can be read. **Done v410 (F1 S6), 8 Dec;** the last note swap closed in v411.

More (his add, 12-04 22:13: "Add all of them and ill select later"). Claude's pick: 12 and 16.
- [x] ✔v387 12. Score the engine against the answer key (tests/fuel_break_20_key.json; workbooks/fuel-break-test-answer-key.md): grade which notes it groups as the same thing after every change, so "does it read right" is a number. Makes F2 safer.
- [ ] 13. Do the heavy work in the background (a web worker), so big workbooks and F8 projects don't freeze the page.
- [x] ✔v384 14. Never lose work: a few quiet backup copies of each workbook in the browser, so a bad save or a crash can be undone.
- [x] ✔v387 (check only; any change to the look is his call) 15. Emotion colors safe for color blindness: check the five stay apart; adjust slightly if two blur, without changing the approved look.
- [ ] 16. Watch real people use it: three to five people on their own situations; shows what matters, and first evidence for the follow-up paper. (Not code.)

## Added 12-04 21:01 · CONTENT: 20-second landing video (bear-canyon-method landing page; not filmed)
For www.operationalcoherence.com/bear-canyon-method, with the settled value statement above WHAT YOU GET.
Full record (value statement, script, shot list): claude/bcm_value_statement_2026-12-04.md in the Claude project.
- Voice: Heart (Kokoro af_heart, speed 1.0); 21 s of voice, and 21 s is fine (his call).
- Script: "The Bear Canyon Method starts with a goal, seven questions, and key notes, each coded by voice, emotion, and source. / They become a landscape of the emotions around that goal. / Then it reads what holds the situation in place, what already moves toward the goal, and where it can shift, at what cost. / And where to start in the process of making change."
- Shots (agreed 12-04; something moving the whole time, no static slides):
  1. 0-5 s: goal step, questions, a note being coded; land on the LINE MAP of the 11-20 workbook (all its colored dots).
  2. 5-9 s: SPATIAL MAP of Broadview (tests/wb_broadview_spatial.json) dissolving into its 3D bare landscape, rotating slowly; from the north, ~30 deg, a little closer.
  3. 9-16 s: rotating 3D tour of Landscape Analysis on the 11-20 WORKBOOK (his pick), via BCM's own "Video of the tour" download, legend in frame.
  4. 16-21 s: push-in on the 11-20 3D to the starting place, cut to Taking Action; title in Questrial, short dip to white.
- Captions burnt in + .vtt. Film in the same cloud-browser session as the Start Here video, once he says the program is settled.

## Added 11-25 14:42 · CONTENT/UI: a video that previews the method, start to finish (Start Here; not started)
His ask: "somewhere on the f8 version of start here (or this version, too) I want a video that previews the method from start to finish."
- Where: Start Here, in the F8 version, and on the current Start Here too.
- What: one video that walks the method in order: Start Here, Mapping Context (Q.1 to Q.7), Mapping Landscape, Pattern Analysis (THE BARE LANDSCAPE, YOUR LANDSCAPE, the stories), Taking Action.
- Not decided: length, voice or captions only, a real workbook or a made-up one, and when (build it near the end, once the pages stop changing, or it goes stale).
- Wording rules apply on screen: "emotion", never "feeling" or "mood"; serial comma; never "sense-making"; no water imagery.

## NOW · the 3D visual (his call, 11-24 09:37: "lets work on the 3d visual some more - bring that up in the task queue")
His rule for this work (11-24 09:38, with five of his Bear Canyon photos): "Improve quality and realism only. Do not reinterpret or redesign."
In order:
1. ✔v253 Realism, first pass: light, rock, soil, grass, fine relief (docs/v253_update.md). ✔v254 the whole map reads as rock, not coral (his note 10:00; docs/v254_update.md). ✔v255 toward photorealism (his note 10:08; docs/v255_update.md). He judges by eye against his photos.
2. The rest of the 3D relief test below: ✔v258 label pile-ups (docs/v258_update.md), ✔v260 goal rings over a label (docs/v260_update.md), then strategies 4 to 8: ✔v261 strategy 5, ways laid on the ground (docs/v261_update.md). Claude's calls (11-24 15:05, his to redirect): 4 keeps the v254 cliff bands, drops drainage channels (water imagery), tries a crisper ridge crest only; 6 adds only a slight fade for far labels; 7 light distance haze and a smoother mesh; 8 (contour lines) dropped, too close to the Snowden-style drawings he rejected.
3. ✔v259 Entangled strategies on Taking Action maps (below): walk a way, step by step (docs/v259_update.md). ✔v261 strategy 5, routes laid on the ground.
4. ✔v265 Attribution on every full-screen view: lettered on the front face of the block, or on the base when the face is too low (docs/v265_update.md).
**"NOW · the 3D visual" is done.** His two calls closed 11-25 17:07: ✔v282 the color wash at 45% (his pick from 60, 45, and 30; docs/v282_update.md); the v255 lighting stays ("the lighting levels all look the same to me").

## Added 11-21 08:52 · VIZ: 3D relief test on Opus 5.5 at max effort
**The question (his, 11-21 09:09):** How do we make this terrain communicate constraint, flow, ridges, valleys, barriers, and pathways more convincingly while preserving readability of nodes and questions?

His idea: run only the code that builds the 3D relief (used on Pattern Analysis, Pattern Synthesis and the Taking Action card maps) on Opus 5.5 at max effort, to see whether it delivers a better result. He sets the effort; do not start until he does and says to begin.

**Scope:** tools/relief/relief.js and the ground builder in gsm-readable.js only.
**Baseline first:** v247 screenshots, same camera, on the 11-13 workbook, the 11-20 organizational-change workbook, Broadview, and the clinic test.
**Keep:** his approved look (60% emotion color over rock/grass/soil, rock faces, indifference ridge), no water imagery, no changes to the line map elsewhere.
**Fix, in order:**
1. Acceptance keeping its color on the hinder side (see 11-20 15:33 item).
2. ✔v258 Label pile-ups (N19/N37/N38; N4/N5/N7): labels find free ground around their own pin, with a leader line when moved.
3. ✔v260 Goal rings sitting over the N10 label: the rings count as taken ground when labels are placed (docs/v260_update.md).
4. More realism: better lighting (his addition, 11-21 08:52), then ground that reads more like real Bear Canyon. ✔v253, first pass, from his photos (11-24 09:38): strategies 1 (light), 2 (materials, by the existing slope rule), and 3 (fine detail) are in.
**Strategies to try (added 11-21 13:32, ranked; test one at a time on the branch):**
1. Real lighting: low-angle sun, soft shadows, sky/ground ambient light.
2. Slope-driven materials: rock on steep ground, soil/grass on flat, blended by slope angle.
3. Fine erosion-like detail through normal map or shading only; the real height data stays untouched.
4. ✔v263 Flow, ridges and barriers: crisper crest lines (docs/v263_update.md); cliff bands since v254; drainage channels dropped (water imagery).
5. ✔v261 Routes as ribbons or worn trails laid on the surface, with shading and occlusion (also helps the entangled-strategies item).
6. ✔v258/v260/v264 Label decluttering: priority, nudging apart, short leader lines (v258, v260), fade with distance (v264, docs/v264_update.md).
7. ✔v262 Depth cues: light distance haze (docs/v262_update.md). Finer mesh tried and dropped (no visible change; 2x too heavy for tour.py). Vertical exaggeration left as is.
8. ~~Optional toggle for contour lines.~~ Dropped 11-24 (Claude's call): contour drawings are what he rejected as too close to Snowden.
Claude's suggested combination to try first: 1, 2 and 4 together.
**Judge against the question above:** does the ground read as constraint, flow, ridges, valleys, barriers and pathways, with nodes and questions still readable?
**Process:** separate branch off the live preview; he judges by eye against the baselines and Bear Canyon imagery.

## ✔v253 Added 11-23 17:09 · VIZ: high-resolution detail on the 3D rock (resolution of the 3D landscape)
His words: "Enhance the exposed rock formations with high-resolution geological detail. Preserve the exact geometry, location, extent, and meaning of the existing rock areas. Add realistic bedrock texture, fractures, weathering patterns, stratification, roughness variation, ambient occlusion, and natural shadowing. Keep the terrain readable as part of the visualization. Do not change the colors, roads, nodes, or overall composition. Improve quality and realism only."
His rule for this item: "Improve quality and realism only. Do not reinterpret or redesign."

**Done in v253** (docs/v253_update.md): bedding, joints, lichen, streaks, a fine relief map, and horizon shading on line maps; heights and rock extent unchanged; Broadview pixel-identical.
**Scope:** tools/relief/relief.js (rock material and shading). Rock detail goes in through texture, normal, and shading only; the height data and where rock sits stay exactly as they are.
**Add:** bedrock texture, fractures, weathering patterns, stratification, roughness variation, ambient occlusion, and natural shadowing.
**Do not change:** rock geometry, location, extent, or meaning; colors; roads (routes); nodes; overall composition; readability of the terrain.
**Test:** v-current screenshots before and after, same camera, on the 11-13 and 11-20 workbooks; diff must show change only inside rock areas. Place maps have no bare rock, so check Broadview stays identical.
**Fits with:** the 3D relief test below (its strategies 2, slope-driven materials, and 3, fine detail through normal map or shading). Keep this item to rock only.

## ✔v259 Added 11-21 09:28 · VIZ: entangled strategies are unreadable (Taking Action "The way through it" map)
**Done in v259** (his ask 11-24 12:39; docs/v259_update.md): Claude's call was a step-through of one leg at a time with the rest dimmed, plus the way as an ordered strip of stops that can be tapped.
His words: "We also have to do something about making entangled strategies more readable. We've tried numbers and arrows; we will need something else so the user can make sense of it. Even if the designer finds it impossible to follow."

**What his screenshot shows (11-20 workbook, way A "through its notes"):** the route lines cross and overlap in the lower left and lower right, numbered stops (1-18) sit on top of note labels (N20, N23, N29, N37, N38, N10, N11), and the numbers alone do not tell the order or which way the route goes. Even the designer cannot follow it.
**Tried and not enough:** numbered stops, arrows.
**Need:** a different way to show an entangled route, so a reader can follow it without tracing lines. Options to evaluate (none chosen): reading the route one leg at a time (step through, others dimmed); a route as a list beside the map with each step tied to its place; color or line style per leg; separating routes that share ground; drawing the route as a strip (a profile of height along the path) instead of lines on the map.
**Keep:** maps visible; no change to routes, scoring or recommendations (the Taking Action review rules). Presentation only.
**Fits with:** the 3D relief test (pathways and barriers question) below; decide together whether the route reads on the ground or beside it.

## ✔v265 Added 11-23 12:20 · UI: attribution on every full-screen view (PA, PS, TA)
His words: add "The Bear Canyon Method by Operational Coherence" "in a spot that cannot be snipped by screenshots but does not interfere with using the tool," on Pattern Analysis and Pattern Synthesis in full screen mode, like in Taking Action. "I don't want people stealing the images without attribution."

**Where:** every full-screen view: the terrain stage (`.gterr .stage.full` and `:fullscreen`, Analysis and Synthesis), the Taking Action card full screen (`.coa.gtfs-on`), and check the other `.figfs` figures.
**How (to decide when built):** the line drawn inside the image itself (the WebGL/canvas frame), not only an HTML overlay, so any crop of the figure carries it; small, light, and placed where no note, label, goal, or button sits. Candidates: a faint repeated line along the edges of the frame, or one line across the ground's lower margin.
**Keep:** no blocking of notes, questions, or controls; no change to the line map's visuals beyond the attribution line ("its perfect"); works on place maps (Broadview) too.
**Note:** no screen mark can stop every crop; the goal is that the parts worth stealing can't be cut away from the name without losing the figure.

## The overarching question (his, 11-20 19:54)
> **What happens when BCM stops dealing with a coherent problem and starts dealing with a genuinely messy one?**

**Guiding principle (his, 11-20 20:19):** The organizational-change workbook revealed BCM's next bottleneck: large workbooks contain multiple interacting systems, but current insight generation still assumes a small number of singular findings (one system, one opportunity, one tension, one story).

**In short (his, 11-20 20:23):** BCM no longer lacks pages or architecture; it lacks enough insight types to explain large, complex situations, causing multiple systems, actors, targets, and failure modes to be compressed into single findings.

**Started Tuesday 11-24:** ✔v248 Pattern Analysis as several stories (Several Systems, first on Analysis). ✔v249 the Pattern Analysis gibberish; ✔v250 no note fragments in the narrative (his note 08:23). Next, suggested: the acceptance color and emotions on both sides of the line; the Taking Action review; Groups Across Ground and the rest of the second generation.

The three 11-20 evening items below (large-workbook review, Taking Action review, Pattern Analysis as several stories) all serve this question. Read each finding and each change against it.

## Added 11-20 20:06 (review done 11-20, building not started)
- [ ] GLB · ENG · RES · **Second generation of insight types.** The large-workbook insight review (11-20, v247) is done; full text in claude/insight_review_2026-11-20.md in the Claude project (private, because it quotes the workbook). His question: "What is the most important thing this workbook knows that BCM is not yet telling me?"
  - **Where scaling stops:** at the slot. Most insight types return one answer (one hold, one opportunity, one ridge, one hinge, one bridge), and all read words and positions, never who. More notes give each slot more evidence, not more insights.
  - **Best:** In Parallel (real structures, two readings each). **Worst:** Pattern Analysis (fixed single slots, the same findings said two or three times).
  - **Missed in the 11-20 workbook (kinds, not quotes):** the designers are also the obstacle; adoption that can be faked (a second low ground near the goal); two operating modes by design; indifference as the plan's target for the opposition; a loop of aggression between supporters and opponents; one emotion aimed at five different targets; a job-security system; two centers on the help side; the author's own severity words.
  - **Merged:** one WHAT HOLDS system for 24 notes; three cards with one title for three different things; distinct distrusts joined by the word alone; four openings in one opportunity list; help-side indifference counted as help.
  - **New insight types to consider (no AI):** groups across ground; designer is the obstacle; risk after the goal; several systems (ties to the Tuesday item); loops between groups; same emotion, different targets; a target emotion other than acceptance; the author's own weight; mode switching.
  - **Most important unsurfaced observation (kind):** the people asked to design the new organization are most invested in the old one, and the workbook's own worst risk is adoption in name only; BCM shows the opposition before the goal, not the trap at the goal.
  - **Follow-up review (11-20 20:06), full text in claude/new_insight_types_2026-11-20.md (private):**
    - *Entirely new categories:* designer is the obstacle; risk after the goal; target emotion; loops between groups; mode switching; groups across ground (underlies several). *Better versions of existing ones:* several systems (WHAT HOLDS, THE OPPORTUNITY); same emotion, different targets (ONE EMOTION THROUGHOUT, DOES THIS ANSWER IT?); the author's own weight (a ranking input); help-side indifference counted as help (a fix).
    - *Top five, in order:* (1) groups across ground, PA, feeds TA, foundation for 4 and loops; (2) several systems, PA (the Tuesday item) with PS naming its hollows as systems; (3) risk after the goal, PS then TA; (4) designer is the obstacle, TA cards; (5) same emotion, different targets, In Parallel, also fixes DOES THIS ANSWER IT?
    - *From existing data:* strong from position, side, emotion, and links: several systems, risk after the goal. Medium from note text: groups across ground, designer is the obstacle, same emotion with different targets, target emotion, the author's own weight. Weak, better as one-tap questions: loops between groups, mode switching.
    - *Weaken as workbooks grow:* single-slot findings (WHAT HOLDS, THE OPPORTUNITY, one key tension, the story's single line); "decide X first" (the biggest hub wins by size); findings driven by the goal's own words (RUNS TOGETHER on the goal, "what you talk about most…"); count findings (For and against, Unused support); DOES THIS ANSWER IT? on a single shared word. *Hold up:* the In Parallel types, the ground's hollows, the crossing costs.
  - **Insight Type Prioritization, his record verbatim (11-20 20:17):**
    > The new insight types review is now part of the “second generation of insight types” item in the queue, and it’s pushed. It includes:
    >
    > * which missed insights need new categories and which upgrade existing ones;
    > * the top five, in order, each with the page it belongs on;
    > * which ones can be built from what workbooks already hold;
    > * which existing types get weaker as workbooks grow.
    >
    > Like the other items, it points to the private doc in the project for your workbook’s examples.
    >
    > **Insight Type Prioritization**
    >
    > The organizational-change workbook exposed a scaling limit.
    > BCM is not failing to analyze the workbook.
    > BCM is running out of insight types.
    >
    > Review:
    > - The missed insights
    > - The merged insights
    > - The proposed new insight categories
    >
    > Determine:
    > 1. Which new insight type would create the largest increase in insight quality across all BCM pages.
    > 2. Which new insight type would produce the greatest value using data BCM already has.
    > 3. Which new insight type would likely appear across many domains:
    >    - wildfire
    >    - organizations
    >    - communities
    >    - planning
    >    - governance
    > 4. Which new insight type is most fundamental rather than a special case of another.
    >
    > Rank:
    > - Several Systems
    > - Groups Across Ground
    > - Risk After The Goal
    > - Designer Is The Obstacle
    > - Same Emotion, Different Targets
    > - Loops Between Groups
    > - Mode Switching
    >
    > Return:
    > - Priority order
    > - Dependencies between insight types
    > - Which should become BCM's next major capability
    > - Why
    >
    > Do not implement.
    > Identify the next evolutionary step in insight generation.
    >
    > Putting it in `BCM_CURRENT_STATE.md`:
    > The organizational-change workbook revealed BCM's next bottleneck: large workbooks contain multiple interacting systems, but current insight generation still assumes a small number of singular findings (one system, one opportunity, one tension, one story)
    >
    > **The four questions**
    >
    > 1. Biggest gain in quality across all pages: Several Systems. Every page has slots built for one answer: what holds it, the opportunity, the tension, the story, the cards. Several Systems lets each of those run once per system instead of squeezing everything into one.
    > 2. Most value from data BCM already has: Several Systems. Synthesis already finds the hollows. Position, side, emotion, and threads are enough to name them as systems.
    > 3. Most likely to show up in every domain: Groups Across Ground. Wildfire, organizations, communities, planning, and governance all have groups that show up on more than one ground. Agencies, residents, departments, and councils are each champion in one place and resistance in another.
    > 4. Most fundamental: Several Systems and Groups Across Ground, side by side. One reads the situation’s structure, the other who is in it. The other five are built from one or both of them.
    >
    > **Priority order**
    >
    > 1. Several Systems
    > 2. Groups Across Ground
    > 3. Risk After the Goal
    > 4. Same Emotion, Different Targets
    > 5. Designer Is the Obstacle
    > 6. Loops Between Groups
    > 7. Mode Switching
    >
    > **Dependencies**
    >
    > * Several Systems → Risk After the Goal, which is a system sitting at or past the goal. It also lets Taking Action group its cards under bigger courses of action.
    > * Groups Across Ground → Designer Is the Obstacle, and → Loops Between Groups.
    > * Same Emotion, Different Targets shares its target-finding with Loops, and the targets are often groups.
    > * Mode Switching stands alone. It’s weakest from the notes’ wording, so it’s best as a one-tap question.
    >
    > **Next major capability: Several Systems**
    >
    > * It’s the exact bottleneck you named: every finding assumes one.
    > * It needs no new data, because the ground already holds the systems.
    > * It upgrades all four pages at once, and it unlocks Risk After the Goal.
    > * Groups Across Ground matters as much, but comes second. Finding groups means recognizing group words in the notes. That’s the same trouble layer 20 hit: telling real terms from ordinary words takes a word list, and a word list could tilt toward one field. Groups can be built on top once systems exist.
  - **Built:** ✔v248 Several systems (item 2). ✔v276 Groups across ground (item 1) as WHO STANDS WHERE on Pattern Analysis, with the first piece of Designer is the obstacle (item 4: the plan relies on the people it distrusts) and of Loops between groups. ✔v277 Risk after the goal (3) as RISK AFTER THE GOAL on Pattern Analysis, a row in THE TEST on Taking Action, and the map number. ✔v278 Designer is the obstacle (4) on Taking Action: a first move on the cards holding those notes. ✔v279 Same emotion, different targets (5) as ONE EMOTION, SEVERAL TARGETS on Pattern Analysis; an emotion word alone no longer pairs notes under NO RESPONSE YET. ✔v280 Loops between groups (6) as A LOOP BETWEEN GROUPS on Pattern Analysis: states a loop when both holders are named, asks one tap when the note aimed back names no holder. ✔v281 Mode switching (7) as TWO WAYS OF RUNNING on Pattern Analysis: always asks one tap; after Yes, the switch between the two ways is what makes or breaks the goal. ✔v283 its Yes adds a row, The switch, to THE TEST on Taking Action.
  - Serves the overarching question above. Each new type stays inactive unless it applies to the workbook, and must work for every workbook, not just his.

## Added 11-20 19:52 (his ask; not started)
- [ ] GLB · RES · **Large-workbook review** (evaluation only: do not implement, do not redesign). The 11-20 organizational-change workbook is the largest and most structurally complex tested so far. Review Pattern Analysis, Pattern Synthesis, In Parallel, and Taking Action together. Not architecture, not visual design, not wording in isolation: how the method behaves as workbook complexity rises. Core question for every page: does the workbook hold **one dominant structure or several interacting structures**? Identify the first scaling limits it exposes. (The Pattern Analysis part is already partly answered in claude/analysis_review_2026-11-20.md, private; reuse it.)
  - **Pattern Analysis:** still assuming one dominant narrative? Compressing several structures into one story; several tensions into one key tension; several opportunities into one; several reinforcing dynamics into one explanation? Do large workbooks need one narrative or several?
  - **Pattern Synthesis:** describing locations on the map rather than structures in the situation? Becoming a tour of the landscape? Structures or merely places? Would 2–4 dominant structures teach more than many important places? Has complexity exceeded the page's assumptions?
  - **In Parallel:** does it scale better than Analysis and Synthesis? Does complexity raise the value of PLACED ONE WAY, TIED THE OTHER; THE HIDDEN CHANNELS; THE EMOTION CHANGES; TWO PEOPLE, TWO SIDES; and ONE IDEA UNDER TWO NAMES? Is it now the page most able to handle complex situations?
  - **Taking Action:** does the reasoning stay strong while hierarchy and prioritization become the limit? Recommendations still useful at scale? Similar cards describing variations of larger strategic themes? Group cards under higher-level courses of action? Evidence more prominent than action? Is the problem reasoning, prioritization, hierarchy, naming, or repetition?
  - **Return:** (1) which page handled increased complexity best; (2) which worst; (3) what assumptions broke first; (4) what assumptions held; (5) the single refinement that would most improve BCM on large workbooks.

## Added 11-20 19:43 (his ask; not started)
- [ ] TA · UI · CONTENT · **Taking Action review: make the action as strong as the analysis.** His brief, kept whole:
  - **Do not change:** logic, scoring, recommendations, architecture, the central test, maps, paths, transition analysis, split-reading analysis. Keep the maps visible. Do not redesign the page or BCM.
  - **The problem:** not reasoning quality. The action is visually weaker than the analysis supporting it. The recommendation often gets less emphasis than metrics, note references, explanatory text, and supporting analysis.
  - **The rule:** a person should be able to scan a card in 15 seconds and know (1) what should I do, (2) why should I do it, (3) what is the cost, (4) what major obstacle or split must I handle.
  - **1. Card titles as actions.** Not "Aggression among acceptance, where things help", but e.g. "Start with existing supporters before addressing resistance", "Build trust before changing structure", "Strengthen support already present", "Reduce fear before pursuing transformation". The title answers "What should I do?"
  - **2. FIRST MOVE dominant** on every card: the first thing seen after the title.
  - **3. Note numbers less prominent.** Primary language describes conditions and people: "People already supportive of change (N13, N15, N36)", not "N13, N15, N36".
  - **4. Map stays visible, never collapsed** (core BCM content), but the recommendation comes before it. Card order: Title → First Move → Why → Cost → Major Split → Map → Metrics → Evidence.
  - **5. Simpler visible summary:** What this does · First move · Cost · Reading split (if present). Detailed reasoning stays below.
  - **6. All visible language in situation language:** prefer conditions, tensions, opportunities, support, resistance, transitions; avoid "answered", "built on", "shares words", and note numbers as primary subjects.
  - **Return to him:** specific hierarchy changes, specific wording changes, and an example rewritten card. Show before shipping.

## For Tuesday 11-24 (his ask, 11-20 19:30; done 11-24, v248)
- ✔v248 PA · ENG · NARR · **Pattern Analysis: several stories, not one.** Shipped 11-24 after three wording rounds with him (07:19 systems prose, 07:28 developmental movement, 07:29 invariants, 07:37 six levels). What shipped is described in docs/v248_update.md. In short, `gsmSystems()` finds the separate low grounds. YOUR STORY SO FAR opens with WHAT THE SYSTEM IS DOING, one reading in six levels: pattern, mechanism, invariant, necessity, development, and theory. Each chapter's own reading folds under it, and the one-line story folds under that. The original brief follows. Review of his 11-20 organizational-change workbook (46 notes, v247): the page still assumes one dominant story, and this workbook has outgrown that. Full review with the evidence is in claude/analysis_review_2026-11-20.md in the Claude project (private, because it quotes the workbook).
  - What the page does now: WHAT HOLDS THE SITUATION IN PLACE puts 24 notes into one system; THE OPPORTUNITY fuses several openings into one list; WHAT YOUR USE PRODUCED names one center; YOUR STORY SO FAR runs one line and skips whole parts of the map (e.g. a second low ground near the goal); WHERE THIS LEAVES THE WORK names one tension.
  - What the map holds: two separate low grounds (now, and after the change is declared), a job-security thread, a mutual-aggression loop between supporters and opponents, two centers on the help side, and a large indifferent middle.
  - Approach (from the review): tell one story only when one structure holds most notes; otherwise say "Your workbook holds N stories" (cap 3), found from what the engine already has (side, time, emotion, shared phrases, links), no new questions. Each story gets one line: what holds it, what helps, where it can cross. Tensions, opportunities, and holding structures: top 3 each, ranked, the rest folded. Keep the evidence folds under each story so the page doesn't get longer at first glance.
  - **How it's written (his ask):** an accessible story mixing prose and poetry. Plain words, short lines; the poetry carries the shape of each story, the prose carries the explanation and evidence. Follows the wording rules: "emotion", never "feeling"; serial comma; no "sense-making"; no water imagery; Bear Canyon terrain language; describe the situation, not the workbook. Wording goes to him before it ships.
  - Applies to every workbook. Test on 11-13, 11-20, Broadview, clinic, and the edge workbooks (a small workbook must still get one story).

## Added 11-20 15:33 (his asks; not started)
Detail, with examples from his 11-20 workbook, is in claude/ask_queue_2026-11-20.md in the Claude project (private, because it quotes the workbook).
- [ ] GLB · ENG · CONTENT · **Emotions read with their side of the line.** His words: "sometimes acceptance with support can be shown on the hinder side of things for acceptance of ideas that hinder the goal. Aggression can be shown on the help side toward people/things/events that hinder the accomplishment of the goal. We need to focus on broader definitions from within (Vigneaux, 2026) that focus on legitimacy to be more universal and be used on both sides of the line."
  - Acceptance on the hinder side holds the situation in place; it is not promise or opportunity.
  - Aggression, distrust, or defiance on the help side is aimed at what hinders the goal; it can serve the goal and still carries risk.
  - Broaden the on-screen emotion definitions so each works on either side; redline to him first. **Decided 11-21 13:45 (his):** legitimacy only needs to cover acceptance (paper p. 29: "as legitimately as they see their own"; "the legitimacy of others"). The paper never uses "illegitimate" and does not tie the other emotions to legitimacy, so the other four keep their approved quotes. Quotes that name "the initiative" or "the outreach practitioner" are cut short to say "the idea" (his word in the paper), with [brackets] and ellipses marking each change. A short lead-in line says each emotion is read toward whatever the note is about, on either side of the line. Redline: project doc claude/emotion_definitions_redline.md.
  - **Redline written 11-21 13:45, waiting on his markup** (claude/emotion_definitions_redline.md): acceptance gains the p. 29 legitimacy quote; aggression and defiance quotes cut to "[the idea]"; indifference and distrust unchanged; one lead-in line above the five (Claude's wording). Open for him: (1) the lead-in wording; (2) keep or cut "community members" in the p. 29 quote; (3) keep or cut "in the town" in the "care and concern" quote. Nothing ships until he marks it.
  - Touches PA (what holds it, the opportunity), the terrain, the PS tour captions, and the TA program/strategy rule. Applies to every workbook.
- [x] ✔v252 PS · VIZ · BUG · **Acceptance on the hinder side doesn't show on the ground** (fixed in v252: each note keeps a small patch of its own color; docs/v252_update.md) (his screenshot, 11-20 15:45, Pattern Synthesis 3D). His words: "The acceptance emotion doesnt show up on hinder." "It didn't bring its color with it." Hinder-side acceptance notes sit in red, lavender, and blue with no teal around them: the note is there, its color is not. Cause, read from the code (not yet tested): nothing is side-specific. A lone acceptance note is drowned by the low-ground notes around it. Height is acceptance minus (1.5 × aggression + distrust + 3.4 × defiance) (buildTerrain), and the 3D color mix raises each emotion's weight to the power 2.2, with defiance × 1.6 (the emotion field), so the most numerous or heaviest emotion nearby wins. Fix together with "Emotions read with their side of the line" above: every note's emotion should stay visible at its own spot, at least as a small patch, without changing the line map's look elsewhere (his 11-19 rule: no other changes to the line map).
- [x] ✔v249 PA · BUG · ENG · **Pattern Analysis reads as gibberish** (his screenshot, 11-20). Note openings clipped and listed as phrases in WHAT HOLDS THE SITUATION IN PLACE and THE OPPORTUNITY; a single word stated as a finding in AT A GLANCE; a phrase paired with its own longer form in WHAT YOUR USE OF THE METHOD PRODUCED. Fix in the phrase layer (phBest, phClause, gsmPhName): never name a note by its first words; no fragment without meaning; drop a phrase another theme already contains. Test on 11-13, 11-20, Broadview, and clinic with before-and-after text.

## Added 11-19 14:34 (his asks, place maps; not started)
- [ ] PA · VIZ · **Place map, Pattern Analysis:** remove the old analysis figure, and give the content the line map's format.
- ✗ VIZ · Bare rock on place maps: dropped (his call 11-19 14:39). Rock on a place is the real land and means nothing there; on a line map it means everything.
- [ ] PAR · VIZ · **Place map, In Parallel:** align with the line map's In Parallel. Borrow its figure, format, and everything else.

## Current queue (11-18): the v196 review plan
The live queue is claude/v196_review_plan.md in the Claude project (it quotes his workbook, so it stays private). Status at v230:
- Phase 1 (v197–v203): done.
- Phase 2: step 6, Pattern Analysis (v205–v207, v211): done. Step 7, Pattern Synthesis (v212, v217, v218): done. Step 10, In Parallel (v213–v216, v219): done.
- Interpretation pass (v220–v225): done for Analysis and In Parallel.
- ✔v226 **Step 8, Taking Action:** rebuilt around the central test.
  - ✔ THE TEST panel.
  - ✔ Strategies seeded from the system that holds, the key tension, and the loop.
  - ✔ Programs seeded from the opportunity, what is already helping, and support not yet reinforced.
  - ✔ Ways through the ridge before bare rock, with the cost of each move and the emotional movement.
  - ✔ Split readings carried onto cards.
  - ✔ Constraint → card → WHAT YOU DID → re-map, with one tap to Q.4, Q.6, or Q.7.
  - ✔ Strategies grouped, programs grouped, the chart open, and every field explained.
  - ✔ One references list (already done in v198).
- ✔v227 The constraint loop made visible: buttons shown before typing; the constraint shown on its note on Mapping Landscape.
- ✔v228 The Taking Action hierarchy pass: decision, explanation, and evidence layers. ✔v229 The 3D way readings moved into Evidence.
- ✔v230 The short check of Taking Action, and the situation-language wording review.
- Left by the v230 check: "Carries furthest" still in workbook language; ground card titles carry note numbers; the loop card keeps "The loop: …".
- **Next:** the review table, with the word-budget cuts drafted into it. v233–v235 did 3c, the tour acts, and 3g; the WebM download and A1 are skipped for now. His call (11-19): build everything but F8, then one review table before F8. Step 9 redlines (1a–1e, 2f, 2i, 2k, and "How a note feels") go in that table.
- Open from v226, his calls: the redlines on its wording; whether word-only cards should stay folded; merging word cards that repeat a seeded card.
- Phase 3: WebM download of the tour; captions from his confirmed meanings of the four acts; YOUR OWN WORDS strip (3g); the word-budget pass; the "no questions" map click (3c).
- The guided tour (4c): built v208–v210, v219.

The tables below are the 11-17 review's queue, kept for history.

---

## Priority 1

| ID | Task | Cat | Impacts | Depends |
|---|---|---|---|---|
| ✔v172 E1 | Semantic saturation filter: suppress medium terms ("fire") as findings/cluster nodes or force sub-phrase granularity | ENG | engine, PA, PAR, PS | — |
| ✔v172 E2 | Co-occurrence neighborhood profiling: tag note functional sub-type (fire → prescribed/unplanned/managed/mitigated/vilified/suppressed) | ENG | engine, all analysis, terrain | — |
| ✔v173 E3 | Synonym family fire ≡ wildfire, split by sub-type; remove duplicate fire/wildfire prose | ENG | engine, PA, PS | E2, D2 |
| ✔v172 E4 | Low-meaning token filter ("involved", "necessary"); recurrence becomes input only, never a standalone finding | ENG | engine, PA, PAR, PS | — |
| ✘ T4b | Action grid redesign: **dropped.** All mocked options were rejected 11-17, and on 11-18 he removed the grid from the project ("I don't want the grid anywhere near this project"); deleted in v215 | — | — | — |
| ✔v196 R1 | His wording review of v171–v195 applied; serial comma everywhere. Rows 34–35 still open | COPY | all pages | — |
| A1 (part ✔v171) | Define "thread" (cross-question graph edge by shared tokens/vector proximity) in engine and UI, with a plain-language popover | ARCH | engine, PAR, PS, glossary | — |
| ✔v173 N1 | Rewrite PA "Your story so far" as a 2–3 paragraph story with headings (What stands in the way · What is already helping · What has to be true · What you would do · Where to start · Not yet answered); keep note/question popovers; give meta-meaning | NARR | PA | E1–E4 |
| ✔v173 N2 | Rewrite PA "Biggest gap" as a story (fold its 9 headings in); make "Not in Q.5–Q.7 yet", "Condition", "Q.5–Q.7 only" meaningful or drop them | NARR | PA | E1–E4 |
| ✔v171 B1 | Fix the PS "Patterns that run through it" loop toggle | BUG | PS | — |
| ✔v174 B2 | Taking Action cards fell back to flat charts (v171 regression); 3D restored | BUG | TA | — |
| ✔v173 B3 | Indifference ridge follows indifferent notes across emotion areas (N31) | BUG | PS terrain | — |
| ✔v171 B4 | Remove "fire in 22 places" | BUG | PA | E1 |
| ✔v171 B5 | Remove repeated words in "Biggest gap" and recurrence lines (PA "In the words": list once at most; PS "What it might mean") | BUG | PA, PS | — |
| ✔v171 B6 | Fix or remove "Q.1 not already is answered…" | BUG | PA | — |
| ✔v171 C1 | PA removals: Top strategy, First moves (→ TA), Top program, "What it rests on" (keep Source, Voices), "necessary" pattern | CONTENT | PA, TA | — |
| ✔v171 C2 | PS "What it might mean": keep For/against and Unused support; narrativize Q.5–Q.7 only; drop Condition and the rest; say *how* to reinforce in "Areas to reinforce" (e.g. add a note) | CONTENT | PS | E4 |
| ✔v171 C3 | Explain "behaviors first" in place (popover/pop-out) from Vigneaux (2026); also emotions-first | CONTENT | PS, glossary | — |
| ✔v171 C4 | Cite (Thompson, 2007) on "Where it is easiest to get to" (cell turning toward what feeds it) | CONTENT | PS | — |
| ✔v171 C5 | Define or rewrite "Spread out", "Grounded across the board" | CONTENT | PS | A1 |
| ✔v171 U1 | Rename page and instructions to "Mapping Landscape" | UI | MAP, nav, instructions | — |
| ✔v173 U2 | Hover/tap explainer for each of the 7 symbols | UI | MAP | D11 |
| ✔v171 U3 | Defiance → darker blue (painting); present flag green; goal flag checkered | UI | MAP, PS, legends | — |
| ✔v171 U4 | Replace "what you linked" with note-linking; add linking to the MAP instructions | UI | PA, MAP | — |
| U5 | Update all page instructions to match current features: redlines proposed in docs/v173_update.md, waiting for his approval (his text) | CONTENT | GLB | his approval |
| ✔v171 U6 | PS layout: "How this map is made" at top under Looking out; "What the ground says" above the viz (under About what you collected); "Patterns that run through it" directly under the viz | UI | PS | B1 |
| ✔v171 R1 | Add references: TA (Kurtz & Snowden 2003; Morin 2008); full end-of-workbook reference list (Ackoff, Juarrero, Kurtz & Snowden, Morin, Morin & Kern, Paci-Green et al., Thompson, Vigneaux, Waldrop) | RES | TA, GLB | D4, D5 |
| ✔v171 I1 | Footer IP statement + link to the formal IP page (off-nav); IP statement on exported files/reports | CONTENT | GLB, export | D3 |

## Priority 2

| ID | Task | Cat | Impacts | Depends |
|---|---|---|---|---|
| ✔v175 (line map) V1 | Bring the new 3D viz to PA (line-map version now; spatial version via ESRI basemap with goal/notes/emotions, no relief) | VIZ | PA | — |
| ✔v176, superseded v213–v216 V2 | Replace both In Parallel visualizations (In Parallel is now THE TWO PICTURES, SIDE BY SIDE); rewrite "Read together", "Where they differ", "Closest/farthest" for the new visuals | VIZ/NARR | PAR | V1 |
| V3 (✔v171, drawer fix v178, Taking Action cards v185) | Fullscreen: legend + "The Bear Canyon Method · Operational Coherence", rotation/expansion; legend as dockable, collapsible blur drawer | VIZ/UI | PS, PA | — |
| ✔v175 V4 | Visual within ~1 screen on PA; rewrite "What this suggests" against the new visual | UI/NARR | PA | V1 |
| ✔v183 V5 | Voice normalization weight so the minority voice isn't flattened in terrain or prose | ENG/VIZ | engine, PS, PAR | D8 |
| ✔v182 U7 | Touch: tap-to-inspect popovers, tap-outside dismiss, `touch-action:none` on canvases, Orbit Mode toggle + touch helper | UI | GLB | — |
| ✔v182 U8 | Progressive disclosure: raw lists/gap metrics in "View details" accordions; narrative and visual lead | UI | PA, PAR, PS | N1, N2 |
| ✔v182–183 N3 | PA story rewrites: What stands out (implications or delete); Possible patterns (name the emotion, widen context); Q-sections lacking meaning (Q2–Q7, D9) | NARR | PA | E1–E4 |
| ✔v180 N4 | PAR story rewrites: Emotion (expand into story; emotion is the method's cornerstone); "Two people, two sides" (beyond the obvious); "Placed one way…", "The emotion changes" (meaning to the user); fix the "Tradition/reduce/involved" paragraph | NARR | PAR | E1–E4, V2 |
| ✔v177 T1 | TA: 2–3 toggleable pathways, same goal, different routes; each with rationale, difference, when to choose, impact, benefit, effort/energy | ENG/UI | TA | D7 |
| ✔v177 T2 | TA "Comparing the ways" depth: why take the harder route; when to stop and readjust (watch signals); integrate Morin (2008) ecology of action and strategy vs. program, cited | NARR/RES | TA | T1, D6 |
| ✔v177 T3 | TA comparison chart (expandable bar/radial/line): effort, impact, benefit, ROI per pathway | VIZ | TA | T1 |
| ✘ T4 | Act-here/anywhere × easy/difficult action grid: built v179, **deleted v215** (his call, 11-18) | — | — | — |
| ✔v187 T5 | Constraint prompt on TA: "What constraint or rule keeps this note in the low ground, and how do we change it?"; distinguish trajectory optimization from constraint reconfiguration (Juarrero), linked to Q.4–Q.7 | ENG/NARR | TA, PS | — |
| ✔v181 T6 | Synthesis→Action handoff rule: terrain vector (cost, height, transition) → sequenced moves | ENG | PS, TA | T1 |
| ✔v191 A2 | Coworking-ready schema: per-note authorship, multi-perspective merge, `others` structure (no dashboards yet) | ARCH | schema, export | — |
| ✔v188 G1 | Glossary/term popovers for every major term (thread, ridge, bare rock face, voice, low ground…) | UI/CONTENT | GLB | A1 |

## Priority 3

| ID | Task | Cat | Impacts | Depends |
|---|---|---|---|---|
| F1 | Per-instance 3D map generated from ESRI spatial output; same visual features as the line-map terrain; keep place names | FUT/VIZ | MAP, PA, PS | D1 |
| F2 | Topological anchoring + local semantic relaxation (goal, axes, Q flags fixed) | ENG | terrain | F1 (applies to the current terrain too) |
| ✔v192 F3 | Action friction vector field: dynamic energetic ROI across emotional terrain; boomerang risk | ENG | TA, PS | T1, T6 |
| ✔v194 F4 | Reflexive loop: logging/adjusting an action flags affected Q.1–Q.4 nodes and contours, prompts re-synthesis | FUT/ENG | TA → PA/PS | T1, A2 |
| ✔v192 F5 | Synthetic bridging cost across bare rock faces | ENG | PS, TA | F3 |
| ✔v193 F6 | Hysteresis: historical friction from emotional lineage (uses the edit log) | ENG | PS, TA | F3 |
| ✔v195 F7 | Lexical world-making prompts + perturbation audit mode (only if clutter-free) | FUT/RES | engine, MAP, PA | E2, D10 |
| F8 (LAST — remind Gregory) | Project lead dashboards: live collection (Firebase, set up 11-17), invite links, Other voice, every-workbook list, Combine on the opening page. Plan in ARCHITECTURE §12a | FUT | new, backend | A2 |

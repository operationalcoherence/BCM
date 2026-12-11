# v438 (11 Dec 2026): F3 finished, cards read the simulator

Kickoff `claude/kickoff_2026-12-11_F3_finish.md`. All four items, one push.

1. **Card LOOKING AHEAD on the simulator.** Every card is run through `gsmSim` once per built page (`gsmLASim`):
   its condition's notes (pace 1) and its own notes, each at the pace of the paper's intervention for its emotion and
   side (`GSM_INTV`, as the walk does); no care for acceptance off the card. Line notes only, as the walk.
   - IF NOTHING CHANGES: what the run with nothing changed does to this card's notes (slip, left without care; follow
     their neighbors), then the spread around them: notes on the same conditions that may follow their neighbors.
   - TIPPING POINT: the count sentence stays; the forecast adds whether acceptance may come to outweigh resistance among
     the card's notes with its work (early, partway, late in the forecast; steps carry no dates), or whether, if nothing
     changes, resistance may come to outweigh acceptance.
   - HOW YOU'LL KNOW: working = what the card's run moves first on its notes; failing = what moves first when nothing changes.
   - Where the forecast cannot run (place maps), the old paper-based text stays.
2. **Do A, then B.** `gsmSim` cards take `after`: B runs from where A ends. WHAT THIS OPENS names the card A makes
   cheapest and how much of that card's change may already be done ("a little" … "all"), measured against the same time
   with nothing done (drift is never credited). `_opens` and `_unl` (card order) now come from this.
3. **Test each card.** A card whose run ends with the landscape exactly as doing nothing leaves it says so (WHAT IT
   MOVES) and goes after the cards that move something in its list (`gsmTAOrder`). Thin cards get the one row too.
   Fires on clinic's "Redesign the referral path"; none on 11-20, fuel_break_20, wb_big.
4. **Rule 4 widened** (`GSM_SIM.pullAll`). Beyond indifference, a note whose neighbors on the same condition mostly hold
   another emotion (more than hold its own) may take one allowed step (rule 1) toward it after pull × leave[emotion]
   steps (acceptance 3, distrust 6, aggression 9, defiance 12). Cared acceptance and a card's own notes are never
   pulled. The page says it is BCM's proposal past the paper. The walk's "Elsewhere" line drops "in indifference".
   `gsmSim` runs now record every move with its rule (`mv`: c card, s slip, p indifference pull, w widened pull).

Checks: checks.sh clean except wordnet (only LOOKING AHEAD rows and card order changed on four workbooks; every other
line identical; saved). New `tests/v438sim.py` (in checks.sh) fails on v437. console.py accepts the new "no note is
disposed" line.

Claude's wording, for his pass: every sentence of the four rows above, WHAT IT MOVES, the widened-rule line.

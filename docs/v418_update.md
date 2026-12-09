# v418 · F3 S1: gsmSim

The landscape run forward by the rules sheet (approved 8 Dec 17:32). No page change.

- `gsmSim(input)`: pure and deterministic. Works on a copy of the notes and never changes its input. Every number is in one table at the top (`GSM_SIM`): 12 steps; one emotion per step, always to or from indifference; steps before a card moves a note off its emotion (acceptance 1, indifference 1, distrust 2, aggression 3, defiance 4); acceptance no card keeps may slip to indifference after 6 steps; indifference takes the emotion most of its neighbors hold after 3 steps (a tie stays put).
- Neighbors share a condition (`gsmFindCond`), never a place on a map. A card moves only the notes on the condition it changes (`gsmCondFor`). Decay and neighbor pull act on their own. Both-sides rule: on the hinder side the order reads the other way. Notes are sorted by text, then id.
- Output: each note's emotion at steps 0 to 12, plus force-bar counts (`{emotion: {n, help}}`, over the notes the bar counts). Runs: Now, If nothing changes, and one per card.
- `gsmSimIn()` copies the input from the workbook; `gsmSimRun()` runs both.
- tests/sim.py, on the six: same output twice, same output with notes and conditions shuffled, input unchanged, Now stays still, Now's shares match the force bar. All pass. tools/checks.sh is clean.

## For his look before S2
1. **Hinder side target.** Read as written, a card on the hinder side moves a note toward defiance (`GSM_SIM.goal.hinder = 4`). On wb_big, a card on "training equity" takes defiance from 18% to 49% in 12 steps. The bar counts emotion, not side, so it would read as things getting worse. It's a one-number change if he means something else, like indifference.
2. **If nothing changes:** every acceptance slips to indifference by step 6, because rule 3 applies to all acceptance no card keeps. On fuel_break_20 acceptance goes from 45% to 0.
3. Cards with no condition (most cards on the clinic, the place maps, and wb_1120) move nothing, so they forecast the same as If nothing changes.

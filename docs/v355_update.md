# v355: the loop is settled by the engine; a Yes on two ways reaches the goal

His question (1 Dec 2026): "keep or toss and build an alternative means in the engine?" about the A LOOP BETWEEN GROUPS
and TWO WAYS OF RUNNING questions. Claude's answer, which he took ("yes"): toss the loop question, keep the two-ways
question and let its Yes reach the goal. Patch: tools/patches/v355.diff (source: gsm-readable.js).

## A LOOP BETWEEN GROUPS: no question
When the note aimed back names no holder (11-20: N38, "aggression is aimed at supporters"), the engine no longer asks
whose emotion it is. It looks for every group in the workbook that carries that emotion: a named holder of it in any
note (whatever the note is aimed at), or a group named by it ("those who are defiant, aggressive, or distrustful").
The group the loop is aimed at is left out.
- **One carrier, and it is the group the loop would close on:** the loop is stated, with "(N38 doesn't say whose
  aggression it is; those who are … are the only ones here who carry aggression)".
- **None, or more than one:** no card. Without a source there is no loop to state.
- An answer saved before v355 still stands: Yes states it with "(you said …)", No drops it.

## TWO WAYS OF RUNNING: question kept, Yes reaches the goal
After a Yes, when the goal itself doesn't name both conditions, the card ends with the Revise goal button (the same
one as on Taking Action cards): "Your goal doesn't say this yet. Rewrite it to name both ways, and every course of
action and map is read again for them." Saving goes to Taking Action as before. Silent when the goal already names both,
or when the goal can't be rewritten here (respondents, reading copies). The Yes already added "The switch" to THE TEST
on Taking Action (v283); that is unchanged.

## Checks
tests/v355.py, 8 cases on the clinic workbook (loop with one carrier, two carriers, an earlier Yes, an earlier No; two
ways unanswered, Yes with one-way goal including saving a revised goal, Yes with both-ways goal, No): all PASS, no page
errors. matrix.py on every test workbook: word counts on every tab equal v354, no errors, no injection. His 11-20
workbook isn't in the repository, so its card was not run here; on its notes the loop should be stated, since N16's
target group is named by aggression and no other group there carries it as far as v280's notes record.

## Wording to flag (Claude's)
"(N… doesn't say whose … it is; … are the only ones here who carry …)" and "Your goal doesn't say this yet. Rewrite it
to name both ways, and every course of action and map is read again for them."

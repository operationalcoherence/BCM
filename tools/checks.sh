#!/bin/bash
# Every check before a BCM push, in one go. Builds first. Run from the repo root:
#   tools/checks.sh          # report
#   tools/checks.sh --save   # accept the wording-net text as the new copy (after explaining any change)
# Prints a summary; exit 1 if anything failed.
cd "$(dirname "$0")/.." || exit 1
npx -y esbuild@0.24 gsm-readable.js --minify --outfile=gsm-preview.js --log-level=error || { echo "BUILD FAILED"; exit 1; }
cd tests || exit 1
JS=../gsm-preview.js
SIX="fuel_break_20.json wb_1120.json wb_clinic.json wb_broadview_spatial.json wb_places_names.json wb_big.json"
FAIL=""
run() { local name="$1"; shift; local out; out=$("$@" 2>&1); local rc=$?; echo "== $name"; echo "$out" | tail -${TAILN:-8}; [ $rc -ne 0 ] && FAIL="$FAIL $name"; echo "$out" > /tmp/check_$name.log; }
TAILN=8 run wordnet python3 wordnet.py $JS $1
out=$(cat /tmp/check_wordnet.log); echo "$out" | grep -q CHANGED && FAIL="$FAIL wordnet(changed:explain,then --save)"
run proofread python3 proofread.py $JS $SIX wb_same.json
grep -q "ALL CLEAN" /tmp/check_proofread.log || FAIL="$FAIL proofread"
run proofread_lead python3 proofread.py $JS fuel_break_20.json --lead
grep -q "ALL CLEAN" /tmp/check_proofread_lead.log || FAIL="$FAIL proofread_lead"
TAILN=2 run vague_titles python3 vague_titles.py fuel_break_20.json wb_1120.json wb_clinic.json wb_big.json
grep -q "ALL PASS" /tmp/check_vague_titles.log || FAIL="$FAIL vague_titles"
TAILN=0 run matrix python3 matrix.py $SIX wb_hostile.json
grep -qi "pageerror\|True\]" /tmp/check_matrix.log && FAIL="$FAIL matrix"; echo "   $(grep -c boot= /tmp/check_matrix.log) workbooks ran"
TAILN=3 run answerkey python3 answerkey.py $JS
TAILN=0 run leadwalk python3 leadwalk.py $JS 1280 /tmp/lw
grep -qi "pageerror\|fail" /tmp/check_leadwalk.log && FAIL="$FAIL leadwalk"; echo "   see /tmp/lw*"
TAILN=0 run terrcards python3 terrcards.py $JS $SIX
grep "=====" /tmp/check_terrcards.log | cut -c1-50
grep -qi "pageerror\|Traceback" /tmp/check_terrcards.log && FAIL="$FAIL terrcards"
TAILN=12 run takey python3 takey.py $JS
TAILN=3 run v456lead python3 -I v456lead.py $JS
grep -q "ALL PASS" /tmp/check_v456lead.log || FAIL="$FAIL v456lead"
TAILN=3 run v457sets python3 -I v457sets.py $JS
grep -q "ALL PASS" /tmp/check_v457sets.log || FAIL="$FAIL v457sets"
TAILN=3 run v459share python3 -I v459share.py $JS wb_clinic.json 1100 /tmp/v459
grep -q "ALL PASS" /tmp/check_v459share.log || FAIL="$FAIL v459share"
TAILN=3 run v464ask python3 -I v464ask.py $JS 1100 /tmp/v464
grep -q "ALL PASS" /tmp/check_v464ask.log || FAIL="$FAIL v464ask"
TAILN=3 run v466 python3 -I v466.py $JS
grep -q "ALL PASS" /tmp/check_v466.log || FAIL="$FAIL v466"
TAILN=3 run v468tally python3 -I v468tally.py $JS 1100 /tmp/v468
grep -q "ALL PASS" /tmp/check_v468tally.log || FAIL="$FAIL v468tally"
TAILN=3 run v468land python3 -I v468land.py $JS 1100 /tmp/v468l
grep -q "ALL PASS" /tmp/check_v468land.log || FAIL="$FAIL v468land"
TAILN=4 run shuffle python3 shuffle.py $JS
TAILN=8 run condwords python3 conditions_words.py $JS $SIX
TAILN=8 run console python3 -I console.py $JS $SIX wb_pull.json
TAILN=6 run v438sim python3 -I v438sim.py $JS wb_1120.json wb_clinic.json fuel_break_20.json wb_big.json
grep -q "ALL PASS" /tmp/check_v438sim.log || FAIL="$FAIL v438sim"
TAILN=4 run v440search python3 -I v440search.py $JS wb_1120.json wb_clinic.json wb_broadview_spatial.json wb_empty.json
grep -q "ALL PASS" /tmp/check_v440search.log || FAIL="$FAIL v440search"
echo
[ -z "$FAIL" ] && { echo "ALL CHECKS CLEAN"; exit 0; } || { echo "FAILED:$FAIL"; echo "logs: /tmp/check_*.log"; exit 1; }

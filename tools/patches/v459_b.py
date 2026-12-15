def ed(P,L):
    s=open(P,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(P,s.count(a),a[:80]); s=s.replace(a,b)
    open(P,'w',encoding='utf-8').write(s)
share=[('''    card.style.display = me ? "none" : "";
''','''    card.style.display = me ? "none" : "";
    /* the line by Save workbook says the work stays on this device: not the whole truth while sharing */
    var hint = document.querySelector("#gsm .savehint");
    if (hint) {
      hint.gsmOwn == null && (hint.gsmOwn = hint.innerHTML);
      hint.innerHTML = me ? hint.gsmOwn.replace("Your work stays on this device.", me.paused ? "Your work is kept on this device. Sharing is paused, and the copy already shared stays with Operational Coherence until you stop sharing." : "Your work is kept on this device, and a copy is shared with Operational Coherence.") : hint.gsmOwn;
    }
''')]
ed('gsm-readable.js',[('''    ok && ok.focus();
  }
  document.addEventListener("keydown", trap, true);''','''    ok && ok.focus({ preventScroll: true });
    /* v459: a long notice opens at its top, not at its button */
    gate.querySelector(".pvb").scrollTop = 0;
  }
  document.addEventListener("keydown", trap, true);'''),
("""    h +=
      '<table class="ewb"><thead><tr><th>PROJECT</th>""","""    h +=
      '<div class="ash">PROJECTS</div><table class="ewb"><thead><tr><th>PROJECT</th>""")])
ed('tools/checks.sh',[('TAILN=4 run shuffle','''TAILN=3 run v459share python3 -I v459share.py $JS wb_clinic.json 1100 /tmp/v459
grep -q "ALL PASS" /tmp/check_v459share.log || FAIL="$FAIL v459share"
TAILN=4 run shuffle''')])

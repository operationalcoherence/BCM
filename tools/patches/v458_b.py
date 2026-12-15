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
ed('gsm-readable.js',share+[('''    ok && ok.focus();
  }
  document.addEventListener("keydown", trap, true);''','''    ok && ok.focus({ preventScroll: true });
    /* v458: a long notice opens at its top, not at its button */
    gate.querySelector(".pvb").scrollTop = 0;
  }
  document.addEventListener("keydown", trap, true);'''),
("""    h +=
      '<table class="ewb"><thead><tr><th>PROJECT</th>""","""    h +=
      '<div class="ash">PROJECTS</div><table class="ewb"><thead><tr><th>PROJECT</th>""")])
ed('tools/patches/v458_share.js',share)
ed('tests/v458share.py',[("    ok('research box starts unticked'","    ok('the notice opens at its top', pg.evaluate(\"()=>document.querySelector('#gsm-priv .pvb').scrollTop===0\"))\n    ok('research box starts unticked'"),
("    pg.screenshot(path=OUT + '_bar.png')\n","    pg.screenshot(path=OUT + '_bar.png')\n    ok('the save line says a copy is shared', 'a copy is shared' in pg.text_content('#gsm .savehint'))\n")])
for f in ('tests/privacy.py',):
    s=open(f).read(); s=s.replace("r.get('solo', {}).get('v') == '2026-12-04.2'","r.get('solo', {}).get('v') == '2026-12-15.1'").replace("pv.get('v') == '2026-12-04.2'","pv.get('v') == '2026-12-15.1'"); open(f,'w').write(s)
s=open('tests/privacy_lead.py').read().replace("'2026-12-04.2'","'2026-12-15.1'"); open('tests/privacy_lead.py','w').write(s)
ed('tools/checks.sh',[('TAILN=4 run shuffle','''TAILN=3 run v458share python3 -I v458share.py $JS wb_clinic.json 1100 /tmp/v458
grep -q "ALL PASS" /tmp/check_v458share.log || FAIL="$FAIL v458share"
TAILN=4 run shuffle''')])

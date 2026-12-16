"""v468, third part: the sharing buttons stay in view; admin place maps show the landscape, not land that isn't theirs."""
F = 'gsm-readable.js'; s = open(F, encoding='utf8').read()
def sub(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:90]); s = s.replace(a, b)
sub('''(kind === "share" ? '<label class="pvc">''', '''(kind === "share" ? '<div class="pvst">' : "") +\n      (kind === "share" ? '<label class="pvc">''')
sub('''data-pv="full">Read the full privacy page</button>') + '</div>'\n''', '''data-pv="full">Read the full privacy page</button>') + '</div>' + (kind === "share" ? "</div>" : "")\n''')
sub('    "#gsm-priv .pvalt{', '    "#gsm-priv .pvst{position:sticky;bottom:-16px;background:#fff;border-top:1px solid #222;margin:12px -20px -16px;padding:0 20px 14px}#gsm-priv .pvst .pvr{margin:10px 0 0;gap:8px 14px}#gsm-priv .pvst .pvc{font-size:13.5px;line-height:1.4;padding:8px 10px;margin:10px 0 0}#gsm-priv .pvst .pvok{font-size:15px;padding:10px 16px}" +\n    "#gsm-priv .pvalt{')
sub('''      if (!cv && tries < 80) return;
      clearInterval(S.timer);''', '''      if (!cv && tries < 80) return;
      /* v468: a place map comes here without its real location, so "Real land" would be somewhere else: show the landscape its
         notes make, and take the choice away */
      var seg = cv && [].filter.call(bare.querySelectorAll("button[aria-pressed]"), function (b) { return /^(Real land|Your landscape)$/.test(b.textContent); });
      if (seg && seg.length === 2) {
        if (seg[1].getAttribute("aria-pressed") !== "true" && tries < 80) return void (S.sw || ((S.sw = 1), seg[1].click()));
        seg[1].getAttribute("aria-pressed") === "true" && (seg[0].parentNode.style.display = "none");
      }
      clearInterval(S.timer);''')
open(F, 'w', encoding='utf8').write(s)

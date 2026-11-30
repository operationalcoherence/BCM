"""v345: All projects and Close the project as buttons; On the Pursuit of Goals in Social Environments under the
goal; Maturana & Verden-Zoller (2008) in the references.  Usage: python3 tools/patches/v345.py gsm-readable.js
(run on v344)"""
import sys
P = sys.argv[1]; s = open(P).read()
def rep(a, b, n=1):
    global s
    c = s.count(a)
    assert c == n, (c, a[:90])
    s = s.replace(a, b)

# --- the project bar: All projects and Close the project become buttons (Gregory, 30 Nov 2026)
rep("""    "#gsm #gsm-lnav .lnt button{border:0;background:none;padding:0;font:12.5px 'Questrial',sans-serif;letter-spacing:.02em;color:#555;text-decoration:underline;text-underline-offset:3px;cursor:pointer;white-space:nowrap}" +
    "#gsm #gsm-lnav .lnt button:hover{color:#111}" +""",
    """    "#gsm #gsm-lnav .lnt button{border:1.5px solid #222;background:#fff;border-radius:0;padding:6px 14px;margin:0;font:12.5px 'Questrial',sans-serif;letter-spacing:.04em;color:#222;text-decoration:none;cursor:pointer;white-space:nowrap;line-height:1.2;align-self:center}" +
    "#gsm #gsm-lnav .lnt button:hover,#gsm #gsm-lnav .lnt button:focus-visible{background:#222;color:#fff}" +
    "#gsm #gsm-lnav .lnt{align-items:center}" +""")
rep("""#gsm #gsm-lnav .lnt button{font-size:12px}""", """#gsm #gsm-lnav .lnt button{font-size:12px;padding:5px 10px}""")

# --- under the goal, where it is read before writing: On the Pursuit of Goals in Social Environments
rep("""#gsm .pnote{border-left:3px solid #222;""",
    """#gsm .goalread{border-left:3px solid #222;background:#f4f4f4;padding:12px 16px 4px;margin:10px 0 18px;font-size:14.5px;line-height:1.6;color:#222;text-align:left}#gsm .goalread .grh{font-size:12px;letter-spacing:.16em;font-weight:700;color:#111;margin:0 0 8px}#gsm .goalread p{margin:0 0 10px}#gsm .pnote{border-left:3px solid #222;""")
rep("""placeholder="Write the goal\\u2026" rows="2"></textarea>\\n  <details class="fold" id="gsm-friend\"""",
    """placeholder="Write the goal\\u2026" rows="2"></textarea>\\n  <div class="goalread" id="gsm-goalread"><div class="grh">ON THE PURSUIT OF GOALS IN SOCIAL ENVIRONMENTS</div>"""
    """<p>Goal-seeking interventions in complex human communities should be approached with the utmost caution and respect for their disposition, dynamics, self-determinism, and an ever-present awareness that the act of attaining a goal should yield revisions to it based on what is possible, desirable, and helpful as discovered through engagement with those who comprise the social system. The appropriate goal will likely emerge through interaction over time rather than being designed outside of the social system and then imported into it.</p>"""
    """<p>Maturana and Verden-Z\\u00f6ller (2008) warn that goals can become the object of focus while the community and its members move into the periphery, or worse, those trying to help generate a blindness toward them. This creates expectations of what others should do in alignment with the goal and, in some cases, can lead to manipulation of them. Vigneaux (2026) writes that ideally those who seek to move social systems toward goals will focus on creating \\u201can environment that implicitly invites others to observe change and respond in whatever way they deem appropriate\\u201d (p. 31) rather than asking or telling others directly what behaviors they should adopt and which ones to stop.</p></div>\\n  <details class="fold" id="gsm-friend\"""")

# --- the references: Maturana & Verden-Zoller (2008), between Kurtz & Snowden and Morin
rep("""<p>Morin, E. (2008).""",
    """<p>Maturana, H. R., &amp; Verden-Z\\u00f6ller, G. (2008). <i>The origin of humanness in the biology of love.</i></p><p>Morin, E. (2008).""")

open(P, "w").write(s)
print("v345 applied")

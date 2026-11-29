"""v339: the story shows on Pattern Analysis (and the lead's At a glance) only; a single person's reading copy
leaves it out (Gregory, 29 Nov 2026: "for project leaders, at a glance and pattern analysis, and that's it")."""
P = 'gsm-readable.js'; s = open(P).read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
rep("""    var fd = sm.parentNode,
      anchor =""", """    var fd = sm.parentNode;
    /* v339: one person's copy, opened from the lead's dashboard, leaves the story out */
    if (window.gsmOwner && window.gsmOwner()) return void fd.parentNode.removeChild(fd);
    var anchor =""")
rep('See their landscape and their story →', 'See their landscape →')
open(P, 'w').write(s); print('ok')

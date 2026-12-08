# v407 (F1 S5): the holds, loop and protects condition lines on (his yes 12-08 10:31); the protects line loses its
# second colon: "What the story suggests the system protects: X (the rest)."
P = "gsm-readable.js"
s = open(P, encoding="utf-8").read()
def rep(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:80])
    s = s.replace(a, b)
rep("var ALL = !!window.GSM_COND_ALL;", "var ALL = false !== window.GSM_COND_ALL;")
rep('''    return "What the story suggests the system protects: " + x.full + ".";''',
'''    var i = x.full.indexOf(": ");
    return "What the story suggests the system protects: " + (i > 0 ? x.full.slice(0, i) + " (" + x.full.slice(i + 2) + ")" : x.full) + ".";''')
rep('t.textContent = "v406"', 't.textContent = "v407"')
open(P, "w", encoding="utf-8").write(s)
print("v407 patch applied")

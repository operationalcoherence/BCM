"""v348: Gregory's redlines of the emotion definitions (1 Dec 2026, doc "BCM emotion definitions: redline").
Usage: python3 tools/patches/v348.py gsm-readable.js  (run on v347)"""
import sys
P = sys.argv[1]; s = open(P).read()
def rep(a, b, n=1):
    global s
    c = s.count(a)
    assert c == n, (c, a[:90])
    s = s.replace(a, b)
rep("“Spatially, aggression is arranged in a manner conducive to transitioning", "“Aggression is … conducive to transitioning", 2)
rep("“Defiance will be the most resistant emotion to this or any strategy.”", "“Defiance will be the most resistant emotion.”", 2)
rep("change can start now and be seen. It takes care to keep.", "change can start now and be seen. Acceptance takes care to keep.")
rep('t && (t.textContent = "v347");', 't && (t.textContent = "v348");')
open(P, "w").write(s)
print("v348 applied")

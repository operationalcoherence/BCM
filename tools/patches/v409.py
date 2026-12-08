"""v409: scope sweep. GSM_NUMW was read from the way text (another scope): ReferenceError when a way climbs bare rock 3+ times
or passes 2+ stretches of low ground. Also a stray ';' that leaked mcsn as a global."""
import sys
p = sys.argv[1] if len(sys.argv) > 1 else 'gsm-readable.js'
s = open(p).read()
def r(a, b):
    global s
    assert s.count(a) == 1, a[:60]; s = s.replace(a, b)
r('  var GSM_NUMW = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];',
  '  var GSM_NUMW = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];\n  window.GSM_NUMW = GSM_NUMW; /* v409: the way text (another scope) reads it */')
r('(GSM_NUMW[rk.length] || rk.length)', '(window.GSM_NUMW[rk.length] || rk.length)')
r('" : GSM_NUMW[st.pits.length] + " stretches', '" : window.GSM_NUMW[st.pits.length] + " stretches')
r('      cw = /\\s*\\u00b7\\s*(\\w+) cost/.exec(cost);\n      mcsn =', '      cw = /\\s*\\u00b7\\s*(\\w+) cost/.exec(cost),\n      mcsn =')
r('textContent = "v408"', 'textContent = "v409"')
open(p, 'w').write(s)

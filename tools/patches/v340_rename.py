"""v340: Pattern Analysis is called Landscape Analysis (Gregory, 29 Nov 2026). Every occurrence, comments included, so
any text matched against it stays matched. "Patterns" (the engine's name in "How Patterns works" and "Patterns
suggests; you decide.") is unchanged."""
P = 'gsm-readable.js'; s = open(P).read()
n = s.count('Pattern Analysis') + s.count('PATTERN ANALYSIS')
s = s.replace('Pattern Analysis', 'Landscape Analysis').replace('PATTERN ANALYSIS', 'LANDSCAPE ANALYSIS')
open(P, 'w').write(s); print(n, 'replaced')

"""v339: the ways-compared note on each card no longer repeats "Patterns suggests; you decide." (his rule: once, in
the opening note), and says "this map" in a project copy."""
P = 'gsm-readable.js'; s = open(P).read()
a = '''        "Each bar is relative to the largest of the ways on this card, read from the landscape on your own map, not a standard measure. Patterns suggests; you decide.";'''
b = '''        "Each bar is relative to the largest of the ways on this card, read from the landscape on " + gsmWhose("your own map", "this map", "this map") + ", not a standard measure.";'''
assert s.count(a) == 1; s = s.replace(a, b); open(P, 'w').write(s); print('ok')

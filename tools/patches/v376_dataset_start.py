"""v376 (5 Dec 2026): Start Here names the data set (Gregory: "the questions and notes are the DATA SET that drives the visual").
Run from the repo root: python3 tools/patches/v376_dataset_start.py"""
E = 'gsm-readable.js'
def rep(s, a, b):
    assert s.count(a) == 1, a[:70]; return s.replace(a, b)
e = open(E).read()
e = rep(e, "Include as much information as possible for the purpose of the method and the detail of the visualizations and suggested next steps provided later.</li>",
    "Include as much information as possible for the purpose of the method and the detail of the visualizations and suggested next steps provided later. <b>Your answers to the questions and your notes are the data set: the data set drives every landscape BCM draws and every course of action it suggests. Where there are no notes, there is no data, and the landscape is left as hinterlands, with no color.</b></li>")
e = rep(e, "<li><b>Note.</b> A line of text tied to a symbol on a map, numbered N1, N2, and so on.</li>",
    "<li><b>Note.</b> A line of text tied to a symbol on a map, numbered N1, N2, and so on.</li><li><b>Data set.</b> Your answers and notes together. They drive the landscapes, the analysis, and the courses of action; nothing else does.</li>")
e = rep(e, 't && (t.textContent = "v375");', 't && (t.textContent = "v376");')
open(E, 'w').write(e); print('v376 applied')

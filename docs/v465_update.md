# v465 (15 Dec 2026): a place map's PDF shows both landscapes

STATUS: SHIPPED to main 15 Dec 2026, after his yes (19:50).

His ask (18:36): "The spatial pdf should show both the abstract map and the regular one - with terrain!"

- New page in the short report for place-map workbooks, ONE PLACE, TWO LANDSCAPES: the actual map (Esri satellite, roads, and
  names on real elevation, with no emotion color over it; his correction, 18:54) and the landscape the notes make (v447's Your landscape). Each is waited for until its map data is drawn; the page's own switch
  is put back after. If the real map cannot load, the caption says so.
- The landscape page opens on a stretch of the landscape the notes make; the story pages open on the actual map. The cover is the landscape the notes make.
- Map credits (Esri and others) are under each picture that uses them.
- Broadview: 10 pages. Line-map workbooks are unchanged.
- Tested with stand-in mountains and imagery (tests/v463short.py ... --land), since the real map servers cannot be reached from the test
  browser. Real Estes Park terrain needs his look on the live page.
- gsm-relief.js has a plain mode for this (D.plain), used only by the PDF. It was rebuilt from tools/relief/relief.js; the build without the
  change is byte-identical to the one that was live.

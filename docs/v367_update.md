# v367: map labels on phones

Gregory, 4 Dec 2026: approved the phone mockup (mockups/v365_map_labels_phone.png): "yes".

Only screens narrower than 560 px change. Desktop is pixel-identical (checked at 1280 px).

- HELP and HINDER are smaller (12 px) and sit at the left edge, outside the landscape. Still always visible.
- PRESENT and FUTURE sit at the two ends of the arrow line instead of running together ("PRESENTFUTURE").
- The landscape map is shorter on phones (240 px, was 300), so the empty band under it is gone and the emotion bar and
  WHAT THIS LANDSCAPE IS DOING move up. Taking Action card maps keep their 300 px height.
- HELP, HINDER, PRESENT and FUTURE keep a small clear space around them, so the PRESENT flag label no longer crowds HELP
  (at 390 px: 10 px apart; at 360 px: 7 px).

Source: tools/relief/relief.js; built to gsm-relief.js with three@0.187.0 (build of v366 source reproduced the live file
byte-identical first). Change: tools/patches/v367_map_labels_phone.diff. Check: tests/v367phone.py
(PREVIEW.js RELIEF.js WORKBOOK.json OUT.png WIDTH TAB), run at 360, 390 and 1280 on wb_1120, tabs 2 to 4, and on
the Broadview place map. No errors.

# v469 (16 Dec 2026): Reading the landscape

STATUS: HELD on branch v469-report (built on v466-report, so it holds v466 and v467 too), for his look.

His message, 16 Dec, 10:24:
- The caption under a quoted note reads "A note, in aggression". "Qualitative data:" is gone from it.
- Reading the landscape, pages 5 to 8 of the report, before At a glance: the whole landscape with eight kinds of ground numbered on it and which
  way is which; each kind up close (raised ground, ridges, hollows, holes, rock faces, rock screes, canyons, hinterlands); then energy, the pathways,
  how to read any landscape, and what carries no meaning. "What the colors and the ground mean" moved from the method page into it.
- One source, `GSM_SAYS.read`, for the report, the full record, and HOW TO READ THE LANDSCAPE, a fold under THE BARE LANDSCAPE.
- Every picture is the workbook's own landscape. relief.js `_marks()` finds where each kind of ground can be seen, from the numbers the land is drawn
  with, and `_see()` says where that falls in the picture. A kind that is not there is explained with no picture and said to be missing.
- The teaching pictures carry no road names (`noref`). On place maps the other 3D pictures still do, upside down when seen from the north.

Making the place report with real pictures: tools/preview/index.html?pics=1 (or ?pics=lesson for these pages only) in his Chrome, capture the column,
put it together as sheet.png, write pics.json from window.PICS, then tools/report/fill.py. No more pasting over finished pages.

# Making and checking the report PDFs

- `pdf.py WB.json [--whole] [--offline]` makes a report here, to /tmp/out_*.pdf. `dev.py` is its browser. `sheet.sh file.pdf out.jpg dpi columns` draws every page on one sheet.
- The paths inside point at /home/claude/tools (jspdf 2.5.1, leaflet, Questrial.ttf, node_modules) and /home/claude/bcm. Set those up first, or change them.
- dev.py draws STAND-IN hills and photo, because Esri is not reachable from this workspace. Good for layout and errors. Never show Gregory a place-map picture made this way.
- NEW (v469), use this: `fill.py WB.json pics.json sheet.png out.pdf`, with tools/preview/index.html?pics=1. See docs/v469_update.md.
- The older way. Real place pictures: open tools/preview/index.html in Gregory's Chrome (see the handoff). `swap_pictures.py` is how the v467 Broadview PDF he was sent was put together: screen captures of the preview's pages (1224 x 1584, three tiles a page) placed over the stand-in pictures. Its capture names and picture boxes fit that one run only; redo them for a new one. Needs pymupdf. Match captures by name, not by time.

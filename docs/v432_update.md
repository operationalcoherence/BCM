# v432 · two walk fixes

**No repeated told text.** THE STORY BEING TOLD HERE (cwTold, gsm-readable.js) is now worked out once per walk, in stop order. A stop whose text an earlier stop already showed takes its chapter's next unused part (ridge, then tell, then pos). If none is left, the stop shows no told block. This applies to every workbook, and a stop shows the same text however it is reached (slider, chips, Next). cwStart keeps the pathway's stops in CWK.S, and the cache is CWK.told.

**The map holds still.** As the walk opens, relief.js (capFix) fills the strip with every page of the pathway in turn and measures it: START, each stop, and each LOOKING AHEAD moment. The moments are read with D.onAhead(k, "text"), which returns the words without painting. The strip then keeps the tallest of those heights for the whole walk, capped at 45% of the window, and a taller page scrolls inside the strip. So the map's frame is set once and doesn't change through the stops or LOOKING AHEAD. The landscape, colors and camera are unchanged. The strip's filling is now shared by walkShow/aheadShow and the measuring (stopFill, aheadFill). walkEnd frees the height.

**Checks.** console.py fails if two stops on one pathway show the same told text, or if the map canvas changes size or place between pages of the walk. Both fail on v431 (fuel_break_20, wb_1120, wb_big) and pass on v432 on all six workbooks.

Version label: v432.

# v356 — Open workbook and Clear ask in a pop-out

- Open workbook: when a workbook is already on the device, "Open this workbook?" now pops out in the middle of the screen over a dimmed page, on whichever tab you are on. Before, the question sat inline on Mapping Context (the page jumped there, easy to miss), so Open seemed to do nothing. Replace loads the opened workbook in place of the old one.
- Clear: "Clear this workbook?" pops out the same way. Before, it appeared under the bottom buttons, often below the screen, so Clear seemed to do nothing. After Clear, the page reloads clean on Mapping Context, so nothing from the old workbook stays on screen.
- Both: Escape or a click outside the pop-out is the same as Keep.
- Shared helper `window.gsmModal(el, on)`.
- Test: tests/v356.py (23 PASS). matrix.py: no errors, word counts unchanged.

# v458 (15 Dec 2026): source strength

STATUS: SHIPPED to main 15 Dec 2026, after his yes (13:56) on the wording and on CHECK FIRST showing under FIRST MOVE.

Taking Action, Part 2, build 5. No new section or button. CHECK FIRST (v382) is rebuilt as a finding.

## How a card's notes are known (gsmTAStrength; gsmFind.strength, stated)
- A row per card: seen, told, documented, or assumed, counted for the whole card, its support, and its resistance; notes with no
  source are counted apart. Who to ask is placed (a voice with two notes or more, from two people when there are several).
- CHECK FIRST speaks, at most one line a card, where three notes or more have a source and most were told or assumed:
  - the whole card, by 10 points more than the workbook as a whole, or wholly
  - the side the card works from, by 20 points more, or wholly: support for a card that builds on it, resistance for a card that
    sets out to change it, both for "then reach those who read it the other way"
- Support: find someone who has seen it firsthand. Resistance: hear it from those who hold it, naming the voice.
- A card that changes resistance is never judged by its support.

## Fixed
- "Everything this card rests on is assumed" was said even when other notes on the card had no source.
- gsmFind.sources counted a note with no source as seen. It has its own place now.
- CHECK FIRST was folded inside "The full reading" since the slim card (v424). It shows under FIRST MOVE, where there is one.
- "Begin with the note that shows it" picks a note that was seen or is on record, where the card has one.
- CHECK FIRST is findable in search.

## Limits
- Silent on wb_1120 and the clinic: nothing there is told or assumed.
- The forecast and the pathways do not weigh sources.

## Checks
takey.json and takey.py (the lines match the finding, and are not folded away), v456lead.py (leader's copy).

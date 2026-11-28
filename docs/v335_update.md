# v335: a note's own words set how high or low its ground goes (line maps)

Gregory's ask (28 Nov 2026): have BCM read the note attached to an emotion and decide, in part, how high the highs
and how low the lows are. Mocked up first (today / recommended / stronger); he approved the recommended version.

## What changed

- `noteStrength(t)` in the relief engine (`gsm-readable.js`, next to `EMO`), exposed as `window.gsmNoteStrength`.
  It reads the note's words and returns a multiplier from 0.8 to 1.2 (1 = as before).
  - Raise: strength words (deeply, completely, furious, hate, adamant…), absolutes (never, always, refuse, period,
    no way), many people (everyone, nobody, the whole canyon…), dug-in time (for years, since 2019, every time),
    exclamation marks, and shouted words (not acronyms such as PTA or USFS).
  - Lower: soft words (somewhat, a little, mostly, hardly), hedges about the speaker's own stance (maybe, I guess,
    I think, starting to, warming up to), few people (some neighbours, a few residents, one or two owners), and an
    emotion on the move (for now, lately, used to, at the moment).
  - Each cue moves it 0.1. "may/might" are not counted (they describe events, e.g. "a clinic that may close
    again"). "May" mid-sentence is read as the month. "this kind of work" is not a softener. "doesn't always" is
    not an absolute. "not very / not really" counts as softer, not stronger.
- `buildTerrain`: each note's pull on the ground is multiplied by its strength; an indifference ridge stands
  higher or lower by its notes' average strength.
- `window.GSM_NO_STRENGTH = true` turns it off (for comparisons).

## Why 0.8 to 1.2

It keeps the ground order (acceptance, indifference, distrust, aggression, defiance). Distrust's strongest
(1 x 1.2) never sinks below aggression's softest (1.5 x 0.8), and aggression's strongest (1.5 x 1.2) never below
defiance's softest (3.4 x 0.8). The mock-up's wider range (0.5 to 1.8) broke this and was not used.

## Scope

Line maps only. Place maps are real land and are unchanged. It applies to every workbook, including the F8
combined map. No questions are asked of the user; a note with no such words keeps its old height. Colour and
text are unchanged.

## Checks

- matrix.py on clinic, fuel_break_20, wb_big, wb_one, wb_empty, wb_hostile, and the demo workbook: no page
  errors; word counts on every tab identical to v334.
- fuel_break_20: 20 of 200 notes change; the map barely moves (many notes, averaged). Clinic, wb_big, wb_cause:
  no notes change.
- Mock-up images rendered with reliefshot.py on an 11-note demo workbook.

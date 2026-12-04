# v365: research data for a follow-up paper, and the project leader's screens

Gregory, 4 Dec 2026: "#1-8 do it" (data for a follow-up paper to Vigneaux, 2026) and "#3 proceed" (leader UI fixes;
the map labels mocked up first).

## Research data (admin page, #bcmadmin)
- **Consent (opt-in).** The respondent's notice has an unticked box: Operational Coherence may study the landscape
  their notes make (emotions only, never name or words). Changeable any time in the project bar ("Operational Coherence
  may study my landscape…"); a change is sent at once. Stored in the workbook record's privacy (rc, rcAt). Privacy
  version 2026-12-04.1: respondents and leads are asked again; solo users are not. Lead notice and the full privacy page
  say so; WHAT WE DON'T DO amended. **Goes to the lawyer with the rest.**
- **Admin exports** honour "Only respondents who said yes to research" (on by default).
  - Spreadsheet: adds research consent, emotion × source (saw, told, record, assumed, unmarked), emotion changes (all,
    into or out of indifference, between distant emotions directly), rock-face notes and indifference-crossing notes
    (line maps, from note positions), Keep/Change/Drop, Two Ways answers, strategy/program switches, actions logged,
    goal revisions, first activity, minutes to grasp context (Q.1–Q.4), minutes designing (Q.5–Q.7), active days,
    stopped at.
  - Save emotion changes (CSV): one row per change of a note's emotion (from, to, heights, through indifference, days).
  - Save landscapes over time (CSV): one row per day a respondent's landscape changed.
- **Workbook:** a dated snapshot of the landscape once a day when it changes (C.ls: counts and lean per emotion, no
  words). Emotion history (eh), log, decisions, asks were already kept.
- **Projects:** each change to the shared goal is dated in goalRevs (never its words).

## Leader screens
- Reading copy: Keep/Change/Drop, Log it, Make it a program/strategy hidden (nothing is kept there).
- Project mode: the reading notice is one quiet line; Signed in as… only on the project list.
- One respondent: opens on them (no EVERY WORKBOOK block); "← All respondents"; one button family; "Delete their
  workbook" set apart in red. Stop taking answers matches.
- WHERE THEY AGREE AND SPLIT: whole phrases (no "…", up to 160 characters). Compare fold: one marker.
- EMOTION tile lists every emotion present. Larger tap targets on phones.

## Not in this version
- Map labels on phones (PRESENT/FUTURE run together; HELP/HINDER over the edge; empty space): mockup in
  mockups/v365_map_labels_phone.png, relief change in tools/patches/v365_map_labels_mockup_relief.js. Waiting on Gregory.

Tests: tests/v365.py (admin, 1100/390), tests/v365join.py (consent), tests/leadscan.py, tests/f8lead.py (goalRevs).

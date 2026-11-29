"""v342: the new goal prompt (Gregory's wording, 29 Nov 2026) and "people" -> "respondents" in the project
leader's screens. (The bare-landscape legend fold is in tools/relief/relief.js.)
Usage: python3 tools/patches/v342_bar_goal_respondents.py gsm-readable.js"""
import sys
P = sys.argv[1]; s = open(P).read()
def rep(a, b, n=1):
    global s
    c = s.count(a)
    assert c == n, (c, a[:90])
    s = s.replace(a, b)

# goal prompt, word for word as he gave it
rep("This is a starting goal: the right one may emerge as you work, so come back and rewrite it here when it does.",
    "This is a starting goal: the right one to pursue may emerge as you work, so come back and rewrite it here if it does.")

# leader screens: people -> respondents (person -> respondent)
R = [
 ("To lead a project, sign in with Google. People you invite don’t need an account", "To lead a project, sign in with Google. Respondents you invite don’t need an account"),
 ('"Made-up people, to look around"', '"Made-up respondents, to look around"'),
 ("A sample project: 20 made-up people and their notes", "A sample project: 20 made-up respondents and their notes"),
 ("The people you invite see this name.", "The respondents you invite see this name."),
 ("Whose views you want to hear. People choose one of these", "Whose views you want to hear. Respondents choose one of these"),
 ("Optional. People see this date on their workbook.", "Optional. Respondents see this date on their workbook."),
 ("so send it only to the people you want. Each person gets their own workbook.", "so send it only to the respondents you want. Each respondent gets their own workbook."),
 ("Each person who opens it gets their own workbook, with your goal and map", "Each respondent who opens it gets their own workbook, with your goal and map"),
 ("This deletes every workbook people saved in it", "This deletes every workbook respondents saved in it"),
 ('(rows.length === 1 ? " person" : " people") + " started"', '(rows.length === 1 ? " respondent" : " respondents") + " started"'),
 ("Taking answers. Each person’s workbook is sent to you", "Taking answers. Each respondent’s workbook is sent to you"),
 ("<b>Not taking answers.</b> People can still open their workbooks", "<b>Not taking answers.</b> Respondents can still open their workbooks"),
 ("Send the invite link below. Each person who opens it and chooses Begin", "Send the invite link below. Each respondent who opens it and chooses Begin"),
 ('"People’s work is sent again on their next save."', '"Respondents’ work is sent again on their next save."'),
 ('["people", "People"]', '["people", "Respondents"]'),
 ('(g.length === 1 ? " person" : " people") + " · "', '(g.length === 1 ? " respondent" : " respondents") + " · "'),
 ("How many of the ' + n + (n === 1 ? \" person\" : \" people\")", "How many of the ' + n + (n === 1 ? \" respondent\" : \" respondents\")"),
 ('who = typeof both === "string" ? both : a.xs.length + " people"', 'who = typeof both === "string" ? both : a.xs.length + " respondents"'),
 ("It is part of the situation as more than one person sees it.", "It is part of the situation as more than one respondent sees it."),
 ('(left === 1 ? " more person" : " more people")', '(left === 1 ? " more respondent" : " more respondents")'),
 ("No two people name the same thing in the same way yet.", "No two respondents name the same thing in the same way yet."),
 ("Each bar is something two or more people name in their own words: its length is how many people,", "Each bar is something two or more respondents name in their own words: its length is how many respondents,"),
 ('it.n + " people: "', 'it.n + " respondents: "'),
 ('" shared by the most people are shown; "', '" shared by the most respondents are shown; "'),
 ('(x.b.n === 3 ? "person uses" : "people use")', '(x.b.n === 3 ? "respondent uses" : "respondents use")'),
 ('(v.ppl === 1 ? " person" : " people")', '(v.ppl === 1 ? " respondent" : " respondents")'),
 ("Much of the landscape rests on what people expect rather than what they know.", "Much of the landscape rests on what respondents expect rather than what they know."),
 ('(V[v].length === 1 ? " person)" : " people)")', '(V[v].length === 1 ? " respondent)" : " respondents)")'),
 ("WHERE THEY AGREE and WHERE THEY SPLIT need at least two people", "WHERE THEY AGREE and WHERE THEY SPLIT need at least two respondents"),
 ("<summary>COMPARE TWO PEOPLE OR VOICES</summary>", "<summary>COMPARE TWO RESPONDENTS OR VOICES</summary>"),
 ('<div class="gtl">PEOPLE</div>', '<div class="gtl">RESPONDENTS</div>'),
 ('"People" + (ppl.length ?', '"Respondents" + (ppl.length ?'),
 ('aria-label="One person"', 'aria-label="One respondent"'),
 ('<option value="">One person</option>', '<option value="">One respondent</option>'),
 ('((M.n || 0) === 1 ? " person" : " people")', '((M.n || 0) === 1 ? " respondent" : " respondents")'),
 # the lead's privacy notice
 ("Leading a project means holding other people’s words.", "Leading a project means holding respondents’ words."),
 ('["People send you what they write.", "Everyone who answers through your invite link', '["Respondents send you what they write.", "Everyone who answers through your invite link'),
 ("Use them for this project only, and tell people before they start", "Use them for this project only, and tell respondents before they start"),
 ("Save as a file puts a person’s workbook on your device.", "Save as a file puts a respondent’s workbook on your device."),
 ('["Your invite link lets people in.", "Anyone holding it can answer. Share it only with the people you mean to ask.', '["Your invite link lets respondents in.", "Anyone holding it can answer. Share it only with the respondents you mean to ask.'),
 ("The people you invite can’t see each other’s workbooks", "The respondents you invite can’t see each other’s workbooks"),
]
for a, b in R: rep(a, b)
open(P, 'w').write(s); print('ok', len(R))

# the admin screen's project counts say the same
s = open(P).read()
for a, b in [('"people answering"', '"respondents answering"'), ("<th>PEOPLE</th>", "<th>RESPONDENTS</th>"), ('data-h="PEOPLE"', 'data-h="RESPONDENTS"')]:
    assert s.count(a) == 1, a
    s = s.replace(a, b)
open(P, 'w').write(s); print('ok admin')

# the bare landscape tells the 3D it is bare, so the 3D folds its legend and the emotion bar sits under the map
s = open(P).read()
a = "        BAREH && ((D.qpos = []), (D.read = []), (D.intro = []), (D.onGround = function (x, y) {"
assert s.count(a) == 1
s = s.replace(a, "        BAREH && ((D.bare = 1), (D.qpos = []), (D.read = []), (D.intro = []), (D.onGround = function (x, y) {")
open(P, 'w').write(s); print('ok bare')

# the bar first, right under the map; the reading box under it (so the bar doesn't move as the box changes)
s = open(P).read()
a = """          '<div class="brh"><div class="hd">WHAT THIS LANDSCAPE IS DOING</div><p class="em">Tap the landscape or a color in the bar to read it.</p></div>' +
          '<div class="brb">' +
          bar +
          '</div><div class="brl">' +
          lab +
          '</div><div class="brr">' +"""
assert s.count(a) == 1
s = s.replace(a, """          '<div class="brb">' +
          bar +
          '</div><div class="brl">' +
          lab +
          '</div><div class="brh"><div class="hd">WHAT THIS LANDSCAPE IS DOING</div><p class="em">Tap the landscape or a color in the bar above to read it.</p></div>' +
          '<div class="brr">' +""")
open(P, 'w').write(s); print('ok order')

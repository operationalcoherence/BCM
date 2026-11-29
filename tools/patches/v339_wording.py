"""v339: project copies say "the landscape", "the story", "their" instead of "your" (Gregory, 29 Nov 2026)."""
import sys
P = 'gsm-readable.js'; s = open(P).read()
def rep(a, b, n=1):
    global s
    c = s.count(a)
    assert c == n, (c, a[:80])
    s = s.replace(a, b)
rep('"Your landscape with the notes and questions removed: only the emotions from the notes you provided earlier. Before',
    'gsmWhose("Your landscape", "The landscape", "{who}’s landscape") + " with the notes and questions removed: only the emotions from the notes " + gsmWhose("you", "everyone", "they") + " provided earlier. Before')
rep('"<p><b>Where understanding turns into doing.</b> In what you have grasped (Q.1–Q.4), "',
    '"<p><b>Where understanding turns into doing.</b> In what " + gsmWhose("you have", "they have", "they have") + " grasped (Q.1–Q.4), "')
rep('"% of the force leans toward the goal; in what you would design (Q.5–Q.7), "',
    '"% of the force leans toward the goal; in what " + gsmWhose("you", "they", "they") + " would design (Q.5–Q.7), "')
rep('(gsmPlaceOnly() ? "Your plans carry " + (la > lc ? "more" : "less") + " resistance than the situation does (" : "Your plans sit on "',
    '(gsmPlaceOnly() ? gsmWhose("Your", "Their", "Their") + " plans carry " + (la > lc ? "more" : "less") + " resistance than the situation does (" : gsmWhose("Your", "Their", "Their") + " plans sit on "')
rep('"Each question\'s notes sit somewhere on this landscape, and where they sit says how that part of your thinking feels."',
    '"Each question\'s notes sit somewhere on this landscape, and where they sit says how that part of " + gsmWhose("your", "their", "their") + " thinking feels."')
rep('(LV.length ? " Your own answers already reach part of this: "', '(LV.length ? gsmWhose(" Your", " Their", " Their") + " own answers already reach part of this: "', 2)
rep('(NO.length ? " Nothing you would design yet answers "', '(NO.length ? " Nothing " + gsmWhose("you", "they", "they") + " would design yet answers "', 2)
rep("'<div class=\"plab\">YOUR LANDSCAPE, ONE QUESTION AT A TIME</div>",
    "'<div class=\"plab\">' + gsmWhose(\"YOUR\", \"THE\", \"THE\") + ' LANDSCAPE, ONE QUESTION AT A TIME</div>")
# the story heading on Pattern Analysis
rep('return "YOUR STORY SO FAR" === x.textContent.trim();', 'return /^(YOUR|THE) STORY SO FAR$/.test(x.textContent.trim());')
rep("sm.innerHTML = 'YOUR STORY SO FAR<span class=\"stsub\">What Pattern Analysis makes of your workbook: the story first, the evidence after.</span>';",
    "sm.innerHTML = gsmWhose(\"YOUR\", \"THE\", \"THE\") + ' STORY SO FAR<span class=\"stsub\">What Pattern Analysis makes of ' + gsmWhose(\"your workbook\", \"the project\", \"{who}’s workbook\") + ': the story first, the evidence after.</span>';")
rep("'<details class=\"fold\" open><summary>YOUR STORY SO FAR</summary>", "'<details class=\"fold\" open><summary>' + gsmWhose(\"YOUR\", \"THE\", \"THE\") + ' STORY SO FAR</summary>")
open(P, 'w').write(s); print('ok')

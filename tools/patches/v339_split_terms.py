"""v339: the kinds of split under WHERE THE READING SPLITS each say what they mean (Gregory, 29 Nov 2026:
"provide explanation for these terms")."""
P = 'gsm-readable.js'; s = open(P).read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
rep("""    sr &&
      SP.length &&
      (sr.outerHTML =
        "<div>" +
        kinds
          .map(function (x) {
            return '<span class="tsk">' + x + "</span>";
          })
          .join(" \\u00b7 ") +
        '</div><details""", """    sr &&
      SP.length &&
      (sr.outerHTML =
        '<div class="tskl">' +
        kinds
          .map(function (x) {
            return '<div><span class="tsk">' + x + "</span>" + (GSMSPLIT[x] ? ' <span class="tskd">' + GSMSPLIT[x] + "</span>" : "") + "</div>";
          })
          .join("") +
        '</div><details""")
# the plain meanings, next to GSMMEAN
rep("""  var GSMMEAN = {""", """  /* v339: what each kind of split means, in plain words */
  var GSMSPLIT = {
    "TWO PEOPLE, TWO SIDES": "The same thing is read as helping the goal by some people and as hindering it by others.",
    "THE HIDDEN CHANNELS": "The same thing carries one emotion where the situation is described (Q.1 to Q.4) and another in the plans (Q.5 to Q.7), so the plans may meet more, or less, resistance than they expect.",
    "PLACED ONE WAY, TIED THE OTHER": "A note placed on one side of the help and hinder line is tied, by its words or its links, to notes on the other side. Check which is right before acting on it.",
    "ONE IDEA UNDER TWO NAMES": "Two words that always turn up together, so they work as one idea: a move on one moves the other.",
  };
  var GSMMEAN = {""")
# the cards' own split lines get the meaning on hover-free small text too: keep them short; only the summary lists meanings
rep('"#gsm .tatst{', '"#gsm .tskl>div{margin:3px 0}#gsm .tskl .tskd{font-size:13px;color:#666;letter-spacing:0;text-transform:none;font-weight:400}#gsm .tatst{')
open(P, 'w').write(s); print('ok')

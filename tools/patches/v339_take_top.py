"""v339: Stop taking answers sits at the top of People (Gregory, 29 Nov 2026), not at the foot of every view."""
P = 'gsm-readable.js'; s = open(P).read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
rep("""      h += wr ? personHtml(wr) : (window.gsmLeadNav ? "" : tabsHtml()) + (dash.tab === "glance" ? readHtml() || '<div class="lh" style="margin-top:8px">Nothing to read yet: no workbook here could be read.</div>' : peopleHtml(rows));
    }
    h +=
      '<div class="lrow"><button type="button" class="lnk sm" data-l="dtake">' + (dash.taking ? "Stop taking answers" : "Start taking answers again") + "</button>" +
      '<span class="lh">' + (dash.taking ? "Stops new saves from everyone. You can start again at any time." : "People’s work is sent again on their next save.") + "</span></div>";
    return h + "</div>";""",
"""      h += wr ? personHtml(wr) : (window.gsmLeadNav ? "" : tabsHtml()) + (dash.tab === "glance" ? readHtml() || '<div class="lh" style="margin-top:8px">Nothing to read yet: no workbook here could be read.</div>' : takeHtml() + peopleHtml(rows));
    }
    return h + "</div>";
  }
  /* v339: at the top of People */
  function takeHtml() {
    return (
      '<div class="lrow etake"><button type="button" class="btn alt" style="width:auto;flex:none" data-l="dtake">' + (dash.taking ? "Stop taking answers" : "Start taking answers again") + "</button>" +
      '<span class="lh">' + (dash.taking ? "Stops new saves from everyone. You can start again at any time." : "People’s work is sent again on their next save.") + "</span></div>"
    );""")
open(P, 'w').write(s); print('ok')

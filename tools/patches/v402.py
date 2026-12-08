# v402: F1 S4 step 1. The story goes into gsmFind.story where its box is made; the PDF and admin read it there.
import sys
F = sys.argv[1] if len(sys.argv) > 1 else 'gsm-readable.js'
s = open(F).read()
def r(a, b, n=1):
    global s
    c = s.count(a)
    assert c == n, (c, a[:80])
    s = s.replace(a, b)

# 1. record helper; story meta kept in the module, not on window
r('''  var GSMFINDS = {}, GSMFINDQ = [];
''', '''  var GSMFINDS = {}, GSMFINDQ = [], GSMSMETA = null;
  /* F1 S4 (v402): the story is put into gsmFind.story where its box is made (intro, summary, and chapters as the
     builder wrote them, plus the summary metadata); the PDF and the admin read it here, not off the page */
  function gsmFindStory(box) {
    var h = function (el) { return el ? el.innerHTML : ""; };
    gsmFindPut("story", {
      intro: h(box.querySelector(".stsn")),
      summary: [].map.call(box.querySelectorAll(".evo > p"), h),
      stories: [].map.call(box.querySelectorAll(".story1"), function (x) {
        return { title: h(x.querySelector(".s1h")), text: [].map.call(x.querySelectorAll(".s1p > p"), h) };
      }),
      meta: GSMSMETA ? JSON.parse(JSON.stringify(GSMSMETA)) : null,
    }, "inferred");
  }
''')
r('window.gsmStoryMeta = {', 'GSMSMETA = {', 2)
# line-map story
r('''      "</details>";
    var rest = [].slice.call(mt.children).filter(function (c) {''', '''      "</details>";
    gsmFindStory(box);
    var rest = [].slice.call(mt.children).filter(function (c) {''')
# place-map story
r('''      "</div></details></div></details>";
    /* AT A GLANCE says what the system is doing */''', '''      "</div></details></div></details>";
    gsmFindStory(box);
    /* AT A GLANCE says what the system is doing */''')

# 2. admin: wait for and read the record
r('''      var pat = d && d.getElementById("gsm-pat"), lead = pat && pat.querySelector(".storylead details"), box = lead && lead.querySelector(".stories");
      if (!box && tries < 50) return;
      clearInterval(ast.timer);
      var M = null;
      try {
        M = box && fr.contentWindow.gsmStoryMeta ? JSON.parse(JSON.stringify(fr.contentWindow.gsmStoryMeta)) : null;
      } catch (e) {}
      var cut = { n: 0 }, out = null;
      if (box) {
        var tx = function (el) { return el ? el.textContent : ""; };
        out = {
          intro: astClean(tx(box.querySelector(".stsn")), G, cut),
          summary: [].map.call(box.querySelectorAll(".evo p"), function (x) { return astClean(x.textContent, G, cut); }).filter(Boolean),
          stories: [].map.call(box.querySelectorAll(".story1"), function (x) {
            return { title: tx(x.querySelector(".s1h")).trim(), text: [].map.call(x.querySelectorAll(".s1p p"), function (q) { return astClean(q.textContent, G, cut); }).filter(Boolean) };
          }),
          meta: M,
          left_out: cut.n,
        };
      }''', '''      var SR = null;
      try {
        SR = d && fr.contentWindow.gsmFind ? fr.contentWindow.gsmFind().story : null;
        SR = SR && SR.v ? JSON.parse(JSON.stringify(SR.v)) : null;
      } catch (e) {}
      if (!SR && tries < 50) return;
      clearInterval(ast.timer);
      var cut = { n: 0 }, out = null;
      if (SR) {
        /* F1 S4 (v402): from gsmFind.story; parsed inert, text only */
        var tx = function (h) { var t = document.createElement("template"); t.innerHTML = h || ""; return t.content.textContent; };
        out = {
          intro: astClean(tx(SR.intro), G, cut),
          summary: SR.summary.map(function (x) { return astClean(tx(x), G, cut); }).filter(Boolean),
          stories: SR.stories.map(function (x) {
            return { title: tx(x.title).trim(), text: x.text.map(function (q) { return astClean(tx(q), G, cut); }).filter(Boolean) };
          }),
          meta: SR.meta,
          left_out: cut.n,
        };
      }''')

# 3. PDF: story from the record
r('''    var ev = P.querySelector(".stories .evo");
    R.story = ev ? paras(ev) : [];
    R.storyLead = txt(P.querySelector(".stories .stsn"));
    if (!R.story.length) R.story = [].slice.call(P.querySelectorAll(".onel > p")).map(txt).filter(Boolean);
    R.stories = [].slice.call(P.querySelectorAll(".stories .story1")).map(function (s) {
      return { k: txt(s.querySelector(".s1h")), t: txt(s.querySelector(".s1p")) };
    }).filter(function (s) {
      return s.t;
    });''', '''    /* F1 S4 (v402): the story from gsmFind.story, not the page */
    var SR = window.gsmFind && window.gsmFind().story,
      hd = function (h) { var e = document.createElement("div"); e.innerHTML = h || ""; return e; };
    SR = SR && SR.v;
    R.story = SR ? SR.summary.map(hd).filter(function (e) { return !/^Which ways stay\\?$|^Is the goal/.test(e.textContent.trim()); }).map(function (e) { return txt(e); }).filter(Boolean) : [];
    R.storyLead = SR ? txt(hd(SR.intro)) : "";
    if (!R.story.length) R.story = [].slice.call(P.querySelectorAll(".onel > p")).map(txt).filter(Boolean);
    R.stories = (SR ? SR.stories : []).map(function (s) {
      return { k: txt(hd(s.title)), t: txt(hd("<p>" + s.text.join("</p><p>") + "</p>")) };
    }).filter(function (s) {
      return s.t;
    });''')
open(F, 'w').write(s)
print('ok')

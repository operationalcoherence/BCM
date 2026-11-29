"""v344: bar hover text; At a glance full screen with the bar; Revise goal on cards. (relief.js: encroachment,
cluster walk.)  Usage: python3 tools/patches/v344.py gsm-readable.js  (run on v343)"""
import sys
P = sys.argv[1]; s = open(P).read()
def rep(a, b, n=1):
    global s
    c = s.count(a)
    assert c == n, (c, a[:90])
    s = s.replace(a, b)

# --- the bars: the full sentences behind each one, on hover (Gregory, 29 Nov 2026)
rep("""#gsm-lead .rbl{min-width:0}""", """#gsm-lead .rbl{min-width:0;position:relative}#gsm-lead .rbtip{display:none;position:absolute;left:0;top:100%;z-index:30;width:min(460px,80vw);background:#fff;border:1px solid #222;box-shadow:0 4px 14px rgba(0,0,0,.18);padding:8px 10px;font-size:13px;line-height:1.45;color:#222;white-space:normal}#gsm-lead .rbl .rbtip b,#gsm-lead .rbtip b{display:inline;max-width:none;text-overflow:clip;font-size:inherit;font-weight:700;white-space:normal;overflow:visible}#gsm-lead .rbtip p{margin:0 0 6px;white-space:normal}#gsm-lead .rbtip p:last-child{margin:0}#gsm-lead a.rbr:hover .rbtip,#gsm-lead a.rbr:focus .rbtip{display:block}@media (hover:none){#gsm-lead a.rbr:hover .rbtip{display:none}}""")
rep("""<span class="rbl"><b>' + esc(it.lab) + '</b><small>' + esc(it.where) + '</small></span>""",
    """<span class="rbl"><b>' + esc(it.lab) + '</b><small>' + esc(it.where) + '</small>' + it.tip + '</span>""")
rep("""    items.forEach(function (it, i) {
      var p = {};
      it.i = i + 1;""", """    items.forEach(function (it, i) {
      var p = {};
      it.i = i + 1;
      /* the full sentences behind the bar, one per person (the same words once), for the hover */
      var seenS = {},
        L = (it.pair || it.xs || it.b.xs).filter(function (x) {
          var k = String(x.t).trim();
          return !seenS[k] && (seenS[k] = 1);
        });
      it.tip =
        '<span class="rbtip">' +
        L.slice(0, 3).map(function (x) { return "<p><b>" + esc(x.r.name) + "</b>" + (x.r.voice ? " · " + esc(x.r.voice) : "") + ": “" + hl(trim(x.t, 220), thing(it.b.w) ? null : it.b) + "”</p>"; }).join("") +
        (L.length > 3 ? "<p><i>…and " + (L.length - 3) + " more.</i></p>" : "") +
        "</span>";""")
rep("""          return { b: x.b, k: "split", how: x.how, body: splitItem(x), lab: label(x.b, x.pair),""",
    """          return { b: x.b, k: "split", how: x.how, pair: x.pair, body: splitItem(x), lab: label(x.b, x.pair),""")
rep("""            return { b: a.b, k: "agree", body: agreeItem(a), lab: label(a.b, a.xs),""",
    """            return { b: a.b, k: "agree", xs: a.xs, body: agreeItem(a), lab: label(a.b, a.xs),""")
open(P, 'w').write(s); print('ok bars')

# --- THE BARE LANDSCAPE in full screen carries its emotion bar (Landscape Analysis and the leader's At a glance)
s = open(P).read()
def rep2(a, b):
    global s
    assert s.count(a) == 1, a[:90]
    s = s.replace(a, b)
rep2("""        BAREH && ((D.bare = 1), (D.qpos = []), (D.read = []), (D.intro = []), (D.onGround = function (x, y) {
          return BAREGROUND ? BAREGROUND(x, y) : null;
        }));
        return D;""", """        BAREH && ((D.bare = 1), (D.qpos = []), (D.read = []), (D.intro = []), (D.onGround = function (x, y) {
          return BAREGROUND ? BAREGROUND(x, y) : null;
        }));
        /* v344: in full screen the emotion bar comes onto the map (tap a color to light its ground), and goes back after */
        BAREH &&
          (D.onFs = function (on, w) {
            var root = (host.closest && host.closest(".gtbare")) || host.parentNode || host,
              bb = root.querySelector(".brb"),
              bl = root.querySelector(".brl");
            if (!bb) return;
            if (on) {
              var ov = host._fsbar || (host._fsbar = document.createElement("div"));
              ov.className = "brfs";
              ov.innerHTML = '<div class="brfh">THE FORCE ON THIS LANDSCAPE, BY EMOTION <span>Tap a color to light its ground.</span></div>';
              bb._home || (bb._home = document.createComment("bar"));
              bb.parentNode.insertBefore(bb._home, bb);
              ov.appendChild(bb);
              bl && ov.appendChild(bl);
              w.appendChild(ov);
            } else if (bb._home && bb._home.parentNode) {
              bb._home.parentNode.insertBefore(bb, bb._home);
              bl && bb._home.parentNode.insertBefore(bl, bb._home);
              bb._home.parentNode.removeChild(bb._home);
              host._fsbar && host._fsbar.parentNode && host._fsbar.parentNode.removeChild(host._fsbar);
            }
          });
        return D;""")
rep2(""".gtbare .brb{display:flex;height:22px;margin:12px 0 4px;border:1px solid #222}""",
     """.gtbare .brb{display:flex;height:22px;margin:12px 0 4px;border:1px solid #222}.gtbare .brfs{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);width:min(760px,calc(100% - 32px));box-sizing:border-box;background:rgba(255,255,255,.92);border:1px solid #222;padding:8px 12px 6px;z-index:6;font-family:Questrial,Helvetica,Arial,sans-serif}.gtbare .brfs .brb{margin:4px 0}.gtbare .brfh{font-size:11.5px;letter-spacing:.12em;font-weight:700;color:#111}.gtbare .brfh span{letter-spacing:0;font-weight:400;color:#666;margin-left:6px}""")

# --- the leader's At a glance: full screen fills the window, not just the frame
rep2("""      var fit = function () {
        hide();
        fold();
        fr.style.height = Math.ceil(box.getBoundingClientRect().height) + 14 + "px";
      };""", """      var fit = function () {
        if (peek.fs) return;
        hide();
        fold();
        fr.style.height = Math.ceil(box.getBoundingClientRect().height) + 14 + "px";
      };
      /* v344: the map's full screen happens inside the frame; the frame follows it to the whole window */
      try {
        var keep = "";
        new fr.contentWindow.MutationObserver(function () {
          var on = rel.classList.contains("fs");
          if (on === !!peek.fs) return;
          peek.fs = on;
          if (on) {
            keep = fr.style.cssText;
            fr.style.cssText = "position:fixed;inset:0;width:100vw;height:100vh;z-index:2147483000;border:0;display:block;background:#fff";
            document.documentElement.style.overflow = "hidden";
          } else {
            fr.style.cssText = keep;
            document.documentElement.style.overflow = "";
            fit();
          }
        }).observe(rel, { attributes: true, attributeFilter: ["class"] });
      } catch (e) {}""")
open(P, 'w').write(s); print('ok fs')

# the bar answers taps wherever it is (in full screen it sits on the map); there it also shows a one-line reading
s = open(P).read()
def rep3(a, b):
    global s
    assert s.count(a) == 1, a[:90]
    s = s.replace(a, b)
rep3("""        out.addEventListener("click", function (ev) {
          var t = ev.target.closest && ev.target.closest("[data-k]");
          if (!t) return;
          var k = +t.getAttribute("data-k");
          if (k === lit) return void light(-1);
          whole(k);
          light(k);
        });""", """        var onBar = function (ev) {
          var t = ev.target.closest && ev.target.closest("[data-k]");
          if (!t) return;
          ev.stopPropagation();
          var k = +t.getAttribute("data-k"),
            fr = t.closest && t.closest(".brfs"),
            line = fr && fr.querySelector(".brfr");
          if (k === lit) return void (light(-1), line && (line.textContent = ""));
          whole(k);
          light(k);
          line && (line.textContent = NM[k] + ": " + [].map.call(here.querySelectorAll(".k"), function (x) { return x.textContent; }).join(" · ") + ". " + ((here.querySelector("p") || {}).textContent || ""));
        };
        out.addEventListener("click", onBar);
        [".brb", ".brl"].forEach(function (q) {
          var e = out.querySelector(q);
          e && e.addEventListener("click", onBar);
        });""")
rep3("""              ov.innerHTML = '<div class="brfh">THE FORCE ON THIS LANDSCAPE, BY EMOTION <span>Tap a color to light its ground.</span></div>';""",
     """              ov.innerHTML = '<div class="brfh">THE FORCE ON THIS LANDSCAPE, BY EMOTION <span>Tap a color to light its ground.</span></div><div class="brfr"></div>';""")
rep3(""".gtbare .brfs{position:absolute;left:50%;bottom:16px;""", """.gtbare .brfr{font-size:13px;line-height:1.4;color:#222;margin:4px 0 0}.gtbare .brfr:empty{display:none}.gtbare .brfs{position:absolute;left:50%;bottom:44px;""")
open(P, 'w').write(s); print('ok bar taps')

# --- Revise goal, on every Taking Action card (Gregory, 29 Nov 2026): rewrite the goal in place; the courses of
#     action and every map are read again from it
s = open(P).read()
def rep4(a, b):
    global s
    assert s.count(a) == 1, a[:90]
    s = s.replace(a, b)
rep4("""    var sp = document.createElement("div");
    sp.className = "tastrip";
    sp.innerHTML = h;""", """    gsmGoalEditable() && (h += '<div class="tagoalr"><button type="button" class="tagoal">Revise goal</button><span class="tagoalh">The right goal can emerge as you work. Rewrite it here and every course of action and map is read again.</span></div>');
    var sp = document.createElement("div");
    sp.className = "tastrip";
    sp.innerHTML = h;""")
rep4("""  function gsmTALayer(c, open) {""", """  /* v344: the goal can be rewritten here only where it is the person's own (not a respondent's, not a reading copy) */
  function gsmGoalEditable() {
    var g = document.querySelector("#gsm textarea.goal");
    return !!g && !g.readOnly && !window.GSM_PEEK && !/[#&]bcmread=/.test(location.hash || "");
  }
  document.addEventListener("click", function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest("#gsm .tagoal, #gsm .tagsave, #gsm .tagcancel") : null;
    if (!b) return;
    ev.preventDefault();
    var row = b.closest(".tagoalr"),
      g = document.querySelector("#gsm textarea.goal");
    if (!row || !g) return;
    if (b.classList.contains("tagoal")) {
      var ed = row.querySelector(".tagoaled");
      if (ed) return void ed.parentNode.removeChild(ed);
      ed = document.createElement("div");
      ed.className = "tagoaled";
      ed.innerHTML = '<label class="tsl">THE GOAL</label><textarea rows="3"></textarea><div class="tagbtns"><button type="button" class="tagsave">Save the goal and read again</button><button type="button" class="tagcancel">Cancel</button></div>';
      ed.querySelector("textarea").value = g.value;
      row.appendChild(ed);
      ed.querySelector("textarea").focus();
      return;
    }
    if (b.classList.contains("tagcancel")) {
      var e0 = row.querySelector(".tagoaled");
      return void (e0 && e0.parentNode.removeChild(e0));
    }
    var nv = String((row.querySelector(".tagoaled textarea") || {}).value || "").trim();
    if (!nv || nv === g.value.trim()) {
      var e1 = row.querySelector(".tagoaled");
      return void (e1 && e1.parentNode.removeChild(e1));
    }
    g.value = nv;
    g.dispatchEvent(new Event("input", { bubbles: true }));
    g.dispatchEvent(new Event("change", { bubbles: true }));
    /* read Taking Action again from the new goal; the other pages read it when they open */
    /* the note is placed again after Taking Action redraws itself, and stays 9 seconds */
    var until = Date.now() + 9000,
      first = true;
    window.gsmTab && setTimeout(function () { window.gsmTab(4); }, 60);
    var put = function () {
      var old = document.querySelector("#gsm .tagdone");
      if (Date.now() > until) return void (old && old.parentNode.removeChild(old));
      if (!old) {
        var m = document.createElement("div");
        m.className = "tagdone";
        m.setAttribute("role", "status");
        m.textContent = "Goal revised. The courses of action and every map are read again from it.";
        var fc = document.querySelector("#gsm .coa");
        if (fc && fc.parentNode) {
          fc.parentNode.insertBefore(m, fc);
          if (first) {
            first = false;
            try { m.scrollIntoView({ block: "center" }); } catch (e) {}
          }
        }
      }
      setTimeout(put, 400);
    };
    setTimeout(put, 300);
  });
  function gsmTALayer(c, open) {""")
open(P, 'w').write(s); print('ok goal')

s = open(P).read()
a = """#gsm .tastrip>div{margin:3px 0}"""
assert s.count(a) == 1
s = s.replace(a, a + """#gsm .tagoalr{margin:8px 0 2px!important;display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px}#gsm .tagoal,#gsm .tagsave,#gsm .tagcancel{font:13.5px Questrial,Helvetica,Arial,sans-serif;color:#111;background:#fff;border:1.5px solid #222;border-radius:18px;padding:5px 14px;cursor:pointer}#gsm .tagsave{background:#111;color:#fff}#gsm .tagoal:hover,#gsm .tagcancel:hover{background:#f2f2ef}#gsm .tagoalh{font-size:12.5px;color:#666;line-height:1.4;flex:1 1 220px}#gsm .tagoaled{flex:1 0 100%;margin:4px 0 2px}#gsm .tagoaled textarea{display:block;width:100%;box-sizing:border-box;font:15px/1.45 Questrial,Helvetica,Arial,sans-serif;border:1.5px solid #222;padding:8px 10px;margin:4px 0 8px}#gsm .tagbtns{display:flex;gap:8px;flex-wrap:wrap}#gsm .tagdone{border:1.5px solid #111;background:#f7f5ef;padding:10px 14px;margin:10px 0 14px;font-size:15px}""")
open(P, 'w').write(s); print('ok goal css')

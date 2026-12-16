"""v468, second part: share my landscape only (Gregory, 16 Dec 2026, 10:46). Run after v468.py, from the repo root."""
F = 'gsm-readable.js'; s = open(F, encoding='utf8').read()
def sub(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:90]); s = s.replace(a, b)
# 1. how strongly a note is put: read outside the 3D block too, and from marks where the words were taken off
i = s.index('    var STR_UP = [\n'); e = '    window.gsmNoteStrength = noteStrength;\n'; j = s.index(e)
blk = s[i:j]; s = s[:i] + '    var noteStrength = window.gsmNoteStrength;\n' + s[j + len(e):]
blk = blk.replace('''      var s = String(t || "").replace(/[‘’]/g, "'"),''', '''      /* v468: a landscape shared without its words: each mark is 0.05 up or down */
      var k = /^▮▮▮(▴+|▾+)?$/.exec(String(t || ""));
      if (k) return k[1] ? 1 + (k[1][0] === "▴" ? 0.05 : -0.05) * Math.min(4, k[1].length) : 1;
      var s = String(t || "").replace(/[‘’]/g, "'"),''')
assert 'a landscape shared' in blk
HEAD = '''/* v468: how strongly a note holds its emotion (v335), here so the 3D landscape and gsmLand below read it the same way */
!(function () {
''' + blk + '''    window.gsmNoteStrength = noteStrength;
})();
/* v468 (Gregory, 16 Dec 2026: "My goal is to collect bare landscape maps from each project"): a workbook's landscape with no
   words in it, for people who share only that. Built from a list of what may go, never by leaving things out.
   gsmLand(w): what is sent. q: which questions are answered. m, p: notes with an emotion only: question, place, emotion, what it
   rests on, voice as a number, and how strongly it is put, as marks. Place maps are moved off their real location and outlines
   are dropped. eh: each note's emotions by day. ls: the daily counts.
   gsmLand.open(o): the same as a workbook BCM can read, with ▮▮▮ where there were words. */
!(function () {
  var M = "▮▮▮", ARR = function (x) { return Array.isArray(x) ? x : []; }, has = function (t) { return !!String(t == null ? "" : t).trim(); },
    day = function (t) { return /^\\d{4}-\\d\\d-\\d\\d/.test(String(t || "")) ? String(t).slice(0, 10) : null; },
    em = function (e) { return "number" == typeof e && e >= 0 && e < 5 ? e : null; }, num = function (x) { return isFinite(+x) ? +x : 0; };
  function land(w) {
    /* gsmDeId moves the place map and numbers the voices; only numbers are taken from what it returns */
    var d = window.gsmDeId(w), ids = {}, n = 0, V = {}, vn = 0,
      notes = function (L, src, place) {
        return ARR(L).map(function (x, i) {
          if (em(x[5]) === null) return null;
          var o = ARR(src)[i], t = o && has(o[3]) ? Math.round((window.gsmNoteStrength(o[3]) - 1) / 0.05) : 0, v = /^Voice \\d+$/.test(x[7] || "") ? x[7] : x[7] === "Mine" ? "Mine" : null,
            k = "n" + ++n;
          has(x[8]) && (ids[x[8]] = k);
          v && v !== "Mine" && (V[v] = V[v] || "Voice " + ++vn) && (v = V[v]);
          var c = [num(x[0]), num(x[1]), num(x[2]), t, null, x[5], "number" == typeof x[6] && x[6] >= 0 && x[6] < 4 ? x[6] : null, v, k];
          place && x.length > 10 && "number" == typeof x[9] && c.push(x[9], num(x[10]));
          return c;
        }).filter(Boolean);
      },
      keep = function (L) { return ARR(L).filter(Array.isArray); };
    var P = w.p || {}, dp = d.p || {}, o = { land: 1, sv: 2, g: has(w.goal) ? 1 : 0, q: [0, 1, 2, 3, 4, 5, 6].map(function (i) { return has(ARR(w.a)[i]) ? 1 : 0; }), view: w.view === "place" ? "place" : "line",
      m: notes(d.m, keep(w.m), false), p: notes(dp.m, keep(P.m), true), z: dp.c ? num(dp.c[2]) || 14 : 0, r: "number" == typeof dp.reach ? dp.reach : null, eh: {}, ls: [] };
    Object.keys(w.eh || {}).forEach(function (id) {
      ids[id] && (o.eh[ids[id]] = ARR(w.eh[id]).filter(Array.isArray).map(function (h) { return [day(h[0]), em(h[1])]; }));
    });
    ARR(w.ls).forEach(function (l) {
      var f = function (x) { return [0, 1, 2, 3, 4].map(function (i) { return num(ARR(x)[i]); }); };
      l && day(l.d) && o.ls.push({ d: day(l.d), n: num(l.n), c: f(l.c), h: f(l.h), map: l.map === "place" ? "place" : l.map === "line" ? "line" : "" });
    });
    return o;
  }
  land.open = function (o) {
    var wd = function (L) { return ARR(L).filter(Array.isArray).map(function (x) { var c = x.slice(), k = Math.max(-4, Math.min(4, Math.round(num(c[3])))); c[3] = M + (k > 0 ? "▴" : "▾").repeat(Math.abs(k)); return c; }); },
      w = { land: 1, sv: 2, goal: o.g ? M : "", a: [0, 1, 2, 3, 4, 5, 6].map(function (i) { return ARR(o.q)[i] ? M : ""; }), m: wd(o.m), p: { m: wd(o.p) }, voices: [], links: [], log: [], others: [], who: "", fig: {}, view: o.view === "place" ? "place" : "line", eh: o.eh || {}, ls: ARR(o.ls) };
    w.m.concat(w.p.m).forEach(function (x) { has(x[7]) && w.voices.indexOf(x[7]) < 0 && w.voices.push(x[7]); });
    w.p.m.length && ((w.p.loc = { name: "", lat: 0, lng: 0 }), (w.p.c = [0, 0, num(o.z) || 14]), (w.p.name = ""), o.r != null && (w.p.reach = o.r));
    return w;
  };
  window.gsmLand = land;
})();
'''
s = HEAD + s
# 2. the notices
a = s.index('        ["BCM counts workbooks, not people.",'); b = s.index('\n', a)
s = s[:a] + '''["What BCM receives.", "BCM adds one to a daily total when a workbook is started, when all seven questions are answered, and when its first PDF is made. Those totals say nothing about you. If you choose to share, we also receive your bare landscape (the emotions and where they sit, without your words) or your whole workbook with identifying details taken out. If you don’t share, we receive only the totals. They are kept in Google Firebase, a database service, in the United States. Google sees your device’s internet address, as any website does; we don’t."],''' + s[b:]
sub('We cannot see your work unless you choose Share my workbook, which has its own notice.', 'We cannot see your work unless you choose to share it, which has its own notice.')
a = s.index('      h: "SHARE YOUR WORKBOOK WITH OPERATIONAL COHERENCE"'); b = s.index('        ["What this can miss.", "The removal', a)
s = s[:a] + '''      h: "SHARE WITH OPERATIONAL COHERENCE",
      d: "This is your choice. Share only your landscape, your whole workbook, or nothing. BCM works the same either way.",
      L: [
        ["Share my landscape.", "Sends the bare landscape your notes make, with no words: each emotion, where it sits and for which question, how strongly it is put, what you based it on, its voice as a number, and how the emotions change from day to day. It also says which of the questions are answered, and whether there is a goal. Never your goal, answers, notes, or name, or where your map really is."],
        ["Share my whole workbook.", "Sends that and your words: your goal, answers, and notes, what you do on Taking Action, and when you made changes. We learn the most from this."],
        ["Either way.", "Your own workbook only, never a project you lead or join. It is sent as you work, about every 30 seconds. We receive a numbered workbook, not your name. Your own workbook isn’t changed."],
        ["What is taken out of a whole workbook first.", "Before anything leaves this device, BCM takes out names (yours and anyone else’s), places, addresses, the location of your map, organizations, email addresses, phone numbers, web links, dates written as numbers, and long numbers. Voices are sent as Voice 1, Voice 2, and so on."],
''' + s[b:]
sub('["What this can miss.", "The removal follows', '["What that can miss.", "The removal follows')
sub('"The BCM administrator at Operational Coherence, who can also save a copy as a file. Nobody else who uses BCM can see it."', '"The BCM administrator at Operational Coherence, who can also save a copy as a file. Nobody else who uses BCM can see it."')
sub('"You need no account. Pause sharing stops sending at any time. Stop sharing deletes', '"You need no account. You can change what you share or pause it at any time. Stop sharing deletes')
sub('We don’t publish your workbook itself, sell it, or pass it on."', 'We don’t publish your workbook itself, sell what you share, or pass it on."')
sub('where you have shared your own workbook with us, and,', 'where you have shared your own landscape or workbook with us, and,')
sub('<div class="pvs">SHARING YOUR OWN WORKBOOK</div>', '<div class="pvs">SHARING WHEN YOU WORK ON YOUR OWN</div>')
sub('''\'<div class="pvr"><button type="button" class="pvok" data-pv="ok">' + (kind === "share" ? "Share my workbook" : kind''',
    '''\'<div class="pvr">' + (kind === "share" ? '<button type="button" class="pvok" data-pv="land">Share my landscape</button>' : "") + '<button type="button" class="pvok' + (kind === "share" ? " pvalt" : "") + '" data-pv="ok">' + (kind === "share" ? "Share my whole workbook" : kind''')
sub('    "#gsm-priv .pvlnk{', '    "#gsm-priv .pvalt{background:#fff;color:#111}" +\n    "#gsm-priv .pvlnk{')
sub('      if (k === "ok") {\n        kind === "research"', '      if (k === "ok" || k === "land") {\n        kind === "research"')
sub('        done && done();\n      } else if (k === "full")', '        done && done(k === "land" ? "land" : "full");\n      } else if (k === "full")')
# 3. sharing
sub('      .then(function (u) {\n        return window.gsmF8.fs().then(function (F) {\n          /* paused', '      .then(function (u) {\n        return window.gsmF8.fs().then(function (F) {\n          /* paused') 
sub('          if (!now || now.paused) throw { code: "bcm-held" };', '          if (!now || now.paused || isL(now) !== isL(me0)) throw { code: "bcm-held" };')
sub('data: { fmt: "bcm-workbook", sv: w.sv || 2, json: JSON.stringify(window.gsmDeId(w)), privacy:', 'data: { fmt: isL(now) ? "bcm-landscape" : "bcm-workbook", sv: w.sv || 2, json: JSON.stringify(isL(now) ? window.gsmLand(w) : window.gsmDeId(w)), privacy:')
sub('    var h = hash(s + "|d1|rc" + rc());\n', '    /* v468: a landscape with no emotion in it yet is nothing to send */\n    if (isL(me) && !me.at && !lands(w)) return tick();\n    var me0 = me, h = hash(s + "|d1|rc" + rc() + (isL(me) ? "|land" : ""));\n')
sub('  function rc() {\n    return (window.gsmPrivacy && (window', '''  /* v468: only the landscape, or the whole workbook (everyone who shared before v468) */
  function isL(x) {
    return !!x && x.kind === "land";
  }
  function lands(w) {
    var o = w ? window.gsmLand(w) : null;
    return o ? o.m.length + o.p.length : 0;
  }
  function rc() {
    return (window.gsmPrivacy && (window''')
sub('flight ? "Saving…" : "Nothing sent yet.";', 'flight ? "Saving…" : isL(me) && !lands(read()) ? "Nothing to send yet: no note has an emotion." : "Nothing sent yet.";')
sub('''SHARING WITH OPERATIONAL COHERENCE</div><div class="jst">''', '''SHARING ' + (isL(me) ? "YOUR LANDSCAPE" : "YOUR WORKBOOK") + ' WITH OPERATIONAL COHERENCE</div><div class="jst">''')
sub('''        '<button type="button" class="lnk sm" data-s="stop">Stop sharing</button></div>' +''', '''        (k === "notice" ? "" : '<button type="button" class="lnk sm" data-s="notice">Change what I share</button>') +
        '<button type="button" class="lnk sm" data-s="stop">Stop sharing</button></div>' +''')
sub('''    if (!o) return "<p>Nothing yet. Your workbook is empty.</p>";''', '''    if (!o) return "<p>Nothing yet. Your workbook is empty.</p>";
    if (isL(me)) return '<p class="jh">Your landscape, exactly as it is sent. There are no words of yours in it: numbers, the method’s own labels, and the days the emotions changed. In each note (m on the problem map, p on the place map) the numbers are the question, where it sits, how strongly it is put, the emotion, and what it rests on.</p><p>' + esc(JSON.stringify(window.gsmLand(w)).replace(/\\],\\[/g, "],\\n[")) + "</p>";''')
sub('''"Your work is kept on this device, and a copy is shared with Operational Coherence."''', '''isL(me) ? "Your words are kept on this device. Only your landscape is shared with Operational Coherence." : "Your work is kept on this device, and a copy is shared with Operational Coherence."''')
sub('    window.gsmPrivacy.show("share", function () {\n      var w = read();\n', '    window.gsmPrivacy.show("share", function (how) {\n      var w = read();\n')
sub('|| "", paused: false, sent: "", at: 0 };\n      putMe();\n      st.msg = "";\n      st.problem', '|| "", paused: false, sent: "", at: 0 };\n      /* v468: changing it replaces the copy already shared */\n      me.kind !== how && ((me.kind = how), (me.sent = ""));\n      putMe();\n      st.msg = "";\n      st.problem')
sub('SHARE YOUR WORKBOOK</div>Working on your own? You can choose to share your workbook with Operational Coherence, to help improve BCM. Nothing is sent unless you do.',
    'SHARE YOUR LANDSCAPE OR WORKBOOK</div>Working on your own? You can choose to share your landscape, without your words, or your whole workbook with Operational Coherence, to help improve BCM. Your work stays on this device unless you do.')
sub('data-s="go">Share my workbook</button>', 'data-s="go">Choose what to share</button>')
# 4. the admin page
sub('''    w && w.app && w.data && (w = w.data);
    if (!w || typeof w !== "object") return r;''', '''    w && w.app && w.data && (w = w.data);
    w && w.land && !w.a && (w = window.gsmLand.open(w));
    if (!w || typeof w !== "object") return r;''')
sub('''    w && w.app && w.data && (w = w.data);
    return w && typeof w === "object" ? w : null;
  }
  var EMN = [''', '''    w && w.app && w.data && (w = w.data);
    w && w.land && !w.a && (w = window.gsmLand.open(w));
    return w && typeof w === "object" ? w : null;
  }
  var EMN = [''')
sub('st.W.push({ pid: id, solo: 1, uid: d.id,', 'st.W.push({ pid: id, solo: 1, land: !!(x.data && x.data.fmt === "bcm-landscape"), uid: d.id,')
sub('  function stBtn(b, pid, i, rc) {\n    if (!b.n) return "";\n', '  function stBtn(b, pid, i, rc) {\n    if (!b.n) return "";\n    if (i >= 0 && (respOf(pid)[i] || {}).land) return \'<span class="ev abn">Shared without words, so there is no story.</span>\';\n')
sub('(!st.research || w.rc === "yes") && bareOf([w.w]).n && L.push(', '!w.land && (!st.research || w.rc === "yes") && bareOf([w.w]).n && L.push(', 2)
sub('<th>RESEARCH</th><th>LAST CHANGE</th><th></th></tr></thead><tbody>\' +\n      R.map(function (w) {\n        var p', '<th>SHARED</th><th>RESEARCH</th><th>LAST CHANGE</th><th></th></tr></thead><tbody>\' +\n      R.map(function (w) {\n        var p')
sub('''w.notes + "</td>" + '<td data-h="RESEARCH">\'''', '''w.notes + "</td>" + '<td data-h="SHARED">' + (w.land ? "Landscape" : "Workbook") + "</td>" + '<td data-h="RESEARCH">\'''')
sub('''"<td>" + (w.w ? '<button''', '''"<td>" + (w.land ? '<span class="ev">Under BARE LANDSCAPES</span>' : w.w ? '<button''')
sub('''sharing notice, give them this link: \'''', '''sharing notice, give them this link: \'''')
sub('    o.links = b.links;\n', '    o.links = b.links;\n    var bareOnly = (x.ws || []).length && x.ws.every(function (w) { return w.land; });\n    o.shared = x.p.solo ? (bareOnly ? "landscape only" : "whole workbook") : "";\n')
sub('    o.stopped_at = one ? D.stop : "";\n', '''    o.stopped_at = one ? D.stop : "";
    /* v468: not shared, which is not the same as none */
    bareOnly && "links decisions_keep decisions_change decisions_drop two_ways_both_stay two_ways_only_1 two_ways_only_2 two_ways_hidden strategy_program_switches actions_logged goal_revisions first_activity minutes_to_grasp_context minutes_designing active_days".split(" ").forEach(function (k) { o[k] = ""; });
''')
open(F, 'w', encoding='utf8').write(s)

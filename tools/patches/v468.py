"""v468: anonymous daily counts of workbooks started, finished, and exported. Run from the repo root on gsm-readable.js."""
import re
F = 'gsm-readable.js'; s = open(F, encoding='utf8').read()
def sub(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:80]); s = s.replace(a, b)
s, k = re.subn(r't\.textContent = "v\d+"', 't.textContent = "v468"', s); assert k == 1
# the notice
sub('are saved only in this browser. Nothing is sent to Operational Coherence or anyone else, and nobody signs in. We cannot see your work unless',
    'are saved only in this browser, and nobody signs in. We cannot see your work unless')
sub('''        ["Only a file you choose leaves it.", ''',
    '''        /* v468 */
        ["BCM counts workbooks, not people.", "BCM adds one to a daily total when a workbook is started, when all seven questions are answered, and when its first PDF is made. Nothing else is sent: not your goal, answers, notes, maps, or name, and no number that marks you or your workbook. The totals are kept in Google Firebase, a database service, in the United States. Google sees your device’s internet address, as any website does; we don’t."],
        ["Only a file you choose takes your work off it.", ''')
sub('list(o.L.slice(0, 3))', 'list(o.L.slice(0, -1))')
sub('var V = "2026-12-15.4",\n    DATE = "2026-12-15"', 'var V = "2026-12-16.1",\n    DATE = "2026-12-16"')
sub('  var VK = { solo: "2026-12-15.3"', '  /* v468: the solo notice says what is counted, so it is asked again; the others are unchanged */\n  var VK = { solo: "2026-12-16.1"')
# the PDF
sub('      doc.save(nm);\n', '      doc.save(nm);\n      window.gsmTally && window.gsmTally(true);\n')
# the counter
TALLY = r'''/* v468 (Gregory, 16 Dec 2026): count workbooks started, finished, and exported, so use can be seen without seeing anyone's work.
   One document a day, tally/{yyyy-mm-dd}, holding three totals. Each workbook adds one to each total once, remembered on the
   device only. No sign-in, no identifier, no content, and no Firebase script: one plain request that says "add one".
   Started: something is written in it. Finished: all seven questions answered. Exported: its first PDF.
   Not counted: anything before the solo notice is agreed, respondents and project readings (the admin page has those), workbooks
   holding other people's answers, any other website, automated browsers, and a browser the admin has signed in on. */
!(function () {
  var OFF = "groundsmith-web-tallyoff", KEY = "groundsmith-web-tally", S = "groundsmith-web-v1", DB = "projects/the-bear-canyon-method/databases/(default)/documents",
    busy = false, wait = 0, fails = 0;
  window.gsmTallyOff = function () { try { localStorage.setItem(OFF, "1"); } catch (e) {} };
  if (window.gsmJoin || window.gsmRead || window.GSM_PEEK || window.top !== window || navigator.webdriver === true || /[?&#]bcmadmin\b/.test(location.search + location.hash) || !/^(www\.)?operationalcoherence\.com$/.test(location.hostname)) return;
  function get(k) { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } }
  function has(t) { return !!String(t == null ? "" : t).trim(); }
  function check(pdf) {
    var P = window.gsmPrivacy;
    if (!P || P.need("solo") || get(OFF)) return;
    var w = get(S);
    if (!w || !w.wid || (Array.isArray(w.others) && w.others.length)) return;
    var T = get(KEY) || {}, d = T[w.wid] || "", a = (Array.isArray(w.a) ? w.a : []).slice(0, 7).filter(has).length;
    /* a PDF made while offline is remembered, and counted later */
    if (pdf && d.indexOf("x") < 0 && d.indexOf("p") < 0) { T[w.wid] = d += "p"; put(T); }
    if (busy || Date.now() < wait) return;
    var on = has(w.goal) || a > 0 || (Array.isArray(w.m) && w.m.length > 0) || !!(w.p && Array.isArray(w.p.m) && w.p.m.length),
      add = { started: on && d.indexOf("s") < 0 ? 1 : 0, finished: on && a === 7 && d.indexOf("f") < 0 ? 1 : 0, exported: on && d.indexOf("p") >= 0 ? 1 : 0 };
    if (!(add.started || add.finished || add.exported)) return;
    busy = true;
    var name = DB + "/tally/" + new Date().toISOString().slice(0, 10), id = w.wid;
    fetch("https://firestore.googleapis.com/v1/" + DB + ":commit?key=" + window.gsmF8.key, {
      method: "POST", credentials: "omit", keepalive: true, headers: { "Content-Type": "text/plain" },
      body: JSON.stringify({ writes: [{ update: { name: name, fields: {} }, updateMask: { fieldPaths: [] },
        updateTransforms: Object.keys(add).map(function (f) { return { fieldPath: f, increment: { integerValue: String(add[f]) } }; }) }] })
    }).then(function (r) {
      if (!r.ok) throw r.status;
      var N = get(KEY) || {}, v = N[id] || "";
      add.started && (v += "s");
      add.finished && (v += "f");
      add.exported && (v = v.replace("p", "") + "x");
      N[id] = v;
      put(N);
      busy = false;
      fails = 0;
    }).catch(function () {
      busy = false;
      wait = Date.now() + Math.min(60, Math.pow(2, fails++)) * 60000;
    });
  }
  /* kept in memory too, so a browser that blocks storage can't count the same workbook over and over */
  var mem = null;
  function put(T) { mem = T; try { localStorage.setItem(KEY, JSON.stringify(T)); } catch (e) { wait = Infinity; } }
  window.gsmTally = check;
  setInterval(check, 10000);
})();
'''
TALLY = TALLY.replace('''  /* kept in memory too, so a browser that blocks storage can't count the same workbook over and over */
  var mem = null;
  function put(T) { mem = T; try''', '''  /* a browser that won't keep the record must not count the same workbook over and over */
  function put(T) { try''').replace('setInterval(check, 10000)', 'setInterval(function () { check(); }, 10000)')
i = s.index('/* v459 (Gregory, 15 Dec 2026): share my workbook.'); s = s[:i] + TALLY + s[i:]
sub('  window.gsmF8 = {\n    load: load,', '  window.gsmF8 = {\n    key: CFG.apiKey,\n    load: load,')
# the admin page
sub('M.getDocs(M.collection(S.db, "solo")).catch(function (e) { return { docs: [], err: e }; })]);',
    'M.getDocs(M.collection(S.db, "solo")).catch(function (e) { return { docs: [], err: e }; }),\n          /* v468: the daily counts. Refused until the v468 rules are published; the rest still shows */\n          M.getDocs(M.collection(S.db, "tally")).catch(function (e) { return { docs: [], err: e }; })]);')
sub('        st.soloErr = res[2].err ? errText(res[2].err) : "";',
    '        st.soloErr = res[2].err ? errText(res[2].err) : "";\n        st.tallyErr = res[3].err ? errText(res[3].err) : "";\n        st.T = res[3].docs.map(function (d) { var x = d.data(); return { d: d.id, s: +x.started || 0, f: +x.finished || 0, x: +x.exported || 0 }; }).sort(function (a, b) { return a.d < b.d ? -1 : 1; });\n        window.gsmTallyOff && window.gsmTallyOff();')
sub('  /* v459: the solo workbooks people chose to share */\n  function soloHtml() {', r'''  /* v468: how many people's own workbooks were started, finished, and exported: totals only */
  function tallyHtml() {
    var h = '<div class="ash">WORKBOOKS PEOPLE KEEP ON THEIR OWN DEVICES</div>', T = st.T || [];
    if (st.tallyErr) return h + '<div class="lh">Couldn’t read these. ' + esc(st.tallyErr) + "</div>";
    if (!T.length) return h + '<div class="lh">Nothing counted yet. Your own browser is never counted once you have signed in here.</div>';
    var sum = function (L) { return L.reduce(function (a, t) { return { s: a.s + t.s, f: a.f + t.f, x: a.x + t.x }; }, { s: 0, f: 0, x: 0 }); },
      from = function (n) { var k = new Date(Date.now() - (n - 1) * 86400000).toISOString().slice(0, 10); return sum(T.filter(function (t) { return t.d >= k; })); },
      say = function (o) { return o.s + " started, " + o.f + " finished, and " + o.x + " exported"; }, A = sum(T);
    return h + '<div class="agrid">' + stat(A.s, "started") + stat(A.f, "finished (7 of 7)") + stat(A.x, "exported as a PDF") + "</div>" +
      '<div class="lh">Last 7 days: ' + say(from(7)) + ". Last 30 days: " + say(from(30)) + ". Counted since " + esc(new Date(T[0].d + "T12:00:00").toLocaleDateString(undefined, { month: "long", day: "numeric", year: "numeric" })) +
      ". Each workbook counts once for each. These are workbooks, not people, and anyone determined could add false ones, so read them as a guide. Project workbooks aren’t in them. Solo workbooks shared with you are.</div>";
  }
  /* v459: the solo workbooks people chose to share */
  function soloHtml() {''')
sub('    h += soloHtml();\n', '    h += tallyHtml() + soloHtml();\n')
sub('"Solo workbooks are counted only when someone chose to share theirs; the rest stay on each person’s device. For visits',
    '"Solo workbooks stay on each person’s device unless they chose to share; only the daily totals of started, finished, and exported are sent. For visits')
open(F, 'w', encoding='utf8').write(s)
R = 'firebase/firestore.rules'; r = open(R).read()
a = '    // the admin page reads every workbook at once'
assert r.count(a) == 1
r = r.replace(a, '''    // v468: daily totals of solo workbooks started, finished, and exported. No sign-in and nothing about anyone: a write can only
    // add 0 or 1 to each of three numbers, on today's document (a day either side, for wrong clocks). Only the admin reads.
    match /tally/{day} {
      function two(n) { return n < 10 ? '0' + string(n) : string(n); }
      function id(t) { return string(t.year()) + '-' + two(t.month()) + '-' + two(t.day()); }
      function near() { return day == id(request.time) || day == id(request.time - duration.value(1, 'd')) || day == id(request.time + duration.value(1, 'd')); }
      function up(n, o) { return n is int && (n == o || n == o + 1); }
      function shape() { return request.resource.data.keys().hasOnly(['started', 'finished', 'exported']) && request.resource.data.keys().hasAll(['started', 'finished', 'exported']); }
      allow read: if isAdmin();
      allow create: if near() && shape() && up(request.resource.data.started, 0) && up(request.resource.data.finished, 0) && up(request.resource.data.exported, 0);
      allow update: if near() && shape() && up(request.resource.data.started, resource.data.started)
                       && up(request.resource.data.finished, resource.data.finished) && up(request.resource.data.exported, resource.data.exported);
      allow delete: if false;
    }

''' + a)
r = r.replace('// v459 (15 Dec 2026) adds solo/{uid}: publish again, before the page goes out.', '// v459 (15 Dec 2026) adds solo/{uid}: publish again, before the page goes out.\n// v468 (16 Dec 2026) adds tally/{day}: publish again, before the page goes out.')
open(R, 'w').write(r)

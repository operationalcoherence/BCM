"""v458: share my workbook (solo), applied to gsm-readable.js. Every replacement must match once."""
import re
P='gsm-readable.js'; s=open(P,encoding='utf-8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
# --- privacy
r('var V = "2026-12-04.2",\n    DATE = "2026-12-04",','var V = "2026-12-15.1",\n    DATE = "2026-12-15",')
r('var VK = { solo: "2026-11-26.2" };','/* v458: the solo notice now says sharing is possible, so it is asked again; join and lead are unchanged */\n  var VK = { solo: "2026-12-15.1", join: "2026-12-04.2", lead: "2026-12-04.2" };')
r('kind === "join" ? { rc: r.rc === 1 ? 1 : 0, rcAt: r.rcAt || null } : {}) : null;','kind === "join" || kind === "share" ? { rc: r.rc === 1 ? 1 : 0, rcAt: r.rcAt || null } : {}) : null;')
r('''function setRc(on) {
    var all = get(),
      r = all.join || { v: V, at: new Date().toISOString() };''','''function setRc(on, kind) {
    kind = kind === "share" ? "share" : "join";
    var all = get(),
      r = all[kind] || { v: V, at: new Date().toISOString() };''')
r('    all.join = r;\n','    all[kind] = r;\n')
r('''  function mark(kind) {
    var all = get(),''','''  /* v458: stopping sharing forgets its yes, so sharing again asks again */
  function drop(kind) {
    var all = get();
    delete all[kind];
    try {
      localStorage.setItem(KEY, JSON.stringify(all));
    } catch (e) {}
  }
  function mark(kind) {
    var all = get(),''')
r('    if (kind === "join") {\n      var cb','    if (kind === "join" || kind === "share") {\n      var cb')
r('Nothing is sent to Operational Coherence or anyone else, and nobody signs in. We cannot see your work."]','Nothing is sent to Operational Coherence or anyone else, and nobody signs in. We cannot see your work unless you choose Share my workbook, which has its own notice."]')
r('''  function join(I) {
    var P = I''','''  /* v458: sharing a solo workbook with Operational Coherence, a choice of its own */
  function share() {
    return {
      h: "SHARE YOUR WORKBOOK WITH OPERATIONAL COHERENCE",
      d: "This is your choice. BCM works the same if you don’t share.",
      L: [
        ["What is shared.", "Everything in your workbook: your goal, answers, notes, maps, what you do on Taking Action, when you made changes, and your name if you have written one. It is sent as you work, about every 30 seconds."],
        ["Who can read it.", "The BCM administrator at Operational Coherence, who can also save a copy as a file. Nobody else who uses BCM can see it."],
        ["What it is for.", "To see how BCM is used and to improve it. We don’t publish it or pass it on."],
        ["Where it is saved.", "In Google Firebase, a database service, in the United States. It stays there until you stop sharing. If you clear this browser’s data first, write to greg@operationalcoherence.com to have it deleted."],
        ["You stay in control.", "You need no account. Pause sharing stops sending at any time. Stop sharing deletes the shared copy for good, and your own workbook stays on this device. A copy already saved as a file can’t be deleted by BCM; write to us about it."],
        ["Think about other people.", "Your notes may describe other people. Leave out names and private details you wouldn’t want us to read."],
        ["Research use (your choice).", "Only if you tick the box below: Operational Coherence may study the landscape your notes make, for research that follows on from Vigneaux (2026): the emotions, which side of the line they sit on, what you based them on, how they change over time, and the story Landscape Analysis writes about them, in the method’s own words. Never your name or anything you write. You can change your answer at any time."],
        AI
      ]
    };
  }
  function join(I) {
    var P = I''')
r('''list(o.L.slice(0, 3)) +
''','''list(o.L.slice(0, 3)) +
      '<div class="pvs">SHARING YOUR OWN WORKBOOK</div>' + list(share().L.slice(0, -2)) +
''')
r('for anything but running BCM and, where a respondent has said yes, the research described above','for anything but running BCM, improving it where you have shared your own workbook with us, and, where you have said yes, the research described above')
r('kind === "join" ? join(window.gsmJoinInfo) : solo();','kind === "join" ? join(window.gsmJoinInfo) : kind === "share" ? share() : solo();')
r('(kind === "join" ? \'<label class="pvc"><input type="checkbox" id="gsm-pvrc"\' + ((get().join || {}).rc','(kind === "join" || kind === "share" ? \'<label class="pvc"><input type="checkbox" id="gsm-pvrc"\' + ((get()[kind] || {}).rc')
r('''data-pv="ok">I understand</button><button type="button" class="pvlnk" data-pv="full">''','''data-pv="ok">' + (kind === "share" ? "Share my workbook" : "I understand") + "</button>" + (kind === "share" ? '<button type="button" class="pvlnk" data-pv="close">Not now</button>' : "") + '<button type="button" class="pvlnk" data-pv="full">''')
r('''        var bx = gate.querySelector(".pvb");
''','''        var bx = gate.querySelector(".pvb");
        /* v458: from the sharing notice the full page goes back to it, so the research box is never skipped */
        if (kind === "share") {
          var ck = gate.querySelector("#gsm-pvrc").checked;
          bx.innerHTML = full() + '<div class="pvr"><button type="button" class="pvok" data-pv="back">Back</button></div>';
          bx.scrollTop = 0;
          gate.setAttribute("data-rc", ck ? "1" : "");
          return void bx.querySelector("[data-pv=back]").focus();
        }
''')
r('''      } else if (k === "close") close();
    });''','''      } else if (k === "back") {
        var by = gate.querySelector(".pvb");
        by.innerHTML = screen(kind);
        by.scrollTop = 0;
        gate.querySelector("#gsm-pvrc").checked = !!gate.getAttribute("data-rc");
        gate.querySelector(".pvok").focus();
      } else if (k === "close") close();
    });''')
r('show: show, setRc: setRc }','show: show, setRc: setRc, drop: drop }')
# --- the module, before the privacy screen
s2='/* v318, v319: the privacy screen, one for each role.'
r(s2,open('tools/patches/v458_share.js',encoding='utf-8').read()+s2)
r('t.textContent = "v457"','t.textContent = "v458"')
# --- admin
r('''M.getDocs(M.collectionGroup(S.db, "workbooks"))]);''','''M.getDocs(M.collectionGroup(S.db, "workbooks")),
          /* v458: solo workbooks people chose to share. Refused until the v458 rules are published; the rest still shows */
          M.getDocs(M.collection(S.db, "solo")).catch(function (e) { return { docs: [], err: e }; })]);''')
r('''"yes" : "no") : "not asked" };
        });
        st.busy = false;''','''"yes" : "no") : "not asked" };
        });
        /* each shared solo workbook stands as a project of one, under its own number, never its author's name */
        st.soloErr = res[2].err ? errText(res[2].err) : "";
        res[2].docs.forEach(function (d) {
          var x = d.data(), c = count(x), w = wbOf(x), id = "solo-" + d.id, pv = x.data && x.data.privacy;
          st.P.push({ id: id, solo: 1, name: "Solo workbook " + d.id.slice(0, 5), lead: "", leadName: "", created: tms(x.started), updated: tms(x.saved), exports: 0, goal: (w && w.goal) || "", map: null, goalRevs: 0 });
          st.W.push({ pid: id, solo: 1, uid: d.id, name: x.name || "", at: tms(x.saved), answered: c.answered, notes: c.notes, voice: "", w: w, rc: pv && pv.rc === 1 ? "yes" : "no" });
        });
        st.busy = false;''')
r('''    var P = st.P,
      W = st.W,
''','''    var P = st.P.filter(function (p) { return !p.solo; }),
      W = st.W.filter(function (w) { return !w.solo; }),
''')
r('''    if (!P.length) return h + '<div class="lh" style="margin-top:8px">No projects yet.</div>';''','''    h += soloHtml();
    if (!P.length) return h + '<div class="lh" style="margin-top:8px">No projects yet.</div>';''')
r('''  function stat(n, l) {''','''  /* v458: the solo workbooks people chose to share */
  function soloHtml() {
    var R = st.W.filter(function (w) { return w.solo; }).sort(function (a, b) { return b.at - a.at; }),
      h = '<div class="ash">SHARED SOLO WORKBOOKS</div>';
    if (st.soloErr) return h + '<div class="lh">Couldn’t read these. ' + esc(st.soloErr) + "</div>";
    h += '<div class="lh">People working on their own who chose to share with Operational Coherence. To send someone straight to the sharing notice, give them this link: ' + esc(location.origin + location.pathname) + "#bcmshare</div>";
    if (!R.length) return h + '<div class="lh">Nobody is sharing yet.</div>';
    return h + '<table class="ewb"><thead><tr><th>WORKBOOK</th><th>STARTED SHARING</th><th>QUESTIONS</th><th>NOTES</th><th>RESEARCH</th><th>LAST CHANGE</th><th></th></tr></thead><tbody>' +
      R.map(function (w) {
        var p = st.P.filter(function (x) { return x.id === w.pid; })[0];
        return '<tr><td data-h="WORKBOOK"><span><b>' + esc(w.name || "No name given") + "</b>" + (w.at && Date.now() - w.at < NOWMS ? '<span class="enow">NOW</span>' : "") + '<span class="ev">' + esc(p.name) + "</span></span></td>" +
          '<td data-h="STARTED">' + esc(p.created ? new Date(p.created).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }) : "—") + "</td>" +
          '<td data-h="QUESTIONS">' + w.answered + " of 7</td>" + '<td data-h="NOTES">' + w.notes + "</td>" + '<td data-h="RESEARCH">' + esc(w.rc) + "</td>" + '<td data-h="LAST CHANGE">' + esc(ago(w.at)) + "</td>" +
          "<td>" + (w.w ? '<button type="button" class="btn" data-a="sfile" data-p="' + esc(w.pid) + '">Save as a file</button>' : '<span class="ev">Can’t be read</span>') + "</td></tr>";
      }).join("") + '</tbody></table><div class="lh">Save as a file holds everything they wrote. To read it in BCM, use Open workbook in a private window, so your own workbook stays as it is.</div>';
  }
  function soloFile(pid) {
    var w = respOf(pid)[0];
    w && w.w && saveBlob("BCM shared workbook " + fileSafe(w.name || w.uid.slice(0, 5)) + " " + stamp() + ".json", "application/json", JSON.stringify({ app: "groundsmith", v: 1, saved: new Date(w.at || Date.now()).toISOString(), data: w.w }, null, 1));
  }
  function stat(n, l) {''')
r('''    else if (k === "stall") astAll();''','''    else if (k === "stall") astAll();
    else if (k === "sfile") soloFile(b.getAttribute("data-p"));''')
r("Counts and bare landscapes only. Nobody answering is named, and no answers or notes are shown here. ' +\n        \"The solo version is not counted: those workbooks stay on each person’s device. ","Counts and bare landscapes only. Nobody answering in a project is named, and no answers or notes are shown here. ' +\n        \"Solo workbooks are counted only when someone chose to share theirs; the rest stay on each person’s device. ")
# everyone together says nothing new for a workbook of one
r('''      out.push({ p: p, who: "Everyone together",''','''      p.solo || out.push({ p: p, who: "Everyone together",''')
r('''      var ws = astWs(p.id, -1);
      ws.length &&''','''      var ws = astWs(p.id, -1);
      !p.solo && ws.length &&''')
r('''R.length + (R.length === 1 ? " respondent" : " respondents") + "</span>" + barHtml(all) + "</summary>" +
        \'<div class="abr">''','''(p.solo ? "working alone" : R.length + (R.length === 1 ? " respondent" : " respondents")) + "</span>" + barHtml(all) + "</summary>" +
        (p.solo ? "" : \'<div class="abr">''')
r('''stBtn(all, p.id, -1, "") + "</span></div>" +''','''stBtn(all, p.id, -1, "") + "</span></div>") +''')
open(P,'w',encoding='utf-8').write(s)
# --- rules
P='firebase/firestore.rules'; s=open(P,encoding='utf-8').read()
r('''    // the admin page reads every workbook at once''','''    // v458: a solo workbook its author chose to share with Operational Coherence. Written, read and deleted only by
    // them (anonymous sign-in); read, never written, by the admin. Nobody else can read or list these.
    match /solo/{uid} {
      allow get: if (signedIn() && request.auth.uid == uid) || isAdmin();
      allow list: if isAdmin();
      allow create, update: if signedIn() && request.auth.uid == uid
                               && request.resource.data.keys().hasOnly(['uid', 'name', 'started', 'data', 'saved'])
                               && request.resource.data.uid == uid
                               && request.resource.data.name is string && request.resource.data.name.size() <= 60
                               && request.resource.data.started is string && request.resource.data.started.size() <= 40
                               && request.resource.data.saved == request.time
                               && request.resource.data.data is map
                               && request.resource.data.data.keys().hasOnly(['fmt', 'sv', 'json', 'privacy'])
                               && request.resource.data.data.json is string
                               && request.resource.data.data.privacy.v is string;
      allow delete: if signedIn() && request.auth.uid == uid;
    }

    // the admin page reads every workbook at once''')
r('v314 adds the admin read: publish again.','v314 adds the admin read: publish again.\n// v458 (15 Dec 2026) adds solo/{uid}: publish again, before the page goes out.')
open(P,'w',encoding='utf-8').write(s)
P='firebase/rules.test.mjs'; s=open(P,encoding='utf-8').read()
r("where, increment }","where, increment, serverTimestamp }")
s+='''
// shared solo workbooks (v458)
const solo = (uid, extra = {}) => ({ uid, name: 'Sam', started: '2026-12-15T20:00:00.000Z', data: { fmt: 'bcm-workbook', sv: 2, json: '{}', privacy: { v: 'x', rc: 0 } }, saved: serverTimestamp(), ...extra });
const seedSolo = () => env.withSecurityRulesDisabled((c) => setDoc(doc(c.firestore(), 'solo/p2'), { uid: 'p2', name: 'Pat', data: {}, saved: 1 }));
test('a person shares their own solo workbook', () => assertSucceeds(setDoc(doc(person(), 'solo/p1'), solo('p1'))));
test('a person saves over their own shared workbook', async () => { await setDoc(doc(person(), 'solo/p1'), solo('p1')); await assertSucceeds(setDoc(doc(person(), 'solo/p1'), solo('p1', { name: '' }))); });
test('a person deletes their own shared workbook', async () => { await setDoc(doc(person(), 'solo/p1'), solo('p1')); await assertSucceeds(deleteDoc(doc(person(), 'solo/p1'))); });
test('stopping before anything was sent is fine', () => assertSucceeds(deleteDoc(doc(person(), 'solo/p1'))));
test('a person cannot save into someone else\\'s shared workbook', () => assertFails(setDoc(doc(person(), 'solo/p2'), solo('p2'))));
test('a person cannot name someone else as the author', () => assertFails(setDoc(doc(person(), 'solo/p1'), solo('p2'))));
test('a person cannot read someone else\\'s shared workbook', async () => { await seedSolo(); await assertFails(getDoc(doc(person(), 'solo/p2'))); });
test('a person cannot delete someone else\\'s shared workbook', async () => { await seedSolo(); await assertFails(deleteDoc(doc(person(), 'solo/p2'))); });
test('a person cannot list shared workbooks', () => assertFails(getDocs(collection(person(), 'solo'))));
test('a lead cannot list shared workbooks', () => assertFails(getDocs(collection(lead(), 'solo'))));
test('nobody signed out shares a workbook', () => assertFails(setDoc(doc(anon(), 'solo/p1'), solo('p1'))));
test('a shared workbook without its notice is refused', () => assertFails(setDoc(doc(person(), 'solo/p1'), solo('p1', { data: { fmt: 'bcm-workbook', sv: 2, json: '{}', privacy: null } }))));
test('unexpected fields are refused', () => assertFails(setDoc(doc(person(), 'solo/p1'), solo('p1', { extra: 1 }))));
test('the admin lists shared workbooks', async () => { await seedSolo(); await assertSucceeds(getDocs(collection(admin(), 'solo'))); });
test('the admin cannot change a shared workbook', async () => { await seedSolo(); await assertFails(updateDoc(doc(admin(), 'solo/p2'), { name: 'x' })); });
test('the admin cannot delete a shared workbook', async () => { await seedSolo(); await assertFails(deleteDoc(doc(admin(), 'solo/p2'))); });
test('another Google account cannot list shared workbooks', () => assertFails(getDocs(collection(admin('someone@gmail.com'), 'solo'))));
'''
open(P,'w',encoding='utf-8').write(s)

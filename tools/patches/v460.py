"""v460: identity removed before sending and on the admin page. Every replacement must match once."""
P='gsm-readable.js'; s=open(P,encoding='utf-8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:100]); s=s.replace(a,b)
r('t.textContent = "v459"','t.textContent = "v460"')
h='/* v314: F8 step 5b - the admin page (#bcmadmin).'
r(h,open('tools/patches/v460_deid.js',encoding='utf-8').read()+h)
# ---- sharing: cleaned on this device, no name
r('var rec = { uid: u.uid, name: String(w.who || "").trim().slice(0, 60), started: me.started, data: { fmt: "bcm-workbook", sv: w.sv || 2, json: s,',
  '/* v460: what identifies anyone is taken out here, before anything leaves the device; no name is sent */\n          var rec = { uid: u.uid, name: "", started: me.started, data: { fmt: "bcm-workbook", sv: w.sv || 2, json: JSON.stringify(window.gsmDeId(w)),')
r('var h = hash(s + "|rc" + rc());\n    if (h === me.sent && !st.problem) return tick();\n    flight','var h = hash(s + "|d1|rc" + rc());\n    if (h === me.sent && !st.problem) return tick();\n    flight')
r('''    if (st.ask)
      h +=
        '<div class="warn">Stop sharing?''','''    me.uid && (h += '<div class="jh">Your workbook number: <b>' + esc(me.uid.slice(0, 6)) + "</b>. We receive this number, not your name.</div>");
    h += '<details class="shsee"' + (st.see ? " open" : "") + '><summary>See what is sent</summary><div class="shout">' + (st.see ? seen() : "") + "</div></details>";
    if (st.ask)
      h +=
        '<div class="warn">Stop sharing?''')
r('''  function draw() {
    if (!bar) return;
    bar.style.display = me || st.msg''','''  /* v460: exactly what leaves the device, for the sharer to check */
  function seen() {
    var w = read(), o = w && window.gsmDeId(w), p = function (l, t) { return String(t || "").trim() ? "<p><b>" + l + "</b> " + esc(t) + "</p>" : ""; };
    if (!o) return "<p>Nothing yet. Your workbook is empty.</p>";
    var N = o.m.concat(o.p.m), b = p("Goal.", o.goal) + o.a.map(function (t, i) { return p("Q." + (i + 1), t); }).join("") + N.map(function (n, i) { return p("Note " + (i + 1) + ".", n[3]); }).join("") +
      (o.acts || []).map(function (a) { return p("What you did.", a.x); }).join("");
    return '<p class="jh">▮▮▮ marks something BCM took out. If a name or a private detail is still here, change it in your workbook or stop sharing. Emotions, sources, where notes sit, what you do on Taking Action, and when you made changes are sent too.</p>' + (b || "<p>No words yet.</p>");
  }
  function draw() {
    if (!bar) return;
    bar.style.display = me || st.msg''')
r('''    bar.addEventListener("click", onClick);
    card.addEventListener("click", onClick);''','''    bar.addEventListener("click", onClick);
    card.addEventListener("click", onClick);
    bar.addEventListener("toggle", function (e) {
      var d = e.target;
      if (!d.classList || !d.classList.contains("shsee")) return;
      st.see = d.open;
      d.open && (d.querySelector(".shout").innerHTML = seen());
    }, true);''')
r('''      "#gsm-share{border:1px solid #bbb;''','''      X + " .jh{font-size:12.5px;color:#666;margin:3px 0 0}" + X + " .shsee{margin:8px 0 0}" + X + " .shsee>summary{cursor:pointer;font-size:13.5px;text-decoration:underline}" +
      X + " .shout{max-height:320px;overflow:auto;border:1px solid #ddd;padding:8px 12px;margin:6px 0 0;font-size:13.5px;white-space:pre-wrap;overflow-wrap:anywhere}" + X + " .shout p{margin:0 0 8px}" +
      "#gsm-share{border:1px solid #bbb;''')
# ---- notice
i=s.index('        ["What is shared.", "Everything in your workbook'); j=s.index('        ["Research use (your choice).", "Only if you tick the box below: Operational Coherence may study the landscape your notes make, for research that follows on from Vigneaux (2026), and')
s=s[:i]+'''        ["What is shared.", "Your goal, answers, and notes, with the emotion and source of each note, where notes sit on the map, what you do on Taking Action, and when you made changes. It is sent as you work, about every 30 seconds."],
        ["What is taken out first.", "Before anything leaves this device, BCM takes out names (yours and anyone else’s), places, addresses, the location of your map, organizations, email addresses, phone numbers, web links, dates written as numbers, and long numbers. Voices are sent as Voice 1, Voice 2, and so on. We receive a numbered workbook, not your name. Your own workbook isn’t changed."],
        ["What this can miss.", "The removal follows fixed rules, so it can miss something, such as an unusual name written in lowercase, or a description that fits only one person. Leave out anything that could identify you or someone else. See what is sent, in the sharing box, shows you exactly what leaves this device. If something that identifies a person still reaches us, we delete it when we find it or you tell us, and we don’t use or publish it."],
        ["Who can read it.", "The BCM administrator at Operational Coherence, who can also save a copy as a file. Nobody else who uses BCM can see it."],
        ["What it is for.", "To see how BCM is used, to improve it, and as a foundation for Operational Coherence’s next method. What we learn from it is used without anything that identifies you. We don’t publish your workbook itself, sell it, or pass it on."],
        ["Where it is saved.", "In Google Firebase, a database service, in the United States, under a random number. Google sees your device’s internet address, as any website does; we don’t. It stays there until you stop sharing. If you clear this browser’s data first, write to greg@operationalcoherence.com with your workbook number, shown in the sharing box, to have it deleted."],
        ["You stay in control.", "You need no account. Pause sharing stops sending at any time. Stop sharing deletes the shared copy for good, and your own workbook stays on this device. A copy already saved as a file can’t be deleted by BCM; write to us about it."],
'''+s[j:]
r('var V = "2026-12-15.1",','var V = "2026-12-15.2",')
r('''<div class="pvs">RESEARCH</div><p>' + esc(j.L[5][1]) + "</p>" +''','''<div class="pvs">RESEARCH</div><p>' + esc(j.L[5][1]) + "</p><p>The research and administration page shows and saves no names, project names, places, or contact details; voices become numbers, dates are kept to the day, and identifying words are taken out of the text before the method reads it. This is done by fixed rules, which can miss something. If something that identifies a person is found, it is deleted from what we hold for research, and it isn’t used or published.</p>" +''')
# ---- admin: cleaned as it is read
r('''        st.P = res[0].docs.map(function (d) {
          var x = d.data();
          return { id: d.id, name: x.name || "Untitled", lead: x.lead || "", leadName: x.leadName || "",''','''        /* v460: everything is cleaned as it is read. Names are used only to take them out of the text, then dropped.
           Your own projects keep their name in the PROJECTS table, for you; exports always carry the number. */
        var own = (me() || {}).uid, K = {};
        res[0].docs.forEach(function (d) { var x = d.data(); K[d.id] = { names: [x.name, x.leadName], voices: {}, lead: x.leadName }; });
        res[1].docs.forEach(function (d) { var x = d.data(), k = pidOf(d); (K[k] = K[k] || { names: [], voices: {} }).names.push(x.name); });
        st.P = res[0].docs.map(function (d) {
          var x = d.data(), goal = window.gsmDeId({ goal: x.goal || "" }, K[d.id]).goal;
          return { id: d.id, code: d.id.slice(0, 6), name: "Project " + d.id.slice(0, 6), own: x.lead && x.lead === own ? x.name || "Untitled" : "", lead: x.lead || "",''')
r('goal: x.goal || "", map: x.map || null, goalRevs: Array.isArray(x.goalRevs)','goal: goal, map: null, goalRevs: Array.isArray(x.goalRevs)')
r('''            c = count(x),
            pp = d.ref && d.ref.parent && d.ref.parent.parent;
          return { pid: pp ? pp.id : String((d.ref && d.ref.path) || "").split("/")[1], uid: d.id, at: tms(x.saved), answered: c.answered, notes: c.notes, voice: x.voice || "", w: wbOf(x),''','''            c = count(x),
            k = pidOf(d);
          return { pid: k, uid: d.id, at: tms(x.saved), answered: c.answered, notes: c.notes, voice: voiceOf(x.voice, K[k].voices), w: window.gsmDeId(wbOf(x), K[k]),''')
r('var x = d.data(), c = count(x), w = wbOf(x), id = "solo-" + d.id,','var x = d.data(), c = count(x), w = window.gsmDeId(wbOf(x), { names: [x.name] }), id = "solo-" + d.id,')
r('st.P.push({ id: id, solo: 1, name: "Solo workbook " + d.id.slice(0, 5), lead: "", leadName: "",','st.P.push({ id: id, code: "solo-" + d.id.slice(0, 6), solo: 1, name: "Solo workbook " + d.id.slice(0, 6), own: "", lead: "",')
r('uid: d.id, name: x.name || "", at: tms(x.saved)','uid: d.id, at: tms(x.saved)')
r('''  function load() {
    st.busy = true;
    st.msg = "";
    draw();
    window.gsmF8
      .fs()
      .then(function (S) {
        var M = S.M;
        return Promise.all([M.getDocs(M.collection(S.db, "projects"))''','''  function pidOf(d) {
    var pp = d.ref && d.ref.parent && d.ref.parent.parent;
    return pp ? pp.id : String((d.ref && d.ref.path) || "").split("/")[1];
  }
  /* a respondent's own voice, under the same number as in the notes of their project */
  function voiceOf(v, V) {
    return v ? window.gsmDeId({ voices: [v] }, { voices: V }).voices[0] : "";
  }
  function load() {
    st.busy = true;
    st.msg = "";
    draw();
    window.gsmF8
      .fs()
      .then(function (S) {
        var M = S.M;
        return Promise.all([M.getDocs(M.collection(S.db, "projects"))''')
r('project_id: x.p.id','project_id: x.p.code',3)
r('project_id: c.p.id','project_id: c.p.code')
r('o.t0 = t0 ? new Date(t0).toISOString() : "";','o.t0 = t0 ? new Date(t0).toISOString().slice(0, 10) : "";')
r('last_saved: x.at ? new Date(x.at).toISOString() : ""','last_saved: x.at ? new Date(x.at).toISOString().slice(0, 10) : ""')
r('changed_at: H[i][0] || ""','changed_at: String(H[i][0] || "").slice(0, 10)')
r('return w.at || 0; })))).toISOString(),\n      story:','return w.at || 0; })))).toISOString().slice(0, 10),\n      story:')
r('<b>\' + esc(w.name || "No name given") + "</b>"','<b>\' + esc(p.name) + "</b>"')
r(''' + '<span class="ev">' + esc(p.name) + "</span></span></td>" +''',''' + "</span></td>" +''')
r('''fileSafe(w.name || w.uid.slice(0, 5)) + " "''','''w.uid.slice(0, 6) + " "''')
r('Save as a file holds everything they wrote. To read it','Save as a file holds what they wrote, with names, places, and contact details taken out (▮▮▮). The removal can miss something: if you see a detail that identifies someone, don’t use it, and delete the file. To read it')
r('''esc(r.p.name) + "</b>" + (live''','''esc(r.p.own || r.p.name) + "</b>" + (live''')
r('''<span class="ev">Lead: ' + esc(r.p.leadName || "no name") + "</span></span></td>"''','''<span class="ev">' + (r.p.own ? "Yours. Saved as " + esc(r.p.name) : "") + "</span></span></td>"''')
r('Nobody answering in a project is named, and no answers or notes are shown here. ','No names, project names (except your own), places, or contact details are shown or saved here, and no answers or notes are shown. Voices are numbered. ')
open(P,'w',encoding='utf-8').write(s)

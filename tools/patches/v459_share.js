/* v459 (Gregory, 15 Dec 2026): share my workbook. Someone working on their own may choose to send their workbook to
   Operational Coherence as they work. Off until they press Share my workbook on its own notice. Nothing is loaded from
   Google and nothing is sent before that. Saved to solo/{uid}, signed in anonymously in the background; only they and the
   BCM admin account can read it (firebase/firestore.rules). Pause sharing stops sending; Stop sharing deletes the shared
   copy and keeps their own. It never sends a different workbook from the one they chose to share, or one that holds
   other people's answers. #bcmshare opens the notice, so a tester can be sent straight to it. */
!(function () {
  if (window.gsmJoin || window.gsmRead || /[?&#]bcmadmin\b/.test(location.search + location.hash)) return;
  var S = "groundsmith-web-v1",
    MEK = "groundsmith-web-share",
    OC = "Operational Coherence",
    asked = /[?&#]bcmshare\b/.test(location.search + location.hash),
    bar = null,
    card = null,
    me = null,
    flight = null,
    timer = 0,
    st = { msg: "", busy: false, ask: false, wait: 0, problem: "" };
  function esc(t) {
    return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function getMe() {
    try {
      return JSON.parse(localStorage.getItem(MEK) || "null");
    } catch (e) {
      return null;
    }
  }
  function putMe() {
    try {
      me ? localStorage.setItem(MEK, JSON.stringify(me)) : localStorage.removeItem(MEK);
    } catch (e) {}
  }
  function read() {
    try {
      return JSON.parse(localStorage.getItem(S) || "null");
    } catch (e) {
      return null;
    }
  }
  function rc() {
    return (window.gsmPrivacy && (window.gsmPrivacy.rec("share") || {}).rc) || 0;
  }
  function hash(s) {
    for (var h = 5381, i = 0; i < s.length; i++) h = (Math.imul(h, 33) ^ s.charCodeAt(i)) >>> 0;
    return s.length + ":" + h;
  }
  function ago(t) {
    var m = Math.round(Math.max(0, Date.now() - t) / 60000);
    if (m < 1) return "just now";
    if (m < 60) return m + (m === 1 ? " minute ago" : " minutes ago");
    var h = Math.round(m / 60);
    return h + (h === 1 ? " hour ago" : " hours ago");
  }
  /* why this workbook must not be sent: "" when it may be */
  function held(w) {
    if (window.gsmPrivacy && window.gsmPrivacy.need("share")) return "notice";
    if (me.paused) return "paused";
    if (!w) return "";
    if (Array.isArray(w.others) && w.others.length) return "others";
    if (me.wid && w.wid !== me.wid) return "different";
    return "";
  }
  function line() {
    var h = held(read());
    if (h === "notice") return "<b>Sharing paused.</b> The sharing notice has changed. Read it to carry on.";
    if (h === "paused") return "<b>Sharing paused.</b> Your work saves on this device only until you resume.";
    if (h === "others") return "<b>Sharing paused.</b> This workbook holds other people’s answers, so it isn’t sent.";
    if (h === "different") return "<b>Sharing paused.</b> This isn’t the workbook you chose to share, so it isn’t sent.";
    if (st.problem) return "<b>" + esc(st.problem) + "</b>";
    return me.at ? "Saved to " + OC + " " + ago(me.at) + "." : flight ? "Saving…" : "Nothing sent yet.";
  }
  function viewBar() {
    var h = '<div class="jt">SHARING WITH OPERATIONAL COHERENCE</div><div class="jst"><span id="gsm-shline" role="status">' + line() + "</span></div>",
      k = held(read());
    if (st.ask)
      h +=
        '<div class="warn">Stop sharing? The shared copy is deleted for good. Your own workbook stays on this device.</div>' +
        '<div class="jrow"><button type="button" class="btn" data-s="stopyes"' + (st.busy ? " disabled" : "") + '>Stop sharing</button><button type="button" class="btn alt" data-s="stopno"' + (st.busy ? " disabled" : "") + ">Keep sharing</button></div>";
    else
      h +=
        '<div class="jrow">' +
        (k === "others" ? "" : '<button type="button" class="btn alt" data-s="' + (k === "notice" ? "notice" : k ? "resume" : "pause") + '">' + (k === "notice" ? "Read the notice" : k === "different" ? "Share this one instead" : k ? "Resume sharing" : "Pause sharing") + "</button>") +
        '<button type="button" class="lnk sm" data-s="stop">Stop sharing</button></div>' +
        '<label class="jrc"><input type="checkbox" data-s="rc"' + (rc() ? " checked" : "") + "> Operational Coherence may study my landscape for research and publish anonymous results (the emotions only, never my name or words)</label>";
    return h;
  }
  function draw() {
    if (!bar) return;
    bar.style.display = me || st.msg ? "" : "none";
    bar.innerHTML = (me ? viewBar() : "") + (st.msg ? '<div class="jmsg" role="status">' + esc(st.msg) + "</div>" : "");
    card.style.display = me ? "none" : "";
    /* the line by Save workbook says the work stays on this device: not the whole truth while sharing */
    var hint = document.querySelector("#gsm .savehint");
    if (hint) {
      hint.gsmOwn == null && (hint.gsmOwn = hint.innerHTML);
      hint.innerHTML = me ? hint.gsmOwn.replace("Your work stays on this device.", me.paused ? "Your work is kept on this device. Sharing is paused, and the copy already shared stays with Operational Coherence until you stop sharing." : "Your work is kept on this device, and a copy is shared with Operational Coherence.") : hint.gsmOwn;
    }
  }
  function tick() {
    var l = document.getElementById("gsm-shline");
    l && me && (l.innerHTML = line());
  }
  function code(e) {
    return (e && e.code) || "";
  }
  function ref(F, u) {
    return F.M.doc(F.db, "solo", u.uid);
  }
  function send(force) {
    /* another tab may have paused or stopped */
    var had = !!me, was = me && me.paused;
    me = getMe();
    if (had !== !!me || was !== (me && me.paused)) draw();
    if (!me || flight || st.busy) return;
    if (!force && st.wait && Date.now() < st.wait) return;
    var s = localStorage.getItem(S) || "",
      w = read(),
      k = held(w);
    if (k !== st.held) ((st.held = k), draw());
    if (!w || k) return tick();
    if (!me.wid && w.wid) ((me.wid = w.wid), putMe());
    var h = hash(s + "|rc" + rc());
    if (h === me.sent && !st.problem) return tick();
    flight = window.gsmF8
      .signInQuiet()
      .then(function (u) {
        return window.gsmF8.fs().then(function (F) {
          /* paused, stopped or changed while signing in */
          var now = getMe();
          if (!now || now.paused) throw { code: "bcm-held" };
          var rec = { uid: u.uid, name: String(w.who || "").trim().slice(0, 60), started: me.started, data: { fmt: "bcm-workbook", sv: w.sv || 2, json: s, privacy: window.gsmPrivacy ? window.gsmPrivacy.rec("share") : null }, saved: F.M.serverTimestamp() };
          return Promise.race([
            F.M.setDoc(ref(F, u), rec).then(function () { return u; }),
            new Promise(function (r, x) {
              setTimeout(function () { x({ code: "bcm-timeout" }); }, 20000);
            }),
          ]);
        });
      })
      .then(function (u) {
        flight = null;
        st.problem = "";
        st.wait = 0;
        var now = getMe();
        if (!now) return;
        me = now;
        /* signed in differently since (as a project lead, say): the earlier copy can't be reached from here */
        me.uid && me.uid !== u.uid && (me.old = 1);
        me.uid = u.uid;
        me.sent = h;
        me.at = Date.now();
        putMe();
        tick();
      })
      .catch(function (e) {
        flight = null;
        var c = code(e);
        if (c === "bcm-held") return tick();
        if (/resource-exhausted/.test(c)) ((st.problem = "Today’s free sharing limit is used up. Your work is safe on this device and is sent later."), (st.wait = Date.now() + 15 * 60000));
        else if (/permission-denied/.test(c)) ((st.problem = "Sharing was refused. Your work is safe on this device."), (st.wait = Date.now() + 5 * 60000));
        else if (/invalid-argument/.test(c)) ((st.problem = "This workbook is too large to share. Your work is safe on this device."), (st.wait = Date.now() + 5 * 60000));
        else ((st.problem = "Not sent yet: no connection. Your work is safe on this device."), (st.wait = Date.now() + 60000));
        tick();
      });
  }
  function run() {
    if (timer) return;
    timer = setInterval(send, 30000);
    setInterval(tick, 15000);
    document.addEventListener("visibilitychange", function () {
      document.visibilityState === "hidden" && send(true);
    });
  }
  function begin() {
    window.gsmPrivacy.show("share", function () {
      var w = read();
      me = me || { started: new Date().toISOString(), wid: (w && w.wid) || "", paused: false, sent: "", at: 0 };
      putMe();
      st.msg = "";
      st.problem = "";
      draw();
      run();
      send(true);
      try {
        bar.scrollIntoView({ block: "center", behavior: "smooth" });
      } catch (e) {}
    });
  }
  function stop() {
    st.busy = true;
    st.msg = "Deleting the shared copy…";
    /* nothing more goes out from here on, even if the delete has to be tried again */
    me.paused = true;
    putMe();
    draw();
    (flight || Promise.resolve())
      .then(function () {
        return Promise.all([window.gsmF8.signInQuiet(), window.gsmF8.fs()]);
      })
      .then(function (r) {
        return Promise.race([
          r[1].M.deleteDoc(ref(r[1], r[0])).then(function () { return r[0]; }),
          new Promise(function (a, x) {
            setTimeout(function () { x({ code: "bcm-timeout" }); }, 20000);
          }),
        ]);
      })
      .then(function (u) {
        var left = me.old || (me.uid && me.uid !== u.uid);
        me = null;
        putMe();
        window.gsmPrivacy.drop("share");
        st.busy = false;
        st.ask = false;
        st.msg = left
          ? "Sharing has stopped. An earlier shared copy, from before you signed in another way, can’t be deleted from here. Write to greg@operationalcoherence.com to have it deleted."
          : "Sharing has stopped and the shared copy is deleted. Your workbook is still on this device.";
        draw();
      })
      .catch(function (e) {
        st.busy = false;
        st.msg = "Nothing more is being sent, but the shared copy couldn’t be deleted yet" + (/unavailable|network|timeout/.test(code(e)) ? ": no connection." : ".") + " Press Stop sharing to try again.";
        draw();
      });
  }
  function onClick(e) {
    var b = e.target.closest("[data-s]");
    if (!b) return;
    var k = b.getAttribute("data-s");
    if (k === "go" || k === "notice") begin();
    else if (k === "rc") {
      window.gsmPrivacy.setRc(!!b.checked, "share");
      st.msg = b.checked ? "Thank you. Your landscape may be studied for research, without your name or words." : "Your landscape won’t be studied for research.";
      draw();
      send(true);
    } else if (k === "pause" || k === "resume") {
      me.paused = k === "pause";
      var w = read();
      k === "resume" && (me.wid = (w && w.wid) || "");
      putMe();
      st.msg = "";
      draw();
      me.paused || send(true);
    } else if (k === "stop") ((st.ask = true), (st.msg = ""), draw());
    else if (k === "stopno") ((st.ask = false), (st.msg = ""), draw());
    else if (k === "stopyes") stop();
  }
  var X = "#gsm-sharebar",
    CSS =
      "#gsm-sharebar{border:1.5px solid #222;padding:12px 14px;margin:14px 0 4px;font-size:14.5px;line-height:1.45;background:#fff}" +
      X + " .jt,#gsm-share .jt{font-weight:700;letter-spacing:.14em;font-size:12px;margin:0 0 6px}" +
      X + " .jrow{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;margin:8px 0}" +
      X + " .jmsg{margin:6px 0 0;font-size:13.5px}" + X + " .warn{background:#fbeeea;border:1px solid #c9a49b;padding:9px 11px;margin:8px 0}" +
      X + " .jrc{display:flex;gap:8px;align-items:flex-start;font-size:13px;color:#444;margin:4px 0 2px;cursor:pointer}" + X + " .jrc input{width:18px;height:18px;margin:0;flex:none;accent-color:#222}" +
      "#gsm-share{border:1px solid #bbb;padding:12px 14px;margin:14px 0 0;font-size:14.5px;line-height:1.45;display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center}" +
      "#gsm-share>div{flex:1 1 300px}" +
      "#gsm.lproj #gsm-share,#gsm.lproj #gsm-sharebar{display:none!important}" +
      "@media print{#gsm-share,#gsm-sharebar{display:none}}";
  function start() {
    var host = document.getElementById("gsm"),
      after = host && host.querySelector(".dsc"),
      ways = document.getElementById("gsm-ways"),
      row = ways && ways.querySelector(".wrow");
    if (!after || !row || !window.gsmF8 || !window.gsmPrivacy) return false;
    var css = document.createElement("style");
    css.textContent = CSS;
    document.head.appendChild(css);
    bar = document.createElement("div");
    bar.id = "gsm-sharebar";
    after.parentNode.insertBefore(bar, after.nextSibling);
    card = document.createElement("div");
    card.id = "gsm-share";
    card.innerHTML =
      '<div><div class="jt">SHARE YOUR WORKBOOK</div>Working on your own? You can choose to share your workbook with Operational Coherence, to help improve BCM. Nothing is sent unless you do.</div>' +
      '<button type="button" class="btn alt" data-s="go">Share my workbook</button>';
    row.parentNode.insertBefore(card, row.nextSibling);
    bar.addEventListener("click", onClick);
    card.addEventListener("click", onClick);
    me = getMe();
    draw();
    if (me) (run(), send(true));
    if (asked) {
      try {
        history.replaceState(history.state, "", location.pathname + location.search.replace(/([?&])bcmshare\b(=[^&]*)?/, "$1").replace(/[?&]$/, ""));
      } catch (e) {}
      /* after the solo notice, if that has to be read first */
      me ||
        (function wait(n) {
          if (document.getElementById("gsm-priv") || n < 4) return void setTimeout(function () { wait(n + 1); }, 250);
          begin();
        })(0);
    }
    return true;
  }
  var n = 0,
    t = setInterval(function () {
      (start() || ++n > 120) && clearInterval(t);
    }, 250);
})();


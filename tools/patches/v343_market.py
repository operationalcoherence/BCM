"""v343: the hinterlands; Select Respondent; AI disclosure; Lead a project open; whole-sentence splits.
Usage: python3 tools/patches/v343_market.py gsm-readable.js (run on v342)"""
import sys
P = sys.argv[1]; s = open(P).read()
def rep(a, b, n=1):
    global s
    c = s.count(a)
    assert c == n, (c, a[:90])
    s = s.replace(a, b)

# --- the hinterlands: land with no notes near, so no information (Gregory, 29 Nov 2026)
rep("Plain grass, soil, or rock with no color means no notes nearby, so no information there.",
    "The hinterlands, where trees and tall grass grow on plain ground with no color, have no notes near, so no information.")
rep('"Colors soften toward each other where emotions meet. Plain ground with no color means no notes nearby, so no information there."',
    '"Colors soften toward each other where emotions meet. The hinterlands, plain ground with no color, have no notes near, so no information."')
rep('"Plain grass, soil, or rock, no color: no notes nearby, so no information here"',
    '"The hinterlands: plain ground with no color. No notes are near, so there is no information here"')
rep('panel("NO NOTES NEARBY", [], ["Plain ground: nothing was written here, so the map has no information about it."]',
    'panel("THE HINTERLANDS", [], ["No notes are near: nothing was written about this part of the landscape, so the map has no information about it."]')
rep('return { head: "No notes nearby", body: "Nothing was written here, so there is no information." };',
    'return { head: "The hinterlands", body: "No notes are near, so there is no information here." };')

open(P, 'w').write(s); print('ok hinterlands')

# --- Lead a project is open to everyone (Gregory, 29 Nov 2026: the page is unlisted; a lawyer reads it before it goes
#     live). The sample project stays behind ?f8test=1, so a real leader's list holds only their own projects.
s = open(P).read()
def rep2(a, b):
    global s
    assert s.count(a) == 1, a[:90]
    s = s.replace(a, b)
rep2("""!(function () {
  var test = false;
  try {
    test = /[?&#]f8test(=1)?\\b/.test(location.search + location.hash);
  } catch (e) {}
  if (!test) return;
  /* qrcode-generator 1.4.4""", """!(function () {
  /* v343: Lead a project is open to everyone; only the sample project waits on ?f8test=1 */
  var test = false;
  try {
    test = /[?&#]f8test(=1)?\\b/.test(location.search + location.hash);
  } catch (e) {}
  /* qrcode-generator 1.4.4""")
rep2("""  function addSample() {
    return sampleP().then(function (j) {""", """  function addSample() {
    if (!test) return Promise.resolve();
    return sampleP().then(function (j) {""")
rep2("""    if (!isLead()) return go("signin");
    sampleP();""", """    if (!isLead()) return go("signin");
    test && sampleP();""")

# --- the respondent menu on the leader's bar
rep2('aria-label="One respondent"', 'aria-label="Select Respondent"')
rep2('<option value="">One respondent</option>', '<option value="">Select Respondent</option>')
open(P, 'w').write(s); print('ok lead open')

# --- AI disclosure, in the project notices (leader and respondent) and on the full privacy page. Draft for the lawyer.
s = open(P).read()
def rep3(a, b):
    global s
    assert s.count(a) == 1, a[:90]
    s = s.replace(a, b)
rep3('''  var V = "2026-11-26.2",
    DATE = "2026-11-26",''', '''  var V = "2026-11-29.1",
    DATE = "2026-11-29",''')
rep3('''  var SERVICES =''', '''  /* v343: the AI disclosure (Gregory, 29 Nov 2026). True of the code as it stands: no AI model, chatbot, or AI service
     is called anywhere; every reading is made by fixed rules in this script, in the browser. */
  var AI = [
    "No AI reads what anyone writes.",
    "BCM’s readings, stories, landscapes, and suggested courses of action are made by fixed rules written into the workbook, running in your browser. No artificial intelligence (AI) model or chatbot reads the goal, answers, or notes, and nothing written here is sent to an AI service or used to train one. Because rules, not understanding, make the readings, they can miss or misread what was meant: weigh them against what you know. BCM itself was designed and built with the help of an AI assistant (Claude, made by Anthropic)."
  ];
  var SERVICES =''')
rep3('''        ["Your own workbook stays apart.", "If you have a workbook of your own on this device, it is never sent. It comes back when you open the page without the invite link."]
      ],''', '''        ["Your own workbook stays apart.", "If you have a workbook of your own on this device, it is never sent. It comes back when you open the page without the invite link."],
        AI
      ],''')
rep3('''        ["Who else can see it.", "The BCM administrator at Operational Coherence, who can read projects and workbooks to look after the service. The respondents you invite can’t see each other’s workbooks, and each of them can pause or delete their own at any time."]
      ]''', '''        ["Who else can see it.", "The BCM administrator at Operational Coherence, who can read projects and workbooks to look after the service. The respondents you invite can’t see each other’s workbooks, and each of them can pause or delete their own at any time."],
        AI
      ]''')
rep3("""      '<div class="pvs">LEADING A PROJECT</div>' + list(l.L) +""", """      '<div class="pvs">LEADING A PROJECT</div>' + list(l.L.slice(0, -1)) +
      '<div class="pvs">AI</div>' + list([AI]) +""")
rep3("""'<div class="pvs">ANSWERING AN INVITE</div>' + list(j.L) +""", """'<div class="pvs">ANSWERING AN INVITE</div>' + list(j.L.slice(0, -1)) +""")
open(P, 'w').write(s); print('ok ai')

# only the project notices changed: solo users are not asked again
s = open(P).read()
a = """  function need(kind) {
    var r = get()[kind];
    return !(r && String(r.v) >= V);
  }"""
assert s.count(a) == 1
s = s.replace(a, """  /* v343: the version each notice was last changed (the AI disclosure went into the two project notices only) */
  var VK = { solo: "2026-11-26.2" };
  function need(kind) {
    var r = get()[kind];
    return !(r && String(r.v) >= (VK[kind] || V));
  }""")
open(P, 'w').write(s); print('ok versions')

# --- WHERE THEY SPLIT and WHERE THEY AGREE (Project at a glance): no cut pieces of sentences (Gregory, 29 Nov 2026).
#     The shared words are matched with the small words left out ("where the line runs" -> "line runs"). When they
#     read as a thing ("canyon road") they stay in the headline. When they don't ("line runs", "thinning near",
#     "people expect"), the headline says it in a whole sentence and the shared words are in bold inside each person's
#     own sentence. Time words ("last year") are not a shared thing. The same answer word for word is quoted once.
s = open(P).read()
def rep4(a, b):
    global s
    assert s.count(a) == 1, a[:90]
    s = s.replace(a, b)
rep4("""  function said(x) {
    return '<div class="rq"><b>' + esc(x.r.name) + "</b>" + (x.r.voice ? " · " + esc(x.r.voice) : "") + ": “" + esc(trim(x.t, 160)) + "” <i>(" + esc(whereOf(x)) + ")</i></div>";
  }""", """  /* v343: does a shared phrase read as a thing, or as a cut piece of a sentence? */
  var FRZ = /^(up|down|here|there|in|out|on|off|of|to|for|with|at|by|from|near|like|before|after|about|into|over|under|than|as|already|too|again|now|anything|something|everything|nothing|is|are|was|were|be|been|has|have|had|does|do|did|gets|goes|runs|run|makes|takes|works|needs|feels|feel|looks|seems|expect|expects|think|thinks|know|knows|want|wants|say|says|said|told|asked|decide|decides|keep|keeps|might|could|would|should|will|can|must|so|that|which|who|where|when)$/i,
    FRA = /^(already|still|just|also|not|never|always|so|too|even|only|glad|angry|furious|happy|sad|afraid|worried|elsewhere|very|really|nobody|everyone|someone)$/i,
    FRM = /^(might|could|would|will|can|should|must|is|are|was|were|keeps|has|have|had|does|did|feels|seems|expect|expects|think|thinks)$/i,
    TIMEP = /^(last|next|this|every|past|few|each|first|second)\\s(year|years|month|months|week|weeks|summer|summers|winter|winters|spring|fall|time|times|day|days|night|season|decade)$/i;
  function thing(p) {
    var w = String(p || "").trim().split(/\\s+/);
    return w.length >= 2 && !FRA.test(w[0]) && !FRZ.test(w[w.length - 1]) && !w.slice(1, -1).some(function (x) { return FRM.test(x); }) && !TIMEP.test(w.join(" "));
  }
  /* the shared words in bold inside a person's own sentence */
  function hl(t, b) {
    var h = esc(t);
    if (!b) return h;
    String(b.w || "").split(/\\s+/).forEach(function (w) {
      w.length > 2 && (h = h.replace(new RegExp("\\\\b(" + w.replace(/[^a-z-]/gi, "") + "[a-z]*)\\\\b", "gi"), "<b>$1</b>"));
    });
    return h;
  }
  /* a short label for the bar: the thing itself, or the start of the shortest sentence */
  function label(b, xs) {
    if (thing(b.w)) return "\\u201c" + trim(b.w, 40) + "\\u201d";
    var L = (xs && xs.length ? xs : b.xs).map(function (x) { return String(x.t).replace(/\\s+/g, " ").trim(); }).sort(function (p, q) { return p.length - q.length; }),
      t = L[0] || b.w;
    return "\\u201c" + trim(t, 46) + "\\u201d";
  }
  function said(x, b) {
    return '<div class="rq"><b>' + esc(x.r.name) + "</b>" + (x.r.voice ? " · " + esc(x.r.voice) : "") + ": “" + (b ? hl(trim(x.t, 160), b) : esc(trim(x.t, 160))) + "” <i>(" + esc(whereOf(x)) + ")</i></div>";
  }""")
# agreement headlines
rep4("""    var who = typeof both === "string" ? both : a.xs.length + " respondents",
      m = a.side
        ? who + " put “" + a.b.w + "” on the " + a.side + " side" + (a.e != null ? ", with " + EMOS[a.e][0].toLowerCase() : "") + ". On this, the project already stands on common ground."
        : a.q >= 0
          ? who + " name “" + a.b.w + "” when they write about " + QWHAT[a.q] + ". It is part of the situation as more than one respondent sees it."
          : who + " tie “" + a.b.w + "” to " + EMOS[a.e][0].toLowerCase() + ". The same emotion attached to the same thing tends to hold steady.";
    /* v337: people who wrote the very same words are shown once, with every name, so the same sentence isn't read
       four times */
    var G = [],
      at = {};
    a.xs.forEach(function (x) {
      var k = trim(x.t, 160) + "|" + whereOf(x);
      at[k] == null ? ((at[k] = G.length), G.push([x])) : G[at[k]].push(x);
    });""", """    /* v337: people who wrote the very same words are shown once, with every name, so the same sentence isn't read
       four times */
    var G = [],
      at = {};
    a.xs.forEach(function (x) {
      var k = trim(x.t, 160) + "|" + whereOf(x);
      at[k] == null ? ((at[k] = G.length), G.push([x])) : G[at[k]].push(x);
    });
    var who = typeof both === "string" ? both : a.xs.length + " respondents",
      th = thing(a.b.w),
      one = G.length === 1,
      m = a.side
        ? th
          ? who + " put “" + a.b.w + "” on the " + a.side + " side" + (a.e != null ? ", with " + EMOS[a.e][0].toLowerCase() : "") + ". On this, the project already stands on common ground."
          : who + (one ? " wrote the same note, word for word," : " put the same thing on the " + a.side + " side in the same words (in bold below),") + (one ? " on the " + a.side + " side" : "") + (a.e != null ? ", with " + EMOS[a.e][0].toLowerCase() : "") + ". On this, the project already stands on common ground."
        : a.q >= 0
          ? one
            ? who + " gave the same answer, word for word, about " + QWHAT[a.q] + ". It is part of the situation as more than one respondent sees it."
            : th
              ? who + " name “" + a.b.w + "” when they write about " + QWHAT[a.q] + ". It is part of the situation as more than one respondent sees it."
              : who + " use the same words (in bold below) when they write about " + QWHAT[a.q] + ". It is part of the situation as more than one respondent sees it."
          : th
            ? who + " tie “" + a.b.w + "” to " + EMOS[a.e][0].toLowerCase() + ". The same emotion attached to the same thing tends to hold steady."
            : who + " tie the same thing, in the same words (in bold below), to " + EMOS[a.e][0].toLowerCase() + ". The same emotion attached to the same thing tends to hold steady.";""")
rep4("""      shown.map(function (g) { return g.length === 1 ? said(g[0]) : saidMany(g); }).join("") +""",
     """      shown.map(function (g) { return g.length === 1 ? said(g[0], th || one ? null : a.b) : saidMany(g, th || one ? null : a.b); }).join("") +""")
rep4("""  function saidMany(g) {""", """  function saidMany(g, b) {""")
rep4("""", in the same words: “" + esc(trim(g[0].t, 160)) + "” <i>(\"""", """", in the same words: “" + (b ? hl(trim(g[0].t, 160), b) : esc(trim(g[0].t, 160))) + "” <i>(\"""")
# bar labels
rep4("""<span class="rbl"><b>\\u201c' + esc(trim(it.b.w, 40)) + '\\u201d</b>""", """<span class="rbl"><b>' + esc(it.lab) + '</b>""")
rep4("""          return { b: x.b, k: "split", how: x.how, body: splitItem(x), where: x.how === "emo" ? "two far-apart emotions" : "read as helping and as hindering" };""",
     """          return { b: x.b, k: "split", how: x.how, body: splitItem(x), lab: label(x.b, x.pair), where: x.how === "emo" ? "two far-apart emotions" : "read as helping and as hindering" };""")
rep4("""            return { b: a.b, k: "agree", body: agreeItem(a), where:""", """            return { b: a.b, k: "agree", body: agreeItem(a), lab: label(a.b, a.xs), where:""")
# split headlines
rep4("""    var A = x.pair[0],
      B = x.pair[1],
      m =
        x.how === "side"
          ? A.r.name + " reads “" + x.b.w + "” as helping the goal; " + B.r.name + " reads it as hindering it. The same thing read two ways is where the project’s reading splits, and where a conversation would move it most."
          : A.r.name + " ties “" + x.b.w + "” to " + EMOS[A.e][0].toLowerCase() + "; " + B.r.name + " ties it to " + EMOS[B.e][0].toLowerCase() + ". Between them there is no ridge of indifference, so moving one toward the other takes real effort.";
    return '<div class="rit rsp"><div class="rm">' + esc(m) + "</div>" + said(A) + said(B) +""", """    var A = x.pair[0],
      B = x.pair[1],
      th = thing(x.b.w),
      m =
        x.how === "side"
          ? th
            ? A.r.name + " reads “" + x.b.w + "” as helping the goal; " + B.r.name + " reads it as hindering it. The same thing read two ways is where the project’s reading splits, and where a conversation would move it most."
            : A.r.name + " and " + B.r.name + " write about the same thing in the same words (in bold below) and read it opposite ways: " + A.r.name + " as helping the goal, " + B.r.name + " as hindering it. The same thing read two ways is where the project’s reading splits, and where a conversation would move it most."
          : th
            ? A.r.name + " ties “" + x.b.w + "” to " + EMOS[A.e][0].toLowerCase() + "; " + B.r.name + " ties it to " + EMOS[B.e][0].toLowerCase() + ". Between them there is no ridge of indifference, so moving one toward the other takes real effort."
            : A.r.name + " and " + B.r.name + " write about the same thing in the same words (in bold below), " + A.r.name + " with " + EMOS[A.e][0].toLowerCase() + " and " + B.r.name + " with " + EMOS[B.e][0].toLowerCase() + ". Between them there is no ridge of indifference, so moving one toward the other takes real effort.";
    return '<div class="rit rsp"><div class="rm">' + esc(m) + "</div>" + said(A, th ? null : x.b) + said(B, th ? null : x.b) +""")
# time words are not a shared thing; the same sentences under two phrases are one agreement
rep4("""      .filter(function (b) {
        return b.n >= 2;
      });
    /* a longer phrase used by the same people stands for its parts */""", """      .filter(function (b) {
        return b.n >= 2 && !TIMEP.test(b.w);
      });
    /* a longer phrase used by the same people stands for its parts */""")
rep4("""    return { agree: agree.sort(rank), split: split.sort(rank) };""", """    agree.sort(rank);
    var seenT = {};
    agree = agree.filter(function (a) {
      var k = a.xs.map(function (x) { return x.r.uid + ":" + String(x.t).trim(); }).sort().join("|");
      return !seenT[k] && (seenT[k] = 1);
    });
    return { agree: agree, split: split.sort(rank) };""")
open(P, 'w').write(s); print('ok splits')

# plain names for Q.4 to Q.7; no double comma; "the same words" rather than "it" after a cut piece
s = open(P).read()
def rep5(a, b):
    global s
    assert s.count(a) == 1, a[:90]
    s = s.replace(a, b)
rep5('''QWHAT = ["why the goal has not taken root", "the opposition", "the support", "Q.4", "Q.5", "Q.6", "Q.7"],''',
     '''QWHAT = ["why the goal has not taken root", "the opposition", "the support", "the conditions to establish (Q.4)", "what needs to be designed (Q.5)", "what needs to be redesigned (Q.6)", "what needs to be reinforced (Q.7)"],''')
rep5('''          : who + (one ? " wrote the same note, word for word," : " put the same thing on the " + a.side + " side in the same words (in bold below),") + (one ? " on the " + a.side + " side" : "") + (a.e != null ? ", with " + EMOS[a.e][0].toLowerCase() : "") + ". On this, the project already stands on common ground."''',
     '''          : who + (one ? " wrote the same note, word for word, on the " + a.side + " side" : " put the same thing on the " + a.side + " side, in the same words (in bold below)") + (a.e != null ? ", with " + EMOS[a.e][0].toLowerCase() : "") + ". On this, the project already stands on common ground."''')
rep5('''(x.b.n > 2 ? '<div class="rq"><i>' + (x.b.n - 2) + " more " + (x.b.n === 3 ? "respondent uses" : "respondents use") + " it too.</i></div>" : "")''',
     '''(x.b.n > 2 ? '<div class="rq"><i>' + (x.b.n - 2) + " more " + (x.b.n === 3 ? "respondent uses" : "respondents use") + (th ? " it too." : " the same words too.") + "</i></div>" : "")''')
open(P, 'w').write(s); print('ok splits 2')

# COMPARE TWO: "only one of them names" lists things only, never a cut piece; said() takes no list index
s = open(P).read()
for a, b in [
  ('''+ "</div>" + x.xs.slice(0, 2).map(said).join("") + "</div>";''', '''+ "</div>" + x.xs.slice(0, 2).map(function (y) { return said(y); }).join("") + "</div>";'''),
  ('''      oa = only(A, B),
      ob = only(B, A),''', '''      oa = only(A, B).filter(function (x) { return thing(x.w); }),
      ob = only(B, A).filter(function (x) { return thing(x.w); }),'''),
]:
    assert s.count(a) == 1, a[:80]
    s = s.replace(a, b)
open(P, 'w').write(s); print('ok compare')

# --- Taking Action titles: no cut pieces, from answers as well as notes (Gregory, 29 Nov 2026: his 11-20 workbook's
#     titles are the standard)
s = open(P).read()
def rep6(a, b):
    global s
    assert s.count(a) == 1, a[:90]
    s = s.replace(a, b)
rep6("""  /* the person's own first sentence, quoted: up to 14 words, cut at a word that can end it */""", """  /* v343: words cut out of a sentence: they run on into the next word ("volunteer fire department"), start with a verb
     ("resists funding", "splits referrals"), or follow "it" or "they" */
  var GSM_VS = /^(resists|opposes|splits|supports|blocks|says|works|needs|wants|makes|takes|keeps|runs|drives|drive|helps|hinders|refers|holds|fears|trusts|distrusts|rejects|accepts|ignores|slows|stops|pushes|leads|follows|seems|feels|looks|gets|goes|comes|lost|rose|fell|said|told|asked|thinks|knows|believes|expects|depends|relies|lacks)$/i,
    GSM_RUNON = /^(and|or|but|nor|is|are|was|were|be|been|the|a|an|of|to|in|on|for|with|at|by|from|that|which|who|as|so|than|because|if|when|while)$/i;
  var GSM_VB = /^(would|could|should|will|can|may|might|must|has|have|had|does|did|do|is|are|was|were|create|creates|make|makes|cause|causes|lead|leads|mean|means|need|needs|want|wants|keep|keeps|help|helps|hinder|hinders|work|works|run|runs|take|takes|give|gives|get|gets|go|goes|come|comes|show|shows|stay|stays|remain|remains|cost|costs|matter|matters|depend|depends|affect|affects|block|blocks|support|supports|oppose|opposes|let|lets|seem|seems|feel|feels|become|becomes|start|starts|stop|stops|rose|fell|lost|grew|left|went|came|said|told|already|still|never|always|also|just|really|only)$/i;
  /* 0: the words read as a thing; 1: they are cut from a clause, so use the sentence; a word: the name runs on, add it */
  function gsmTACut(p, s) {
    var w = String(p || "").replace(/[\u201c\u201d"]/g, "").trim().split(/\s+/);
    if (w.length && GSM_VS.test(w[0])) return 1;
    if (w.length > 1 && /^(like|as|than|about|near|before|after|into|onto|over|under|looks|seems|feels|says|said|because|anything|something)$/i.test(w[w.length - 1])) return 1;
    var S = String(s || ""),
      i = S.toLowerCase().indexOf(String(p).toLowerCase());
    if (i < 0) return 0;
    var nx = (/^\s+([A-Za-z0-9][\w'-]*)/.exec(S.slice(i + p.length)) || [])[1],
      pv = (/([A-Za-z][\w'-]*)\s+$/.exec(S.slice(0, i)) || [])[1];
    if (pv && /^(it|they|he|she|we|this|that|these|those)$/i.test(pv)) return 1;
    if (!nx || GSM_RUNON.test(nx) || GSM_VB.test(nx) || GSM_VS.test(nx) || /ed$/i.test(nx) || /[,.;:!?]/.test(S.charAt(i + p.length))) return 0;
    return /^\d/.test(nx) ? 1 : nx;
  }
  /* the sentence in the answers or notes that holds the words; a sentence that starts with "They" or "It" brings the
     one before it, so the title says who */
  function gsmTAFind(p) {
    var D = window.gsmData ? window.gsmData() : { a: [], m: [] },
      T = (D.a || []).concat((D.m || []).map(function (r) { return r && r[3]; })).concat(((D.p && D.p.m) || []).map(function (r) { return r && r[3]; })),
      re = new RegExp("\\\\b" + String(p).replace(/[.*+?^${}()|[\\]\\\\]/g, "\\\\$&") + "\\\\b", "i");
    for (var k = 0; k < T.length; k++) {
      var ss = String(T[k] || "").replace(/\\s+/g, " ").split(/(?<=[.!?])\\s+/);
      for (var j = 0; j < ss.length; j++)
        if (re.test(ss[j])) return /^(they|it|this|that|these|those|he|she)\\b/i.test(ss[j]) && j > 0 ? ss[j - 1] + " " + ss[j] : ss[j];
    }
    return "";
  }
  /* the person's own first sentence, quoted: up to 14 words, cut at a word that can end it */""")
rep6("""    if (gsmTAFrag(p0) && sent) p0 = gsmTASent(sent).replace(/^\\u201c|\\u201d$/g, "");""", """    var src0 = sent && sent.toLowerCase().indexOf(p0.toLowerCase()) >= 0 ? sent : gsmTAFind(p0) || sent;
    /* a "They ..." sentence from the card itself brings the sentence before it */
    if (src0 && /^(they|it|this|that|these|those|he|she)\\b/i.test(src0) && src0.split(/(?<=[.!?])\\s+/).length === 1) {
      var f0 = gsmTAFind(p0);
      f0 && f0.length > src0.length && f0.indexOf(src0.replace(/[.!?]+$/, "")) >= 0 && (src0 = f0);
    }
    var cut = gsmTAFrag(p0) ? 1 : gsmTACut(p0, src0);
    typeof cut === "string" && ((p0 = p0 + " " + cut), (cut = gsmTAFrag(p0) ? 1 : 0));
    if (cut && src0)
      p0 = (/^(they|it|this|that|these|those|he|she)\\b/i.test(src0.split(/(?<=[.!?])\\s+/).pop()) && src0.split(/(?<=[.!?])\\s+/).length > 1 && src0.split(/\\s+/).length <= 24
        ? "\\u201c" + src0.replace(/[.!?]+$/, "") + "\\u201d"
        : gsmTASent(src0)).replace(/^\\u201c|\\u201d$/g, "");""")
# a title never lists more than three note numbers
rep6("""      return gm ? "Keep the " + gm[1].toLowerCase() + (ids ? " in " + ids : "") + " from spreading into the acceptance around it" : null;""",
     """      var idl = String(ids || "").match(/\\bN\\d+\\b/g) || [];
      idl.length > 4 && (ids = gsmMeanList(idl.slice(0, 3).concat([idl.length - 3 + " more notes"])));
      return gm ? "Keep the " + gm[1].toLowerCase() + (ids ? " in " + ids : "") + " from spreading into the acceptance around it" : null;""")
open(P, 'w').write(s); print('ok titles')

# --- Taking Action sweep: WHAT TO WATCH FOR, WHY THIS HELPS, and DOES THIS ANSWER THE GOAL? say whole things
s = open(P).read()
def rep7(a, b):
    global s
    assert s.count(a) == 1, a[:90]
    s = s.replace(a, b)
rep7("""  /* the sentence in the answers or notes that holds the words;""", """  /* a thing in quotes, or, for a cut piece, the person's own sentence; "" for time words ("last year") */
  var GSM_TIME = /^(last|next|this|every|past|few|each)\\s(year|years|month|months|week|weeks|summer|winter|spring|fall|time|times|day|days|night|season)$/i;
  function gsmTAQ(x) {
    x = String(x || "").trim();
    if (!x || GSM_TIME.test(x)) return { t: "" };
    var f = gsmTAFind(x),
      c = x.indexOf(" ") > 0 ? (gsmTAFrag(x) ? 1 : gsmTACut(x, f)) : 0;
    typeof c === "string" && ((x = x + " " + c), (c = gsmTAFrag(x) ? 1 : 0));
    if (c && f) return { t: "\\u201c" + Gt(gsmTASent(f).replace(/^\\u201c|\\u201d$/g, "")) + "\\u201d", s: 1 };
    return { t: "\\u201c" + Gt(x) + "\\u201d" };
  }
  /* the sentence in the answers or notes that holds the words;""")
rep7("""    if ("TWO PEOPLE, TWO SIDES" === s.lab) return "Two groups read " + q(w[0]) + " two ways.";""",
     """    if ("TWO PEOPLE, TWO SIDES" === s.lab) {
      var tq = gsmTAQ(w[0]);
      return !tq.t ? "" : tq.s ? "Two groups read the same thing two ways, as in " + tq.t + "." : "Two groups read " + tq.t + " two ways.";
    }""")
rep7("""      return TR[k.emo[1]] < TR[k.emo[0]] ? "Your plans expect " + q(w[0]) + " to go more smoothly than your notes suggest." : "Your plans expect more resistance around " + q(w[0]) + " than your notes show.";""",
     """      var hq = gsmTAQ(w[0]);
      if (!hq.t) return "";
      return TR[k.emo[1]] < TR[k.emo[0]]
        ? hq.s ? "Your plans expect what is said in " + hq.t + " to go more smoothly than your notes suggest." : "Your plans expect " + hq.t + " to go more smoothly than your notes suggest."
        : hq.s ? "Your plans expect more resistance around what is said in " + hq.t + " than your notes show." : "Your plans expect more resistance around " + hq.t + " than your notes show.";""")
rep7("""                ' says <span class="purq" title="' +
                phAttr(d.c.sent) +
                '">“' +
                Gt(d.c.cl) +
                "”</span> (" +""", """                ' says <span class="purq" title="' +
                phAttr(d.c.sent) +
                '">“' +
                Gt(gsmTAFrag(d.c.cl) || gsmTACut(d.c.cl, d.c.sent) ? gsmTASent(d.c.sent).replace(/^\\u201c|\\u201d$/g, "") : d.c.cl) +
                "”</span> (" +""")
# DOES THIS ANSWER THE GOAL?: no question on a word like "nobody"; a name shows as written ("County Board")
rep7("""                    .filter(function (t) {
                      return !t.ak && !t.lk && t.n <= 2;
                    })""", """                    .filter(function (t) {
                      return !t.ak && !t.lk && t.n <= 2 && !/^(nobody|everyone|everybody|someone|somebody|anyone|anybody|anything|something|everything|nothing|people|person|thing|things|time|times|way|ways|lot)$/i.test(String(t.w));
                    })""")
rep7("""                        var fw = (new RegExp(
                            "\\\\b" + String(t.w).replace(/[^a-z0-9]/gi, "") + "[a-z]*",
                            "i",
                          ).exec(t.tx) || [t.w])[0].toLowerCase(),""", """                        var fw0 = new RegExp(
                            "\\\\b" + String(t.w).split("-").map(function (z) { return z.replace(/[^a-z0-9]/gi, ""); }).join("[\\\\s-]+") + "[a-z]*",
                            "i",
                          ).exec(t.tx),
                          fw = fw0 ? (/\\s/.test(fw0[0]) ? fw0[0] : fw0[0].toLowerCase()) : String(t.w).replace(/-/g, " "),""")
open(P, 'w').write(s); print('ok sweep')

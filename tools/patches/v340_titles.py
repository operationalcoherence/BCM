"""v340: Taking Action titles carry a whole thought, not a fragment (Gregory, 29 Nov 2026: "work keeps", "already
doing", "canyon residents fed us during the last incident" read as fragments; "its not enough to tell the story").
- A note a title starts from is quoted as the person's own sentence (up to 14 words), capitalised.
- A phrase that does not read as a thing (it starts on "already", "don't", ...; it ends on a verb, "up", "here", ...)
  is replaced by the sentence it came from.
- "Build on the support for X, then reach the other side" says who: "Start where people support X, then reach those
  who read it the other way"."""
P = 'gsm-readable.js'; s = open(P).read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:90]); s = s.replace(a, b)
rep("""        out.push({ g: g, id: lab });""", """        out.push({ g: gsmTASent(row[3]) || g, id: lab });""")
rep("""  function gsmTAGists(ids, n) {""", """  /* v340: does a phrase read as a thing, or as a cut piece of a sentence? */
  var GSM_FRAG_A = /^(already|still|just|also|not|never|always|don'?t|doesn'?t|didn'?t|can'?t|won'?t|isn'?t|aren'?t|up|down|here|there|very|really|so|too|even|only|glad|angry|furious|happy|sad|afraid|worried)$/i,
    GSM_FRAG_Z = /^(up|down|here|there|in|out|on|off|of|to|for|with|at|by|from|already|too|again|now|keeps|is|are|was|were|be|been|has|have|had|does|do|did|gets|goes|runs|makes|takes|works|needs|feels|looks|seems|might|could|would|should|will|can|must|the|a|an|and|or|but)$/i;
  function gsmTAFrag(p) {
    var w = String(p || "").replace(/[\\u201c\\u201d"]/g, "").trim().split(/\\s+/).filter(Boolean);
    if (w.length < 2) return false;
    var a = w[0].replace(/[^a-z']/gi, ""),
      z = w[w.length - 1].replace(/[^a-z']/gi, "");
    return GSM_FRAG_A.test(a) || GSM_FRAG_Z.test(z) || (w.length <= 3 && /ing$/i.test(z) && !/^(thing|ring|spring|string|building|meeting|morning|evening|funding|planning|training|housing|parking|clearing|crossing|landing|setting|siting|thinning|clothing|ceiling|wedding)$/i.test(z));
  }
  function gsmTAFragList(t) {
    return String(t || "").split(/,\\s*(?:and\\s+|or\\s+)?|\\s+and\\s+/).some(gsmTAFrag);
  }
  /* the person's own first sentence, quoted: up to 14 words, cut at a word that can end it */
  function gsmTASent(t) {
    var x = String(t || "").replace(/\\s+/g, " ").trim().split(/(?<=[.!?])\\s/)[0].replace(/[.!?]+$/, "").replace(/^["\\u201c]|["\\u201d]$/g, ""),
      w = x.split(" ");
    if (!x) return "";
    if (w.length > 14) {
      w = w.slice(0, 14);
      while (w.length > 6 && (GSM_EDGE[String(w[w.length - 1]).toLowerCase()] || GSM_FRAG_Z.test(w[w.length - 1]))) w.pop();
      x = w.join(" ").replace(/[,;:]$/, "") + "\\u2026";
    }
    return "\\u201c" + x.charAt(0).toUpperCase() + x.slice(1) + "\\u201d";
  }
  function gsmTAGists(ids, n) {""")
# sys: the part the first move starts with comes first, whatever the heading says
rep("""      gl = !sub && /^(opp|help|snr|sys)$/.test(seed || "") ? gsmTAGists(sids, 4) : [];
    /* v299: what holds the situation is named by the part the first move starts with */
    if (seed === "sys" && !sub) {""", """      gl = (!sub || gsmTAFragList(sub)) && /^(opp|help|snr|sys)$/.test(seed || "") ? gsmTAGists(sids, 4) : [];
    /* v299: what holds the situation is named by the part the first move starts with (v340: even when the heading
       names it, since the heading's names are often pieces of sentences) */
    if (seed === "sys" && (!sub || gsmTAFragList(sub))) {""")
rep("""      if (st && st[1].split(" ").length >= 2) return "Change what keeps " + q(st[1]) + " (" + st[2] + ") in place";""",
    """      if (st && st[1].split(" ").length >= 2 && !gsmTAFrag(st[1])) return "Change what keeps " + q(st[1]) + " (" + st[2] + ") in place";""")
# the phrase a card rests on: a fragment gives way to its sentence
rep("""    var ph = q(p0) + (nid ? " (" + nid + ")" : ""),""", """    if (gsmTAFrag(p0) && sent) p0 = gsmTASent(sent).replace(/^\\u201c|\\u201d$/g, "");
    var ph = q(p0) + (nid ? " (" + nid + ")" : ""),""")
rep("""both ? "Build on the support for " + ph + ", then reach the other side" : "Build on the support for " + ph],""",
    """both ? "Start where people support " + ph + ", then reach those who read it the other way" : "Build on the support for " + ph],""")
open(P, 'w').write(s); print('ok')

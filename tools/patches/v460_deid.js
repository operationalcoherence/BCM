/* v460 (Gregory, 15 Dec 2026: "make sure all PII and DII is removed from the admin/research feature when i get it").
   gsmDeId(workbook, opt) returns a copy with what identifies someone taken out. It runs on the sharer's device before
   anything is sent, and again on the admin page on everything it reads, so nothing downstream ever holds it.
   Fields are copied from a list, never by leaving some out. In text it removes by default: any capitalized word inside a
   sentence goes unless it is on the short list below, with names, places, organizations, contacts, links, addresses, dates,
   and long numbers. Each becomes ▮▮▮, which the engine does not read as a word. Fixed rules, so it can miss something
   (a name in lowercase that is not a common one, a description only one person fits): the notices say so.
   opt: {names: [..], voices: {}} where voices is a map kept across a project's workbooks. */
!(function () {
  var M = "▮▮▮",
    set = function (s) { var o = Object.create(null); s.split(" ").forEach(function (w) { o[w] = 1; }); return o; },
    /* common given names that are not also everyday words; matched in any case */
    GIVEN = set("aaron abigail adam adrian aidan alan albert alejandro alex alexander alexandra alexis alfred alice alicia allison amanda amber amy ana andrea andrew angela anita ann anna anne annie anthony antonio ariana arthur ashley barbara becky ben benjamin bernard beth betty beverly bob bobby bonnie brad bradley brandon brenda brendan brent brian bruce bryan caitlin caleb cameron carl carla carlos carmen carol caroline carolyn casey catherine cathy cheryl chloe chris christian christina christine christopher cindy claire claudia cody colin connie connor corey courtney craig crystal curtis cynthia dan daniel danielle darren dave david deborah debra denise dennis derek diana diane diego dominic donald donna doris dorothy doug douglas dylan edgar eduardo edward edwin eileen elaine eleanor elena elijah elizabeth ellen emily emma eric erica erik erin ethan eugene eva evan evelyn felipe fernando fiona florence frances francis francisco fred frederick gabriel gail gary geoffrey george gerald gina gloria gordon greg gregory gwen hannah harold harry heather hector heidi helen henry herbert howard hugh ian irene isaac isabella ivan jack jacob jacqueline jaime james jamie jane janet janice jared jason javier jean jeff jeffrey jenna jennifer jenny jeremy jerry jesse jessica jill jim jimmy joan joanna joanne joe joel john johnny jon jonathan jordan jorge jose joseph josh joshua joyce juan judith judy julia julian julie justin karen karl kate katherine kathleen kathryn kathy katie keith kelly ken kenneth kevin kim kimberly kristen kristin kyle lance larry laura lauren laurie lawrence leah lee leo leon leonard leslie linda lindsay lisa liz logan lori louis louise lucas lucy luis luke lynn madeline manuel marcia marcus margaret maria marie marilyn mario marissa marjorie marlene marsha martha martin marvin mary mateo matt matthew maureen maurice max megan melanie melissa michael michelle miguel mike mildred mitchell molly monica nancy naomi natalie nathan neil nicholas nick nicole noah nora norma norman oliver olivia omar oscar pablo pam pamela patricia patrick paul paula pedro peggy peter philip phillip phyllis rachel rafael ralph ramon randy raymond rebecca regina renee ricardo richard rick ricky rita roberta robert roberto robin rodney roger roland ronald ronnie rosa rosemary roy russell ruth ryan sally samantha samuel sandra sandy sara sarah scott sean sergio seth shannon sharon shawn sheila shelley sherry shirley simon sofia sonia sophia sophie stacy stanley stephanie stephen steve steven stuart sue susan suzanne sylvia tamara tammy tanya tara teresa terri terry theodore theresa thomas tiffany tim timothy tina todd tom tommy tony tracy travis trevor tyler valerie vanessa vernon veronica vicki victor victoria vincent virginia vivian walter warren wayne wendy wesley whitney william yolanda yvonne zachary zoe"),
    /* capitalized words that identify nobody */
    KEEP = set("I I'm I've I'd I'll Monday Tuesday Wednesday Thursday Friday Saturday Sunday January February March April May June July August September October November December Spring Summer Fall Autumn Winter Acceptance Indifference Distrust Aggression Defiance English Spanish Internet Covid Q Q1 Q2 Q3 Q4 Q5 Q6 Q7 GOAL BCM HOA FEMA NGO GIS US USA UK EU AI IT HR PR CEO CAS NFPA OK PM AM TV FAQ DIY PPE EMS EMT KPI ROI"),
    /* words that open a sentence and may stand before a name */
    OPEN = set("a an the this that these those there here when where while if as at in on of for from with without by to and but or so yet because since after before until once our my your his her their its we you he she they it who what why how which some many most all both each every any no not one two three several few other another also then now only even just still maybe perhaps however although though about over under between among during through via per like unlike including"),
    AL = "\\p{L}\\p{M}";
  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  function scrub(t, X) {
    if (typeof t !== "string" || !t) return t;
    var up = (t.match(/\p{Lu}/gu) || []).length, lo = (t.match(/\p{Ll}/gu) || []).length;
    /* written in capitals: read as ordinary text, or every word would look like a name */
    if (up > 12 && up > 1.5 * lo) t = t.toLowerCase();
    t = t
      .replace(/\b[\w.+-]+\s?@\s?[\w-]+(\.[\w-]+)+/g, M)
      .replace(/\b(?:https?:\/\/|www\.)\S+/gi, M)
      .replace(/\b[a-z0-9-]+\.(?:com|org|net|gov|edu|us|io|co|info)\b(?:\/\S*)?/gi, M)
      .replace(/(^|[^\w])@[\w.]{2,}/g, "$1" + M)
      .replace(/-?\b\d{1,3}\.\d{3,}\b/g, M)
      .replace(/\(?(?:\+?\d[\s().-]{0,2}){7,}/g, function (m) { return /^\d{1,3}(,\d{3})+$/.test(m.trim()) ? m : M + (/\s$/.test(m) ? " " : ""); })
      .replace(/\b\d{1,4}[\/-]\d{1,2}[\/-]\d{1,4}\b/g, M)
      .replace(/(^|[^\d,.$])\d{5,}(?![\d,])/g, "$1" + M)
      .replace(new RegExp("\\b\\d+[a-z]?\\s+(?:[" + AL + "]+\\s+){1,3}(?:street|st|road|rd|avenue|ave|lane|ln|drive|dr|court|ct|boulevard|blvd|circle|cir|highway|hwy|terrace|parkway|pkwy)\\b\\.?", "giu"), M);
    X.names.forEach(function (r) { t = t.replace(r, M); });
    t = t.replace(new RegExp("(?:Mr|Mrs|Ms|Mx|Dr|Prof|Rev|Sgt|Capt|Lt)\\.?\\s+\\p{Lu}[" + AL + "'’-]*", "gu"), M);
    var out = "", at = 0, re = new RegExp("(?<![" + AL + "\\d])[" + AL + "][" + AL + "\\d'’-]*", "gu"), m;
    while ((m = re.exec(t))) {
      var w = m[0], base = w.replace(/['’]s$/, "").replace(/['’-]+$/, ""), l = base.toLowerCase(), cap = /^\p{Lu}/u.test(w), go = false;
      if (GIVEN[l] && (cap || !X.low[l])) go = true;
      else if (cap && !KEEP[base.replace(/’/g, "'")] && !/^Q\d?$/.test(base)) {
        var before = t.slice(0, m.index), first = /(^|[.!?:;•\n\r]|[-–—]\s)[\s"“”'‘(\[*]*$/.test(before);
        /* an opening word inside a sentence ("If it's not broken") is not a name */
        if (!first) go = !OPEN[l];
        else if (/^\p{Lu}{2,}s?$/u.test(base)) go = true;
        else if (X.seen[l]) go = true;
        else if (/['’]s$/.test(w) && !OPEN[l] && !/^(let|here|today|everyone|everybody|nobody|someone|people|community|tomorrow)$/.test(l)) go = true;
        else if (!OPEN[l]) {
          var nx = new RegExp("^['’s]*\\s+(\\p{Lu}[" + AL + "'’-]*)", "u").exec(t.slice(m.index + w.length));
          nx && !KEEP[nx[1].replace(/’/g, "'")] && (go = true);
        }
        go && base.length > 2 && !OPEN[l] && (X.seen[l] = 1);
      }
      if (go) ((out += t.slice(at, m.index) + M), (at = m.index + w.length));
    }
    t = out + t.slice(at);
    return t
      .replace(/(?:#\s?)?\b\d+[A-Za-z]?\s+(?=▮)/g, "")
      .replace(/▮▮▮(?:(?:\s*[,&.-]?\s*|\s+(?:of|the|and|de|la|del|van|von)\s+(?:the\s+)?)▮▮▮)+/g, M);
  }
  function nameRe(L) {
    var S = Object.create(null);
    L.forEach(function (n) {
      n = String(n || "").replace(/\s+/g, " ").trim();
      if (!n || /^(mine|me|you|everyone|anonymous)$/i.test(n) || /^(R|Person|Respondent|Voice) ?\d+$/i.test(n)) return;
      n.length > 2 && (S[n] = 1);
      n.split(/[\s,.]+/).forEach(function (p) { p.length > 2 && !OPEN[p.toLowerCase()] && (S[p] = 1); });
    });
    return Object.keys(S).sort(function (a, b) { return b.length - a.length; }).map(function (n) {
      return new RegExp("(?<![" + AL + "\\d])" + esc(n) + "(?:['’]s)?(?![" + AL + "\\d])", "giu");
    });
  }
  function voice(v, V) {
    v = typeof v === "string" ? v.trim() : v;
    if (!v || typeof v !== "string") return v;
    if (/^mine$/i.test(v)) return "Mine";
    var k = "v:" + v.toLowerCase();
    if (!V[k]) V[k] = "Voice " + (Object.keys(V).length + 1);
    return V[k];
  }
  var ARR = function (x) { return Array.isArray(x) ? x : []; },
    OBJ = function (x) { return x && typeof x === "object" && !Array.isArray(x) ? x : {}; },
    ISO = /^\d{4}-\d\d-\d\d(T[\d:.]+Z?)?$/;
  /* strings and the keys of maps, at any depth; ids, dates and Q.n are left as they are */
  function deep(v, X) {
    if (typeof v === "string") return ISO.test(v) || /^Q\.\d$/.test(v) ? v : scrub(v, X);
    if (Array.isArray(v)) return v.map(function (y) { return deep(y, X); });
    if (v && typeof v === "object") {
      var o = {};
      Object.keys(v).forEach(function (k) { k === "w" || k === "by" || (o[deep(k, X)] = deep(v[k], X)); });
      return o;
    }
    return v;
  }
  function deId(w, opt) {
    if (!w || typeof w !== "object") return w;
    opt = opt || {};
    var P = OBJ(w.p), V = opt.voices || {}, N = [w.who].concat(opt.names || []), X, loc = String((P.loc && P.loc.name) || "") + "," + String(P.name || "");
    ARR(w.others).forEach(function (o) { o && N.push(o.name); });
    [w.m, P.m].forEach(function (L) { ARR(L).forEach(function (n) { Array.isArray(n) && typeof n[9] === "string" && N.push(n[9]); }); });
    ARR(w.log).concat(ARR(w.acts)).forEach(function (l) { l && N.push(l.w); });
    ARR(w.links).forEach(function (l) { l && N.push(l.by); });
    /* the place the map was opened on, part by part */
    loc.split(",").forEach(function (s) { s = s.replace(/\d+/g, " ").replace(/\s+/g, " ").trim(); s.length > 3 && N.push(s); });
    X = { names: nameRe(N.filter(function (n, i) { return n && N.indexOf(n) === i; })), seen: Object.create(null), low: Object.create(null) };
    ARR(w.voices).forEach(function (v) { voice(v, V); });
    /* where notes lie on the place map: kept to each other, moved off the Earth's real place */
    var c0 = null;
    ARR(P.m).forEach(function (n) {
      if (c0 || !Array.isArray(n)) return;
      c0 = n.length > 10 && isFinite(+n[9]) && n[9] !== null && n[9] !== "" ? [+n[9], +n[10]] : [+n[1] || 0, +n[2] || 0];
    });
    c0 = c0 || [0, 0];
    var mv = function (v, i) { return Math.round((v - c0[i]) * 1e5) / 1e5; },
      note = function (n, place) {
        if (!Array.isArray(n)) return null;
        var c = n.slice(0, 9), on = n.length > 10 && typeof n[9] === "number";
        c[3] = scrub(typeof c[3] === "string" ? c[3] : "", X);
        c.length > 7 && (c[7] = voice(c[7], V));
        if (place) {
          on || ((c[1] = mv(+c[1] || 0, 0)), (c[2] = mv(+c[2] || 0, 1)));
          c[4] = Array.isArray(c[4]) ? c[4].map(function (q) { return Array.isArray(q) ? [mv(+q[0] || 0, 0), mv(+q[1] || 0, 1)] : null; }).filter(Boolean) : null;
          on && ((c[9] = mv(+n[9], 0)), (c[10] = mv(+n[10], 1)));
        } else c[4] = null;
        return c;
      };
    /* twice: a name met inside one sentence is then known where it opens another */
    var run = function () {
      var o = {
        goal: scrub(String(w.goal || ""), X),
        a: [0, 1, 2, 3, 4, 5, 6].map(function (i) { return scrub(String(ARR(w.a)[i] || ""), X); }),
        m: ARR(w.m).map(function (n) { return note(n, false); }).filter(Boolean),
        p: { m: ARR(P.m).map(function (n) { return note(n, true); }).filter(Boolean) },
        voices: ARR(w.voices).map(function (v) { return voice(v, V); }),
        links: ARR(w.links).map(function (l) { return { f: l && l.f, t: l && l.t, r: l && l.r, w: scrub(String((l && l.w) || ""), X), src: l && l.src, at: l && l.at }; }),
        log: ARR(w.log).map(function (l) { return { t: l && l.t, k: l && l.k, i: l && /^(goal|Q\.\d|n[a-z0-9]+)$/.test(l.i || "") ? l.i : "", d: (/\(Q\d\)/.exec((l && l.d) || "") || [""])[0] }; }),
        others: [],
        who: "",
        fig: {},
        sv: w.sv || 2,
        view: w.view === "place" ? "place" : "line",
      };
      if (ARR(P.m).length && (P.loc || P.c)) ((o.p.loc = { name: "", lat: 0, lng: 0 }), (o.p.c = [0, 0, (P.c && +P.c[2]) || 14]), (o.p.name = ""), P.reach && (o.p.reach = P.reach));
      ["decisions", "asks", "acts", "eh", "ls", "mt", "gone", "remap"].forEach(function (k) { w[k] != null && (o[k] = deep(w[k], X)); });
      return o;
    };
    run();
    return run();
  }
  window.gsmDeId = deId;
  window.gsmDeId.text = function (t, names) { return scrub(String(t || ""), { names: nameRe(names || []), seen: Object.create(null), low: Object.create(null) }); };
})();


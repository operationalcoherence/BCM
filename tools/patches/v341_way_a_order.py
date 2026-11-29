"""v341: way A no longer zig-zags. Inside each emotion band (strategy cards) and on the plain way through a card's
notes, the stops are put in the shortest order that keeps the band order, every stop, the start and the goal.
Usage: python3 tools/patches/v341_way_a_order.py gsm-readable.js"""
import sys
P = sys.argv[1]; s = open(P).read()
def rep(a, b):
    global s
    assert s.count(a) == 1, a[:80]
    s = s.replace(a, b)

# 1) helper, next to viaPts
rep("""    function viaPts(pts) {""", """    /* v341: the shortest order through a set of notes, starting from fr ([x, y]) and, if to is given, ending
       next to it: nearest note first, then 2-opt (reverse any stretch that makes the line shorter). Keeps every
       note; only the order inside the set changes, so a long way no longer zig-zags across the map. */
    function shortOrder(nsIn, fr, to) {
      var o = nsIn.slice(),
        q = [],
        at = fr;
      while (o.length) {
        var bi = 0,
          bd = 1e18;
        for (var i = 0; i < o.length; i++) {
          var d = Math.hypot(o[i].x - at[0], o[i].y - at[1]);
          if (d < bd) {
            bd = d;
            bi = i;
          }
        }
        at = [o[bi].x, o[bi].y];
        q.push(o.splice(bi, 1)[0]);
      }
      var P = function (k) {
          return k < 0 ? fr : k >= q.length ? to : [q[k].x, q[k].y];
        },
        D = function (a, b) {
          return a && b ? Math.hypot(a[0] - b[0], a[1] - b[1]) : 0;
        },
        better = true,
        guard = 0;
      while (better && guard++ < 60) {
        better = false;
        for (var i = 0; i < q.length - 1; i++)
          for (var j = i + 1; j < q.length; j++) {
            var a = P(i - 1),
              b = P(i),
              c = P(j),
              e = P(j + 1),
              was = D(a, b) + D(c, e),
              now = D(a, c) + D(b, e);
            if (now < was - 1e-6) {
              var mid = q.slice(i, j + 1).reverse();
              for (var k = 0; k < mid.length; k++) q[i + k] = mid[k];
              better = true;
            }
          }
      }
      return q;
    }
    function viaPts(pts) {""")

# 2) the plain way through a card's notes: shortest order from the start to the goal
rep("""      var own = viaPts(
        [[START.x, START.y]]
          .concat(
            ns.map(function (n) {""", """      var own = viaPts(
        [[START.x, START.y]]
          .concat(
            shortOrder(ns, [START.x, START.y], [GOAL.x, GOAL.y]).map(function (n) {""")

# 3) strategy way A: keep the band order; shortest order inside each band
rep("""            seq = lowNs.concat(rgN ? [rgN] : []).concat(tgN ? [tgN] : []);""",
"""            seq = [];
          /* v341: band by band (distrust, aggression, defiance), each in its shortest order from where the last ended */
          var bAt = [START.x, START.y];
          [1, 2, 3].forEach(function (sv, bi, arr) {
            var band = lowNs.filter(function (n) {
              return STEP[n.e] === sv;
            });
            if (!band.length) return;
            var nxt = arr.slice(bi + 1).some(function (sw) {
              return lowNs.some(function (n) {
                return STEP[n.e] === sw;
              });
            })
              ? null
              : rgN
                ? [rgN.x, rgN.y]
                : tgN
                  ? [tgN.x, tgN.y]
                  : [GOAL.x, GOAL.y];
            band = shortOrder(band, bAt, nxt);
            seq = seq.concat(band);
            bAt = [band[band.length - 1].x, band[band.length - 1].y];
          });
          lowNs = seq.slice();
          seq = seq.concat(rgN ? [rgN] : []).concat(tgN ? [tgN] : []);""")
open(P, 'w').write(s)
print('ok')

# 4) way B (firm ground only): the same shortest order, start to goal
s = open(P).read()
a = """              .concat(
                firmNs.map(function (n) {
                  return [n.x, n.y];"""
assert s.count(a) == 1
s = s.replace(a, """              .concat(
                shortOrder(firmNs, [START.x, START.y], [GOAL.x, GOAL.y]).map(function (n) {
                  return [n.x, n.y];""")
open(P, 'w').write(s); print('ok B')

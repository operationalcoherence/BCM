"""v465: a place-map workbook's short report shows both landscapes: the real land with its terrain, and the one the notes make
(Gregory, 15 Dec 2026, 18:36: "The spatial pdf should show both the abstract map and the regular one - with terrain!").
Run from the repo root on v464's gsm-readable.js."""
F = 'gsm-readable.js'
s = open(F, encoding='utf-8').read()
def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:100])
    s = s.replace(a, b)
rep('t && (t.textContent = "v464");', 't && (t.textContent = "v465");')
rep('''      SHORT && (R.bareClean = await shoot(bare, true));''', '''      var tog = function () { return [].slice.call(bare.querySelectorAll(".rtog button")); };
      /* v465: both views of a place, each waited for until its elevation and imagery are on it, then the switch is put back */
      if (SHORT && 2 === tog().length) {
        var was0 = tog()[1].classList.contains("on") ? 1 : 0,
          view = async function (i) {
            tog()[i] && !tog()[i].classList.contains("on") && tog()[i].click();
            await until(function () { var b = tog()[i]; return b && b.classList.contains("on") && bare._rel && bare.querySelector("canvas"); }, 20000);
            /* the credit shows once the imagery (or the roads and names) is drawn; offline it never does, and the land is taken as it is */
            await until(function () { var a = bare.querySelector(".attr"), b = bare.querySelector(".busy"); return a && "none" !== a.style.display && (!b || "none" === getComputedStyle(b).display); }, 15000);
            await sleep(700);
            var a = bare.querySelector(".attr");
            return { im: await shoot(bare), clean: await shoot(bare, true), cr: a && "none" !== a.style.display ? clean(a.textContent) : "" };
          };
        say("Drawing the real land…");
        R.real = await view(0);
        say("Drawing the landscape the notes make…");
        R.made = await view(1);
        R.bareImg = R.made.im || R.bareImg;
        R.bareClean = R.made.clean;
        tog()[was0] && !tog()[was0].classList.contains("on") && tog()[was0].click();
        await sleep(300);
      }
      SHORT && !R.bareClean && (R.bareClean = await shoot(bare, true));''')
rep('''    /* THE LANDSCAPE */
    if (R.bareImg) {
      page();
      y = 0;
      var bt = await trim(R.bareImg), hgt = Math.min(390, (W * bt.h) / bt.w);
      K("The landscape", M, 44);
      y = img(bt, 14, 62, W - 28, hgt) + 18;''', '''    /* ONE PLACE, TWO LANDSCAPES (place maps, v465) */
    var RL = R.real && R.real.clean && (await cutout(await trim(R.real.clean)));
    if (R.real && R.real.im && R.made && R.made.im) {
      page("One place, two landscapes");
      y = 62;
      var two = [[await trim(R.real.im), "The real land", "The ground as it is" + (R.loc ? " around " + R.loc : "") + ": its own hills and valleys, with the emotions in the notes laid over them." + (R.real.cr ? "" : " The real map could not be loaded for this copy, so the ground is drawn plain."), R.real.cr],
        [await trim(R.made.im), "The landscape the notes make", "The same place, shaped by the emotions instead: acceptance is the high ground, indifference a ridge, and distrust, aggression, and defiance the low ground.", R.made.cr]];
      two.forEach(function (z, i) {
        y = K(z[1], M, y);
        y = T(z[2], M, y, CW, 9.6) + 8;
        y = img(z[0], 14, y, W - 28, 262) + 5;
        z[3] && (y = T(z[3], M, y, CW, 6.5, { col: MUTE }));
        y += 16;
      });
    }
    /* THE LANDSCAPE */
    if (R.bareImg) {
      page();
      y = 0;
      var bt = await trim(R.bareImg), hgt = Math.min(390, (W * bt.h) / bt.w);
      K("The landscape", M, 44);
      /* where both landscapes have their own page, this one opens on a stretch of the real land */
      var rb = R.real && R.made && RL && RL.win(0.3, W / 250, 1.5);
      if (rb) doc.addImage(rb.url, "JPEG", 0, 62, W, 250, undefined, "FAST"), (y = 330);
      else y = img(bt, 14, 62, W - 28, hgt) + 18;''')
rep('''    async function stretch(x, y, w, h, fx, z) {
      var c = CO && CO.win(fx, w / h, z);''', '''    async function stretch(x, y, w, h, fx, z, src) {
      var c = (src || CO) && (src || CO).win(fx, w / h, z);''')
rep('y = (await stretch(0, 0, W, 230, px, 1.6)) ? 252 : 50;', 'y = (await stretch(0, 0, W, 230, RL ? 0.7 : px, 1.6, RL)) ? 252 : 50; /* on a place map, the story is told on the real land */')
rep('T(pl ? "Each note sits where it was marked, colored by its emotion." :', 'T(pl ? "Each note sits where it was marked, colored by its emotion." + (R.placeCr ? " Map: " + R.placeCr + "." : "") :')
rep("""            done || ((done = 1), res(u ? { url: u, w: w || 4, h: h || 3 } : null));""", """            var ca = document.querySelector("#gsm-place .leaflet-control-attribution");
            R.placeCr = ca ? clean(ca.textContent.replace(/^.*?Leaflet\\s*\\|?\\s*/, "")).replace(/\\.$/, "") : "";
            done || ((done = 1), res(u ? { url: u, w: w || 4, h: h || 3 } : null));""")
open(F, 'w', encoding='utf-8').write(s)

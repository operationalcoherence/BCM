"""v353 (Gregory, 1 Dec 2026: "full screen mode in taking action bugs. overlapping walk through text, overlapping
upper text"). Run from the repo root, on top of v352:  python3 tools/patches/v353.py
then rebuild:
  npx esbuild@0.24 gsm-readable.js --minify --outfile=gsm-preview.js
  npx esbuild tools/relief/relief.js --bundle --minify --format=iife --outfile=gsm-relief.js   (three@0.187.0)

1. In full screen, the walk caption (and the Landscape Analysis tour caption) is docked under the map, never over it.
2. Card full screen gets a white bar behind "Close full screen", so the card's text scrolls under it."""
R, G = 'tools/relief/relief.js', 'gsm-readable.js'
EDITS = [
 (R, ".grel.capdock.fs .tourcap,.grel.capdock.cfs .tourcap{top:auto!important;bottom:10px;right:12px;max-width:none!important;max-height:34%;overflow:auto;",
     ".grel.capdock.fs{align-items:flex-start!important}.grel.capdock.fs .tourcap,.grel.capdock.cfs .tourcap{top:auto!important;bottom:8px;right:12px;max-width:none!important;max-height:40vh;overflow:auto;box-shadow:none;"),
 (R, "const cfs = D.card && host.closest('.gtfs-on'), h = fs ? window.innerHeight : cfs ? Math.round(Math.max(420, window.innerHeight * 0.78)) :",
     "const cfs = D.card && host.closest('.gtfs-on'), cdk = (fs || cfs) && wrap.classList.contains('capdock'), h = fs ? window.innerHeight : cfs ? Math.round(Math.max(cdk ? 520 : 420, window.innerHeight * (cdk ? 1 : 0.78) - (cdk ? 72 : 0))) :"),
 (R, "wrap.style.height = fs ? '' : h + 'px'; renderer.setSize(vw, h);",
     "/* v353 (Gregory, 1 Dec 2026: \"overlapping walk through text\"): in full screen the walk or tour caption is docked under the map, not laid over it */\n    if (typeof cap !== 'undefined') cap.style.right = cdk ? '12px' : cap.style.right; const capH = cdk && typeof cap !== 'undefined' ? cap.offsetHeight + 16 : 0, hc = Math.max(240, h - capH - (capH ? renderer.domElement.offsetTop || 0 : 0)); wrap._capH = capH;\n    wrap.style.height = fs ? '' : h + 'px'; renderer.setSize(vw, hc);"),
 (R, "camera.aspect = vw / h;", "camera.aspect = vw / hc;"),
 (R, "if (typeof tbar !== 'undefined') tbar.style.left = pad + vw / 2 + 'px';",
     "if (typeof tbar !== 'undefined') { tbar.style.left = pad + vw / 2 + 'px'; tbar.style.bottom = capH ? capH + 14 + 'px' : ''; }"),
 (R, "const cb = wrap.classList.contains('capdock') && (wrap.classList.contains('fs') || wrap.classList.contains('cfs')) ? cap.offsetHeight + 14 : 0;", "const cb = 0;"),
 (R, "if (wrap.classList.contains('capdock')) { cap.style.top = cap.style.right = ''; return; }",
     "if (wrap.classList.contains('capdock')) { cap.style.top = ''; if ((wrap.classList.contains('fs') || wrap.classList.contains('cfs')) && Math.abs(cap.offsetHeight + 16 - (wrap._capH || 0)) > 2) size(); return; }"),
 (R, "wrap.classList.toggle('capdock', sh); cap.style.top = cap.style.right = ''; size();",
     "wrap.classList.toggle('capdock', sh); cap.style.top = cap.style.right = ''; size(); if (sh) size();"),
 (R, "      if (sh) { const at = cap.querySelector('.wk .at')",
     "      if (sh && (wrap.classList.contains('fs') || wrap.classList.contains('cfs')) && Math.abs(cap.offsetHeight + 16 - (wrap._capH || 0)) > 2) { size(); dirty = true; }\n      if (sh) { const at = cap.querySelector('.wk .at')"),
 (R, "setTimeout(() => { try { wrap.scrollIntoView({ block: 'nearest' }); } catch (e) {} }, 60); }",
     "}\n    /* v353: once the caption has docked under the map, bring the whole map and caption into view, below the Close full screen bar */\n    if (D.card) [80, 450].forEach(t => setTimeout(() => { try { if (WALK && host.closest('.gtfs-on')) wrap.scrollIntoView({ block: 'start' }); } catch (e) {} }, t));"),
 (G, "#gsm .coa.gtfs-on .gtfsb{position:fixed;top:10px;right:12px;z-index:2147483001;background:#222;color:#fff;padding:9px 15px;font-size:14px;margin:0}",
     "#gsm .coa.gtfs-on .gtfsb{position:fixed;top:10px;right:12px;z-index:2147483001;background:#222;color:#fff;padding:9px 15px;font-size:14px;margin:0}#gsm .coa.gtfs-on::before{content:\\\"\\\";position:fixed;top:0;left:0;right:0;height:56px;background:#fff;border-bottom:1px solid #e4e4e4;z-index:2147483000}#gsm .coa.gtfs-on .grel{scroll-margin-top:64px}"),
]
src = {}
for f, a, b in EDITS:
    s = src.setdefault(f, open(f).read())
    assert s.count(a) == 1, (f, s.count(a), a[:70])
    src[f] = s.replace(a, b)
for f, s in src.items(): open(f, 'w').write(s)
print('v353 applied')

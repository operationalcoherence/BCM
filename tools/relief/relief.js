/* Pattern Synthesis relief model (approved 12 Nov 2026). Bundled with three.js into gsm-relief.js,
   loaded only when the Pattern Synthesis map mounts. window.gsmRelief.mount(el, D) -> {hl(i), dispose()} */
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const CSS = `
.grel{position:relative;width:100%;background:#fff;border:1px solid #e4e4e4;overflow:hidden;touch-action:none}
.grel canvas{display:block}
.grel .lbs{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.grel .lb{position:absolute;left:0;top:0;white-space:nowrap}
.grel .ldr{position:absolute;left:0;top:0;height:1px;background:rgba(20,20,20,.75);box-shadow:0 0 0 1px rgba(255,255,255,.55);transform-origin:0 50%;pointer-events:none;display:none}
.grel .nl{font:bold 12.5px Helvetica,Arial,sans-serif;color:#111;text-shadow:0 0 3px #fff,0 0 3px #fff,0 0 3px #fff}
.grel .lb.on,.grel .lb:hover,.grel .lb.tfoc{filter:none!important}.grel .lb.tfoc{background:#fff;border-radius:5px;padding:1px 4px;box-shadow:0 0 0 2px #fff,0 0 12px 4px rgba(255,255,255,.95);z-index:5}
.grel .tourbar .tpn{font:14px Questrial,Helvetica,Arial,sans-serif;padding:8px 14px;border-radius:20px;background:#fff;border:1px solid #222;display:none}
.grel .ql{font:bold 12px Helvetica,Arial,sans-serif;background:#111;color:#fff;padding:2px 5px}
.grel .pl{font:bold 13px Helvetica,Arial,sans-serif;letter-spacing:.1em;color:#111;text-shadow:0 0 3px #fff,0 0 3px #fff,0 0 4px #fff}
.grel .side{font:bold 17.5px Helvetica,Arial,sans-serif;letter-spacing:.14em;color:#1f6f66;text-shadow:0 0 3px #fff,0 0 3px #fff}.grel .side.hd{color:#8a2a22}@media(max-width:560px){.grel .side{font-size:12px;letter-spacing:.08em}}.grel .side.ax{color:#333}.grel .lb.hit{pointer-events:auto;cursor:pointer}.grel .tip{position:absolute;display:none;z-index:4;max-width:340px;max-height:60%;overflow:auto;background:#222;color:#fff;font:13px/1.45 Questrial,Helvetica,Arial,sans-serif;padding:8px 10px;border-radius:2px;box-shadow:0 2px 8px rgba(0,0,0,.3)}.grel .tip b{display:block;margin-bottom:3px}.grel .tip .sm{opacity:.75;font-size:12px;margin-top:4px}
.grel .rdm{font:bold 12px Helvetica,Arial,sans-serif;color:#fff;background:#111;width:22px;height:22px;line-height:20px;text-align:center;border-radius:50%;border:2px solid #fff;box-shadow:0 1px 3px rgba(0,0,0,.4)}
.grel .clt{font:600 12px Helvetica,Arial,sans-serif;color:#111;background:#fff;border:1.5px solid #111;border-radius:999px;padding:3px 9px 3px 3px;display:inline-flex;align-items:center;gap:6px;box-shadow:0 1px 3px rgba(0,0,0,.25);transition:opacity .15s}.grel .clt i{font-style:normal;width:20px;height:20px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:700}
.grel .rdm.on{background:#7a1d12;transform:scale(1.25)}
.grel .wn{font:bold 11px Helvetica,Arial,sans-serif;min-width:18px;height:18px;line-height:15px;padding:0 3px;text-align:center;border-radius:9px;border:1.5px solid #fff;box-shadow:0 1px 2px rgba(0,0,0,.45)}.grel .wl{font:bold 14px Helvetica,Arial,sans-serif;width:26px;height:26px;line-height:22px;text-align:center;border-radius:50%;border:2px solid #fff;box-shadow:0 1px 3px rgba(0,0,0,.45)}.grel .bt{position:absolute;top:8px;background:#fff;border:1px solid #222;font:12px Questrial,Helvetica,Arial,sans-serif;padding:4px 9px;cursor:pointer;z-index:3}
.grel.fs{position:fixed;inset:0;z-index:2147483000;border:0}.grel .grfs{display:none!important}.grel.fs .grfs,.grel.cfs .grfs{display:block!important}.grel .fsleg{position:absolute;top:0;bottom:0;left:0;width:min(340px,86vw);background:rgba(255,255,255,.82);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border-right:1px solid #ddd;padding:52px 14px 14px;overflow:auto;z-index:4;transform:translateX(0);transition:transform .2s}.grel .fsleg.shut{transform:translateX(-100%)}.grel .fsleg .grleg{margin:0}.grel .fslb{position:absolute;top:8px;left:8px;z-index:5;background:#fff;border:1px solid #222;font:12px Questrial,Helvetica,Arial,sans-serif;padding:4px 9px;cursor:pointer}.grel .brand{position:absolute;top:auto;left:auto;width:auto;height:auto;pointer-events:none;right:12px;bottom:10px;z-index:3;font:12px Questrial,Helvetica,Arial,sans-serif;letter-spacing:.12em;color:#333;background:rgba(255,255,255,.75);padding:3px 8px}.grel .brand b{font-weight:700}
.grel .tourcap{position:absolute;left:12px;right:12px;top:48px;z-index:3;max-width:640px;background:rgba(255,255,255,.96);border:1px solid #222;box-shadow:0 2px 10px rgba(0,0,0,.25);padding:12px 16px 12px;font:17px/1.5 Questrial,Helvetica,Arial,sans-serif;color:#111;display:none;pointer-events:none}.grel .tourcap .ta{font-size:12.5px;letter-spacing:.14em;font-weight:700;color:#555}.grel .tourcap .tm{font-size:15px;line-height:1.45;color:#333;margin:4px 0 8px;padding:0 0 8px;border-bottom:1px solid #ddd}.grel .tourcap .tt{font-weight:700;font-size:20px;line-height:1.3;margin:3px 0 4px}.grel .tourcap .tp{height:4px;background:#e4e1d8;margin-top:10px}.grel .fslay{position:absolute;top:46px;z-index:4;margin:0!important;padding:8px 10px;background:rgba(255,255,255,.88);border:1px solid #ccc;display:flex;flex-wrap:wrap;gap:6px;align-items:center}.grel .fslay .lhelp{display:none}.grel.touring .fslay{display:none!important}.grel .tourbar{position:absolute;bottom:44px;left:50%;transform:translateX(-50%);z-index:4;display:flex;gap:10px;align-items:center}.grel .tourbar .bt{position:static}.grel .tourbar .tpb{font:bold 17px Questrial,Helvetica,Arial,sans-serif;padding:11px 24px 11px 20px;background:#111;color:#fff;border:2px solid #fff;border-radius:28px;box-shadow:0 2px 10px rgba(0,0,0,.35);letter-spacing:.02em}.grel .tourbar .tpb::before{content:'\\25B6';display:inline-block;margin-right:10px;font-size:14px}.grel .tourbar .tpb[data-st=pause]::before{content:'\\275A\\275A';font-size:12px;letter-spacing:-2px}.grel .tourbar .tpb:hover{background:#7a1d12}.grel .tourbar .tpe{font:14px Questrial,Helvetica,Arial,sans-serif;padding:8px 14px;border-radius:20px;background:#fff;border:1px solid #222;display:none}.grel .tourcap .tp i{display:block;height:3px;background:#111;width:0}
.grel .walkbar{display:flex;gap:8px;align-items:center;margin-top:9px}
.grel .walkbar .bt{position:static;font:14px Questrial,Helvetica,Arial,sans-serif;padding:7px 14px;border-radius:18px;background:#fff;border:1px solid #222}
.grel .walkbar .bt.wnx{background:#111;color:#fff;border-color:#fff;font-weight:700;box-shadow:0 2px 8px rgba(0,0,0,.3)}
.grel .walkbar .bt:disabled{opacity:.35;cursor:default}
.grel .bt.wgo{font-weight:700;background:#111;color:#fff;border-color:#111}
.grel .wad{position:absolute;top:10px;left:50%;transform:translateX(-50%);z-index:4;display:flex;flex-direction:column;align-items:center;gap:5px;pointer-events:none}.grel .wad>*{pointer-events:auto}.grel .wadt{font:13px Questrial,Helvetica,Arial,sans-serif;letter-spacing:.08em;color:#111;background:rgba(255,255,255,.9);padding:2px 10px;border-radius:10px}.grel .wad .bt.wgo{font:700 15px Questrial,Helvetica,Arial,sans-serif;padding:9px 20px;border-radius:22px;box-shadow:0 2px 10px rgba(0,0,0,.3);animation:wadp 1.6s ease-in-out 3}.grel.walking .wad{display:none!important}@media (max-width:620px){.grel .wad{top:40px}}@media (prefers-reduced-motion:reduce){.grel .wad .bt.wgo{animation:none}}@keyframes wadp{0%,100%{box-shadow:0 2px 10px rgba(0,0,0,.3),0 0 0 0 rgba(242,180,0,.75)}50%{box-shadow:0 2px 10px rgba(0,0,0,.3),0 0 0 9px rgba(242,180,0,0)}}
.grel.console .bt{display:none!important}.grel.console .walkbar .bt{display:inline-block!important}.grel.console .walkbar .bt.wnts{margin-left:auto}.grel.console .walkbar .bt.off{display:none!important}.grel .tourcap .wrow{display:flex;gap:10px 26px;align-items:flex-start}.grel .tourcap .wrow>.tx{flex:1 1 56%;min-width:0}.grel .tourcap .wrow>.wbk{flex:1 1 44%;min-width:0;margin:3px 0 0!important;padding:0 0 0 18px!important;border-top:0!important;border-left:1px solid #ddd}@media (max-width:900px){.grel .tourcap .wrow{flex-direction:column}.grel .tourcap .wrow>.wbk{padding:6px 0 0!important;border-left:0;border-top:1px solid #eee!important}}.grel.console .grfs.fslb{top:10px;left:10px}
.grel.console .tourcap{left:0!important;right:0!important;bottom:0!important;top:auto!important;max-width:none!important;max-height:none!important;overflow:visible!important;border-width:1px 0 0!important;box-shadow:0 -2px 10px rgba(0,0,0,.08)!important;padding:8px 18px 10px!important;background:#fff!important;font-size:15px!important}
.grel.console .tourcap .wk{order:0;margin:0 0 6px;padding:0 0 6px;border-top:0;border-bottom:1px solid #ddd;font-size:13px}.grel.console .tourcap .ta{font-size:12px;margin:0 0 2px}
.grel.console .tourcap .tx{max-height:none!important;overflow:visible!important;font-size:16px!important;line-height:1.5!important;color:#111!important;}
.grel .tourcap .wbr{margin:8px 0 0;border-left:4px solid #111;padding:2px 0 2px 10px}.grel .tourcap .wbrh{font-size:12px;font-weight:700;letter-spacing:.12em;color:#111;margin:0 0 3px}.grel .tourcap .wbrr{display:flex;gap:8px;margin:2px 0;font-size:14.5px;line-height:1.4}.grel .tourcap .wbrr b{flex:0 0 92px;font-size:11.5px;letter-spacing:.1em;padding-top:2px}.grel .tourcap .tx>p{margin:0}.grel .tourcap .wk span{cursor:pointer}.grel .tourcap .wk span:hover{text-decoration:underline}.grel .walkbar .bt.wpl{min-width:84px}.grel.console .walkbar .bt.wpl,.grel.console .walkbar .bt:not(.wend):not(.wnts){display:none!important}.grel.console .walkbar .bt.wnts.off{display:inline-block!important;visibility:hidden}.grel .walkbar .wsld{flex:1 1 auto;min-width:160px;margin:6px 14px 6px 0;height:22px;-webkit-appearance:none;appearance:none;background:transparent;cursor:pointer}.grel .walkbar .wsld::-webkit-slider-runnable-track{height:6px;border-radius:3px;background:linear-gradient(to right,#f2b400 var(--p,0%),#dedad0 var(--p,0%))}.grel .walkbar .wsld::-moz-range-track{height:6px;border-radius:3px;background:#dedad0}.grel .walkbar .wsld::-moz-range-progress{height:6px;border-radius:3px;background:#f2b400}.grel .walkbar .wsld::-webkit-slider-thumb{-webkit-appearance:none;width:20px;height:20px;margin-top:-7px;border-radius:50%;background:#111;border:3px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.4)}.grel .walkbar .wsld::-moz-range-thumb{width:16px;height:16px;border-radius:50%;background:#111;border:3px solid #fff}.grel .tourcap .wbr{display:grid;grid-template-columns:repeat(2,minmax(0,560px));justify-content:start;gap:3px 36px}.grel .tourcap .wbrh{grid-column:1/-1}@media (max-width:900px){.grel .tourcap .wbr{grid-template-columns:1fr}}.grel.console .walkbar .bt.wend{position:absolute;top:6px;right:12px;margin:0;padding:2px 9px;border:0;background:none;box-shadow:none;font-size:18px;line-height:1;color:#555}.grel.console .walkbar .bt.wend:hover{color:#111}.grel.console .walkbar .bt.wnts{border:0;background:none;box-shadow:none;text-decoration:underline;color:#444;padding:4px 2px}.grel .tourcap .wplb{position:absolute;left:0;right:0;top:0;height:4px;background:#e6e3da;display:none}.grel .tourcap .wplb i{display:block;height:100%;width:0;background:#f2b400}.grel .tourcap .wbk:empty{display:none}.grel .tourcap .wbk{margin:6px 0 0;padding:6px 0 0;border-top:1px solid #eee;font-size:14px;line-height:1.45;color:#333}.grel .tourcap .wb1{margin:2px 0}.grel .tourcap .wtold{margin:8px 0 0;border-left:4px solid #999;padding:2px 0 2px 10px}.grel .tourcap .wtold p{margin:0;font-size:14.5px;line-height:1.45;color:#333}.grel .tourcap .wnq{margin:6px 0 0;padding:2px 0 2px 10px;border-left:4px solid #999;font-size:15px;line-height:1.45}.grel .tourcap .wnq b{font-size:12px;letter-spacing:.08em;margin-right:6px}.grel .tourcap .wnq .wne{display:inline-block;width:10px;height:10px;border-radius:50%;margin:0 4px 0 0}.grel .tourcap .wbl{font-size:12px;font-weight:700;letter-spacing:.12em;color:#111;margin-right:5px}
.grel .tourcap .wah p{margin:0 0 6px}.grel .tourcap .wdh{font-size:13px;font-weight:700;letter-spacing:.12em;color:#111;margin:0 0 3px}.grel .tourcap .wnt{font-size:13px;color:#777}.grel .tourcap .wfb{margin:4px 0 8px;max-width:760px}.grel .tourcap .wfbh{font-size:11.5px;font-weight:700;letter-spacing:.12em;color:#555;margin-bottom:3px}.grel .tourcap .wfbb{display:flex;height:16px;border:1px solid #222}.grel .tourcap .wfbb i{display:block;height:100%;transition:width .5s}.grel .tourcap .wfbl{display:flex;flex-wrap:wrap;gap:4px 14px;font-size:13px;margin-top:4px}.grel .tourcap .wfbl em{display:inline-block;width:11px;height:11px;margin-right:5px;vertical-align:-1px;border:1px solid rgba(0,0,0,.25)}
.grel .wnp{display:none;position:absolute;right:12px;top:12px;z-index:7;width:min(440px,calc(100% - 24px));max-height:calc(100% - 300px);min-height:80px;overflow:auto;background:#fff;border:1px solid #222;box-shadow:0 2px 10px rgba(0,0,0,.2);padding:10px 14px;font:14px/1.45 Questrial,Helvetica,Arial,sans-serif;color:#111}.grel.walking .wnp.on{display:block}.grel .wnph{font-size:11.5px;font-weight:700;letter-spacing:.12em;color:#555;margin-bottom:6px}.grel .wnr{margin:0 0 6px}.grel .wne{display:inline-block;width:10px;height:10px;border-radius:50%;margin:0 4px 0 2px;vertical-align:0}
.grel.walking .tourcap{display:block!important;pointer-events:auto;z-index:6;top:44px;max-width:min(620px,calc(100% - 24px));font-size:15px;padding:9px 13px}
.grel.walking .tourcap .tt{font-size:17px}
.grel.walking .tourcap .tx{font-size:14px;line-height:1.4;color:#333;max-height:4.3em;overflow:hidden}
.grel .tourcap .wk{display:flex;flex-wrap:wrap;gap:3px 2px;margin-top:8px;padding-top:7px;border-top:1px solid #ddd;font:12px/1.2 Helvetica,Arial,sans-serif}
.grel .tourcap .wk span{cursor:pointer;padding:2px 5px;border-radius:9px;border:1px solid #bbb;color:#888;background:#fff;white-space:nowrap}
.grel .tourcap .wk span.dn{color:#111;border-color:#111}
.grel .tourcap .wk span.at{color:#111;background:#f2b400;border-color:#111;font-weight:700}
.grel .tourcap .wk span.fr{color:#fff;background:#111;border-color:#111;font-weight:700}
.grel .tourcap .wk i{color:#999;font-style:normal;padding:2px 0}\n.grel.capdock:not(.fs):not(.cfs){height:auto!important}.grel.capdock:not(.fs):not(.cfs) .tourcap{position:relative!important;left:0!important;right:auto!important;top:auto!important;max-width:none!important;margin:0;box-shadow:none;border-width:1px 0 0;background:#fff}\n.grel.capdock.fs{align-items:flex-start!important}.grel.capdock.fs .tourcap,.grel.capdock.cfs .tourcap{top:auto!important;bottom:8px;right:12px;max-width:none!important;max-height:40vh;overflow:auto;box-shadow:none;padding:8px 12px;font-size:14px}\n.grel.capdock .tourcap .wk{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:thin;padding-bottom:4px}.grel.capdock .tourcap .tx{max-height:2.9em}.grel.capdock .tourcap .tt{font-size:16px}
.grel .dlm{position:absolute;top:44px;right:8px;z-index:7;background:#fff;border:1px solid #222;box-shadow:0 2px 10px rgba(0,0,0,.2);display:flex;flex-direction:column;min-width:220px}.grel .dlm button{border:0;border-top:1px solid #e4e4e4;background:#fff;color:#111;text-align:left;padding:10px 14px;font:14px Questrial,Helvetica,Arial,sans-serif;cursor:pointer}.grel .dlm button:first-child{border-top:0}.grel .dlm button:hover{background:#f1efe9}.grel .dlm .dlh{padding:8px 14px 2px;font:11px Helvetica,Arial,sans-serif;letter-spacing:.12em;color:#666}
.grel .recb{position:absolute;top:10px;left:50%;transform:translateX(-50%);z-index:8;background:#b3261e;color:#fff;font:bold 12px Helvetica,Arial,sans-serif;letter-spacing:.08em;padding:5px 12px;border-radius:14px;display:none}.grel.recording .recb{display:block}
.grbrand{text-align:right;margin:5px 2px 0;font:12px Questrial,Helvetica,Arial,sans-serif;letter-spacing:.12em;color:#333}.grbrand b{font-weight:700}
.grel .attr{position:absolute;left:6px;bottom:4px;z-index:3;font:10px Helvetica,Arial,sans-serif;color:#333;background:rgba(255,255,255,.75);padding:1px 6px;pointer-events:none}.grel .busy{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#888;font:13px Questrial,Helvetica,Arial,sans-serif}
.grel .rtog{display:inline-flex;padding:0!important;overflow:hidden;border-radius:14px}.grel .rtog button{border:0;background:#fff;color:#111;font:12px Questrial,Helvetica,Arial,sans-serif;padding:4px 10px;cursor:pointer;white-space:nowrap}.grel .rtog button+button{border-left:1px solid #222}.grel .rtog button.on{background:#111;color:#fff;font-weight:700;cursor:default}.grel .rbar{flex-wrap:wrap;justify-content:flex-end;max-width:calc(100% - 16px)}@media(max-width:560px){.grel .rbar .bt{font-size:11px;padding:3px 7px}.grel .rtog button{font-size:11px;padding:4px 8px}}
.grleg{margin:8px 0 2px;font-size:12.5px;line-height:1.45;color:#333}
.grleg .r{display:flex;gap:8px;align-items:flex-start;margin:3px 0}
.grleg i{flex:0 0 26px;height:12px;border-radius:2px;margin-top:2px;border:1px solid #ccc}
.grleg b{letter-spacing:.12em;font-size:11px;display:block;margin:6px 0 2px}
.grleg .grlf>summary{cursor:pointer;font-size:12.5px;color:#666;text-decoration:underline;margin:2px 0}`;

/* ---------- small helpers ---------- */
function hash(x, y) { let h = x * 374761393 + y * 668265263; h = (h ^ (h >>> 13)) * 1274126177; return ((h ^ (h >>> 16)) >>> 0) / 4294967295; }
function vn(x, y) { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, su = u * u * (3 - 2 * u), sv = v * v * (3 - 2 * v);
  const a = hash(i, j), b = hash(i + 1, j), c = hash(i, j + 1), d = hash(i + 1, j + 1); return a + (b - a) * su + (c - a) * sv + (a - b - c + d) * su * sv; }
function fbm(x, y, o = 5) { let s = 0, a = 0.5, f = 1; for (let k = 0; k < o; k++) { s += a * vn(x * f, y * f); f *= 2.03; a *= 0.5; } return s; }
function ridged(x, y, o = 4) { let s = 0, a = 0.5, f = 1; for (let k = 0; k < o; k++) { const n = 1 - Math.abs(vn(x * f, y * f) * 2 - 1); s += a * n * n; f *= 2.1; a *= 0.5; } return s; }
const sstep = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
function vivid(c, deep) { let [r, g, b] = c.map(v => v / 255); const mx = Math.max(r, g, b), mn = Math.min(r, g, b); let l = (mx + mn) / 2, sa = 0, h = 0, d = mx - mn;
  if (d > 1e-6) { sa = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h /= 6; }
  sa = Math.min(1, sa * 1.5 + 0.08); l = deep ? Math.min(0.36, Math.max(0.24, l)) : Math.min(0.62, Math.max(0.42, l));
  const q = l < 0.5 ? l * (1 + sa) : l + sa - l * sa, p = 2 * l - q, f = t => { t = (t + 1) % 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < 0.5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; };
  return [f(h + 1 / 3) * 255, f(h) * 255, f(h - 1 / 3) * 255]; }

const CACHE = new Map();
function landKey(D) { let s = 0; for (let q = 0; q < D.hn.length; q += 97) s += D.hn[q] * (q + 1); return (D.dataView && D.place ? 'dv|' : D.plain && D.place ? 'pl|' : '') + D.VX + ',' + D.VY + ',' + D.notes.length + ',' + s.toFixed(4) + ',' + D.notes.map(n => n.k + ':' + n.e + ':' + Math.round(n.x) + ':' + Math.round(n.y)).join(';'); }
function mount(host, D) {
  if (!document.getElementById('gsm-relcss')) { const s = document.createElement('style'); s.id = 'gsm-relcss'; s.textContent = CSS; document.head.appendChild(s); }
  const VX = D.VX, VY = D.VY, CX = D.CX, CY = D.CY, W = (VX - 1) * CX, H = (VY - 1) * CY, HS = 58, ALPHA = 0.45, PLX = D.place || null, PL = PLX && !D.dataView ? PLX : null, DV = !!(PLX && !PL);
  /* v447: "Your landscape" on a place map (Gregory, 13 Dec 2026, option A): the notes stay where they were pinned and the land is the
     emotion relief the notes build, drawn as on a line map (PL null); PLX keeps what belongs to the place (its name, START, no
     HELP/HINDER or PRESENT/FUTURE, the legend's pins, the credit). Roads and place names lie over it for finding your way. */
  const wrap = document.createElement('div'); wrap.className = 'grel pnet'; host.appendChild(wrap);
  const lbs = document.createElement('div'); lbs.className = 'lbs'; wrap.appendChild(lbs);
  const attr = document.createElement('div'); attr.className = 'attr'; attr.style.display = 'none'; attr.textContent = 'Imagery © Esri, Maxar, Earthstar Geographics, and the GIS User Community · Powered by Esri'; wrap.appendChild(attr);
  const busy = document.createElement('div'); busy.className = 'busy'; busy.textContent = 'Building the landscape…'; wrap.appendChild(busy);
  const foot = document.createElement('div'); foot.className = 'grbrand'; foot.innerHTML = '<b>THE BEAR CANYON METHOD</b> · BY OPERATIONAL COHERENCE'; host.appendChild(foot);
  const leg = document.createElement('div'); leg.className = 'grleg'; host.appendChild(leg);

  /* ---------- heights ---------- */
  function bil(arr, x, y) { const fx = Math.max(0, Math.min(VX - 1.001, x / CX)), fy = Math.max(0, Math.min(VY - 1.001, y / CY)), i = fx | 0, j = fy | 0, u = fx - i, v = fy - j;
    const g = (ii, jj) => arr[jj * VX + ii]; return g(i, j) * (1 - u) * (1 - v) + g(i + 1, j) * u * (1 - v) + g(i, j + 1) * (1 - u) * v + g(i + 1, j + 1) * u * v; }
  /* v375: the questions and notes are the data set. How much they inform each spot (distance to the nearest emotion note)
     drives everything: color and rock face fade out 12 to 28 units from the nearest note; the height eases to plain,
     gently rolling land over 24 to 65 units (wider, so landforms stay natural); trees and grass grow where the color is
     gone, thicker than before; uncolored slopes are soil, not rock (bare rock means two distant emotions meet). */
  const KN0 = 12, KN1 = 28, KH0 = 24, KH1 = 65, KNOTES = (D.notes || []).filter(n => n.e != null);
  const ndRaw = (x, y) => { let nd = 1e9; for (const n of KNOTES) { const d = (n.x - x) ** 2 + (n.y - y) ** 2; if (d < nd) nd = d; } return Math.sqrt(nd); };
  const NDW = 220, NDH = Math.max(2, Math.round(NDW * H / W)), NDG = new Float32Array(NDW * NDH);
  if (!PL && KNOTES.length) for (let j = 0; j < NDH; j++) for (let i = 0; i < NDW; i++) NDG[j * NDW + i] = ndRaw(i / (NDW - 1) * W, j / (NDH - 1) * H);
  const ndAt = (x, y) => { const fx = Math.max(0, Math.min(NDW - 1.001, x / W * (NDW - 1))), fy = Math.max(0, Math.min(NDH - 1.001, y / H * (NDH - 1))), i = fx | 0, j = fy | 0, u = fx - i, v = fy - j, g = (a, b) => NDG[b * NDW + a];
    return g(i, j) * (1 - u) * (1 - v) + g(i + 1, j) * u * (1 - v) + g(i, j + 1) * (1 - u) * v + g(i + 1, j + 1) * u * v; };
  const knownAt = (x, y) => (PL || !KNOTES.length) ? 1 : 1 - sstep(KN0, KN1, ndAt(x, y)), knownH = (x, y) => (PL || !KNOTES.length) ? 1 : 1 - sstep(KH0, KH1, ndAt(x, y));
  let HNEU = 0; if (!PL) { if (D.__hneu != null) HNEU = D.__hneu; else { const sv = Array.from(D.hn).sort((a, b) => a - b); HNEU = sv[sv.length >> 1]; } }
  const hRaw = (x, y) => { const h0 = bil(D.hn, x, y) * HS; if (PL) return h0; const k = knownH(x, y); return k > 0.999 ? h0 : h0 * k + (HNEU * HS + (fbm(x * 0.02 + 40, y * 0.02 - 9, 3) - 0.5) * 9) * (1 - k); };
  /* a place: the ground is the real terrain (meters per map unit), heights x VEX so benches and slopes show (v242); emotion shows only as color */
  const MPU = PL ? 156543.03392 * Math.cos(Math.atan(Math.sinh(Math.PI * (1 - 2 * (PL.Y0 + H / 2 / PL.k) / 256)))) / PL.k : 1;
  /* v242: up to 2.5x, never below true scale; v243: capped at ~140 units of rise (was 70) */
  const VRG = PL && PL.elev && PL.elev.hi > PL.elev.lo ? (PL.elev.hi - PL.elev.lo) / MPU : 0, VEX = VRG ? Math.max(1, Math.min(2.5, 140 / VRG)) : 2.5, VXT = VEX > 1.05 ? 'with heights exaggerated ' + (Math.round(VEX * 10) / 10) + '× so its slopes and benches show' : 'true to scale';
  function cell(x, y) { const i = Math.floor(x), j = Math.floor(y); let f1 = 9, f2 = 9, id = 0;
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const ci = i + a, cj = j + b, dx = ci + hash(ci, cj) - x, dy = cj + hash(cj + 71, ci + 13) - y, d = dx * dx + dy * dy;
      if (d < f1) { f2 = f1; f1 = d; id = hash(ci + 5, cj + 3); } else if (d < f2) f2 = d; }
    return [Math.sqrt(f1), Math.sqrt(f2), id]; }
  /* v254: the rock's bedding, one coordinate shared by the ledges and the rock's color: a layer every LP units of height,
     with a slight dip and a slow wander */
  const LP = 6, layerAt = (x, y, hr) => { const L = hr / LP + x * 0.025 - y * 0.012 + (fbm(x * 0.05 + 11, y * 0.05, 3) - 0.5) * 1.8; return L + 0.3 * Math.sin(L * 2.1 + 1.3) + 0.12 * Math.sin(L * 4.7); };
  function hAt(x, y) { if (PL) return PL.elev ? PL.elev(x, y) / MPU * VEX : 0; const e = 0.6, gx = (hRaw(x + e, y) - hRaw(x - e, y)) / (2 * e), gy = (hRaw(x, y + e) - hRaw(x, y - e)) / (2 * e), s = Math.hypot(gx, gy);
    const k = sstep(0.25, 1.1, s), ux = s > 1e-4 ? -gy / s : 1, uy = s > 1e-4 ? gx / s : 0, across = x * ux + y * uy, along = (x * gx + y * gy) / (s || 1);
    const gul = (ridged(across * 0.18 + vn(x * 0.04, y * 0.04) * 2, along * 0.025, 3) - 0.4) * 1.6 * k, hr = hRaw(x, y);
    /* v254: the surface detail reads as rock, not coral: steep ground steps down in ledges of bedded rock that follow the
       slope (the layers of the Flatirons); gentle ground rolls. The shape from the notes (hRaw) is the same. */
    /* hard layers stand out as cliff bands over soft ones; a band breaks off in places; the soft bumps step aside on rock */
    const L = layerAt(x, y, hr), li = Math.floor(L), f = L - li, hard = 0.2 + 0.8 * sstep(0.55, 0.7, hash(li + 77, 31) * 0.6 + vn(x * 0.035 + li * 1.7, y * 0.035 - li * 0.9) * 0.7),
      kt = sstep(0.5, 1.25, s) * sstep(0.2, 0.45, fbm(across * 0.07 + li * 3.7, along * 0.05 + 5, 3)),
      ter = (sstep(0.68, 0.9, f) - f + 0.29) * LP * 0.95 * kt * hard;
    return hr + gul * (1 - 0.5 * kt) + ter + (fbm(x * 0.08 + 3, y * 0.08 + 7, 4) - 0.5) * 1.1 * (1 - 0.8 * kt) + (fbm(x * 0.35, y * 0.35, 3) - 0.5) * 0.3 * (1 - 0.6 * kt); }
  const RS = PL ? 2 : 3, MX = RS * (VX - 1) + 1, MY = RS * (VY - 1) + 1, CK = landKey(D), HAD = CACHE.has(CK), CH = CACHE.get(CK) || {};
  let hGrid = CH.hGrid || new Float32Array(MX * MY); let hMin = 1e9;
  if (!CH.hGrid) for (let j = 0; j < MY; j++) for (let i = 0; i < MX; i++) { const h = hAt(i / (MX - 1) * W, j / (MY - 1) * H); hGrid[j * MX + i] = h; }
  for (let q = 0; q < hGrid.length; q++) if (hGrid[q] < hMin) hMin = hGrid[q];
  CH.hGrid = hGrid; CACHE.set(CK, CH);
  const BASE = hMin - 7;
  function gH(x, y) { const fx = Math.max(0, Math.min(MX - 1.001, x / W * (MX - 1))), fy = Math.max(0, Math.min(MY - 1.001, y / H * (MY - 1))), i = fx | 0, j = fy | 0, u = fx - i, v = fy - j;
    const g = (a, b) => hGrid[b * MX + a]; return g(i, j) * (1 - u) * (1 - v) + g(i + 1, j) * u * (1 - v) + g(i, j + 1) * (1 - u) * v + g(i + 1, j + 1) * u * v; }

  /* ---------- emotion field from the notes; rock face where distant emotions meet ---------- */
  const K = D.emo.length;
  const RANK = D.emo.map(e => /accept/i.test(e[0]) ? 0 : /indiff/i.test(e[0]) ? 1 : /distrust/i.test(e[0]) ? 2 : /aggress/i.test(e[0]) ? 3 : 4);
  const DEF = RANK.indexOf(4), EN = D.notes.filter(n => n.e != null), EMOC = D.emo.map((e, k) => vivid(e[1], k === DEF));
  /* indifference reads as one band: its notes are joined (shortest links first, none longer than 95), and the yellow
     runs along each join at full strength, through other emotions' ground. Color only; line maps only. */
  const IND = RANK.indexOf(1), RIB = [];
  if (IND >= 0 && !PL) { const P = EN.filter(n => n.e === IND), par = P.map((_, i) => i), top = i => par[i] === i ? i : (par[i] = top(par[i])), E = [];
    for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) E.push([Math.hypot(P[i].x - P[j].x, P[i].y - P[j].y), i, j]);
    E.sort((a, b) => a[0] - b[0]).forEach(([d, i, j]) => { if (d > 95 || top(i) === top(j)) return; par[top(i)] = top(j); RIB.push([P[i].x, P[i].y, P[j].x, P[j].y]); }); }
  const ribAt = (x, y) => { let w = 0; RIB.forEach(([ax, ay, bx, by]) => { const dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1))), d2 = (ax + t * dx - x) ** 2 + (ay + t * dy - y) ** 2; w += 2.4 * Math.exp(-d2 / (2 * 8 * 8)); }); return w; };
  const EF = { w: 150 }; EF.h = Math.round(EF.w * H / W); EF.a = new Float32Array(EF.w * EF.h * (K + 3));
  for (let j = 0; j < EF.h; j++) for (let i = 0; i < EF.w; i++) {
    const x = i / (EF.w - 1) * W, y = j / (EF.h - 1) * H, ws = new Float32Array(K), o = (j * EF.w + i) * (K + 3);
    EN.forEach(n => { ws[n.e] += Math.exp(-((n.x - x) ** 2 + (n.y - y) ** 2) / (2 * 26 * 26)); }); if (RIB.length) ws[IND] += ribAt(x, y);
    let tot = 0, p = 0; for (let k = 0; k < K; k++) { const v = (ws[k] * (k === DEF ? 1.6 : 1)) ** 2.2; EF.a[o + k] = v; p += v; tot += ws[k]; }
    for (let k = 0; k < K; k++) EF.a[o + k] /= (p || 1);
    EF.a[o + K] = sstep(0.04, 0.5, tot); EF.a[o + K + 2] = RIB.length ? sstep(0.9, 2.0, ribAt(x, y)) : 0;
    const ord = [...ws.keys()].sort((u, v) => ws[v] - ws[u]), k1 = ord[0], k2 = ord[1], s1 = ws[k1], s2 = ws[k2];
    EF.a[o + K + 1] = (Math.abs(RANK[k1] - RANK[k2]) < 2 || RANK[k1] === 1 || RANK[k2] === 1 || s2 < 0.03) ? 0 : sstep(0.22, 0.42, s2 / (s1 + s2));
    /* v252: every note keeps its own color at its own spot, however many notes of other emotions are near */
    let kO = -1, wO = 0; EN.forEach(n => { const w = Math.exp(-((n.x - x) ** 2 + (n.y - y) ** 2) / (2 * 8 * 8)); if (w > wO) { wO = w; kO = n.e; } });
    if (kO >= 0) { const pw = sstep(0.25, 0.7, wO) * (1 - EF.a[o + kO]);
      if (pw > 0.001) { for (let k = 0; k < K; k++) EF.a[o + k] = EF.a[o + k] * (1 - pw) + (k === kO ? pw : 0);
        EF.a[o + K + 1] *= 1 - pw; if (kO !== IND) EF.a[o + K + 2] *= 1 - pw; EF.a[o + K] = Math.max(EF.a[o + K], pw); } }
    { const kn = knownAt(x, y); EF.a[o + K] *= kn; EF.a[o + K + 1] *= kn; }
  }
  function emoMix(x, y) { const fx = Math.min(EF.w - 1.001, x / W * (EF.w - 1)), fy = Math.min(EF.h - 1.001, y / H * (EF.h - 1)), i = fx | 0, j = fy | 0, u = fx - i, v = fy - j;
    const g = (ii, jj, k) => EF.a[(jj * EF.w + ii) * (K + 3) + k], b = k => g(i, j, k) * (1 - u) * (1 - v) + g(i + 1, j, k) * u * (1 - v) + g(i, j + 1, k) * (1 - u) * v + g(i + 1, j + 1, k) * u * v;
    let c = [0, 0, 0]; for (let k = 0; k < K; k++) { const w = b(k); c = [c[0] + EMOC[k][0] * w, c[1] + EMOC[k][1] * w, c[2] + EMOC[k][2] * w]; } return [c, b(K), b(K + 1), b(K + 2)]; }

  /* ---------- ground texture: grass, soil, rock by slope; emotion hue at 60% ---------- */
  /* v253 (his photos of Bear Canyon, 11-24): quality and realism only. On line maps the rock gets sandstone bedding,
     joints, lichen and dark streaks; the soil gets its red and its stones; the grass gets dry tufts and low shrubs; a fine
     relief map carries that detail into the light; the land's own horizon gives the shading in hollows and under rock.
     Heights, where rock sits, how far it reaches, and every color's meaning are unchanged. A place keeps its imagery. */
  const TW = PL ? 2560 : 1600, TH = Math.round(TW * H / W), INTO = D.__into || null, tcv = INTO ? INTO.tcv : CH.tcv || document.createElement('canvas'); if (!INTO && !CH.tcv) { tcv.width = TW; tcv.height = TH; }
  const ncv = PL ? null : INTO ? INTO.ncv : (CH.ncv || document.createElement('canvas')); if (ncv && !INTO && !CH.ncv) { ncv.width = TW; ncv.height = TH; }
  const mcv = PL ? null : INTO ? INTO.mcv : (CH.mcv || document.createElement('canvas')); if (mcv && !INTO && !CH.mcv) { mcv.width = TW; mcv.height = TH; }
  /* how much of the sky each spot sees: 8 directions out to ~24 map units, on every other grid point */
  const AOS = RS, AOW = Math.floor((MX - 1) / AOS) + 1, AOH = Math.floor((MY - 1) / AOS) + 1, HAO = CH.hao || new Float32Array(AOW * AOH);
  if (!PL && !CH.hao) for (let j = 0; j < AOH; j++) for (let i = 0; i < AOW; i++) {
    const x = Math.min(W, i * AOS / (MX - 1) * W), y = Math.min(H, j * AOS / (MY - 1) * H), h0 = gH(x, y); let occ = 0;
    for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + 0.3, dx = Math.cos(a), dy = Math.sin(a); let t = 0;
      for (const r of [1.5, 3, 5, 8, 12, 17, 24]) { const xx = x + dx * r, yy = y + dy * r; if (xx < 0 || yy < 0 || xx > W || yy > H) break; t = Math.max(t, (gH(xx, yy) - h0) / r); }
      occ += t / Math.sqrt(1 + t * t); }
    HAO[j * AOW + i] = occ / 8; }
  if (!PL) CH.hao = HAO;
  const aoAt = (x, y) => { const fx = Math.max(0, Math.min(AOW - 1.001, x / W * (MX - 1) / AOS)), fy = Math.max(0, Math.min(AOH - 1.001, y / H * (MY - 1) / AOS)), i = fx | 0, j = fy | 0, u = fx - i, v = fy - j, g = (a, b) => HAO[b * AOW + a];
    return g(i, j) * (1 - u) * (1 - v) + g(i + 1, j) * u * (1 - v) + g(i, j + 1) * (1 - u) * v + g(i + 1, j + 1) * u * v; };
  function paint(base, RR, BUF) {
    RR = RR || [[0, 0, TW, TH]]; BUF = BUF || {};
    const ctx = tcv.getContext('2d'), img = BUF.img || (BUF.img = ctx.createImageData(TW, TH)), px = img.data, bp = base && base.data, DT = ncv ? BUF.DT || (BUF.DT = new Float32Array(TW * TH)) : null, RW = ncv ? BUF.RW || (BUF.RW = new Uint8Array(TW * TH)) : null;
    const GR = [98, 108, 62], GR2 = [140, 134, 86], SO = [124, 96, 66], SO2 = [86, 68, 50], RK = [122, 118, 112], RK2 = [168, 160, 148], lum = q => 0.3 * q[0] + 0.59 * q[1] + 0.11 * q[2];
    /* v253 palette, read from his photos; the means stay near the old ones so the legend's swatches still hold */
    const BUFF = [184, 170, 150], SALM = [176, 144, 126], GRAY = [150, 146, 140], LICH = [158, 156, 108], VARN = [104, 96, 88],
      DRY = [150, 138, 94], GRN = [100, 112, 64], SHRB = [66, 80, 50], RED = [142, 98, 70], RED2 = [100, 74, 56], STN = [170, 156, 138];
    for (const R of RR) for (let py = R[1]; py < R[3]; py++) for (let pxx = R[0]; pxx < R[2]; pxx++) {
      const x = pxx / (TW - 1) * W, y = py / (TH - 1) * H, e = W / TW * 1.5;
      const h = gH(x, y), gx = (gH(x + e, y) - gH(x - e, y)) / (2 * e), gy = (gH(x, y + e) - gH(x, y - e)) / (2 * e), s = Math.hypot(gx, gy);
      const lap = gH(x + 3 * e, y) + gH(x - 3 * e, y) + gH(x, y + 3 * e) + gH(x, y - 3 * e) - 4 * h;
      const n1 = fbm(x * 0.08, y * 0.08, 4), n2 = vn(x * 1.7, y * 1.7), sp = hash(pxx, py);
      const fg = fbm(x * 0.05 + 9, y * 0.05, 4), tR0 = sstep(0.55, 1.15, s + (n1 - 0.5) * 0.5), knT = PL ? 1 : knownAt(x, y), tR = tR0 * knT, tS = Math.min(1, sstep(0.25, 0.55, s + (n1 - 0.5) * 0.6) * (1 - tR) + tR0 * (1 - knT) * 0.85);
      let [em, st, gap, rb] = emoMix(x, y); if (PL) gap = 0;
      let grass, soil, rock, dR = 0, dG = 0;
      if (PL) { grass = mix(GR, GR2, sstep(0.35, 0.75, fg)); soil = mix(SO, SO2, sstep(-0.2, -0.9, h / HS) * 0.8); rock = mix(RK, RK2, n2 * 0.7).map(v => v * (0.92 + 0.08 * vn(x * 0.6, y * 0.6))); }
      else {
        /* each material is worked out only where it shows */
        const rw = Math.max(tR, gap), sw = Math.min(1, tS + sstep(-0.4, -1.0, h / HS) * 0.5 * (1 - tR));
        rock = soil = grass = [0, 0, 0];
        if (rw > 0.003) {
          /* sandstone: layers that follow the contours with a slight dip, each its own tone; a lip on top, an undercut below */
          const ux = s > 1e-4 ? -gy / s : 1, uy = s > 1e-4 ? gx / s : 0, across = x * ux + y * uy, along = (x * gx + y * gy) / (s || 1);
          const Lg = layerAt(x, y, hRaw(x, y)), sb = Lg * 3, lay = Math.floor(Lg), band = sb - Math.floor(sb), lh = hash(lay + 300, 17), riser = sstep(0.45, 0.6, Lg - lay) * (1 - sstep(0.9, 0.97, Lg - lay));
          const rc = lh < 0.42 ? mix(BUFF, GRAY, hash(lay + 9, 4) * 0.5) : lh < 0.75 ? mix(SALM, BUFF, hash(lay + 2, 8) * 0.6) : mix(GRAY, SALM, hash(lay + 5, 1) * 0.4);
          const under = sstep(0.78, 0.98, band), lip = 1 - sstep(0, 0.07, band);
          /* joints: blocks broken along cracks, and thin joints across the bedding */
          const [f1, f2] = cell(across * 0.42 + sb * 0.35, sb * 0.9 + across * 0.05), crack = 1 - sstep(0.015, 0.09, f2 - f1);
          const joint = (1 - sstep(0.0, 0.06, Math.abs(Math.sin(across * 0.55 + (vn(x * 0.2, y * 0.2) - 0.5) * 4)))) * sstep(0.55, 0.75, hash(lay + 40, 2));
          const lich = sstep(0.62, 0.72, fbm(x * 0.22 + 40, y * 0.22, 3)) * (1 - crack) * 0.4, streak = sstep(0.62, 0.82, vn(across * 1.1, along * 0.07 + lay * 0.3)) * 0.3;
          const rough = fbm(x * 2.2, y * 2.2, 3) - 0.5;
          rock = mix(mix(rc, LICH, lich), VARN, Math.max(streak, crack * 0.2, joint * 0.15, under * 0.2, riser * 0.22)).map(v => v * (1 + rough * 0.1) * (1 + lip * 0.04));
          dR = (-0.32 * under + 0.08 * lip - 0.45 * crack - 0.25 * joint + 0.36 * rough) * 0.3;
        }
        /* soil: red decomposed granite with stones; grass: dry grass with green patches */
        if (sw > 0.003 && tR < 0.997) { const [p1, , pid] = cell(x * 1.6, y * 1.6), stone = sstep(0.3, 0.16, p1) * sstep(0.62, 0.75, pid);
          soil = mix(mix(RED, RED2, sstep(-0.2, -0.9, h / HS) * 0.8 + (vn(x * 0.3, y * 0.3) - 0.5) * 0.5), STN.map(v => v * (0.8 + 0.25 * pid)), stone * 0.55); dG += 0.1 * stone * sw; }
        if (sw < 0.997 && tR < 0.997) { const tuft = vn(x * 6.5, y * 6.5) * 0.65 + vn(x * 13.1, y * 13.1) * 0.35, patch = fbm(x * 0.6 + 7, y * 0.6 - 3, 2);
          grass = mix(mix(GRN, DRY, sstep(0.3, 0.7, fg)), SHRB, sstep(0.55, 0.85, patch) * 0.3).map(v => v * (0.94 + 0.12 * tuft)); dG += (0.06 * (tuft - 0.5) + 0.08 * (patch - 0.5)) * (1 - sw);
          /* v340: meadow detail. Blades as fine streaks, worn bare patches of decomposed granite with gravel, and needle
             litter under the groves (same groves the trees stand in) */
          const blade = vn(x * 22 + vn(x * 3, y * 3) * 2, y * 5.5) - 0.5, bare = sstep(0.62, 0.74, fbm(x * 0.18 - 13, y * 0.18 + 5, 3)) * (1 - sstep(0.4, 0.75, fg)),
            grove = sstep(0.5, 0.72, fbm(x * 0.035 + 21, y * 0.035 - 4, 3)), grav = sstep(0.55, 0.8, hash(pxx * 3 + 1, py * 7 + 2));
          grass = mix(grass.map(v => v * (1 + blade * 0.14)), mix(RED, STN, 0.35 + grav * 0.35), bare * 0.7);
          grass = mix(grass, [92, 78, 58], grove * 0.35 * (0.6 + 0.4 * vn(x * 2.5, y * 2.5)));
          dG += (blade * 0.05 + grav * bare * 0.08) * (1 - sw); }
      }
      const o0 = (py * TW + pxx) * 4;
      let c = bp ? [bp[o0], bp[o0 + 1], bp[o0 + 2]] : mix(mix(grass, soil, tS + sstep(-0.4, -1.0, h / HS) * 0.5 * (1 - tR)), rock, tR); const kk = bp ? 1 : PL ? 0.93 + 0.14 * sp : 0.96 + 0.08 * sp; c = c.map(v => v * kk);
      let ao = Math.max(-0.28, Math.min(0.18, -lap * (PL ? 0.5 : 0.11))); if (!PL) { ao = Math.max(-0.42, ao * 0.7 - aoAt(x, y) * 0.5); const l1 = gH(x + e, y) + gH(x - e, y) + gH(x, y + e) + gH(x, y - e) - 4 * h; ao += Math.min(0.1, Math.max(0, -l1 - 0.02) * 0.6) * sstep(0.15, 0.5, s); } c = c.map(v => v * (1 + ao));
      /* v243: a place gets a hillshade over its imagery (light from the northwest, 45° up) so benches and slopes read */
      if (PL) { const gx = (gH(x + e, y) - gH(x - e, y)) / (2 * e), gy = (gH(x, y + e) - gH(x, y - e)) / (2 * e), nl = Math.hypot(gx, gy, 1), sh = ((gx + gy) * 0.7071 + 1) * 0.7071 / nl / 0.7071 - 1; c = c.map(v => Math.min(255, v * (1 + Math.max(-0.45, Math.min(0.3, sh * 0.9))))); }
      if (gap > 0.01) c = mix(c, rock.map(v => v * (1 + ao)), gap * 0.85);
      const ls = lum(c), le = lum(em) || 1; c = mix(c, PL ? em : em.map(v => Math.min(255, v * ls / le * 1.05)), (PL ? (D.plain ? 0 : 0.42) : ALPHA) * st * (1 - gap));
      if (rb > 0.01 && !(PL && D.plain)) c = mix(c, EMOC[IND].map(v => v * (0.9 + 0.1 * (1 + ao))), 0.8 * rb);
      const o = (py * TW + pxx) * 4; px[o] = c[0]; px[o + 1] = c[1]; px[o + 2] = c[2]; px[o + 3] = 255;
      if (DT) { const rw = Math.max(tR, gap); DT[py * TW + pxx] = dG * (1 - rw) + dR * rw; RW[py * TW + pxx] = rw * 255; }
    }
    RR.forEach(R => ctx.putImageData(img, 0, 0, R[0], R[1], R[2] - R[0], R[3] - R[1]));
    /* the fine relief as a normal map: the detail's slope, in the texture's own frame (u along x, v against y) */
    if (DT) { const nctx = ncv.getContext('2d'), ni = BUF.ni || (BUF.ni = nctx.createImageData(TW, TH)), nd = ni.data, k = 0.5 / (W / TW);
      const IR = RR.map(R => [R[0] ? R[0] + 1 : 0, R[1] ? R[1] + 1 : 0, R[2] < TW ? R[2] - 1 : TW, R[3] < TH ? R[3] - 1 : TH]);
      for (const R of IR) for (let j = R[1]; j < R[3]; j++) for (let i = R[0]; i < R[2]; i++) { const a = DT[j * TW + Math.max(0, i - 1)], b = DT[j * TW + Math.min(TW - 1, i + 1)], c2 = DT[Math.max(0, j - 1) * TW + i], d2 = DT[Math.min(TH - 1, j + 1) * TW + i];
        let nx = -(b - a) / 2 * k, ny = (d2 - c2) / 2 * k; const l = Math.hypot(nx, ny, 1), o = (j * TW + i) * 4;
        nd[o] = (nx / l * 0.5 + 0.5) * 255; nd[o + 1] = (ny / l * 0.5 + 0.5) * 255; nd[o + 2] = (1 / l * 0.5 + 0.5) * 255; nd[o + 3] = 255; }
      IR.forEach(R => nctx.putImageData(ni, 0, 0, R[0], R[1], R[2] - R[0], R[3] - R[1]));
      const mctx = mcv.getContext('2d'), mi = BUF.mi || (BUF.mi = mctx.createImageData(TW, TH)), md = mi.data; for (const R of RR) for (let j = R[1]; j < R[3]; j++) for (let i = R[0]; i < R[2]; i++) { const q = j * TW + i; md[4 * q] = md[4 * q + 1] = md[4 * q + 2] = RW[q]; md[4 * q + 3] = 255; } RR.forEach(R => mctx.putImageData(mi, 0, 0, R[0], R[1], R[2] - R[0], R[3] - R[1])); }
  }
  /* F3 S2a (v423): in a repaint, only the parts of the ground that changed are painted again: tiles where the heights or
     the emotion field moved, widened by how far the shading looks (24 units). The rest of the picture is unchanged. */
  function dirtyRects(P) { const full = !P || !P.hGrid || P.hGrid.length !== hGrid.length || !P.EF;
    const S = new Float32Array((MX + 1) * (MY + 1)), EK = K + 3, ew = EF.w, eh = EF.h, same = !full && P.EF.a && P.EF.a.length === EF.a.length;
    if (!full) for (let j = 0; j < MY; j++) for (let i = 0; i < MX; i++) { const q = j * MX + i; let d = Math.abs(hGrid[q] - P.hGrid[q]) > 0.12 ? 1 : 0;
      if (!d) { if (!same) d = 1; else { const o = (Math.round(j / (MY - 1) * (eh - 1)) * ew + Math.round(i / (MX - 1) * (ew - 1))) * EK; for (let k = 0; k < EK; k++) if (Math.abs(EF.a[o + k] - P.EF.a[o + k]) > 0.02) { d = 1; break; } } }
      S[(j + 1) * (MX + 1) + i + 1] = d + S[j * (MX + 1) + i + 1] + S[(j + 1) * (MX + 1) + i] - S[j * (MX + 1) + i]; }
    const sum = (i0, j0, i1, j1) => S[(j1 + 1) * (MX + 1) + i1 + 1] - S[j0 * (MX + 1) + i1 + 1] - S[(j1 + 1) * (MX + 1) + i0] + S[j0 * (MX + 1) + i0];
    const TS = 48, M = 26, R = [], li = x => Math.max(0, Math.min(MX - 1, Math.floor(x / W * (MX - 1)))), lj = y => Math.max(0, Math.min(MY - 1, Math.floor(y / H * (MY - 1))));
    for (let ty = 0; ty < TH; ty += TS) for (let tx = 0; tx < TW; tx += TS) { const x0 = tx / (TW - 1) * W - M, x1 = Math.min(TW, tx + TS) / (TW - 1) * W + M, y0 = ty / (TH - 1) * H - M, y1 = Math.min(TH, ty + TS) / (TH - 1) * H + M;
      if (!full && sum(li(x0), lj(y0), Math.min(MX - 1, li(x1) + 1), Math.min(MY - 1, lj(y1) + 1)) <= 0) continue;
      const r = [Math.max(0, tx - 2), Math.max(0, ty - 2), Math.min(TW, tx + TS + 2), Math.min(TH, ty + TS + 2)]; r.k = tx + ',' + ty; r.x = (tx + TS / 2) / (TW - 1) * W; r.y = (ty + TS / 2) / (TH - 1) * H; R.push(r); }
    return R; }
  /* in a repaint the painting is handed back, tile by tile, so the page keeps moving while the ground is painted */
  let TILES = null, BUF0 = {};
  if (INTO) TILES = dirtyRects(D.__prev);
  else if (!CH.tcv) paint(null);
  if (!INTO) { CH.tcv = tcv; if (ncv) { CH.ncv = ncv; CH.mcv = mcv; } }
  /* F3 S2a (v422): the ground alone (heights, emotion field, painted ground), for repaint() on a mounted map; no scene */
  if (D.__ground) { if (!HAD) CACHE.delete(CK); return { hGrid, tcv, ncv, mcv, EF, tiles: TILES || [], paintTiles: L => paint(null, L, BUF0) }; }
  /* a place: Esri imagery, roads and place names under the emotion color; areas drawn as shaded patches */
  function placeGround() {
    if (!PL) return; if (CH.placed) { attr.style.display = ''; return; }
    const span = W / PL.k; let z = Math.max(1, Math.min(18, Math.round(Math.log2(TW * 1.3 / span))));
    let a, b, c, d; const rng = () => { const n = 2 ** z; a = Math.floor(PL.X0 * n / 256); b = Math.floor((PL.X0 + span) * n / 256); c = Math.floor(PL.Y0 * n / 256); d = Math.floor((PL.Y0 + H / PL.k) * n / 256); };
    rng(); while ((b - a + 1) * (d - c + 1) > 64 && z > 1) { z--; rng(); }
    const n = 2 ** z, fx = TW / (span * n), fy = TH / (H / PL.k * n);
    const layer = (url, opq) => new Promise(res => { const cv = document.createElement('canvas'); cv.width = TW; cv.height = TH; const cx = cv.getContext('2d');
      if (opq) { cx.fillStyle = '#c9c4b8'; cx.fillRect(0, 0, TW, TH); }
      let left = (b - a + 1) * (d - c + 1), ok = 0; const done = () => { if (--left === 0) res(ok ? cv : null); };
      setTimeout(() => { left = 1; done(); }, 20000);
      for (let tx = a; tx <= b; tx++) for (let ty = c; ty <= d; ty++) { const im = new Image(); im.crossOrigin = 'anonymous';
        im.onload = () => { try { cx.drawImage(im, (tx * 256 - PL.X0 * n) * fx, (ty * 256 - PL.Y0 * n) * fy, 256 * fx + 1, 256 * fy + 1); ok++; } catch (e) {} done(); };
        im.onerror = done; im.src = url.replace('{z}', z).replace('{y}', ty).replace('{x}', tx); } });
    const E = 'https://server.arcgisonline.com/ArcGIS/rest/services/';
    Promise.all([layer(E + 'World_Imagery/MapServer/tile/{z}/{y}/{x}', 1), layer(E + 'Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}'), layer(E + 'Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}')]).then(([im, rd, nm]) => {
      if (!alive) return; let base = null; try { base = im && im.getContext('2d').getImageData(0, 0, TW, TH); } catch (e) { base = null; }
      if (base) paint(base);
      const ctx = tcv.getContext('2d'); (D.plain ? [] : [rd, nm]).forEach(L => { if (L) try { ctx.drawImage(L, 0, 0); } catch (e) {} }); /* v466: the plain land has no words on it */
      (D.plain ? [] : PL.areas || []).forEach(A => { if (!A.pts || A.pts.length < 3) return; ctx.beginPath(); A.pts.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](p[0] / W * TW, p[1] / H * TH)); ctx.closePath();
        const col = A.e == null ? [255, 255, 255] : EMOC[A.e]; ctx.fillStyle = `rgba(${col.map(v => v | 0).join(',')},0.5)`; ctx.fill(); ctx.lineJoin = 'round'; ctx.lineWidth = 10; ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.stroke(); ctx.lineWidth = 5; ctx.strokeStyle = `rgb(${col.map(v => v * 0.7 | 0).join(',')})`; ctx.stroke(); });
      if (base) { CH.placed = 1; attr.style.display = ''; } tex.needsUpdate = true; dirty = true; });
  }

  /* ---------- scene ---------- */
  const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = PL ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.3;
  wrap.insertBefore(renderer.domElement, lbs); busy.remove();
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#ffffff');
  const camera = new THREE.PerspectiveCamera(30, 1.6, 1, 5000), controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true; controls.maxPolarAngle = Math.PI * 0.47; controls.minDistance = 120; controls.maxDistance = 1400;
  /* v253: on line maps a sky that is a little blue and a ground that bounces warm, and a lower, warmer sun from the same side */
  scene.add(PL ? new THREE.HemisphereLight(0xffffff, 0x9a9384, 1.0) : new THREE.HemisphereLight(0xe2ebf5, 0x8f7c66, 0.85));
  const sun = new THREE.DirectionalLight(PL ? 0xfff6ea : 0xfff0dc, 3.3); if (PL) sun.position.set(-260, 260, -160); else sun.position.set(-290, 215, -175); sun.castShadow = true;
  sun.shadow.mapSize.set(PL ? 2048 : 4096, PL ? 2048 : 4096); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.6;
  Object.assign(sun.shadow.camera, { left: -260, right: 260, top: 200, bottom: -200, near: 10, far: 900 }); scene.add(sun);
  const fill = new THREE.DirectionalLight(0xffffff, 0.9); fill.position.set(120, 90, 400); scene.add(fill);
  /* v255: on line maps the light also comes from the whole sky (blue above, warm ground below), as outdoors */
  if (!PL) { const sk = new THREE.Scene(), sg = new THREE.SphereGeometry(10, 32, 16), sm = new THREE.ShaderMaterial({ side: THREE.BackSide, vertexShader: 'varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'varying vec3 d; void main(){ float y = normalize(d).y; vec3 c = y > 0.0 ? mix(vec3(0.95, 0.93, 0.88), vec3(0.55, 0.68, 0.88), pow(y, 0.6)) : mix(vec3(0.62, 0.52, 0.42), vec3(0.32, 0.27, 0.22), -y); gl_FragColor = vec4(c * 1.4, 1.0); }' });
    sk.add(new THREE.Mesh(sg, sm)); const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(sk, 0.02).texture; scene.environmentIntensity = 0.3; pm.dispose(); }
  const HAZE = { n: { value: 1e5 }, f: { value: 2e5 } };
  let NOHAZE = false; /* v466 */
  const draw = () => { if (!PL && NOHAZE) { HAZE.n.value = 1e5; HAZE.f.value = 2e5; } else if (!PL) { const d = camera.position.distanceTo(controls.target); HAZE.n.value = d * 0.9; HAZE.f.value = d * 1.5; } renderer.render(scene, camera); };
  const X = x => x - W / 2, Z = y => y - H / 2;
  const geo = new THREE.PlaneGeometry(W, H, MX - 1, MY - 1); geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position; for (let q = 0; q < MX * MY; q++) pos.setY(q, hGrid[q]); geo.computeVertexNormals();
  const tex = new THREE.CanvasTexture(tcv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const tmat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95 }); if (ncv) { const nt = new THREE.CanvasTexture(ncv); nt.anisotropy = 8; tmat.normalMap = nt; tmat.normalScale.set(1, 1); }
  /* v255: the rock's fine detail is drawn on the graphics card from each point's real position in 3D (layers by height,
     grain, cracks), so it stays sharp at any zoom and wraps cliff faces instead of stretching down them. It shows only
     where the painted ground is already rock (the mask), so where rock sits is unchanged. Finer than a pixel fades out. */
  if (mcv) { const mt = new THREE.CanvasTexture(mcv); tmat.userData.mt = mt; tmat.onBeforeCompile = sh => { sh.uniforms.rockMask = { value: mt };
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;').replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvWP = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vWP; uniform sampler2D rockMask;
float h3(vec3 p){ p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
float rockH(vec3 p, float fw, out float tone){
  float s = p.y * 1.7 + p.x * 0.06 + (n3(p * 0.25) - 0.5) * 2.4, lay = floor(s), b = s - lay;
  tone = h3(vec3(lay, 3.0, 7.0));
  float h = smoothstep(0.72, 0.9, b) * 0.3 * smoothstep(0.5, 0.18, fw * 1.7);
  float a = 0.55, f = 1.1;
  for (int k = 0; k < 3; k++) { h += a * (n3(p * f + float(k) * 7.1) - 0.5) * smoothstep(0.45, 0.15, fw * f); f *= 2.15; a *= 0.5; }
  return h; }
vec3 bumpN(vec3 sp, vec3 n, float h){ vec3 dx = dFdx(sp), dy = dFdy(sp), r1 = cross(dy, n), r2 = cross(n, dx); float det = dot(dx, r1);
  vec3 g = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2); return normalize(abs(det) * n - g); }
float rkM; float rkH; float rkT;`)
      .replace('#include <map_fragment>', `#include <map_fragment>
rkM = texture2D(rockMask, vMapUv).r; { float fw = length(fwidth(vWP)); rkH = rockH(vWP, fw, rkT); }
diffuseColor.rgb *= mix(1.0, (0.86 + 0.28 * rkT) * (1.0 + rkH * 0.55), rkM);`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
normal = bumpN(-vViewPosition, normal, rkH * rkM * 0.9);`)
      /* v262: distance haze, after the ground's color is final */
      .replace('#include <fog_fragment>', `#include <fog_fragment>
{ float hz = clamp((length(vViewPosition) - hazeN) / max(1.0, hazeF - hazeN), 0.0, 1.0); gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.86, 0.89, 0.93), hz * 0.2); }`)
      .replace('uniform sampler2D rockMask;', 'uniform sampler2D rockMask; uniform float hazeN; uniform float hazeF;');
    sh.uniforms.hazeN = HAZE.n; sh.uniforms.hazeF = HAZE.f; }; }
  const terrain = new THREE.Mesh(geo, tmat); terrain.castShadow = terrain.receiveShadow = true; terrain.userData.fix = 1; scene.add(terrain);
  /* v447: in Your landscape, the place's roads and names (Esri reference layers, loaded in prep) and the areas drawn on the
     place map lie over the land the notes build, on the terrain's own surface, so a walk's repaint carries them along */
  let REFA = null, REFM = null;
  if (DV) { const R0 = PLX.ref, rc = document.createElement('canvas'); rc.width = R0 ? R0.width : 1600; rc.height = R0 ? R0.height : Math.round(1600 * H / W); const rx = rc.getContext('2d');
    if (R0) try { rx.drawImage(R0, 0, 0); } catch (e) {}
    try { const im = rx.getImageData(0, 0, rc.width, rc.height).data, A = new Uint8Array(rc.width * rc.height); let any = 0; for (let q = 0; q < A.length; q++) { A[q] = im[4 * q + 3]; if (A[q] > 60) any = 1; } if (any) REFA = { A, w: rc.width, h: rc.height }; } catch (e) {}
    (PLX.areas || []).forEach(A => { if (!A.pts || A.pts.length < 3) return; const sx = rc.width / W, sy = rc.height / H; rx.beginPath(); A.pts.forEach((p, i) => rx[i ? 'lineTo' : 'moveTo'](p[0] * sx, p[1] * sy)); rx.closePath();
      const col = A.e == null ? [255, 255, 255] : EMOC[A.e]; rx.lineJoin = 'round'; rx.lineWidth = 6; rx.strokeStyle = 'rgba(255,255,255,0.9)'; rx.stroke(); rx.lineWidth = 3; rx.strokeStyle = `rgb(${col.map(v => v * 0.7 | 0).join(',')})`; rx.setLineDash([10, 6]); rx.stroke(); rx.setLineDash([]); });
    const rt = new THREE.CanvasTexture(rc); rt.colorSpace = THREE.SRGBColorSpace; rt.anisotropy = 8;
    const rm = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: rt, transparent: true, roughness: 0.95, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 })); rm.renderOrder = 1; rm.receiveShadow = true; scene.add(rm); REFM = rm;
    attr.textContent = 'Roads and place names © Esri, HERE, Garmin, © OpenStreetMap contributors, and the GIS User Community · Powered by Esri'; if (R0) attr.style.display = ''; }
  const refAt = (x, y) => { if (!REFA) return 0; const i = Math.max(0, Math.min(REFA.w - 1, Math.round(x / W * (REFA.w - 1)))), j = Math.max(0, Math.min(REFA.h - 1, Math.round(y / H * (REFA.h - 1)))); return REFA.A[j * REFA.w + i] / 255; };
  /* v344: the forest encroaches (Gregory, 29 Nov 2026: "more tree encroachment"): on lightly colored land, thinning as
     the color strengthens, and on land far from every note (20 to 40 units out), where the color has only spread; rock
     faces, steep ground and the ways stay clear.
     v343: the hinterlands (no notes near, so no information) are wooded and grassy, about twice as dense, and growth
     reaches land with only a faint trace of emotion color, thinning as the color strengthens (Gregory, 29 Nov 2026).
     v340 (Gregory, 29 Nov 2026: "actual trees, grass, brush, and dirt; trees and brush with vertical dimensions"): on
     plain ground only (no notes near, no rock face, not steep), ponderosa pines in loose groves, young pines, and tall grass, as on the
     slopes below Bear Peak. Nothing grows where the notes give the landscape its color, so no meaning is covered. */
  if (!PL) {
    const trees = [], grass = [], STEP = 2.0, KEEP = [];
    /* the ways keep a clear line */
    (D.routes || []).forEach(R => R.pts.forEach((p, i) => { if (i % 3 === 0) KEEP.push(p); }));
    for (let y = 3; y < H - 3; y += STEP) for (let x = 3; x < W - 3; x += STEP) {
      const jx = x + (hash(x * 7 | 0, y * 13 | 0) - 0.5) * STEP, jy = y + (hash(y * 11 | 0, x * 5 | 0) - 0.5) * STEP;
      const [, st, gap, rb] = emoMix(jx, jy); if (gap > 0.03 || rb > 0.03) continue;
      /* v447: no tree or tall grass on a road or a place name in Your landscape */
      if (REFA && Math.max(refAt(jx, jy), refAt(jx + 1.5, jy), refAt(jx - 1.5, jy), refAt(jx, jy + 1.5), refAt(jx, jy - 1.5)) > 0.2) continue;
      let nd = 1e9; for (const n of D.notes || []) { const d = Math.hypot(n.x - jx, n.y - jy); if (d < nd) nd = d; }
      const far = 0; if (st > 0.34) continue;
      if (Math.hypot(jx - D.GOAL.x, jy - D.GOAL.y) < 24 || Math.hypot(jx - D.START.x, jy - D.START.y) < 12 || KEEP.some(p => Math.hypot(p[0] - jx, p[1] - jy) < 7)) continue;
      const e = 0.8, sl = Math.hypot(gH(jx + e, jy) - gH(jx - e, jy), gH(jx, jy + e) - gH(jx, jy - e)) / (2 * e); if (sl > 0.55) continue;
      const grove = fbm(jx * 0.035 + 21, jy * 0.035 - 4, 3), r = hash(jx * 31 | 0, jy * 17 | 0), clear = Math.max(1 - sstep(0.04, 0.34, st), far);
      if (r < Math.min(0.95, sstep(0.28, 0.58, grove) * 1.05 + 0.12) * clear) trees.push([jx, jy, 0.75 + 0.5 * hash(jy * 3 | 0, jx * 9 | 0), hash(jx | 0, jy * 29 | 0)]);
      else if (r > 1 - (0.08 + sstep(0.3, 0.6, grove) * 0.16) * clear) trees.push([jx, jy, 0.4 + 0.25 * hash(jx * 5 | 0, jy * 3 | 0), hash(jy * 7 | 0, jx | 0)]);
      else if (r > 1 - 0.85 * clear * (1 - 0.6 * sstep(0.55, 0.75, grove))) grass.push([jx, jy, 1.5 + 0.9 * hash(jx * 3 | 0, jy * 19 | 0), hash(jy * 23 | 0, jx * 3 | 0)]); }
    const dm = new THREE.Object3D(), put = (mesh, list, f) => { list.forEach((t, i) => { f(t); dm.updateMatrix(); mesh.setMatrixAt(i, dm.matrix); }); mesh.instanceMatrix.needsUpdate = true; mesh.castShadow = true; mesh.receiveShadow = true; scene.add(mesh); };
    if (trees.length) {
      /* a pine: a narrow crown in two tiers on a short trunk; colors vary a little tree to tree */
      const crownG = new THREE.ConeGeometry(1.35, 4.6, 7); crownG.translate(0, 3.9, 0);
      const crown2 = new THREE.ConeGeometry(1.05, 3.2, 6); crown2.rotateY(0.5); crown2.translate(0.12, 5.8, -0.08);
      const trunkG = new THREE.CylinderGeometry(0.16, 0.24, 2.2, 5); trunkG.translate(0, 1.1, 0);
      const cm = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85, flatShading: true, emissive: 0x10170b, emissiveIntensity: 0.35 }), tm = new THREE.MeshStandardMaterial({ color: 0x5a4636, roughness: 0.95 });
      const C1 = new THREE.InstancedMesh(crownG, cm, trees.length), C2 = new THREE.InstancedMesh(crown2, cm, trees.length), T = new THREE.InstancedMesh(trunkG, tm, trees.length), col = new THREE.Color();
      const f = t => { dm.position.set(X(t[0]), gH(t[0], t[1]) - 0.2, Z(t[1])); dm.rotation.set((t[3] - 0.5) * 0.08, t[3] * 6.28, (t[2] - 1) * 0.1); dm.scale.set(t[2] * (0.9 + 0.2 * t[3]), t[2], t[2] * (0.9 + 0.2 * t[3])); };
      put(C1, trees, f); put(C2, trees, f); put(T, trees, f);
      trees.forEach((t, i) => { col.setRGB(0.2 + 0.05 * t[3], 0.28 + 0.06 * t[3], 0.17 + 0.04 * t[3], THREE.SRGBColorSpace); C1.setColorAt(i, col); col.setRGB(0.24 + 0.05 * t[3], 0.33 + 0.06 * t[3], 0.2 + 0.04 * t[3], THREE.SRGBColorSpace); C2.setColorAt(i, col); }); }
    if (grass.length) {
      /* tall grass: a clump of thin blades, leaning out and swaying a little, dry gold to green (no lumps) */
      const pos = [], NB = 14;
      for (let b = 0; b < NB; b++) { const a = b / NB * 6.28 + hash(b, 3) * 0.6, lean = 0.25 + 0.35 * hash(b, 7), hh = 1.1 + 0.9 * hash(b, 11), w = 0.09, ox = Math.cos(a) * 0.18, oz = Math.sin(a) * 0.18, tx = ox + Math.cos(a) * lean, tz = oz + Math.sin(a) * lean, px = -Math.sin(a) * w, pz = Math.cos(a) * w;
        pos.push(ox - px, 0, oz - pz, ox + px, 0, oz + pz, tx, hh, tz); }
      const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); gg.computeVertexNormals();
      const G = new THREE.InstancedMesh(gg, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, side: THREE.DoubleSide }), grass.length), col = new THREE.Color();
      put(G, grass, t => { dm.position.set(X(t[0]), gH(t[0], t[1]) - 0.05, Z(t[1])); dm.rotation.set(0, t[3] * 6.28, 0); dm.scale.set(t[2], t[2] * (0.9 + 0.4 * t[3]), t[2]); });
      grass.forEach((t, i) => { const k = t[3]; col.setRGB(0.6 - 0.2 * k, 0.55 - 0.08 * k, 0.3 - 0.06 * k, THREE.SRGBColorSpace); G.setColorAt(i, col); }); G.castShadow = false; }
  }
  // block sides
  function wallStrip(pts) { const g = new THREE.BufferGeometry(), v = [], idx = [];
    pts.forEach(p => { v.push(X(p[0]), gH(p[0], p[1]), Z(p[1]), X(p[0]), BASE, Z(p[1])); });
    for (let k = 0; k < pts.length - 1; k++) { const a = 2 * k; idx.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); }
    g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setIndex(idx); g.computeVertexNormals(); return g; }
  const sideMat = new THREE.MeshStandardMaterial({ color: 0x1d1c1a, roughness: 1, side: THREE.DoubleSide }), N = 200, ed = { s: [], n: [], w: [], e: [] };
  for (let k = 0; k <= N; k++) { const t = k / N; ed.s.push([t * W, H]); ed.n.push([W - t * W, 0]); ed.w.push([0, t * H]); ed.e.push([W, H - t * H]); }
  Object.values(ed).forEach(p => { const m = new THREE.Mesh(wallStrip(p), sideMat); m.receiveShadow = true; m.userData.wall = p; scene.add(m); });
  /* v265: the attribution, lettered on the front face of the block, below the lowest point of its top edge */
  { let top = 1e9; ed.s.forEach(p => { top = Math.min(top, gH(p[0], p[1])); }); const room = top - BASE;
    if (room > 1.5) { const cv = document.createElement('canvas'); cv.width = 2048; cv.height = 96; const g = cv.getContext('2d');
      g.fillStyle = '#d8d4cc'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '600 52px Helvetica, Arial, sans-serif';
      const T = 'The Bear Canyon Method by Operational Coherence'; if ('letterSpacing' in g) g.letterSpacing = '4px'; g.fillText(T, 1024, 50);
      const tw = Math.min(2040, g.measureText(T).width + 40), th = Math.min(room * 0.42, 9), pw = th * cv.width / cv.height * 0.98;
      const tt = new THREE.CanvasTexture(cv); tt.colorSpace = THREE.SRGBColorSpace; tt.anisotropy = 8;
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(Math.min(pw, W * 0.9), th), new THREE.MeshBasicMaterial({ map: tt, transparent: true, opacity: 0.85, depthWrite: false }));
      if (pw > W * 0.9) sign.scale.y = W * 0.9 / pw; sign.userData.fix = 1; sign.position.set(0, BASE + room * 0.5, H / 2 + 0.25); if (th >= 4) scene.add(sign); }
    /* where the front face is too low to letter (flat or gentle ground, as on many place maps), the line lies on the base in front of it */
    if (!(room > 1.5) || Math.min(room * 0.42, 9) < 4) { const cv = document.createElement('canvas'); cv.width = 2048; cv.height = 96; const g = cv.getContext('2d');
      g.fillStyle = '#55524c'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '600 52px Helvetica, Arial, sans-serif'; if ('letterSpacing' in g) g.letterSpacing = '4px';
      g.fillText('The Bear Canyon Method by Operational Coherence', 1024, 50); const tt = new THREE.CanvasTexture(cv); tt.colorSpace = THREE.SRGBColorSpace; tt.anisotropy = 8;
      const th = 7, pw = Math.min(th * cv.width / cv.height * 0.98, W * 0.9), mat = new THREE.MeshBasicMaterial({ map: tt, transparent: true, opacity: 0.85, depthWrite: false });
      const flat = new THREE.Mesh(new THREE.PlaneGeometry(pw, th * pw / (th * cv.width / cv.height * 0.98)), mat); flat.rotation.x = -Math.PI / 2; flat.userData.fix = 1; flat.position.set(0, BASE + 0.05, H / 2 + 8); scene.add(flat); } }

  const slab = new THREE.Mesh(new THREE.BoxGeometry(W + 30, 4, H + 30), new THREE.MeshStandardMaterial({ color: 0xeeeeec, roughness: 0.9 })); slab.position.y = BASE - 2; slab.receiveShadow = true; slab.userData.fix = 1; scene.add(slab);

  /* ---------- notes, questions, goal, things to notice ---------- */
  /* v333: a question flag or a numbered marker never lands on a note, the goal, the start, or another marker: it steps to the
     nearest clear ground. Notes stay exactly where people put them. */
  const SPOTS = D.notes.map(n => [n.x, n.y]).concat([[D.GOAL.x, D.GOAL.y], [D.START.x, D.START.y]]);
  /* sideways first (left and right in the usual view), so a moved marker does not hide behind what it left */
  const SIDEA = [0, Math.PI, 0.35, Math.PI - 0.35, -0.35, Math.PI + 0.35, 0.8, Math.PI - 0.8, -0.8, Math.PI + 0.8, Math.PI / 2, -Math.PI / 2];
  function clear(x, y) { const MIN = 15, ok = (a, b) => a >= 3 && a <= W - 3 && b >= 3 && b <= H - 3 && SPOTS.every(t => Math.hypot(t[0] - a, t[1] - b) >= MIN);
    let at = [x, y]; if (!ok(x, y)) { find: for (let r = 4; r <= 40; r += 4) for (const a of SIDEA) { const nx = x + Math.cos(a) * r, ny = y + Math.sin(a) * r; if (ok(nx, ny)) { at = [nx, ny]; break find; } } }
    SPOTS.push(at); return at; }
  const QP = (D.qpos || []).map(Q => { if (!Q) return Q; const a = clear(Q.x, Q.y); return Object.assign({}, Q, { x: a[0], y: a[1] }); });
  const RP = (D.read || []).map(r => r.at ? clear(r.at[0], r.at[1]) : r.at);
  const L = [], blk = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.6 });
  function lab(text, cls, x, y, lift, pri, ax, ay, info) { const el = document.createElement('div'); el.className = 'lb ' + cls + (info ? ' hit' : ''); el.textContent = text; lbs.appendChild(el); const o = { el, v: new THREE.Vector3(X(x), gH(x, y) + lift, Z(y)), pri, ax: ax || 0, ay: ay || 0, info }; L.push(o);
    if (info) { el.addEventListener('mouseenter', ev => { if (!pinned) showTip(o, ev); }); el.addEventListener('mouseleave', () => { if (!pinned) hideTip(); }); el.addEventListener('click', ev => { ev.stopPropagation(); pinned = pinned === o ? null : o; pinned ? showTip(o, ev) : hideTip(); }); } return o; }
  const NOBJ = [], spokeMat = new THREE.LineBasicMaterial({ color: 0x222222, transparent: true, opacity: 0.55 });
  /* F8 (lead's project copy only): notes in clusters are dots on the ground, notes in no cluster faint dots; no labels */
  const CL = D.clusters || null, CLOF = {}, CLM = [];
  if (CL) CL.list.forEach((c, i) => c.ks.forEach(k => { CLOF[k] = i; }));
  /* v332: notes the numbered readings name keep their labels, so "N4 and N9" can be found on the map */
  const CLREF = {}, CLLAB = []; if (CL) (D.read || []).forEach((r, ri) => String((r.text || '') + ' ' + (r.title || '') + ' ' + (r.cap || '')).replace(new RegExp('\\b' + (D.np || 'N') + '(\\d+)\\b', 'g'), (m, k) => { (CLREF[+k] = CLREF[+k] || {})[ri] = 1; return m; }));
  /* shown only while the numbered reading that names them is hovered or tapped */
  function refShow(ri) { CLLAB.forEach(o => { o.hid = !(ri != null && o.rds[ri]); if (o.hid) o.el.style.display = 'none'; }); dirty = true; }
  /* v339: a Taking Action card's map is the bare landscape and the ways (Gregory, 29 Nov 2026: "use a bare map and
     strategies and programs that follow the contours of the landscape"); the notes stay as data for the walk */
  const BARE = !!D.card;
  D.notes.forEach(n => { if (BARE) return; const h = gH(n.x, n.y);
    if (CL) { const ci = CLOF[n.k], inC = ci != null, col = n.e == null ? 0xffffff : new THREE.Color(`rgb(${D.emo[n.e][1].join(',')})`);
      const m = new THREE.MeshStandardMaterial({ color: col, roughness: 0.5, transparent: true, opacity: inC ? 1 : 0.5 });
      const hd = new THREE.Mesh(new THREE.SphereGeometry(inC ? 2.4 : 1.5, 14, 10), m); hd.position.set(X(n.x), h + (inC ? 7 : 4.5), Z(n.y)); if (inC) hd.castShadow = true; scene.add(hd);
      /* a white rim so a dot reads on ground of its own colour */
      const rm = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.BackSide, transparent: true, opacity: inC ? 1 : 0.5 }); const rim = new THREE.Mesh(new THREE.SphereGeometry(inC ? 3.1 : 1.9, 14, 10), rm); rim.position.copy(hd.position); scene.add(rim);
      let st = null; if (inC) { st = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 7, 6), blk); st.position.set(X(n.x), h + 3.5, Z(n.y)); scene.add(st); }
      CLM.push({ ci: inC ? ci : -1, m, rm, st, base: inC ? 1 : 0.5 });
      let lo0 = { el: document.createElement('div') };
      if (CLREF[n.k]) { lo0 = lab((D.np || 'N') + n.k, 'nl', n.x, n.y, inC ? 7 : 4.5, 1, 6, -8, { head: (D.np || 'N') + n.k + ' · ' + (n.e == null ? 'no emotion marked' : D.emo[n.e][0].toUpperCase()) + (n.q ? ' · Q.' + n.q : ''), body: n.t || '' }); lo0.head = hd.position; lo0.isN = 1; lo0.rds = CLREF[n.k]; lo0.hid = true; lo0.el.style.display = 'none'; CLLAB.push(lo0); }
      NOBJ.push({ q: n.q, st: rim, hd, lo: lo0, sp: null }); if (st) NOBJ.push({ q: n.q, st, hd, lo: { el: document.createElement('div') }, sp: null }); return; }
    const st = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 10, 6), blk); st.position.set(X(n.x), h + 5, Z(n.y)); st.castShadow = true; scene.add(st);
    /* v448: a note with no words keeps its pin and emotion but no N label; hover still reads it */
    const nw = !String(n.t || '').trim();
    const hd = new THREE.Mesh(new THREE.SphereGeometry(nw ? 2.2 : 2.8, 18, 12), new THREE.MeshStandardMaterial({ color: n.e == null ? 0xffffff : new THREE.Color(`rgb(${D.emo[n.e][1].join(',')})`), roughness: 0.5 }));
    hd.position.set(X(n.x), h + 11, Z(n.y)); hd.castShadow = true; scene.add(hd);
    const lo = nw ? lab('', 'nl nw', n.x, n.y, 11, 0, 6, -8, { head: (D.np || 'N') + n.k + ' · ' + (n.e == null ? 'no emotion marked' : D.emo[n.e][0].toUpperCase()) + (n.q ? ' · Q.' + n.q : ''), body: 'No words on this note.' }) : lab((D.np || 'N') + n.k, 'nl', n.x, n.y, 11, 1, 6, -8, { head: (D.np || 'N') + n.k + ' · ' + (n.e == null ? 'no emotion marked' : D.emo[n.e][0].toUpperCase()) + (n.q ? ' · Q.' + n.q : ''), body: n.t || '' }); if (nw) lo.hid = true; let sp = null; if (D.spokes && n.q) { const Q = QP.find(z => z && z.q === n.q); if (Q) { const P = []; for (let k = 0; k <= 24; k++) { const t = k / 24, x = Q.x + (n.x - Q.x) * t, y = Q.y + (n.y - Q.y) * t; P.push(new THREE.Vector3(X(x), gH(x, y) + 1.4, Z(y))); } sp = new THREE.Line(new THREE.BufferGeometry().setFromPoints(P), spokeMat); scene.add(sp); } }
    lo.head = hd.position; lo.isN = 1; NOBJ.push({ q: n.q, st, hd, lo, sp }); });
  const PRT = []; /* v466: what the report's pictures leave off: the question flags and the numbered markers */
  QP.forEach(Q => { if (!Q || BARE) return; const h = gH(Q.x, Q.y), st = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 18, 6), blk); st.position.set(X(Q.x), h + 9, Z(Q.y)); st.castShadow = true; scene.add(st);
    const fl = new THREE.Mesh(new THREE.BoxGeometry(7, 4.2, 0.6), blk); fl.position.set(X(Q.x) + 3.2, h + 16.4, Z(Q.y)); fl.castShadow = true; scene.add(fl); PRT.push(st, fl); lab('Q.' + Q.q, 'ql', Q.x, Q.y, 16.4, 2, -4, -10, { head: 'Q.' + Q.q + (Q.title ? ' · ' + Q.title : ''), body: Q.ans || 'No answer written yet.', sm: Q.n ? 'Placed at the middle of its ' + Q.n + ' note' + (Q.n > 1 ? 's' : '') + '.' : 'No notes yet; placed on the line between present and goal.' }); });
  { const s = D.START, h = gH(s.x, s.y), p = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 22, 6), blk); p.position.set(X(s.x), h + 11, Z(s.y)); p.castShadow = true; scene.add(p);
    const f = new THREE.Mesh(new THREE.BoxGeometry(0.5, 7, 11), new THREE.MeshStandardMaterial({ color: 0x2e9b45, roughness: 0.55 })); f.position.set(X(s.x), h + 18.5, Z(s.y) + 5.5); f.castShadow = true; scene.add(f);
    lab('START', 'pl', s.x, s.y, 24, 3, -30, -24, PLX ? { head: 'START', body: 'The note farthest from the goal. The ways run from here to the goal.' } : { head: 'START', body: 'Where things stand now. The landscape runs from here toward the goal.' }); }
  const ringAt = (cx, cy, r) => { const p = []; for (let k = 0; k <= 64; k++) { const a = k / 64 * Math.PI * 2, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r; p.push(new THREE.Vector3(X(x), gH(x, y) + 0.5, Z(y))); } return p; };
  const RINGP = []; [22, 14, 6].forEach(r => { const q = ringAt(D.GOAL.x, D.GOAL.y, r); for (let k = 0; k < 64; k += (r > 10 ? 2 : 4)) RINGP.push(q[k]); });
  [22, 14, 6].forEach(r => { const c = new THREE.CatmullRomCurve3(ringAt(D.GOAL.x, D.GOAL.y, r), true); scene.add(new THREE.Mesh(new THREE.TubeGeometry(c, 80, 1.0, 6, true), new THREE.MeshStandardMaterial({ color: 0xffffff }))); scene.add(new THREE.Mesh(new THREE.TubeGeometry(c, 80, 0.5, 6, true), blk)); });
  { const g = D.GOAL, hh = gH(g.x, g.y), pole = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 16, 6), blk); pole.position.set(X(g.x), hh + 8, Z(g.y)); scene.add(pole);
    pole.scale.y = 1.5; pole.position.y = hh + 12;
    const ck = document.createElement('canvas'); ck.width = 96; ck.height = 64; { const c = ck.getContext('2d'); for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { c.fillStyle = (i + j) % 2 ? '#111111' : '#ffffff'; c.fillRect(i * 16, j * 16, 16, 16); } }
    const ctex = new THREE.CanvasTexture(ck); ctex.colorSpace = THREE.SRGBColorSpace; ctex.magFilter = THREE.NearestFilter;
    const st = new THREE.Mesh(new THREE.BoxGeometry(0.5, 8, 12), new THREE.MeshStandardMaterial({ map: ctex, roughness: 0.6 })); st.position.set(X(g.x), hh + 20, Z(g.y) + 6); st.castShadow = true; scene.add(st); lab('GOAL', 'pl', g.x, g.y, 25, 3, -22, -22, { head: 'GOAL', body: D.goalText || 'No goal written yet.' }); }
  if (!PLX) { let nm = -1e9; for (let k = 0; k <= 60; k++) nm = Math.max(nm, gH(0, k / 60 * 20)); const o = lab('↑ HELP', 'side', 0, 2, 0, 4, -104, -10); o.rt = 1; o.v.set(X(-6), nm + 4, Z(2));
    const o2 = lab('↓ HINDER', 'side hd', 0, H - 2, 0, 4, -128, -10); o2.rt = 1; o2.v.set(X(-6), (gH(0, H - 2) + BASE) / 2, Z(H));
    const o3 = lab('← PRESENT', 'side ax', 0, H, 0, 4, 0, 10); o3.v.set(X(0), BASE, Z(H) + 4);
    const o4 = lab('FUTURE →', 'side ax', W, H, 0, 4, -120, 10); o4.rt = 1; o4.v.set(X(W), BASE, Z(H) + 4); }
  const RD = (D.read || []).map((r, i) => { const o = lab(String(i + 1), 'rdm', RP[i][0], RP[i][1], 21, 5, -11, -11, { head: (i + 1) + ' · ' + (r.title || ''), body: r.text || '', rd: i }); const h = gH(RP[i][0], RP[i][1]);
    const st = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 20, 6), blk); st.position.set(X(RP[i][0]), h + 10, Z(RP[i][1])); st.castShadow = true; scene.add(st);
    const bl = new THREE.Mesh(new THREE.SphereGeometry(2.6, 16, 12), blk); bl.position.set(X(RP[i][0]), h + 21, Z(RP[i][1])); bl.castShadow = true; scene.add(bl);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(2.7, 0.35, 6, 24), new THREE.MeshStandardMaterial({ color: 0xffffff })); rim.position.copy(bl.position); scene.add(rim); PRT.push(st, bl, rim); o.rim = rim; o.head = bl.position; return o; });

  const tip = document.createElement('div'); tip.className = 'tip'; wrap.appendChild(tip); let pinned = null;
  function showTip(o, ev) { if (TOUR && TOUR.paused == null) return; tip.innerHTML = ''; const b = document.createElement('b'); b.textContent = o.info.head; tip.appendChild(b); const bd = String(o.info.body || ''); tip.appendChild(document.createTextNode(bd.length > (o.info.long ? 900 : 420) ? bd.slice(0, 400).replace(/\s+\S*$/, '') + '\u2026' : bd));
    if (o.info.sm) { const d = document.createElement('div'); d.className = 'sm'; d.textContent = o.info.sm; tip.appendChild(d); }
    dirty = true; tip.style.display = 'block'; const r = wrap.getBoundingClientRect(), x = (ev ? ev.clientX : r.left) - r.left, y = (ev ? ev.clientY : r.top) - r.top;
    tip.style.left = Math.max(4 + (parseFloat(lbs.style.left) || 0), Math.min(r.width - tip.offsetWidth - 4, x + 12)) + 'px'; tip.style.top = Math.max(4, y - 10 - tip.offsetHeight) + 'px';
    RD.forEach((q, k) => q.el.classList.toggle('on', k === o.info.rd)); if (CLLAB.length) refShow(o.info.rd); if (D.onHL) D.onHL(o.info.rd == null ? null : o.info.rd); if (o.info.way) hoverWay(o.info.way); }
  function hideTip() { dirty = true; if (!pinned) hoverWay(null); tip.style.display = 'none'; RD.forEach(q => q.el.classList.remove('on')); if (CLLAB.length) refShow(null); if (D.onHL) D.onHL(null); }
  function nearest(ev) { const r = renderer.domElement.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top; let best = null, bd = 20;
    L.forEach(o => { if (!o.info || o.sx == null || o.off) return; const d = Math.hypot(o.sx - x, o.sy - y); if (d < bd) { bd = d; best = o; } }); return best; }
  const offClick = ev => { if (pinned && !wrap.contains(ev.target)) { pinned = null; hoverWay(null); hideTip(); } }; document.addEventListener('click', offClick, true);
  let downAt = null;
  renderer.domElement.addEventListener('pointermove', ev => { if (ev.buttons || pinned) return; const o = nearest(ev); if (o) { showTip(o, ev); return; }
    const k = wayAt(ev); hoverWay(k); if (k) { const R = D.routes.find(q => q.key === k); showTip({ info: { head: k + ' · ' + R.name, body: R.text || '' } }, ev); } else if (tip.style.display !== 'none') hideTip(); });
  renderer.domElement.addEventListener('pointerdown', ev => { downAt = [ev.clientX, ev.clientY]; });
  renderer.domElement.addEventListener('pointerup', ev => { if (!downAt || Math.hypot(ev.clientX - downAt[0], ev.clientY - downAt[1]) > 5) return; const o = nearest(ev);
    if (o) { pinned = o; showTip(o, ev); return; } const k = wayAt(ev); if (k) { const R = D.routes.find(q => q.key === k); pinned = { info: { head: k + ' · ' + R.name, body: R.text || '' } }; hoverWay(k); showTip(pinned, ev); } else { const g = D.onGround && groundAt(ev), gi = g && D.onGround(g[0], g[1]); if (gi) { pinned = { info: gi }; hoverWay(null); showTip(pinned, ev); } else { pinned = null; hoverWay(null); hideTip(); } } });
  renderer.domElement.addEventListener('pointerleave', () => { if (!pinned) { hoverWay(null); if (tip.style.display !== 'none') hideTip(); } });
  const RC = { A: '#111111', B: '#f4f4f4', C: '#e0007a' }, WAYS = {}, PICK = [];
  /* v261: a band laid on the ground along a curve: width w, lifted by lift, n steps; t0..t1 a part of the curve; tip narrows it to a point */
  function ribbon(c, w, lift, n, t0, t1, tip) { t0 = t0 || 0; t1 = t1 == null ? 1 : t1; n = n || Math.max(60, Math.min(1400, Math.ceil(c.getLength() * (t1 - t0) / 0.7))); const P = [], pos = [], idx = [];
    for (let i = 0; i <= n; i++) P.push(c.getPointAt(t0 + (t1 - t0) * i / n));
    const hy = (x, z) => gH(x + W / 2, z + H / 2);
    for (let i = 0; i <= n; i++) { const a = P[Math.max(0, i - 1)], b = P[Math.min(n, i + 1)], dx = b.x - a.x, dz = b.z - a.z, l = Math.hypot(dx, dz) || 1, nx = -dz / l, nz = dx / l, ww = tip ? w * (1 - i / n) : w, y0 = hy(P[i].x, P[i].z);
      for (const sd of [-1, 1]) { const x = P[i].x + nx * ww / 2 * sd, z = P[i].z + nz * ww / 2 * sd; pos.push(x, Math.max(hy(x, z), y0, hy((x + P[i].x) / 2, (z + P[i].z) / 2)) + lift, z); } }
    for (let i = 0; i < n; i++) { const a = 2 * i; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g; }
  const onGround = (m, o) => { m.side = THREE.DoubleSide; m.transparent = true; m.depthWrite = false; m.polygonOffset = true; m.polygonOffsetFactor = -o; m.polygonOffsetUnits = -o * 2; return m; };
  /* F8 clusters: a dashed ring on the ground around each cluster's notes, and a tag (number, what it is about, how many people) */
  const CLR = [];
  if (CL) CL.list.forEach((c, ci) => { const ns = D.notes.filter(n => CLOF[n.k] === ci); if (!ns.length) return;
    const cx = ns.reduce((a, n) => a + n.x, 0) / ns.length, cy = ns.reduce((a, n) => a + n.y, 0) / ns.length;
    const rx = Math.max(8, Math.min(60, Math.max(...ns.map(n => Math.abs(n.x - cx))) + 6)), ry = Math.max(8, Math.min(45, Math.max(...ns.map(n => Math.abs(n.y - cy))) + 6));
    const P = []; for (let k = 0; k < 72; k++) { const a = k / 72 * Math.PI * 2, x = Math.max(1, Math.min(W - 1, cx + Math.cos(a) * rx)), y = Math.max(1, Math.min(H - 1, cy + Math.sin(a) * ry)); P.push(new THREE.Vector3(X(x), gH(x, y), Z(y))); }
    const cur = new THREE.CatmullRomCurve3(P, true), col = new THREE.Color(`rgb(${D.emo[c.e][1].join(',')})`);
    const mat = onGround(new THREE.MeshStandardMaterial({ color: col, roughness: 0.8, opacity: 1 }), 5), wm = onGround(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, opacity: 0.85 }), 4);
    const ND = Math.max(14, Math.round(cur.getLength() / 7));
    for (let d = 0; d < ND; d++) { const t0 = d / ND, t1 = (d + 0.55) / ND;
      const e = new THREE.Mesh(ribbon(cur, 3.4, 3.2, 12, t0, t1), wm); e.renderOrder = 4; scene.add(e);
      const r = new THREE.Mesh(ribbon(cur, 2.0, 3.4, 12, t0, t1), mat); r.renderOrder = 5; scene.add(r); }
    const ty = Math.max(2, cy - ry), tg = lab('', 'clt', cx, ty, 3, 4, 0, -30, { head: c.head, body: c.body, long: 1 }); tg.cen = 1;
    tg.el.textContent = ''; const ch = document.createElement('i'); ch.textContent = String(c.k); ch.style.background = `rgb(${D.emo[c.e][1].join(',')})`; ch.style.color = c.ink || '#fff';
    tg.el.appendChild(ch); tg.el.appendChild(document.createTextNode(c.tag)); tg.el.addEventListener('click', () => { if (D.onCluster) D.onCluster(c.k); });
    CLR.push({ k: c.k, mat, wm, tg }); });
  function cluster(k) { const sel = CL ? CL.list.findIndex(c => c.k === k) : -1;
    CLR.forEach((o, i) => { const on = sel < 0 || CL.list[sel] && CL.list[sel].k === o.k; o.mat.opacity = on ? 1 : 0.25; o.wm.opacity = on ? 0.85 : 0.2; o.tg.el.style.opacity = on ? '' : '0.3'; });
    CLM.forEach(o => { const op = sel < 0 ? o.base : o.ci === sel ? 1 : o.ci < 0 ? 0.15 : 0.22; o.m.opacity = op; o.rm.opacity = op; if (o.st) o.st.visible = sel < 0 || o.ci === sel; }); dirty = true; }
  const NR = (D.routes || []).length, BADGE = [];
  const nearOther = (x, y, ri) => { let m = 1e9; (D.routes || []).forEach((Q, qi) => { if (qi === ri) return; for (let k = 0; k < Q.pts.length; k += 2) m = Math.min(m, Math.hypot(Q.pts[k][0] - x, Q.pts[k][1] - y)); }); return m; };
  (D.routes || []).forEach((R, ri) => {
    const off = (ri - (NR - 1) / 2) * 2.6, rp = R.pts.map((p, k, a) => { const p0 = a[Math.max(0, k - 2)], p1 = a[Math.min(a.length - 1, k + 2)], dx = p1[0] - p0[0], dy = p1[1] - p0[1], l = Math.hypot(dx, dy) || 1;
      return nearOther(p[0], p[1], ri) < 4 ? [p[0] - dy / l * off, p[1] + dx / l * off] : p; });
    const pts = rp.filter((p, k) => k % 2 === 0 || k === rp.length - 1).map(p => new THREE.Vector3(X(p[0]), gH(p[0], p[1]) + 1.6 + ri * 0.4, Z(p[1])));
    if (pts.length < 2) return; const c = new THREE.CatmullRomCurve3(pts);
    const mat = new THREE.MeshStandardMaterial({ color: RC[R.key] || '#111', roughness: 0.45, emissive: R.key === 'B' ? '#ffffff' : '#000000', emissiveIntensity: R.key === 'B' ? 0.35 : 0, transparent: true });
    mat.roughness = 0.8; onGround(mat, 4 + ri);
    const tube = new THREE.Mesh(ribbon(c, 3.4, 1.1 + ri * 0.2), mat); tube.receiveShadow = true; tube.renderOrder = 3 + ri * 2; scene.add(tube);
    const edge = new THREE.Mesh(ribbon(c, 4.6, 0.9 + ri * 0.2), onGround(new THREE.MeshStandardMaterial({ color: R.key === 'B' ? '#222' : '#f3efe6', roughness: 0.9, transparent: true, opacity: 0.8 }), 3 + ri)); edge.receiveShadow = true; edge.renderOrder = 2 + ri * 2; scene.add(edge);
    const fat = new THREE.Mesh(new THREE.TubeGeometry(c, 200, 5, 6), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })); fat.userData.key = R.key; scene.add(fat); PICK.push(fat);
    const info = { head: R.key + ' · ' + R.name, body: R.text || '', way: R.key };
    let bi = Math.floor(rp.length / 2), bs = -1;
    for (let f = 0.2; f <= 0.8; f += 0.04) { const k = Math.floor(rp.length * f), p = rp[k], sc = Math.min(nearOther(p[0], p[1], ri), 40) + Math.min(40, ...BADGE.map(b => Math.hypot(b[0] - p[0], b[1] - p[1])), 40) - Math.abs(f - 0.5) * 10; if (sc > bs) { bs = sc; bi = k; } }
    BADGE.push(rp[bi]);
    const badges = [rp[bi]].map(p => { const o = lab(R.key, 'wl', p[0], p[1], 5, 6, -13, -13, info);
      o.el.style.background = RC[R.key]; o.el.style.color = R.key === 'B' ? '#111' : '#fff'; o.el.style.borderColor = R.key === 'B' ? '#111' : '#fff'; return o; });
    /* v240: arrowheads along the way, pointing the way it goes (from the present to the goal) */
    const shell = onGround(new THREE.MeshBasicMaterial({ color: R.key === 'B' ? '#222222' : '#ffffff', transparent: true, opacity: 0.95 }), 3 + ri), arrows = [], len = c.getLength(), na = Math.max(2, Math.min(14, Math.round(len / 42))), up = new THREE.Vector3(0, 1, 0), bp = new THREE.Vector3(X(rp[bi][0]), 0, Z(rp[bi][1]));
    for (let i = 0; i < na; i++) { const t = (i + 0.5) / na, at = c.getPointAt(t), tg = c.getTangentAt(t).normalize();
      if (Math.hypot(at.x - bp.x, at.z - bp.z) < 9) continue;
      const dt = 11 / len, ta = Math.max(0, t - dt * 0.4), tb = Math.min(1, t + dt * 0.6);
      const cone = new THREE.Mesh(ribbon(c, 9, 1.5 + ri * 0.2, 16, ta, tb, true), mat); cone.renderOrder = 4 + ri * 2; scene.add(cone); arrows.push(cone);
      const ce = new THREE.Mesh(ribbon(c, 12.5, 1.5 + ri * 0.2, 16, Math.max(0, ta - dt * 0.12), Math.min(1, tb + dt * 0.12), true), shell); ce.renderOrder = 3 + ri * 2; scene.add(ce); arrows.push(ce); }
    /* v241: the stops in order, numbered 1, 2, 3 ... (START and GOAL keep their flags); shown on the selected way */
    const nums = []; let prev = null;
    (BARE && (R.stops || []).length > 14 ? [] : (R.stops || []).slice(1, -1)).forEach(sp => { if (prev && Math.hypot(sp[0] - prev[0], sp[1] - prev[1]) < 3) return; prev = sp;
      let bk = 0, bd = 1e9; rp.forEach((p, k) => { const d = Math.hypot(p[0] - sp[0], p[1] - sp[1]); if (d < bd) { bd = d; bk = k; } });
      const o = lab(String(nums.length + 1), 'wn', rp[bk][0], rp[bk][1], 4, 7, -9, -9, null); o.el.style.background = RC[R.key]; o.el.style.color = R.key === 'B' ? '#111' : '#fff'; o.el.style.borderColor = R.key === 'B' ? '#111' : '#fff'; o.hid = R.key !== 'A'; nums.push(o); });
    WAYS[R.key] = { tube, edge, badges, mat, arrows, shell, nums, rp, ri, stops: R.stops || null, name: R.name };
  });
  const LOOPS = new THREE.Group(); scene.add(LOOPS); let loopKey = '';
  const loopMat = new THREE.MeshStandardMaterial({ color: 0x3a1f0c, roughness: 0.5, emissive: 0x2a1205, emissiveIntensity: 0.4 }), haloMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8 });
  function loops(list) { const key = (list || []).map(t => t.w).join('|'); if (key === loopKey) return; loopKey = key;
    while (LOOPS.children.length) { const m = LOOPS.children.pop(); m.geometry.dispose(); }
    (list || []).forEach(t => (t.lines || []).forEach(L => { if (!L || L.length < 2) return;
      const pts = L.map(p => new THREE.Vector3(X(p[0]), gH(p[0], p[1]) + 1.2, Z(p[1]))); const c = new THREE.CatmullRomCurve3(pts);
      const n = Math.max(24, pts.length * 3); LOOPS.add(new THREE.Mesh(new THREE.TubeGeometry(c, n, 1.05, 6), haloMat)); LOOPS.add(new THREE.Mesh(new THREE.TubeGeometry(c, n, 0.9, 6), loopMat)); }));
    dirty = true; }
  /* v213: a word's hoses from the agreement figure, drawn as the ways are (black: the ground agrees; white: it asks) */
  const HOSES = new THREE.Group(); scene.add(HOSES); let hoseN = 0;
  function hoses(h) { while (HOSES.children.length) { const m = HOSES.children.pop(); m.geometry.dispose(); m.material.dispose(); } hoseN = 0;
    if (h && h.pts && h.pts.length > 1) { const P = h.pts, white = !!h.ask;
      for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], n = Math.max(8, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 3)), pts = [];
        for (let k = 0; k <= n; k++) { const t = k / n, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t; pts.push(new THREE.Vector3(X(x), gH(x, y) + 2 + Math.sin(Math.PI * t) * 4, Z(y))); }
        /* v214: thin lines; a question is dashed red */
        const c = new THREE.CatmullRomCurve3(pts), segs = white ? Math.max(4, Math.round(c.getLength() / 6)) : 1;
        for (let q = 0; q < segs; q += white ? 2 : 1) { const sp = []; for (let k = 0; k <= 8; k++) sp.push(c.getPoint((q + k / 8) / segs));
          HOSES.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(sp), white ? 8 : n * 4, 0.85, 6), new THREE.MeshStandardMaterial({ color: white ? '#b3261e' : '#111111', roughness: 0.5, emissive: white ? '#5a0d08' : '#000000', emissiveIntensity: white ? 0.35 : 0 }))); }
        hoseN++; } }
    dirty = true; }
  let selWay = null, hovWay = null;
  function showWays() { if (typeof WALK !== 'undefined' && WALK) return; const k = hovWay || selWay; Object.keys(WAYS).forEach(q => { const w = WAYS[q], on = !k || q === k; w.mat.opacity = on ? 1 : 0.15; if (w.edge) w.edge.material.opacity = on ? 0.9 : 0.1; if (w.shell) w.shell.opacity = on ? 0.95 : 0.12; (w.nums || []).forEach(o => { o.hid = !(k ? q === k : q === 'A'); }); w.badges.forEach(b => { b.el.style.opacity = on ? 1 : 0.25; }); }); dirty = true; }
  const ray = new THREE.Raycaster(), mv = new THREE.Vector2();
  function wayAt(ev) { if (!PICK.length) return null; const r = renderer.domElement.getBoundingClientRect(); mv.set((ev.clientX - r.left) / r.width * 2 - 1, -(ev.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(mv, camera); const hit = ray.intersectObjects(PICK, false)[0]; return hit ? hit.object.userData.key : null; }
  /* v233: where a tap lands on the ground, in the engine's own coordinates */
  function groundAt(ev) { const r = renderer.domElement.getBoundingClientRect(); mv.set((ev.clientX - r.left) / r.width * 2 - 1, -(ev.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(mv, camera); const hit = ray.intersectObject(terrain, false)[0]; return hit ? [hit.point.x + W / 2, hit.point.z + H / 2] : null; }
  function hoverWay(k) { if (k === hovWay) return; hovWay = k; showWays(); if (D.onWay) D.onWay(k); }
  /* ---------- legend ---------- */
  const sw = c => `rgb(${c.map(v => v | 0).join(',')})`, order = [[0, 'the highest ground'], [1, 'a ridge'], [2, 'low ground'], [3, 'lower ground'], [4, 'the lowest ground']];
  leg.innerHTML = '<b>LEGEND</b>' + order.map(([rk, t]) => { const k = RANK.indexOf(rk); return k < 0 ? '' : `<div class="r"><i style="background:${sw(EMOC[k])}"></i><span>${D.emo[k][0]}${PL ? '' : ': ' + t}</span></div>`; }).join('') + (PL ? '<div class="r"><i style="background:linear-gradient(#cfc8b8,#7d7566)"></i><span>The ground is the real terrain, ' + VXT + '. Emotion shows only as color.</span></div>' : DV ? '<div class="r"><i style="background:linear-gradient(90deg,rgb(42,157,143),rgb(233,196,106),rgb(178,34,34))"></i><span>Your landscape: the land is built from your notes’ emotions, not from the real land. Each note stays where you pinned it. Roads and place names are kept so you can find your way. Choose Real land to see the ground as it is.</span></div>' : '') +
    (PL ? '<div class="r"><i style="background:rgba(120,160,120,.45);border:2px solid #2a9d8f"></i><span>Shaded patches: areas you drew on the place map, in their emotion’s color.</span></div><div class="r"><i style="background:#8a8577"></i><span>The hinterlands: satellite image without color. No notes are near, so there is no information here.</span></div>' : '<div class="r"><i style="background:rgb(140,135,127)"></i><span>Bare rock face: two distant emotions meet with no ridge of indifference between them, so getting across is a climb. A big move takes energy either way; most moves go through indifference.</span></div><div class="r"><i style="background:linear-gradient(90deg,rgb(42,157,143),rgb(27,42,143))"></i><span>How high or deep a note’s ground goes follows its own words: strong ones (“never”, “furious”, “everyone”) go further, soft ones (“a little”, “some”, “for now”) less. Each emotion keeps its place in the order above.</span></div>' +
    '<div class="r"><i style="background:rgb(116,122,74)"></i><span>The hinterlands: trees, tall grass, and soil with no color. Your questions and notes are the data set that drives this landscape; no notes are near here, so the data set says nothing about this land.</span></div>') +
    (D.routes && D.routes.length ? D.routes.map(R => `<div class="r"><i style="background:${RC[R.key]};border-color:#111;height:6px;margin-top:5px"></i><span><b style="display:inline;letter-spacing:0;font-size:12.5px">${R.key}</b> · ${R.name.replace(/[<>&]/g, '')}</span></div>`).join('') : '') +
    (D.spokes ? '<div class="r"><i style="background:#222;height:2px;margin-top:7px"></i><span>Thin lines: from each question’s flag to its notes.</span></div>' : '') + ((D.read || []).length ? '<div class="r"><i style="background:#111;border-radius:50%"></i><span>Numbered: what the landscape says' + (D.spokes ? ' (from Pattern Synthesis). Hover or tap a number to read it.' : ', read above the map.') + '</span></div><div class="r"><i style="background:#3a1f0c;height:6px;margin-top:5px;border:1px solid #fff;box-shadow:0 0 0 1px #bbb"></i><span>A brown line: a pattern you ticked under PATTERNS THAT RUN THROUGH IT.</span></div>' : '') +
    (BARE ? '<div class="r"><span>Notes and questions are left off this map: the landscape and the ways only. The green flag is ' + (PLX ? 'the start' : 'the present') + '; the checkered flag is the goal. Walk a pathway stop by stop to see what may change along it.</span></div>' : PLX ? '<div class="r"><i style="background:#111;border-radius:50%"></i><span>Pins are notes in their emotion’s color, where you placed them; black flags are questions.' + ((D.notes || []).some(n => !String(n.t || '').trim()) ? ' A pin with no number is a note with an emotion and no words; hover or tap it to see its number and emotion.' : '') + ' The green flag (START) is the note farthest from the goal; the checkered flag is the goal, at ' + (PLX.name ? PLX.name.replace(/[<>&]/g, '') : 'your location') + '. North is at the back.</span></div>' : '<div class="r"><i style="background:#111;border-radius:50%"></i><span>Pins are notes in their emotion’s color; black flags are questions.' + ((D.notes || []).some(n => !String(n.t || '').trim()) ? ' A pin with no number is a note with an emotion and no words; hover or tap it to see which.' : '') + ' The green flag is the present; the checkered flag is the goal. ← PRESENT and FUTURE → run along the front; ↑ HELP and ↓ HINDER run back to front.</span></div>') +
    (CL ? '<div class="r"><i style="background:#fff;border:2px dashed #111;border-radius:50%"></i><span>A dashed ring: a cluster, notes from three or more people with the same emotion about the same thing. A faint dot: a note in no cluster. Tap a tag to read it; the list is under the map.</span></div>' : '') +
    '<div class="r"><span style="color:#666">Drag to turn, scroll or pinch to zoom. ' + (BARE ? 'Hover or tap the goal or a way to read it.' : 'Hover or tap a note, question, the goal, a number, or a way to read it.') + '</span></div>';

  /* v239: on a Taking Action card the legend is folded (Legend, closed); full screen still shows it open */
  /* v342: THE BARE LANDSCAPE folds it too, so the emotion bar sits right under the map (Gregory, 29 Nov 2026) */
  if (D.card || D.bare) leg.innerHTML = '<details class="grlf"><summary>Legend</summary>' + leg.innerHTML.replace('<b>LEGEND</b>', '') + '</details>';
  /* ---------- full screen: legend drawer and the method's name ---------- */
  const fsl = document.createElement('div'); fsl.className = 'grfs fsleg'; const fsb = document.createElement('button'); fsb.type = 'button'; fsb.className = 'grfs fslb'; fsb.textContent = 'Hide legend';
  const brand = document.createElement('div'); brand.className = 'grfs brand'; brand.innerHTML = '<b>THE BEAR CANYON METHOD</b> · BY OPERATIONAL COHERENCE';
  fsb.onclick = ev => { ev.stopPropagation(); const shut = !fsl.classList.contains('shut'); fsl.classList.toggle('shut', shut); fsb.textContent = shut ? 'Legend' : 'Hide legend'; moved = false; size(); };
  [fsl, fsb, brand].forEach(e => wrap.appendChild(e)); const fillFsl = () => { fsl.innerHTML = ''; const c = leg.cloneNode(true); c.style.display = ''; c.querySelectorAll('details').forEach(d => { d.open = true; }); fsl.appendChild(c); };
  /* ---------- buttons ---------- */
  const bReset = document.createElement('button'), bFs = document.createElement('button');
  bReset.className = bFs.className = 'bt'; bReset.textContent = 'Reset view'; bFs.textContent = 'Full screen';
  const bPlay = document.createElement('button'); bPlay.className = 'bt tpb'; bPlay.textContent = 'Play the tour'; bPlay.dataset.st = 'play';
  const bEnd = document.createElement('button'); bEnd.className = 'bt tpe'; bEnd.textContent = 'End tour';
  const bPrev = document.createElement('button'), bNext = document.createElement('button'); bPrev.className = bNext.className = 'bt tpn'; bPrev.textContent = '‹ Back'; bNext.textContent = 'Next ›'; bPrev.title = 'The stop before'; bNext.title = 'The next stop';
  const tbar = document.createElement('div'); tbar.className = 'tourbar'; tbar.appendChild(bPrev); tbar.appendChild(bPlay); tbar.appendChild(bNext); tbar.appendChild(bEnd); wrap.appendChild(tbar);
  const TL = (D.intro || []).concat(D.read || []), NI = (D.intro || []).length;
  const bar = document.createElement('div'); bar.style.cssText = 'position:absolute;top:8px;right:8px;display:flex;gap:6px;z-index:3'; [bReset, bFs].forEach(b => { b.style.position = 'static'; bar.appendChild(b); });
  const barW = bar; bar.classList.add('rbar');
  /* v447: Real land | Your landscape, on every 3D place map; the wrapper (mountT) remounts with the other view */
  if (D.__tog) { const tg = document.createElement('div'); tg.className = 'bt rtog'; tg.style.position = 'static'; tg.setAttribute('role', 'group'); tg.setAttribute('aria-label', 'Which land to show');
    [['Real land', false], ['Your landscape', true]].forEach(([t, v]) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; const on = v === DV; b.className = on ? 'on' : ''; b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.title = v ? 'The land your notes build: their emotions shape it, as on a problem map. Your pins stay where you put them.' : 'The real ground at this place, with your notes pinned on it.';
      b.onclick = ev => { ev.stopPropagation(); if (!on) D.__tog(v); }; tg.appendChild(b); }); bar.insertBefore(tg, bar.firstChild); }
  if (D.card || TL.length < 2) tbar.style.display = 'none'; if (D.card) bFs.style.display = 'none'; wrap.appendChild(bar);
  /* v347: Download (Gregory, 1 Dec 2026: every image and video downloadable, with a legend and a watermark). A picture of
     the view as it is now, or, where the map has a tour, a video of the tour. Both carry the section's name, the labels
     on the map, the legend, the method's name over the image, the imagery credit, and the site. */
  const bDl = document.createElement('button'); bDl.type = 'button'; bDl.className = 'bt'; bDl.textContent = 'Download'; bDl.style.position = 'static'; bar.insertBefore(bDl, bar.firstChild);
  const canVid = !D.card && TL.length >= 2 && !!window.MediaRecorder && !!HTMLCanvasElement.prototype.captureStream;
  const dlm = document.createElement('div'); dlm.className = 'dlm'; dlm.style.display = 'none';
  dlm.innerHTML = '<div class="dlh">DOWNLOAD, WITH THE LEGEND</div><button type="button" data-k="png">Picture of this view (PNG)</button>' + (canVid ? '<button type="button" data-k="vid">Video of the tour</button>' : '');
  wrap.appendChild(dlm); const recb = document.createElement('div'); recb.className = 'recb'; recb.textContent = '● RECORDING · the video downloads when the tour ends'; wrap.appendChild(recb);
  bDl.onclick = ev => { ev.stopPropagation(); dlm.style.display = dlm.style.display === 'none' ? 'flex' : 'none'; };
  wrap.addEventListener('pointerdown', e => { if (!(e.target.closest && e.target.closest('.dlm,.bt'))) dlm.style.display = 'none'; });
  dlm.onclick = ev => { const b = ev.target.closest('button'); if (!b) return; ev.stopPropagation(); dlm.style.display = 'none'; if (b.dataset.k === 'png') dlPng(); else recStart(); };
  const figTitle = () => { if (D.title) return D.title; const hx = h => { const k = h.cloneNode(true); k.querySelectorAll('span,button,i,a,.psum,.chev').forEach(x => x.remove()); return k.textContent.replace(/[+\u2212\u25BE\u25B8]\s*$/, '').replace(/\s+/g, ' ').trim(); };
    const sb = host.closest && host.closest('.secb'), ph = sb && sb.previousElementSibling; if (ph && /plab/.test(ph.className) && hx(ph)) return hx(ph);
    const cd = host.closest && host.closest('.coa'), cb = cd && cd.querySelector('.hd b'); if (cb && cb.textContent.trim()) return cb.textContent.trim(); let e = host;
    for (let k = 0; k < 30 && e; k++) { let p = e.previousElementSibling; while (p) { const hs = p.matches && p.matches('.plab,.gsec,h2,h3') ? [p] : p.querySelectorAll ? [].slice.call(p.querySelectorAll('.plab,h2,h3')) : []; const vis = x => !(x.style && x.style.display === 'none') && getComputedStyle(x).display !== 'none', h = hs.filter(vis)[hs.filter(vis).length - 1]; /* v384: never a hidden heading */
      if (h) { const k = h.cloneNode(true); k.querySelectorAll('.psum,.chev,button').forEach(x => x.remove()); const t = k.textContent.replace(/[+\u2212\u25BE\u25B8]\s*$/, '').replace(/\s+/g, ' ').trim(); if (t) return t; } /* v384: without the fold's summary ("figure") */ p = p.previousElementSibling; } e = e.parentElement; } return 'The landscape'; };
  const legRows = () => [].slice.call(leg.querySelectorAll('.r')).map(r => { const i = r.querySelector('i'), t = r.textContent.replace(/\s+/g, ' ').trim(); if (!t || /^Drag to turn/.test(t)) return null;
    let c = null; if (i) { const cs = getComputedStyle(i); c = { bg: cs.backgroundColor, img: cs.backgroundImage, br: cs.borderTopColor, bw: parseFloat(cs.borderTopWidth) || 0, round: parseFloat(cs.borderTopLeftRadius) > 4, h: Math.min(12, i.offsetHeight || 12) }; } return { c, t }; }).filter(Boolean);
  function wrapTxt(c, t, mw) { const w = String(t).split(/\s+/), L = []; let l = ''; w.forEach(x => { const q = l ? l + ' ' + x : x; if (c.measureText(q).width > mw && l) { L.push(l); l = x; } else l = q; }); if (l) L.push(l); return L; }
  /* the band under the image: legend in one or two columns, then the credit lines */
  function band(c, s, Wd, draw) { const pad = 18 * s, cols = Wd > 760 * s ? 2 : 1, cw = (Wd - pad * 2 - (cols - 1) * 24 * s) / cols, R = legRows(); let y = 0;
    c.font = `${12.5 * s}px Helvetica,Arial,sans-serif`; const rows = R.map(r => ({ r, L: wrapTxt(c, r.t, cw - 36 * s) })); const lh = 16 * s;
    const per = Math.ceil(rows.length / cols); let colH = [0, 0];
    rows.forEach((o, k) => { const col = cols === 2 && k >= per ? 1 : 0, x = pad + col * (cw + 24 * s), yy = colH[col] + 30 * s;
      if (draw) { if (o.r.c) { const sc = o.r.c; c.save(); const sx = x, sy = yy + 2 * s, sw = 26 * s, sh = sc.h * s; if (/gradient/.test(sc.img)) { const g = c.createLinearGradient(0, sy, 0, sy + sh); g.addColorStop(0, '#cfc8b8'); g.addColorStop(1, '#7d7566'); c.fillStyle = g; } else c.fillStyle = sc.bg && !/rgba\(0, 0, 0, 0\)/.test(sc.bg) ? sc.bg : '#ccc';
          c.beginPath(); if (sc.round) c.arc(sx + sh / 2, sy + sh / 2, sh / 2, 0, 7); else c.rect(sx, sy, sw, sh); c.fill(); if (sc.bw) { c.lineWidth = sc.bw * s; c.strokeStyle = sc.br; c.stroke(); } c.restore(); }
        c.fillStyle = '#333'; c.textBaseline = 'top'; c.font = `${12.5 * s}px Helvetica,Arial,sans-serif`; o.L.forEach((l, j) => c.fillText(l, x + (o.r.c ? 36 * s : 0), yy + j * lh)); }
      colH[col] += o.L.length * lh + 6 * s; });
    y = Math.max(colH[0], colH[1]) + 30 * s;
    const cred = [(PLX ? attr.textContent + '. ' : '') + 'Landscape after Vigneaux (2026) and Juarrero (2023).', 'The Bear Canyon Method is free to use; attribution to Operational Coherence is required. operationalcoherence.com/bcm · ' + new Date().toISOString().slice(0, 10)];
    c.font = `${11 * s}px Helvetica,Arial,sans-serif`; const CL = []; cred.forEach(t => wrapTxt(c, t, Wd - pad * 2).forEach(l => CL.push(l)));
    if (draw) { c.fillStyle = '#222'; c.font = `bold ${11 * s}px Helvetica,Arial,sans-serif`; c.textBaseline = 'top'; c.fillText('LEGEND', pad, 10 * s); c.fillStyle = '#666'; c.font = `${11 * s}px Helvetica,Arial,sans-serif`; CL.forEach((l, j) => c.fillText(l, pad, y + j * 15 * s)); }
    return y + CL.length * 15 * s + 14 * s; }
  /* the map as it is on screen, with its labels and leader lines, the caption if a tour is running, and the method's name over it */
  function scene2d(c, s, ox, oy, vw, h, withCap, noMark) { const gl = renderer.domElement; c.drawImage(gl, ox, oy, vw * s, h * s); const r0 = lbs.getBoundingClientRect();
    c.save(); c.beginPath(); c.rect(ox, oy, vw * s, h * s); c.clip();
    [].slice.call(lbs.children).forEach(el => { const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity < 0.05) return;
      if (el.classList.contains('ldr')) { const m = /translate\(([-\d.]+)px,\s*([-\d.]+)px\)\s*rotate\(([-\d.]+)rad\)/.exec(el.style.transform || ''); if (!m) return; const x = +m[1], y = +m[2], a = +m[3], L = parseFloat(el.style.width) || 0;
        c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 3 * s; c.beginPath(); c.moveTo(ox + x * s, oy + y * s); c.lineTo(ox + (x + Math.cos(a) * L) * s, oy + (y + Math.sin(a) * L) * s); c.stroke(); c.strokeStyle = 'rgba(20,20,20,.8)'; c.lineWidth = 1 * s; c.stroke(); return; }
      const b = el.getBoundingClientRect(); if (!b.width) return; const x = ox + (b.left - r0.left) * s, y = oy + (b.top - r0.top) * s, w = b.width * s, hh = b.height * s, t = el.textContent.trim(); if (!t) return;
      const fo = /opacity\(([\d.]+)\)/.exec(el.style.filter || ''); c.globalAlpha = (+cs.opacity || 1) * (fo ? +fo[1] : 1);
      const bg = cs.backgroundColor, hasBg = bg && !/rgba\(0, 0, 0, 0\)|transparent/.test(bg), rad = Math.min(hh / 2, (parseFloat(cs.borderTopLeftRadius) || 0) * s);
      if (hasBg) { c.fillStyle = bg; c.beginPath(); c.roundRect ? c.roundRect(x, y, w, hh, rad) : c.rect(x, y, w, hh); c.fill(); const bw = parseFloat(cs.borderTopWidth) || 0; if (bw) { c.lineWidth = bw * s; c.strokeStyle = cs.borderTopColor; c.stroke(); } }
      c.font = `${cs.fontWeight} ${parseFloat(cs.fontSize) * s}px ${cs.fontFamily}`; c.textBaseline = 'middle'; c.textAlign = 'center'; const ls = parseFloat(cs.letterSpacing) || 0; try { c.letterSpacing = ls * s + 'px'; } catch (e) {}
      if (!hasBg) { c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 3.5 * s; c.lineJoin = 'round'; c.strokeText(t, x + w / 2, y + hh / 2 + 0.5 * s); }
      c.fillStyle = cs.color; c.fillText(t, x + w / 2, y + hh / 2 + 0.5 * s); try { c.letterSpacing = '0px'; } catch (e) {} c.textAlign = 'left'; c.globalAlpha = 1; });
    if (withCap && cap.style.display === 'block') { const tt = (cap.querySelector('.tt') || {}).textContent || '', tx = (cap.querySelector('.tx') || {}).textContent || '', mw = Math.min(620, vw * 0.62) * s, px = 14 * s;
      c.font = `bold ${17 * s}px Helvetica,Arial,sans-serif`; const L1 = tt ? wrapTxt(c, tt, mw - px * 2) : []; c.font = `${15 * s}px Helvetica,Arial,sans-serif`; const L2 = tx ? wrapTxt(c, tx, mw - px * 2) : [];
      const bh = px * 2 + L1.length * 22 * s + L2.length * 20 * s + (L1.length && L2.length ? 6 * s : 0), bx = ox + 12 * s, by = oy + 14 * s;
      c.fillStyle = 'rgba(255,255,255,.96)'; c.fillRect(bx, by, mw, bh); c.strokeStyle = '#222'; c.lineWidth = s; c.strokeRect(bx, by, mw, bh); c.fillStyle = '#111'; c.textBaseline = 'top';
      let yy = by + px; c.font = `bold ${17 * s}px Helvetica,Arial,sans-serif`; L1.forEach(l => { c.fillText(l, bx + px, yy); yy += 22 * s; }); if (L1.length) yy += 6 * s; c.font = `${15 * s}px Helvetica,Arial,sans-serif`; c.fillStyle = '#333'; L2.forEach(l => { c.fillText(l, bx + px, yy); yy += 20 * s; }); }
    if (!noMark) mark(c, s, ox, oy, vw, h);
    c.restore(); }
  /* the watermark. v384: on a narrow picture (a phone) it goes on two centered lines; it is never cut */
  function markFits(c, s, vw) { c.save(); c.font = `bold ${12 * s}px Helvetica,Arial,sans-serif`; try { c.letterSpacing = '0px'; } catch (e) {} const w = c.measureText('THE BEAR CANYON METHOD · BY OPERATIONAL COHERENCE').width + 48 * 1.4 * s; c.restore(); return w <= vw * s - 36 * s; }
  function mark(c, s, ox, oy, vw, h) { c.save();
    const wm = 'THE BEAR CANYON METHOD · BY OPERATIONAL COHERENCE'; c.font = `bold ${12 * s}px Helvetica,Arial,sans-serif`; try { c.letterSpacing = 1.4 * s + 'px'; } catch (e) {} const ww = c.measureText(wm).width;
    if (markFits(c, s, vw)) { c.fillStyle = 'rgba(255,255,255,.78)'; c.fillRect(ox + vw * s - ww - 26 * s, oy + 8 * s, ww + 16 * s, 22 * s); c.fillStyle = '#222'; c.textBaseline = 'middle'; c.fillText(wm, ox + vw * s - ww - 18 * s, oy + 19 * s); }
    else { const L = ['THE BEAR CANYON METHOD', 'BY OPERATIONAL COHERENCE'], w2 = Math.max.apply(null, L.map(t => c.measureText(t).width)), cx = ox + vw * s / 2;
      c.fillStyle = 'rgba(255,255,255,.78)'; c.fillRect(cx - w2 / 2 - 8 * s, oy + 8 * s, w2 + 16 * s, 38 * s); c.fillStyle = '#222'; c.textBaseline = 'middle'; c.textAlign = 'center';
      L.forEach((t, k) => c.fillText(t, cx + 0.7 * s, oy + (19 + 16 * k) * s)); c.textAlign = 'left'; }
    try { c.letterSpacing = '0px'; } catch (e) {}
    if (!h) { c.restore(); return; } c.globalAlpha = 0.09; c.translate(ox + vw * s / 2, oy + h * s / 2); c.rotate(-0.32); c.font = `bold ${Math.max(28, vw / 17) * s}px Helvetica,Arial,sans-serif`; c.textAlign = 'center'; c.fillStyle = '#fff'; c.fillText('THE BEAR CANYON METHOD', 0, 0); c.restore(); }
  function head(c, s, Wd, title) { c.fillStyle = '#111'; let fz = 15; /* v384: a long title on a phone gets smaller, never cut */
    const T = title.toUpperCase(); for (; fz > 9; fz -= 0.5) { c.font = `bold ${fz * s}px Helvetica,Arial,sans-serif`; try { c.letterSpacing = '0px'; } catch (e) {} if (c.measureText(T).width + T.length * 1.6 * s * fz / 15 <= Wd - 36 * s) break; }
    try { c.letterSpacing = 1.6 * s * fz / 15 + 'px'; } catch (e) {} c.textBaseline = 'middle'; c.fillText(title.toUpperCase(), 18 * s, 24 * s); try { c.letterSpacing = '0px'; } catch (e) {}
    c.strokeStyle = '#222'; c.lineWidth = s; c.beginPath(); c.moveTo(18 * s, 44 * s); c.lineTo(Wd - 18 * s, 44 * s); c.stroke(); }
  const fname = (ext) => 'bcm-' + figTitle().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48) + '-' + new Date().toISOString().slice(0, 10) + '.' + ext;
  function save(blob, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000); }
  function dlPng() { const pr = renderer.getPixelRatio(), up = Math.max(2, pr); renderer.setPixelRatio(up); size(); draw(); place();
    const gl = renderer.domElement, vw = gl.clientWidth, h = gl.clientHeight, s = gl.width / vw, title = figTitle();
    const c0 = document.createElement('canvas').getContext('2d'); const bh = band(c0, s, vw * s, false), TOP = 52 * s;
    /* v384: the picture is cropped to the model and its labels, so a phone's tall view has no empty bands */
    const sc = document.createElement('canvas'); sc.width = Math.round(vw * s); sc.height = Math.round(h * s); const scx = sc.getContext('2d');
    scx.fillStyle = '#fff'; scx.fillRect(0, 0, sc.width, sc.height); scene2d(scx, s, 0, 0, vw, h, true, true);
    let y0 = 0, y1 = sc.height; try { const px = scx.getImageData(0, 0, sc.width, sc.height).data, W4 = sc.width * 4, ink = y => { for (let i = y * W4; i < y * W4 + W4; i += 4) if (px[i] < 238 || px[i + 1] < 238 || px[i + 2] < 238) return true; return false; };
      while (y0 < sc.height && !ink(y0)) y0++; while (y1 > y0 && !ink(y1 - 1)) y1--; if (y1 <= y0) { y0 = 0; y1 = sc.height; } } catch (e) {}
    const fits = markFits(c0, s, vw), MS = fits ? 0 : 44 * s; /* on a phone the two-line mark gets its own strip, over nothing */
    const padY = 14 * s; y0 = Math.max(0, y0 - padY - (fits ? 34 * s : 0)); y1 = Math.min(sc.height, y1 + padY); const ch = y1 - y0, hc = ch / s;
    const cv = document.createElement('canvas'); cv.width = Math.round(vw * s); cv.height = Math.round(TOP + MS + ch + bh); const c = cv.getContext('2d');
    c.fillStyle = '#fff'; c.fillRect(0, 0, cv.width, cv.height); head(c, s, cv.width, title); c.drawImage(sc, 0, y0, sc.width, ch, 0, TOP + MS, sc.width, ch);
    if (fits) mark(c, s, 0, TOP, vw, hc); else { mark(c, s, 0, TOP - 4 * s, vw, 0); c.save(); c.globalAlpha = 0.09; c.translate(vw * s / 2, TOP + MS + ch / 2); c.rotate(-0.32); c.font = `bold ${Math.max(28, vw / 17) * s}px Helvetica,Arial,sans-serif`; c.textAlign = 'center'; c.fillStyle = '#fff'; c.fillText('THE BEAR CANYON METHOD', 0, 0); c.restore(); }
    c.save(); c.translate(0, TOP + MS + ch); band(c, s, cv.width, true); c.restore();
    renderer.setPixelRatio(pr); size(); dirty = true;
    try { cv.toBlob(b => { if (b) save(b, fname('png')); }, 'image/png'); } catch (e) { alert('This picture could not be saved: the map imagery would not allow it.'); } }
  /* a video of the tour: the tour plays (full screen, as always) and every frame is drawn, with the legend, into the file */
  var REC = null;
  function recStart() { if (REC) return; if (TOUR) stopTour(); startTour(); const legOpen = !fsl.classList.contains('shut'); if (legOpen) fsb.onclick({ stopPropagation() {} }); const gl = renderer.domElement, vw = gl.clientWidth, h = gl.clientHeight, s = gl.width / vw, title = figTitle();
    const c0 = document.createElement('canvas').getContext('2d'), bh = band(c0, s, vw * s, false), TOP = 52 * s, cv = document.createElement('canvas');
    cv.width = Math.round(vw * s) & ~1; cv.height = Math.round(TOP + h * s + bh) & ~1;
    const bandCv = document.createElement('canvas'); bandCv.width = cv.width; bandCv.height = Math.ceil(bh); band(bandCv.getContext('2d'), s, cv.width, true);
    const types = ['video/mp4;codecs=avc1', 'video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'], mt = types.find(t => MediaRecorder.isTypeSupported(t)) || '';
    const st = cv.captureStream(30), mr = new MediaRecorder(st, mt ? { mimeType: mt, videoBitsPerSecond: 8e6 } : undefined), parts = [];
    mr.ondataavailable = e => { if (e.data && e.data.size) parts.push(e.data); };
    mr.onstop = () => { const ty = mr.mimeType || mt || 'video/webm'; save(new Blob(parts, { type: ty }), fname(/mp4/.test(ty) ? 'mp4' : 'webm')); };
    REC = { cv, c: cv.getContext('2d'), s, vw, h, TOP, bandCv, title, mr, legOpen, t0: performance.now() }; wrap.classList.add('recording'); mr.start(500); }
  function recFrame() { const R = REC; if (!TOUR) { REC = null; wrap.classList.remove('recording'); try { R.mr.stop(); } catch (e) {} if (R.legOpen && fsl.classList.contains('shut')) fsb.onclick({ stopPropagation() {} }); return; }
    const gl = renderer.domElement; if (gl.clientWidth !== R.vw || gl.clientHeight !== R.h) return; const c = R.c;
    c.fillStyle = '#fff'; c.fillRect(0, 0, R.cv.width, R.cv.height); head(c, R.s, R.cv.width, R.title); scene2d(c, R.s, 0, R.TOP, R.vw, R.h, true); c.drawImage(R.bandCv, 0, R.TOP + R.h * R.s); }
  let hMax = -1e9; for (let q = 0; q < hGrid.length; q++) if (hGrid[q] > hMax) hMax = hGrid[q];
  const corners = []; [-W / 2 - 16, W / 2].forEach(x => [BASE - 30, hMax + 14].forEach(y => [-H / 2, H / 2].forEach(z => corners.push(new THREE.Vector3(x, y, z)))));
  function home() { const tgt = new THREE.Vector3(0, (BASE + hMax) / 2 - 6, 8), dir = new THREE.Vector3(0, 290, 330).normalize(); let d = 440;
    for (let it = 0; it < 6; it++) { camera.position.copy(tgt).addScaledVector(dir, d); camera.lookAt(tgt); camera.updateMatrixWorld(); let m = 0;
      corners.forEach(c => { const q = c.clone().project(camera); m = Math.max(m, Math.abs(q.x), Math.abs(q.y)); }); d *= m / 0.99; }
    camera.position.copy(tgt).addScaledVector(dir, d); camera.lookAt(tgt); camera.updateMatrixWorld();
    // centre the block in the frame
    let y0 = 1, y1 = -1, x0 = 1, x1 = -1; corners.forEach(c => { const q = c.clone().project(camera); y0 = Math.min(y0, q.y); y1 = Math.max(y1, q.y); x0 = Math.min(x0, q.x); x1 = Math.max(x1, q.x); });
    const up = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion), rt = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion), th = Math.tan(camera.fov * Math.PI / 360) * d;
    const sh = up.multiplyScalar((y0 + y1) / 2 * th).add(rt.multiplyScalar((x0 + x1) / 2 * th * camera.aspect)); tgt.add(sh);
    camera.position.copy(tgt).addScaledVector(dir, d); controls.target.copy(tgt); controls.update(); dirty = true; }
  /* ---------- the guided tour of the ground (v208) ---------- */
  const cap = document.createElement('div'); cap.className = 'tourcap'; cap.setAttribute('aria-live', 'polite'); wrap.appendChild(cap);
  let TOUR = null;
  /* v246: what the tour is talking about glows: a white ring on the ground around the spot (an outline, so the colors
     inside stay visible), drawn over the land so a hill never hides it, and the notes the caption names light up */
  const spotM1 = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.95, depthTest: false, depthWrite: false }),
    spotM2 = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.3, depthTest: false, depthWrite: false }),
    spot = new THREE.Group(), sr1 = new THREE.Mesh(new THREE.TorusGeometry(16, 0.9, 8, 72), spotM1), sr2 = new THREE.Mesh(new THREE.TorusGeometry(16, 3.4, 8, 72), spotM2);
  [sr1, sr2].forEach(m => { m.rotation.x = -Math.PI / 2; m.renderOrder = 999; spot.add(m); }); spot.visible = false; scene.add(spot);
  function setSpot(r) { L.forEach(o => o.el.classList.remove('tfoc')); if (!r || !r.at) { spot.visible = false; dirty = true; return; }
    spot.position.set(X(r.at[0]), gH(r.at[0], r.at[1]) + 2, Z(r.at[1])); spot.visible = true;
    const nm = {}; (String((r.title || '') + ' ' + (r.cap || r.text || '')).match(/\b[NP]\d+\b/g) || []).forEach(k => { nm[k] = 1; });
    L.forEach(o => { if (/\bnl\b/.test(o.el.className) && nm[o.el.textContent.trim()]) o.el.classList.add('tfoc'); }); dirty = true; }
  function pulse(now) { if (!spot.visible) return; const w = Math.sin(now / 280); spot.scale.setScalar(1 + 0.07 * w); spotM2.opacity = 0.26 + 0.14 * w; }
  const ease = t => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  function homePose() { const p = camera.position.clone(), t = controls.target.clone(); home(); const hp = camera.position.clone(), ht = controls.target.clone(); camera.position.copy(p); controls.target.copy(t); camera.lookAt(t); return [hp, ht]; }
  /* v234: the first stop of each act opens with what the act means */
  function actOpen(i) { const r = TL[i]; if (i < NI || !r || r.grp == null || !D.actMean) return ''; const p = TL[i - 1]; return (i === NI || !p || p.grp !== r.grp) ? (D.actMean[r.grp] || '') : ''; }
  function capFor(i) { const r = TL[i], G = D.groups || [];
    cap.innerHTML = '<div class="ta"></div><div class="tm"></div><div class="tt"></div><div class="tx"></div><div class="tp"><i></i></div>'; const am = actOpen(i); cap.querySelector('.tm').textContent = am; cap.querySelector('.tm').style.display = am ? '' : 'none';
    cap.querySelector('.ta').textContent = r.act || G[r.grp] || ''; cap.querySelector('.tt').textContent = (i < NI ? '' : (i - NI + 1) + ' · ') + (r.title || ''); cap.querySelector('.tx').textContent = String(r.cap || r.text || '').replace(/\s*\(\s*(?:after\s+)?Vigneaux,?\s*2026\s*\)/g, '').replace(/\s+in Vigneaux \(2026\)/g, ''); }
  let autoFs = false;
  function stopTour() { if (!TOUR) return; TOUR = null; setSpot(null); wrap.classList.remove('touring'); controls.enabled = true; cap.style.display = 'none'; bPlay.textContent = 'Play the tour'; bPlay.dataset.st = 'play'; bPlay.title = ''; bEnd.style.display = bPrev.style.display = bNext.style.display = 'none';
    if (autoFs) { autoFs = false; if (wrap.classList.contains('fs')) bFs.onclick(); }
    RD.forEach(q => q.el.classList.remove('on')); if (D.onHL) D.onHL(null); moved = false; home(); dirty = true; }
  function pauseTour() { const T = TOUR; if (!T || T.paused != null) return; T.paused = (performance.now() - T.start) / 1000; controls.enabled = true; bPlay.textContent = 'Play'; bPlay.dataset.st = 'play'; dirty = true; }
  function resumeTour() { const T = TOUR; if (!T || T.paused == null) return; let l = T.legs[0]; for (const x of T.legs) if (T.paused >= x.t0) l = x;
    /* fly back from wherever the map was turned to, to the same stop, and carry on */
    l.a = [camera.position.clone(), controls.target.clone()]; T.start = performance.now() - l.t0 * 1000; T.paused = null; controls.enabled = false; bPlay.textContent = 'Pause'; bPlay.dataset.st = 'pause'; pinned = null; hideTip(); dirty = true; }
  function startTour() { if (TOUR) return TOUR.paused != null ? resumeTour() : pauseTour();
    if (!D.card && !wrap.classList.contains('fs')) { autoFs = true; bFs.onclick(); }
    const [hp, ht] = homePose(), dH = hp.distanceTo(ht), n = TL.length, SL = +window.gsmTourSlow || 1, fly = 1.2 * SL, legs = [];
    const hold = (r, i) => (Math.max(2.4, Math.min(6, String((r.title || '') + ' ' + (r.cap || r.text || '')).split(/\s+/).length / 3.3)) + Math.min(5, actOpen(i).split(/\s+/).filter(Boolean).length / 3.6)) * SL;
    let from = [camera.position.clone(), controls.target.clone()];
    TL.forEach((r, i) => { if (!r.at) { legs.push({ i, a: from, b: [hp.clone(), ht.clone()], fly, hold: hold(r, i) }); from = [hp.clone(), ht.clone()]; return; } const t = new THREE.Vector3(X(r.at[0]), gH(r.at[0], r.at[1]), Z(r.at[1])), az = -0.55 + 1.1 * (n > 1 ? i / (n - 1) : 0.5), po = 0.74, d = Math.max(controls.minDistance + 10, dH * 0.55);
      const p = t.clone().add(new THREE.Vector3(Math.sin(po) * Math.sin(az), Math.cos(po), Math.sin(po) * Math.cos(az)).multiplyScalar(d));
      const lk = t.clone().add(new THREE.Vector3(0, d * 0.08, 0)); legs.push({ i, a: from, b: [p, lk], fly, hold: hold(r, i) }); from = [p, lk]; });
    legs.push({ i: -1, a: from, b: [hp, ht], fly: 1.4 * SL, hold: 0 });
    let t0 = 0; legs.forEach(l => { l.t0 = t0; t0 += l.fly + l.hold; });
    wrap.classList.add('touring'); TOUR = { legs, start: performance.now(), total: t0, cur: -2, paused: null }; controls.enabled = false; cap.style.display = 'block'; bPlay.textContent = 'Pause'; bPlay.dataset.st = 'pause'; bPlay.title = 'Escape also ends the tour'; bEnd.style.display = bPrev.style.display = bNext.style.display = 'inline-block'; pinned = null; hideTip(); dirty = true; }
  /* v246: Back and Next jump to the stop before or after, and play on from there */
  function jumpTour(d) { const T = TOUR; if (!T) return; let k = T.legs.findIndex(l => l.i === T.cur); if (k < 0) k = 0; const j = Math.max(0, Math.min(T.legs.length - 1, k + d)); if (j === T.legs.length - 1 && d > 0 && k === T.legs.length - 2) { stopTour(); return; }
    const l = T.legs[j]; l.a = [camera.position.clone(), controls.target.clone()]; T.start = performance.now() - l.t0 * 1000; T.paused = null; T.cur = -2; controls.enabled = false; bPlay.textContent = 'Pause'; bPlay.dataset.st = 'pause'; pinned = null; hideTip(); dirty = true; }
  bPrev.onclick = ev => { ev.stopPropagation(); jumpTour(-1); }; bNext.onclick = ev => { ev.stopPropagation(); jumpTour(1); };
  function stepTour(now) { const T = TOUR; if (T.paused != null) { controls.update(); return; } const s = (now - T.start) / 1000; if (s >= T.total) { stopTour(); return; }
    let l = T.legs[0]; for (const x of T.legs) if (s >= x.t0) l = x;
    pulse(now); if (l.i !== T.cur) { T.cur = l.i; setSpot(l.i >= 0 ? TL[l.i] : null); if (l.i >= 0) { capFor(l.i); const ri = l.i - NI; RD.forEach((q, k) => q.el.classList.toggle('on', k === ri)); if (D.onHL) D.onHL(ri >= 0 ? ri : null); } else { cap.style.display = 'none'; RD.forEach(q => q.el.classList.remove('on')); if (D.onHL) D.onHL(null); } }
    const u = ease(Math.min(1, (s - l.t0) / l.fly));
    camera.position.lerpVectors(l.a[0], l.b[0], u); controls.target.lerpVectors(l.a[1], l.b[1], u); camera.lookAt(controls.target);
    const pi = cap.querySelector('.tp i'); if (pi) pi.style.width = (100 * s / T.total).toFixed(1) + '%'; dirty = true; }
  /* v259: walk a way, one leg at a time (Taking Action cards). Only where the way has been, the leg it is on, and
     the stop it is heading to are shown; a strip lists every stop in order and any stop can be tapped. */
  var WALK = null; const WG = new THREE.Group(); scene.add(WG);
  const legMat = new THREE.MeshStandardMaterial({ color: '#f2b400', roughness: 0.4, emissive: '#5a3c00', emissiveIntensity: 0.35 }), legEdge = new THREE.MeshBasicMaterial({ color: '#111111' }); onGround(legMat, 9); onGround(legEdge, 8); const legGhost = new THREE.MeshBasicMaterial({ color: '#f2b400', transparent: true, opacity: 0.5, depthTest: false, depthWrite: false, side: THREE.DoubleSide });
  const stopName = (sp, i, n) => { if (i === 0) return 'START'; if (i === n - 1) return 'GOAL'; let b = null, bd = 4.5; D.notes.forEach(q => { const d = Math.hypot(q.x - sp[0], q.y - sp[1]); if (d < bd) { bd = d; b = q; } }); return b ? { k: (D.np || 'N') + b.k, n: b } : { k: 'a turn', n: null }; };
  function walkData(k) { const w = WAYS[k]; if (!w || !w.stops || w.stops.length < 3) return null; const rp = w.rp, st = [], idx = []; let from = 0;
    const extra = {}; w.stops.forEach((sp, i) => { if (i && Math.hypot(sp[0] - w.stops[i - 1][0], sp[1] - w.stops[i - 1][1]) < 3 && i < w.stops.length - 1) { (extra[st.length - 1] = extra[st.length - 1] || []).push(sp); return; } let bk = -1, bd = 1e9;
      for (let q = from; q < rp.length; q++) { const d = Math.hypot(rp[q][0] - sp[0], rp[q][1] - sp[1]); if (d < 4.5) { bk = q; break; } if (d < bd) { bd = d; bk = q; } }
      if (i === w.stops.length - 1) bk = rp.length - 1; if (i === 0) bk = 0; from = bk; st.push(sp); idx.push(bk); });
    const names = st.map((sp, i) => { const a = stopName(sp, i, st.length); if (typeof a === 'string' || !extra[i]) return a; const ks = [a.k]; extra[i].forEach(e => { const z = stopName(e, 1, 3); if (typeof z !== 'string' && z.n && ks.indexOf(z.k) < 0) ks.push(z.k); }); return { k: ks.join(' + '), n: a.n, all: ks }; });
    /* v344 (Gregory, 29 Nov 2026: 48 steps is "far too labor intensive"): a long way is walked cluster by cluster. Its
       stops, in the way's own order, are cut where the way jumps furthest or the emotion changes, into at most 7
       clusters; each is one step, ringed on the map. A short way (9 stops or fewer) is walked stop by stop as before. */
    const inner = st.length - 2;
    if (inner > 9) {
      const K = Math.min(7, Math.max(3, Math.round(inner / 7))), em = i => (typeof names[i] === 'string' || !names[i].n) ? null : names[i].n.e;
      const gaps = []; for (let i = 1; i < inner; i++) gaps.push({ at: i, s: Math.hypot(st[i + 1][0] - st[i][0], st[i + 1][1] - st[i][1]) + (em(i) !== em(i + 1) ? 14 : 0) });
      const cuts = gaps.sort((p, q) => q.s - p.s).slice(0, K - 1).map(g => g.at).sort((p, q) => p - q), G = []; let s0 = 1;
      cuts.concat([inner]).forEach(c => { const g = []; for (let i = s0; i <= c; i++) g.push(i); g.length && G.push(g); s0 = c + 1; });
      const st2 = [st[0]], idx2 = [0], nm2 = [names[0]];
      G.forEach((g, gi) => { const cx = g.reduce((a, i) => a + st[i][0], 0) / g.length, cy = g.reduce((a, i) => a + st[i][1], 0) / g.length;
        const ids = [], E = {}; let rep = null, rd = 1e9;
        g.forEach(i => { const z = names[i]; if (typeof z === 'string' || !z.n) return; (z.all || [z.k]).forEach(x => { ids.indexOf(x) < 0 && ids.push(x); }); if (z.n.e != null) E[z.n.e] = (E[z.n.e] || 0) + (z.all ? z.all.length : 1); const d = Math.hypot(z.n.x - cx, z.n.y - cy); if (d < rd) { rd = d; rep = z.n; } });
        st2.push([cx, cy]); idx2.push(idx[g[g.length - 1]]); nm2.push({ k: 'Cluster ' + (gi + 1), n: rep, cl: { i: gi + 1, ids, E, pts: g.map(i => st[i]), cx, cy } }); });
      st2.push(st[st.length - 1]); idx2.push(idx[idx.length - 1]); nm2.push(names[names.length - 1]);
      return { k, w, st: st2, idx: idx2, names: nm2, ncl: G.length, nstops: inner };
    }
    return { k, w, st, idx, names }; }
  /* the clusters' rings on the ground while a long way is walked: the one being walked to in full, the others faint */
  const WCL = new THREE.Group(); scene.add(WCL); let WCLL = [];
  function clRings(Wk) { while (WCL.children.length) { const m = WCL.children.pop(); m.geometry.dispose(); } WCLL.forEach(o => { o.hid = true; o.el.style.display = 'none'; }); WCLL = [];
    Wk.names.forEach(z => { if (typeof z === 'string' || !z.cl) return; const c = z.cl, top = Object.keys(c.E).sort((p, q) => c.E[q] - c.E[p])[0], col = top != null ? `rgb(${D.emo[top][1].join(',')})` : '#555';
      const rx = Math.max(7, Math.min(60, Math.max(...c.pts.map(p => Math.abs(p[0] - c.cx))) + 6)), ry = Math.max(7, Math.min(45, Math.max(...c.pts.map(p => Math.abs(p[1] - c.cy))) + 6)), P = [];
      for (let q = 0; q < 72; q++) { const a = q / 72 * Math.PI * 2, x = Math.max(1, Math.min(W - 1, c.cx + Math.cos(a) * rx)), y = Math.max(1, Math.min(H - 1, c.cy + Math.sin(a) * ry)); P.push(new THREE.Vector3(X(x), gH(x, y), Z(y))); }
      const cur = new THREE.CatmullRomCurve3(P, true), mat = onGround(new THREE.MeshStandardMaterial({ color: new THREE.Color(col), roughness: 0.8, opacity: 1 }), 10), wm = onGround(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, opacity: 0.9 }), 9), ND = Math.max(14, Math.round(cur.getLength() / 7));
      for (let d = 0; d < ND; d++) { const t0 = d / ND, t1 = (d + 0.55) / ND; const e = new THREE.Mesh(ribbon(cur, 3.6, 3.4, 12, t0, t1), wm); e.renderOrder = 23; e.userData.cl = c.i; WCL.add(e); const r = new THREE.Mesh(ribbon(cur, 2.2, 3.6, 12, t0, t1), mat); r.renderOrder = 24; r.userData.cl = c.i; WCL.add(r); }
      const o = lab(String(c.i), 'wl', c.cx, Math.max(2, c.cy - ry), 4, 7, -13, -13); o.el.style.background = col; o.el.style.color = '#fff'; o.el.style.borderColor = '#fff'; o.cl = c.i; WCLL.push(o); }); }
  function clFocus(i) { WCL.children.forEach(m => { const on = m.userData.cl === i; m.material = m.material; m.visible = true; m.material.opacity = on ? 1 : 0.35; }); WCLL.forEach(o => { o.el.style.opacity = o.cl === i ? '1' : '0.45'; }); }
  const tube3 = (pts2, ri, r) => { const P = pts2.filter((p, q) => q % 2 === 0 || q === pts2.length - 1).map(p => new THREE.Vector3(X(p[0]), gH(p[0], p[1]) + 2 + ri * 0.4, Z(p[1]))); if (P.length < 2) return null; if (P.length === 2) P.splice(1, 0, P[0].clone().lerp(P[1], 0.5)); const c = new THREE.CatmullRomCurve3(P); return { c, g: ribbon(c, r * 2.4, r > 2.5 ? 1.6 : r > 1.5 ? 1.8 : 1.6) }; };
  function walkClear() { while (WG.children.length) { const m = WG.children.pop(); m.geometry.dispose(); if (m.material !== legMat && m.material !== legEdge && m.material !== legGhost) m.material.dispose(); } }
  /* v354 (Gregory, 1 Dec 2026): the browser's Back steps back through a walk, then ends it */
  let navI = 0;
  function navWalk(i) { const N = window.gsmNav; if (!N) return; const from = navI; navI = i; if (N.busy() || i === from) return; if (!from && i) N.push('walk', () => walkEnd(), { h: host }); else if (!i) N.dropLast(x => x.k === 'walk' && x.x && x.x.h === host); else if (i > from) N.push('walkstep', () => walkShow(from - 1), { h: host, f: from }); else N.dropWhile(x => x.k === 'walkstep' && x.x && x.x.h === host && x.x.f >= i); }
  /* F3 S2b (Gregory, 9 Dec 2026): the walk console. The card's map takes the whole screen in a fixed layout, sized to
     fit; one strip at the bottom holds the stops (START › Cluster 1 › … › GOAL), the stop's short story, and Back,
     Next, and Stop; the legend folds into a small button. The page writes each stop's story (D.onStop) and, past the
     GOAL, LOOKING AHEAD (D.onAhead); the notes of a stop wait behind "The notes here". */
  const noteOf = id => { const k = String(id).slice((D.np || 'N').length); return D.notes.find(q => String(q.k) === k) || null; };
  function stopInfo(Wk, i) { const z = Wk.names[i], n = Wk.st.length - 1, I = { i, n, k: Wk.k, goal: i === n, x: Wk.st[i] ? Wk.st[i][0] : null, y: Wk.st[i] ? Wk.st[i][1] : null, name: typeof z === 'string' ? z : z.k, ks: [], E: {}, cl: false };
    if (typeof z !== 'string') { const ids = z.cl ? z.cl.ids : z.n ? (z.all || [z.k]) : []; I.cl = !!z.cl;
      I.nt = []; ids.forEach(id => { const q = noteOf(id); if (!q) return; I.ks.push(+q.k); I.nt.push({ id: (D.np || 'N') + q.k, t: String(q.t || ''), e: q.e, emo: q.e != null && D.emo[q.e] ? D.emo[q.e][0].toLowerCase() : null, rgb: q.e != null && D.emo[q.e] ? 'rgb(' + D.emo[q.e][1].join(',') + ')' : null }); if (q.e != null) I.E[q.e] = (I.E[q.e] || 0) + 1; }); }
    return I; }
  const wnp = document.createElement('div'); wnp.className = 'wnp'; wrap.appendChild(wnp);
  const esc1 = t => String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  function notesFill(I) { wnp.innerHTML = '<div class="wnph">THE NOTES HERE</div>' + I.ks.map(k => { const q = D.notes.find(x => String(x.k) === String(k)); if (!q) return ''; return '<div class="wnr"><b>' + esc1((D.np || 'N') + q.k) + '</b>' + (q.e != null ? ' <span class="wne" style="background:rgb(' + D.emo[q.e][1].join(',') + ')"></span>' + D.emo[q.e][0].toLowerCase() : '') + ' · ' + esc1(String(q.t || '').replace(/\s+/g, ' ')) + '</div>'; }).join(''); }
  function chips(Wk, at, ahead, r) { const wk = cap.querySelector('.wk'), nm = Wk.names, lbl = z => typeof z === 'string' ? z : z.k;
    nm.forEach((z, q) => { if (q) { const s2 = document.createElement('i'); s2.textContent = '›'; wk.appendChild(s2); } const sp = document.createElement('span'); sp.textContent = lbl(z); sp.className = ahead ? 'dn' : q === at ? 'at' : q === at - 1 ? 'fr' : q < at ? 'dn' : ''; sp.title = q ? 'Go to stop ' + q : 'The start'; sp.onclick = ev => { ev.stopPropagation(); walkShow(q); }; wk.appendChild(sp); });
    if (D.onAhead) { const s2 = document.createElement('i'); s2.textContent = '›'; wk.appendChild(s2); const sp = document.createElement('span'); sp.textContent = 'LOOKING AHEAD'; sp.className = ahead ? (r && r.names && r.names.length > 1 ? 'dn' : 'at') : ''; sp.title = 'What the landscape may be disposed to do, if this pathway is followed to the end'; sp.onclick = ev => { ev.stopPropagation(); aheadShow(0); }; wk.appendChild(sp);
      /* v425: in LOOKING AHEAD, its named moments follow as chips of their own */
      if (ahead && r && r.names && r.names.length > 1) r.names.forEach((t, q) => { const s3 = document.createElement('i'); s3.textContent = '›'; wk.appendChild(s3); const m = document.createElement('span'); m.textContent = t; m.className = q === r.step ? 'at' : q < r.step ? 'dn' : ''; m.onclick = ev => { ev.stopPropagation(); aheadShow(q); }; wk.appendChild(m); }); } }
  function walkShow(i) { const Wk = WALK; if (!Wk) return; const n = Wk.st.length; i = Math.max(0, Math.min(n - 1, i)); Wk.i = i; Wk.ah = null; navWalk(i + 1); walkClear();
    /* v429 (Gregory, 10 Dec): the walk opens on START, the landscape as it is now, with no leg drawn yet */
    const ri = Wk.w.ri, a = Wk.idx[Math.max(0, i - 1)], b = Wk.idx[i];
    if (i && a > 0) { const t = tube3(Wk.w.rp.slice(0, a + 1), ri, 0.9); if (t) WG.add(new THREE.Mesh(t.g, onGround(new THREE.MeshStandardMaterial({ color: Wk.k === 'B' ? '#666666' : (RC[Wk.k] || '#111'), roughness: 0.8 }), 7))); }
    const t = i ? tube3(Wk.w.rp.slice(a, Math.max(a + 2, b + 1)), ri, 2.1) : null;
    if (t) { WG.add(new THREE.Mesh(t.g, legMat)); WG.add(new THREE.Mesh(t.g.clone(), legGhost)); const e = tube3(Wk.w.rp.slice(a, Math.max(a + 2, b + 1)), ri, 3.6); if (e) WG.add(new THREE.Mesh(e.g, legEdge));
      const ll = t.c.getLength(), ta = Math.max(0, 1 - 13 / ll);
      WG.add(new THREE.Mesh(ribbon(t.c, 11, 1.9, 16, ta, 1, true), legMat)); WG.add(new THREE.Mesh(ribbon(t.c, 14.5, 1.8, 16, Math.max(0, ta - 1.5 / ll), 1, true), legEdge)); }
    WG.children.forEach(m => { m.renderOrder = m.material === legMat ? 22 : m.material === legEdge ? 21 : m.material === legGhost ? 19 : 20; });
    const nm = Wk.names, to = nm[i], fr = nm[Math.max(0, i - 1)];
    setSpot({ at: Wk.st[i], title: (i ? [fr, to] : [to]).map(z => typeof z === 'string' ? '' : z.k).join(' ') });
    if (Wk.ncl) clFocus(to && to.cl ? to.cl.i : -1);
    const I = stopInfo(Wk, i); let R = null; if (D.onStop) { try { R = D.onStop(I); } catch (e) { R = null; } } else if (D.onWalk) { try { D.onWalk(i, n - 1); } catch (e) {} }
    stopFill(Wk, i, I, R); cap.scrollTop = 0;
    wPrev.disabled = i <= 0; wNext.textContent = i >= n - 1 ? (D.onAhead ? 'Look ahead ›' : 'Done') : 'Next ›'; sldSet(i); walkCap(); dirty = true; }
  /* v432 (kickoff 10 Dec): what the strip shows at a stop, used to show it and, as the walk opens, to measure it */
  function stopFill(Wk, i, I, R) { const n = Wk.st.length, to = Wk.names[i];
    capFrame(false); chips(Wk, i, false);
    cap.querySelector('.ta').textContent = 'PATHWAY ' + Wk.k + (i ? ' · STOP ' + i + ' OF ' + (n - 1) + ' · ' + (I.goal ? 'THE GOAL' : String(I.name).toUpperCase()) : ' · START · THE LANDSCAPE AS IT IS NOW');
    if (R) { cap.querySelector('.tx').innerHTML = R.story || ''; cap.querySelector('.wbk').innerHTML = (R.blocks || []).map(B => '<div class="wb1"><span class="wbl">' + esc1(B.lab) + '</span> ' + B.html + '</div>').join(''); }
    else { const tn = typeof to === 'string' ? null : to.n; cap.querySelector('.tx').textContent = to === 'GOAL' ? (D.goalText || 'The goal.') : tn ? String(tn.t || '').slice(0, 220) : ''; }
    wnp.classList.remove('on'); wNotes.classList.toggle('off', !I.ks.length || !!(R && R.said)); wNotes.textContent = 'The notes here'; notesFill(I); }
  /* LOOKING AHEAD: past the GOAL, Next runs the forecast if this pathway is followed to the end, in two or three named moments (v425); the landscape, the force bar, and the story follow the moment */
  function aheadShow(k) { const Wk = WALK; if (!Wk || !D.onAhead) return; let r = null; try { r = D.onAhead(k); } catch (e) { r = null; } if (!r) { walkEnd(); return; } Wk.ah = r; walkClear(); setSpot(null); if (Wk.ncl) clFocus(-1);
    const t = tube3(Wk.w.rp, Wk.w.ri, 1.2); if (t) { const m = new THREE.Mesh(t.g, onGround(new THREE.MeshStandardMaterial({ color: Wk.k === 'B' ? '#666666' : (RC[Wk.k] || '#111'), roughness: 0.8 }), 7)); m.renderOrder = 20; WG.add(m); }
    aheadFill(Wk, r); cap.scrollTop = 0; wPrev.disabled = false; wNext.textContent = r.max && r.step < r.max ? 'Next ›' : 'Done'; sldSet(Wk.st.length + (r.step || 0)); walkCap(); dirty = true; }
  function aheadFill(Wk, r) { capFrame(true); chips(Wk, -1, true, r);
    cap.querySelector('.ta').textContent = 'PATHWAY ' + Wk.k + ' · LOOKING AHEAD, IF THIS PATHWAY IS FOLLOWED TO THE END' + (r.label ? ' · ' + r.label : r.max ? ' · STEP ' + r.step + ' OF ' + r.max : '');
    cap.querySelector('.tx').innerHTML = r.story || ''; cap.querySelector('.wbk').innerHTML = r.side || '';
    wnp.classList.remove('on'); wNotes.classList.add('off'); }
  /* v432 (kickoff 10 Dec: "the map jumps"): the strip takes one height for the whole walk, the tallest any page of this
     pathway needs (START, each stop, each LOOKING AHEAD moment, read without painting), capped; a taller page scrolls
     inside the strip. So the map's frame is set once as the walk opens and holds through every stop and LOOKING AHEAD. */
  function capFix(Wk) { if (!D.card) return; cap.style.removeProperty('height'); cap.style.removeProperty('overflow-y'); let H = 0; const meas = () => { H = Math.max(H, cap.offsetHeight); };
    for (let i = 0; i < Wk.st.length; i++) { const I = stopInfo(Wk, i); let R = null; if (D.onStop) { try { R = D.onStop(I); } catch (e) { R = null; } } stopFill(Wk, i, I, R); meas(); }
    for (let k = 0; k < (Wk.na || 0); k++) { let r = null; try { r = D.onAhead(k, 'text'); } catch (e) { r = null; } if (r) { aheadFill(Wk, r); meas(); } }
    const lim = Math.max(160, Math.round(window.innerHeight * 0.45)); H = Math.min(lim, H || lim); Wk.capH = H;
    cap.style.setProperty('height', H + 'px', 'important'); cap.style.setProperty('overflow-y', 'auto', 'important'); }
  function capFree() { cap.style.removeProperty('height'); cap.style.removeProperty('overflow-y'); }
  /* the caption keeps off the leg it describes: top left, else bottom left, bottom right, top right */
  const wv = new THREE.Vector3();
  function walkCap() { const Wk = WALK; if (!Wk) return; if (wrap.classList.contains('capdock')) { cap.style.top = ''; if ((wrap.classList.contains('fs') || wrap.classList.contains('cfs')) && Math.abs(cap.offsetHeight + 16 - (wrap._capH || 0)) > 2) size(); return; } const cw = renderer.domElement.clientWidth, ch = renderer.domElement.clientHeight, pad = parseFloat(renderer.domElement.style.marginLeft) || 0, a = Wk.idx[Math.max(0, Wk.i - 1)], b = Wk.idx[Wk.i], P = [];
    for (let q = a; q <= b; q += Math.max(1, Math.floor((b - a) / 12))) P.push(Wk.w.rp[q]); P.push(Wk.w.rp[b]);
    const S = P.map(p => { wv.set(X(p[0]), gH(p[0], p[1]) + 2, Z(p[1])).project(camera); return [pad + (wv.x * 0.5 + 0.5) * cw, (-wv.y * 0.5 + 0.5) * ch]; });
    const w = cap.offsetWidth, h = cap.offsetHeight, W2 = wrap.clientWidth, H2 = wrap.clientHeight, m = 18;
    const C = [[pad + 12, 44], [pad + 12, H2 - h - 12], [W2 - w - 12, H2 - h - 12], [W2 - w - 12, 44]];
    let best = C[0], bn = 1e9; C.forEach(([x, y]) => { const n = S.filter(([sx, sy]) => sx > x - m && sx < x + w + m && sy > y - m && sy < y + h + m).length; if (n < bn) { bn = n; best = [x, y]; } });
    cap.style.left = Math.max(pad + 4, best[0]) + 'px'; cap.style.right = 'auto'; cap.style.top = Math.max(4, best[1]) + 'px'; }
  /* the console: the map alone on the screen, fixed (no page scrolling, no zoom), the legend folded, the strip at the bottom */
  let con = null;
  function conEnter() { if (!D.card || con) return; con = { fs: !wrap.classList.contains('fs'), leg: !fsl.classList.contains('shut'), z: controls.enableZoom, p: controls.enablePan };
    if (con.fs) { fillFsl(); wrap.classList.add('fs'); document.documentElement.style.overflow = 'hidden'; }
    wrap.classList.add('console'); fsl.classList.add('shut'); fsb.textContent = 'Legend'; controls.enableZoom = false; controls.enablePan = false; moved = false; size(); }
  function conExit() { if (!con) return; const c = con; con = null; wrap.classList.remove('console'); controls.enableZoom = c.z; controls.enablePan = c.p; wnp.classList.remove('on');
    if (c.leg) { fsl.classList.remove('shut'); fsb.textContent = 'Hide legend'; }
    if (c.fs) { wrap.classList.remove('fs'); document.documentElement.style.overflow = ''; bFs.textContent = 'Full screen'; } moved = false; size(); }
  function walkStart(k) { if (TOUR) stopTour(); k = k || selWay || 'A'; const W0 = walkData(k); if (!W0) return;
    if (D.onWalkStart) { try { D.onWalkStart(k, W0.names.map((z, i) => i ? stopInfo(W0, i) : null)); } catch (e) {} }
    const Wk = walkData(k) || W0; WALK = Wk; wrap.classList.add('walking'); pinned = null; hideTip(); conEnter();
    Object.keys(WAYS).forEach(q => { const w = WAYS[q]; w.mat.opacity = q === Wk.k ? 0.22 : 0.06; if (w.edge) w.edge.material.opacity = q === Wk.k ? 0.15 : 0.05; if (w.shell) w.shell.opacity = 0.05; (w.nums || []).forEach(o => { o.hid = true; }); w.badges.forEach(b => { b.el.style.opacity = 0.2; }); });
    if (Wk.ncl) clRings(Wk); let na = 0; if (D.onAhead) { try { const r0 = D.onAhead(0, true); na = r0 ? (r0.names && r0.names.length ? r0.names.length : 1) : 0; } catch (e) { na = 0; } } Wk.na = na; sld.min = 0; sld.max = String(Wk.st.length - 1 + na); capFix(Wk); size(); walkShow(0); }
  controls.addEventListener('end', () => { if (WALK) walkCap(); });
  function walkEnd() { if (!WALK) return; playSet(false); WALK = null; navWalk(0); walkClear(); while (WCL.children.length) { const m = WCL.children.pop(); m.geometry.dispose(); } WCLL.forEach(o => { o.hid = true; o.el.style.display = 'none'; }); WCLL = []; setSpot(null); wrap.classList.remove('walking'); cap.style.display = 'none'; capFree(); cap.innerHTML = ''; cap.style.top = ''; cap.style.right = ''; showWays(); walkBtn(); if (D.onWalk) try { D.onWalk(null); } catch (e) {}
    conExit(); dirty = true; }
  const wbar = document.createElement('div'); wbar.className = 'walkbar'; const wPlay = document.createElement('button'), wPrev = document.createElement('button'), wNext = document.createElement('button'), wEnd = document.createElement('button'), wNotes = document.createElement('button');
  wPlay.className = 'bt wpl'; wPrev.className = 'bt'; wEnd.className = 'bt wend'; wNext.className = 'bt wnx'; wNotes.className = 'bt wnts'; wPrev.textContent = '‹ Back'; wNext.textContent = 'Next ›'; wEnd.textContent = '✕'; wEnd.title = 'End the walk (Esc)'; wEnd.setAttribute('aria-label', 'End the walk'); wNotes.textContent = 'The notes here'; [wPrev, wNext, wEnd, wNotes].forEach(b2 => { b2.type = 'button'; wbar.appendChild(b2); }); wPlay.type = 'button';
  /* v428 (Gregory, 9 Dec 20:30: "a slider bar ... total control from the user's end"): one slider runs the whole walk,
     every stop and then each moment of LOOKING AHEAD; drag it, click it, or use the arrow keys. Play, Back, and Next
     are gone from the strip (the arrow keys still step). The strip is kept, not rebuilt, so a drag is never cut off. */
  const sld = document.createElement('input'); sld.type = 'range'; sld.className = 'wsld'; sld.step = '1'; sld.min = '0'; sld.max = '2'; sld.value = '0'; sld.setAttribute('aria-label', 'Move along the pathway');
  wbar.insertBefore(sld, wPrev); let sldRaf = 0, sldBusy = false;
  function sldSet(v) { sldBusy = true; sld.value = String(v); const p = (v - +sld.min) / Math.max(1, +sld.max - +sld.min); sld.style.setProperty('--p', (100 * p).toFixed(1) + '%'); sldBusy = false; }
  function sldGo() { sldRaf = 0; const W = WALK; if (!W) return; const v = +sld.value, n = W.st.length; if (v <= n - 1) { if (W.ah || W.i !== v) walkShow(v); } else { const q = v - n; if (!W.ah || W.ah.step !== q) aheadShow(q); } }
  sld.addEventListener('input', ev => { ev.stopPropagation(); if (sldBusy) return; sld.style.setProperty('--p', (100 * (+sld.value - +sld.min) / Math.max(1, +sld.max - +sld.min)).toFixed(1) + '%'); if (!sldRaf) sldRaf = requestAnimationFrame(sldGo); });
  ['pointerdown', 'click', 'keydown'].forEach(t => sld.addEventListener(t, ev => ev.stopPropagation()));
  function capFrame(ah) { if (wbar.parentNode !== cap || !cap.querySelector(':scope > .wrow')) { cap.innerHTML = '<div class="wk"></div><div class="ta"></div><div class="wrow"><div class="tx"></div><div class="wbk"></div></div>'; cap.appendChild(wbar); }
    cap.querySelector('.wk').innerHTML = ''; cap.querySelector('.ta').textContent = ''; cap.querySelector('.tx').innerHTML = ''; cap.querySelector('.wbk').innerHTML = ''; cap.querySelectorAll('.tx, .wbk').forEach(e => e.classList.toggle('wah', ah)); }
  /* v425 (kickoff 10 Dec): Play runs the walk on its own, stop by stop and on through LOOKING AHEAD, giving each page
     time to be read; Pause holds it; Back and Next still step, and it plays on from there; it ends on the last page */
  let playing = false, playT = null;
  const wPb = document.createElement('div'); wPb.className = 'wplb'; wPb.innerHTML = '<i></i>';
  function playBar(ms) { const i = wPb.firstChild; i.style.transition = 'none'; i.style.width = '0%'; if (!ms) { wPb.style.display = 'none'; return; } if (wPb.parentNode !== cap) cap.appendChild(wPb); wPb.style.display = 'block'; void i.offsetWidth; i.style.transition = 'width ' + ms + 'ms linear'; i.style.width = '100%'; }
  function playSet(on) { playing = !!on; clearTimeout(playT); playT = null; playBar(0); wPlay.textContent = playing ? '❚❚ Pause' : '▶ Play'; wPlay.title = playing ? 'Pause the walk' : 'Play the walk on its own'; wrap.classList.toggle('wplaying', playing); }
  function playOn() { clearTimeout(playT); playT = null; if (!playing || !WALK) return; const W = WALK; if (W.ah && !(W.ah.max && W.ah.step < W.ah.max)) { playSet(false); return; }
    /* v426 (Gregory, 9 Dec 19:32: "the play button doesn't seem to do anything"): the wait was up to 22 seconds with no
       sign it was running. Now a bar fills along the top of the strip while it waits, and the wait is shorter. */
    const tx = cap.querySelector('.tx'), L = tx ? tx.textContent.length : 300, ms = Math.min(14000, 5000 + L * 12); playBar(ms); playT = setTimeout(() => { if (playing && WALK === W) wNext.onclick({ stopPropagation() {} }); }, ms); }
  wPlay.onclick = ev => { ev.stopPropagation(); if (!WALK) return; playSet(!playing); if (playing) playOn(); };
  playSet(false);
  wPrev.onclick = ev => { ev.stopPropagation(); const W = WALK; if (!W) return; if (W.ah) { if (W.ah.max && W.ah.step > W.ah.min) aheadShow(W.ah.step - 1); else walkShow(W.st.length - 1); } else walkShow(W.i - 1); };
  wNext.onclick = ev => { ev.stopPropagation(); const W = WALK; if (!W) return; if (W.ah) { if (W.ah.max && W.ah.step < W.ah.max) aheadShow(W.ah.step + 1); else walkEnd(); } else if (W.i >= W.st.length - 1) { if (D.onAhead) aheadShow(0); else walkEnd(); } else walkShow(W.i + 1); };
  wEnd.onclick = ev => { ev.stopPropagation(); walkEnd(); };
  wNotes.onclick = ev => { ev.stopPropagation(); const on = wnp.classList.toggle('on'); wNotes.textContent = on ? 'Hide the notes' : 'The notes here'; };
  /* the one way in, advertised on the map: "See the dynamics of change in action" */
  const wad = document.createElement('div'); wad.className = 'wad'; wad.innerHTML = '<span class="wadt">See the dynamics of change in action</span>'; wrap.appendChild(wad);
  const bWalk = document.createElement('button'); bWalk.type = 'button'; bWalk.className = 'bt wgo'; bWalk.style.position = 'static'; bWalk.textContent = 'Walk through it and look ahead'; wad.appendChild(bWalk);
  function walkBtn() { const k = selWay || 'A', d = WAYS[k] && WAYS[k].stops && WAYS[k].stops.length >= 3; wad.style.display = D.card && d ? '' : 'none'; bWalk.title = 'Pathway ' + k + ', stop by stop, then what the landscape may be disposed to do if it is followed to the end'; }
  bWalk.onclick = ev => { ev.stopPropagation(); WALK ? walkEnd() : walkStart(); };
  document.addEventListener('keydown', e => { if (!WALK || !host.isConnected) return; if (e.target === sld) return; if (e.key === 'ArrowRight') { e.preventDefault(); wNext.onclick(e); } else if (e.key === 'ArrowLeft') { e.preventDefault(); wPrev.onclick(e); } else if (e.key === 'Escape') walkEnd(); });
  walkBtn();
  bPlay.onclick = ev => { ev.stopPropagation(); startTour(); }; bEnd.onclick = ev => { ev.stopPropagation(); stopTour(); };
  wrap.addEventListener('pointerdown', e => { if (TOUR && !(e.target.closest && e.target.closest('.bt,.grfs'))) pauseTour(); });
  bReset.onclick = () => { if (TOUR) stopTour(); moved = false; home(); };
  bFs.onclick = () => { const on = !wrap.classList.contains('fs'); if (on) fillFsl(); moved = false; wrap.classList.toggle('fs', on); if (D.onFs) D.onFs(on, wrap); bFs.textContent = on ? 'Close full screen' : 'Full screen'; document.documentElement.style.overflow = on ? 'hidden' : ''; size(); };
  const onKey = e => { if (e.key !== 'Escape') return; if (TOUR) stopTour(); else if (wrap.classList.contains('fs')) bFs.onclick(); const on = wrap.classList.contains('fs'); if ((bFs.textContent === 'Close full screen') !== on) { bFs.textContent = on ? 'Close full screen' : 'Full screen'; if (!on) document.documentElement.style.overflow = ''; moved = false; size(); } }; document.addEventListener('keydown', onKey);

  /* ---------- sizing, labels, loop ---------- */
  let dirty = true, alive = true, lastW = 0, lastCfs = false;
  function size() { const fs = wrap.classList.contains('fs'), w = fs ? window.innerWidth : wrap.clientWidth; if (!w) return; const cfs = D.card && host.closest('.gtfs-on'), cdk = (fs || cfs) && wrap.classList.contains('capdock'), h = fs ? window.innerHeight : cfs ? Math.round(Math.max(cdk ? 520 : 420, window.innerHeight * (cdk ? 1 : 0.78) - (cdk ? 72 : 0))) : Math.round(Math.max(w < 480 && !D.card ? 240 : 300, Math.min(D.card ? 520 : 620, w * (D.card ? 0.62 : 0.56))));
    /* a strategy card in full screen gets the same legend drawer and name as the full-screen Pattern Synthesis map */
    wrap.classList.toggle('cfs', !!cfs); if (cfs) fillFsl(); leg.style.display = foot.style.display = cfs ? 'none' : '';
    const pad = (fs || cfs) && !fsl.classList.contains('shut') ? Math.min(340, Math.round(w * 0.86)) : 0, vw = Math.max(200, w - pad);
    /* v353 (Gregory, 1 Dec 2026: "overlapping walk through text"): in full screen the walk or tour caption is docked under the map, not laid over it */
    if (typeof cap !== 'undefined') cap.style.right = cdk ? '12px' : cap.style.right; const capH = cdk && typeof cap !== 'undefined' ? cap.offsetHeight + 16 : 0, hc = Math.max(240, h - capH - (capH ? renderer.domElement.offsetTop || 0 : 0)); wrap._capH = capH;
    wrap.style.height = fs ? '' : h + 'px'; renderer.setSize(vw, hc); renderer.domElement.style.marginLeft = pad + 'px'; lbs.style.left = pad + 'px'; attr.style.left = pad + 6 + 'px'; if (typeof cap !== 'undefined') cap.style.left = pad + 12 + 'px'; if (typeof tbar !== 'undefined') { tbar.style.left = pad + vw / 2 + 'px'; tbar.style.bottom = capH ? capH + 14 + 'px' : ''; } const fl = wrap.querySelector('.fslay'); if (fl) { fl.style.left = pad + 12 + 'px'; fl.style.maxWidth = Math.max(220, vw * 0.62) + 'px'; } camera.aspect = vw / hc;
    // keep the whole block in frame
    camera.fov = 30; camera.updateProjectionMatrix(); lastW = w; if (typeof home === 'function' && !moved) home(); dirty = true; }
  const ro = window.ResizeObserver ? new ResizeObserver(size) : null; if (ro) ro.observe(wrap); window.addEventListener('resize', size);
  let moved = false; controls.addEventListener('start', () => { moved = true; }); controls.addEventListener('change', () => { dirty = true; if (!pinned) tip.style.display = 'none'; });
  const v = new THREE.Vector3();
  /* v258: labels look for free ground around their own pin, and a moved label gets a leader line back to it */
  const hv = new THREE.Vector3(), hv2 = new THREE.Vector3();
  function place() { const w = renderer.domElement.clientWidth, h = renderer.domElement.clientHeight, boxes = [], heads = [];
    const up = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion);
    L.forEach(o => { if (!o.head || o.hid || o.off) return; hv.copy(o.head).project(camera); if (hv.z > 1) return; hv2.copy(o.head).addScaledVector(up, 2.8).project(camera);
      const r = 1.5 * Math.max(3, Math.hypot((hv2.x - hv.x) * 0.5 * w, (hv2.y - hv.y) * 0.5 * h)); heads.push({ o, x: (hv.x * 0.5 + 0.5) * w, y: (-hv.y * 0.5 + 0.5) * h, r }); });
    const rings = []; RINGP.forEach(q => { hv.copy(q).project(camera); if (hv.z <= 1) rings.push([(hv.x * 0.5 + 0.5) * w, (-hv.y * 0.5 + 0.5) * h]); });
    const hitR = (o, x, y, bw, bh) => { if (o.el.textContent === 'GOAL') return 0; let n = 0; for (const r of rings) if (r[0] > x - 3 && r[0] < x + bw + 3 && r[1] > y - 3 && r[1] < y + bh + 3) n += 30; return n; };
    const hitB = (x, y, bw, bh) => { let n = 0; for (const b of boxes) if (x < b[0] + b[2] && x + bw > b[0] && y < b[1] + b[3] && y + bh > b[1]) n += Math.min(x + bw, b[0] + b[2]) - Math.max(x, b[0]) + 1; return n; };
    const hitH = (o, x, y, bw, bh) => { let n = 0; if (!o.isN) return 0; for (const q of heads) { if (q.o === o) continue; const cx = Math.max(x, Math.min(q.x, x + bw)), cy = Math.max(y, Math.min(q.y, y + bh)); if ((cx - q.x) ** 2 + (cy - q.y) ** 2 < (q.r + 1) ** 2) n += 40 + q.r; } return n; };
    L.map(o => { v.copy(o.v).project(camera); o.sx = (v.x * 0.5 + 0.5) * w; o.sy = (-v.y * 0.5 + 0.5) * h; return { o, x: o.sx + (o.rt && w < 560 ? -(o.el.offsetWidth || 0) - 6 : o.ax) - (o.cen ? (o.el.offsetWidth || 0) / 2 : 0), y: o.sy + o.ay, off: v.z > 1 }; })
     .sort((a, b) => b.o.pri - a.o.pri || a.o.sy - b.o.sy)
     .forEach(p => { const o = p.o, sd = /\bside\b/.test(o.el.className); if (o.hid || p.off || (!sd && (p.x < -24 || p.x > w + 24 || p.y < -24 || p.y > h + 24))) { o.el.style.display = 'none'; if (o.ld) o.ld.style.display = 'none'; return; } o.el.style.display = '';
       const bw = o.el.offsetWidth || 30, bh = o.el.offsetHeight || 16; let x = p.x, y = p.y;
       /* the side and axis words keep their places; everything else may move off a crowded spot */
       if (!/\bside\b/.test(o.el.className) && (hitB(x, y, bw, bh) || hitH(o, x, y, bw, bh) || hitR(o, x, y, bw, bh))) {
         const ax = o.sx, ay = o.sy, g = 4, C = [];
         [0, 1, 2, 3].forEach(k => { const d = k * (bh + 2);
           C.push([p.x, p.y - d - (k ? 0 : 0)], [ax + g + d, ay - bh / 2], [ax - g - bw - d, ay - bh / 2], [ax - bw / 2, ay - g - bh - d], [ax - bw / 2, ay + g + d], [ax + g + d * 0.7, ay - g - bh - d * 0.7], [ax - g - bw - d * 0.7, ay - g - bh - d * 0.7], [ax + g + d * 0.7, ay + g + d * 0.7], [ax - g - bw - d * 0.7, ay + g + d * 0.7]); });
         let best = null, bs = 1e9;
         for (let i = 0; i < C.length; i++) { const [cx, cy] = C[i]; if (cx < 2 || cx + bw > w - 2 || cy < 2 || cy + bh > h - 2) continue; const sc = hitB(cx, cy, bw, bh) * 20 + hitH(o, cx, cy, bw, bh) * 20 + hitR(o, cx, cy, bw, bh) * 20 + i; if (sc < bs) { bs = sc; best = C[i]; } if (sc === i) break; }
         if (best) { x = best[0]; y = best[1]; } }
       if (o.isN) { const dd = camera.position.distanceTo(o.v), d0 = camera.position.distanceTo(controls.target), fz = Math.max(0, Math.min(1, (dd - d0 * 0.95) / (d0 * 0.4))), fo = (1 - 0.35 * fz).toFixed(2); o.el.style.filter = fo === '1.00' ? '' : 'opacity(' + fo + ')'; }
       x = Math.max(2, Math.min(w - bw - 2, x)); if (sd) { const cb = 0; y = Math.max(2, Math.min(h - bh - 2 - cb, y)); } if (sd && w < 560) boxes.push([x - 8, y - 6, bw + 16, bh + 12]); else boxes.push([x, y, bw, bh]); o.el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
       /* a leader line when the label has left its pin */
       const ex = Math.max(x, Math.min(o.sx, x + bw)), ey = Math.max(y, Math.min(o.sy, y + bh)), dl = Math.hypot(ex - o.sx, ey - o.sy), far = Math.hypot(x - p.x, y - p.y) > 3;
       if (far && dl > 7 && !sd) { if (!o.ld) { o.ld = document.createElement('div'); o.ld.className = 'ldr'; lbs.insertBefore(o.ld, lbs.firstChild); }
         const r0 = 3.5, L0 = dl - r0; o.ld.style.display = 'block'; o.ld.style.width = L0.toFixed(1) + 'px'; const an = Math.atan2(ey - o.sy, ex - o.sx); o.ld.style.transform = `translate(${(o.sx + Math.cos(an) * r0).toFixed(1)}px,${(o.sy + Math.sin(an) * r0).toFixed(1)}px) rotate(${an.toFixed(3)}rad)`; o.ld.style.opacity = o.el.style.opacity || ''; }
       else if (o.ld) o.ld.style.display = 'none'; }); }
  let OWN = null, AN = null, PNT = null; const curE = {}; D.notes.forEach(n => { curE[n.k] = n.e; }); const GLOW = [];
  function loop() { if (!alive) return; if (!host.isConnected) { dispose(); return; } if (TOUR) stepTour(performance.now()); else controls.update(); if (AN) animStep(performance.now()); if (PNT) paintTick(performance.now()); if (GLOW.fade) GLOW.fade(performance.now());
    if (!!(D.card && host.closest('.gtfs-on')) !== lastCfs) dirty = true;
    { const sh = cap.style.display === 'block' || wrap.classList.contains('walking'); if (sh !== wrap.classList.contains('capdock')) { wrap.classList.toggle('capdock', sh); cap.style.top = cap.style.right = ''; size(); if (sh) size(); dirty = true; }
      if (sh && (wrap.classList.contains('fs') || wrap.classList.contains('cfs')) && Math.abs(cap.offsetHeight + 16 - (wrap._capH || 0)) > 2) { size(); dirty = true; }
      if (sh) { const at = cap.querySelector('.wk .at'), wk = cap.querySelector('.wk'); if (at && wk && wk._at !== at) { wk._at = at; wk.scrollLeft = Math.max(0, at.offsetLeft - wk.clientWidth / 2); } } }
    if (dirty && wrap.clientWidth) { RD.forEach(o => o.rim && o.rim.quaternion.copy(camera.quaternion)); if ((wrap.clientWidth !== lastW || !!(D.card && host.closest('.gtfs-on')) !== lastCfs) && !wrap.classList.contains('fs')) { lastCfs = !!(D.card && host.closest('.gtfs-on')); size(); } draw(); place(); dirty = false; } if (REC) recFrame(); requestAnimationFrame(loop); }
  function dispose() { if (!alive) return; alive = false; if (ro) ro.disconnect(); window.removeEventListener('resize', size); document.removeEventListener('keydown', onKey); document.removeEventListener('click', offClick, true); renderer.dispose(); try { renderer.forceContextLoss(); } catch (e) {} }
  size(); home(); loop(); placeGround();
  /* v340: tap a color in WHAT THIS LANDSCAPE IS DOING: its ground stays lit, the rest dims */
  let HLM = null;
  function emo(k) { if (HLM) { scene.remove(HLM); HLM.material.alphaMap.dispose(); HLM.material.dispose(); HLM = null; } dirty = true; if (k == null || k < 0 || k >= K) return;
    const cv = document.createElement('canvas'); cv.width = EF.w; cv.height = EF.h; const c2 = cv.getContext('2d'), im = c2.createImageData(EF.w, EF.h);
    for (let j = 0; j < EF.h; j++) for (let i = 0; i < EF.w; i++) { const o = (j * EF.w + i) * (K + 3), w = sstep(0.2, 0.5, EF.a[o + k]) * sstep(0.1, 0.4, EF.a[o + K]) + (k === IND ? EF.a[o + K + 2] : 0), q = (j * EF.w + i) * 4;
      im.data[q] = im.data[q + 1] = im.data[q + 2] = Math.round(255 * (1 - Math.min(1, w))); im.data[q + 3] = 255; }
    c2.putImageData(im, 0, 0); const tx = new THREE.CanvasTexture(cv);
    const m = new THREE.MeshBasicMaterial({ color: 0x0d0d0d, transparent: true, opacity: 0.62, alphaMap: tx, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 });
    HLM = new THREE.Mesh(geo, m); HLM.renderOrder = 1; scene.add(HLM); }
  /* F3 S2a (v422, his yes 8 Dec 19:00): repaint the ground in place. D2 is the same map with other emotions on its
     notes (same notes, same places, same ways). Heights, emotion color, rock faces, and the painted ground are rebuilt;
     everything standing on the ground (ways, flags, trees, labels, the walk's leg) moves up or down with it. The camera,
     the walk, and the tour carry on. Line maps only; a place's ground is the real land, so it is left. */
  const gAt = (A, x, y) => { const fx = Math.max(0, Math.min(MX - 1.001, x / W * (MX - 1))), fy = Math.max(0, Math.min(MY - 1.001, y / H * (MY - 1))), i = fx | 0, j = fy | 0, u = fx - i, v = fy - j;
    const g = (a, b) => A[b * MX + a]; return g(i, j) * (1 - u) * (1 - v) + g(i + 1, j) * u * (1 - v) + g(i, j + 1) * (1 - u) * v + g(i + 1, j + 1) * u * v; };
  /* v423: the change shows. The ground eases to its new shape over about 0.7 s (everything on it moves with it), and a
     thin ring in the new emotion's color marks each note whose emotion moved, then fades in about 2.5 s. */
  function animStep(now) { const A = AN; if (!A) return; const e = A.dur ? ease(Math.min(1, (now - A.t0) / A.dur)) : 1, de = e - A.f; A.f = e;
    for (let q = 0; q < MX * MY; q++) pos.setY(q, A.old[q] + (hGrid[q] - A.old[q]) * e); pos.needsUpdate = true; geo.computeVertexNormals();
    A.ops.forEach(o => o(de)); dirty = true;
    if (e >= 1) { AN = null; geo.computeBoundingSphere(); geo.computeBoundingBox(); A.walls.forEach(o => { o.geometry.dispose(); o.geometry = wallStrip(o.userData.wall); }); A.done(); } }
  /* v423 (his idea, 8 Dec 21:04): where the ground changed is lit, with a thin white line around it, and the rest of the
     landscape dims; it holds a moment, then fades. Drawn over the ground itself, so it follows the ground as it moves. */
  function glowFor(chg) { GLOW.splice(0).forEach(m => { scene.remove(m); m.material.alphaMap.dispose(); m.material.dispose(); });
    if (!chg) return; const MW = 240, MH = Math.max(2, Math.round(MW * H / W)), A = new Float32Array(MW * MH);
    for (let j = 0; j < MH; j++) for (let i = 0; i < MW; i++) A[j * MW + i] = chg(i / (MW - 1) * W, j / (MH - 1) * H);
    const B = new Float32Array(A.length); for (let j = 0; j < MH; j++) for (let i = 0; i < MW; i++) { let t = 0, n = 0; for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) { const x = i + a, y = j + b; if (x >= 0 && y >= 0 && x < MW && y < MH) { t += A[y * MW + x]; n++; } } B[j * MW + i] = t / n; }
    let any = false; const mk = f => { const cv = document.createElement('canvas'); cv.width = MW; cv.height = MH; const c = cv.getContext('2d'), im = c.createImageData(MW, MH);
      for (let q = 0; q < B.length; q++) { const v = Math.round(255 * Math.max(0, Math.min(1, f(B[q])))); im.data[4 * q] = im.data[4 * q + 1] = im.data[4 * q + 2] = v; im.data[4 * q + 3] = 255; if (B[q] > 0.5) any = true; }
      c.putImageData(im, 0, 0); return new THREE.CanvasTexture(cv); };
    const dim = mk(m => 1 - sstep(0.3, 0.55, m)), line = mk(m => 1 - Math.min(1, Math.abs(m - 0.45) / 0.07));
    if (!any) { dim.dispose(); line.dispose(); return; }
    const mat = (col, al, o) => new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0, alphaMap: al, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -o, polygonOffsetUnits: -o * 2 });
    const md = new THREE.Mesh(geo, mat(0x0d0d0d, dim, 3)), ml = new THREE.Mesh(geo, mat(0xffffff, line, 4)); md.renderOrder = 2; ml.renderOrder = 3; scene.add(md); scene.add(ml); GLOW.push(md, ml);
    const t0 = performance.now(); GLOW.fade = now => { const t = (now - t0) / 1000, k = t < 0.35 ? t / 0.35 : t < 2.2 ? 1 : Math.max(0, 1 - (t - 2.2) / 1.2); md.material.opacity = 0.5 * k; ml.material.opacity = 0.95 * k; dirty = true;
      if (k <= 0 && t > 1) { GLOW.fade = null; GLOW.splice(0).forEach(m => { scene.remove(m); m.material.alphaMap.dispose(); m.material.dispose(); }); } }; }
  function regrind(G, D2, quick) {
    if (AN) { AN.dur = 0; animStep(performance.now()); } const old = hGrid;
    const prev = hGrid, prevE = EF.a; hGrid = G.hGrid; if (G.EF && G.EF.a.length === EF.a.length) EF.a = G.EF.a;
    const dAt = (x, y) => gAt(hGrid, x + W / 2, y + H / 2) - gAt(prev, x + W / 2, y + H / 2), done = new Set(), m4 = new THREE.Matrix4(), ops = [], walls = [];
    scene.traverse(o => { if (!(o.isMesh || o.isLine || o.isPoints) || o.userData.fix || o.geometry === geo) return;
      if (o.userData.wall) { walls.push(o); return; }
      if (o.isInstancedMesh) { const dv = []; for (let k = 0; k < o.count; k++) { o.getMatrixAt(k, m4); dv.push(dAt(m4.elements[12], m4.elements[14])); }
        ops.push(de => { for (let k = 0; k < o.count; k++) { o.getMatrixAt(k, m4); m4.elements[13] += dv[k] * de; o.setMatrixAt(k, m4); } o.instanceMatrix.needsUpdate = true; }); return; }
      const P = o.position, wide = o.geometry && o.geometry.attributes.position && P.lengthSq() < 1e-9 && o.parent && o.parent.position.lengthSq() < 1e-9;
      if (wide) { if (done.has(o.geometry)) return; done.add(o.geometry); const a = o.geometry.attributes.position, dv = new Float32Array(a.count); let any = false;
        for (let k = 0; k < a.count; k++) { dv[k] = dAt(a.getX(k), a.getZ(k)); if (Math.abs(dv[k]) > 1e-4) any = true; }
        if (any) ops.push(de => { for (let k = 0; k < a.count; k++) a.setY(k, a.getY(k) + dv[k] * de); a.needsUpdate = true; o.geometry.computeBoundingSphere(); }); return; }
      const d = dAt(P.x, P.z); if (Math.abs(d) > 1e-4) ops.push(de => { P.y += d * de; }); });
    L.forEach(o => { if (o.el.classList.contains('side')) return; const d = dAt(o.v.x, o.v.z); if (Math.abs(d) > 1e-4) ops.push(de => { o.v.y += d * de; }); });
    const moved = []; (D2.notes || []).forEach(n => { if (n.e != null && curE[n.k] !== n.e) moved.push(n); curE[n.k] = n.e; });
    AN = { t0: performance.now(), dur: 700, f: 0, old, ops, walls, done: () => glowFor(quick || !moved.length ? null : (x, y) => { const EK = K + 3, o = (Math.round(y / H * (EF.h - 1)) * EF.w + Math.round(x / W * (EF.w - 1))) * EK; let e = 0; if (prevE !== EF.a) for (let k = 0; k < K; k++) e = Math.max(e, Math.abs(EF.a[o + k] - prevE[o + k])); return Math.min(1, Math.abs(gAt(hGrid, x, y) - gAt(prev, x, y)) / 1.5 + e * 4); }) }; dirty = true;
    /* the painting spreads out from the notes that moved, a few tiles a frame; tiles still waiting from the last step go along */
    const seen = {}, list = []; (G.tiles || []).concat(PNT ? PNT.list.slice(PNT.i) : []).forEach(r => { if (!seen[r.k]) { seen[r.k] = 1; list.push(r); } });
    const F = moved.length ? moved : D2.notes.filter(n => n.e != null), dist = r => { let m = 1e9; F.forEach(n => { m = Math.min(m, Math.hypot(n.x - r.x, n.y - r.y)); }); return m; };
    list.forEach(r => { r.d = dist(r); }); list.sort((a, b) => a.d - b.d); PNT = list.length ? { G, list, i: 0, up: 0 } : null; }
  function paintTick(now) { const P = PNT; if (!P) return; const t0 = performance.now(), bud = Math.min(400, Math.max(14, P.last ? (now - P.last) * 0.6 : 14)); P.last = now;
    while (P.i < P.list.length && performance.now() - t0 < bud) { try { P.G.paintTiles([P.list[P.i]]); } catch (e) {} P.i++; }
    const fin = P.i >= P.list.length; if (fin || now - P.up > 140) { P.up = now; tex.needsUpdate = true; if (tmat.normalMap) tmat.normalMap.needsUpdate = true; if (tmat.userData.mt) tmat.userData.mt.needsUpdate = true; dirty = true; }
    if (fin) PNT = null; }
  function repaint(D2) { if (PL || !alive || !D2) return Promise.resolve(false);
    return new Promise(res => { const run = () => { if (!alive) return res(false); let G = null;
      if (!OWN) { const cp = c => { if (!c) return null; const k = document.createElement('canvas'); k.width = c.width; k.height = c.height; k.getContext('2d').drawImage(c, 0, 0); return k; };
        OWN = { tcv: cp(tex.image), ncv: tmat.normalMap ? cp(tmat.normalMap.image) : null, mcv: tmat.userData.mt ? cp(tmat.userData.mt.image) : null };
        tex.image = OWN.tcv; if (OWN.ncv) tmat.normalMap.image = OWN.ncv; if (OWN.mcv) tmat.userData.mt.image = OWN.mcv; }
      try { G = mount(document.createElement('div'), Object.assign({}, D2, { dataView: D.dataView, __ground: 1, __into: OWN, __prev: { hGrid, EF }, __hneu: HNEU })); } catch (e) { G = null; }
      if (!G || !G.hGrid || G.hGrid.length !== hGrid.length) return res(false); regrind(G, D2, D2.__quick); res(true); };
      setTimeout(run, 30); }); }
  function focusQ(q) { NOBJ.forEach(o => { const on = !q || o.q === q; o.st.visible = o.hd.visible = on; if (o.sp) o.sp.visible = on; o.lo.off = !on; o.lo.el.style.opacity = on ? '' : '0'; o.lo.el.style.pointerEvents = on ? '' : 'none'; }); dirty = true; }
  /* v466: the PDF report takes its pictures from places it chooses: az (degrees around the block; 0 is the page's own view), el (degrees
     above the horizon), and either the whole block or a stretch of it (at, in map units, and span, how much of the width shows).
     bg puts the block on a dark page, with no haze. pose(null) gives the page's own view back. */
  let BG0 = null, LEG0 = null;
  function pose(o) {
    if (o && o.print && LEG0 == null) { LEG0 = fsl.classList.contains('shut') ? 1 : 0; fsl.classList.add('shut'); moved = true; size(); } else if (!o && LEG0 != null) { LEG0 || fsl.classList.remove('shut'); LEG0 = null; size(); }
    PRT.forEach(m => { m.visible = !(o && o.print); }); slab.visible = !(o && o.bg); if (REFM) REFM.visible = !(o && o.noref); /* v469: the pictures that teach the land carry no road names */
    { const z = (o && o.zoom) || 1; if (camera.zoom !== z) { camera.zoom = z; camera.updateProjectionMatrix(); } }
    if (!o) { if (BG0) { scene.background = BG0; BG0 = null; } NOHAZE = false; home(); moved = false; return; }
    moved = true; NOHAZE = !!o.bg; BG0 = BG0 || scene.background; scene.background = o.bg ? new THREE.Color(o.bg) : BG0;
    const az = (o.az || 0) * Math.PI / 180, el = (o.el || 41.3) * Math.PI / 180, dir = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
    const th = Math.tan(camera.fov * Math.PI / 360), see = (t, d) => { camera.position.copy(t).addScaledVector(dir, d); controls.target.copy(t); camera.lookAt(t); camera.updateMatrixWorld(); };
    if (o.at) { const x = o.at[0], y = o.at[1]; see(new THREE.Vector3(X(x), gH(x, y), Z(y)), Math.max(controls.minDistance, (o.span || 190) / 2 / (th * camera.aspect))); }
    else { const t = new THREE.Vector3(0, (BASE + hMax) / 2, 0); let d = 440;
      /* on a dark page the block's sides melt into it, so the land itself fills the picture */
      const fit = o.bg ? [] : corners.slice(); if (o.bg) for (let k = 0; k <= 12; k++) [[k / 12 * W, 0], [k / 12 * W, H / 2], [k / 12 * W, H], [0, k / 12 * H], [W, k / 12 * H]].forEach(p => fit.push(new THREE.Vector3(X(p[0]), gH(p[0], p[1]) + (p[1] ? 0 : 10), Z(p[1]))));
      /* real hills stand inside the block too, so a peak is never cut off */
      for (let i = 1; i < 16; i++) for (let j = 1; j < 12; j++) { const x = i / 16 * W, y = j / 12 * H; fit.push(new THREE.Vector3(X(x), gH(x, y), Z(y))); }
      for (let k = 0; k < 8; k++) { see(t, d); let x0 = 9, x1 = -9, y0 = 9, y1 = -9; fit.forEach(c => { const q = c.clone().project(camera); x0 = Math.min(x0, q.x); x1 = Math.max(x1, q.x); y0 = Math.min(y0, q.y); y1 = Math.max(y1, q.y); });
        const up = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion), rt = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion);
        t.add(up.multiplyScalar((y0 + y1) / 2 * th * d)).add(rt.multiplyScalar((x0 + x1) / 2 * th * d * camera.aspect)); d *= Math.max(x1 - x0, (y1 - y0) / (o.band || 1)) / 2 / 0.96; }
      see(t, d); }
    controls.update(); dirty = true; }
  /* the side a place is best seen from: the view with the most notes, and the goal, in sight, and the least land standing in front */
  function best() { const P = D.notes.map(n => [n.x, n.y, 1]).concat([[D.GOAL.x, D.GOAL.y, Math.max(4, D.notes.length / 5)]]); let b = null;
    const el = 46 * Math.PI / 180, te = Math.tan(el), rise = Math.max(1, hMax - hMin);
    for (let a = 0; a < 360; a += 15) { if (Math.abs(Math.sin(a * Math.PI / 180)) > 0.51) continue; /* a long side faces the reader, so the picture stays wide */ const az = a * Math.PI / 180, sx = Math.sin(az), sy = Math.cos(az); let v = 0, w = 0, f = 0, m = 0;
      P.forEach(p => { w += p[2]; const h = gH(p[0], p[1]) + 5; for (let s = 4; s < 420; s += 4) { const x = p[0] + sx * s, y = p[1] + sy * s; if (x < 0 || y < 0 || x > W || y > H) break; if (gH(x, y) > h + s * te) return; } v += p[2]; });
      for (let q = -1; q <= 1; q += 0.05) { let x = W / 2 + sy * q * W / 2, y = H / 2 - sx * q * H / 2; for (; x >= 0 && y >= 0 && x <= W && y <= H; x += sx * 3, y += sy * 3); f += gH(Math.max(0, Math.min(W, x)), Math.max(0, Math.min(H, y))) - hMin; m++; }
      const sc = v / w - 0.75 * f / m / rise - 0.4 * Math.abs(sx) - 0.0004 * Math.min(a, 360 - a); if (!b || sc > b.sc) b = { sc, az: a, seen: v / w }; }
    return b; }
  /* v469 (Gregory, 16 Dec 2026: "comprehensively explains, in detail, what the reader is looking at"): where each kind of ground can be seen
     on this landscape, in the view it is posed in now, so the report can point at it. A kind that is not here is left out.
     Read from the same numbers the land is drawn with (heights, emotion field, distance to the nearest note); nothing is made up. */
  function marks() {
    if (PL) return [];
    const G = 4, cx0 = camera.position.x + W / 2, cy0 = camera.position.z + H / 2, ch0 = camera.position.y;
    const ew = (x, y) => { const i = Math.max(0, Math.min(EF.w - 1, Math.round(x / W * (EF.w - 1)))), j = Math.max(0, Math.min(EF.h - 1, Math.round(y / H * (EF.h - 1)))), o = (j * EF.w + i) * (K + 3); return { p: k => EF.a[o + k], st: EF.a[o + K], gap: EF.a[o + K + 1], rb: EF.a[o + K + 2] }; };
    const slope = (x, y) => Math.hypot(gH(x + 2, y) - gH(x - 2, y), gH(x, y + 2) - gH(x, y - 2)) / 4;
    const smooth = (x, y) => { let s = 0, n = 0; for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { s += gH(x + i * 5, y + j * 5); n++; } return s / n; };
    /* a straight line from the spot to the camera, over everything between them; ground that faces away is not seen either */
    const seen = (x, y) => { const h = gH(x, y) + 1.2, dx = cx0 - x, dy = cy0 - y, d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d, up = (ch0 - h) / d; if ((gH(x + ux * 3, y + uy * 3) - gH(x, y)) / 3 > up * 0.8) return 0; for (let q = 3; q < d; q += 3) { const u = x + ux * q, v = y + uy * q; if (u < 0 || v < 0 || u > W || v > H) return 1; if (gH(u, v) > h + q * up) return 0; } return 1; };
    /* how much of the ground within r of a spot is of the kind asked for */
    const share = (x, y, r, f) => { let s = 0, n = 0; for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) { const u = x + i * r / 2, v = y + j * r / 2; if (u < 0 || v < 0 || u > W || v > H) { n++; continue; } s += f(u, v); n++; } return s / n; };
    const rise = Math.max(1, hMax - hMin), out = [], used = [[D.GOAL.x, D.GOAL.y, 34], [D.START.x, D.START.y, 20]];
    const pick = (key, f, min, wide) => { let b = null; for (let y = 14; y <= H - 12; y += G) for (let x = 14; x <= W - 14; x += G) {
        if (used.some(u => Math.hypot(u[0] - x, u[1] - y) < u[2])) continue; const v0 = f(x, y); if (!(v0 > min)) continue; const v = v0 * (0.3 + 0.7 * sstep(8, 40, Math.min(x, y, W - x, H - y))); if (b && v <= b.v) continue; if (seen(x, y) && share(x, y, wide || 8, seen) > (wide ? 0.75 : 0.6)) b = { v, x, y }; }
      if (b) { out.push({ k: key, at: [b.x, b.y], v: b.v }); used.push([b.x, b.y, 24]); } };
    const em = r => RANK.indexOf(r), col = (r, lo, hi) => { const k = em(r); return k < 0 ? () => 0 : (x, y) => share(x, y, 9, (u, v) => { const q = ew(u, v); return q.p(k) > 0.6 && q.st > 0.35 ? 1 : 0; }) >= 0.55 ? (lo ? (hMax - smooth(x, y)) / rise : (smooth(x, y) - hMin) / rise) + 0.2 : 0; };
    pick('rock', (x, y) => share(x, y, 6, (u, v) => { const q = ew(u, v); return q.gap > 0.5 ? 1 : 0; }), 0.3);
    if (IND >= 0) pick('ridge', (x, y) => { const q = share(x, y, 6, (u, v) => ew(u, v).rb > 0.6 ? 1 : 0); return q >= 0.6 ? q + (smooth(x, y) - hMin) / rise * 0.2 : 0; }, 0.5);
    if (IND >= 0 && !out.some(q => q.k === 'ridge')) pick('ridge', col(1, 0), 0.2);
    pick('hole', col(4, 1), 0.2, 12); pick('raised', col(0, 0), 0.2);
    { const h2 = col(2, 1), h3 = col(3, 1); pick('hollow', (x, y) => Math.max(h2(x, y), h3(x, y)), 0.2, 16); }
    /* a canyon: long, narrow low ground with a wall on both sides */
    pick('canyon', (x, y) => { const h = smooth(x, y); let b = 0; for (let k = 0; k < 8; k++) { const t = k * Math.PI / 8, cx = Math.cos(t), cy = Math.sin(t), wall = s => { let m = -1e9; for (let r = 8; r <= 24; r += 4) { const u = x + cx * r * s, v = y + cy * r * s; if (u < 0 || v < 0 || u > W || v > H) break; m = Math.max(m, gH(u, v)); } return m - h; };
        const w = Math.min(wall(1), wall(-1)); if (w < 5) continue;
        /* along its floor it stays low: no climb to get out at either end, and no drop into a hole */
        let up = 0, dn = 0; for (const s of [-28, -21, -14, -7, 7, 14, 21, 28]) { const u = x - cy * s, v = y + cx * s, d = u < 0 || v < 0 || u > W || v > H ? 12 : gH(u, v) - h; up = Math.max(up, d); dn = Math.max(dn, -d); } b = Math.max(b, w - up * 1.2 - Math.max(0, dn - 16) * 0.8); } return b; }, 7);
    pick('scree', (x, y) => share(x, y, 8, (u, v) => { const q = ew(u, v), s = slope(u, v); return q.st < 0.22 && q.gap < 0.1 && q.rb < 0.1 && s > 0.55 ? 1 : 0; }), 0.5);
    pick('hinter', (x, y) => { const q = share(x, y, 14, (u, v) => ew(u, v).st < 0.04 && ndAt(u, v) > KN1 && slope(u, v) < 0.5 ? 1 : 0); return q >= 0.7 ? q + Math.min(1, ndAt(x, y) / 80) * 0.5 : 0; }, 0.6);
    /* the view that shows each one up close: bowls from higher up, so their floor is in sight, and never out over the edge */
    out.forEach(q => { const lo = /hole|hollow|canyon/.test(q.k), c = (v, a, b) => Math.max(a, Math.min(b, v)); q.el = 'canyon' === q.k ? 58 : lo ? 46 : 36; q.aim = [c(q.at[0], 48, W - 48), c(q.at[1], lo ? 40 : 44, H - (lo ? 44 : 50))]; });
    return out; }
  /* where spots of the land fall in the picture as it is posed now, as shares of its width and height */
  function see(P) { camera.updateMatrixWorld(); return P.map(p => { const q = new THREE.Vector3(X(p[0]), gH(p[0], p[1]) + (p[2] || 0), Z(p[1])).project(camera); return [(q.x + 1) / 2, (1 - q.y) / 2]; }); }
  return { emo, cluster, loops, hoses, _pose: pose, _best: best, _marks: marks, _see: see, _spots() { return { n: D.notes.map(n => [n.x, n.y, n.e]), start: [D.START.x, D.START.y], goal: [D.GOAL.x, D.GOAL.y] }; }, hoseCount() { return hoseN; }, focusQ, tour: startTour, touring() { return !!TOUR; }, paused() { return !!TOUR && TOUR.paused != null; }, hl(i) { if (!pinned) { RD.forEach((o, k) => o.el.classList.toggle('on', k === i)); if (CLLAB.length) refShow(i); } }, setWay(k) { if (k !== selWay) { selWay = k; if (WALK) walkEnd(); showWays(); walkBtn(); } }, walk(k) { walkStart(k); }, walking() { return WALK ? { k: WALK.k, i: WALK.i, n: WALK.st.length - 1, names: WALK.names.map(z => typeof z === 'string' ? z : z.k) } : null; }, walkStep(i) { walkShow(i); }, walkEnd() { walkEnd(); }, hoverWay(k) { hoverWay(k); },
    _isFs() { return wrap.classList.contains('fs'); }, _fsClose() { if (wrap.classList.contains('fs')) bFs.onclick(); }, _fsOpen() { if (!wrap.classList.contains('fs')) bFs.click(); },
    repaint, snap() { draw(); return renderer.domElement.toDataURL('image/jpeg', 0.85); }, height() { return wrap.offsetHeight; }, dispose };
}

/* real elevation for a place map: AWS Terrain Tiles (Terrarium PNG, USGS 3DEP in the US), decoded to meters
   above the lowest point in the frame. Fetched before the scene is built; flat if they cannot be loaded. */
const ELC = new Map();
function prep(P) {
  if (!P || P.elev !== undefined) return Promise.resolve();
  const key = [P.X0, P.Y0, P.k].map(v => (+v).toFixed(7)).join('|');
  if (!ELC.has(key)) ELC.set(key, loadElev(P));
  /* v447: the roads and place names too, for Your landscape (the real land draws its own, sharper, in placeGround) */
  if (!REFC.has(key)) REFC.set(key, loadRef(P));
  return Promise.all([ELC.get(key).then(f => { P.elev = f; }, () => { P.elev = null; }), REFC.get(key).then(c => { P.ref = c; }, () => { P.ref = null; })]);
}
const REFC = new Map();
function loadRef(P) {
  const FW = 340, FH = 230, TW = 1600, TH = Math.round(TW * FH / FW), span = FW / P.k;
  let z = Math.max(1, Math.min(18, Math.round(Math.log2(TW * 1.3 / span)))), a, b, c, d;
  const rng = () => { const n = 2 ** z; a = Math.floor(P.X0 * n / 256); b = Math.floor((P.X0 + span) * n / 256); c = Math.floor(P.Y0 * n / 256); d = Math.floor((P.Y0 + FH / P.k) * n / 256); };
  rng(); while ((b - a + 1) * (d - c + 1) > 64 && z > 1) { z--; rng(); }
  const n = 2 ** z, fx = TW / (span * n), fy = TH / (FH / P.k * n), E = 'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/';
  const layer = url => new Promise(res => { const cv = document.createElement('canvas'); cv.width = TW; cv.height = TH; const cx = cv.getContext('2d');
    let left = (b - a + 1) * (d - c + 1), ok = 0, fin = false; const done = () => { if (!fin && --left <= 0) { fin = true; res(ok ? cv : null); } };
    setTimeout(() => { if (!fin) { fin = true; res(ok ? cv : null); } }, 12000);
    for (let tx = a; tx <= b; tx++) for (let ty = c; ty <= d; ty++) { const im = new Image(); im.crossOrigin = 'anonymous';
      im.onload = () => { try { cx.drawImage(im, (tx * 256 - P.X0 * n) * fx, (ty * 256 - P.Y0 * n) * fy, 256 * fx + 1, 256 * fy + 1); ok++; } catch (e) {} done(); };
      im.onerror = done; im.src = E + url + '/MapServer/tile/' + z + '/' + ty + '/' + tx; } });
  return Promise.all([layer('World_Transportation'), layer('World_Boundaries_and_Places')]).then(([rd, nm]) => { if (!rd && !nm) return null;
    const cv = document.createElement('canvas'); cv.width = TW; cv.height = TH; const cx = cv.getContext('2d'); [rd, nm].forEach(L => { if (L) cx.drawImage(L, 0, 0); }); return cv; });
}
function loadElev(P) {
  const FW = 340, FH = 230, span = FW / P.k;
  let z = Math.max(1, Math.min(15, Math.round(Math.log2(640 / span)))), a, b, c, d;
  const rng = () => { const n = 2 ** z; a = Math.floor(P.X0 * n / 256); b = Math.floor((P.X0 + span) * n / 256); c = Math.floor(P.Y0 * n / 256); d = Math.floor((P.Y0 + FH / P.k) * n / 256); };
  rng(); while ((b - a + 1) * (d - c + 1) > 36 && z > 1) { z--; rng(); }
  const n = 2 ** z, cw = (b - a + 1) * 256, chh = (d - c + 1) * 256, cv = document.createElement('canvas'); cv.width = cw; cv.height = chh;
  const cx = cv.getContext('2d', { willReadFrequently: true }), total = (b - a + 1) * (d - c + 1);
  return new Promise(res => {
    let left = total, ok = 0, fin = false;
    const finish = () => { if (fin) return; fin = true;
      if (ok < total) return res(null);
      let px; try { px = cx.getImageData(0, 0, cw, chh).data; } catch (e) { return res(null); }
      const el = new Float32Array(cw * chh); for (let q = 0, o = 0; q < el.length; q++, o += 4) el[q] = px[o] * 256 + px[o + 1] + px[o + 2] / 256 - 32768;
      const at = (fx, fy) => { const X = Math.max(0, Math.min(cw - 1.001, (P.X0 + fx / P.k) * n - a * 256)), Y = Math.max(0, Math.min(chh - 1.001, (P.Y0 + fy / P.k) * n - c * 256)), i = X | 0, j = Y | 0, u = X - i, v = Y - j, g = (p, q) => el[q * cw + p];
        return g(i, j) * (1 - u) * (1 - v) + g(i + 1, j) * u * (1 - v) + g(i, j + 1) * (1 - u) * v + g(i + 1, j + 1) * u * v; };
      let lo = 1e9, hi = -1e9; for (let j = 0; j <= 40; j++) for (let i = 0; i <= 60; i++) { const h = at(i / 60 * FW, j / 40 * FH); lo = Math.min(lo, h); hi = Math.max(hi, h); }
      if (!isFinite(lo) || hi - lo > 9000) return res(null);
      const f = (fx, fy) => at(fx, fy) - lo; f.lo = lo; f.hi = hi; res(f); };
    setTimeout(finish, 12000);
    for (let tx = a; tx <= b; tx++) for (let ty = c; ty <= d; ty++) { const im = new Image(); im.crossOrigin = 'anonymous';
      im.onload = () => { try { cx.drawImage(im, (tx - a) * 256, (ty - c) * 256); ok++; } catch (e) {} if (--left === 0) finish(); };
      im.onerror = () => { if (--left === 0) finish(); };
      im.src = 'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/' + z + '/' + tx + '/' + ty + '.png'; }
  });
}
/* v447: a place map can show the real land or the landscape its notes build (Gregory, 13 Dec 2026). mountT mounts as
   before and, on a toggle, remounts into the same spot with D.dataView flipped; callers keep one handle (a Proxy that
   always points at the map now showing), what they set on it (the selected way, a focused question, clusters, loops)
   is set again on the new map, full screen opens again if it was open, and the choice holds for the rest of the visit. */
let DVPREF = false;
const REPLAY = ['setWay', 'focusQ', 'cluster', 'loops', 'hoses'];
function mountT(host, D) {
  if (!D || !D.place || D.__ground) return mount(host, D);
  const box = document.createElement('div'); host.appendChild(box);
  const last = {}; let cur = null, dead = false;
  const swap = dv => { if (dead || !cur || !!dv === !!D.dataView) return; DVPREF = !!dv; const fs = cur._isFs(); if (fs) cur._fsClose();
    cur.dispose(); box.innerHTML = ''; D.dataView = !!dv;
    Promise.resolve(dv ? prep(D.place) : null).then(() => { if (dead) return; cur = mount(box, D); if (D.__after) try { D.__after(box); } catch (e) {}
      REPLAY.forEach(k => { if (last[k] && cur[k]) try { cur[k](...last[k]); } catch (e) {} }); if (fs) cur._fsOpen(); }); };
  D.__tog = swap; D.dataView = DVPREF; cur = mount(box, D);
  return new Proxy({}, { get(_, k) { if (k === 'dispose') return () => { dead = true; if (cur) cur.dispose(); };
    if (REPLAY.includes(k)) return (...a) => { last[k] = a; return cur[k](...a); };
    const v = cur[k]; return typeof v === 'function' ? v.bind(cur) : v; }, has(_, k) { return k in cur; } });
}
window.gsmRelief = { mount: mountT, prep, version: 'r4' };

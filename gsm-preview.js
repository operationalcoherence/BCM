/* The Bear Canyon Method. © 2026 Operational Coherence. This small file is fetched at each visit; the workbook itself only when it has changed. */
(function () {
  var me = document.currentScript || document.querySelector('script[src*="gsm-preview.js"]'), at = me ? me.src.replace(/gsm-preview\.js.*$/, "") : "", n = 0;
  function load() {
    var s = document.createElement("script");
    s.src = at + "gsm-engine.js?v=f1495ef774" + (n ? "&again=" + n : "");
    s.onerror = function () {
      s.remove();
      if (n++ < 1) return setTimeout(load, 1500);
      var m = document.getElementById("gsm-mount");
      if (m && !document.getElementById("gsm")) m.textContent = "The workbook did not load. Check your connection, and reload the page.";
    };
    document.head.appendChild(s);
  }
  load();
})();

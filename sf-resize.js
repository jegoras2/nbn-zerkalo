// Studio Factura: размер плавающих окон (панель редактора, окна задумок) можно менять,
// потянув за правый край, нижний край или правый нижний угол. Размер запоминается.
(() => {
  if (window.__sfResize) return; window.__sfResize = 1;
  const SEL = ".edw,.pf-w";
  const MIN_W = 260, MIN_H = 160;
  const css = document.createElement("style");
  css.textContent = `.sfr{position:absolute;z-index:5;touch-action:none}
.sfr-r{top:44px;right:0;width:10px;bottom:16px;cursor:ew-resize}
.sfr-b{left:16px;right:16px;bottom:0;height:10px;cursor:ns-resize}
.sfr-c{right:0;bottom:0;width:22px;height:22px;cursor:nwse-resize}
.sfr-c::after{content:"";position:absolute;right:4px;bottom:4px;width:11px;height:11px;border-right:3px solid #d9b25a;border-bottom:3px solid #d9b25a;border-radius:0 0 4px 0;opacity:.75}
.sfr-c:hover::after{opacity:1}
.max>.sfr,.min>.sfr{display:none}
.pf-w>.pf-b{flex:1;min-height:0}
body.sfr-on,body.sfr-on *{user-select:none!important}
body.sfr-on iframe{pointer-events:none!important}
@media (pointer:coarse){.sfr-r{width:16px}.sfr-b{height:16px}.sfr-c{width:30px;height:30px}}`;
  document.head.append(css);

  const key = (w) => "sf-size-" + (w.classList.contains("edw") ? "ed" : (w.getAttribute("aria-label") || "pf"));
  const load = (w) => { try { const v = JSON.parse(localStorage.getItem(key(w)) || "null"); if (v) { w.style.width = v.w + "px"; w.style.height = v.h + "px"; if (w.classList.contains("pf-w")) w.style.maxHeight = "none"; } } catch {} };
  const save = (w) => { try { localStorage.setItem(key(w), JSON.stringify({ w: w.offsetWidth, h: w.offsetHeight })); } catch {} };

  function attach(w) {
    if (w.__sfr) return; w.__sfr = 1;
    if (getComputedStyle(w).position === "static") w.style.position = "relative";
    load(w);
    [["r", 1, 0], ["b", 0, 1], ["c", 1, 1]].forEach(([n, dx, dy]) => {
      const h = document.createElement("div"); h.className = "sfr sfr-" + n;
      h.title = n === "c" ? "Потяните, чтобы изменить размер" : "Потяните, чтобы изменить " + (dx ? "ширину" : "высоту");
      h.setAttribute("aria-hidden", "true");
      let sx, sy, sw, sh, on = false;
      h.addEventListener("pointerdown", (e) => {
        if (w.classList.contains("max") || w.classList.contains("min")) return;
        e.preventDefault(); e.stopPropagation();
        on = true; h.setPointerCapture(e.pointerId); document.body.classList.add("sfr-on");
        sx = e.clientX; sy = e.clientY; sw = w.offsetWidth; sh = w.offsetHeight;
        if (w.classList.contains("pf-w")) w.style.maxHeight = "none";
      });
      h.addEventListener("pointermove", (e) => {
        if (!on) return;
        const r = w.getBoundingClientRect();
        if (dx) w.style.width = Math.max(MIN_W, Math.min(innerWidth - r.left - 4, sw + e.clientX - sx)) + "px";
        if (dy) w.style.height = Math.max(MIN_H, Math.min(innerHeight - r.top - 4, sh + e.clientY - sy)) + "px";
      });
      const end = () => { if (!on) return; on = false; document.body.classList.remove("sfr-on"); save(w); };
      h.addEventListener("pointerup", end); h.addEventListener("pointercancel", end);
      w.append(h);
    });
  }
  const scan = () => document.querySelectorAll(SEL).forEach(attach);
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", scan); else scan();
})();

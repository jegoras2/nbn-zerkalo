// Буква F (8 плавающих строк) как логотип справа у видео на главной.
// Ставится в правый верхний угол блока роликов (.h-clips). Если блока нет — ничего не делает.
(function () {
  if (window.__sfBrandF) return; window.__sfBrandF = 1;
  var SVG = '<svg viewBox="0 0 220 298" aria-hidden="true" style="overflow:visible;height:100%;width:auto">'
    + '<rect class="fb" x="0" y="0" width="220" height="32" rx="2" style="animation-delay:-0.00s"/>'
    + '<rect class="fb" x="0" y="38" width="220" height="32" rx="2" style="animation-delay:-0.45s"/>'
    + '<rect class="fb" x="0" y="76" width="220" height="32" rx="2" style="animation-delay:-0.90s"/>'
    + '<rect class="fb" x="0" y="114" width="148" height="32" rx="2" style="animation-delay:-1.35s"/>'
    + '<rect class="fb" x="0" y="152" width="148" height="32" rx="2" style="animation-delay:-1.80s"/>'
    + '<rect class="fb" x="0" y="190" width="66" height="32" rx="2" style="animation-delay:-2.25s"/>'
    + '<rect class="fb" x="0" y="228" width="66" height="32" rx="2" style="animation-delay:-2.70s"/>'
    + '<rect class="fb-red" x="0" y="266" width="66" height="32" rx="2" style="animation-delay:-3.15s"/></svg>';
  var css = document.createElement("style");
  css.textContent = '.brand-f-mark{position:absolute;top:10px;right:12px;height:58px;z-index:6;pointer-events:none;'
    + 'filter:drop-shadow(0 2px 6px #0008)}.brand-f-mark .fb{fill:#fff}.brand-f-mark .fb-red{fill:#e11d2a;filter:drop-shadow(0 0 3px #e11d2a99)}'
    + '.brand-f-mark svg rect{transform-box:fill-box;animation:fbFloat 3.6s ease-in-out infinite alternate}'
    + '@media (max-width:560px){.brand-f-mark{height:40px;top:7px;right:8px}}'
    + '@media (prefers-reduced-motion:reduce){.brand-f-mark svg rect{animation:none}}';
  document.head.appendChild(css);
  function place() {
    var grid = document.querySelector(".hc-strip") || document.querySelector(".h-clips");
    if (!grid) return false;
    if (grid.querySelector(".brand-f-mark")) return true;
    if (getComputedStyle(grid).position === "static") grid.style.position = "relative";
    var f = document.createElement("div"); f.className = "brand-f-mark"; f.setAttribute("aria-label", "Studio Factura");
    f.innerHTML = SVG; grid.appendChild(f);
    return true;
  }
  if (!place()) {
    var mo = new MutationObserver(function () { if (place()) mo.disconnect(); });
    try { mo.observe(document.body, { childList: true, subtree: true }); } catch (e) {}
    addEventListener("scroll", place, { passive: true });
  }
})();

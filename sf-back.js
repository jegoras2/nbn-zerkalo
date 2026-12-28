// Кнопка «назад» с бриллиантом на всех страницах: заменяет «← Studio Factura» на круглый бриллиант-стрелку.
(() => {
  const css = ".sfbk{display:inline-flex;align-items:center;gap:10px;text-decoration:none}.sfbk .bkw{height:30px!important;width:auto!important;display:block!important;margin:0!important;border-radius:0!important;box-shadow:none!important}.sfbk .bkimg{position:relative;width:48px;height:48px;border-radius:50%;overflow:hidden;box-shadow:0 3px 10px #0007;flex:none;display:inline-block}.sfbk .bkimg img{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;max-width:none!important;margin:0!important;padding:0!important;border:0!important;border-radius:50%!important;object-fit:cover!important;display:block!important}.sfbk .bkp{opacity:0}.sfbk:active .bkp{opacity:1}";
  const fix = () => {
    document.querySelectorAll("a").forEach((a) => {
      if (a.dataset.sfbk || a.children.length) return;
      const t = (a.textContent || "").trim();
      const m = t.match(/^(?:←|&larr;)\s*(.+)$/);
      if (!m || m[1].length > 40) return;
      a.dataset.sfbk = "1";
      a.classList.add("sfbk");
      a.innerHTML = '<span class="bkimg"><img src="/nbn-zerkalo/img/back-diamond.webp?v=1" alt="Назад"><img class="bkp" src="/nbn-zerkalo/img/back-diamond-press.webp?v=1" alt=""></span>';
      if (/^Studio\s+Factura$/i.test(m[1].trim())) {
        const w = document.createElement("img");
        w.className = "bkw"; w.src = "/nbn-zerkalo/img/studio-factura-diamond.webp?v=1"; w.alt = "Studio Factura";
        a.append(w);
      } else a.append(document.createTextNode(m[1]));
    });
  };
  const start = () => {
    if (!document.getElementById("sfbk-css")) { const s = document.createElement("style"); s.id = "sfbk-css"; s.textContent = css; document.head.append(s); }
    fix();
    new MutationObserver(fix).observe(document.body, { childList: true, subtree: true });
  };
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
})();

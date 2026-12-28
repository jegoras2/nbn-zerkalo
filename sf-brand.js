(function(){ if (window.__sfBrandLoaded) return; window.__sfBrandLoaded = 1;
// Логотип Studio Factura вместо текстовой ссылки «← Studio Factura» на всех разделах.
(() => {
  const css = document.createElement("style");
  css.textContent = `.sf-logo-link{display:inline-flex!important;align-items:center;gap:6px;text-decoration:none!important}.sf-logo-link img{height:58px;width:58px;border-radius:50%;background:none;padding:0;box-shadow:0 3px 10px #0006;display:block}.sf-logo-link .sf-back{position:relative;width:52px;height:52px;border-radius:50%;flex:none;display:block;overflow:hidden;box-shadow:0 3px 10px #0007}.sf-logo-link .sf-back img{position:absolute;inset:0;width:100%;height:100%;border-radius:0;box-shadow:none;transition:opacity .12s}.sf-logo-link .sf-bp{opacity:0}.sf-logo-link:active .sf-bp,.sf-logo-link:focus-visible .sf-bp{opacity:1}.sf-logo-link:active .sf-back{transform:scale(.94)}.sf-logo-link b{font-size:30px;line-height:1;font-weight:900;color:#fff;background:#e2442f;width:46px;height:46px;border-radius:50%;display:grid;place-items:center;padding-bottom:3px;box-sizing:border-box;box-shadow:0 3px 10px #0005,0 0 0 3px #ffffff55;flex:none}.sf-logo-link .sf-love .sf-lv{height:30px;width:auto;max-width:60vw;border-radius:0;background:none;box-shadow:none;filter:drop-shadow(0 0 1px #0009) drop-shadow(0 1px 3px #000a);display:block}.sf-love{display:flex;flex-direction:column;align-items:center;gap:2px}.sf-coin{display:inline-block}.sf-coin .sf-coin-still{display:none}.sf-coin img{box-shadow:none!important;background:none!important}@media (prefers-reduced-motion:reduce){.sf-coin .sf-coin-anim{display:none}.sf-coin .sf-coin-still{display:block}}.sf-logo-link small{font:italic 700 10.5px/1 Georgia,serif;color:#e8c46a;letter-spacing:.2px;white-space:nowrap}`;
  document.head.append(css);
  // «сделано с любовью» — картинкой; по-русски только на русской странице, иначе по-английски
  const loveLang = () => {
    let l = "";
    try { l = new URLSearchParams(location.search).get("_x_tr_tl") || ""; } catch (e) {}
    if (!l) { try { l = localStorage.getItem("sf-site-lang") || ""; } catch (e) {} }
    if (!l || l.slice(0, 2) === "ru") l = document.documentElement.lang || l || "ru";
    return /^ru/i.test(l) ? "ru" : "en";
  };
  const fixLove = () => document.querySelectorAll(".sf-love .sf-lv").forEach((im) => {
    const want = "/nbn-zerkalo/img/love-" + loveLang() + "-t.webp";
    if (!im.src.includes(want)) im.src = want + "?v=2";
  });
  new MutationObserver(fixLove).observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "class"] });
  window.addEventListener("storage", fixLove);
  setInterval(fixLove, 3000);
  const isBack = (a) => /^\s*(←|‹|⟵|&larr;)/.test(a.textContent) && !a.closest("footer");
  const go = () => [...document.querySelectorAll('a[href="/"], a[href="https://studiofactura.com/"], a[href="https://studiofactura.com"]')].filter((a) => a.closest("nav.top, .top") || a.matches('[data-t="back"]') || isBack(a)).forEach((a) => {
    if (a.classList.contains("sf-logo-link") && a.querySelector(".sf-love")) return;
    a.classList.add("sf-logo-link"); a.setAttribute("aria-label", "Studio Factura — на главную"); a.title = "На главную";
    a.innerHTML = '<span class="sf-back" aria-hidden="true"><img src="/nbn-zerkalo/img/back-diamond.webp?v=1" alt=""><img class="sf-bp" src="/nbn-zerkalo/img/back-diamond-press.webp?v=1" alt=""></span><span class="sf-love"><img class="sf-lv" src="/nbn-zerkalo/img/love-'+loveLang()+'-t.webp?v=2" alt="" onerror="if(!this.dataset.r){this.dataset.r=1;this.src=this.src.split(\'?\')[0]+\'?r=\'+Date.now()}else{this.parentNode.style.display=\'none\'}"></span>';
  });
  const start = () => { go(); new MutationObserver(() => { clearTimeout(start.t); start.t = setTimeout(go, 50); }).observe(document.body, { childList: true, subtree: true, characterData: true }); };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", start) : start();
})();

// Реквизиты фирмы внизу каждой страницы (одна строка, мелко) — кроме страниц, где они уже есть.
(() => {
  const add = () => {
    if (document.querySelector(".sf-req")) return;
    const f = document.createElement("p"); f.className = "sf-req";
    f.style.cssText = "margin:28px auto 18px;padding:0 16px;text-align:center;font:12px/1.5 system-ui,sans-serif;color:#9a96a8;opacity:.85";
    f.textContent = "UAB Studio Factura · Įmonės kodas 308177870 · Vilnius, Lietuva";
    document.body.append(f);
  };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", add) : add();
})();

})();

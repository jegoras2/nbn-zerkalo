// Знак Змейки Studio Factura.
// data-mode="good" — «знак доброго дела»: проект сделан бескорыстно, от сердца.
// data-mode="tool" — подпись «by Studio Factura» для рабочих программ.
// Подключение: <script src="/nbn-zerkalo/sf-zmeyka.js" data-mode="good" defer></script>
(() => {
  const me = document.currentScript;
  const mode = (me && me.dataset.mode) || "good";
  const T = {
    good: {
      ru: ["Знак доброго дела", "Сделано Studio Factura от сердца"],
      en: ["A sign of a good deed", "Made with heart by Studio Factura"],
      lt: ["Gero darbo ženklas", "Sukurta su meile — Studio Factura"],
      pl: ["Znak dobrego uczynku", "Stworzone z serca przez Studio Factura"],
    },
    tool: { ru: ["", "by Studio Factura"], en: ["", "by Studio Factura"], lt: ["", "by Studio Factura"], pl: ["", "by Studio Factura"] },
  };
  function lang() {
    const l = (document.documentElement.lang || "").slice(0, 2).toLowerCase();
    return T[mode][l] ? l : (location.pathname.startsWith("/vladas/klinika") ? "lt" : "ru");
  }
  function make() {
    if (document.getElementById("sf-zmeyka")) return;
    const a = document.createElement("a");
    a.id = "sf-zmeyka"; a.href = "https://studiofactura.com/"; a.target = "_blank"; a.rel = "noopener";
    a.style.cssText = "display:flex;align-items:center;gap:10px;justify-content:center;margin:18px auto 8px;padding:8px 16px 8px 8px;width:max-content;max-width:calc(100% - 32px);border-radius:999px;text-decoration:none;font:600 13px/1.25 system-ui,-apple-system,'Segoe UI',sans-serif;color:inherit;background:rgba(127,127,127,.10);border:1px solid rgba(127,127,127,.25)";
    const img = document.createElement("img");
    img.src = "/nbn-zerkalo/img/shurik/zmeyka-head.webp"; img.alt = ""; img.width = 34; img.height = 44; img.style.cssText = "width:34px;height:auto;flex:none";
    const txt = document.createElement("span");
    const render = () => { const [t, s] = T[mode][lang()]; txt.innerHTML = ""; if (t) { const b = document.createElement("b"); b.textContent = t; b.style.display = "block"; txt.append(b); } const sm = document.createElement("span"); sm.textContent = s; sm.style.opacity = t ? ".75" : "1"; txt.append(sm); };
    render();
    a.append(img, txt);
    const footers = document.querySelectorAll("footer");
    const host = footers.length ? footers[footers.length - 1] : document.body;
    host.append(a);
    new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", make); else make();
})();

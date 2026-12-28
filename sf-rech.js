// Studio Factura: под репликой из видео — тот же текст на 12 языках.
// Разметка: <p id="rech" data-tr='{"en":"…","lt":"…"}'>русский текст</p>
(() => {
  if (window.__sfRech) return; window.__sfRech = 1;
  const L = [["ru","🇷🇺","Русский"],["en","🇬🇧","English"],["lt","🇱🇹","Lietuvių"],["uk","🇺🇦","Українська"],
    ["pl","🇵🇱","Polski"],["de","🇩🇪","Deutsch"],["fr","🇫🇷","Français"],["es","🇪🇸","Español"],
    ["it","🇮🇹","Italiano"],["zh","🇨🇳","中文"],["ja","🇯🇵","日本語"],["ar","🇸🇦","العربية"],["hi","🇮🇳","हिन्दी"]];
  const RTL = { ar: 1 };
  const css = document.createElement("style");
  css.textContent = ".rechbar{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 0}" +
    ".rechbar button{background:#2e2d29;color:#ece9e2;border:1px solid #3a3833;border-radius:999px;" +
    "padding:5px 10px;font-size:13px;cursor:pointer;line-height:1.2}" +
    ".rechbar button.on{background:#d9b25a;color:#1a1916;border-color:#d9b25a;font-weight:700}" +
    ".rechtr{margin:10px 0 0}.rechtr[dir=rtl]{text-align:right}";
  document.head.appendChild(css);
  document.querySelectorAll("[data-tr]").forEach((p) => {
    let tr; try { tr = JSON.parse(p.dataset.tr); } catch (e) { return; }
    if (!tr || !Object.keys(tr).length) return;
    const ru = p.innerHTML;
    const bar = document.createElement("div"); bar.className = "rechbar"; bar.setAttribute("translate", "no");
    const out = document.createElement("p"); out.className = "rechtr"; out.hidden = true;
    L.forEach(([c, f, n]) => {
      if (c !== "ru" && !tr[c]) return;
      const b = document.createElement("button"); b.type = "button"; b.textContent = f + " " + n;
      b.onclick = () => {
        bar.querySelectorAll("button").forEach((x) => x.classList.remove("on"));
        b.classList.add("on");
        if (c === "ru") { p.innerHTML = ru; out.hidden = true; return; }
        p.innerHTML = ru; out.hidden = false; out.textContent = tr[c];
        out.setAttribute("dir", RTL[c] ? "rtl" : "ltr");
        out.setAttribute("lang", c);
      };
      bar.appendChild(b);
    });
    bar.firstChild && bar.firstChild.classList.add("on");
    p.after(bar); bar.after(out);
  });
})();

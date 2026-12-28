// Studio Factura: «Панель редактора» на главной — большое плавающее окно с редактором картинок.
// Окно можно перетаскивать за шапку, сворачивать, разворачивать на весь экран и закрывать.
(() => {
  if (window.__sfEdPanel || window.top !== window) return; window.__sfEdPanel = 1;
  const KEY = "sf-edpanel-pos";
  const get = () => { try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch { return null; } };
  const put = (v) => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch {} };

  const css = document.createElement("style");
  css.textContent = `.edl{margin:18px auto;max-width:860px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;padding:18px 20px;border-radius:20px;background:linear-gradient(135deg,#1d1a14,#2c2418);color:#f6e7c1;border:1px solid #d9b25a;box-shadow:0 10px 30px -12px #000a}
.edlp{flex:none;display:flex;align-items:center;gap:6px}.edlsh{width:auto;height:110px;filter:drop-shadow(0 6px 12px #0009)}
.edlm{flex:none;width:72px;height:72px;border-radius:50%;border:3px solid #e8c46a;box-shadow:0 4px 12px #0007}.edlt{flex:1;min-width:220px}.edl .edls{color:#e8c46a;font-weight:700}.edm{flex:none;width:28px;height:28px;border-radius:50%;border:2px solid #e8c46a}
.edl h2{margin:0;font:800 1.25rem/1.2 var(--display,system-ui)}.edl p{margin:4px 0 0;color:#e2d3ad;font-size:.95rem;max-width:52ch}
.edl button{border:0;border-radius:999px;padding:12px 20px;font:800 1rem system-ui,sans-serif;background:#e8c46a;color:#1d1a14;cursor:pointer;min-height:44px}
.edl button:hover{background:#f6dc8f}
.edw{position:fixed;z-index:2147482500;display:flex;flex-direction:column;background:#1f1e1b;border:1px solid #d9b25a;border-radius:16px;overflow:hidden;box-shadow:0 24px 70px -16px #000d}
.edw.max{left:8px!important;top:8px!important;width:calc(100vw - 16px)!important;height:calc(100vh - 16px)!important}
.edw.min{height:auto!important}.edw.min iframe{display:none}
.edh{display:flex;align-items:center;gap:6px;padding:8px 8px 8px 14px;background:#2a2925;color:#f6e7c1;cursor:grab;touch-action:none;user-select:none;font:800 15px system-ui,sans-serif}
.edh.drag{cursor:grabbing}.edh b{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.edh button{flex:none;min-width:40px;height:36px;border:0;border-radius:10px;background:#3a3833;color:#f6e7c1;font:800 15px system-ui;cursor:pointer}
.edh button:hover{background:#4a473f}
.edw iframe{flex:1;width:100%;border:0;background:#f4f1ea}
@media print{.edw{display:none}}`;
  document.head.append(css);

  let win = null;
  function open() {
    if (win) { win.hidden = false; win.classList.remove("min"); return; }
    win = document.createElement("section"); win.className = "edw"; win.setAttribute("role", "dialog"); win.setAttribute("aria-label", "Панель редактора");
    win.innerHTML = `<div class="edh"><img class="edm" src="/nbn-zerkalo/img/masya-peek.webp" alt="Масяня"><b>🛠 Панель редактора · Масяня помогает</b><button type="button" data-a="min" title="Свернуть / развернуть" aria-label="Свернуть или развернуть окно">▁</button><button type="button" data-a="max" title="На весь экран" aria-label="На весь экран">⛶</button><button type="button" data-a="close" title="Закрыть" aria-label="Закрыть">✕</button></div><iframe src="/nbn-zerkalo/redaktor/" title="Редактор картинок" loading="lazy"></iframe>`;
    document.body.append(win);
    const W = Math.min(innerWidth - 24, 1000), H = Math.min(innerHeight - 40, 780);
    const p = get();
    win.style.width = W + "px"; win.style.height = H + "px";
    win.style.left = (p ? p.x : Math.round((innerWidth - W) / 2)) + "px";
    win.style.top = (p ? p.y : Math.round((innerHeight - H) / 2)) + "px";
    if (innerWidth < 700) win.classList.add("max");
    clamp();
    const h = win.querySelector(".edh");
    h.addEventListener("click", (e) => {
      const a = e.target.closest("button")?.dataset.a; if (!a) return;
      if (a === "close") win.hidden = true;
      if (a === "min") win.classList.toggle("min");
      if (a === "max") { win.classList.toggle("max"); win.classList.remove("min"); }
    });
    h.addEventListener("dblclick", (e) => { if (!e.target.closest("button")) win.classList.toggle("max"); });
    let sx = 0, sy = 0, ox = 0, oy = 0, on = false;
    h.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button") || win.classList.contains("max")) return;
      on = true; h.classList.add("drag"); h.setPointerCapture(e.pointerId);
      sx = e.clientX; sy = e.clientY; ox = win.offsetLeft; oy = win.offsetTop;
      win.querySelector("iframe").style.pointerEvents = "none";
    });
    h.addEventListener("pointermove", (e) => { if (!on) return; win.style.left = ox + e.clientX - sx + "px"; win.style.top = oy + e.clientY - sy + "px"; clamp(); });
    const end = () => { if (!on) return; on = false; h.classList.remove("drag"); win.querySelector("iframe").style.pointerEvents = ""; put({ x: win.offsetLeft, y: win.offsetTop }); };
    h.addEventListener("pointerup", end); h.addEventListener("pointercancel", end);
    addEventListener("resize", clamp);
    addEventListener("keydown", (e) => { if (e.key === "Escape" && win && !win.hidden && document.activeElement && win.contains(document.activeElement)) win.hidden = true; });
  }
  function clamp() {
    if (!win || win.classList.contains("max")) return;
    const x = Math.max(4 - win.offsetWidth + 120, Math.min(win.offsetLeft, innerWidth - 120));
    const y = Math.max(4, Math.min(win.offsetTop, innerHeight - 50));
    win.style.left = x + "px"; win.style.top = y + "px";
  }

  function mount() {
    if (document.querySelector(".edl")) return true;
    const anchor = document.querySelector(".tips-duo");
    if (!anchor) return false;
    const box = document.createElement("div"); box.className = "edl";
    box.innerHTML = `<span class="edlp"><img class="edlsh" src="/nbn-zerkalo/img/shurik.webp" alt="Шурик — помогает Масяне"><img class="edlm" src="/nbn-zerkalo/img/masya-peek.webp" alt="Кошка Масяня — хозяйка панели редактора"></span><div class="edlt"><h2>🛠 Панель редактора</h2><p>Один из самых удобных инструментов Вселенной: повернуть, обрезать, изменить размер, поставить водяной знак и сжать картинку — прямо здесь, в отдельном окне. Окно можно перетаскивать, сворачивать и разворачивать на весь экран.</p><p class="edls">🐾 Мур! Я, Масяня, помогу: перетащите картинки — и я всё сделаю.</p></div><button type="button">Открыть панель</button>`;
    box.querySelector("button").onclick = open;
    anchor.after(box); return true;
  }
  const go = () => { if (mount()) return; let n = 0; const iv = setInterval(() => { if (mount() || ++n > 30) clearInterval(iv); }, 500); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
})();

// Studio Factura: правило для всех картинок сайта — нажал на картинку, она открывается на весь экран.
// Закрыть: нажатие, крестик или Esc. Стрелки ‹ › и клавиши ← → листают другие картинки страницы.
// Не трогаем: картинки-ссылки на другие страницы, кнопки, значки/логотипы, плавающих помощников.
(() => {
  if (window.__sfZoom || window.top !== window) return; window.__sfZoom = 1;
  let ov, im, cap, list = [], idx = -1;
  const ok = (el) => {
    if (!el || el.tagName !== "IMG" || el.hasAttribute("data-nozoom")) return false;
    const r = el.getBoundingClientRect();
    if (r.width < 110 || r.height < 70) return false;           // значки, аватарки-миниатюры
    if (el.naturalWidth && el.naturalWidth < 200) return false;
    for (let p = el; p && p !== document.body; p = p.parentElement) {
      if (p.hasAttribute && p.hasAttribute("data-nozoom")) return false;
      if (p.tagName === "BUTTON" || p.tagName === "NAV" || p.tagName === "HEADER" && p.classList.contains("top")) return false;
      if (p.tagName === "A") {
        const h = p.getAttribute("href") || "";
        if (!/\.(webp|png|jpe?g|gif|avif)(\?|#|$)/i.test(h)) return false; // ссылка на страницу — навигация важнее
      }
      if (p.getAttribute && (p.getAttribute("onclick") || p.getAttribute("role") === "button")) return false;
      const cs = getComputedStyle(p);
      if (cs.position === "fixed") return false;
    }
    return true;
  };
  const build = () => {
    if (ov) return;
    const st = document.createElement("style");
    st.textContent = ".sfz{position:fixed;inset:0;z-index:2147483000;background:rgba(5,6,10,.94);display:none;align-items:center;justify-content:center;flex-direction:column;cursor:zoom-out;-webkit-tap-highlight-color:transparent}.sfz.on{display:flex}.sfz img{max-width:100vw;max-height:calc(100vh - 56px);max-height:calc(100dvh - 56px);object-fit:contain;touch-action:pinch-zoom;user-select:none;-webkit-user-drag:none}.sfz .c{color:#d9dce6;font:600 14px/1.3 system-ui,sans-serif;padding:10px 56px;text-align:center;max-width:100%;min-height:26px}.sfz button{position:absolute;background:rgba(255,255,255,.12);border:0;color:#fff;width:44px;height:44px;border-radius:50%;font:700 24px/1 system-ui,sans-serif;cursor:pointer}.sfz .x{top:max(10px,env(safe-area-inset-top,0px));right:max(10px,env(safe-area-inset-right,0px))}.sfz .p{left:max(8px,env(safe-area-inset-left,0px));top:50%;transform:translateY(-50%)}.sfz .n{right:max(8px,env(safe-area-inset-right,0px));top:50%;transform:translateY(-50%)}.sfz button:hover{background:rgba(255,255,255,.25)}body.sfz-lock{overflow:hidden}img.sfz-t{cursor:zoom-in}";
    document.head.appendChild(st);
    ov = document.createElement("div"); ov.className = "sfz"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true");
    ov.innerHTML = '<button class="x" aria-label="Закрыть">×</button><button class="p" aria-label="Назад">‹</button><img alt=""><div class="c"></div><button class="n" aria-label="Вперёд">›</button>';
    im = ov.querySelector("img"); cap = ov.querySelector(".c");
    ov.addEventListener("click", (e) => {
      if (e.target.closest(".p")) return go(-1);
      if (e.target.closest(".n")) return go(1);
      close();
    });
    document.body.appendChild(ov);
  };
  const show = () => {
    const el = list[idx]; if (!el) return;
    im.src = el.getAttribute("data-full") || el.currentSrc || el.src; im.alt = el.alt || "";
    const fc = el.closest("figure") && el.closest("figure").querySelector("figcaption");
    cap.textContent = (fc ? [...fc.children].map((x) => x.textContent.trim()).filter(Boolean).join(" — ") || fc.textContent.trim() : el.alt) || "";
    const multi = list.length > 1;
    ov.querySelector(".p").style.display = ov.querySelector(".n").style.display = multi ? "" : "none";
  };
  const go = (d) => { if (list.length < 2) return; idx = (idx + d + list.length) % list.length; show(); };
  const open = (el) => {
    build();
    list = [...document.querySelectorAll("img")].filter(ok);
    idx = list.indexOf(el); if (idx < 0) { list = [el]; idx = 0; }
    show(); ov.classList.add("on"); document.body.classList.add("sfz-lock");
  };
  const close = () => { if (!ov) return; ov.classList.remove("on"); document.body.classList.remove("sfz-lock"); im.removeAttribute("src"); };
  document.addEventListener("click", (e) => {
    if (e.defaultPrevented || ov && ov.contains(e.target)) return;
    const el = e.target.closest && e.target.closest("img");
    if (!el || !ok(el)) return;
    e.preventDefault(); open(el);
  }, false);
  document.addEventListener("keydown", (e) => {
    if (!ov || !ov.classList.contains("on")) return;
    if (e.key === "Escape") close(); else if (e.key === "ArrowLeft") go(-1); else if (e.key === "ArrowRight") go(1);
  });
  let t0 = null;
  document.addEventListener("touchstart", (e) => { if (ov && ov.classList.contains("on") && e.touches.length === 1) t0 = e.touches[0].clientX; else t0 = null; }, { passive: true });
  document.addEventListener("touchend", (e) => { if (t0 == null) return; const d = e.changedTouches[0].clientX - t0; t0 = null; if (Math.abs(d) > 60) go(d < 0 ? 1 : -1); }, { passive: true });
  const mark = () => document.querySelectorAll("img").forEach((i) => { if (ok(i)) i.classList.add("sfz-t"); });
  window.addEventListener("load", () => setTimeout(mark, 300));
})();

// Правило для всех ребятишек (Жора, 25.12.2026): справа от говорящего ролика стоит герой в 3D, его можно крутить во все стороны, приближать и удалять;
// карусель с мирами, ангелами и гербом стоит ниже обоих. Модель: /nbn-zerkalo/img/geroi3d/<герой>.glb, картинка-заставка: /nbn-zerkalo/img/opros-3d/<герой>.webp.
(() => {
  if (window.__sf3d) return; window.__sf3d = 1;
  const me = document.currentScript, slug = me.dataset.geroj || (location.pathname.match(/\/(?:druzya|friends)\/([a-z0-9-]+)\/?$/) || [])[1];
  const run = () => {
    if (!slug) return;
    const st = document.createElement("style");
    st.textContent = `.g3d{min-width:0}.g3d .bx{position:relative;aspect-ratio:1;border-radius:14px;overflow:hidden;background:radial-gradient(circle at 50% 40%,#4b5674,#151a29 78%)}.g3d model-viewer{position:absolute;inset:0;width:100%;height:100%;--poster-color:transparent;background:transparent;touch-action:none;cursor:grab}.g3d model-viewer:active{cursor:grabbing}.g3d .kn{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:8px}.g3d .kn button{min-width:44px;min-height:44px;padding:6px 13px;border:1px solid #d9b25a99;border-radius:999px;background:#0000;color:#ffd27a;font:700 15px system-ui;cursor:pointer}.g3d .kn button:focus-visible{outline:3px solid #ffd27a;outline-offset:2px}.g3d .bx:fullscreen{aspect-ratio:auto;border-radius:0;width:100vw;height:100vh}.g3d .bx.max{position:fixed;inset:0;z-index:99999;aspect-ratio:auto;border-radius:0}.g3d .bx .x{display:none;position:absolute;right:12px;top:12px;z-index:2;min-width:48px;min-height:48px;border-radius:50%;border:1px solid #fff8;background:#000a;color:#fff;font:700 20px system-ui}.g3d .bx.max .x,.g3d .bx:fullscreen .x{display:block}
.duo.d3{grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important}.duo.d3>.vid{aspect-ratio:1!important}.d3n{margin-top:14px}.row3{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px;align-items:start;margin-bottom:12px}.row3>:first-child img{width:100%!important;max-width:100%!important;max-height:none!important;height:auto!important;border-radius:14px}.row3 .row{margin:0}@media(max-width:560px){.duo.d3,.row3{grid-template-columns:1fr!important}}`;
    document.head.append(st);
    const h = document.querySelector("h1"), name = ((h && h.firstChild && h.firstChild.textContent) || slug).trim();
    const box = document.createElement("div"); box.className = "g3d";
    box.innerHTML = `<div class="bx"><model-viewer src="/nbn-zerkalo/img/geroi3d/${slug}.glb" poster="/nbn-zerkalo/img/opros-3d/${slug}.webp" camera-controls auto-rotate rotation-per-second="24deg" auto-rotate-delay="1200" interaction-prompt="none" environment-image="neutral" exposure="1.2" shadow-intensity="1" min-camera-orbit="-Infinity 0deg 35%" max-camera-orbit="Infinity 180deg 320%" min-field-of-view="8deg" max-field-of-view="45deg" interpolation-decay="120" loading="lazy" ar ar-modes="webxr scene-viewer quick-look"></model-viewer><button type="button" class="x" aria-label="Закрыть">✕</button></div><div class="kn"><button type="button" data-k="+" aria-label="Приблизить">+</button><button type="button" data-k="-" aria-label="Удалить">−</button><button type="button" data-k="0">Прямо</button><button type="button" data-k="s" aria-pressed="false">Стоп</button><button type="button" data-k="f">Во весь экран</button><button type="button" data-k="p">Снимок</button></div>`;
    const mv = box.querySelector("model-viewer"), bx = box.querySelector(".bx"); mv.setAttribute("alt", name + " в 3D, можно крутить и приближать");
    const D = "0deg 80deg 105%", z = (k) => { try { const o = mv.getCameraOrbit(), r = o.radius * k; mv.cameraOrbit = `${o.theta}rad ${o.phi}rad ${r}m`; } catch {} };
    const close = () => { bx.classList.remove("max"); if (document.fullscreenElement) document.exitFullscreen(); }; box.querySelector(".x").onclick = close; addEventListener("keydown", (e) => e.key === "Escape" && close());
    box.querySelector(".kn").onclick = async (e) => {
      const b = e.target.closest("button"); if (!b) return; const k = b.dataset.k;
      if (k === "+") z(.78); else if (k === "-") z(1.28);
      else if (k === "0") { mv.cameraTarget = "auto auto auto"; mv.fieldOfView = "auto"; mv.cameraOrbit = D; mv.resetTurntableRotation && mv.resetTurntableRotation(0); }
      else if (k === "s") { const on = mv.hasAttribute("auto-rotate"); mv.toggleAttribute("auto-rotate", !on); b.textContent = on ? "Крутить" : "Стоп"; b.setAttribute("aria-pressed", on); }
      else if (k === "f") { if (bx.requestFullscreen) bx.requestFullscreen().catch(() => bx.classList.add("max")); else bx.classList.add("max"); }
      else if (k === "p") { try { const u = URL.createObjectURL(await mv.toBlob({ idealAspect: false })), a = document.createElement("a"); a.href = u; a.download = slug + "-3d.png"; a.click(); setTimeout(() => URL.revokeObjectURL(u), 9000); } catch {} }
    };
    const kuda = me.dataset.kuda && document.querySelector(me.dataset.kuda); if (kuda) { kuda.replaceChildren(box); }
    const duo = !kuda && document.querySelector(".duo"), sld = duo && duo.querySelector(".sld"), vid = duo && duo.querySelector(".vid");
    if (duo && vid) { duo.classList.add("d3"); if (sld) { duo.after(sld); sld.classList.add("d3n"); } vid.after(box); }
    else if (!kuda) {
      const bx1 = [...document.querySelectorAll(".box")].find((b) => /Знакомься/.test(b.textContent.slice(0, 60))) || document.querySelector(".box"), row = bx1 && bx1.querySelector(".row,.gal");
      if (!bx1) return;
      if (row) { const f = row.firstElementChild, g = document.createElement("div"), r1 = row.cloneNode(false); g.className = "row3"; row.before(g); r1.append(f); r1.classList.add("solo-p"); g.append(r1, box); if (!row.children.length) row.remove(); }
      else if ([...bx1.children].some((c) => c.matches("img,figure,a") || c.querySelector("img"))) { const c = [...bx1.children].find((c) => c.matches("img,figure,a") || c.querySelector("img")), g = document.createElement("div"), l = document.createElement("div"); g.className = "row3"; c.before(g); l.append(c); g.append(l, box); }
      else { const g = document.createElement("div"); g.append(box); g.style.maxWidth = "520px"; g.style.margin = "0 auto 12px"; const t = bx1.querySelector("h2"); t ? t.after(g) : bx1.prepend(g); }
    }
    if (!customElements.get("model-viewer") && !document.querySelector('script[src*="model-viewer"]')) { const s = document.createElement("script"); s.type = "module"; s.src = "https://cdn.jsdelivr.net/npm/@google/model-viewer@3.5.0/dist/model-viewer.min.js"; document.head.append(s); }
  };
  // Нет 3D-модели у героя — ничего не ставим, чтобы не было пустой рамки (27.12.2026).
  const go = () => { if (!slug || me.dataset.kuda) return run(); fetch(`/nbn-zerkalo/img/geroi3d/${slug}.glb`, { method: "HEAD" }).then((r) => { if (r.ok && !/text\/html/.test(r.headers.get("content-type") || "")) run(); }).catch(() => {}); };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", go) : go();
})();

// Studio Factura: кормушка на подоконнике в зимнем окне главной — прилетают воробьи и сойки,
// клюют зёрнышки и улетают. Уважает «меньше движения» в системе.
(() => {
  if (window.__sfFeeder) return; window.__sfFeeder = 1;
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const css = document.createElement("style");
  css.textContent = `.fd-wrap{position:absolute;right:22%;bottom:0;width:clamp(80px,9vw,124px);z-index:1;pointer-events:none}
.fd-wrap svg{width:100%;height:auto;display:block;filter:drop-shadow(0 6px 8px #0007)}
.fd-bird{position:absolute;left:0;top:0;width:clamp(38px,4.4vw,58px);z-index:1;pointer-events:none;will-change:transform}
.fd-bird svg{width:100%;height:auto;display:block;overflow:visible}
.fd-bird .wg{transform-box:fill-box;transform-origin:30% 20%}
.fd-bird.fly .wg{animation:fdFlap .14s ease-in-out infinite alternate}
.fd-bird.eat .hd{transform-box:fill-box;transform-origin:20% 80%;animation:fdPeck .7s ease-in-out infinite}
@keyframes fdFlap{from{transform:rotate(-38deg)}to{transform:rotate(26deg)}}
@keyframes fdPeck{0%,55%,100%{transform:rotate(0)}70%{transform:rotate(28deg)}}
@media (max-width:600px){.fd-wrap{right:8%}}`;
  document.head.append(css);
  // кормушка: деревянный домик с крышей и зёрнышками на подносе
  const FEEDER = `<svg viewBox="0 0 120 230" aria-hidden="true"><rect x="56" y="92" width="8" height="140" fill="#5a3a22"/><rect x="56" y="92" width="3" height="140" fill="#7a5233"/><path d="M50 228 h20" stroke="#f4f6fb" stroke-width="5" stroke-linecap="round"/><path d="M8 40 L60 8 L112 40 Z" fill="#7a4a2a"/><path d="M8 40 L60 8 L112 40" fill="none" stroke="#f4f6fb" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><rect x="18" y="40" width="7" height="40" fill="#6b4024"/><rect x="95" y="40" width="7" height="40" fill="#6b4024"/><rect x="6" y="78" width="108" height="12" rx="3" fill="#8a5631"/><rect x="6" y="88" width="108" height="5" rx="2" fill="#5e391f"/><g fill="#d9b25a"><ellipse cx="32" cy="77" rx="3" ry="1.8"/><ellipse cx="42" cy="76" rx="3" ry="1.8"/><ellipse cx="51" cy="77.5" rx="3" ry="1.8"/><ellipse cx="63" cy="76.5" rx="3" ry="1.8"/><ellipse cx="74" cy="77" rx="3" ry="1.8"/><ellipse cx="84" cy="76" rx="3" ry="1.8"/></g><g fill="#b98a3f"><ellipse cx="37" cy="78" rx="2.4" ry="1.5"/><ellipse cx="57" cy="78" rx="2.4" ry="1.5"/><ellipse cx="79" cy="78.2" rx="2.4" ry="1.5"/></g></svg>`;
  // птички смотрят вправо; клюв справа
  const SPARROW = `<svg viewBox="0 0 60 44" aria-hidden="true"><path d="M8 24 L0 18 L2 30 Z" fill="#6e4e30"/><ellipse cx="26" cy="27" rx="17" ry="12" fill="#a07a50"/><ellipse cx="28" cy="31" rx="12" ry="7" fill="#e2d2b4"/><path class="wg" d="M16 20 Q30 14 38 24 Q28 30 16 26 Z" fill="#7b5634" stroke="#4d3320" stroke-width="1"/><g class="hd"><circle cx="43" cy="17" r="9" fill="#8a6440"/><path d="M36 13 Q43 8 50 13 L49 16 Q43 13 37 16 Z" fill="#6a4b2e"/><ellipse cx="45" cy="20" rx="5" ry="3.4" fill="#efe4cf"/><circle cx="46" cy="15" r="1.7" fill="#111"/><path d="M51 17 L58 19 L51 21 Z" fill="#c9a24a"/></g><path d="M22 38 L21 44 M30 38 L31 44" stroke="#8a6a3a" stroke-width="1.6"/></svg>`;
  const JAY = `<svg viewBox="0 0 70 48" aria-hidden="true"><path d="M12 26 L0 20 L1 34 Z" fill="#1d1d22"/><ellipse cx="31" cy="28" rx="20" ry="13" fill="#c8a58c"/><ellipse cx="33" cy="33" rx="13" ry="7" fill="#e7d6c8"/><path class="wg" d="M18 20 Q34 13 44 25 Q32 31 18 27 Z" fill="#2a2a30"/><path class="wg" d="M30 18 Q37 17 41 22 L33 24 Z" fill="#3c78d8"/><path class="wg" d="M33 19 l2 5 M36 19 l1.5 4.5 M38.5 20.5 l1 3.5" stroke="#fff" stroke-width="1"/><path class="wg" d="M20 24 Q24 23 28 26 L22 27 Z" fill="#f4f1ea"/><g class="hd"><circle cx="50" cy="18" r="10" fill="#cfae96"/><path d="M42 12 Q50 5 58 12 L56 15 Q50 11 44 15 Z" fill="#e9ddd2"/><path d="M43 12 l3 2 M47 9 l2 3 M51 9 l1 3" stroke="#222" stroke-width="1"/><path d="M48 22 Q52 26 56 22" stroke="#111" stroke-width="2" fill="none"/><circle cx="53" cy="16" r="2" fill="#1a1a1a"/><circle cx="53.6" cy="15.4" r=".6" fill="#fff"/><path d="M59 17 L67 19 L59 21.5 Z" fill="#333"/></g><path d="M26 40 L25 47 M35 40 L36 47" stroke="#7a5c4a" stroke-width="1.8"/></svg>`;

  function mount(scene) {
    return; // нарисованная кормушка убрана: настоящая кормушка с птичками есть в зимнем ролике окна (по просьбе Жоры — только зимой)
    if (scene.querySelector(".fd-wrap")) return;
    const fw = document.createElement("div"); fw.className = "fd-wrap"; fw.innerHTML = FEEDER; scene.append(fw);
    if (RM) return;
    let busy = [false, false];
    const spot = (i) => { const s = scene.getBoundingClientRect(), f = fw.getBoundingClientRect(); return { x: f.left - s.left + f.width * (i ? 0.62 : 0.18), y: f.top - s.top + f.height * 0.34 }; };
    // в снежном ролике из Kling уже есть своя кормушка с птичками — нарисованную тогда прячем
    const live = () => { const v = scene.querySelector(".wx-vid.on"); return !!(v && /wx-snow2/.test(v.dataset.src || "")); };
    setInterval(() => { fw.style.display = live() ? "none" : ""; }, 1000);
    function visit() {
      if (live()) return;
      const free = busy[0] ? (busy[1] ? -1 : 1) : (busy[1] ? 0 : (Math.random() < .5 ? 0 : 1));
      if (free < 0 || document.hidden) return;
      busy[free] = true;
      const jay = Math.random() < 0.35;
      const b = document.createElement("div"); b.className = "fd-bird fly"; b.innerHTML = jay ? JAY : SPARROW;
      if (jay) b.style.width = "clamp(50px,5.8vw,78px)";
      scene.append(b);
      const W = scene.clientWidth, H = scene.clientHeight, bw = b.offsetWidth, bh = b.offsetHeight;
      const p = spot(free), tx = p.x - bw * 0.45, ty = p.y - bh * 0.92;
      const fromLeft = false, dir = -1;
      const top = Math.random() < 0.4, sx = top ? W * (0.55 + Math.random() * 0.4) : W + 20, sy = top ? -bh - 20 : Math.random() * H * 0.35;
      const ex = fromLeft ? W + 30 : -bw - 30, ey = Math.random() * H * 0.3 - 20;
      const f = `scaleX(${dir})`;
      const inn = b.animate([
        { transform: `translate(${sx}px,${sy}px) ${f}` },
        { transform: `translate(${(sx + tx) / 2}px,${Math.min(sy, ty) - H * 0.12}px) ${f}`, offset: .6 },
        { transform: `translate(${tx}px,${ty}px) ${f}` }], { duration: 2200 + Math.random() * 900, easing: "ease-out", fill: "forwards" });
      inn.onfinish = () => {
        b.classList.remove("fly"); b.classList.add("eat");
        setTimeout(() => {
          b.classList.remove("eat"); b.classList.add("fly");
          const d2 = 1, f2 = `scaleX(${d2})`, up = Math.random() < 0.4, ex2 = up ? W * (0.6 + Math.random() * 0.35) : W + 30;
          const out = b.animate([
            { transform: `translate(${tx}px,${ty}px) ${f2}` },
            { transform: `translate(${tx + d2 * W * 0.1}px,${ty - H * 0.25}px) ${f2}`, offset: .35 },
            { transform: `translate(${ex2}px,${up ? -bh - 30 : ey}px) ${f2}` }], { duration: 2000 + Math.random() * 800, easing: "ease-in", fill: "forwards" });
          out.onfinish = () => { b.remove(); busy[free] = false; };
        }, 2500 + Math.random() * 4000);
      };
    }
    const loop = () => { visit(); setTimeout(loop, 2600 + Math.random() * 4200); };
    setTimeout(loop, 1500);
  }
  let n = 0; const iv = setInterval(() => { const s = document.querySelector(".wx-scene"); if (s) { mount(s); clearInterval(iv); } else if (++n > 80) clearInterval(iv); }, 250);
})();

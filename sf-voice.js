// Studio Factura: «Голос из Вселенной» — первая заставка при входе на главную.
// Тихий спокойный голос звучит по нажатию «Войти во Вселенную» (браузеры не дают сайту говорить без касания),
// затем заставка мягко гаснет — и посетитель сразу на первой странице. Один раз за визит.
(() => {
  if (window.__sfVoice || window.top !== window) return; window.__sfVoice = 1;
  // Заставка ещё доделывается: пока по умолчанию выключена, посетитель сразу попадает на главную.
  // Посмотреть её можно по ссылке с ?intro=1
  if (!/[?&]intro=1/.test(location.search)) return;
  const TXT = "Дорогой друг! Я — голос из Вселенной. Мы проведём тебя в Миры Галактик и Вселенных… Всё, что ты здесь увидишь, создано с любовью — Голосом, который напел эту мелодию. Без Него ничего бы не было. Устраивайся поудобнее, дыши спокойно — наше путешествие начинается.";
  const SKEY = "sf-voice-seen";
  const ss = { get: (k) => { try { return sessionStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { sessionStorage.setItem(k, v); } catch {} } };
  if (ss.get(SKEY)) return;
  const can = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;

  const css = document.createElement("style");
  css.textContent = `#sf-vu{position:fixed;inset:0;z-index:2147483200;display:grid;place-items:center;padding:24px;color:#f2ece0;background:radial-gradient(ellipse at 50% 35%,#3a2f5c 0%,#15121c 60%,#07070f 100%);transition:opacity 1.6s ease}
#sf-vu.out{opacity:0;pointer-events:none}
#sf-vu::before{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(2px 2px at 12% 30%,#fffb 50%,transparent),radial-gradient(1.5px 1.5px at 78% 22%,#fffa 50%,transparent),radial-gradient(1.5px 1.5px at 60% 80%,#fff9 50%,transparent),radial-gradient(2px 2px at 30% 75%,#f6cf63cc 50%,transparent),radial-gradient(1.5px 1.5px at 90% 60%,#fff8 50%,transparent),radial-gradient(1px 1px at 45% 12%,#fff9 50%,transparent),radial-gradient(1.5px 1.5px at 20% 55%,#c9b8ffcc 50%,transparent),radial-gradient(1px 1px at 70% 45%,#fff8 50%,transparent);animation:vutw 6s ease-in-out infinite alternate}
@keyframes vutw{to{opacity:.55}}
#sf-vu .earth{position:absolute;inset:0;display:grid;grid-template-rows:1fr auto;transition:opacity 1.2s ease}#sf-vu .earth.out{opacity:0;pointer-events:none}#sf-vu .earth canvas{width:100%;height:100%;display:block}#sf-vu .eb{display:grid;gap:10px;justify-items:center;padding:0 16px 28px;text-align:center}#sf-vu .eb b{font:800 clamp(1.4rem,3.4vw,2rem)/1.2 Georgia,serif;color:#f6cf63}#sf-vu .eb .row{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}#sf-vu .eb button{border:1px solid #f6cf6388;background:#ffffff14;color:#fff;border-radius:999px;padding:10px 16px;font:800 .95rem system-ui,sans-serif;cursor:pointer;min-height:44px}#sf-vu .in.hid{opacity:0;pointer-events:none}#sf-vu .in{transition:opacity 1.2s ease}
#sf-vu .in{position:relative;max-width:760px;text-align:center;display:grid;gap:18px;justify-items:center}
#sf-vu small{letter-spacing:.22em;text-transform:uppercase;color:#c9b8ff;font:800 .85rem system-ui,sans-serif}
#sf-vu p{margin:0;font:600 clamp(1.25rem,3.6vw,2rem)/1.55 Georgia,"Times New Roman",serif;font-style:italic;text-wrap:balance}
#sf-vu.on p{animation:vuglow 3s ease-in-out infinite}@keyframes vuglow{50%{text-shadow:0 0 22px #c9b8ff99}}
#sf-vu .go{border:1px solid #e8c46a;background:#e8c46a;color:#1d1a14;border-radius:999px;padding:14px 26px;font:800 1.05rem system-ui,sans-serif;cursor:pointer;min-height:48px}
#sf-vu .go:hover{background:#f6dc8f}
#sf-vu .quiet{border:0;background:none;color:#c9b8ff;font:700 .95rem system-ui,sans-serif;cursor:pointer;text-decoration:underline;min-height:44px}
@media (prefers-reduced-motion:reduce){#sf-vu::before,#sf-vu.on p{animation:none}#sf-vu{transition:none}}`;
  document.head.append(css);

  const v = document.createElement("div"); v.id = "sf-vu"; v.setAttribute("role", "dialog"); v.setAttribute("aria-label", "Голос из Вселенной");
  const earthOff = (() => { try { return localStorage.getItem("sf-earth-off") === "1"; } catch { return false; } })();
  v.innerHTML = (earthOff ? "" : `<div class="earth"><canvas aria-label="Сотворение Мира: из ниоткуда прилетают ноты, собираются в золотую пластинку, а она превращается в Землю"></canvas><div class="eb"><b>Сотворение Мира</b><div class="row"><button type="button" data-e="mus">🎵 С музыкой</button><button type="button" data-e="skip">Пропустить ›</button><button type="button" data-e="off">Больше не показывать</button></div></div><audio src="/nbn-zerkalo/media/earth-born.mp3" preload="none"></audio></div>`) + `<div class="in${earthOff ? "" : " hid"}"><small>✨ Голос из Вселенной</small><p>${TXT}</p><button type="button" class="go">✨ Войти во Вселенную</button>${can ? '<button type="button" class="quiet">Войти без голоса</button>' : ""}</div>`;
  (document.body || document.documentElement).append(v);
  const goBtn = v.querySelector(".go"); try { goBtn.focus({ preventScroll: true }); } catch {}
  const E = v.querySelector(".earth"), IN = v.querySelector(".in");
  let earthDone = !E;
  function toVoice() { if (earthDone) return; earthDone = true; E.classList.add("out"); IN.classList.remove("hid"); setTimeout(() => { E.remove(); try { goBtn.focus({ preventScroll: true }); } catch {} }, 1300); }
  if (E) {
    const cv = E.querySelector("canvas"), g = cv.getContext("2d"), au = E.querySelector("audio"); let W = 0, H = 0, R = 0; const dpr = Math.min(2, devicePixelRatio || 1);
    const N = 520, GL = ["♪", "♫", "♩", "♬"], P = [], rnd = (a, b) => a + Math.random() * (b - a);
    const size = () => { const r = cv.getBoundingClientRect(); W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0); R = Math.min(W, H) * 0.32; };
    for (let i = 0; i < N; i++) { const y = 1 - 2 * (i + .5) / N, r = Math.sqrt(1 - y * y), th = i * 2.399963; P.push({ sx: Math.cos(th) * r, sy: y, sz: Math.sin(th) * r, da: Math.random() * 6.283, dr: .18 + .82 * Math.sqrt(Math.random()), ox: rnd(-1.6, 1.6), oy: rnd(-1.4, 1.4), g: GL[i % 4], note: i % 9 === 0 }); }
    let t0 = performance.now(); const T1 = 3.2, T2 = 5.2, T3 = 7.6; const ease = (x) => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x);
    const frame = (now) => {
      if (!E.isConnected) return; const t = (now - t0) / 1000; g.clearRect(0, 0, W, H); const cx = W / 2, cy = H / 2;
      const k1 = ease(t / T1), k2 = ease((t - T1) / (T2 - T1)), k3 = ease((t - T2) / (T3 - T2)), rot = t * 0.6;
      const gl = g.createRadialGradient(cx, cy, 0, cx, cy, R * 1.4); gl.addColorStop(0, `rgba(246,207,99,${0.10 + 0.15 * k2})`); gl.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gl; g.fillRect(0, 0, W, H);
      if (k2 > 0 && k3 < 1) { g.save(); g.globalAlpha = (1 - k3) * .9; g.beginPath(); g.arc(cx, cy, R * .16, 0, 7); g.fillStyle = "#d9412b"; g.fill(); g.restore(); }
      for (const p of P) {
        const a = p.da + rot * 1.6, dx = Math.cos(a) * p.dr * R, dy = Math.sin(a) * p.dr * R;
        const ca = Math.cos(rot), sa = Math.sin(rot), X = p.sx * ca + p.sz * sa, Z = -p.sx * sa + p.sz * ca, bx = X * R, by = p.sy * R, depth = (Z + 1) / 2;
        const fx = p.ox * W * .6, fy = p.oy * H * .6; let x, y, al, sz;
        if (t < T1) { x = fx + (dx - fx) * k1; y = fy + (dy - fy) * k1; al = Math.min(1, t * 1.5); sz = p.note ? 16 : 2.2; }
        else { x = dx + (bx - dx) * k3; y = dy + (by - dy) * k3; al = 1 - (k3 * (1 - depth)) * .75; sz = (p.note && k3 < .5) ? 16 * (1 - k3 * 2) : 1.6 + 1.6 * depth * k3 + .6; }
        g.globalAlpha = al;
        if (p.note && sz > 3) { g.fillStyle = "#f6cf63"; g.font = `700 ${sz}px serif`; g.fillText(p.g, cx + x - sz / 3, cy + y + sz / 3); }
        else { g.fillStyle = k3 > 0 ? `rgb(${246 - 30 * (1 - depth) | 0},${207 - 40 * (1 - depth) | 0},99)` : "#f6cf63"; g.beginPath(); g.arc(cx + x, cy + y, Math.max(.6, sz), 0, 7); g.fill(); }
      }
      g.globalAlpha = 1; requestAnimationFrame(frame);
    };
    size(); addEventListener("resize", size); requestAnimationFrame(frame);
    let auto = setTimeout(toVoice, (T3 + 2.4) * 1000);
    E.addEventListener("click", (e) => {
      const a = e.target.closest("button")?.dataset.e; if (!a) return; e.stopPropagation();
      if (a === "mus") { clearTimeout(auto); t0 = performance.now(); au.currentTime = 0; au.play().catch(() => {}); auto = setTimeout(toVoice, 16000); e.target.textContent = "🎵 Играет…"; }
      if (a === "skip") { clearTimeout(auto); au.pause(); toVoice(); }
      if (a === "off") { try { localStorage.setItem("sf-earth-off", "1"); } catch {} clearTimeout(auto); au.pause(); toVoice(); }
    });
    v._stopAudio = () => { try { au.pause(); } catch {} };
  }


  let gone = false;
  const close = (delay) => { if (gone) return; gone = true; ss.set(SKEY, "1"); setTimeout(() => { v.classList.add("out"); setTimeout(() => v.remove(), 1700); }, delay); };
  function pickVoice() { const vs = speechSynthesis.getVoices().filter((x) => /^ru/i.test(x.lang)); return vs.find((x) => /female|жен|milena|irina|svetlana|google/i.test(x.name)) || vs[0] || null; }
  function enter(withVoice) {
    if (gone) return; if (!earthDone) { toVoice(); return; } if (v._stopAudio && withVoice) v._stopAudio();
    if (withVoice && can) {
      try {
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(TXT); u.lang = "ru-RU"; const vo = pickVoice(); if (vo) u.voice = vo;
        u.rate = 0.82; u.pitch = 0.95; u.volume = 0.6;   // тихо и спокойно
        v.classList.add("on"); speechSynthesis.speak(u);
      } catch {}
      close(2600);   // голос продолжает звучать, а заставка мягко гаснет над первой страницей
    } else close(0);
  }
  goBtn.onclick = (e) => { e.stopPropagation(); enter(true); };
  const q = v.querySelector(".quiet"); if (q) q.onclick = (e) => { e.stopPropagation(); enter(false); };
  v.addEventListener("keydown", (e) => { if (e.key === "Escape") { if (!earthDone) toVoice(); else enter(false); } });
  if (can) speechSynthesis.getVoices();
})();

/* Реакции Вселенной вместо лайков и дизлайков. Подключение: <script src="/nbn-zerkalo/sf-reakcii.js" defer></script>
   Встаёт внизу страницы (перед «Продолжить…»). У нас нет «не нравится» — есть «Есть совет». */
(function () {
  if (document.getElementById("sf-reak")) return;
  const RS = [
    ["vosh", "voshishchayus", "Восхищаюсь"], ["udiv", "udivil", "Удивил!"], ["polez", "polezno", "Полезно"], ["spas", "spasibo", "Спасибо"],
    ["podd", "podderzhivayu", "Поддерживаю"], ["nast", "nastavnik", "Беру в наставники"], ["drug", "drug", "В друзья"],
    ["obed", "obedinitsya", "Объединиться"], ["sovet", "sovet", "Есть совет"], ["podel", "podelitsya", "Поделиться добром"],
  ];
  const page = location.pathname.replace(/index\.html$/, "") || "/";
  const KEY = "sf_reak_" + page;
  const ld = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const sv = (v) => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} };
  let mine = ld(), counts = {};
  const css = document.createElement("style");
  css.textContent = `#sf-reak{max-width:900px;margin:24px auto 8px;padding:14px 16px;border-radius:16px;border:1px solid rgba(127,127,127,.28);background:rgba(127,127,127,.08);color:inherit;font:inherit;box-sizing:border-box;width:calc(100% - 32px)}
#sf-reak h3{margin:0 0 4px;font-size:17px}#sf-reak p{margin:0 0 10px;opacity:.7;font-size:14px}
#sf-reak .g{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:8px}
#sf-reak button{display:flex;align-items:center;justify-content:flex-start;gap:8px;width:100%;box-sizing:border-box;padding:4px 10px 4px 4px;border-radius:999px;border:2px solid rgba(127,127,127,.3);background:rgba(255,255,255,.05);color:inherit;font:700 14px/1 system-ui,sans-serif;cursor:pointer;min-height:44px;transition:transform .15s}
#sf-reak button:active{transform:scale(.94)}#sf-reak button[aria-pressed=true]{border-color:#f6cb5c;background:rgba(246,203,92,.16)}
#sf-reak img,#sf-reak .em{width:34px;height:34px;border-radius:50%;flex:none;display:grid;place-items:center;font-size:22px}
#sf-reak b{font-variant-numeric:tabular-nums;opacity:.85;min-width:1ch}
#sf-reak .t{white-space:nowrap;flex:1;text-align:left}@media (max-width:520px){#sf-reak .g{grid-template-columns:repeat(auto-fill,minmax(64px,1fr))}#sf-reak .t{display:none}#sf-reak button{padding-right:12px}}
#sf-reak .msg{margin-top:8px;font-size:14px;opacity:.85}`;
  document.head.appendChild(css);
  const box = document.createElement("section"); box.id = "sf-reak"; box.setAttribute("aria-label", "Реакции");
  box.innerHTML = "<h3>Что ты чувствуешь?</h3><p>У нас нет «не нравится» — если есть что улучшить, нажми «Есть совет».</p><div class='g'></div><div class='msg' hidden></div>";
  const g = box.querySelector(".g"), msg = box.querySelector(".msg");
  RS.forEach(([id, img, t, em]) => {
    const b = document.createElement("button"); b.type = "button"; b.dataset.r = id; b.title = t; b.setAttribute("aria-label", t);
    b.innerHTML = (img ? `<img src="/nbn-zerkalo/img/reakcii/${img}.webp" alt="" width="34" height="34" loading="lazy">` : `<span class="em">${em}</span>`) + `<span class="t">${t}</span><b></b>`;
    g.append(b);
  });
  function paint() { g.querySelectorAll("button").forEach((b) => { const r = b.dataset.r; b.setAttribute("aria-pressed", !!mine[r]); b.querySelector("b").textContent = counts[r] ? counts[r] : ""; }); }
  function say(t) { msg.hidden = false; msg.innerHTML = t; clearTimeout(say.t); say.t = setTimeout(() => (msg.hidden = true), 6000); }
  g.addEventListener("click", async (e) => {
    const b = e.target.closest("button"); if (!b) return; const r = b.dataset.r, on = !mine[r];
    if (on) mine[r] = 1; else delete mine[r]; sv(mine); counts[r] = Math.max(0, (counts[r] || 0) + (on ? 1 : -1)); paint();
    if (on && r === "podel") { const d = { title: document.title, url: location.href }; try { if (navigator.share) await navigator.share(d); else { await navigator.clipboard.writeText(location.href); say("Ссылка скопирована — отправь её тому, кому это поможет 💌"); } } catch (er) {} }
    if (on && r === "sovet") say('Спасибо! Напиши свой совет в <a href="/nbn-zerkalo/otzyvy/" style="color:#f6cb5c">Отзывах</a> — Жора читает каждый.');
    if (on && r === "nast") say("Мастер этой Вселенной добавлен в твои наставники 🏮");
    if (on && r === "drug") say("Теперь вы друзья! 🤝");
    if (on && r === "obed") say("Ты в кругу тех, кому это интересно 🧩");
    try { const res = await fetch("/api/reakcii", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ p: page, r, on }) }); const j = await res.json(); if (j && typeof j.n === "number") { counts[r] = j.n; paint(); } } catch (er) {}
  });
  const place = () => { const nx = document.getElementById("sf-next"); if (nx) nx.before(box); else (document.querySelector(".wrap,main") || document.body).append(box); paint(); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(place, 50)); else setTimeout(place, 50);
  fetch("/api/reakcii?p=" + encodeURIComponent(page)).then((r) => r.json()).then((j) => { counts = (j && j.counts) || {}; paint(); }).catch(() => {});
})();

// Studio Factura: игра «Найди Масяню!» — кошка Масяня прячется на страницах сайта.
// На каждой странице она ненадолго выглядывает из-за края экрана; кто нажал — нашёл.
(() => {
  if (window.__sfMasya || window.top !== window) return; window.__sfMasya = 1;
  const PAGES = [
    ["/", "Главная"], ["/nbn-zerkalo/viktorina/", "Викторина"], ["/nbn-zerkalo/kosmos/", "Космос"], ["/nbn-zerkalo/proekty/", "Проекты"],
    ["/nbn-zerkalo/ii/", "ИР-помощники"], ["/nbn-zerkalo/sovety/", "Мудрые советы"], ["/nbn-zerkalo/mastera/", "Мастера"], ["/nbn-zerkalo/narody/", "Народы"],
    ["/nbn-zerkalo/redaktor/", "Редактор"], ["/nbn-zerkalo/figurki/", "Фигурки"], ["/nbn-zerkalo/neveroyatno/", "Невероятно"], ["/nbn-zerkalo/3d/", "3D-Вселенная"],
    ["/nbn-zerkalo/perevodchik/", "Переводчик"], ["/nbn-zerkalo/zashchita/", "Защита"], ["/nbn-zerkalo/dva-korolya/", "Два короля"], ["/nbn-zerkalo/myachi/", "Мячи"],
    ["/nbn-zerkalo/obrazy/", "Образы"], ["/nbn-zerkalo/otlichiya/", "Отличия"], ["/nbn-zerkalo/sotvorenie/", "Сотворение Мира"], ["/nbn-zerkalo/okna/", "Окна"], ["/nbn-zerkalo/podpisi/", "Подписи"], ["/nbn-zerkalo/kontakty/", "Контакты"], ["/nbn-zerkalo/slova/", "Меткие слова"], ["/nbn-zerkalo/istorii/", "Невыдуманные истории"], ["/nbn-zerkalo/obeshchaniya/", "Обещания"], ["/nbn-zerkalo/memory-stones/", "Камешки"], ["/nbn-zerkalo/veterinar/", "Ветеринар"], ["/nbn-zerkalo/angely/", "Ангелы"], ["/nbn-zerkalo/vezhlivost/", "Вежливость"], ["/nbn-zerkalo/professionaly/", "Профессионалы"], ["/nbn-zerkalo/glaza/", "Открытые глаза"], ["/nbn-zerkalo/risk/", "Риск"], ["/nbn-zerkalo/finansy/", "Финансы"], ["/nbn-zerkalo/sport/", "Спорт"],
  ];
  const BADGES = [[5, "🥉 Юный следопыт"], [10, "🥈 Друг кошек фараонов"], [20, "🏆 Хранитель тайны Масяни"]];
  const KEY = "sf-masya-found";
  const load = () => { try { const v = JSON.parse(localStorage.getItem(KEY) || "[]"); return Array.isArray(v) ? v : []; } catch { return []; } };
  const save = (a) => { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch {} };
  let path = location.pathname.replace(/index\.html$/, ""); if (!path.endsWith("/")) path += "/";
  const page = PAGES.find((p) => p[0] === path);
  const badgeOf = (n) => { let b = ""; for (const [k, t] of BADGES) if (n >= k) b = t; return b; };

  const css = document.createElement("style");
  css.textContent = `.sfm{position:fixed;z-index:2147482990;width:64px;height:64px;padding:0;border:3px solid #e8c46a;border-radius:50%;background:#2a2320 url(/nbn-zerkalo/img/masya-peek.webp) center/cover;box-shadow:0 4px 14px #0005;cursor:pointer;transition:transform .7s cubic-bezier(.3,1.4,.5,1)}
.sfm.r{right:0;transform:translateX(120%) rotate(-25deg)}.sfm.r.on{transform:translateX(38%) rotate(-25deg)}
.sfm.b{bottom:0;transform:translateY(120%)}.sfm.b.on{transform:translateY(40%)}
.sfm:focus-visible{outline:3px solid #fff;outline-offset:2px}
.sfm-note{position:fixed;right:12px;bottom:70px;z-index:2147482991;max-width:300px;background:#1d1a14;color:#f6e7c1;border-radius:14px;padding:12px 15px;font:600 15px/1.4 system-ui,sans-serif;box-shadow:0 6px 20px #0005}
.sfm-note b{color:#e8c46a}
@media (prefers-reduced-motion:reduce){.sfm{transition:none}}
@media print{.sfm,.sfm-note{display:none}}`;
  document.head.append(css);

  function note(html) {
    const n = document.createElement("div"); n.className = "sfm-note"; n.setAttribute("role", "status"); n.setAttribute("translate", "no");
    n.innerHTML = html; document.body.append(n); setTimeout(() => n.remove(), 6500);
  }

  // прогресс на главной
  function paintProgress() {
    const box = document.getElementById("masya-progress"); if (!box) return;
    const f = load(), n = PAGES.filter((p) => f.includes(p[0])).length;
    box.replaceChildren();
    const h = document.createElement("p"); h.className = "mg-count";
    h.textContent = `Найдено: ${n} из ${PAGES.length}` + (badgeOf(n) ? ` · ${badgeOf(n)}` : "");
    const ul = document.createElement("div"); ul.className = "mg-list";
    for (const [p, t] of PAGES) { const a = document.createElement("a"); a.href = p; a.textContent = (f.includes(p) ? "🐾 " : "· ") + t; if (f.includes(p)) a.className = "ok"; ul.append(a); }
    box.append(h, ul);
  }

  function start() {
    paintProgress(); let tries = 0; const iv = setInterval(() => { if (document.querySelector('#masya-progress:empty')) paintProgress(); if (++tries > 20) clearInterval(iv); }, 700);
    if (!page || load().includes(page[0])) return;
    let h = 0; for (const ch of page[0]) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const side = h % 3 === 0 ? "b" : "r";
    const el = document.createElement("button"); el.type = "button"; el.className = "sfm " + side; el.setAttribute("translate", "no");
    el.setAttribute("aria-label", "Здесь спряталась кошка Масяня — нажми, чтобы найти её!"); el.title = "Мур? 🐾";
    if (side === "r") el.style.top = (22 + (h % 50)) + "%"; else el.style.right = (18 + (h % 45)) + "%";
    document.body.append(el);
    const need = 0.25 + ((h >> 3) % 50) / 100; // на какой глубине страницы она выглянет
    let shown = false, hideT = 0, nextAt = 0;
    const peek = () => {
      if (shown || Date.now() < nextAt) return; shown = true; el.classList.add("on");
      hideT = setTimeout(() => { el.classList.remove("on"); shown = false; nextAt = Date.now() + 15000; }, 6000);
    };
    const check = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      if (max < 200 || scrollY / max >= need) peek();
    };
    addEventListener("scroll", check, { passive: true });
    setTimeout(check, 9000 + (h % 9000));
    el.onclick = () => {
      clearTimeout(hideT); removeEventListener("scroll", check);
      const f = load(); if (!f.includes(page[0])) f.push(page[0]); save(f);
      const n = PAGES.filter((p) => f.includes(p[0])).length;
      el.style.transform = side === "r" ? "translateX(-20%) scale(1.3)" : "translateY(-30%) scale(1.3)";
      setTimeout(() => el.remove(), 900);
      const b = BADGES.find(([k]) => k === n);
      note(`<b>Мур! Масяня найдена!</b> 🐾<br>Найдено ${n} из ${PAGES.length}.` + (b ? `<br>Новый значок: <b>${b[1]}</b>` : n < PAGES.length ? "<br>Она прячется и на других страницах…" : ""));
      paintProgress();
    };
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();

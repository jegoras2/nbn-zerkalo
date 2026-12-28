// Studio Factura: кнопки-инструкции слева (как номера страниц справа). «Нажмите кнопку номер 1 слева» — и раскроется инструкция.
(() => {
  if (window.__sfHelp || window.top !== window || document.documentElement.classList.contains("in-win")) return; window.__sfHelp = 1;
  const H = [
    ["🧭", "Как пользоваться сайтом", [
      "?pg|Справа — номера страниц главной. Нажмите цифру, чтобы перейти на нужную страницу.",
      "Слева — эти кнопки с инструкциями. Нажмите номер — инструкция раскроется.",
      "?all|Кнопка «Все Вселенные» вверху показывает список всех Вселенных. Нажмите на любую — она откроется.",
      "?sh|Шурик и Ляля сидят на страницах. Нажмите на них — они что-нибудь скажут. Крестик прячет их.",
      "Что нового на сайте — на странице <a href=\"/nbn-zerkalo/novosti/\" style=\"color:#5bc0d4;font-weight:800\">«🆕 Новости Вселенной»</a>.",
      "Кнопка с флажком 🌐 слева вверху, над этими кнопками, меняет язык сайта."]],
    ["🎵", "Как создать песню в Suno", [
      "Откройте <a href=\"https://suno.com/create\" target=\"_blank\" rel=\"noopener\" style=\"color:#5bc0d4;font-weight:800\">suno.com ↗</a> и войдите. Выберите режим Custom (свой текст).",
      "Скопируйте на нашем сайте Lyrics (слова) кнопкой «Копировать» и вставьте в поле Lyrics.",
      "Скопируйте Style of Music и вставьте в поле Style.",
      "Вместо [Имя] впишите настоящее имя — иначе Suno так и споёт «Имя».",
      "Нажмите Create. Готовую песню откройте → Share → скопируйте ссылку и вставьте на нашем сайте.",
      "Для музыки без слов включите переключатель Instrumental и оставьте Lyrics пустым."]],
    ["🎨", "Как сделать картинку в Arena", [
      "Откройте <a href=\"https://arena.ai/\" target=\"_blank\" rel=\"noopener\" style=\"color:#5bc0d4;font-weight:800\">arena.ai ↗</a> и выберите создание картинки.",
      "Скопируйте задумку на нашем сайте или на странице «Все задумки» кнопкой «Копировать».",
      "Лучше всегда прикрепляйте картинку-образец значком скрепки (фото питомца, Шурика, Лялю, готовую фигурку): так генератор точнее передаст то, что вам нужно.",
      "Вставьте задумку и нажмите отправить. Выберите лучший вариант и скачайте его.",
      "Фото близких людей в Arena лучше не загружать. Arena — чужой сервис: загруженное фото уходит на его серверы, его могут сохранить, показать другим (Arena публикует сравнения картинок) или использовать для обучения моделей. Так может пострадать ваша приватность и приватность ваших близких. Лицо в коре дерева делается прямо у нас на сайте: здесь не нужно регистрироваться, фото никуда не отправляется, ни к какому имени или аккаунту не привязывается и остаётся только у вас."]],
    ["🧊", "Как сделать 3D-модель и поставить её в комнату", [
      "Сделайте картинку на белом фоне без тени (в задумке это уже написано).",
      "Откройте <a href=\"https://www.tripo3d.ai/\" target=\"_blank\" rel=\"noopener\" style=\"color:#5bc0d4;font-weight:800\">tripo3d.ai ↗</a>, загрузите картинку и создайте 3D-модель. Скачайте файл .glb.",
      "На нашем сайте нажмите «🧊 3D» — модель можно крутить пальцем и приближать.",
      "На телефоне нажмите «Поставить в комнату» — модель появится у вас дома через камеру."]],
    ["🪨", "Как положить камешек для своего питомца", [
      "Откройте «Камешки питомцев» и спуститесь к «Положить свой камешек».",
      "Напишите имя, годы жизни, историю и имя доктора, который лечил.",
      "Загрузите фото — фон уберётся сам. Если криво, нажмите «✨ Вырезать точнее» или поправьте кисточкой.",
      "По «5 шагам» сделайте фигурку из драгоценного камня в Arena и 3D в Tripo.",
      "Не гонитесь за точным внешним сходством: выберите «Каким он был» — весёлым, ласковым, мудрым. Важнее передать характер и настроение.",
      "Порядок камешков можно менять: «✋ Переставить камешки»."]],
    ["🌳", "Как посадить деревце памяти (откроется в ближайшее время)", [
      "Откройте «Дерево жизни». Нажмите «👴 Для дедушки» или «👵 Для бабушки».",
      "Загрузите фото — можно старое. Кнопка «✨ Улучшить старое фото» сделает его чётче.",
      "Нажмите «🌱 Посадить». Добавляйте листики-воспоминания — деревце растёт.",
      "Посадили два деревца? Выберите «💞 Соединить» — ветви переплетутся, зазвучат песни.",
      "Во вкладке «🖼 Лик памяти в дереве» выберите дерево и загрузите портрет: ветерок сдует одуванчики, пылинки соберутся в образ, он споёт песню и перейдёт в дерево — лицо останется в коре.",
      "Во вкладке «🎙 Живое наследие» запишите рассказы старших и сохраните настоящие записи голоса и любимые слова близкого — их прочитает тёплый голос, который можно подстроить.",
      "Фото никуда не отправляются — всё остаётся только у вас."]],
    ["🥽", "Как смотреть фото и видео 360° в VR", [
      "Откройте «Смотрелку 360° и VR» и выберите своё 360°-фото или видео.",
      "Водите пальцем или нажмите «📱 Поворачивать телефоном» и поворачивайтесь сами.",
      "Нажмите «🥽 Очки VR», поверните телефон боком и вставьте в очки VR."]],
    ["💬", "Если что-то не получается", [
      "Обновите страницу: потяните её вниз на телефоне или нажмите F5 на компьютере.",
      "Закройте вкладку и откройте сайт заново.",
      "Спросите Шурика: кнопка «💬 Спросить Шурика» справа внизу — он ответит сразу.",
      "Напишите в поддержку: <a href=\"mailto:support@studiofactura.com\" style=\"color:#5bc0d4;font-weight:800\">support@studiofactura.com</a> — расскажите, что нажимали, и пришлите скриншот."]]
  ];
  const st = document.createElement("style");
  st.textContent = `.hp-nav{position:fixed;left:12px;top:50%;transform:translateY(-50%);z-index:60;display:flex;flex-direction:column;gap:8px}
.hp-nav button{width:54px;height:54px;border-radius:50%;border:2px solid #5bc0d4;background:#12303a;color:#fff;font:800 20px/1 system-ui,sans-serif;cursor:pointer;box-shadow:0 6px 16px -8px #000a;transition:transform .15s;position:relative}
.hp-nav button small{position:absolute;right:-4px;top:-4px;font-size:15px;line-height:1}
.hp-nav button:hover{transform:scale(1.08)}.hp-nav button[aria-expanded="true"]{background:#5bc0d4;color:#06222a}
.hp-nav .hp-q{width:54px;text-align:center;color:#5bc0d4;font:800 12px/1.1 system-ui,sans-serif;text-shadow:0 1px 3px #000}
.hp-box{position:fixed;left:78px;top:50%;transform:translateY(-50%);z-index:61;width:min(440px,calc(100vw - 96px));max-height:calc(100vh - 40px);overflow:auto;background:#0f2128;color:#eef6f8;border:2px solid #5bc0d4;border-radius:20px;padding:18px 20px;box-shadow:0 20px 60px -10px #000c;font:16px/1.5 system-ui,sans-serif}
.hp-box h3{margin:0 34px 10px 0;font-size:20px;line-height:1.25}.hp-box ol{margin:0;padding-left:22px;display:grid;gap:8px}.hp-box .hp-x{position:absolute;right:10px;top:10px;width:34px;height:34px;border-radius:50%;border:0;background:#5bc0d4;color:#06222a;font:800 18px/34px system-ui;cursor:pointer}
.hp-box .hp-n{display:inline-grid;place-items:center;width:30px;height:30px;border-radius:50%;background:#5bc0d4;color:#06222a;font-weight:800;margin-right:8px}
body.has-help .rail.l{left:78px!important}
@media(max-width:700px){.hp-nav{left:4px;gap:4px}.hp-nav button{width:32px;height:32px;font-size:14px;border-width:1.5px;opacity:.92}.hp-nav button small{display:none}.hp-nav .hp-q{width:32px;font-size:9px}.hp-box{left:42px;width:calc(100vw - 54px)}}
.hp-nav .sfl-btn{position:static!important;width:54px;padding:6px 0!important;font:800 12px/1.15 system-ui,sans-serif!important;white-space:normal;border-radius:14px!important;border:2px solid #f6cb5c!important;margin-bottom:4px}
body.has-help .sfl-pop,body.has-help .sfl-note{left:78px!important;bottom:auto!important;top:12px!important}
@media(max-width:700px){.hp-nav .sfl-btn{width:32px;font-size:9px!important;padding:3px 0!important;border-width:1.5px!important}body.has-help .sfl-pop,body.has-help .sfl-note{left:42px!important}}
.sfl-btn.sfl-top{top:calc(10px + env(safe-area-inset-top,0px))!important;bottom:auto!important;left:12px!important}
@media print{.hp-nav,.hp-box{display:none}}`;
  document.head.append(st);
  const nav = document.createElement("nav"); nav.className = "hp-nav"; nav.setAttribute("aria-label", "Инструкции");
  nav.innerHTML = '<div class="hp-q">Как?</div>';
  const box = document.createElement("div"); box.className = "hp-box"; box.hidden = true; box.setAttribute("role", "dialog");
  let open = -1;
  const close = () => { box.hidden = true; open = -1; nav.querySelectorAll("button").forEach(b => b.setAttribute("aria-expanded", "false")); };
  H.forEach(([ic, t, steps], i) => {
    const b = document.createElement("button"); b.type = "button"; b.dataset.free = "1";
    b.innerHTML = (i + 1) + "<small>" + ic + "</small>"; b.title = "Инструкция " + (i + 1) + ": " + t; b.setAttribute("aria-label", b.title); b.setAttribute("aria-expanded", "false");
    b.onclick = () => {
      if (open === i) return close();
      open = i; nav.querySelectorAll("button").forEach((x, k) => x.setAttribute("aria-expanded", String(k === i)));
      box.innerHTML = '<button type="button" class="hp-x" aria-label="Закрыть">×</button><h3><span class="hp-n">' + (i + 1) + "</span>" + ic + " " + t + "</h3><ol>" + steps.map(s => { const m = s.match(/^\?(\w+)\|(.*)$/); if (!m) return s; const ok = m[1] === "pg" ? !!document.querySelector(".pg-nav,.rail.r") : m[1] === "all" ? [...document.querySelectorAll("a,button")].some(e => /Все Вселенные/i.test(e.textContent)) : !!document.querySelector(".sh-sit") && !/^\/(derevo|kameshki|memory-stones|pamyat)(\/|$)/.test(location.pathname); return ok ? m[2] : null; }).filter(Boolean).map(s => "<li>" + s + "</li>").join("") + "</ol>";
      box.querySelector(".hp-x").onclick = close; box.hidden = false; box.setAttribute("aria-label", t);
    };
    nav.append(b);
  });
  addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  document.addEventListener("click", e => { if (!box.hidden && !box.contains(e.target) && !nav.contains(e.target)) close(); });
  // Кнопка языка видна всегда (Жора 23.12: «на первой нет выбора языков») — в меню «Как?» её не прячем, ставим слева вверху.
  const grab = () => { const b = document.querySelector(".sfl-btn"); if (b) b.classList.add("sfl-top"); };
  // Боковые кружки-навигаторы (слева «Как?», справа номера разделов) не должны налезать на текст:
  // на планшетах и складных телефонах кружки поменьше, а у страницы появляются поля под них.
  const fit = document.createElement("style");
  fit.textContent = `@media(min-width:701px) and (max-width:1279px){body .hp-nav{left:6px;gap:6px}body .hp-nav button{width:40px;height:40px;font-size:16px}body .hp-nav .sfl-btn{width:40px!important;font-size:10px!important;padding:4px 0!important}body.has-help{padding-left:52px}body .pg-nav{right:6px;gap:6px}body .pg-nav button{width:40px;height:40px;font-size:16px}body:has(>.pg-nav:not([hidden])){padding-right:52px}}
@media(max-width:700px){body.has-help{padding-left:38px}body:has(>.pg-nav:not([hidden])){padding-right:38px}}`;
  document.head.append(fit);
  // На телефонах и планшетах (до 1280px) кружки прячутся за краем экрана, чтобы не закрывать текст:
  // остаётся узкий язычок — нажал, и кружки выехали; через 8 секунд без нажатий уезжают обратно.
  const tabCss = document.createElement("style");
  tabCss.textContent = `@media(max-width:1279px){body.has-help{padding-left:0!important}body:has(>.pg-nav:not([hidden])){padding-right:0!important}
.hp-nav,.pg-nav{transition:transform .25s,opacity .25s}
html:not(.hp-open) .hp-nav{transform:translate(-130%,-50%)!important;opacity:0;pointer-events:none}
html:not(.pg-open) .pg-nav{transform:translate(130%,-50%)!important;opacity:0;pointer-events:none}
.rl-tab{position:fixed;top:50%;transform:translateY(-50%);z-index:62;width:24px;height:70px;padding:0;border:2px solid #5bc0d4;background:#0f2128e6;color:#5bc0d4;font:800 15px/1 system-ui,sans-serif;display:grid;place-items:center;cursor:pointer;box-shadow:0 4px 14px #0008}
.rl-tab.l{left:0;border-left:0;border-radius:0 14px 14px 0}.rl-tab.r{right:0;border-right:0;border-radius:14px 0 0 14px;border-color:#e8a33a;color:#e8a33a}
html.hp-open .rl-tab.l,html.pg-open .rl-tab.r{display:none}}
@media(min-width:1280px){.rl-tab{display:none!important}}@media print{.rl-tab{display:none}}`;
  document.head.append(tabCss);
  const H5 = document.documentElement, tl = document.createElement("button"), tr = document.createElement("button");
  tl.type = tr.type = "button"; tl.className = "rl-tab l"; tr.className = "rl-tab r"; tl.dataset.free = tr.dataset.free = "1";
  tl.textContent = "?"; tl.title = "Показать инструкции «Как?»"; tr.textContent = "№"; tr.title = "Показать номера разделов";
  tl.setAttribute("aria-label", tl.title); tr.setAttribute("aria-label", tr.title);
  let tL = 0, tR = 0;
  const hideL = () => { clearTimeout(tL); tL = setTimeout(() => { if (box.hidden) H5.classList.remove("hp-open"); else hideL(); }, 8000); };
  const hideR = () => { clearTimeout(tR); tR = setTimeout(() => H5.classList.remove("pg-open"), 8000); };
  tl.onclick = () => { H5.classList.add("hp-open"); hideL(); };
  tr.onclick = () => { H5.classList.add("pg-open"); hideR(); };
  nav.addEventListener("click", hideL);
  document.addEventListener("click", e => { const p = e.target.closest && e.target.closest(".pg-nav"); if (p) setTimeout(() => H5.classList.remove("pg-open"), 600); }, true);
  const pgTab = () => { const p = document.querySelector(".pg-nav"); tr.hidden = !p || p.hidden; };
  // Свёрнутые кружки (просьба Жоры): видна только маленькая ручка «Как?», её можно перетащить в удобное место
  // (место запоминается). Нажал — кружки и язык раскрылись; через 8 секунд без нажатий снова сворачиваются.
  const dragCss = document.createElement("style");
  dragCss.textContent = `.hp-nav{top:44px!important;left:8px;transform:none!important;opacity:1!important;pointer-events:auto!important;gap:6px!important;touch-action:none}
.hp-nav button{width:40px!important;height:40px!important;font-size:16px!important}.hp-nav button small{font-size:12px!important;right:-3px!important;top:-3px!important}
.hp-nav .sfl-btn{width:40px!important;font-size:9px!important;padding:3px 0!important;border-width:1.5px!important;margin-bottom:2px}
.hp-nav .hp-q{width:40px;height:30px;display:grid;place-items:center;border-radius:12px;background:#0f2128e6;border:2px solid #5bc0d4;cursor:grab;user-select:none;font-size:11px!important;box-shadow:0 4px 14px #0008}
.hp-nav.drag .hp-q{cursor:grabbing}
html:not(.hp-open) .hp-nav > :not(.hp-q){display:none!important}
.rl-tab.l{display:none!important}body.has-help{padding-left:0!important}body.has-help .rail.l{left:12px!important}
.hp-box{top:var(--hp-top,84px)!important;left:var(--hp-left,60px)!important;transform:none!important;max-height:calc(100vh - var(--hp-top,84px) - 12px)!important}`;
  document.head.append(dragCss);
  const q = nav.querySelector(".hp-q"); q.textContent = "Как? ▾"; q.setAttribute("role", "button"); q.tabIndex = 0; q.title = "Нажми — открыть, потяни — переставить";
  const placeBox = () => { const r = nav.getBoundingClientRect(), w = Math.min(440, innerWidth - 24); let x = r.right + 8; if (x + w > innerWidth - 8) x = Math.max(8, r.left - w - 8); H5.style.setProperty("--hp-left", x + "px"); H5.style.setProperty("--hp-top", Math.max(8, Math.min(r.top, innerHeight - 200)) + "px"); };
  const putNav = (x, y) => { x = Math.max(4, Math.min(innerWidth - 48, x)); y = Math.max(4, Math.min(innerHeight - 40, y)); nav.style.setProperty("left", x + "px", "important"); nav.style.setProperty("top", y + "px", "important"); placeBox(); };
  try { const sv = JSON.parse(localStorage.getItem("hpNavPos") || "null"); if (sv) requestAnimationFrame(() => putNav(sv.x * innerWidth, sv.y * innerHeight)); } catch (e) {}
  let dr = null;
  q.addEventListener("pointerdown", e => { const r = nav.getBoundingClientRect(); dr = { sx: e.clientX, sy: e.clientY, ox: r.left, oy: r.top, moved: false }; q.setPointerCapture(e.pointerId); });
  q.addEventListener("pointermove", e => { if (!dr) return; const dx = e.clientX - dr.sx, dy = e.clientY - dr.sy; if (!dr.moved && Math.hypot(dx, dy) < 6) return; dr.moved = true; nav.classList.add("drag"); putNav(dr.ox + dx, dr.oy + dy); });
  q.addEventListener("pointerup", () => { if (!dr) return; const m = dr.moved; dr = null; nav.classList.remove("drag");
    if (m) { const r = nav.getBoundingClientRect(); try { localStorage.setItem("hpNavPos", JSON.stringify({ x: r.left / innerWidth, y: r.top / innerHeight })); } catch (e) {} return; }
    if (H5.classList.contains("hp-open")) { H5.classList.remove("hp-open"); close(); } else { H5.classList.add("hp-open"); placeBox(); hideL(); } });
  q.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); H5.classList.toggle("hp-open"); placeBox(); hideL(); } });
  addEventListener("resize", placeBox);
  nav.addEventListener("click", placeBox);
  const start = () => { document.body.append(nav, box, tl, tr); document.body.classList.add("has-help"); grab(); pgTab(); new MutationObserver(() => { grab(); pgTab(); }).observe(document.body, { childList: true }); setTimeout(pgTab, 1500); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();

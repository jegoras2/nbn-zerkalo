// Сворачивает карточки Вселенных на главной: видно только название, клик раскрывает описание.
// Трогает только .feel.zh-note со ссылкой «→» (карточки Вселенных), интро-заметки не затрагивает.
(function () {
  if (window.__sfUniCollapse) return; window.__sfUniCollapse = 1;
  var css = document.createElement("style");
  css.textContent =
    '.feel.zh-note.uni-col{cursor:pointer}' +
    '.feel.zh-note.uni-col>b{display:flex;align-items:center;gap:8px;justify-content:space-between}' +
    '.feel.zh-note.uni-col>b::after{content:"⌄";font-size:18px;line-height:1;transition:transform .2s;opacity:.6;flex:none}' +
    '.feel.zh-note.uni-col.open>b::after{transform:rotate(180deg)}' +
    '.feel.zh-note.uni-col>:not(b){display:none}' +
    '.feel.zh-note.uni-col.open>:not(b){display:block}' +
'.feel.zh-note.uni-col>b{background:var(--tile) 0 0/100% 100% no-repeat;min-height:0;aspect-ratio:5.4/1;padding:0 8% 0 7.6%!important;margin:0!important;transition:transform .15s,filter .15s;filter:drop-shadow(0 4px 3px #3c285a40) drop-shadow(0 8px 10px #0003)}' +
    '.feel.zh-note.uni-col>b{container-type:inline-size}' +
    '.feel.zh-note.uni-col>b>img:first-child,.feel.zh-note.uni-col>b>span:first-child{width:10.4cqw!important;height:10.4cqw!important;min-width:10.4cqw;border-radius:22%!important;margin-right:0!important;font-size:6.6cqw!important;flex:none}' +
    '.feel.zh-note.uni-col>b::after{opacity:0!important}' +
    '.feel.zh-note.uni-col:hover>b{transform:translateY(-3px);filter:drop-shadow(0 7px 5px #3c285a40) drop-shadow(0 14px 14px #0003)}' +
    '.feel.zh-note.uni-col:active>b{transform:translateY(2px);filter:drop-shadow(0 1px 1px #3c285a40)}' +
    '.feel.zh-note.uni-col.open>:not(b){background:#fffdf8;border-radius:12px;margin:8px 6px 4px;padding:10px 14px;box-shadow:inset 0 0 0 1px #0001}' +
    '.feel.zh-note.uni-col,.feel.zh-note.uni-col *{color:#24202e!important;text-shadow:none!important}.feel.zh-note.uni-col a{color:#7a3d00!important;text-decoration:underline}';
  document.head.appendChild(css);

  function isUni(d) {
    if (!d.classList || !d.classList.contains("zh-note")) return false;
    if (d.classList.contains("uni-col")) return false;
    var b = d.querySelector(":scope > b");
    if (!b) return false;
    // карточка Вселенной = есть ссылка со стрелкой «→»
    var links = d.querySelectorAll(":scope > p a, :scope > a");
    for (var i = 0; i < links.length; i++) if (/→/.test(links[i].textContent)) return true;
    // «От Жоры» и «Вселенная для всей семьи» тоже сворачиваем (просьба Жоры: свёрнуто всё)
    return !!d.querySelector(":scope > p") && /От Жоры|Для всей семьи/.test(b.textContent);
  }
  function wire(d) {
    d.classList.add("uni-col");
    // Пастельные цвета, у каждой полосы своя фактура (просьба Жоры)
    var k=(window.__sfUniN=(window.__sfUniN||0)+1)-1;
    d.style.setProperty("background","none","important");
    d.style.setProperty("border","0","important");
    d.style.setProperty("box-shadow","none","important");
    d.style.setProperty("padding","0","important");
    d.style.setProperty("--tile","url(/nbn-zerkalo/img/tiles/t"+(k%6+1)+".webp)");
    d.style.setProperty("border-radius","12px","important");
    var b = d.querySelector(":scope > b");
    b.setAttribute("role", "button"); b.tabIndex = 0;
    function toggle(e) {
      // не сворачивать, если кликнули по самой ссылке внутри описания
      if (e && e.target && e.target.closest && e.target.closest("a")) return;
      d.classList.toggle("open");
    }
    d.addEventListener("click", toggle);
    b.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); d.classList.toggle("open"); } });
  }
  // Три колонки по сопутствующим темам (просьба Жоры)
  var COLS = [
    ["💞 Семья, память и люди", /От Жоры|Для всей семьи|Подписи|Контакты|Невыдуманные|Невыполненные|питомц|Шурик и Ляля|Дерево жизни|Память о близких|Мемуары|ветеринар|Животные|ангел|Профессионал|Скажи спасибо/i],
    ["📚 Знания, история и культура", /Меткие слова|Философ|Письменност|Древние цивилизации|Крепост|Рыцар|Народы мира|Цыган|Сказки|Поэзия|Стихотворный|Мультфильм|Открытые глаза|Звук/i],
    ["🛠 Мастерство, техника и жизнь", /./]
  ];
  var grid = null, colEls = [];
  function group() {
    var h = document.querySelector(".uni-h");
    if (!h) return;
    if (!grid) {
      var st = document.createElement("style");
      st.textContent = ".uni-grid{grid-column:1/-1;width:100%;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;align-items:start;margin:6px 0 18px}" +
        ".uni-grid>.uni-c{display:flex;flex-direction:column;gap:10px;min-width:0}" +
        ".uni-grid>.uni-c>h3{margin:2px 0 4px;font:800 18px/1.2 var(--display,inherit);color:#f6cf63;text-align:center}" +
        ".uni-grid .feel.zh-note.uni-col{margin:0!important;width:auto!important;max-width:none!important}" +
        "@media(max-width:820px){.uni-grid{grid-template-columns:1fr}}";
      document.head.appendChild(st);
      grid = document.createElement("div"); grid.className = "uni-grid";
      COLS.forEach(function (c) { var e = document.createElement("div"); e.className = "uni-c"; e.innerHTML = "<h3></h3>"; e.firstChild.textContent = c[0]; grid.appendChild(e); colEls.push(e); });
      h.after(grid);
    }
    document.querySelectorAll(".feel.zh-note.uni-col").forEach(function (d) {
      if (d.parentElement && d.parentElement.classList.contains("uni-c")) return;
      var t = (d.querySelector(":scope > b") || d).textContent;
      for (var i = 0; i < COLS.length; i++) if (COLS[i][1].test(t)) { colEls[i].appendChild(d); break; }
    });
  }
  // отклик при нажатии: короткая вибрация (Android) — как у кнопки «назад»
  document.addEventListener("pointerdown", function (e) {
    if (e.target.closest && e.target.closest(".feel.zh-note.uni-col")) { try { navigator.vibrate && navigator.vibrate(25); } catch (x) {} }
  }, { passive: true });
  function run() {
    var list = document.querySelectorAll(".feel.zh-note");
    var n = 0;
    list.forEach(function (d) { if (isUni(d)) { wire(d); n++; } });
    if (n) group();
    return n;
  }
  run();
  // карточки Вселенных подгружаются при прокрутке — следим за появлением новых
  var mo = new MutationObserver(function () { run(); });
  try { mo.observe(document.body, { childList: true, subtree: true }); } catch (e) {}
  addEventListener("scroll", function () { run(); }, { passive: true });
})();

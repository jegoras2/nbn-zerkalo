/* «Продолжить…» — внизу страницы 3 подсказки, куда пойти дальше (как на сайтах-инструментах:
   сделал одно — тебе предлагают следующее). Подбираются по теме страницы; одна — всегда что-то из главного. */
(function () {
  const P = {
    "memory-stones": ["🪨", "Камешки питомцев", "pets"], zhivotnye: ["🐾", "Вселенная животных", "pets"], zhdut: ["🏠", "Они ждут тебя — приюты", "pets"],
    spasenie: ["🚑", "Спасти животное", "pets"], veterinar: ["🩺", "Советы ветеринара", "pets"], "mozhno-nelzya": ["🦴", "Что можно питомцам", "pets"],
    dom: ["🐶", "Мой дом питомцев", "pets"], pamyat: ["🌳", "Древо памяти", "pets"], derevo: ["🌳", "Дерево жизни", "soul"],
    multfilmy: ["📺", "Мультфильмы", "kids"], skazki: ["📖", "Сказки народов мира", "kids"], pazly: ["🧩", "Пазлы", "kids"], otlichiya: ["🔍", "Найди 5 отличий", "kids"], sudoku: ["🔢", "Вселенная судоку", "kids"], "road-rules": ["🚦", "Вселенная ПДД", "kids"], crosswords: ["✏️", "Вселенная кроссвордов", "kids"], scanwords: ["🧩", "Вселенная сканвордов", "kids"], coloring: ["🎨", "Вселенная раскрасок", "kids"], "whats-wrong": ["🤔", "Что не так на картинке?", "kids"], drawing: ["✏️", "Вселенная рисования", "kids"], sculpture: ["🗿", "Вселенная скульптуры", "kids"], dance: ["💃", "Вселенная танца", "kids"], "musical-instruments": ["🎻", "Музыкальные инструменты", "know"],
    ugadai: ["❓", "Угадай!", "kids"], viktorina: ["🎭", "Угадай героя", "kids"], "moy-shurik": ["🤖", "Придумай своих друзей", "kids"], poeziya: ["🌙", "Поэзия и колыбельные", "kids"],
    karaoke: ["🎤", "Караоке", "kids"], "ring-stihov": ["🥊", "Стихотворный ринг", "kids"], narody: ["♟️", "Шахматы народов мира", "kids"], gnomik: ["🍦", "Гномик с мороженым", "kids"],
    figurki: ["🗿", "3D-фигурки", "kids"], myachi: ["⚽", "Вселенная мячей", "kids"], konstruktor: ["🧱", "Вселенная конструкторов", "kids"],
    beregi: ["🛡️", "Береги себя и детей", "safe"], bezopasnost: ["🆘", "Самозащита", "safe"], "na-vode": ["🏊", "Безопасность на воде", "safe"], pomosch: ["☎️", "Куда звонить за помощью", "safe"],
    diabet: ["🩸", "Всё о диабете", "safe"], infekcii: ["🦠", "Инфекции простыми словами", "safe"], narkotiki: ["🚫", "Правда о наркотиках", "safe"], risk: ["🎲", "Вселенная риска", "safe"],
    strelba: ["🎯", "В тир, а не в жизнь", "safe"], ohota: ["📷", "Фотоохота", "safe"], telefony: ["📱", "Телефоны — советы Жоры", "safe"],
    kosmos: ["🚀", "Вселенная космоса", "know"], drevnie: ["🏺", "Древние цивилизации", "know"], "drevnie-teksty": ["📜", "Древние тексты", "know"], kreposti: ["🏰", "Крепости и храмы", "know"],
    rycari: ["⚔️", "Рыцари и ордена", "know"], strany: ["🌍", "Страны и континенты", "know"], "narody-mira": ["🧑‍🤝‍🧑", "Народы мира", "know"], enciklopedii: ["📚", "Энциклопедии", "know"],
    issledovateli: ["🧭", "Исследователи", "know"], kamni: ["💎", "Вселенная камней", "know"], voda: ["💧", "Вселенная воды", "know"], tehnika: ["⚙️", "Вселенная техники", "know"],
    tehnologii: ["💡", "Технологии", "know"], aviaciya: ["✈️", "Авиация", "know"], sport: ["🏅", "Спорт", "know"], rybalka: ["🎣", "Рыбалка", "know"], chasy: ["⌚", "Швейцарские часы", "know"],
    dragocennosti: ["💍", "Драгоценности", "know"], svyaz: ["📻", "Вселенная связи", "know"], tv: ["📡", "ТВ и радио", "know"], napitki: ["☕", "Кофе, чай, какао", "know"], neveroyatno: ["✨", "Невероятная Вселенная", "know"],
    filosofiya: ["🦉", "Философия", "soul"], samopoznanie: ["🧘", "Самопознание", "soul"], nastavnik: ["🕊️", "Духовный наставник", "soul"], aforizmy: ["💬", "Афоризмы", "soul"],
    slova: ["🎯", "Меткие слова", "soul"], blagodarnost: ["🙏", "Благодарность родителям", "soul"], spasibo: ["💌", "Скажи спасибо", "soul"], voshishchenie: ["🌟", "Восхищение", "soul"],
    vezhlivost: ["🎩", "Вежливость и этикет", "soul"], chestno: ["⚖️", "Расплата приходит", "soul"], conflicts: ["🕊️", "Вселенная конфликтов", "soul"], "history-of-religion": ["🕯️", "История религии", "know"], "history-of-art": ["🎨", "История искусства и культуры", "know"], obeshchaniya: ["🤝", "Невыполненные обещания", "soul"], istorii: ["📕", "Невыдуманные истории", "soul"],
    angely: ["😇", "Недооценённые ангелы", "soul"], glaza: ["👁️", "Открытые глаза", "soul"], cicatrix: ["🩹", "Шрам — не приговор", "soul"], flowers: ["🌸", "Вселенная цветов", "know"], sovety: ["🗝️", "Вселенная советов", "soul"], viktor: ["🤲", "Незрячий массаж", "soul"],
    semya: ["👨‍👩‍👧", "Наша семья", "soul"], zhora: ["👤", "Кто такой Жора?", "soul"],
    mastera: ["🛠️", "Вселенная мастеров", "work"], professionaly: ["👷", "Профессионалы", "work"], elektrik: ["🔌", "Электрик", "work"], santehnik: ["🚰", "Сантехник", "work"],
    logistika: ["🚚", "Логистика", "work"], finansy: ["💶", "Финансы", "work"], dizain: ["🎨", "Графика и дизайн", "work"], redaktor: ["✍️", "Вселенная редактора", "work"],
    etiket: ["💼", "Собеседование и резюме", "work"], "3d": ["🧊", "3D-Вселенная", "work"], zashchita: ["🔒", "Как защитить идею", "work"], ii: ["🧠", "Обзор ИР от Жоры", "work"], perevodchik: ["🌐", "Переводчик Жоры", "work"],
    zhorik: ["🎙️", "Жорик — голосовой помощник", "app"], lyalya: ["👧", "Шурик и Ляля", "app"], razgovor: ["🗣️", "Поговорить с Лялей", "app"], obrazy: ["🎭", "Тренажёр образов", "app"],
  };
  P["zhorik/roditelyam"] = ["👨‍👩‍👧", "Жорик — родителям", "app"];
  // 3D-значки, которые уже есть (остальным пока остаётся смайлик)
  const ICO = { semya: "semya", istorii: "istorii", angely: "angely", filosofiya: "filosofiya", dizain: "dizain", finansy: "finansy", glaza: "glaza", multfilmy: "multfilmy",
    obeshchaniya: "obeshchaniya", professionaly: "professionaly", risk: "risk", sport: "sport", tehnologii: "tehnologii", veterinar: "veterinar", vezhlivost: "vezhlivost",
    dragocennosti: "dragocennosti", zhivotnye: "zhivotnye", konstruktor: "konstruktor", drevnie: "drevnie", kreposti: "kreposti", rycari: "rycari", tehnika: "tehnika", chasy: "chasy", memoirs: "memoirs", "memory-stones": "kameshki", zhorik: "sf-zhorik", "zhorik/roditelyam": "sf-zhorik" };
  const MAIN = ["zhorik", "memory-stones", "derevo", "spasenie", "multfilmy"];   // самое главное — одна подсказка всегда отсюда
  const KIN = { pets: ["pets", "soul"], kids: ["kids", "app"], safe: ["safe", "app"], know: ["know", "kids"], soul: ["soul", "pets"], work: ["work", "know"], app: ["app", "safe"] };
  const OWN = {   // ручные подсказки для главных страниц
    "memory-stones": ["pamyat", "spasenie", "zhdut"], spasenie: ["zhdut", "veterinar", "memory-stones"], zhorik: ["zhorik/roditelyam", "beregi", "lyalya"],
    "zhorik/roditelyam": ["zhorik", "beregi", "multfilmy"], zhora: ["filosofiya", "istorii", "semya"], derevo: ["pamyat", "semya", "blagodarnost"],
    multfilmy: ["skazki", "karaoke", "zhorik"], pamyat: ["derevo", "memory-stones", "blagodarnost"],
  };
  const here = location.pathname.replace(/^\/|\/(index\.html)?$/g, "");
  const me = P[here]; if (!me || document.getElementById("sf-next")) return;
  const seed = [...(here + new Date().toDateString())].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  const pick = (arr, n) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = (seed + i * 7) % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, n); };
  let keys = OWN[here] || [];
  if (!keys.length) {
    const near = Object.keys(P).filter((k) => k !== here && KIN[me[2]].includes(P[k][2]));
    keys = pick(near, 2);
    const m = pick(MAIN.filter((k) => k !== here && !keys.includes(k)), 1); keys = keys.concat(m);
  }
  const css = document.createElement("style");
  css.textContent = `#sf-next{max-width:900px;margin:28px auto 18px;padding:16px 18px;border-radius:16px;border:1px solid rgba(127,127,127,.28);background:rgba(127,127,127,.08);color:inherit;font:inherit;box-sizing:border-box;width:calc(100% - 32px)}
#sf-next h3{margin:0 0 10px;font-size:17px}#sf-next .g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
@media (max-width:640px){#sf-next .g{grid-template-columns:1fr}}
#sf-next a{display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:12px;border:1px solid rgba(127,127,127,.25);background:rgba(255,255,255,.06);color:inherit;text-decoration:none;font-weight:700;min-width:0}
#sf-next a:hover{border-color:currentColor}#sf-next a i{font-style:normal;font-size:24px;flex:none}#sf-next a span{flex:1;min-width:0;overflow-wrap:anywhere}#sf-next a b{opacity:.5}`;
  document.head.appendChild(css);
  const box = document.createElement("nav"); box.id = "sf-next"; box.setAttribute("aria-label", "Продолжить");
  box.innerHTML = "<h3>Продолжить…</h3><div class='g'>" + keys.filter((k) => P[k]).map((k) => `<a href="/${k}/"><i>${ICO[k] ? `<img src="/nbn-zerkalo/img/univ/${ICO[k]}.webp?v=3" alt="" width="40" height="40" style="width:40px;height:40px;border-radius:10px;display:block;object-fit:cover" loading="lazy">` : P[k][0]}</i><span>${P[k][1]}</span><b>›</b></a>`).join("") + "</div>";
  const foot = document.querySelector("body > footer, .wrap > footer, footer");
  if (foot && foot.parentNode) foot.parentNode.insertBefore(box, foot); else document.body.appendChild(box);
})();

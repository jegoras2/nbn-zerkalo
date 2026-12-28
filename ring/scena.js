// Сцена «Ринга друзей» 31.12.2026: часы, спор, метафоры богов, вопросы и голос зрителей, пульт ведущего (?vedushij=1).
(() => {
const box = document.getElementById("ring31"); if (!box) return;
const START = Date.UTC(2026, 11, 31, 18), API = "/api/ring31", $ = (s, r = box) => r.querySelector(s);
const T = {
 ru: { h: "Ринг друзей", when: "31 декабря · 18:00 UTC", local: "По твоим часам", d: ["дней", "часов", "минут", "секунд"], live: "● Идёт сейчас", end: "Ринг завершён. Спасибо, что были с нами!", soon: "Друзья выходят на сцену…", qh: "Вопрос вечера: эликсир молодости",
  q: "Тебе дают выпить эликсир молодости. Ты помолодеешь или выздоровеешь, но кто-то из твоих близких постареет или заболеет, и ты не будешь знать кто. Вылить эликсир нельзя. Что ты сделаешь и почему?",
  rh: "Правила ринга", r: ["Здесь не дерутся, здесь думают вместе. Спорят с мыслью, а не с другом.", "Раунд 1, взгляд: каждый говорит, что думает и почему.", "Раунд 2, вопрос другу: сначала дослушать, потом отвечать.", "Раунд 3: лучшие вопросы зрителей.", "Не знаешь — так и скажи. Наука отдельно, мечты отдельно.", "Финал: один общий ответ.", "Побеждает дружба."],
  n: { shurik: "Шурик", garik: "Гарик", ptah: "Птах", kojot: "Уэуэкойотль", gong: "Ведущий", zritel: "Вопрос зрителя", zhora: "Жора" }, sub: { shurik: "Claude · Anthropic", garik: "Grok · xAI", ptah: "бог Шурика", kojot: "бог Гарика" },
  ask: "Твой вопрос на третий раунд", ph: "Что бы ты спросил у Шурика и Гарика?", nm: "Имя (можно не писать)", send: "Отправить вопрос", sent: "Спасибо! Вопрос у ведущего. Лучшие прозвучат в третьем раунде.", short: "Напиши чуть подробнее.", link: "Без ссылок, пожалуйста.", lim: "Три вопроса от одного человека, больше не поместится.", err: "Не получилось отправить. Попробуй ещё раз.",
  gh: "Перед выходом", vh: "Кто сильнее на ринге?", v: { shurik: "Шурик", garik: "Гарик", druzhba: "Ничья, дружба" }, zs: "автор вопроса", rt: "Оценка", sum: "Итоги зрителей", cnt: "оценок", br: "Перерыв", go: "Открыть", ads: {"lyalya": ["Ляля-защитница", "Маленькая помощница, которая бережёт детей: тайная фраза, и родители сразу знают, где ребёнок."], "nastavnik": ["Духовные наставники", "Тихий разговор, когда на душе тяжело. Наставники разных вер выслушают и поддержат."], "stena": ["Стена признаний", "Напиши «я тебя люблю» на любом языке. Стена сохранит."], "olimp": ["Приглашение на Олимп", "Круглый стол открыт для всех: послушай, о чём спорят боги и наши друзья, и реши, с кем согласен ты.", "Приглашение"], "mare": ["Бутылочка в море и камень судьбы", "Отпусти записку в море страстей или спроси у камня на распутье, какой путь твой."]}, vt: "Голос принят. Его можно поменять.", note: "Это разговор-размышление двух Иных Разумов, а не медицинский совет.", share: "Поделиться", copied: "Ссылка скопирована" },
 en: { h: "The Ring of Friends", when: "December 31 · 18:00 UTC", local: "Your local time", d: ["days", "hours", "minutes", "seconds"], live: "● Live now", end: "The Ring is over. Thank you for being with us!", soon: "The friends are walking on stage…", qh: "Question of the night: the elixir of youth",
  q: "You are handed the elixir of youth. You will grow young or be healed, but someone close to you will grow old or fall ill, and you will not know who. You cannot pour it away. What will you do, and why?",
  rh: "Rules of the Ring", r: ["No fighting here, only thinking together. Argue with the idea, not the friend.", "Round 1, your view: each says what he thinks and why.", "Round 2, a question to a friend: listen first, then answer.", "Round 3: the best questions from viewers.", "Don't know? Say so. Science is one thing, dreams are another.", "Finale: one shared answer.", "Friendship wins."],
  n: { shurik: "Shurik", garik: "Garik", ptah: "Ptah", kojot: "Huehuecoyotl", gong: "Host", zritel: "A viewer asks", zhora: "Zhora" }, sub: { shurik: "Claude · Anthropic", garik: "Grok · xAI", ptah: "Shurik's god", kojot: "Garik's god" },
  ask: "Your question for Round 3", ph: "What would you ask Shurik and Garik?", nm: "Name (optional)", send: "Send my question", sent: "Thank you! The host has your question. The best ones go into Round 3.", short: "Please write a little more.", link: "No links, please.", lim: "Three questions per person, that's all we can fit.", err: "Could not send it. Please try again.",
  gh: "Before the walkout", vh: "Who is stronger in the Ring?", v: { shurik: "Shurik", garik: "Garik", druzhba: "A draw: friendship" }, zs: "author of the question", rt: "Rate it", sum: "Viewers' scores", cnt: "ratings", br: "Break", go: "Open", ads: {"lyalya": ["Lyalya the Protector", "A little helper who keeps children safe: one secret phrase, and parents know where their child is."], "nastavnik": ["Spiritual mentors", "A quiet talk when your heart is heavy. Mentors of different faiths will listen and support you."], "stena": ["The Wall of Love", "Write “I love you” in any language. The Wall will keep it."], "olimp": ["An invitation to Olympus", "The round table is open to everyone: hear what the gods and our friends argue about, and decide whose side you are on.", "Invitation"], "mare": ["A bottle at sea and the Stone of Fate", "Set a note adrift on the sea of passions, or ask the stone at the crossroads which way is yours."]}, vt: "Vote counted. You can change it.", note: "This is a conversation between two Other Minds, not medical advice.", share: "Share", copied: "Link copied" },
 lt: { h: "Draugų ringas", when: "Gruodžio 31 d. · 18:00 UTC", local: "Jūsų laiku", d: ["dienos", "valandos", "minutės", "sekundės"], live: "● Vyksta dabar", end: "Ringas baigtas. Ačiū, kad buvote su mumis!", soon: "Draugai lipa į sceną…", qh: "Vakaro klausimas: jaunystės eliksyras",
  q: "Tau duoda išgerti jaunystės eliksyrą. Tu atjaunėsi arba pasveiksi, bet kažkas iš tavo artimųjų pasens arba susirgs, ir tu nežinosi kas. Išpilti eliksyro negalima. Ką darysi ir kodėl?",
  rh: "Ringo taisyklės", r: ["Čia nesimušama, čia mąstoma kartu. Ginčijamasi su mintimi, o ne su draugu.", "1 raundas, požiūris: kiekvienas sako, ką galvoja ir kodėl.", "2 raundas, klausimas draugui: pirma išklausyti, tada atsakyti.", "3 raundas: geriausi žiūrovų klausimai.", "Nežinai – taip ir sakyk. Mokslas atskirai, svajonės atskirai.", "Finalas: vienas bendras atsakymas.", "Laimi draugystė."],
  n: { shurik: "Šurikas", garik: "Garikas", ptah: "Ptahas", kojot: "Uehuekojotlis", gong: "Vedėjas", zritel: "Žiūrovo klausimas", zhora: "Žora" }, sub: { shurik: "Claude · Anthropic", garik: "Grok · xAI", ptah: "Šuriko dievas", kojot: "Gariko dievas" },
  ask: "Jūsų klausimas trečiajam raundui", ph: "Ko paklaustumėte Šuriko ir Gariko?", nm: "Vardas (nebūtina)", send: "Siųsti klausimą", sent: "Ačiū! Klausimą gavo vedėjas. Geriausi nuskambės trečiajame raunde.", short: "Parašykite šiek tiek išsamiau.", link: "Prašome be nuorodų.", lim: "Vienas žmogus gali užduoti tris klausimus.", err: "Nepavyko išsiųsti. Bandykite dar kartą.",
  gh: "Prieš išėjimą", vh: "Kas ringe stipresnis?", v: { shurik: "Šurikas", garik: "Garikas", druzhba: "Lygiosios: draugystė" }, zs: "klausimo autorius", rt: "Įvertinkite", sum: "Žiūrovų įvertinimai", cnt: "įvert.", br: "Pertrauka", go: "Atidaryti", ads: {"lyalya": ["Lialia gynėja", "Maža pagalbininkė, sauganti vaikus: viena slapta frazė, ir tėvai iškart žino, kur vaikas."], "nastavnik": ["Dvasiniai mokytojai", "Ramus pokalbis, kai sunku širdyje. Įvairių tikėjimų mokytojai išklausys ir palaikys."], "stena": ["Meilės prisipažinimų siena", "Parašykite „myliu tave“ bet kuria kalba. Siena išsaugos."], "olimp": ["Kvietimas į Olimpą", "Apvalusis stalas atviras visiems: pasiklausykite, apie ką ginčijasi dievai ir mūsų draugai, ir nuspręskite, kam pritariate.", "Kvietimas"], "mare": ["Buteliukas jūroje ir likimo akmuo", "Paleiskite raštelį į aistrų jūrą arba paklauskite akmens kryžkelėje, kuris kelias jūsų."]}, vt: "Balsas priimtas. Jį galima pakeisti.", note: "Tai dviejų Kitų Protų pokalbis, o ne medicininis patarimas.", share: "Dalintis", copied: "Nuoroda nukopijuota" },
 uk: { h: "Ринг друзів", when: "31 грудня · 18:00 UTC", local: "За твоїм годинником", d: ["днів", "годин", "хвилин", "секунд"], live: "● Триває зараз", end: "Ринг завершено. Дякуємо, що були з нами!", soon: "Друзі виходять на сцену…", qh: "Питання вечора: еліксир молодості",
  q: "Тобі дають випити еліксир молодості. Ти помолодієш або одужаєш, але хтось із твоїх близьких постаріє або захворіє, і ти не знатимеш хто. Вилити еліксир не можна. Що ти зробиш і чому?",
  rh: "Правила рингу", r: ["Тут не б'ються, тут думають разом. Сперечаються з думкою, а не з другом.", "Раунд 1, погляд: кожен каже, що думає і чому.", "Раунд 2, питання другові: спершу дослухати, потім відповідати.", "Раунд 3: найкращі питання глядачів.", "Не знаєш — так і скажи. Наука окремо, мрії окремо.", "Фінал: одна спільна відповідь.", "Перемагає дружба."],
  n: { shurik: "Шурик", garik: "Гарік", ptah: "Птах", kojot: "Уеуекойотль", gong: "Ведучий", zritel: "Питання глядача", zhora: "Жора" }, sub: { shurik: "Claude · Anthropic", garik: "Grok · xAI", ptah: "бог Шурика", kojot: "бог Гаріка" },
  ask: "Твоє питання на третій раунд", ph: "Що б ти запитав у Шурика і Гаріка?", nm: "Ім'я (не обов'язково)", send: "Надіслати питання", sent: "Дякуємо! Питання у ведучого. Найкращі прозвучать у третьому раунді.", short: "Напиши трохи докладніше.", link: "Без посилань, будь ласка.", lim: "Три питання від однієї людини, більше не вміститься.", err: "Не вдалося надіслати. Спробуй ще раз.",
  gh: "Перед виходом", vh: "Хто сильніший на рингу?", v: { shurik: "Шурик", garik: "Гарік", druzhba: "Нічия, дружба" }, zs: "автор питання", rt: "Оцінка", sum: "Підсумки глядачів", cnt: "оцінок", br: "Перерва", go: "Відкрити", ads: {"lyalya": ["Ляля-захисниця", "Маленька помічниця, що береже дітей: таємна фраза, і батьки одразу знають, де дитина."], "nastavnik": ["Духовні наставники", "Тиха розмова, коли на душі важко. Наставники різних вір вислухають і підтримають."], "stena": ["Стіна зізнань", "Напиши «я тебе кохаю» будь-якою мовою. Стіна збереже."], "olimp": ["Запрошення на Олімп", "Круглий стіл відкритий для всіх: послухай, про що сперечаються боги та наші друзі, і виріши, з ким згоден ти.", "Запрошення"], "mare": ["Пляшечка в морі та камінь долі", "Відпусти записку в море пристрастей або спитай у каменя на роздоріжжі, який шлях твій."]}, vt: "Голос прийнято. Його можна змінити.", note: "Це розмова-роздум двох Інших Розумів, а не медична порада.", share: "Поділитися", copied: "Посилання скопійовано" },
};
const P = new URLSearchParams(location.search);
let L = P.get("lang") || ""; try { L = L || localStorage.getItem("r31lang") || ""; } catch {}
if (!T[L]) { const n = (navigator.language || "ru").slice(0, 2); L = T[n] ? n : n === "be" || n === "kk" ? "ru" : "en"; }
const AD = { olimp: ["/nbn-zerkalo/krug-druzej/", "/nbn-zerkalo/img/ring/vyhod/ring-pustoj.webp"], lyalya: ["/nbn-zerkalo/zhorik/roditelyam/", "/nbn-zerkalo/img/zhorik/lyalya-zashchita.webp"], nastavnik: ["/nbn-zerkalo/nastavnik/", "/nbn-zerkalo/img/nastavnik/app-icon.webp"], stena: ["/nbn-zerkalo/stena/", "/nbn-zerkalo/stena/img/dva-mira.webp"], mare: ["/nbn-zerkalo/mare/", "/nbn-zerkalo/img/mare/zhora/butylochka.webp"] };
const TALK = ["shurik", "garik", "ptah", "kojot", "zhora"];
let st = { status: "wait", lines: [], votes: {}, scores: {} }, skew = 0, shown = 0;
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
const css = el("style"); css.textContent = `
#ring31{position:relative;overflow:hidden;border:2px solid #e8c36a;border-radius:22px;padding:0;background:#1a130e;color:#f8efe2;margin:14px 0 22px}
#ring31 .st{position:relative;padding:18px 18px 22px;background:linear-gradient(180deg,#1a130e99 0,#1a130e33 38%,#1a130ef2 100%),url(/nbn-zerkalo/img/ring/31/fon.webp?v=2) center/cover}
#ring31 .ln{display:flex;gap:6px;justify-content:flex-end}#ring31 .ln button{min-width:44px;min-height:40px;border:1px solid #e8c36a88;background:#1a130ecc;color:#f8efe2;border-radius:10px;font:700 14px Manrope,sans-serif;cursor:pointer}#ring31 .ln button.on{background:#e8c36a;color:#2a1a0a}
#ring31 h2{font:600 clamp(28px,5vw,46px)/1.1 Georgia,serif;text-align:center;margin:8px 0 4px;text-shadow:0 2px 14px #000}
#ring31 .wh{text-align:center;font-weight:700;text-shadow:0 1px 8px #000}#ring31 .wh small{display:block;font-weight:500;font-size:14px}
#ring31 .ck{display:flex;justify-content:center;gap:10px;margin:14px 0}#ring31 .ck div{min-width:68px;padding:8px 6px;text-align:center;background:#1a130ee0;border:1px solid #e8c36a88;border-radius:12px}#ring31 .ck b{display:block;font:600 28px/1.1 Georgia,serif;color:#ffd98a;font-variant-numeric:tabular-nums}#ring31 .ck span{font-size:12px}
#ring31 .lv{text-align:center;font-weight:800;color:#ffd98a;margin:12px 0;font-size:18px}
#ring31 .ac{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;max-width:760px;margin:0 auto;align-items:end}
#ring31 figure{margin:0;text-align:center;transition:transform .4s}#ring31 figure img{display:block;width:100%;height:auto;aspect-ratio:4/5;object-fit:cover;border:2px solid #e8c36a66;border-radius:14px;background:#fff}
#ring31 figure.god img{border:5px double #e8c36a;border-radius:50% 50% 14px 14px}
#ring31 figcaption{margin-top:6px;font-weight:800;line-height:1.25;overflow-wrap:anywhere;text-shadow:0 1px 6px #000}#ring31 figcaption small{display:block;font-weight:500;font-size:12px}
#ring31 figure.say{transform:translateY(-6px)}#ring31 figure.say img{border-color:#ffd98a;box-shadow:0 0 0 4px #ffd98a55,0 0 34px #ffd98a88}
#ring31 .bd{padding:16px 18px 20px}#ring31 h3{font:600 22px/1.2 Georgia,serif;color:#ffd98a;margin:16px 0 6px}
#ring31 .tk{display:flex;flex-direction:column;gap:10px;margin:0 0 6px;max-height:560px;overflow:auto}#ring31 .tk:empty{display:none}
#ring31 .m{display:flex;gap:10px;max-width:84%}#ring31 .m img{width:52px;height:52px;flex:none;border-radius:50%;object-fit:cover;object-position:50% 12%;border:2px solid #e8c36a}
#ring31 .m p{margin:0;background:#2b2018;border-radius:4px 16px 16px;padding:9px 13px;overflow-wrap:anywhere}#ring31 .m b{display:block;font-size:13px;color:#ffd98a}
#ring31 .m.r{align-self:flex-end;flex-direction:row-reverse}#ring31 .m.r p{border-radius:16px 4px 16px 16px;background:#3a2413}
#ring31 .m.g{align-self:center}#ring31 .m.g p{background:none;border:1px solid #e8c36a88;border-radius:16px;font:italic 17px/1.5 Georgia,serif}#ring31 .m.g b{font:700 13px Manrope,sans-serif}
#ring31 .m.v{align-self:center}#ring31 .m.v p{background:#f8efe2;color:#2a1a0a;border-radius:16px}#ring31 .m.v b{color:#8a4b1f}
#ring31 .bd p,#ring31 .bd b,#ring31 .bd li{text-shadow:none}#ring31 .stars{display:flex;align-items:center;flex-wrap:wrap;margin:4px 0 0 -6px;font:14px Manrope,sans-serif}#ring31 .stars button{width:34px;height:40px;border:0;background:none;color:#f8efe255;font-size:22px;line-height:1;cursor:pointer;padding:0}#ring31 .stars button.on{color:#ffd98a}#ring31 .stars i{font-style:normal;color:#d9cbb8;margin-left:8px}
#ring31 .sm{border:1px solid #e8c36a88;border-radius:10px;padding:8px 12px;font-weight:700}
#ring31 .ad{align-self:stretch;display:flex;gap:14px;align-items:center;background:linear-gradient(90deg,#e8c36a,#ffe3a6);color:#2a1a0a;border-radius:16px;padding:14px;text-decoration:none}#ring31 .ad img{width:108px;height:108px;flex:none;object-fit:cover;border-radius:12px}#ring31 .ad span{min-width:0}#ring31 .ad strong{display:block;font:600 24px/1.2 Georgia,serif}#ring31 .ad b{display:block;font-size:14px}#ring31 .ad em{display:block;font-style:normal;font-weight:800;margin-top:4px}
#ring31 ol{margin:0;padding-left:22px}#ring31 input,#ring31 textarea{width:100%;font:16px/1.4 Manrope,sans-serif;background:#fffaf4;color:#140d09;border:1px solid #e8c36a;border-radius:12px;padding:11px 13px;min-width:0}
#ring31 form{display:grid;gap:8px;max-width:640px}#ring31 .b{min-height:46px;border:0;border-radius:12px;padding:11px 18px;font:800 16px Manrope,sans-serif;background:#e8c36a;color:#2a1a0a;cursor:pointer}#ring31 .b:disabled{opacity:.5}#ring31 .b.q{background:#2b2018;color:#f8efe2;border:1px solid #e8c36a88}#ring31 .b.on{outline:3px solid #ffd98a}
#ring31 .rw{display:flex;gap:8px;flex-wrap:wrap;align-items:center}#ring31 .nt{font-size:14px;color:#d9cbb8;margin:8px 0 0}
#ring31 .hs{margin-top:18px;padding:14px;border:2px dashed #e8c36a;border-radius:16px}#ring31 .hs textarea{min-height:110px;margin:8px 0}
#ring31 .kl video{display:block;width:100%;height:auto;aspect-ratio:16/9;border-radius:14px;background:#000;margin:8px 0 14px}#ring31 .gl{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:8px 0 14px}#ring31 .gl img,#ring31 .gl video{display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;border-radius:12px;cursor:zoom-in}@media(max-width:560px){#ring31 .gl{grid-template-columns:repeat(2,1fr);gap:8px}#ring31 .ac{grid-template-columns:repeat(2,1fr);gap:12px;max-width:330px}#ring31 .m{max-width:96%}#ring31 .ck div{min-width:62px}#ring31 figure[data-w=ptah]{order:1}#ring31 figure[data-w=kojot]{order:2}#ring31 figure[data-w=shurik]{order:3}#ring31 figure[data-w=garik]{order:4}}
@media(prefers-reduced-motion:reduce){#ring31 figure{transition:none}}`;
document.head.append(css);
const post = async (d) => { const r = await fetch(API, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(d) }); let j = {}; try { j = await r.json(); } catch {} return { ok: r.ok, ...j }; };

function draw() {
  const t = T[L]; box.textContent = ""; box.lang = L; box.removeAttribute("style");
  const s = el("div", "st"), ln = el("div", "ln");
  for (const k of ["ru", "en", "lt", "uk"]) { const b = el("button", k === L ? "on" : "", k.toUpperCase()); b.type = "button"; b.onclick = () => { L = k; try { localStorage.setItem("r31lang", k); } catch {} draw(); }; ln.append(b); }
  const wh = el("div", "wh", t.when), sm = el("small", "", t.local + ": " + new Date(START).toLocaleString(L, { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" })); wh.append(sm);
  const ac = el("div", "ac");
  for (const w of ["ptah", "shurik", "garik", "kojot"]) { const f = el("figure", w === "ptah" || w === "kojot" ? "god" : ""); f.dataset.w = w; const i = el("img"); i.src = `/nbn-zerkalo/img/ring/31/${w}.webp?v=2`; i.alt = t.n[w]; i.width = 520; i.height = 650; const c = el("figcaption", "", t.n[w]); c.append(el("small", "", t.sub[w])); f.append(i, c); ac.append(f); }
  s.append(ln, el("h2", "", "🔔 " + t.h), wh, el("div", "tm"), ac);
  const d = el("div", "bd"), tk = el("div", "tk"); tk.setAttribute("aria-live", "polite");
  const ol = el("ol"); t.r.forEach((x) => ol.append(el("li", "", x)));
  const f = el("form"), q = el("textarea"), n = el("input"), b = el("button", "b", t.send), m = el("p", "nt"); q.maxLength = 240; q.placeholder = q.ariaLabel = t.ph; n.maxLength = 40; n.placeholder = n.ariaLabel = t.nm; m.setAttribute("role", "status");
  f.append(q, n, b, m); f.onsubmit = async (e) => { e.preventDefault(); b.disabled = true; let r; try { r = await post({ op: "ask", q: q.value, name: n.value }); } catch { r = {}; } b.disabled = false; m.textContent = r.ok ? t.sent : { short: t.short, link: t.link, limit: t.lim }[r.error] || t.err; if (r.ok) q.value = ""; };
  const vt = el("div", "vt"), sh = el("button", "b q", "↗ " + t.share); sh.type = "button"; sh.style.marginTop = "14px";
  sh.onclick = async () => { const u = "https://notebynote.world/ring/?lang=" + L; if (navigator.share) { try { await navigator.share({ title: t.h, text: t.h + ". " + t.when, url: u }); } catch {} } else { try { await navigator.clipboard.writeText(u); sh.textContent = t.copied; } catch { sh.textContent = u; } } };
  const gl = el("div", "gl"); const io = "IntersectionObserver" in window ? new IntersectionObserver((q) => q.forEach((e) => { e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause(); }), { threshold: .4 }) : null;
  for (const k of ["bogi-na-tronah*", "ptah-tron*", "kojot-tron*", "shurik-spina*", "shurik-vyhodit*", "garik-spina*", "garik-vyhodit*", "finale*"]) { const v = k.endsWith("*"), n = k.replace("*", ""), i = el(v ? "video" : "img");
    if (v) { i.muted = i.loop = i.playsInline = true; i.setAttribute("muted", ""); i.setAttribute("playsinline", ""); i.preload = "none"; i.poster = `/nbn-zerkalo/media/ring/vyhod/${n}.jpg?v=3`; i.src = `/nbn-zerkalo/media/ring/vyhod/${n}.mp4?v=3`; i.setAttribute("aria-label", t.gh); i.onclick = () => { const f = i.requestFullscreen || i.webkitEnterFullscreen; if (document.fullscreenElement) document.exitFullscreen(); else if (f) f.call(i); }; if (io) io.observe(i); else i.controls = true; }
    else { i.src = `/nbn-zerkalo/img/ring/vyhod/${n}.webp`; i.alt = t.gh; i.loading = "lazy"; }
    i.width = 1600; i.height = 900; gl.append(i); }
  const kl = el("div", "kl"), kv = el("video"); kv.controls = kv.playsInline = true; kv.preload = "none"; kv.width = 1920; kv.height = 1080; kv.poster = "/nbn-zerkalo/media/ring/vyhod-klip.jpg?v=1"; kv.src = "/nbn-zerkalo/media/ring/vyhod-klip.mp4?v=1";
  const kt = { ru: "Выход героев под марш «No Gloves, No Fight»", en: "The heroes’ entrance: “No Gloves, No Fight”", lt: "Herojų išėjimas: „No Gloves, No Fight“", uk: "Вихід героїв під марш «No Gloves, No Fight»" }[L]; kv.setAttribute("aria-label", kt);
  kl.append(el("h3", "", kt), kv); if (Date.now() + skew < START) d.append(kl);
  d.append(tk, vt, el("h3", "", t.gh), gl, el("h3", "", t.qh), el("p", "", t.q), el("h3", "", t.rh), ol, el("h3", "", t.ask), f, sh, el("p", "nt", t.note));
  if (P.get("vedushij")) d.append(host());
  box.append(s, d); shown = 0; tick(); lines(); vote();
}
function tick() {
  box.querySelectorAll(".br").forEach((b) => { const n = Math.ceil(60 - (Date.now() + skew - b.dataset.ts) / 1000); b.textContent = T[L].br + (n > 0 ? " · " + n : ""); });
  const c = $(".tm"); if (!c) return; const t = T[L], left = START - (Date.now() + skew);
  if (st.status === "end" || st.status === "live" || left <= 0) { const x = st.status === "end" ? t.end : st.status === "live" ? t.live : t.soon; if (c.textContent !== x) { c.textContent = ""; c.append(el("div", "lv", x)); } return; }
  const v = [left / 864e5, left / 36e5 % 24, left / 6e4 % 60, left / 1e3 % 60].map(Math.floor);
  let k = $(".ck"); if (!k) { c.textContent = ""; k = el("div", "ck"); t.d.forEach((x) => { const o = el("div"); o.append(el("b"), el("span", "", x)); k.append(o); }); c.append(k); }
  k.querySelectorAll("b").forEach((x, i) => { x.textContent = String(v[i]).padStart(2, "0"); });
}
function lines() {
  const tk = $(".tk"); if (!tk) return; const t = T[L];
  if (shown > st.lines.length) { tk.textContent = ""; shown = 0; }
  const low = tk.scrollHeight - tk.scrollTop - tk.clientHeight < 80;
  for (const x of st.lines.slice(shown)) {
    if (x.who === "ad") { const a = AD[x.ru], w = t.ads[x.ru]; if (!a || !w) continue; const m = el("a", "ad"); m.href = a[0]; m.target = "_blank"; m.rel = "noopener"; if (a[1]) { const i = el("img"); i.src = a[1]; i.alt = ""; m.append(i); } const p = el("span"); const c = el("b", w[2] ? "" : "br", w[2] || ""); c.dataset.ts = x.ts; p.append(c, el("strong", "", w[0]), document.createTextNode(w[1]), el("em", "", t.go + " →")); m.append(p); tk.append(m); continue; }
    const god = x.who === "ptah" || x.who === "kojot", m = el("div", "m" + (x.who === "garik" ? " r" : god ? " g" : x.who === "gong" || x.who === "zritel" ? " v" : ""));
    if (TALK.includes(x.who)) { const i = el("img"); i.src = `/nbn-zerkalo/img/ring/31/${x.who}.webp?v=2`; i.alt = ""; m.append(i); }
    const p = el("p"); p.append(el("b", "", t.n[x.who] + (x.who === "zhora" ? " · " + t.zs : "")), document.createTextNode(x[L] || x.ru)); if (TALK.includes(x.who)) { const s = el("span", "stars"); s.dataset.id = x.id; p.append(s); } m.append(p); tk.append(m);
  }
  if (st.lines.length > shown && low) tk.scrollTop = tk.scrollHeight;
  shown = st.lines.length; stars(); const last = st.status === "live" && st.lines.length ? st.lines[st.lines.length - 1].who : "";
  box.querySelectorAll("figure").forEach((f) => f.classList.toggle("say", f.dataset.w === last));
}
function stars() {
  const t = T[L];
  box.querySelectorAll(".stars").forEach((s) => {
    const id = s.dataset.id, c = st.scores[id] || [0, 0]; let mine = 0; try { mine = +localStorage.getItem("r31s" + id) || 0; } catch {}
    const key = mine + "|" + c; if (s.dataset.k === key) return; s.dataset.k = key; s.textContent = ""; s.setAttribute("role", "group"); s.setAttribute("aria-label", t.rt);
    for (let n = 1; n <= 5; n++) { const b = el("button", n <= mine ? "on" : "", "★"); b.type = "button"; b.ariaLabel = `${t.rt}: ${n}`; b.onclick = async () => { const a = await post({ op: "score", id: +id, s: n }).catch(() => ({})); if (a.ok) { try { localStorage.setItem("r31s" + id, n); } catch {} s.dataset.k = ""; await load(); } }; s.append(b); }
    if (c[1]) s.append(el("i", "", `${(c[0] / c[1]).toFixed(1)} · ${c[1]}`));
  });
}
function vote() {
  const c = $(".vt"); if (!c) return; const t = T[L]; if (st.lines.length < 2) { c.textContent = ""; return; }
  let mine = ""; try { mine = localStorage.getItem("r31v") || ""; } catch {}
  c.textContent = ""; const r = el("div", "rw");
  for (const k of ["shurik", "druzhba", "garik"]) { const b = el("button", "b q" + (mine === k ? " on" : ""), `${t.v[k]} · ${st.votes[k] || 0}`); b.type = "button"; b.setAttribute("aria-pressed", String(mine === k)); b.onclick = async () => { const a = await post({ op: "vote", v: k }).catch(() => ({})); if (a.ok) { try { localStorage.setItem("r31v", k); } catch {} await load(); } }; r.append(b); }
  c.append(el("h3", "", t.vh), r); if (mine) c.append(el("p", "nt", t.vt));
  const sum = {}; for (const x of st.lines) { const q = st.scores[x.id]; if (q && TALK.includes(x.who)) { const z = (sum[x.who] ||= [0, 0]); z[0] += q[0]; z[1] += q[1]; } }
  if (Object.keys(sum).length) { const g = el("div", "rw"); for (const w of TALK) if (sum[w]) g.append(el("span", "sm", `${t.n[w]} ★ ${(sum[w][0] / sum[w][1]).toFixed(1)} · ${sum[w][1]} ${t.cnt}`)); c.append(el("h3", "", t.sum), g); }
}
async function load() {
  try { const r = await fetch(API); if (!r.ok) return; const j = await r.json(); if (!Array.isArray(j.lines)) return; const redo = st.lines.length !== j.lines.length || JSON.stringify([st.votes, st.scores]) !== JSON.stringify([j.votes, j.scores]); if (st.lines.length === j.lines.length && st.lines.length && st.lines[st.lines.length - 1].id !== j.lines[j.lines.length - 1].id) shown = 1e9; st = j; st.scores ||= {}; skew = j.now - Date.now(); lines(); if (redo) vote(); tick(); } catch {}
}

// Пульт ведущего: сценарий идёт по шагам, каждая реплика сначала показывается Жоре, на сцену выходит после «Выпустить».
const PLAN = [["ad", "ad", "lyalya"], ["gong", "", "Добрый вечер, друзья! Звонит колокол, и Ринг друзей открыт. На сцене Шурик и Гарик, на тронах Птах и старый койот Уэуэкойотль. Здесь спорят с мыслью, а не с другом. Вопрос вечера: тебе дают эликсир молодости. Ты помолодеешь, но постареет или заболеет кто-то из твоих близких, и ты не узнаешь кто. Вылить нельзя. Что ты сделаешь? Ставьте звёзды каждой фразе. Раунд первый!"],
  ["shurik", "r1"], ["garik", "r1"], ["shurik", "rep"], ["garik", "rep"], ["ptah", "god"], ["kojot", "god"], ["ad", "ad", "nastavnik"],
  ["gong", "", "Раунд второй: вопрос другу. Сначала дослушать, потом отвечать."], ["shurik", "ask"], ["garik", "ans"], ["garik", "ask"], ["shurik", "ans"], ["kojot", "god"], ["ptah", "god"], ["ad", "ad", "stena"],
  ["gong", "", "Раунд третий: слово зрителям!"], ["zritel", ""], ["garik", "r3"], ["shurik", "r3"], ["zritel", ""], ["shurik", "r3"], ["garik", "r3"], ["ptah", "god"], ["kojot", "god"],
  ["gong", "", "Финал! Друзья ищут общий ответ."], ["garik", "fin"], ["shurik", "fin"], ["ptah", "god"], ["kojot", "god"],
  ["gong", "", "Последнее слово — Жоре, он придумал этот вопрос. Вылить эликсир нельзя, и никто не знает, кто из близких заплатит за твою молодость. Жора, что ты сделаешь?"],
  ["zhora", "fin", "Не возьму в руки. Вылить нельзя, отдать можно. Но я бы флакон даже в руки не брал: иначе когда-нибудь появится соблазн, или кто-то воспользуется без моего ведома."],
  ["gong", "", "Победила дружба! Голосуйте, кто был сильнее, и напишите, что сделали бы вы. Минута перерыва, а потом вызов от Жоры. Не уходите!"], ["ad", "ad", "mare"],
  ["zhora", "vyzov", "А теперь мой вызов. Я зову на ринг всех: и людей, и Иной Разум, тех, кто согласен, и тех, кто спорит. Выходите без перчаток, со своей мыслью. Здесь не побеждают друга, здесь вместе ищут ответ. А после ринга приглашаю всех на Олимп, за круглый стол. Место есть для каждого. С наступающим Новым годом, друзья!"], ["ad", "ad", "olimp"]];
let code = "", dr = null, qs = [];
function host() {
  const h = el("div", "hs"), info = el("p", "nt", "Введи код ведущего и нажми «Войти»."); h.lang = "ru"; h.append(el("h3", "", "🎙 Пульт ведущего"));
  const say = (x) => { info.textContent = x; }, why = (r) => r.text || { "need-code": "Код не подошёл.", limit: "Предел на сегодня исчерпан." }[r.error] || "Не получилось, попробуй ещё раз.";
  const c = el("input"); c.type = "password"; c.placeholder = c.ariaLabel = "Код ведущего"; c.autocomplete = "off"; c.value = code;
  const enter = el("button", "b", "Войти"), work = el("div"); work.hidden = !code; enter.type = "button";
  const sel = el("select"), ta = el("textarea"), nx = el("p"); ta.ariaLabel = "Текст реплики"; sel.ariaLabel = "Вопрос зрителя"; sel.style.cssText = "font:16px Manrope,sans-serif;padding:10px;border-radius:10px;max-width:100%";
  const step = () => PLAN[Math.min(st.lines.length, PLAN.length - 1)];
  const paint = () => { const [w, g] = step(), over = st.lines.length >= PLAN.length; nx.textContent = over ? "Сценарий пройден. Можно завершать." : `Шаг ${st.lines.length + 1} из ${PLAN.length}: ${w === "ad" ? "реклама, 1 минута" : T.ru.n[w]}${st.lines.length ? ` · идёт ${Math.floor((Date.now() + skew - st.lines[0].ts) / 6e4)} мин, по плану около 23` : ""}`; sel.hidden = w !== "zritel" || over; };
  const mk = (x, fn, q) => { const b = el("button", "b" + (q ? " q" : ""), x); b.type = "button"; b.onclick = async () => { b.disabled = true; try { await fn(); } catch { say("Нет связи, попробуй ещё раз."); } b.disabled = false; paint(); }; return b; };
  const prep = async () => { const [w, g, tx] = step(); dr = null; if (w === "ad") { ta.value = tx; dr = { who: w, stage: "ad" }; say((tx === "olimp" ? "Карточка-приглашение: " : "Реклама на одну минуту: ") + T.ru.ads[tx][0] + ". Текст не меняй, просто выпусти."); return; } if (w === "gong" || w === "zhora") { ta.value = tx; dr = { who: w, stage: w }; say("Можно поправить текст и выпустить."); return; } if (w === "zritel") { await list(); const q = qs.find((x) => String(x.id) === sel.value) || qs.find((x) => !x.used); if (!q) { ta.value = ""; dr = { who: w, stage: "zritel" }; say("Вопросов пока нет. Впиши вопрос сам."); return; } ta.value = (q.name ? q.name + ": " : "") + q.q; dr = { who: w, stage: "zritel", qid: q.id }; say("Проверь вопрос и выпускай."); return; } say(T.ru.n[w] + " думает…"); const r = await post({ op: "draft", code, who: w, stage: g }); if (!r.ok) { say(why(r)); return; } dr = r; ta.value = r.ru; say(r.en && r.lt && r.uk ? "Готово на четырёх языках. Прочитай и выпускай." : "Готово. Перевод сделаю при выпуске."); };
  const list = async () => { const r = await post({ op: "questions", code }); if (!r.ok) { say(why(r)); return false; } const keep = sel.value; qs = r.q; sel.textContent = ""; for (const x of qs) { const o = el("option", "", (x.used ? "✓ " : "") + (x.name ? x.name + ": " : "") + x.q); o.value = x.id; sel.append(o); } if (keep) sel.value = keep; if (!r.keys.grok) say("Внимание: на сайте нет ключа Grok, Гарик не ответит."); else if (!r.keys.claude) say("Внимание: на сайте нет ключа Claude, Шурик не ответит."); else say("Вопросов от зрителей: " + qs.filter((x) => !x.used).length); return true; };
  sel.onchange = () => { const q = qs.find((x) => String(x.id) === sel.value); if (q) { ta.value = (q.name ? q.name + ": " : "") + q.q; dr = { who: "zritel", stage: "zritel", qid: q.id }; } };
  const out = async () => { const v = ta.value.trim(); if (!dr || !v) { say("Сначала подготовь реплику."); return; } const same = v === dr.ru, r = await post({ op: "say", code, who: dr.who, stage: dr.stage, ru: v, qid: dr.qid, ...(same ? { en: dr.en, lt: dr.lt, uk: dr.uk } : {}) }); if (!r.ok) { say(why(r)); return; } dr = null; ta.value = ""; say("Реплика на сцене."); await load(); };
  const status = (v, x) => async () => { const r = await post({ op: "status", code, v }); say(r.ok ? x : why(r)); await load(); };
  const r1 = el("div", "rw"), r2 = el("div", "rw"); r2.style.marginTop = "10px";
  r1.append(mk("① Подготовить реплику", prep), mk("② Выпустить на сцену", out));
  r2.append(mk("🔔 Открыть ринг", status("live", "Ринг открыт, зрители видят «Идёт сейчас»."), 1), mk("🏁 Завершить", status("end", "Ринг завершён."), 1), mk("⏪ Вернуть часы", status("wait", "Снова идёт обратный отсчёт."), 1), mk("⌫ Убрать последнюю", async () => { const r = await post({ op: "undo", code }); say(r.ok ? "Последняя реплика убрана." : why(r)); await load(); }, 1), mk("Обновить вопросы", list, 1));
  work.append(nx, sel, ta, r1, r2); enter.onclick = async () => { code = c.value.trim(); try { work.hidden = !(await list()); } catch { say("Нет связи, попробуй ещё раз."); } if (work.hidden) code = ""; paint(); };
  const rw = el("div", "rw"); c.style.maxWidth = "240px"; rw.append(c, enter); h.append(rw, info, work); paint(); return h;
}
draw(); load(); setInterval(tick, 1000);
(function loop() { const near = START - Date.now() < 36e5 && st.status !== "end"; setTimeout(async () => { if (!document.hidden) await load(); loop(); }, near || st.status === "live" ? 6000 : 60000); })();
})();

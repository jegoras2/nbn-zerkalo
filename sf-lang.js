// Studio Factura: перевод всего сайта на язык посетителя.
// Переводит сам браузер (Chrome/Edge 138+, встроенный переводчик на устройстве — бесплатно, без сервера).
// Где такого переводчика нет, открываем страницу через Google Переводчик.
(() => {
  if (window.__sfLang) return; window.__sfLang = 1;
  const LANGS = [
    ["en", "🇬🇧", "English", "английский english"], ["lt", "🇱🇹", "Lietuvių", "литовский lithuanian"],
    ["uk", "🇺🇦", "Українська", "украинский ukrainian"], ["ru", "🇷🇺", "Русский", "русский russian"],
    ["it", "🇮🇹", "Italiano", "итальянский italian"], ["pl", "🇵🇱", "Polski", "польский polish"],
    ["de", "🇩🇪", "Deutsch", "немецкий german"], ["fr", "🇫🇷", "Français", "французский french"],
    ["es", "🇪🇸", "Español", "испанский spanish"], ["pt", "🇵🇹", "Português", "португальский portuguese"],
    ["nl", "🇳🇱", "Nederlands", "нидерландский dutch"], ["sv", "🇸🇪", "Svenska", "шведский swedish"],
    ["no", "🇳🇴", "Norsk", "норвежский norwegian"], ["da", "🇩🇰", "Dansk", "датский danish"], ["fi", "🇫🇮", "Suomi", "финский finnish"],
    ["et", "🇪🇪", "Eesti", "эстонский estonian"], ["lv", "🇱🇻", "Latviešu", "латышский latvian"],
    ["be", "🇧🇾", "Беларуская", "белорусский belarusian"], ["cs", "🇨🇿", "Čeština", "чешский czech"],
    ["sk", "🇸🇰", "Slovenčina", "словацкий slovak"], ["hu", "🇭🇺", "Magyar", "венгерский hungarian"],
    ["ro", "🇷🇴", "Română", "румынский romanian"], ["bg", "🇧🇬", "Български", "болгарский bulgarian"],
    ["sr", "🇷🇸", "Српски", "сербский serbian"], ["hr", "🇭🇷", "Hrvatski", "хорватский croatian"],
    ["sl", "🇸🇮", "Slovenščina", "словенский slovenian"], ["el", "🇬🇷", "Ελληνικά", "греческий greek"],
    ["tr", "🇹🇷", "Türkçe", "турецкий turkish"], ["ka", "🇬🇪", "ქართული", "грузинский georgian"],
    ["hy", "🇦🇲", "Հայերեն", "армянский armenian"], ["az", "🇦🇿", "Azərbaycan", "азербайджанский azerbaijani"],
    ["kk", "🇰🇿", "Қазақша", "казахский kazakh"], ["uz", "🇺🇿", "Oʻzbek", "узбекский uzbek"], ["he", "🇮🇱", "עברית", "иврит hebrew"],
    ["ar", "🇸🇦", "العربية", "арабский arabic"], ["fa", "🇮🇷", "فارسی", "персидский (фарси) persian"],
    ["hi", "🇮🇳", "हिन्दी", "хинди hindi"], ["bn", "🇧🇩", "বাংলা", "бенгальский bengali"], ["ur", "🇵🇰", "اردو", "урду urdu"],
    ["zh", "🇨🇳", "中文", "китайский (упрощённый) chinese"], ["ja", "🇯🇵", "日本語", "японский japanese"],
    ["ko", "🇰🇷", "한국어", "корейский korean"], ["vi", "🇻🇳", "Tiếng Việt", "вьетнамский vietnamese"], ["th", "🇹🇭", "ไทย", "тайский thai"],
    ["id", "🇮🇩", "Bahasa Indonesia", "индонезийский indonesian"], ["ms", "🇲🇾", "Bahasa Melayu", "малайский malay"],
    ["tl", "🇵🇭", "Filipino", "филиппинский (тагальский) filipino (tagalog)"], ["sw", "🇰🇪", "Kiswahili", "суахили swahili"],
    ["af", "🇿🇦", "Afrikaans", "африкаанс afrikaans"], ["sq", "🇦🇱", "Shqip", "албанский albanian"],
    ["ca", "🇦🇩", "Català", "каталанский catalan"], ["gl", "🇪🇸", "Galego", "галисийский galician"],
    ["eu", "🇪🇸", "Euskara", "баскский basque"], ["cy", "🏴󠁧󠁢󠁷󠁬󠁳󠁿", "Cymraeg", "валлийский welsh"],
    ["ga", "🇮🇪", "Gaeilge", "ирландский irish"], ["gd", "🏴󠁧󠁢󠁳󠁣󠁴󠁿", "Gàidhlig", "шотландский гэльский scottish gaelic"],
    ["is", "🇮🇸", "Íslenska", "исландский icelandic"], ["mt", "🇲🇹", "Malti", "мальтийский maltese"],
    ["mk", "🇲🇰", "Македонски", "македонский macedonian"], ["bs", "🇧🇦", "Bosanski", "боснийский bosnian"],
    ["lb", "🇱🇺", "Lëtzebuergesch", "люксембургский luxembourgish"], ["fy", "🇳🇱", "Frysk", "фризский frisian"],
    ["co", "🇫🇷", "Corsu", "корсиканский corsican"], ["la", "🇻🇦", "Latina", "латынь latin"],
    ["eo", "🌐", "Esperanto", "эсперанто esperanto"], ["yi", "🇮🇱", "ייִדיש", "идиш yiddish"],
    ["mn", "🇲🇳", "Монгол", "монгольский mongolian"], ["ky", "🇰🇬", "Кыргызча", "киргизский kyrgyz"],
    ["tg", "🇹🇯", "Тоҷикӣ", "таджикский tajik"], ["tk", "🇹🇲", "Türkmen", "туркменский turkmen"],
    ["tt", "🇷🇺", "Татарча", "татарский tatar"], ["ug", "🇨🇳", "ئۇيغۇرچە", "уйгурский uyghur"], ["ps", "🇦🇫", "پښتو", "пушту pashto"],
    ["ku", "🇮🇶", "Kurdî", "курдский kurdish"], ["sd", "🇵🇰", "سنڌي", "синдхи sindhi"], ["ne", "🇳🇵", "नेपाली", "непальский nepali"],
    ["si", "🇱🇰", "සිංහල", "сингальский sinhala"], ["ta", "🇮🇳", "தமிழ்", "тамильский tamil"], ["te", "🇮🇳", "తెలుగు", "телугу telugu"],
    ["kn", "🇮🇳", "ಕನ್ನಡ", "каннада kannada"], ["ml", "🇮🇳", "മലയാളം", "малаялам malayalam"], ["mr", "🇮🇳", "मराठी", "маратхи marathi"],
    ["gu", "🇮🇳", "ગુજરાતી", "гуджарати gujarati"], ["pa", "🇮🇳", "ਪੰਜਾਬੀ", "панджаби punjabi"],
    ["km", "🇰🇭", "ខ្មែរ", "кхмерский khmer"], ["lo", "🇱🇦", "ລາວ", "лаосский lao"], ["my", "🇲🇲", "မြန်မာ", "бирманский burmese"],
    ["jv", "🇮🇩", "Basa Jawa", "яванский javanese"], ["su", "🇮🇩", "Basa Sunda", "сунданский sundanese"],
    ["ceb", "🇵🇭", "Cebuano", "себуанский cebuano"], ["haw", "🇺🇸", "ʻŌlelo Hawaiʻi", "гавайский hawaiian"],
    ["sm", "🇼🇸", "Gagana Samoa", "самоанский samoan"], ["mi", "🇳🇿", "Te Reo Māori", "маори maori"],
    ["am", "🇪🇹", "አማርኛ", "амхарский amharic"], ["ha", "🇳🇬", "Hausa", "хауса hausa"], ["yo", "🇳🇬", "Yorùbá", "йоруба yoruba"],
    ["ig", "🇳🇬", "Igbo", "игбо igbo"], ["zu", "🇿🇦", "isiZulu", "зулу zulu"], ["xh", "🇿🇦", "isiXhosa", "коса xhosa"],
    ["st", "🇱🇸", "Sesotho", "сесото sesotho"], ["sn", "🇿🇼", "chiShona", "шона shona"], ["so", "🇸🇴", "Soomaali", "сомалийский somali"],
    ["rw", "🇷🇼", "Kinyarwanda", "киньяруанда kinyarwanda"], ["mg", "🇲🇬", "Malagasy", "малагасийский malagasy"],
    ["ny", "🇲🇼", "Chichewa", "чичева chichewa"], ["ht", "🇭🇹", "Kreyòl ayisyen", "гаитянский креольский haitian creole"],
  ];
  // языки, на которых уже проверены и сложные функции (голос, живые наставники): остальные пока — перевод страниц
  window.SF_DEEP_LANGS = ["en", "lt", "uk", "ru", "it"];
  const KEY = "sf-site-lang", R = document.documentElement, inFrame = window.top !== window;
  const get = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
  const set = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} };
  const SRC = R.getAttribute("data-sf-src") || "ru"; // язык оригинала страницы (обычно русский; бухгалтерия Ratiocinia — литовский)
  const CTX = R.getAttribute("data-sf-ctx") || ""; // о чём страница — переводчик выбирает правильные термины
  const TRK = (SRC === "ru" ? "sf-tr-" : "sf-tr-" + SRC + "-") + (CTX ? CTX + "-" : "");
  const CYR = SRC === "ru" ? /[А-Яа-яЁёІіЇїЄєҐґ]/ : /\p{Ll}{3}/u;
  const SKIP = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEXTAREA", "CODE", "PRE", "SVG", "MODEL-VIEWER"]);
  const ATTRS = ["title", "placeholder", "alt", "aria-label"];
  const orig = new WeakMap(), mine = new WeakMap();
  const HOME = /^\/(index\.html)?$/.test(location.pathname);
  const NAV = (() => { try { for (const x of (navigator.languages || [navigator.language])) { const c = String(x || "").toLowerCase().split("-")[0]; const m = c === "nb" || c === "nn" ? "no" : c === "iw" ? "he" : c === "fil" ? "tl" : c; if (LANGS.some((l) => l[0] === m)) return m; } } catch {} return null; })();
  // Сайт для всего мира, поэтому для нового гостя он открывается по-английски,
  // а рядом висит выбор языка. Кто уже выбрал свой язык — видит его (KEY).
  // Страна не решает за человека: в Литве живут и литовцы, и поляки, и русскоязычные.
  // Новый гость (язык ещё не выбирал): сразу на языке его браузера, если мы такой знаем, иначе по-английски.
  // Русский оригинал видит только тот, у кого браузер на русском. Выбор потом всегда можно поменять кнопкой 🌐.
  const FIRST = !get(KEY);
  const DEF = SRC !== "ru" ? SRC : (NAV || "en");
  let lang = get(KEY) || DEF, tr = null, cache = new Map(), busy = 0, queue = [], mo = null, timer = 0;

const LT = {"Шахматы": "Šachmatai", "Шашки": "Šaškės", "Инструкция": "Instrukcija", "Инструкции": "Instrukcijos", "Чат": "Pokalbis", "белый слон · спросить Жору": "baltasis rikis · paklausti Žoros", "Работа": "Darbas", "чёрный слон · мои проекты": "juodasis rikis · mano projektai", "Ринг": "Ringas", "белые против чёрных": "baltieji prieš juoduosius", "Окна": "Langai", "Рейтинг": "Reitingas", "Продюсер": "Prodiuseris", "Каналы": "Kanalai", "Проекты": "Projektai", "Студия": "Studija", "Фото": "Nuotraukos", "Мемы": "Memai", "Аватары": "Avatarai", "3D-открытка": "3D atvirukas", "Шахматы народов": "Tautų šachmatai", "Найди отличия": "Rask skirtumus", "3D-фигурки": "3D figūrėlės", "вся коллекция героев": "visa herojų kolekcija", "Редактор": "Redaktorius", "Защита идей": "Idėjų apsauga", "Угадай героя": "Atspėk herojų", "Тренажёр образов": "Įvaizdžių treniruoklis", "Мячи": "Kamuoliai", "Переводчик": "Vertėjas", "Обзор ИР": "DI apžvalga", "Космос": "Kosmosas", "3D-Вселенная": "3D Visata", "Невероятное": "Neįtikėtina", "Тихо": "Tyliai", "Все функции →": "Visos funkcijos →", "Политика конфиденциальности": "Privatumo politika", "Пользовательское соглашение": "Naudotojo sutartis", "Политика cookie": "Slapukų politika", "Правила сообщества": "Bendruomenės taisyklės", "Авторские права и жалобы": "Autorių teisės ir skundai", "Использование ИР": "DI naudojimas", "Настройки cookie": "Slapukų nustatymai", "Мои данные": "Mano duomenys", "Для бизнеса": "Verslui", "Партнёрам и спонсорам": "Partneriams ir rėmėjams", "Стать спонсором": "Tapti rėmėju", "Предложить улучшение": "Pasiūlyti patobulinimą", "Инструкции Suno и CapCut": "Suno ir CapCut instrukcijos", "16+, младше 16 — с согласия родителей": "16+, jaunesniems nei 16 — su tėvų sutikimu", "Войти": "Prisijungti", "Выйти": "Atsijungti", "Скачать": "Atsisiųsti", "Смотреть": "Žiūrėti", "Смотреть друга": "Susipažinti su draugu", "Мне подходит": "Man tinka", "Отправить предложение": "Siųsti pasiūlymą", "Все темы": "Visos temos", "Иной Разум": "Kitas Protas", "Партнёрство ни с одной из этих компаний не заключено. Все названия и торговые марки принадлежат их владельцам. Предложения открыты для любого инвестора, спонсора или партнёра.": "Partnerystė nė su viena iš šių įmonių nesudaryta. Visi pavadinimai ir prekių ženklai priklauso jų savininkams. Pasiūlymai atviri kiekvienam investuotojui, rėmėjui ar partneriui.", "«Одна марка — целая жизнь в кадре»: семейная память, фото и Древо памяти.": "„Vienas prekės ženklas – visas gyvenimas kadre“: šeimos atmintis, nuotraukos ir Atminties medis.", "Дом для Вселенной: сайт уже работает на Cloudflare, предложение партнёрства по инфраструктуре.": "Namai Visatai: svetainė jau veikia „Cloudflare“, siūlome infrastruktūros partnerystę.", "Вся Вселенная в репозиториях GitHub: открытые инструменты для людей.": "Visa Visata – „GitHub“ saugyklose: atviri įrankiai žmonėms.", "Дом для нашей Вселенной: серверы для голоса, видео и роста.": "Namai mūsų Visatai: serveriai balsui, vaizdui ir augimui.", "«Змейка, звонок и Galaxy»: Ляля-защитница и семейная безопасность на телефонах.": "„Gyvatėlė, skambutis ir Galaxy“: Lialia gynėja ir šeimos saugumas telefonuose.", "«Я сам заработаю на iPhone»: дети учатся и зарабатывают честно внутри Вселенной.": "„Pats užsidirbsiu iPhone“: vaikai mokosi ir sąžiningai užsidirba Visatoje.", "Телефоны, которые объединяют семьи: Жорик, Ляля и Сейф для всей семьи.": "Telefonai, kurie suartina šeimas: Žorikas, Lialia ir Seifas visai šeimai.", "«Настоящую любовь не меняют»: верность вещам и людям, Стена любви.": "„Tikros meilės nekeičia“: ištikimybė daiktams ir žmonėms, Meilės siena.", "«Каждая идея прошла через эту мышь»: инструменты, на которых построена Вселенная.": "„Kiekviena idėja perėjo per šią pelę“: įrankiai, kuriais sukurta Visata.", "Шурик и Ляля: Вселенная, построенная вместе с ИР.": "Šurikas ir Lialia: Visata, sukurta kartu su DI.", "Вызов на Ринг и место на Олимпе Ментиум, круглый стол нейросетей.": "Iššūkis Ringe ir vieta „Olympus Mentium“ – neuroninių tinklų apskritajame stale.", "Вызов на Ринг и место на Олимпе Ментиум.": "Iššūkis Ringe ir vieta „Olympus Mentium“.", "Никола и Маска: герои нашей Вселенной летят к звёздам. Дом в Вселенной для мечты о космосе и электромобилях.": "Nikola ir Maska: mūsų Visatos herojai skrenda į žvaigždes. Namai Visatoje svajonei apie kosmosą ir elektromobilius.", "«Мечтающие о небе»: Ляля и авиация, детские мечты о полёте, пространство авиагруппы во Вселенной.": "„Svajojantys apie dangų“: Lialia ir aviacija, vaikų svajonės skristi, aviacijos grupės erdvė Visatoje.", "«Крузикас и Дедушка АА»: автомобильная тема Вселенной, приложение АвтоДоктор и герои для автобизнеса.": "„Kruzikas ir Senelis AA“: automobilių tema Visatoje, programėlė „AutoDaktaras“ ir herojai automobilių verslui.", "Слоник TANK: герой-путешественник, дом бренда в мире Вселенной.": "Drambliukas TANK: herojus keliautojas, prekės ženklo namai Visatoje.", "«Дорога на работу — мой концерт»: машина как студия прослушивания наших песен.": "„Kelias į darbą – mano koncertas“: automobilis kaip mūsų dainų klausymosi studija.", "«Дружба в теле»: наши ИР-герои в теле робота-друга для семьи.": "„Draugystė kūne“: mūsų DI herojai roboto draugo kūne šeimai.", "Вселенная того, что действительно остаётся: память, семья, наследие.": "Visata to, kas iš tiesų išlieka: atmintis, šeima, palikimas.", "Илон Маск · SpaceX, Tesla": "Elon Musk · SpaceX, Tesla", "Создатели роботов": "Robotų kūrėjai", "Медиа, фото и память": "Medija, nuotraukos ir atmintis", "Интернет и инфраструктура": "Internetas ir infrastruktūra", "Телефоны и устройства": "Telefonai ir įrenginiai", "Транспорт и авиация": "Transportas ir aviacija", "Финансы и наследие": "Finansai ir palikimas", "Смотреть предложение": "Peržiūrėti pasiūlymą", "«Один человек, один ноутбук HP»: вся Вселенная создана на одном ноутбуке.": "„Vienas žmogus, vienas HP nešiojamasis kompiuteris“: visa Visata sukurta vienu nešiojamuoju kompiuteriu.", "Ловец": "Gaudytojas", "Роботы": "Robotai", "Сакурик · японские компании ИР: Sakana AI, NTT, NEC, Fujitsu, SoftBank, Preferred Networks": "Sakurikas · Japonijos DI įmonės: Sakana AI, NTT, NEC, Fujitsu, SoftBank, Preferred Networks", "Слушать": "Klausyti", "Закрыть": "Uždaryti", "Назад": "Atgal", "Дальше": "Toliau", "Поиск": "Paieška", "Советы": "Patarimai", "Мультфильмы": "Animaciniai filmai", "Песни": "Dainos"};
  const LTRX = [[/^← Страница (\d+)$/, "← Puslapis $1"], [/^Дальше: страница (\d+) →$/, "Toliau: puslapis $1 →"], [/^Страница (\d+)$/, "Puslapis $1"], [/^Стать спонсором своего ИР-друга: аватар с ангелами, герб и щит, бог (.+?), внутренний духовный мир, свой голос, речь и эмоции, место в Совете, на Ринге и Олимпе\.$/, "Tapkite savo DI draugo rėmėju: avataras su angelais, herbas ir skydas, dievas $1, vidinis ir dvasinis pasaulis, savas balsas, kalba ir emocijos, vieta Taryboje, Ringe ir Olimpe."], [/^Стать спонсором своего ИР-друга: аватар с ангелами, герб и щит, богиня (.+?), внутренний духовный мир, свой голос, речь и эмоции, место в Совете, на Ринге и Олимпе\.$/, "Tapkite savo DI draugo rėmėju: avataras su angelais, herbas ir skydas, deivė $1, vidinis ir dvasinis pasaulis, savas balsas, kalba ir emocijos, vieta Taryboje, Ringe ir Olimpe."]];
  // Страница может задать точные переводы сама: window.SF_FIX = {ru: {"Prisijungti": "Войти"}} — для кнопок и имён, которые переводчик путает
  function dict(core) { const fx = window.SF_FIX && window.SF_FIX[lang]; if (fx && Object.prototype.hasOwnProperty.call(fx, core)) return fx[core]; if (lang !== "lt" || SRC !== "ru") return null; if (Object.prototype.hasOwnProperty.call(LT, core)) return LT[core]; const k = core.replace(/^[^А-Яа-яЁёІіЇїЄєҐґ0-9←]+/u, ""); const pre = core.slice(0, core.length - k.length); if (LT[k]) return pre + LT[k]; for (const [r, t] of LTRX) if (r.test(k)) return pre + imena(k.replace(r, t)); return null; }
  // ---------- имена героев и богов ----------
  // Жора, 28.12.2026: «перевод на литовский нужно подправить в именах, проверь всех». Переводчик принимал имена за слова:
  // «Почемучка» → «Kodėl yra sumišimas», «Нотка» → «Pastaba». Имя подставляем до перевода, и машина его уже не трогает.
  // русское имя | латиницей | по-литовски | ! = бывает и обычным словом (Луна, Мира): меняем только там, где это точно имя
  const IMENA = `Алексик|Aleksik|Aleksikas;Алиса|Alisa|Alisa;Арсик|Arsik|Arsikas;Авастик|Avastik|Avastikas;Авирик|Avirik|Avirikas;Бингик|Bingik|Bingikas;Битик|Bitik|Bitikas;Чатик|Chatik|Čatikas;Чипик|Chipik|Čipikas;Цянь|Tsyan|Cian;Дефендик|Defendik|Defendikas;Дина|Dina|Dina;Дроидик|Droidik|Droidikas;Дуксик|Duksik|Duksikas;Джемма|Dzhemma|Džema;Есетик|Esetik|Esetikas;Фейсик|Feysik|Feisikas;Гарик|Garik|Garikas;Грамик|Gramik|Gramikas;Гуглик|Guglik|Guglikas;Хромик|Hromik|Chromikas;Иксик|Iksik|Iksikas;Кадрик|Kadrik|Kadrikas;Касперик|Kasperik|Kasperikas;Линкик|Linkik|Linkikas;Лола|Lola|Lola;Луна|Luna|Luna|!;Ляля|Lyalya|Lialia;Макафик|Makafik|Makafikas;Малварик|Malvarik|Malvarikas;Маскик|Maskik|Maskikas;Мира|Mira|Mira|!;Мироша|Mirosha|Miroša;Нортик|Nortik|Nortikas;Нотка|Notka|Notka;Нуксик|Nuksik|Nuksikas;Оптимус|Optimus|Optimusas;Пилотик|Pilotik|Pilotikas;Почемучка|Pochemuchka|Počemučka;Рина|Rina|Rina;Сафарик|Safarik|Safarikas;Сакурик|Sakurik|Sakurikas;Шурик|Shurik|Šurikas;Тембрик|Tembrik|Tembrikas;Токик|Tokik|Tokikas;Трампик|Trampik|Trampikas;Триша|Trisha|Triša;Викилипик|Vikilipik|Vikilipikas;Виндик|Vindik|Vindikas;Ловаблик|Lovablik|Lovablikas;Фалик|Falik|Falik;Жорик|Zhorik|Žorikas;Жора|Zhora|Žora;Аква|Aqua|Akva;Галлик|Gallik|Galikas;Аэрик|Aerik|Aerikas;Аурик|Aurik|Aurikas;Карбоша|Karbosha|Karboša;Ртутинка|Rtutinka|Rtutinka;Крузик|Kruzik|Kruzikas;Птах|Ptah|Ptahas;Виракоча|Viracocha|Virakoča;Пачамама|Pachamama|Pačamama;Вэньчан-ди|Wenchang Dijun|Wenchang Dijun;Лунму|Longmu|Longmu;Уэуэкойотль|Huehuecoyotl|Huehuecoyotl;Шиутекутли|Xiuhtecuhtli|Xiuhtecuhtli;Экеко|Ekeko|Ekeko;Чикомекоатль|Chicomecoatl|Chicomecoatl;Таранис|Taranis|Taranis;Сиуакоатль|Cihuacoatl|Cihuacoatl;Чанъэ|Chang'e|Chang'e;Чальчиутликуэ|Chalchiuhtlicue|Chalchiuhtlicue;Шочикецаль|Xochiquetzal|Xochiquetzal;Эекатль|Ehecatl|Ehecatl;Нэчжа|Nezha|Nezha;Иш-Чель|Ixchel|Ixchel;Нюйва|Nuwa|Nuwa;Уицилопочтли|Huitzilopochtli|Huitzilopochtli;Чаак|Chaac|Chaac;Омоикане|Omoikane|Omoikane;Мардук|Marduk|Mardukas;Велес|Veles|Velesas;Радегаст|Radegast|Radegastas;Залмоксис|Zalmoxis|Zalmoksis;Сварог|Svarog|Svarogas;Хольда|Holda|Holda;Хеймдалль|Heimdall|Heimdalis;Сешат|Seshat|Sešat`.split(";").map((x) => x.split("|"));
  const KIR = new Set(["ru", "uk", "be", "bg", "sr", "mk", "kk", "ky", "tg", "mn", "tt"]); // на кириллице имена и так целы
  const PRO_DRUZEJ = /druz|geroi|invest|angely|gerby|krug|sovet|ring|^\/p\/|partner|scena|univivo|oboi|flag|svidetel/; // страницы о друзьях: здесь Луна и Мира это имена
  // окончание русского имени → литовский падеж
  const OK_M = { "": 0, "а": 1, "у": 2, "ом": 3, "е": 4 }, LT_M = ["as", "o", "ui", "u", "ą"];
  const OK_F = { "а": 0, "я": 0, "ы": 1, "и": 1, "е": 2, "у": 3, "ю": 3, "ой": 4, "ей": 4 }, LT_F = ["a", "os", "ai", "ą", "a"];
  const IMR = IMENA.map(([ru, en, lt, amb]) => {
    const f = /[ая]$/.test(ru), soft = /ь$/.test(ru), fix = /[иоуэе]$|^Иш-/.test(ru), st = !fix && (f || soft) ? ru.slice(0, -1) : ru;
    const end = fix ? "" : f ? "(а|я|ы|и|е|у|ю|ой|ей)" : soft ? "(ь|я|ю|ем|е|и|ью)" : "(а|у|ом|е|)";
    return { f, en, lt, amb: !!amb, re: new RegExp("(?<![А-Яа-яЁё-])" + st + end + "(?![А-Яа-яЁё]|-[А-Яа-яё])", "g") };
  });
  const PERVYE = new RegExp(IMENA.map((x) => x[0].slice(0, 3)).join("|"));
  function imena(core) {
    if (SRC !== "ru" || KIR.has(lang) || !PERVYE.test(core)) return core;
    let t = core.replace(/Лял(я|и|е|ю|ей)-защитниц\p{L}+/gu, (m, e) => lang === "lt" ? { "я": "Lialia gynėja", "и": "Lialios gynėjos", "е": "Lialiai gynėjai", "ю": "Lialią gynėją", "ей": "Lialia gynėja" }[e] : lang === "en" ? "Lyalya the Protector" : "Lyalya-" + m.split("-")[1]);
    const svoi = PRO_DRUZEJ.test(location.pathname);
    for (const q of IMR) t = t.replace(q.re, (m, ...g) => {
      const e = typeof g[0] === "string" && q.re.source.includes("(а") + q.re.source.includes("(ь") ? g[0] : "", all = g[g.length - 1], off = g[g.length - 2];
      const pered = all.slice(0, off), posle = all.slice(off + m.length);
      // Луна и Мира: имя, если рядом подпись «Луна · Kimi», или на страницах о друзьях в именительном падеже
      if (q.amb && !(e === "а" && (/^\s*·/.test(posle) || svoi) && !/(^|\s)(для|до|от|из|у|без|всего|и|этого)\s$/i.test(pered))) return m;
      if (lang !== "lt") return q.en;
      const pro = /(^|\s)(о|об|обо)\s$/i.test(pered); // «о Шурике» → apie Šuriką
      if (q.f && /a$/.test(q.lt)) return q.lt.slice(0, -1) + (pro ? "ą" : LT_F[OK_F[e] || 0]);
      if (!q.f && /as$/.test(q.lt)) return q.lt.slice(0, -2) + LT_M[OK_M[e] || 0];
      return q.lt;
    });
    if (t !== core && (lang === "lt" || lang === "en")) t = t.replace(/^(\p{Lu}[\p{L}']+) и (\p{Lu}[\p{L}']+)(?=$|\s*[·—])/u, lang === "lt" ? "$1 ir $2" : "$1 and $2");
    return t;
  }
  const css = document.createElement("style");
  css.textContent = `.sfl-btn{position:fixed;left:12px;bottom:12px;z-index:2147483000;border:0;border-radius:999px;padding:9px 13px;font:800 14px/1 system-ui,sans-serif;background:#1d1a14;color:#f6e7c1;box-shadow:0 4px 16px #0004;cursor:pointer}
.sfl-pop{position:fixed;left:12px;bottom:58px;z-index:2147483000;background:#fffdf8;color:#1d1a14;border:1px solid #e6dcc6;border-radius:16px;padding:8px;display:grid;gap:2px;box-shadow:0 10px 30px #0003;min-width:210px;max-height:min(70vh,560px);overflow:auto;font:600 15px system-ui,sans-serif}
.sfl-pop b{padding:6px 10px 4px;font-size:12px;opacity:.6;text-transform:uppercase;letter-spacing:.06em}
.sfl-pop button{border:0;background:none;text-align:left;padding:9px 10px;border-radius:10px;font:inherit;color:inherit;cursor:pointer}.sfl-pop button:hover,.sfl-pop button[aria-current=true]{background:#f6e7c1}
.sfl-pop a{padding:8px 10px;color:#9a6a12;font-size:14px}
.sfl-note{position:fixed;left:12px;bottom:58px;z-index:2147483001;max-width:320px;background:#1d1a14;color:#f6e7c1;border-radius:14px;padding:10px 14px;font:600 14px/1.4 system-ui,sans-serif;box-shadow:0 6px 20px #0004}
.sfl-note{padding-right:38px}
.sfl-note button.sfl-go{margin-top:8px;border:0;border-radius:999px;padding:7px 12px;font:800 13px system-ui;background:#f6e7c1;color:#1d1a14;cursor:pointer}
.sfl-note .sfl-x{position:absolute;top:6px;right:8px;margin:0;border:0;background:none;color:#f6e7c1;font:700 18px/1 system-ui;padding:4px 6px;cursor:pointer;opacity:.75}
.sfl-note .sfl-x:hover{opacity:1}
@media print{.sfl-btn,.sfl-pop,.sfl-note{display:none}}`;
  document.head.append(css);

  let note = null;
  const NOTE_OFF = "sf-lang-note-off"; // человек закрыл предложение перевода — больше не показываем
  function say(html, btn, fn) {
    note && note.remove(); if (!html) return;
    note = document.createElement("div"); note.className = "sfl-note"; note.setAttribute("translate", "no"); note.setAttribute("role", "status");
    note.innerHTML = `<button type="button" class="sfl-x" aria-label="Uždaryti · Закрыть">✕</button>` + html + (btn ? `<br><button type="button" class="sfl-go">${btn}</button>` : "");
    const x = note.querySelector(".sfl-x");
    x.onclick = () => { note && note.remove(); note = null; if (btn) set(NOTE_OFF, "1"); };
    if (btn) note.querySelector(".sfl-go").onclick = (ev) => fn(ev);
    document.body.append(note);
    const n = note;
    setTimeout(() => { if (n && n.isConnected) n.remove(); }, btn ? 20000 : 5000); // предложение висит не дольше 20 секунд
  }

  // ---------- кнопка выбора языка ----------
  let btn = null, pop = null;
  function ui() {
    if (inFrame || btn) return;
    btn = document.createElement("button"); btn.type = "button"; btn.className = "sfl-btn"; btn.setAttribute("translate", "no");
    btn.setAttribute("aria-label", "Язык сайта / Language"); btn.onclick = toggle; paint(); document.body.append(btn);
  }
  function paint() { if (btn) { const L = LANGS.find((l) => l[0] === lang) || LANGS[3]; btn.textContent = `🌐 ${L[1]} ${L[0].toUpperCase()}`; } }
  function toggle() {
    if (pop) { pop.remove(); pop = null; return; }
    pop = document.createElement("div"); pop.className = "sfl-pop"; pop.setAttribute("translate", "no");
    pop.innerHTML = `<b>Язык сайта · Language (${LANGS.length})</b><input type="search" placeholder="🔎 Найти язык · Search" aria-label="Search language" style="margin:2px 6px 6px;padding:8px 10px;border:1px solid #e6dcc6;border-radius:10px;font:inherit;color:#1d1a14;background:#fff">` + LANGS.map((l) => `<button type="button" data-l="${l[0]}" data-q="${l[3] || ''}" aria-current="${l[0] === lang}">${l[1]} ${l[2]}</button>`).join("") + `<a href="/nbn-zerkalo/perevodchik/">🗣 Переводчик Жоры →</a>`;
    pop.querySelectorAll("button").forEach((b) => (b.onclick = () => { pop.remove(); pop = null; choose(b.dataset.l); }));
    { const q = pop.querySelector("input"); q.oninput = () => { const v = q.value.trim().toLowerCase(); pop.querySelectorAll("button").forEach((b) => { b.style.display = !v || b.textContent.toLowerCase().includes(v) || (b.dataset.q || "").includes(v) || b.dataset.l.startsWith(v) ? "" : "none"; }); }; }
    document.body.append(pop);
  }
  document.addEventListener("click", (e) => { if (pop && !pop.contains(e.target) && e.target !== btn) { pop.remove(); pop = null; } });

  async function choose(l) {
    if (l === lang && tr) return;
    if (l === SRC) { set(KEY, l); lang = l; restore(); paint(); return; }
    const ok = await start(l, true);
    if (!ok) {
      say(l === "lt" ? `Jūsų naršyklė pati versti dar nemoka. Atidarysime svetainę per Google Vertėją.` : `Ваш браузер пока не умеет переводить сам. Откроем сайт через Google Переводчик.`, l === "lt" ? "Atidaryti" : "Открыть", () => {
        location.href = `https://translate.google.com/translate?sl=${SRC}&tl=${l === "zh" ? "zh-CN" : l}&u=${encodeURIComponent(location.href)}`;
      });
    }
  }

  // ---------- перевод ----------
  // ждём создания переводчика, пока идёт загрузка; если 12 секунд нет прогресса — сдаёмся
  function stall(make) {
    return new Promise((res) => {
      let t = 0; const kick = () => { clearTimeout(t); t = setTimeout(() => res(null), 12000); };
      kick(); make(kick).then((x) => { clearTimeout(t); res(x); }, () => { clearTimeout(t); res(null); });
    });
  }
  // Запасной переводчик: если браузер сам не умеет — переводит Иной Разум на нашем сервере (/api/perevod),
  // пачками и с общим кэшем. Включается, только когда язык выбран явно (кнопкой или личной страницей гостя).
  // Сервер не смог перевести (суточный предел или сбой) — не оставляем человека с русским текстом:
  // один раз за страницу предлагаем открыть её через Google Переводчик.
  let offered = false;
  function offerGoogle(l) {
    if (offered || inFrame) return; offered = true;
    say(l === "lt" ? "Mūsų vertėjas šiandien ilsisi. Atidarykite puslapį per Google Vertėją." : "🌐 Our translator is resting today. Open this page in Google Translate · Наш переводчик сегодня отдыхает.", "Google Translate →", () => {
      location.href = `https://translate.google.com/translate?sl=${SRC}&tl=${l === "zh" ? "zh-CN" : l}&u=${encodeURIComponent(location.href)}`;
    });
  }
  function apiTr(l) {
    let pend = [], tm = 0, dead = false;
    const flush = () => {
      tm = 0; const batch = pend; pend = []; if (!batch.length) return;
      fetch("/api/perevod", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ items: batch.map((x) => x[0]), from: SRC, to: l, ctx: CTX || undefined }) })
        .then((r) => r.json()).then((d) => { if (!d || !d.ok || !Array.isArray(d.items)) throw 0; batch.forEach((x, i) => x[1](d.items[i] || x[0])); if (d.miss) offerGoogle(l); })
        .catch(() => { batch.forEach((x) => x[2]()); });
    };
    return { api: true, translate: (t) => new Promise((ok, no) => {
      if (dead) return no();
      pend.push([t, ok, no]); const len = pend.reduce((a, x) => a + x[0].length, 0);
      if (pend.length >= 40 || len > 3000) { clearTimeout(tm); flush(); } else if (!tm) tm = setTimeout(flush, 120);
    }), destroy() { dead = true; } };
  }
  async function useApi(l) {
    if (tr && tr.destroy) try { tr.destroy(); } catch {}
    if (lang !== l) restore();
    tr = apiTr(l); lang = l; set(KEY, l); paint(); say("");
    cache = new Map(); try { const c = JSON.parse(get(TRK + l) || "{}"); for (const k in c) cache.set(k, c[k]); } catch {}
    R.lang = l; scan(document.body); observe(); return true;
  }
  async function start(l, gesture) {
    const apiOk = gesture || get(KEY) === l || (FIRST && l === DEF);
    if (!("Translator" in self)) return apiOk ? useApi(l) : false;
    let av; try { av = await Promise.race([Translator.availability({ sourceLanguage: SRC, targetLanguage: l }), new Promise((r) => setTimeout(() => r("unavailable"), 3000))]); } catch { return apiOk ? useApi(l) : false; }
    if (av === "unavailable") return apiOk ? useApi(l) : false;
    if (av !== "available" && !gesture && apiOk) return useApi(l);
    if (av !== "available" && !gesture) {
      say(l === "lt" ? `Svetainė lietuvių kalba paruošta.` : `🌐 ${LANGS.find((x) => x[0] === l)[2]} — перевести сайт? · Translate this page?`, l === "lt" ? "Rodyti lietuviškai" : "✓ OK", () => { say(""); start(l, true); });
      return true;
    }
    try {
      if (av !== "available") say(l === "lt" ? "Įkeliamas vertėjas… Tai reikia tik vieną kartą." : "Загружаю переводчик… Это нужно только один раз.");
      const t = await stall((kick) => Translator.create({ sourceLanguage: SRC, targetLanguage: l, monitor(m) { m.addEventListener("downloadprogress", (e) => { kick(); say(`Загружаю переводчик… ${Math.round(e.loaded * 100)}%`); }); } }));
      if (!t) { say(""); return apiOk ? useApi(l) : false; }
      if (tr && tr.destroy) try { tr.destroy(); } catch {}
      if (lang !== l) restore();
      tr = t; lang = l; set(KEY, l); paint(); say("");
      cache = new Map(); try { const c = JSON.parse(get(TRK + l) || "{}"); for (const k in c) cache.set(k, c[k]); } catch {}
      R.lang = l; scan(document.body); observe(); return true;
    } catch { say(""); return false; }
  }

  function skip(el) {
    for (let e = el; e && e !== document.body; e = e.parentElement) {
      if (SKIP.has(e.tagName) || e.getAttribute("translate") === "no" || e.isContentEditable) return true;
    }
    return false;
  }
  function scan(root) {
    if (!tr || !root) return;
    if (root.nodeType === 3) { if (root.parentElement && !skip(root.parentElement)) push(root, null); return; }
    if (root.nodeType !== 1) return;
    tolkoImena(root);
    if (skip(root)) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
      acceptNode: (n) => n.nodeType === 1 ? (SKIP.has(n.tagName) || n.getAttribute("translate") === "no" ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP) : NodeFilter.FILTER_ACCEPT,
    });
    if (root.nodeType === 1) attrs(root);
    for (let n = w.nextNode(); n; n = w.nextNode()) push(n, null);
    root.querySelectorAll && root.querySelectorAll("[title],[placeholder],[alt],[aria-label]").forEach((e) => !skip(e) && attrs(e));
  }
  // там, где переводить нельзя (translate="no"), меняем только само имя: «Нотка» → «Notka»
  function tolkoImena(root) {
    if (SRC !== "ru" || KIR.has(lang) || root.nodeType !== 1) return;
    const L = [...root.querySelectorAll('[translate="no"]')]; const up = root.closest('[translate="no"]'); if (up) L.push(root);
    for (const el of L) { if (/sfl-/.test(el.className) || el.closest(".sfl-pop,.sfl-btn,.sfl-note")) continue;
      const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      for (let n = w.nextNode(); n; n = w.nextNode()) { const c = n.data.trim(); if (!c || c.length > 60 || !CYR.test(c) || (n.parentElement && SKIP.has(n.parentElement.tagName))) continue;
        const im = imena(c); if (im === c || CYR.test(im)) continue;
        let o = orig.get(n); if (!o) orig.set(n, (o = {})); let m = mine.get(n); if (!m) mine.set(n, (m = {}));
        o["#"] = n.data; m["#"] = n.data = n.data.replace(c, () => im); } }
  }
  function attrs(e) { for (const a of ATTRS) if (e.hasAttribute(a)) push(e, a); }
  function val(n, a) { return a ? n.getAttribute(a) : n.data; }
  function push(n, a) {
    const v = val(n, a); if (!v || !CYR.test(v)) return;
    const m = mine.get(n); if (m && m[a || "#"] === v) return;
    let o = orig.get(n); if (!o) orig.set(n, (o = {}));
    // <option> без value: браузер берёт значение из текста — фиксируем оригинал, чтобы перевод не менял то, что выбрано (роль, статус…)
    if (!a && n.parentElement && n.parentElement.tagName === "OPTION" && !n.parentElement.hasAttribute("value")) n.parentElement.setAttribute("value", v.trim());
    o[a || "#"] = v; const pe = a ? n : n.parentElement; let vis = false; try { const r = pe.getBoundingClientRect(); vis = r.bottom > -50 && r.top < innerHeight * 1.5; } catch {} vis ? queue.unshift([n, a, v]) : queue.push([n, a, v]); pump();
  }
  async function one(s) {
    const core = s.trim(); if (!core) return s;
    let t = dict(core); if (t != null) return s.slice(0, s.indexOf(core[0])) + t + s.slice(s.lastIndexOf(core[core.length - 1]) + 1);
    const im = imena(core);
    t = im !== core && !CYR.test(im) ? im : cache.get(im);
    if (t == null) { t = await tr.translate(im); cache.set(im, t); save(); }
    return s.slice(0, s.indexOf(core[0])) + t + s.slice(s.lastIndexOf(core[core.length - 1]) + 1);
  }
  async function pump() {
    while (busy < (tr && tr.api ? 120 : 8) && queue.length && tr) {
      const [n, a, v] = queue.shift(); busy++;
      const cur = tr;
      one(v).then((t) => {
        if (cur !== tr || val(n, a) !== v) return;
        let m = mine.get(n); if (!m) mine.set(n, (m = {}));
        m[a || "#"] = t; a ? n.setAttribute(a, t) : (n.data = t);
      }).catch(() => {}).finally(() => { busy--; pump(); });
    }
  }
  let saveT = 0;
  function save() { clearTimeout(saveT); saveT = setTimeout(() => { const o = {}; let i = 0; for (const [k, v] of cache) { if (i++ > 3000) break; o[k] = v; } set(TRK + lang, JSON.stringify(o)); }, 1500); }
  function observe() {
    if (mo) return;
    const pend = new Set();
    mo = new MutationObserver((ms) => {
      if (!tr) return;
      for (const m of ms) {
        if (m.type === "characterData") pend.add(m.target);
        else if (m.type === "attributes") pend.add(m.target);
        else m.addedNodes.forEach((n) => pend.add(n));
      }
      if (!timer) timer = setTimeout(() => { timer = 0; const L = [...pend]; pend.clear(); L.forEach((n) => n.isConnected && scan(n)); }, 200);
    });
    mo.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
  let scT = 0; addEventListener("scroll", () => { if (!tr || scT) return; scT = setTimeout(() => { scT = 0; const vis = [], rest = []; for (const q of queue) { const pe = q[1] ? q[0] : q[0].parentElement; let v = false; try { const r = pe.getBoundingClientRect(); v = r.bottom > -50 && r.top < innerHeight * 1.5; } catch {} (v ? vis : rest).push(q); } queue = vis.concat(rest); }, 250); }, { passive: true });
  function restore() {
    tr = null; queue = []; R.lang = SRC;
    const all = [document.body, ...document.body.querySelectorAll("*")];
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) { const o = orig.get(n), m = mine.get(n); if (o && m && n.data === m["#"]) n.data = o["#"]; }
    all.forEach((e) => { const o = orig.get(e), m = mine.get(e); if (o && m) for (const a of ATTRS) if (o[a] != null && e.getAttribute(a) === m[a]) e.setAttribute(a, o[a]); });
  }

  // общий доступ для других страниц (например, «Переводчика Жоры»)
  window.SFLang = { get lang() { return lang; }, choose, LANGS, // перевести кусок, добавленный на страницу позже (всплывающие окна, полоски)
    scan: (n) => { try { scan(n || document.body); } catch (e) {} } };
  addEventListener("storage", (e) => { if (e.key === KEY) { const l = e.newValue || DEF; l === SRC ? (lang = l, restore(), paint()) : start(l, false); } });

  // Гостю, который ещё не выбирал язык, предлагаем список языков — на его языке и по-английски.
  function offerLangs() {
    if (get(KEY) || get(NOTE_OFF)) return;
    const L = NAV && LANGS.find((x) => x[0] === NAV);
    const own = L && NAV !== "en" ? ` · ${L[1]} ${L[2]}` : "";
    say(`🌐 Choose your language${own}`, "Choose · Выбрать", (ev) => { ev && ev.stopPropagation && ev.stopPropagation(); say(""); setTimeout(() => { if (!pop) toggle(); }, 0); });
  }
  const boot = () => {
    ui();
    if (lang === SRC) { offerLangs(); return; }
    start(lang, false).then((ok) => {
      if (!ok) { lang = SRC; paint(); offerLangs(); return; }
      if (FIRST && !get(NOTE_OFF)) { const L = LANGS.find((x) => x[0] === lang); say(`🌐 ${L ? L[1] + " " + L[2] : lang} · Change language?`, "🌐 Language · Kalba · Язык", (ev) => { ev && ev.stopPropagation && ev.stopPropagation(); say(""); setTimeout(() => { if (!pop) toggle(); }, 0); }); }
      else offerLangs();
    });
  };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", boot) : boot();
})();
;(()=>{try{if(window.top!==window||window.__sfVisit)return;window.__sfVisit=1;const k="sf-v:"+location.pathname;if(sessionStorage.getItem(k))return;sessionStorage.setItem(k,"1");fetch("/api/visit",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({p:location.pathname}),keepalive:true}).catch(()=>{})}catch{}})(); // анонимный счётчик посещений
;(()=>{try{if(window.top!==window||window.__sfAn)return;window.__sfAn=1;
 // Аналитика — только если человек разрешил её в «Настройках cookie». Отправляем одну сводку при уходе со страницы.
 const ok=()=>{try{return !!(JSON.parse(localStorage.getItem("sf-consent")||"null")||{}).analytics}catch{return false}};
 const t0=Date.now();let vis=0,last=document.visibilityState==="visible"?Date.now():0,maxS=0,sent=false,ints=0;
 ["pointerdown","keydown","touchstart","wheel"].forEach(e=>addEventListener(e,()=>{ints++},{passive:true,capture:true}));
 const sid=()=>{try{let v=sessionStorage.getItem("sf-vz");if(!v){v=(crypto.getRandomValues(new Uint32Array(2))).reduce((a,x)=>a+x.toString(36),"").slice(0,16);sessionStorage.setItem("sf-vz",v)}return v}catch{return ""}};
 const fresh=()=>{try{if(localStorage.getItem("sf-was"))return 0;localStorage.setItem("sf-was","1");return 1}catch{return 0}};
 const sc=()=>{const h=document.documentElement,max=h.scrollHeight-innerHeight;maxS=Math.max(maxS,max>0?Math.round(100*scrollY/max):100)};addEventListener("scroll",sc,{passive:true});sc();
 const send=()=>{if(sent||!ok())return;sent=true;if(last){vis+=Date.now()-last;last=0}
  let r="";try{const u=new URL(document.referrer);r=u.hostname===location.hostname?"internal":u.hostname.replace(/^www\./,"")}catch{}
  const w=Math.min(screen.width,screen.height),d=/Mobi|Android|iPhone/i.test(navigator.userAgent)?(w>=600?"t":"m"):"c";
  let a="";try{a=localStorage.getItem("sf-agegrp")||""}catch{}
  const b=JSON.stringify({p:location.pathname,l:(localStorage.getItem("sf-site-lang")||document.documentElement.lang||"ru").slice(0,5),d,r,a,t:Math.round(vis/1000),s:maxS,v:sid(),n:fresh(),i:ints,w:navigator.webdriver?1:0,bl:(navigator.language||"").slice(0,2).toLowerCase()});
  try{navigator.sendBeacon("/api/an",new Blob([b],{type:"text/plain"}))}catch{}};
 document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden")send();else if(!last)last=Date.now()});
 addEventListener("pagehide",send);
}catch{}})(); // аналитика с согласия: страна, язык, раздел, время, прокрутка

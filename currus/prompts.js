// Currus: задумки для Арены (Image Edit) по каждому узлу. Основа: загруженная картинка из Арены.
import { BODIES } from "./spec.js";
const KEEP = "Using the uploaded image as the reference, keep exactly the same car: the same body shape and proportions, the same camera angle, the same lighting and the same background. Change only";
const END = ", photorealistic, no text, no logos, no watermark";
const KEEPRU = "По загруженной картинке: та же машина, те же формы и пропорции кузова, тот же ракурс, свет и фон. Меняется только";

function item(t, en, ru) { return { t, en, ru }; }
function edit(t, enPart, ruPart) {
  return item(t, `${KEEP} ${enPart}${END}`, `${KEEPRU} ${ruPart}. Без текста, логотипов и водяных знаков.`);
}
function free(t, en, ru) { return item(t, en + END, ru + " Без текста, логотипов и водяных знаков."); }

export function makePrompts(c) {
  const B = BODIES[c.body] || BODIES.hatch;
  const car = `${B.en} electric car`;
  const G = [];

  G.push({ k: "color", title: "Цвет кузова", note: "Одна и та же машина в разных цветах. Загрузи картинку из Арены и выбери Image Edit.", items: [
    ["pearl white", "жемчужно-белый"], ["deep midnight blue metallic", "глубокий тёмно-синий металлик"], ["british racing green", "британский гоночный зелёный"],
    ["signal red", "сигнальный красный"], ["matte graphite grey", "матовый графитовый серый"], ["champagne gold metallic", "золотой «шампань» металлик"],
    ["sunset orange pearl", "оранжевый закат, перламутр"], ["silver body with a contrasting black roof", "серебристый кузов с контрастной чёрной крышей"]
  ].map(([e, r]) => edit("Цвет: " + r, `the paint colour of the body to ${e}, with realistic reflections`, `цвет краски кузова: ${r}, с честными отражениями`)) });

  G.push({ k: "roof", title: "Крыша: обычная, панорамная, кабриолет", note: "Крыша меняется отдельно от остального.", items: [
    edit("Панорамная стеклянная крыша", "the roof to a full panoramic glass roof with thin dark frames, the interior slightly visible through the tinted glass", "крышу на сплошную панорамную стеклянную с тонкими тёмными рамками, салон чуть виден сквозь тонированное стекло"),
    edit("Кабриолет, крыша сложена", `the car into a convertible: the roof is folded away, open cockpit, seats and dashboard visible from above, windshield frame stays`, "машину на кабриолет: крыша сложена, открытый салон, сиденья и панель видны сверху, рамка лобового стекла остаётся"),
    edit("Кабриолет, мягкая крыша закрыта", "the roof to a closed black fabric soft top of a convertible with a small glass rear window", "крышу на закрытую чёрную тканевую от кабриолета с маленьким задним стеклом"),
    edit("Чёрная крыша и стойки", "the roof, pillars and mirror caps to gloss black while the body keeps its colour", "крышу, стойки и корпуса зеркал на глянцевый чёрный, цвет кузова остаётся"),
    edit("Рейлинги и багажник на крыше", "the roof to have slim aluminium roof rails and a low aerodynamic cargo box", "на крыше тонкие алюминиевые рейлинги и низкий аэродинамический бокс")
  ] });

  G.push({ k: "lights", title: "Фары и фонари", note: "Передний и задний свет в одном стиле.", items: [
    edit("Тонкие светодиодные полосы", "the headlights to slim horizontal LED strips with a sharp daytime-running-light signature, and the tail lights to matching thin red strips", "фары на тонкие горизонтальные светодиодные полосы с чёткой дневной подсветкой, а задние фонари на такие же тонкие красные полосы"),
    edit("Круглые ретро-фары", "the headlights to round retro LED headlights with a ring daytime light, and round tail lights to match", "фары на круглые ретро-светодиодные с кольцевой дневной подсветкой, а задние фонари тоже круглые"),
    edit("Сплошная световая полоса", "the front to a full-width LED light bar between slim headlights, and a full-width red light bar at the rear", "переду сплошную светодиодную полосу между тонкими фарами, а сзади сплошную красную полосу на всю ширину"),
    edit("Матричные светодиоды", "the headlights to matrix LED units made of three stacked rectangular modules each, and a sharp tail light signature", "фары на матричные светодиодные из трёх прямоугольных модулей каждая и чёткий рисунок задних фонарей"),
    edit("Тёплый и холодный свет", "the headlights to glow with a warm yellow-white colour, evening light, wet road reflections", "свечение фар на тёплый жёлто-белый, вечерний свет, отражения на мокрой дороге")
  ] });

  G.push({ k: "doors", title: "Двери", note: "Открытие дверей: ножницы, крыло чайки, двери-самоубийцы.", items: [
    edit("Двери «ножницы» открыты", "the doors to scissor doors, both front doors swung upward", "двери на «ножницы», обе передние подняты вверх"),
    edit("«Крыло чайки» открыты", "the doors to gullwing doors hinged at the roof, both open upward", "двери на «крыло чайки» с петлями на крыше, обе открыты вверх"),
    edit("Двери-самоубийцы", "the rear doors to rear-hinged coach doors with no B-pillar, front and rear doors open wide", "задние двери на открывающиеся против хода (без средней стойки), передние и задние открыты широко"),
    edit("Все двери открыты", "the pose: all doors are open at the same time, the interior is clearly visible", "положение: все двери открыты одновременно, салон хорошо виден"),
    edit("Ручки утоплены в дверь", "the door handles to flush pop-out handles hidden in the door skin", "ручки дверей на утопленные, спрятанные в обшивку")
  ] });

  G.push({ k: "wheels", title: "Колёса и диски", note: "Диски разных рисунков и размеров. Суппорты можно красить отдельно.", items: [
    edit("Пятилучевые 19″", "the wheels to 19-inch five-spoke alloy wheels, silver, low-profile tyres", "колёса на 19-дюймовые пятилучевые литые серебристые с низким профилем шин"),
    edit("Многолучевые 20″", "the wheels to 20-inch multi-spoke alloy wheels with a dark grey finish and a diamond-cut lip", "колёса на 20-дюймовые многолучевые тёмно-серые с алмазной проточкой"),
    edit("Аэро-диски 18″", "the wheels to 18-inch aerodynamic closed-face efficiency wheels with small vents", "колёса на 18-дюймовые аэродинамические закрытые диски с маленькими прорезями"),
    edit("Турбина 21″ чёрные", "the wheels to 21-inch black turbine-style wheels with machined highlights", "колёса на 21-дюймовые чёрные «турбины» с полированными акцентами"),
    edit("Сетчатые золотые 19″", "the wheels to 19-inch gold mesh wheels", "колёса на 19-дюймовые золотые сетчатые"),
    edit("Расщеплённые спицы, бронза", "the wheels to 20-inch split-spoke bronze wheels", "колёса на 20-дюймовые бронзовые с расщеплёнными спицами"),
    free("Крупно: колесо и суппорт", `Close-up of the front wheel of the same ${car}: the alloy rim, the tyre sidewall and a bright red brake caliper behind the spokes, shallow depth of field, soft studio light`, "Крупно переднее колесо этой же машины: литой диск, боковина шины и яркий красный суппорт за спицами, малая глубина резкости, мягкий студийный свет")
  ] });

  G.push({ k: "interior", title: "Салон, панель, сиденья", note: "Внутри: панель с экраном, сиденья, руль, задний ряд.", items: [
    free("Панель с широким экраном", `Interior of the same ${car}: a minimalist dashboard with a wide central touchscreen and a slim instrument display, cream leather and dark wood trim, a round steering wheel, daylight through the windshield`, "Салон этой же машины: минималистичная панель с широким центральным сенсорным экраном и тонкой приборной панелью, кремовая кожа и тёмное дерево, круглый руль, дневной свет через лобовое стекло"),
    free("Спортивные сиденья красно-чёрные", `Interior of the same ${car}: sport bucket seats in black with red stitching, carbon trim, a flat-bottom steering wheel, driver's view`, "Салон этой же машины: спортивные ковшеобразные сиденья чёрные с красной строчкой, карбон, руль со срезом снизу, вид водителя"),
    free("Диван и колонка (ретро)", `Interior of the same ${car} in a retro style: a front bench seat in light fabric, a thin steering wheel, a column shifter, a simple dashboard with round dials and a small screen`, "Салон этой же машины в ретро-стиле: передний диван в светлой ткани, тонкий руль, селектор на колонке, простая панель с круглыми приборами и маленьким экраном"),
    free("Задний ряд и панорамный потолок", `Rear seats of the same ${car}: a comfortable bench for three, a panoramic glass roof overhead, rear air vents and USB ports, soft ambient light`, "Задние сиденья этой же машины: удобный диван на троих, над головой панорамная стеклянная крыша, задние дефлекторы и USB, мягкая подсветка"),
    free("Руль-штурвал", `Driver's view of the same ${car} with a yoke-style steering wheel, a head-up display on the windshield and a floating console`, "Вид водителя в этой же машине: руль-штурвал, проекция на лобовое стекло и парящая консоль"),
    free("Дверная карта и подлокотник", `Close-up of the front door panel of the same ${car}: fabric and leather trim, a touch window switch, a speaker grille with ambient light`, "Крупно дверная карта этой же машины: ткань и кожа, сенсорные кнопки стёкол, решётка динамика с подсветкой")
  ] });

  G.push({ k: "spare", title: "Запаска и багажник", note: "Где лежит запасное колесо и как выглядит багажник.", items: [
    edit("Запаска на задней двери", "the rear: a full-size spare wheel in a body-coloured cover mounted on a swing-out tailgate, for an off-road look", "заднюю часть: полноразмерная запаска в чехле цвета кузова на откидной задней двери, для внедорожного вида"),
    free("Багажник, запаска под полом", `Open trunk of the same ${car}: the cargo floor is lifted and a compact space-saver spare wheel lies in a recess below the floor, a neat cargo area with tie-down hooks`, "Открытый багажник этой же машины: пол приподнят, под ним в нише лежит компактная докатка, аккуратный отсек с крепёжными петлями"),
    free("Багажник и «фрунк»", `The same ${car} with the front trunk (frunk) open and the rear hatch open: both cargo spaces with a small suitcase, a charging cable bag`, "Эта же машина с открытым передним багажником («фрунк») и открытой задней дверью: два багажных отсека с маленьким чемоданом и сумкой для зарядного кабеля")
  ] });

  G.push({ k: "tech", title: "Узлы и техрисунки (батарея, моторы, зарядка)", note: "Технические иллюстрации для проекта: платформа, батарея, мотор и все узлы.", items: [
    free("Платформа-«скейтборд» сверху", `Top-down technical illustration of the electric skateboard chassis of the same ${car}: a flat battery pack under the floor between the axles, front and rear electric motors with inverters, orange high-voltage cables, charge port, suspension arms, clean dark background with thin white callout lines (no readable text)`, "Технический рисунок сверху: шасси-«скейтборд» этой же машины: плоская батарея под полом между осями, передний и задний электромоторы с инверторами, оранжевые высоковольтные кабели, зарядный разъём, рычаги подвески, чистый тёмный фон с тонкими белыми выносками (без читаемого текста)"),
    free("Раскладка узлов (explosion)", `Exploded-view technical render of the same ${car}: body shell, roof, doors, wheels, seats, dashboard, battery pack, motors, inverter, on-board charger, DC-DC converter, suspension, brakes, all parts floating apart along an invisible axis, studio lighting, blueprint feeling`, "Разнесённый вид этой же машины: кузов, крыша, двери, колёса, сиденья, панель, батарея, моторы, инвертор, зарядное, DC-DC, подвеска, тормоза, все детали разлетаются по невидимой оси, студийный свет, чертёжное ощущение"),
    free("Разрез батареи", `Cutaway technical render of a high-voltage battery pack for the same ${car}: a rugged aluminium casing, rows of cylindrical cells in modules, a liquid cooling plate with blue channels, busbars in copper, a thin orange safety disconnect`, "Разрез тяговой батареи этой же машины: прочный алюминиевый корпус, ряды цилиндрических элементов в модулях, плита жидкостного охлаждения с синими каналами, медные шины, тонкий оранжевый сервисный разъединитель"),
    free("Мотор, редуктор и инвертор", `Technical render of an electric drive unit for the same ${car}: a permanent-magnet motor with a stator and copper hairpin windings, a single-speed reduction gearbox and a compact inverter on top, cutaway showing the rotor, studio lighting`, "Технический рисунок силового агрегата этой же машины: синхронный мотор с постоянными магнитами, статор с медными «шпильками», одноступенчатый редуктор и компактный инвертор сверху, разрез с ротором, студийный свет"),
    free("Зарядный порт", `Close-up of the charge port on the rear left fender of the same ${car}: the flap is open, a CCS2 socket with a soft green status light, a charging cable plugged in, evening light`, "Крупно зарядный порт на заднем левом крыле этой же машины: лючок открыт, разъём CCS2 с мягкой зелёной индикацией, вставлен зарядный кабель, вечерний свет"),
    free("Чертёж: три вида", `Clean three-view blueprint drawing of the same ${car}: side view, front view and top view, thin white lines on a dark blue grid background, dimension lines without readable numbers`, "Чистый чертёж в трёх видах этой же машины: сбоку, спереди и сверху, тонкие белые линии на тёмно-синей сетке, размерные линии без читаемых цифр"),
    free("Передний багажник: зарядное и DC-DC", `The open front trunk of the same ${car} with the on-board charger, the DC-DC converter, the heat pump and the 12V battery neatly arranged under a transparent cover, orange cables`, "Открытый передний багажник этой же машины: бортовое зарядное, DC-DC, тепловой насос и 12-вольтовая батарея аккуратно под прозрачной крышкой, оранжевые кабели")
  ] });

  // порядковые номера внутри каждой группы
  return G;
}

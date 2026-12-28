// Dronum: задумки для Арены (Image Edit) по каждому узлу дрона. Только гражданские задачи.
import { FRAMES } from "./spec.js";
const KEEP = "Using the uploaded image as the reference, keep exactly the same drone: the same airframe, proportions, camera angle, lighting and background. Change only";
const KEEPRU = "По загруженной картинке: тот же дрон, та же рама, пропорции, ракурс, свет и фон. Меняется только";
const END = ", photorealistic, no text, no logos, no watermark";
const ENDRU = ". Без текста, логотипов и водяных знаков.";
const edit = (t, en, ru) => ({ t, en: `${KEEP} ${en}${END}`, ru: `${KEEPRU} ${ru}${ENDRU}` });
const free = (t, en, ru) => ({ t, en: en + END, ru: ru + ENDRU });

export function makePrompts(c) {
  const F = FRAMES[c.frame] || FRAMES.quad;
  const d = "the same drone";
  const G = [];
  G.push({ title: "Цвет и раскраска", note: "Одна и та же рама в разных цветах и заметных окрасках.", items: [
    ["safety orange with white stripes", "заметный оранжевый с белыми полосами"], ["matte black with thin red lights", "матовый чёрный с тонкими красными огнями"],
    ["rescue yellow with a reflective belt", "спасательный жёлтый со светоотражающим поясом"], ["fire-service red with white lettering areas left blank", "красный пожарной службы (места под надписи пустые)"],
    ["white with a blue medical cross panel", "белый с синей медицинской панелью"], ["forest green camouflage-free solid colour", "ровный лесной зелёный (без камуфляжа)"],
    ["carbon fibre weave, clear coat", "открытый карбон с лаком"], ["police-style blue and white security livery", "сине-белая окраска охранной службы"]
  ].map(([e, r]) => edit("Цвет: " + r, `the body paint to ${e}`, `окраску корпуса на ${r}`)) });
  G.push({ title: "Рама и лучи", note: "Сколько моторов и какая форма.", items: [
    edit("Квадрокоптер", "the airframe to a quadcopter with four arms and four propellers", "раму на квадрокоптер: четыре луча и четыре винта"),
    edit("Гексакоптер", "the airframe to a hexacopter with six arms and six propellers", "раму на гексакоптер: шесть лучей и шесть винтов"),
    edit("Октокоптер", "the airframe to an octocopter with eight arms for heavy lifting", "раму на октокоптер: восемь лучей для тяжёлого груза"),
    edit("Коаксиальный X8", "the airframe to a coaxial X8 with four arms and a pair of stacked propellers on each arm", "раму на коаксиальный X8: четыре луча и по два винта друг над другом на каждом"),
    edit("Складные лучи", "the arms to be folding arms shown half-folded, with quick-release hinges", "лучи на складные, показаны наполовину сложенными, с быстросъёмными шарнирами"),
    edit("Защитные кольца винтов", "the propellers to have protective ducts (guards) for flying close to people and buildings", "винты на защищённые кольцами (дефлекторами) для работы рядом с людьми и зданиями")
  ] });
  G.push({ title: "Батареи: быстрая замена и ёмкость", note: "Больше времени полёта: две-три батареи, горячая замена.", items: [
    edit("Две быстросъёмные батареи", "the top of the drone to have two large quick-swap battery packs with yellow handles in rails", "верх дрона: две крупные быстросъёмные батареи с жёлтыми ручками в направляющих"),
    edit("Три батареи (удлинённое время)", "the drone to carry three battery packs side by side for extended flight time, with a reinforced battery bay", "дрон с тремя батареями рядом для долгого полёта, усиленный отсек"),
    free("Крупно: замена батарей на станции", `Close-up of a drone sitting on its station while a robotic arm swaps its battery pack in seconds, the old pack slides out, a fresh one slides in, green status lights, ${d} style`, "Крупно: дрон стоит на станции, манипулятор за секунды меняет батарею, старая выезжает, свежая въезжает, зелёные индикаторы, тот же дрон"),
    free("Сравнение батарей", `Technical product shot of three battery packs of increasing size lined up: a small 4S, a medium 6S and a large 12S pack, with a drone behind, studio light, clean dark background`, "Предметная съёмка трёх батарей по росту: маленькая 4S, средняя 6S и большая 12S, позади дрон, студийный свет, тёмный фон")
  ] });
  G.push({ title: "Камеры и тепловизор", note: "Видимая и инфракрасная съёмка, поиск людей.", items: [
    edit("Подвес с камерой 4K", "the nose to have a three-axis gimbal with a 4K camera", "нос: трёхосевой подвес с камерой 4K"),
    edit("Тепловизор и зум-камера", "the nose to have a dual gimbal with a large zoom camera and a thermal infrared camera with a germanium lens", "нос: двойной подвес с большой зум-камерой и тепловизором с германиевой линзой"),
    free("Что видит тепловизор", `A thermal infrared camera view from above of a forest at night, a lost person glowing white-orange among cold dark trees, a tiny crosshair around the person, clear palette, no readable text`, "Вид тепловизора сверху: ночной лес, потерявшийся человек светится бело-оранжевым среди холодных тёмных деревьев, маленький прицел вокруг, чёткая палитра, без читаемого текста"),
    edit("Прожектор для ночи", "the drone to have a bright white searchlight under the nose that lights a wide circle on the ground at night", "под носом яркий белый прожектор, ночью освещающий широкий круг на земле")
  ] });
  G.push({ title: "Мегафон, Wi-Fi и связь", note: "Оповещение людей и раздача интернета на месте происшествия.", items: [
    edit("Мегафон под дроном", "the drone to carry a compact horn loudspeaker module under the belly pointing down and forward", "под брюхом компактный рупорный громкоговоритель, направленный вниз и вперёд"),
    edit("Wi-Fi ретранслятор", "the top of the drone to have a Wi-Fi access point pod with two antennas and a small sector panel antenna", "сверху модуль точки доступа Wi-Fi с двумя антеннами и маленькой секторной панельной антенной"),
    free("Раздача Wi-Fi над местом бедствия", `A drone hovering at 40 metres above a flooded village at dusk with soft translucent signal arcs spreading to rooftops where people wave phones, ${d} style`, "Дрон на высоте 40 метров над затопленной деревней в сумерках: мягкие полупрозрачные дуги сигнала расходятся к крышам, где люди машут телефонами, тот же дрон"),
    free("Голосовое оповещение", `A drone over an evacuated field with a megaphone module, a gentle visual of sound waves fanning out toward a crowd walking calmly to a safe point, ${d} style`, "Дрон над полем эвакуации с мегафоном, мягко показаны звуковые волны в сторону толпы, спокойно идущей к безопасной точке, тот же дрон")
  ] });
  G.push({ title: "Спасательный сброс", note: "Сброс жилетов, аптечки и спасательного круга.", items: [
    edit("Крюк-сбрасыватель и 2 жилета", "the drone to carry two orange life vests in a pouch under the belly on a remote-release hook", "под брюхом на дистанционном крюке мешок с двумя оранжевыми спасательными жилетами"),
    edit("Аптечка и 4 жилета", "the drone to carry a bright red first-aid and life-vest container under the belly with a release latch", "под брюхом яркий красный контейнер с аптечкой и жилетами, замок сброса"),
    edit("Спасательный круг", "the drone to carry a self-inflating orange lifebuoy ring under the belly", "под брюхом самонадувной оранжевый спасательный круг"),
    free("Сброс жилета на воду", `A drone dropping an orange life vest on a rope toward a person in a river, the vest swings above the water, rescuers on the bank, calm daylight, ${d} style`, "Дрон сбрасывает оранжевый жилет на верёвке человеку в реке, жилет висит над водой, спасатели на берегу, спокойный дневной свет, тот же дрон")
  ] });
  G.push({ title: "Пожарные дроны", note: "Бак с водой или пеной и наблюдение за огнём.", items: [
    edit("Бак 15 л с соплом", "the drone to carry a transparent blue 15-litre water tank with a nozzle under the belly", "под брюхом прозрачный синий бак на 15 литров с соплом"),
    free("Сброс воды на очаг", `A heavy-lift octocopter drone releasing a controlled stream of water onto a small fire at the edge of a dry field, steam rising, firefighters at a safe distance, ${d} style`, "Тяжёлый октокоптер выпускает ровную струю воды на небольшой очаг на краю сухого поля, пар, пожарные на безопасном расстоянии, тот же дрон"),
    free("Тепловая разведка пожара", `A drone flying above a forest fire front at dusk with a thermal view overlay: hot spots in bright orange, safe corridors in cool blue, no readable text, ${d} style`, "Дрон над фронтом лесного пожара в сумерках с тепловым слоем: очаги ярко-оранжевые, безопасные коридоры холодно-синие, без читаемого текста, тот же дрон"),
    free("Заправка водой на станции", `A drone landed on a mobile station next to a water tank and hose, a refill nozzle connecting to its tank, a second drone waiting on standby, ${d} style`, "Дрон сидит на мобильной станции рядом с цистерной и шлангом, к баку подключается заправочное сопло, второй дрон ждёт в готовности, тот же дрон")
  ] });
  G.push({ title: "Станции зарядки и док", note: "Мобильные станции с автоматической заменой батарей.", items: [
    free("Мобильная станция на прицепе", `A mobile drone charging station built into a white trailer with a opening roof hatch, a drone landing on a landing pad on the roof, solar panels on the roof edge, status lights, ${d} style`, "Мобильная станция зарядки в белом прицепе с открывающимся люком на крыше, дрон садится на площадку, солнечные панели по краю, огни состояния, тот же дрон"),
    free("Док на крыше завода", `A weatherproof drone dock box on the roof of a factory building with the lid open and a drone taking off, perimeter of the plant visible below at dusk, ${d} style`, "Погодозащитный док-бокс на крыше завода с открытой крышкой, дрон взлетает, внизу виден периметр предприятия в сумерках, тот же дрон"),
    free("Станция на внедорожнике", `A pickup truck with a retractable launch pad and battery rack in the bed, two drones on standby and a third returning, rescue colours, ${d} style`, "Пикап с выдвижной площадкой и стеллажом батарей в кузове, два дрона в готовности и третий возвращается, спасательные цвета, тот же дрон"),
    free("Пара дронов на смене", `Two identical drones of the same model, one hovering on duty and one landing on the station for a battery swap at the same moment, twilight, ${d} style`, "Два одинаковых дрона одной модели: один висит на дежурстве, второй в это время садится на станцию на замену батареи, сумерки, тот же дрон")
  ] });
  G.push({ title: "Охрана предприятий и частных владений", note: "Только наблюдение: свет, тепловизор, оповещение. Без оружия.", items: [
    free("Дрон над периметром", `A security drone flying slowly along the fence of a private estate at night, a soft searchlight cone, thermal camera, a guard dog and a house with lights in the background, ${d} style`, "Охранный дрон медленно летит вдоль забора частного владения ночью, мягкий конус прожектора, тепловизор, на фоне пёс и освещённый дом, тот же дрон"),
    free("Оповещение нарушителя", `A security drone hovering above a warehouse yard at night with strobes and a spotlight on a gate, a small speaker icon implied by sound waves, a person stepping back, calm non-violent scene, ${d} style`, "Охранный дрон над двором склада ночью со стробами и прожектором на воротах, звуковые волны от динамика, человек отступает, спокойная сцена без насилия, тот же дрон"),
    free("Обход завода по расписанию", `Top-down view of an industrial plant with a glowing dotted patrol route around the fence and three drones at different points of the route, evening, ${d} style`, "Вид сверху на завод: светящийся пунктирный маршрут обхода вдоль забора и три дрона в разных точках маршрута, вечер, тот же дрон")
  ] });
  G.push({ title: "Техрисунки", note: "Чертежи и разрезы всех узлов дрона.", items: [
    free("Раскладка узлов", `Exploded-view technical render of ${d}: frame, arms, motors, propellers, electronic speed controllers, flight controller, GNSS module, battery packs, gimbal, payload modules, all parts floating apart along an invisible axis, studio lighting, blueprint feeling`, "Разнесённый вид дрона: рама, лучи, моторы, винты, регуляторы, полётный контроллер, GNSS, батареи, подвес, модули нагрузки, все детали разлетаются по оси, студийный свет, чертёжное ощущение"),
    free("Чертёж: три вида", `Clean three-view blueprint of ${d}: top, front and side, thin white lines on a dark blue grid, dimension lines without readable numbers`, "Чистый чертёж дрона в трёх видах: сверху, спереди и сбоку, тонкие белые линии на тёмно-синей сетке, размерные линии без читаемых цифр"),
    free("Внутри корпуса", `Cutaway render of the central body of ${d}: the flight controller board, power distribution board, wiring harness, receiver, GNSS puck and the battery bay, neat cable routing, studio light`, "Разрез центрального корпуса дрона: плата полётного контроллера, плата распределения питания, жгуты, приёмник, GNSS и отсек батарей, аккуратная прокладка кабелей, студийный свет"),
    free("Мотор и винт", `Close-up of a brushless motor with a carbon propeller of ${d}, cutaway showing the stator windings and the bell magnets, studio light`, "Крупно бесколлекторный мотор с карбоновым винтом этого дрона, разрез: обмотки статора и магниты колокола, студийный свет")
  ] });
  return G;
}

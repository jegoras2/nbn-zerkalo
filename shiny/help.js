// Справка «Шины и диски» на 4 языках: маркировка шин и дисков, DOT, протектор, TPMS.
// Источники: директива ЕС 89/459/EEC (1,6 мм), European Consumer Centres (Литва: зимние 10.11–01.04, ≥3 мм),
// Brake & Front End и ASE study guide (TPMS: прямые/косвенные, батарея 5–10 лет, прописка), ALCAR Sensor (универсальные датчики).
window.SHINY_HELP = {
  ru: {
    tireT: "Маркировка шины: 205/55 R16 91V",
    tire: `<b>205</b> — ширина шины в мм. <b>55</b> — профиль: высота боковины в % от ширины (здесь ≈113 мм). <b>R</b> — радиальная конструкция. <b>16</b> — посадочный диаметр диска в дюймах. <b>91</b> — индекс нагрузки (615 кг на шину, таблица ниже). <b>V</b> — индекс скорости (до 240 км/ч). <b>M+S</b> — грязь и снег; значок <b>горы со снежинкой (3PMSF)</b> — сертифицированная зимняя шина.`,
    dotT: "Год выпуска по DOT",
    dot: `На боковине после букв DOT в овале — четыре цифры: <b>неделя и год</b>. Например <b>2321</b> = 23-я неделя 2021 года. Три цифры — шина выпущена до 2000 года.`,
    treadT: "Остаток протектора",
    tread: `Новая летняя шина — около <b>7–8 мм</b>, зимняя — <b>9–10 мм</b>. Закон ЕС: не меньше <b>1,6 мм</b> (директива 89/459/EEC). В Литве зимние шины обязательны с <b>10 ноября по 1 апреля</b>, протектор — не меньше <b>3 мм</b>. Совет продавцу: зимние меньше 4 мм и летние меньше 3 мм лучше не продавать. Мерьте глубиномером в нескольких местах и вносите наименьшее.`,
    wheelT: "Маркировка диска: 7J×17 5×112 ET45 DIA57.1",
    wheel: `<b>7</b> — ширина обода в дюймах, <b>J</b> — форма закраины. <b>17</b> — диаметр в дюймах. <b>5×112</b> (PCD) — 5 отверстий на окружности 112 мм. <b>ET45</b> — вылет в мм (насколько привалочная плоскость смещена от середины обода). <b>DIA 57.1</b> — центральное отверстие в мм; если больше, чем на ступице, нужны центровочные кольца.`,
    tpmsT: "Датчики давления TPMS",
    tpms: `<b>Прямая система</b> — в каждом колесе стоит датчик (обычно на вентиле), он передаёт давление по радио. <b>Косвенная</b> — датчиков в колёсах нет, машина замечает спущенное колесо по датчикам ABS; при смене колёс ничего прописывать не нужно.<br>
Частоты: в Европе и у азиатских машин обычно <b>433 МГц</b>, у американских — <b>315 МГц</b>.<br>
Датчики бывают <b>оригинальные</b> (под конкретную машину) и <b>программируемые универсальные</b> — их программируют прибором под нужную модель.<br>
После замены колёс или датчиков их нужно <b>прописать в машину</b>: у части машин датчики «учатся» сами за 15–20 минут езды, у части — по процедуре с ключом и педалями, у многих — только через диагностический прибор (OBD).<br>
Батарейка служит примерно <b>5–10 лет</b> и у большинства датчиков запаяна внутри: села батарейка — меняют весь датчик.`,
    liT: "Индекс нагрузки → кг на шину", siT: "Индекс скорости → км/ч",
    brandsT: "Производители", src: "Источники",
  },
  lt: {
    tireT: "Padangos žymėjimas: 205/55 R16 91V",
    tire: `<b>205</b> — padangos plotis mm. <b>55</b> — profilis: šono aukštis procentais nuo pločio (čia ≈113 mm). <b>R</b> — radialinė konstrukcija. <b>16</b> — ratlankio skersmuo coliais. <b>91</b> — apkrovos indeksas (615 kg vienai padangai, lentelė žemiau). <b>V</b> — greičio indeksas (iki 240 km/h). <b>M+S</b> — purvas ir sniegas; ženklas <b>kalnas su snaige (3PMSF)</b> — sertifikuota žieminė padanga.`,
    dotT: "Pagaminimo metai pagal DOT",
    dot: `Ant šono po raidžių DOT ovale yra keturi skaitmenys: <b>savaitė ir metai</b>. Pvz., <b>2321</b> = 2021 m. 23-ia savaitė. Trys skaitmenys — padanga pagaminta iki 2000 m.`,
    treadT: "Protektoriaus likutis",
    tread: `Nauja vasarinė padanga — apie <b>7–8 mm</b>, žieminė — <b>9–10 mm</b>. ES teisė: ne mažiau kaip <b>1,6 mm</b> (direktyva 89/459/EEB). Lietuvoje žieminės padangos privalomos <b>nuo lapkričio 10 d. iki balandžio 1 d.</b>, protektorius — ne mažiau kaip <b>3 mm</b>. Patarimas pardavėjui: žieminių, kurių protektorius mažesnis nei 4 mm, ir vasarinių — mažesnis nei 3 mm, geriau neparduoti. Matuokite gylio matuokliu keliose vietose ir įrašykite mažiausią reikšmę.`,
    wheelT: "Ratlankio žymėjimas: 7J×17 5×112 ET45 DIA57.1",
    wheel: `<b>7</b> — ratlankio plotis coliais, <b>J</b> — krašto forma. <b>17</b> — skersmuo coliais. <b>5×112</b> (PCD) — 5 skylės 112 mm apskritime. <b>ET45</b> — išsikišimas mm (kiek tvirtinimo plokštuma pasislinkusi nuo ratlankio vidurio). <b>DIA 57.1</b> — centrinė anga mm; jei ji didesnė nei stebulės, reikia centravimo žiedų.`,
    tpmsT: "TPMS slėgio jutikliai",
    tpms: `<b>Tiesioginė sistema</b> — kiekviename rate yra jutiklis (dažniausiai ant ventilio), jis radijo ryšiu perduoda slėgį. <b>Netiesioginė</b> — jutiklių ratuose nėra, automobilis nuleistą ratą atpažįsta pagal ABS jutiklius; keičiant ratus nieko programuoti nereikia.<br>
Dažniai: Europoje ir Azijos automobiliuose dažniausiai <b>433 MHz</b>, amerikietiškuose — <b>315 MHz</b>.<br>
Jutikliai būna <b>originalūs</b> (konkrečiam automobiliui) ir <b>programuojami universalūs</b> — juos prietaisu užprogramuoja reikiamam modeliui.<br>
Pakeitus ratus ar jutiklius, juos reikia <b>užregistruoti automobilyje</b>: vieni automobiliai jutiklius „išmoksta“ patys per 15–20 min. važiavimo, kiti — pagal procedūrą su raktu ir pedalais, daugelis — tik diagnostikos prietaisu (OBD).<br>
Baterija tarnauja maždaug <b>5–10 metų</b> ir daugumoje jutiklių yra užsandarinta viduje: išsikrovė baterija — keičiamas visas jutiklis.`,
    liT: "Apkrovos indeksas → kg vienai padangai", siT: "Greičio indeksas → km/h",
    brandsT: "Gamintojai", src: "Šaltiniai",
  },
  pl: {
    tireT: "Oznaczenie opony: 205/55 R16 91V",
    tire: `<b>205</b> — szerokość opony w mm. <b>55</b> — profil: wysokość boku w % szerokości (tu ≈113 mm). <b>R</b> — konstrukcja radialna. <b>16</b> — średnica felgi w calach. <b>91</b> — indeks nośności (615 kg na oponę, tabela niżej). <b>V</b> — indeks prędkości (do 240 km/h). <b>M+S</b> — błoto i śnieg; symbol <b>góry ze śnieżynką (3PMSF)</b> — certyfikowana opona zimowa.`,
    dotT: "Rok produkcji według DOT",
    dot: `Na boku, po literach DOT, w owalu są cztery cyfry: <b>tydzień i rok</b>. Np. <b>2321</b> = 23. tydzień 2021 roku. Trzy cyfry — opona wyprodukowana przed 2000 rokiem.`,
    treadT: "Głębokość bieżnika",
    tread: `Nowa opona letnia ma ok. <b>7–8 mm</b>, zimowa — <b>9–10 mm</b>. Prawo UE: co najmniej <b>1,6 mm</b> (dyrektywa 89/459/EWG). Na Litwie opony zimowe są obowiązkowe <b>od 10 listopada do 1 kwietnia</b>, bieżnik — co najmniej <b>3 mm</b>. Rada dla sprzedawcy: zimowych poniżej 4 mm i letnich poniżej 3 mm lepiej nie sprzedawać. Mierz głębokościomierzem w kilku miejscach i wpisuj najmniejszą wartość.`,
    wheelT: "Oznaczenie felgi: 7J×17 5×112 ET45 DIA57.1",
    wheel: `<b>7</b> — szerokość felgi w calach, <b>J</b> — kształt rantu. <b>17</b> — średnica w calach. <b>5×112</b> (PCD) — 5 otworów na okręgu 112 mm. <b>ET45</b> — odsadzenie w mm (o ile płaszczyzna przylegania jest przesunięta od środka felgi). <b>DIA 57.1</b> — otwór centralny w mm; jeśli jest większy niż piasta, potrzebne są pierścienie centrujące.`,
    tpmsT: "Czujniki ciśnienia TPMS",
    tpms: `<b>System bezpośredni</b> — w każdym kole jest czujnik (zwykle na zaworze), który przesyła ciśnienie drogą radiową. <b>Pośredni</b> — w kołach nie ma czujników, auto wykrywa spadek ciśnienia przez czujniki ABS; przy zmianie kół nic nie trzeba programować.<br>
Częstotliwości: w Europie i w autach azjatyckich zwykle <b>433 MHz</b>, w amerykańskich — <b>315 MHz</b>.<br>
Czujniki bywają <b>oryginalne</b> (pod konkretne auto) i <b>programowalne uniwersalne</b> — programuje się je urządzeniem pod dany model.<br>
Po wymianie kół lub czujników trzeba je <b>zarejestrować w aucie</b>: część aut uczy się czujników sama po 15–20 minutach jazdy, część — według procedury z kluczykiem i pedałami, wiele — tylko urządzeniem diagnostycznym (OBD).<br>
Bateria wystarcza na około <b>5–10 lat</b> i w większości czujników jest zatopiona w obudowie: gdy się wyczerpie, wymienia się cały czujnik.`,
    liT: "Indeks nośności → kg na oponę", siT: "Indeks prędkości → km/h",
    brandsT: "Producenci", src: "Źródła",
  },
  en: {
    tireT: "Tyre marking: 205/55 R16 91V",
    tire: `<b>205</b> — tyre width in mm. <b>55</b> — profile: sidewall height as % of width (here ≈113 mm). <b>R</b> — radial construction. <b>16</b> — rim diameter in inches. <b>91</b> — load index (615 kg per tyre, table below). <b>V</b> — speed index (up to 240 km/h). <b>M+S</b> — mud and snow; the <b>mountain with a snowflake (3PMSF)</b> symbol — a certified winter tyre.`,
    dotT: "Production date from the DOT code",
    dot: `On the sidewall, after the letters DOT, there are four digits in an oval: <b>week and year</b>. E.g. <b>2321</b> = week 23 of 2021. Three digits — the tyre was made before 2000.`,
    treadT: "Remaining tread",
    tread: `A new summer tyre has about <b>7–8 mm</b>, a winter tyre <b>9–10 mm</b>. EU law: at least <b>1.6 mm</b> (Directive 89/459/EEC). In Lithuania winter tyres are compulsory <b>from 10 November to 1 April</b>, with at least <b>3 mm</b> of tread. Seller's tip: better not to sell winter tyres under 4 mm or summer tyres under 3 mm. Measure with a depth gauge in several places and enter the lowest value.`,
    wheelT: "Wheel marking: 7J×17 5×112 ET45 DIA57.1",
    wheel: `<b>7</b> — rim width in inches, <b>J</b> — flange shape. <b>17</b> — diameter in inches. <b>5×112</b> (PCD) — 5 holes on a 112 mm circle. <b>ET45</b> — offset in mm (how far the mounting face is from the rim's centre line). <b>DIA 57.1</b> — centre bore in mm; if it's larger than the hub, centring rings are needed.`,
    tpmsT: "TPMS pressure sensors",
    tpms: `<b>Direct system</b> — each wheel has a sensor (usually on the valve) that sends the pressure by radio. <b>Indirect</b> — no sensors in the wheels; the car spots an under-inflated tyre through the ABS sensors, so nothing needs programming when wheels are changed.<br>
Frequencies: in Europe and on Asian cars usually <b>433 MHz</b>, on American cars <b>315 MHz</b>.<br>
Sensors are either <b>original (OEM)</b> for a specific car or <b>programmable universal</b> ones, programmed with a tool for the right model.<br>
After changing wheels or sensors they must be <b>registered with the car</b>: some cars learn them on their own after 15–20 minutes of driving, some need a key-and-pedal procedure, many need a diagnostic tool (OBD).<br>
The battery lasts about <b>5–10 years</b> and in most sensors is sealed inside: when it dies, the whole sensor is replaced.`,
    liT: "Load index → kg per tyre", siT: "Speed index → km/h",
    brandsT: "Manufacturers", src: "Sources",
  },
  sources: [
    ["Directive 89/459/EEC — tread depth 1.6 mm", "https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX:31989L0459"],
    ["European Consumer Centres — winter tyres in Europe (Lithuania)", "https://www.europe-consommateurs.eu/en/topics/vehicles/driving/winter-tyres/"],
    ["Brake & Front End — direct and indirect TPMS", "https://www.brakeandfrontend.com/the-ins-and-outs-of-indirect-and-direct-tpms/"],
    ["ASE A4 study guide — TPMS", "https://open-exam-prep.com/study-guides/ase-a4/wheel-tire/tire-pressure-monitoring-systems"],
    ["ALCAR Sensor — programmable TPMS sensors", "https://www.alcar-sensor.com/tpms/passenger-cars-pc/"],
  ],
};

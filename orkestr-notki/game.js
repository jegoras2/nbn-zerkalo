// «Оркестр Нотки» — пять игр про ноты. Всё работает в браузере, результаты лежат в памяти устройства.
(() => {
  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const LS = { get: (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  const rnd = (n) => Math.floor(Math.random() * n);
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // Ноты: semi — полутоны от До, pos — ступень на нотном стане (0 = До на добавочной линейке)
  const NOTES = [
    { id: "do", n: "До", semi: 0, pos: 0, c: "#e5484d", inst: "литавры", place: "До живёт под станом, на своей маленькой добавочной линейке." },
    { id: "re", n: "Ре", semi: 2, pos: 1, c: "#f08a24", inst: "скрипка", place: "Ре висит под первой (нижней) линейкой." },
    { id: "mi", n: "Ми", semi: 4, pos: 2, c: "#e8c21a", inst: "флейта", place: "Ми сидит на первой (нижней) линейке." },
    { id: "fa", n: "Фа", semi: 5, pos: 3, c: "#3fae5a", inst: "виолончель", place: "Фа живёт между первой и второй линейкой." },
    { id: "sol", n: "Соль", semi: 7, pos: 4, c: "#39b6e0", inst: "арфа", place: "Соль сидит на второй линейке." },
    { id: "lya", n: "Ля", semi: 9, pos: 5, c: "#3b6fe0", inst: "рояль", place: "Ля живёт между второй и третьей линейкой." },
    { id: "si", n: "Си", semi: 11, pos: 6, c: "#9a5ae0", inst: "труба", place: "Си сидит на третьей (средней) линейке." },
  ];
  const BY = Object.fromEntries(NOTES.map((n) => [n.id, n]));
  const LEVELS = { 1: ["do", "re", "mi"], 2: ["do", "re", "mi", "fa", "sol"], 3: ["do", "re", "mi", "fa", "sol", "lya", "si"] };
  const IMG = (id) => "/nbn-zerkalo/img/noty/" + id + ".webp";
  const KEY = "/nbn-zerkalo/img/noty/skripichnyj-klyuch.webp";
  const ROUND = 8, PASS = 6;

  // ── Звук: записи рояля (как в CLAVIS), а пока они грузятся или не загрузились — мягкий синтезатор
  let AC = null, sndOn = LS.get("on-snd", true);
  const bufs = {}, SAMPLE = { 0: ["C4", 0], 2: ["Ds4", -1], 4: ["Ds4", 1], 5: ["Fs4", -1], 7: ["Fs4", 1], 9: ["A4", 0], 11: ["A4", 2] };
  function ctx() {
    if (!AC) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; AC = new C();
      ["C4", "Ds4", "Fs4", "A4"].forEach((k) => fetch("/nbn-zerkalo/clavis/snd/" + k + ".mp3").then((r) => r.arrayBuffer()).then((b) => new Promise((ok, no) => AC.decodeAudioData(b, ok, no))).then((b) => { bufs[k] = b; }).catch(() => {})); }
    if (AC.state === "suspended") AC.resume().catch(() => {});
    return AC;
  }
  // tone: полутон от До, длительность в секундах, задержка старта в секундах
  function tone(semi, dur = 0.9, at = 0) {
    if (!sndOn) return; const a = ctx(); if (!a) return;
    const t = a.currentTime + at + 0.03, g = a.createGain(); g.connect(a.destination);
    const s = SAMPLE[semi], b = s && bufs[s[0]];
    if (b) { const src = a.createBufferSource(); src.buffer = b; src.playbackRate.value = Math.pow(2, s[1] / 12); src.connect(g);
      g.gain.setValueAtTime(0.9, t); g.gain.setValueAtTime(0.9, t + dur); g.gain.linearRampToValueAtTime(0.0001, t + dur + 0.25); src.start(t); src.stop(t + dur + 0.3);
    } else { const o = a.createOscillator(), o2 = a.createOscillator(); o.type = "triangle"; o2.type = "sine"; const f = 261.63 * Math.pow(2, semi / 12); o.frequency.value = f; o2.frequency.value = f * 2;
      const g2 = a.createGain(); g2.gain.value = 0.25; o.connect(g); o2.connect(g2); g2.connect(g);
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.5, t + 0.02); g.gain.setValueAtTime(0.5, t + Math.max(0.05, dur - 0.05)); g.gain.linearRampToValueAtTime(0.0001, t + dur + 0.15);
      o.start(t); o2.start(t); o.stop(t + dur + 0.2); o2.stop(t + dur + 0.2); }
  }
  function click(at = 0, strong = false) {
    if (!sndOn) return; const a = ctx(); if (!a) return; const t = a.currentTime + at + 0.03, o = a.createOscillator(), g = a.createGain();
    o.type = "square"; o.frequency.value = strong ? 1500 : 1000; g.gain.setValueAtTime(0.18, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.06); o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + 0.08);
  }
  const fanfare = () => [0, 4, 7].forEach((s, i) => tone(s, 0.25, i * 0.16));

  // ── Нотный стан
  const SVGNS = "http://www.w3.org/2000/svg";
  const sv = (tag, at) => { const e = document.createElementNS(SVGNS, tag); for (const k in at) e.setAttribute(k, at[k]); return e; };
  const Y = (pos) => 236 - pos * 16; // линейки снизу вверх: 204 (первая), 172, 140, 108, 76
  const CLEF = "M52 196c-8 3-17-2-17-11 0-6 4-10 9-10 5 0 8 4 8 8 0 3-2 6-5 6 6 3 12-1 12-9l-3-22c-19 4-34-8-34-26 0-17 12-28 26-42l-3-20c-2-14 3-27 12-33 6 8 8 18 6 28-2 11-8 19-15 26l3 18c14-1 24 9 24 22 0 11-7 19-17 22l3 21c1 10-3 19-9 22zm-2-48l-5-33c-9 3-13 10-13 17 0 8 6 13 11 14-7-3-9-9-8-14 1-6 6-10 12-10zm4 0c7-2 11-8 11-15 0-8-6-14-14-14zm-8-78c6-7 12-14 12-23 0-4-1-7-3-9-6 4-10 12-10 21z";
  function staff(opts = {}) {
    const s = sv("svg", { viewBox: "0 0 320 290", class: "staff", role: "img", "aria-label": opts.label || "Нотный стан" });
    for (let i = 0; i < 5; i++) s.append(sv("line", { x1: 14, x2: 306, y1: 76 + i * 32, y2: 76 + i * 32, stroke: "#3a2a20", "stroke-width": 2 }));
    const cl = sv("path", { d: CLEF, fill: "#3a2a20", transform: "translate(-22,-36) scale(1.55)" }); s.append(cl);
    const put = (pos, color, ghost) => { const g = sv("g", { class: "nt" });
      if (pos === 0) g.append(sv("line", { x1: 166, x2: 234, y1: Y(0), y2: Y(0), stroke: "#3a2a20", "stroke-width": 2 }));
      g.append(sv("ellipse", { cx: 200, cy: Y(pos), rx: 21, ry: 14, fill: color || "#3a2a20", stroke: "#3a2a20", "stroke-width": 2, opacity: ghost ? 0.55 : 1, transform: `rotate(-18 200 ${Y(pos)})` }));
      s.append(g); return g; };
    s.put = put; s.clearNotes = () => s.querySelectorAll(".nt").forEach((n) => n.remove());
    if (opts.note != null) put(opts.note, opts.color);
    if (opts.onPick) for (let p = 6; p >= 0; p--) { const z = sv("rect", { x: 96, y: Y(p) - 8, width: 214, height: 16, class: "z", tabindex: 0, role: "button", "aria-label": "Место " + (p + 1) + " снизу" });
      const go = () => opts.onPick(p); z.addEventListener("click", go); z.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } }); s.append(z); }
    return s;
  }

  // ── Длительности
  const DUR = [
    { id: "whole", n: "Целая", beats: 4, cnt: "4 счёта: раз, два, три, четыре" },
    { id: "half", n: "Половинная", beats: 2, cnt: "2 счёта: раз, два" },
    { id: "quarter", n: "Четвертная", beats: 1, cnt: "1 счёт: раз" },
    { id: "eighth", n: "Восьмая", beats: 0.5, cnt: "полсчёта: быстрее шага" },
  ];
  const DBY = Object.fromEntries(DUR.map((d) => [d.id, d]));
  function durSvg(id) {
    const s = sv("svg", { viewBox: "0 0 64 84", role: "img", "aria-label": DBY[id].n + " нота" }), ink = "#3a2a20", hollow = id === "whole" || id === "half";
    s.append(sv("ellipse", { cx: 26, cy: 66, rx: 13, ry: 9, fill: hollow ? "#fff8ea" : ink, stroke: ink, "stroke-width": 4, transform: "rotate(-20 26 66)" }));
    if (id !== "whole") s.append(sv("line", { x1: 38, x2: 38, y1: 62, y2: 10, stroke: ink, "stroke-width": 4, "stroke-linecap": "round" }));
    if (id === "eighth") s.append(sv("path", { d: "M38 10c4 12 18 14 16 32-2-10-10-14-16-16z", fill: ink }));
    return s;
  }
  const BEAT = 0.7;
  // Сыграть длительность под счёт: четыре щелчка, нота тянется столько счётов, сколько положено. Подсвечивает кружки счёта.
  function playDur(id, beatsEl) {
    const d = DBY[id]; for (let i = 0; i < 4; i++) click(i * BEAT, i === 0);
    tone(7, d.beats * BEAT - 0.08, 0);
    if (beatsEl) [...beatsEl.children].forEach((b, i) => { b.classList.remove("on"); setTimeout(() => b.classList.add("on"), i * BEAT * 1000); setTimeout(() => b.classList.remove("on"), 4 * BEAT * 1000 + 300); });
  }
  const beatsRow = () => { const b = el("div", "beats"); ["раз", "два", "три", "чет"].forEach((t) => b.append(el("i", "", t))); return b; };

  // ── Мелодии (полутоны от До)
  const SEMI2ID = { 0: "do", 2: "re", 4: "mi", 5: "fa", 7: "sol", 9: "lya", 11: "si" };
  const MEL = {
    1: [["Лесенка вверх", [0, 2, 4]], ["Лесенка вниз", [4, 2, 0]], ["Качели", [0, 4, 0]], ["Эхо", [4, 4, 2]], ["Шаги", [0, 0, 2, 2]], ["Прыжок и домой", [0, 4, 2, 0]], ["Горка", [0, 2, 4, 2]], ["Колокольчик", [4, 0, 4, 0]]],
    2: [["Ода к радости, начало", [4, 4, 5, 7]], ["Ода к радости, продолжение", [7, 5, 4, 2]], ["У Мэри был барашек", [4, 2, 0, 2, 4]], ["Кукушка", [7, 4, 7, 4]], ["Пять ступенек", [0, 2, 4, 5, 7]], ["С горки", [7, 5, 4, 2, 0]], ["Труба зовёт", [0, 4, 7, 4]], ["Колыбельная", [4, 7, 7, 4, 0]]],
    3: [["В лесу родилась ёлочка", [0, 9, 9, 7, 9, 5]], ["Гори, гори, звёздочка", [0, 0, 7, 7, 9, 9]], ["Ода к радости", [4, 4, 5, 7, 7, 5]], ["Вся гамма вверх", [0, 2, 4, 5, 7, 9]], ["С вершины", [11, 9, 7, 5, 4, 2]], ["Звёздочка засыпает", [5, 5, 4, 4, 2, 0]], ["Фанфара", [0, 4, 7, 11, 7]], ["Вечерний звон", [9, 7, 9, 7, 5, 4]]],
  };
  function playSeq(semis, onStep) { semis.forEach((s, i) => { tone(s, 0.42, i * 0.5); if (onStep) setTimeout(() => onStep(i), i * 500); }); return semis.length * 500; }

  // ── Игры
  const GAMES = [
    { id: "name", t: "Как зовут ноту?", d: "Нота стоит на стане. Назови её.", img: "do" },
    { id: "place", t: "Где живёт нота?", d: "Покажи место ноты на стане.", img: "re" },
    { id: "listen", t: "Слушай и угадай", d: "Нота звучит. Какая это нота?", img: "mi" },
    { id: "dur", t: "Сколько звучит?", d: "Длинные и короткие ноты под счёт.", img: "fa" },
    { id: "melody", t: "Собери мелодию", d: "Послушай и собери мелодию из нот.", img: "sol" },
  ];
  let best = LS.get("on-best", {}), rounds = 0;
  const bestOf = (g, l) => (best[g] && best[g][l]) || 0;
  const open = (g, l) => l === 1 || bestOf(g, l - 1) >= PASS;
  const stars = (n, of = ROUND) => "★".repeat(n) + "☆".repeat(Math.max(0, of - n));
  const app = $("app");

  function home() {
    app.innerHTML = ""; const w = el("div", "games");
    GAMES.forEach((g) => { const c = el("div", "g"), t = el("div", "t"), im = el("img"); im.src = IMG(g.img); im.alt = ""; im.loading = "lazy";
      const tx = el("div"); tx.append(el("b", "", g.t), el("small", "", g.d)); t.append(im, tx);
      const lv = el("div", "lv");
      [1, 2, 3].forEach((l) => { const b = el("button"); b.type = "button"; const ok = open(g.id, l);
        b.append(document.createTextNode(ok ? "Уровень " + l : "Уровень " + l), el("span", "st", ok ? (bestOf(g.id, l) ? "★ " + bestOf(g.id, l) + " из " + ROUND : LEVELS[l].length + " нот" + (l === 1 ? "ы" : "")) : "нужно " + PASS + " ★"));
        b.disabled = !ok; b.onclick = () => { ctx(); start(g, l); }; lv.append(b); });
      c.append(t, lv); w.append(c); });
    app.append(w);
  }

  function start(g, lvl) {
    const ids = LEVELS[lvl], pool = ids.map((i) => BY[i]);
    let qn = 0, got = 0, first = true, last = null;
    app.innerHTML = "";
    const box = el("section", "card"), top = el("div", "top"), back = el("button", "", "← В меню"), ttl = el("span", "ttl", g.t + " · уровень " + lvl), prog = el("span", "prog");
    back.type = "button"; back.onclick = home; top.append(back, ttl, el("span", "sp"), prog);
    const body = el("div"), say = el("div", "say"), nx = el("div", "row"); nx.style.marginTop = "12px";
    box.append(top, body, say, nx); app.append(box);
    const paintProg = () => { prog.textContent = Math.min(qn + 1, ROUND) + " / " + ROUND + " · ★ " + got; prog.setAttribute("aria-label", "Вопрос " + Math.min(qn + 1, ROUND) + " из " + ROUND + ", звёзд " + got); };
    const talk = (txt, kind, img) => { say.className = "say " + (kind || ""); say.innerHTML = ""; const im = el("img"); im.src = img || KEY; im.alt = ""; say.append(im, el("div", "b", txt)); };
    const PRAISE = ["Браво!", "Верно! Оркестр аплодирует.", "Точно! Ты настоящий музыкант.", "Молодец! Так держать.", "Прекрасно! Нотка улыбается."];
    // общий финал вопроса: звезда только за ответ с первой попытки
    const done = (txt, img) => { if (first) got++; paintProg(); talk((first ? PRAISE[rnd(PRAISE.length)] : "Теперь верно.") + (txt ? " " + txt : ""), "ok", img);
      nx.innerHTML = ""; const b = el("button", "gold", qn + 1 >= ROUND ? "Посмотреть звёзды" : "Дальше →"); b.type = "button"; b.onclick = () => { qn++; qn >= ROUND ? finish() : ask(); }; nx.append(b); b.focus({ preventScroll: true }); };
    const miss = (hint) => { first = false; talk("Попробуй ещё раз. " + hint, "no"); };
    const pick = (arr) => { let x; do { x = arr[rnd(arr.length)]; } while (arr.length > 1 && x === last); last = x; return x; };
    const noteOpts = (target, onRight, onWrong) => { const o = el("div", "opts"); pool.forEach((n) => { const b = el("button", "", n.n); b.type = "button"; b.style.borderColor = n.c;
      b.onclick = () => { if (b.classList.contains("wrong") || o.dataset.done) return; if (n.id === target.id) { o.dataset.done = 1; b.classList.add("right"); onRight(); } else { b.classList.add("wrong"); onWrong(n); } }; o.append(b); }); return o; };
    const heroImg = (n) => { const h = el("img", "hero"); h.src = IMG(n.id); h.alt = "Нота " + n.n + ", " + n.inst; return h; };

    function ask() {
      first = true; body.innerHTML = ""; nx.innerHTML = ""; paintProg();
      talk("Вопрос " + (qn + 1) + " из " + ROUND + ".", "");
      ({ name: qName, place: qPlace, listen: qListen, dur: qDur, melody: qMelody })[g.id]();
    }

    function qName() { const n = pick(pool); body.append(el("div", "q", "Как зовут эту ноту?"), staff({ note: n.pos, label: "Нота на стане" }));
      body.append(noteOpts(n, () => { tone(n.semi); body.append(heroImg(n)); done("Это " + n.n + ", её инструмент — " + n.inst + ".", IMG(n.id)); }, () => miss("Считай снизу вверх: До, Ре, Ми, Фа, Соль, Ля, Си. " + n.place.replace(/^\S+/, "Эта нота")))); }

    function qPlace() { const n = pick(pool); body.append(el("div", "q", "Где живёт нота " + n.n + "? Нажми на её место."));
      let fin = false; const st = staff({ label: "Пустой нотный стан, выбери место", onPick: (p) => { if (fin) return; st.clearNotes();
        if (p === n.pos) { fin = true; st.put(p, n.c); tone(n.semi); body.append(heroImg(n)); done(n.place, IMG(n.id)); }
        else { st.put(p, "#b9a89a", true); const o = NOTES[p]; tone(o.semi, 0.5); miss("Здесь живёт " + o.n + ". " + n.place); } } });
      body.append(st); }

    function qListen() { const n = pick(pool); body.append(el("div", "q", "Послушай. Какая это нота?"));
      const r = el("div", "row"), a = el("button", "gold", "Послушать ещё раз"), b = el("button", "", "Послушать До для сравнения"); a.type = b.type = "button";
      a.onclick = () => tone(n.semi, 1.1); b.onclick = () => tone(0, 1.1); r.append(a, b); body.append(r);
      body.append(noteOpts(n, () => { tone(n.semi); body.append(heroImg(n)); done("Это звучала " + n.n + ".", IMG(n.id)); }, (w) => { miss("Ты выбрал ноту " + w.n + ", а наша звучит " + (n.semi > w.semi ? "выше" : "ниже") + ". Сравни на слух."); tone(w.semi, 0.6); tone(n.semi, 0.9, 0.8); }));
      setTimeout(() => tone(n.semi, 1.1), 250); }

    function qDur() { const types = lvl === 1 ? ["whole", "half", "quarter"] : ["whole", "half", "quarter", "eighth"], d = DBY[pick(types)];
      const kind = lvl === 1 ? "see" : lvl === 2 ? (qn % 2 ? "hear" : "see") : ["see", "hear", "count"][qn % 3];
      const br = beatsRow(), opts = el("div", "dur"); let fin = false;
      const again = el("button", "gold", "Послушать под счёт"); again.type = "button"; again.onclick = () => playDur(d.id, br);
      if (kind === "see") { body.append(el("div", "q", "Как называется эта нота?")); const big = el("div", "big"); big.append(durSvg(d.id)); body.append(big); }
      else if (kind === "hear") { body.append(el("div", "q", "Послушай под счёт. Какая нота звучала?")); const r = el("div", "row"); r.style.justifyContent = "center"; r.append(again); body.append(r, br); setTimeout(() => playDur(d.id, br), 300); }
      else { body.append(el("div", "q", "Сколько счётов звучит " + d.n.toLowerCase() + " нота?")); const big = el("div", "big"); big.append(durSvg(d.id)); body.append(big); }
      types.forEach((id) => { const x = DBY[id], b = el("button"); b.type = "button";
        if (kind === "count") b.append(el("span", "", x.beats === 0.5 ? "Полсчёта" : x.beats + (x.beats === 1 ? " счёт" : " счёта")));
        else { if (kind === "hear") b.append(durSvg(id)); b.append(el("span", "", x.n)); }
        b.onclick = () => { if (fin || b.classList.contains("wrong")) return;
          if (id === d.id) { fin = true; b.classList.add("right"); if (kind !== "hear") { body.append(br); } playDur(d.id, br); done(d.n + " нота: " + d.cnt + ".", IMG("fa")); }
          else { b.classList.add("wrong"); miss(kind === "hear" ? "Посчитай щелчки, пока тянется звук: " + x.n.toLowerCase() + " длится по-другому." : kind === "count" ? "Подсказка: целая тянется дольше всех, восьмая короче всех." : "Подсказка: у целой нет палочки, половинная пустая с палочкой, четвертная закрашена, у восьмой есть хвостик."); } };
        opts.append(b); });
      body.append(opts); }

    function qMelody() { const [name, target] = MEL[lvl][qn % MEL[lvl].length]; let mine = [], busy = false, fin = false;
      body.append(el("div", "q", "Послушай мелодию и собери её из нот."));
      const r = el("div", "row"), hear = el("button", "gold", "Послушать мелодию"), mineB = el("button", "", "Сыграть мою"), del = el("button", "", "Убрать ноту"), chk = el("button", "gold", "Проверить");
      [hear, mineB, del, chk].forEach((b) => { b.type = "button"; });
      const slots = el("div", "slots"); const paint = () => { slots.innerHTML = ""; target.forEach((_, i) => { const s = el("div", "slot" + (mine[i] != null ? " f" : ""), mine[i] != null ? BY[SEMI2ID[mine[i]]].n : String(i + 1)); if (mine[i] != null) s.style.background = BY[SEMI2ID[mine[i]]].c; slots.append(s); }); chk.disabled = mine.length !== target.length; mineB.disabled = !mine.length; del.disabled = !mine.length; };
      const hop = (i) => { const s = slots.children[i]; if (s) { s.classList.remove("hop"); void s.offsetWidth; s.classList.add("hop"); } };
      const lock = (ms) => { busy = true; setTimeout(() => { busy = false; }, ms); };
      hear.onclick = () => { if (!busy) lock(playSeq(target)); };
      mineB.onclick = () => { if (!busy && mine.length) lock(playSeq(mine, hop)); };
      del.onclick = () => { if (fin) return; mine.pop(); paint(); };
      chk.onclick = () => { if (fin || busy) return; const badIdx = target.map((t, i) => (mine[i] === t ? -1 : i)).filter((i) => i >= 0);
        if (!badIdx.length) { fin = true; lock(playSeq(target, hop)); done("Это «" + name + "».", KEY); }
        else { badIdx.forEach((i) => slots.children[i].classList.add("bad")); miss("Красным отмечены ноты не на своём месте. Послушай мелодию ещё раз."); setTimeout(() => { if (fin) return; mine = mine.slice(0, badIdx[0]); paint(); }, 1400); } };
      r.append(hear, mineB); body.append(r, slots);
      const o = el("div", "opts"); pool.forEach((n) => { const b = el("button", "", n.n); b.type = "button"; b.style.borderColor = n.c; b.onclick = () => { if (fin) return; tone(n.semi, 0.4); if (mine.length < target.length) { mine.push(n.semi); paint(); hop(mine.length - 1); } }; o.append(b); });
      const r2 = el("div", "row"); r2.style.marginTop = "12px"; r2.append(del, el("span", "sp"), chk); body.append(o, r2); paint();
      setTimeout(() => { if (!busy) lock(playSeq(target)); }, 300); }

    function finish() {
      const prev = bestOf(g.id, lvl); if (got > prev) { best[g.id] = best[g.id] || {}; best[g.id][lvl] = got; LS.set("on-best", best); }
      rounds++; if (got >= PASS) fanfare();
      app.innerHTML = ""; const c = el("section", "card"); c.style.textAlign = "center";
      const im = el("img", "hero"); im.src = KEY; im.alt = "Дирижёр Скрипичный ключ";
      const msg = got === ROUND ? "Все восемь звёзд! Оркестр играет в твою честь." : got >= PASS ? "Отличный раунд!" + (lvl < 3 ? (prev < PASS ? " Открыт уровень " + (lvl + 1) + "." : "") : " Ты прошёл самый трудный уровень.") : "Хорошая попытка. Чтобы открыть следующий уровень, собери " + PASS + " звёзд.";
      c.append(el("h2", "", g.t + " · уровень " + lvl), im, el("div", "stars", stars(got)), el("p", "", msg));
      if (rounds % 3 === 0) c.append(el("p", "mut", "Три раунда позади. Дирижёр объявляет антракт: отдохни, попей воды и посмотри в окно."));
      const r = el("div", "row"); r.style.justifyContent = "center";
      const a = el("button", "gold", "Ещё раз"), n = el("button", "", "Следующий уровень →"), m = el("button", "", "В меню"); [a, n, m].forEach((b) => { b.type = "button"; });
      a.onclick = () => start(g, lvl); n.onclick = () => start(g, lvl + 1); m.onclick = home; r.append(a); if (lvl < 3 && open(g.id, lvl + 1)) r.append(n); r.append(m); c.append(r); app.append(c); c.scrollIntoView({ block: "start", behavior: "smooth" });
    }
    ask(); box.scrollIntoView({ block: "start", behavior: "smooth" });
  }

  // ── Для родителей
  const paintSnd = () => { $("snd").textContent = sndOn ? "Звук включён" : "Звук выключен"; $("snd").setAttribute("aria-pressed", String(sndOn)); };
  $("snd").onclick = () => { sndOn = !sndOn; LS.set("on-snd", sndOn); paintSnd(); if (sndOn) tone(0, 0.4); };
  $("rst").onclick = () => { $("rstAsk").hidden = false; };
  $("rstNo").onclick = () => { $("rstAsk").hidden = true; };
  $("rstYes").onclick = () => { best = {}; LS.set("on-best", best); $("rstAsk").hidden = true; home(); };
  paintSnd(); home();
})();

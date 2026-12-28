// Viator, «Дорога»: место по GPS, камеры из /api/kamery, предупреждения голосом и звуком, средняя скорость на участке.
(() => {
  const $ = (i) => document.getElementById(i), R = Math.PI / 180, ls = { g(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, s(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
  const dist = (a, b) => { const x = (b[1] - a[1]) * R * Math.cos((a[0] + b[0]) / 2 * R), y = (b[0] - a[0]) * R; return Math.hypot(x, y) * 6371000; };
  const brg = (a, b) => (Math.atan2((b[1] - a[1]) * Math.cos((a[0] + b[0]) / 2 * R), b[0] - a[0]) / R + 360) % 360;
  const ang = (a, b) => Math.abs((a - b + 540) % 360 - 180);
  const cell = (la, lo) => Math.floor(la / 2) * 2 + "," + Math.floor(lo / 3) * 3;
  const TIHO = { de: "Германии", ch: "Швейцарии", fr: "Франции", at: "Австрии" };
  const set = Object.assign({ tol: 5, lang: "ru", snd: true }, ls.g("viator-set", {})), save = () => ls.s("viator-set", set);
  let cams = [], sek = [], cells = {}, pos = null, prev = null, head = null, v = 0, watch = null, wake = null, follow = true, demo = null, strana = null, stranaAt = null, tiho = false, act = null, zona = null, votel = null, vt = 0, lastFix = 0, km = 0;

  // --- карта
  const map = L.map("map", { zoomControl: false, attributionControl: true }).setView(ls.g("viator-pos", [54.69, 25.28]), 11);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>' }).addTo(map);
  map.attributionControl.setPrefix(false);
  const layer = L.layerGroup().addTo(map), me = L.marker([0, 0], { interactive: false, zIndexOffset: 1000, icon: L.divIcon({ className: "me", iconSize: [44, 44], iconAnchor: [22, 22], html: '<svg viewBox="0 0 44 44"><path id="arr" d="M22 4L36 38L22 30L8 38Z" fill="#59d6a0" stroke="#06110c" stroke-width="2.5" stroke-linejoin="round"/></svg>' }) });
  const NAZ = { k: "Камера скорости", s: "Камера средней скорости", l: "Камера на светофоре", p: "Передвижной радар", d: "Опасность" };
  const draw = () => {
    layer.clearLayers(); if (tiho) return;
    const b = map.getBounds().pad(.2); let n = 0; const z = map.getZoom(); if (z < 7) return;
    for (const c of cams) if (b.contains(c.p) && n++ < 500) L.marker(c.p, { icon: L.divIcon({ className: "", iconSize: [34, 34], iconAnchor: [17, 17], html: `<div class="km ${c.k}">${c.m || (c.k === "l" ? "🚦" : c.k === "d" ? "!" : c.k === "p" ? "Р" : "•")}</div>` }) }).bindPopup(NAZ[c.k] + (c.m ? ", " + c.m + " км/ч" : "") + (c.u ? "<br>Отметили водители" : "")).addTo(layer);
  };
  map.on("moveend", () => { const c = map.getCenter(); if (map.getZoom() >= 7) load(c.lat, c.lng); draw(); }); map.on("dragstart", () => { follow = false; });

  // --- камеры
  const build = () => {
    cams = []; sek = []; const was = new Set();
    for (const d of Object.values(cells)) { d.cams.forEach((c) => { if (!was.has(c[0])) { was.add(c[0]); cams.push({ id: c[0], p: [c[1], c[2]], k: c[3], m: c[4] }); } }); d.sek.forEach((s) => { if (!was.has("s" + s.id)) { was.add("s" + s.id); sek.push(s); } }); d.lyudi.forEach((c) => cams.push({ id: "u" + c[0], u: c[0], p: [c[1], c[2]], k: c[3], m: 0 })); }
    draw();
  };
  const busy = {}; let zhdu = 0;
  async function load(la, lo, force) {
    const need = new Set([[0, 0], [.4, 0], [-.4, 0], [0, .6], [0, -.6]].map(([a, b]) => cell(la + a, lo + b)));
    let pusto = 0; for (const c of need) await (async () => { // по одной клетке, своя первой: так сервер карт не отказывает
      const w = cells[c]; if (busy[c] || (w && !force && Date.now() - w.at < (w.ok ? 180e3 : 60e3))) return; busy[c] = 1;
      if (!w) { const o = ls.g("viator-c-" + c, null); if (o) { cells[c] = Object.assign(o, { at: 0 }); build(); } }
      try { const r = await fetch("/api/kamery?c=" + c), d = await r.json(); if (!r.ok) throw 0; const o = cells[c]; if (!d.ok && o && o.cams.length) { d.cams = o.cams; d.sek = o.sek; } d.at = Date.now(); cells[c] = d; if (!d.ok) pusto = 1; if (d.ok) ls.s("viator-c-" + c, d); build(); }
      catch { if (cells[c]) cells[c].at = Date.now(); else if (watch != null || demo) say2("Камеры не загрузились: нет связи. Попробую ещё раз через минуту."); }
      busy[c] = 0;
    })();
    if (pusto && !zhdu) { zhdu = setTimeout(() => { zhdu = 0; const q = pos || [la, lo]; load(q[0], q[1]); }, 70000); if (!Object.values(cells).some((c) => c.cams.length)) say2("Сервер карт занят, камеры догружу через минуту."); }
    if (pos && !tiho) status();
  }
  const say2 = (t) => { $("st").textContent = t; };
  const status = () => { if (!pos || demo) return; const n = cams.filter((c) => dist(c.p, pos) < 30000).length; say2(cams.length ? `Слежу за дорогой. Камер в радиусе 30 км: ${n}.` : "Место вижу, камеры ещё загружаются."); };

  // --- звук и голос
  let ac = null; const beep = (f, n) => { if (!set.snd || !ac) return; for (let i = 0; i < n; i++) { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * .2; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.35, t + .015); g.gain.exponentialRampToValueAtTime(.001, t + .16); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .18); } };
  const W = { ru: { k: "Камера", s: "Начало участка средней скорости", l: "Камера на светофоре", p: "Передвижной радар", d: "Опасность", via: (m) => `через ${m} метров`, lim: (m) => `ограничение ${m}`, slow: "Сбавь скорость", end: (n) => `Участок закончился. Средняя ${n}`, tiho: "В этой стране предупреждения о камерах запрещены. Молчу." }, lt: { k: "Greičio kamera", s: "Vidutinio greičio ruožas", l: "Kamera prie šviesoforo", p: "Mobilus radaras", d: "Pavojus", via: (m) => `už ${m} metrų`, lim: (m) => `ribojimas ${m}`, slow: "Sumažink greitį", end: (n) => `Ruožas baigėsi. Vidutinis greitis ${n}`, tiho: "Šioje šalyje įspėjimai apie kameras draudžiami. Tyliu." }, en: { k: "Speed camera", s: "Average speed zone", l: "Traffic light camera", p: "Mobile radar", d: "Hazard", via: (m) => `in ${m} metres`, lim: (m) => `limit ${m}`, slow: "Slow down", end: (n) => `Zone ended. Average ${n}`, tiho: "Camera warnings are banned in this country. Staying silent." } };
  const talk = (t) => { if (!set.snd || !("speechSynthesis" in window)) return; const u = new SpeechSynthesisUtterance(t); u.lang = { ru: "ru-RU", lt: "lt-LT", en: "en-GB" }[set.lang]; const g = speechSynthesis.getVoices().find((x) => x.lang.toLowerCase().startsWith(set.lang)); if (g) u.voice = g; speechSynthesis.cancel(); speechSynthesis.speak(u); (window.__skazal = window.__skazal || []).push(t); };

  // --- страна: где предупреждать нельзя, молчим
  async function country(p) {
    if (demo || (stranaAt && dist(stranaAt, p) < 15000)) return; stranaAt = p;
    try { const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=3&lat=${p[0].toFixed(2)}&lon=${p[1].toFixed(2)}`), d = await r.json(); strana = (d.address || {}).country_code || null; } catch { stranaAt = null; return; }
    const t = !!TIHO[strana]; if (t !== tiho) { tiho = t; act = null; zona = null; show(); draw(); if (t) { talk(W[set.lang].tiho); say2(`Ты в ${TIHO[strana]}: предупреждать о камерах там нельзя. Скорость показываю, камеры молчат.`); } else status(); }
  }

  // --- шаг: новая точка GPS
  function fix(la, lo, sp, hd, acc, t) {
    const p = [la, lo]; if (acc > 120) { say2("GPS пока неточный, выйди из-под крыши."); return; }
    if (prev) { const d = dist(prev.p, p), dt = (t - prev.t) / 1000; if (sp == null || isNaN(sp)) sp = dt > 0 && dt < 15 ? d / dt : v; if (d > 7 && sp > 1.5) { hd = hd == null || isNaN(hd) ? brg(prev.p, p) : hd; if (d < 3000 && acc < 45) { km += d / 1000; if (!demo && window.viatorKm) window.viatorKm(d / 1000); if (zona) zona.s += d; } prev = { p, t }; } else if (d > 7 || dt > 15) prev = { p, t }; } else prev = { p, t };
    pos = p; v = Math.max(0, sp || 0); if (hd != null && !isNaN(hd) && v > 1.5) head = hd; lastFix = Date.now();
    if (!demo) ls.s("viator-pos", p);
    me.setLatLng(p).addTo(map); const a = document.getElementById("arr"); if (a && head != null) a.setAttribute("transform", `rotate(${head} 22 22)`);
    if (follow) map.setView(p, Math.max(14, map.getZoom()), { animate: false });
    if (!demo) load(la, lo); country(p); if (!tiho) look(t); show();
  }
  const seen = new Map();
  function look(t) {
    const kmh = v * 3.6; let best = null;
    for (const c of cams) {
      if (!!demo !== (c.id === "demo")) continue;
      if (Math.abs(c.p[0] - pos[0]) > .03) continue; const d = dist(pos, c.p); if (d > 1600) continue;
      const s = seen.get(c.id) || {}; if (s.done && t - s.done < 300e3) continue; if (s.done) { seen.delete(c.id); continue; }
      const a = head == null ? 180 : ang(head, brg(pos, c.p)), side = d * Math.sin(Math.min(a, 90) * R);
      s.min = Math.min(s.min ?? 1e9, d);
      if (s.st && (a > 95 || (s.min < 60 && d > s.min + 15))) { if (s.min < 120) { s.done = t; if (c.u) vote(c); } seen.set(c.id, s); continue; }
      const far = Math.min(1000, Math.max(300, v * 22)); if (kmh < 8 || a > 50 || side > 45 + d * .22 || d > far) { if (s.st) seen.set(c.id, s); continue; }
      seen.set(c.id, s); if (!best || d < best.d) best = { c, d, s, far };
    }
    act = best;
    if (best) {
      const { c, d, s } = best, w = W[set.lang], over = c.m && kmh > c.m + set.tol; if (!s.from) s.from = d;
      if (!s.st) { s.st = 1; beep(880, 2); setTimeout(() => talk([w[c.k], w.via(Math.round(d / 50) * 50), c.m ? w.lim(c.m) : "", over ? w.slow : ""].filter(Boolean).join(", ")), 380); }
      else if (over && d < 450 && t - (s.b || 0) > 1500) { s.b = t; beep(1250, 2); if (!s.sl && d < 300) { s.sl = 1; talk(w.slow); } }
      else if (s.st === 1 && d < 160) { s.st = 2; beep(880, 1); }
    }
    if (!zona) { for (const z of sek) if (!!demo === (z.id === "demo")) for (const f of z.f) if (dist(f, pos) < 70 && head != null) { const to = z.t.map((q) => [dist(f, q), q]).sort((x, y) => x[0] - y[0])[0]; if (to[0] > 300 && ang(head, brg(pos, to[1])) < 75 && !(z.off && t - z.off < 120e3)) zona = { z, t0: t, s: 0, L: to[0] }; } }
    else { const e = zona.z.t.some((q) => dist(q, pos) < 70) && zona.s > 250; if (e || zona.s > zona.L * 2.5 + 3000 || t - zona.t0 > 3600e3) { zona.z.off = t; if (e) talk(W[set.lang].end(Math.round(zona.s / ((t - zona.t0) / 1000) * 3.6))); zona = null; } else zona.a = zona.s / Math.max(1, (t - zona.t0) / 1000) * 3.6; }
  }
  function show() {
    const kmh = Math.round(v * 3.6); $("v").textContent = kmh; const m = act && act.c.m || zona && zona.z.m || 0;
    $("spd").classList.toggle("bad", !!m && kmh > m + set.tol); $("lim").hidden = !m; $("lim").textContent = m || "";
    $("al").hidden = !act; if (act) { $("vote").hidden = true; $("al-d").textContent = act.d > 40 ? Math.round(act.d / 10) * 10 + " м" : "Сейчас"; $("al-t").textContent = NAZ[act.c.k]; $("al-p").style.width = Math.max(0, Math.min(100, 100 - act.d / act.s.from * 100)) + "%"; $("al").classList.toggle("bad", !!act.c.m && kmh > act.c.m + set.tol); }
    const z = zona && zona.a; $("avg").hidden = !z; if (z) { $("avg-v").textContent = Math.round(zona.a); $("avg-d").textContent = (zona.z.m ? "нужно " + zona.z.m + ", " : "") + (zona.s / 1000).toFixed(1) + " км"; $("avg").classList.toggle("bad", !!zona.z.m && zona.a > zona.z.m); }
  }
  function vote(c) { if (demo) return; votel = c; $("vote-t").textContent = NAZ[c.k] + (c.k === "d" ? ": ещё есть?" : ": стоит?"); $("vote").hidden = false; clearTimeout(vt); vt = setTimeout(() => { $("vote").hidden = true; }, 15000); }
  const post = (b) => fetch("/api/kamery", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(b) }).then((r) => { if (!r.ok) throw r.status; return r.json(); });
  $("vote").addEventListener("click", (e) => { const x = e.target.dataset.v; if (!x || !votel) return; $("vote").hidden = true; post({ id: votel.u, v: +x }).then(() => say2("Спасибо, передал другим водителям."), () => say2("Не отправилось: нет связи.")); });

  // --- кнопки
  const lock = async () => { try { wake = await navigator.wakeLock.request("screen"); } catch {} };
  document.addEventListener("visibilitychange", () => { if (!document.hidden && (watch != null || demo)) lock(); });
  const unlock = () => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); } catch {} };
  function stop() { if (watch != null) navigator.geolocation.clearWatch(watch); watch = null; if (demo) { clearInterval(demo); cams = cams.filter((c) => c.id !== "demo"); sek = sek.filter((s) => s.id !== "demo"); } demo = null; act = zona = prev = null; v = 0; seen.clear(); show(); if (wake) wake.release().catch(() => {}); wake = null; $("b-go").textContent = "Поехали"; $("b-demo").textContent = "Пробная поездка"; }
  $("b-go").onclick = () => {
    unlock(); if (watch != null) { stop(); say2(`Стоп. За поездку: ${km.toFixed(1)} км.`); return; } if (demo) stop();
    if (!navigator.geolocation) { say2("Этот браузер не умеет определять место."); return; }
    km = 0; follow = true; tiho = false; stranaAt = null; say2("Ищу спутники…"); lock(); $("b-go").textContent = "Стоп";
    watch = navigator.geolocation.watchPosition((g) => fix(g.coords.latitude, g.coords.longitude, g.coords.speed, g.coords.heading, g.coords.accuracy, g.timestamp), (e) => { if (e.code === 1) { stop(); say2("Доступ к месту закрыт. Разреши его в настройках сайта (значок слева от адреса) и нажми «Поехали» снова."); } else say2("Спутники пока не видны. Жду."); }, { enableHighAccuracy: true, maximumAge: 0, timeout: 30000 });
  };
  setInterval(() => { if (watch != null && lastFix && Date.now() - lastFix > 20000) { act = null; v = 0; show(); say2("Потерял спутники. Предупреждений пока не будет."); } }, 5000);
  $("b-demo").onclick = () => {
    unlock(); if (demo) { stop(); say2("Проба закончена."); return; } stop(); tiho = false; follow = true; km = 0;
    const c0 = [54.7, 25.2], kx = 1 / (111320 * Math.cos(c0[0] * R)); let x = -700, tt = Date.now(), n = 0;
    cams.push({ id: "demo", p: [c0[0], c0[1]], k: "s", m: 70 }); sek.push({ id: "demo", f: [[c0[0], c0[1]]], t: [[c0[0], c0[1] + 900 * kx]], m: 70 }); draw();
    say2("Проба: еду к придуманной камере. Настоящая дорога тут ни при чём."); $("b-demo").textContent = "Закончить пробу";
    demo = setInterval(() => { const sp = (x < -250 ? 86 : x < 450 ? 66 : 78) / 3.6; x += sp; tt += 1000; n++; fix(c0[0], c0[1] + x * kx, sp, 90, 5, tt); if (x > 1100) { stop(); say2("Проба закончена. Так же будет и на дороге."); } }, 600);
  };
  const snd = () => { $("b-snd").setAttribute("aria-pressed", set.snd); $("b-snd").textContent = set.snd ? "Голос включён" : "Голос выключен"; }; $("b-snd").onclick = () => { unlock(); set.snd = !set.snd; if (!set.snd && "speechSynthesis" in window) speechSynthesis.cancel(); save(); snd(); if (set.snd) beep(880, 1); }; snd();
  $("b-mark").onclick = () => { $("mark").hidden = !$("mark").hidden; };
  $("mark").onclick = (e) => { const k = e.target.dataset.k; if (!k) return; if (!pos || demo || Date.now() - lastFix > 30000) { say2("Сначала нажми «Поехали»: без места отметить нельзя."); return; } $("mark").hidden = true; post({ lat: pos[0], lon: pos[1], k }).then(() => { say2("Отметил. Другие водители увидят."); load(pos[0], pos[1], true); }, (x) => say2(x === 429 ? "На сегодня отметок хватит." : "Не отправилось: нет связи.")); };
  $("b-me").onclick = () => { follow = true; if (pos) map.setView(pos, 15); else say2("Нажми «Поехали», и я увижу, где ты."); };
  $("b-fs").onclick = () => { const s = $("stage"); if (document.fullscreenElement) document.exitFullscreen(); else if (s.requestFullscreen) s.requestFullscreen().catch(() => {}); }; document.addEventListener("fullscreenchange", () => setTimeout(() => map.invalidateSize(), 120));
  $("s-tol").value = set.tol; $("s-tol").onchange = (e) => { set.tol = +e.target.value; save(); }; $("s-lang").value = set.lang; $("s-lang").onchange = (e) => { set.lang = e.target.value; save(); unlock(); talk(W[set.lang].k); };

  // --- вкладки
  const tab = () => { const f = location.hash === "#toplivo"; $("doroga").hidden = f; $("toplivo").hidden = !f; $("t-doroga").setAttribute("aria-selected", !f); $("t-toplivo").setAttribute("aria-selected", f); if (!f) setTimeout(() => map.invalidateSize(), 60); };
  $("t-doroga").onclick = () => { location.hash = "doroga"; }; $("t-toplivo").onclick = () => { location.hash = "toplivo"; }; addEventListener("hashchange", tab); tab();
  const c = map.getCenter(); load(c.lat, c.lng);
  window.__viator = { fix, get act() { return act; }, get zona() { return zona; }, get cams() { return cams; } };
})();

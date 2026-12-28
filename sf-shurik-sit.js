// Studio Factura: Шурик живёт на каждой странице — в своём месте и в своей позе.
// Место и поза выбираются по адресу страницы, поэтому на разных страницах он разный, а на одной — всегда один и тот же.
// Нажми на Шурика — он подпрыгнет и скажет пару слов. Крестик прячет его до конца визита.
(() => {
  if (window.__sfShurikSit || window.top !== window || /^\/(derevo|kameshki|memory-stones|pamyat)(\/|$)/.test(location.pathname)) return; window.__sfShurikSit = 1;
  let hidden = false; try { hidden = sessionStorage.getItem("sf-shurik-hide") === "1"; } catch (e) {}
  if (hidden) return;

  const POSES = ["front", "q3l", "q3r", "side", "lean", "lookup", "above"];
  // place: sit — стоит на верхнем краю блока; peek — выглядывает из-за верхнего края; lie — лежит на блоке;
  // lean — стоит сбоку на полях; hang — висит вниз головой под последним блоком страницы
  const PLACES = ["perch", "peek", "sit", "lie", "hang"];
  // perch — сидит на краю блока, ножки свисают вниз
  const SAY = [
    "Привет! Я Шурик, помощник Жоры 🤖",
    "Спроси меня что угодно — я подскажу!",
    "Не забывай живых друзей — позвони кому-нибудь сегодня 💛",
    "Я тут посижу, а ты исследуй страницу!",
    "Нашёл меня? А Масяню тоже ищи!",
    "Учиться интересно, когда рядом друг.",
    "Ой, высоко сижу, далеко гляжу!"
  ];
  // У каждой страницы свой номер — так позы и места не повторяются подряд
  const PAGES = ["", "angely", "dizain", "dva-korolya", "filosofiya", "finansy", "glaza", "gnomik", "ii", "istorii", "memory-stones", "kontakty", "kosmos", "mastera", "multfilmy", "myachi", "narody", "neveroyatno", "obeshchaniya", "obrazy", "otlichiya", "perevodchik", "podpisi", "proekty", "professionaly", "redaktor", "risk", "slova", "sotvorenie", "sovety", "sport", "tehnologii", "veterinar", "vezhlivost", "viktorina", "zashchita", "zhdut"];
  const hash = s => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
  const seg = location.pathname.split("/").filter(Boolean)[0] || "";
  let I = PAGES.indexOf(seg); if (I < 0) I = hash(seg) % 97;
  const H = hash(seg);
  if (seg === "redaktor") SAY.unshift("Нас тут два Шурика: я и рыжий кот! 🤖🐾", "Кот держит фото, а я подаю карандаш ✏️");
  let pose = POSES[I % POSES.length];
  const RAT = { front: 320 / 266, q3l: 320 / 227, q3r: 320 / 193, side: 320 / 148, lean: 320 / 244, lookup: 320 / 299, above: 308 / 300 };
  let RATIO = RAT[pose];
  let place = PLACES[(I * 2 + (I >> 2)) % PLACES.length];
  let pick = I;
  const css = document.createElement("style");
  css.textContent = `
.sh-sit{position:absolute;z-index:40;width:var(--shw);pointer-events:none;transition:opacity .45s}.sh-sit.out{opacity:0}
.sh-sit.perch .sh-idle{animation:shSwing 4.2s ease-in-out infinite;transform-origin:50% 72%}
@keyframes shSwing{0%,100%{transform:rotate(0)}30%{transform:rotate(-3deg)}70%{transform:rotate(3deg)}}
.sh-sit .sh-body{position:relative;pointer-events:auto;cursor:pointer;display:block}
.sh-sit img{display:block;width:100%;height:auto;filter:drop-shadow(0 6px 10px #0007);user-select:none;-webkit-user-drag:none}
.sh-sit.peek .sh-clip{overflow:hidden}
.sh-sit.hang img{transform:rotate(180deg)}
.sh-sit.lie .sh-idle{position:relative;width:var(--shh);height:var(--shw)}.sh-sit.lie img{position:absolute;width:var(--shw);left:calc((var(--shh) - var(--shw)) / 2);top:calc((var(--shw) - var(--shh)) / 2);transform:rotate(-90deg)}
.sh-sit .sh-x{position:absolute;top:-6px;right:-6px;width:22px;height:22px;border-radius:50%;border:0;background:#1a1916;color:#f6cf63;font:700 13px/22px system-ui;cursor:pointer;opacity:0;transition:opacity .2s;pointer-events:auto}
.sh-sit:hover .sh-x,.sh-sit:focus-within .sh-x{opacity:1}
.sh-sit .sh-say{position:absolute;bottom:calc(100% + 6px);left:50%;transform:translateX(-50%);width:max-content;max-width:220px;padding:8px 12px;border-radius:14px;background:#fff8e6;color:#2a2016;border:2px solid #d9b25a;font:700 13px/1.35 system-ui,sans-serif;box-shadow:0 8px 20px -8px #0008;pointer-events:none;opacity:0;transition:opacity .25s}
.sh-sit.hang .sh-say{bottom:auto;top:calc(100% + 6px)}
.sh-sit .sh-say.on{opacity:1}
@keyframes shHop{0%,100%{transform:translateY(0)}40%{transform:translateY(-14px)}}
@keyframes shBob{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-3px) rotate(-2deg)}}
.sh-sit .sh-body.hop{animation:shHop .5s ease}
.sh-sit .sh-idle{animation:shBob 3.6s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){.sh-sit .sh-idle,.sh-sit .sh-body.hop{animation:none}}
@media print{.sh-sit{display:none}}`;
  document.head.append(css);

  const wrap = document.createElement("div"); wrap.className = "sh-sit " + place;
  wrap.setAttribute("role", "complementary"); wrap.setAttribute("aria-label", "Шурик, помощник Жоры");
  const body = document.createElement("div"); body.className = "sh-body"; body.tabIndex = 0;
  body.setAttribute("role", "button"); body.setAttribute("aria-label", "Шурик: нажми, чтобы он что-то сказал");
  const clip = document.createElement("div"); clip.className = "sh-clip";
  const idle = document.createElement("div"); idle.className = "sh-idle";
  const img = document.createElement("img"); img.src = "/nbn-zerkalo/img/shurik/" + pose + ".webp"; img.alt = "Шурик";
  img.width = 300; img.height = 320; img.decoding = "async";
  const say = document.createElement("div"); say.className = "sh-say"; say.setAttribute("aria-live", "polite");
  const x = document.createElement("button"); x.type = "button"; x.className = "sh-x"; x.textContent = "×";
  x.setAttribute("aria-label", "Спрятать Шурика");
  idle.append(img); clip.append(idle); body.append(clip); wrap.append(say, body, x);

  let n = seg === "redaktor" ? 0 : H % SAY.length, t = 0;
  const talk = () => {
    say.textContent = SAY[n % SAY.length]; n++; say.classList.add("on");
    body.classList.remove("hop"); void body.offsetWidth; body.classList.add("hop");
    clearTimeout(t); t = setTimeout(() => say.classList.remove("on"), 3200);
  };
  body.addEventListener("click", talk);
  body.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); talk(); } });
  x.addEventListener("click", e => { e.stopPropagation(); try { sessionStorage.setItem("sf-shurik-hide", "1"); } catch (er) {} wrap.remove(); });

  // Подходящие блоки: заметные карточки и секции, видимые на странице
  const SEL = "main section, section, article, .card, .ms-card, .duo, .h-sec";
  // Сидеть можно только на настоящем краю — у блока должен быть виден фон, рамка или тень, иначе Шурик «висит в воздухе»
  const alpha = c => { const m = /rgba?\(([^)]+)\)/.exec(c || ""); if (!m) return 0; const p = m[1].split(/[ ,\/]+/).filter(Boolean); return p.length > 3 ? parseFloat(p[3]) : 1; };
  const rgb = c => { const m = /rgba?\(([^)]+)\)/.exec(c || ""); return m ? m[1].split(/[ ,\/]+/).filter(Boolean).slice(0, 3).map(Number) : [255, 255, 255]; };
  const under = el => { for (let e = el.parentElement; e; e = e.parentElement) { const c = getComputedStyle(e).backgroundColor; if (alpha(c) > 0.5) return rgb(c); } return rgb(getComputedStyle(document.body).backgroundColor); };
  const dist = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]);
  const hasEdge = el => { const cs = getComputedStyle(el), base = under(el);
    if (parseFloat(cs.borderTopWidth) >= 1 && alpha(cs.borderTopColor) > 0.3 && dist(rgb(cs.borderTopColor), base) > 40) return true;
    if (alpha(cs.backgroundColor) > 0.6 && dist(rgb(cs.backgroundColor), base) > 30) return true;
    if (cs.backgroundImage && /gradient|url/.test(cs.backgroundImage) && alpha(cs.backgroundColor) > 0.3) return true;
    return false; };
  const targets = () => [...document.querySelectorAll(SEL)].filter(el => {
    if (el.closest(".sh-sit") || el.closest("[hidden]") || el.closest("#sf-splash")) return false;
    const r = el.getBoundingClientRect(); if (!(r.width >= Math.min(480, document.documentElement.clientWidth * 0.8) && r.height >= 80 && el.offsetParent !== null)) return false;
    return hasEdge(el);
  });

  const TXT = "p,li,span,b,strong,em,h1,h2,h3,h4,h5,h6,a,button,img,video,canvas,svg,td,th,pre,label,figcaption,small,input,select,textarea,iframe";
  const obstacles = () => {
    const sx = scrollX, sy = scrollY, out = [];
    for (const el of document.querySelectorAll(TXT)) {
      if (out.length > 4000) break; if (wrap.contains(el)) continue;
      const r = el.getBoundingClientRect(); if (!r.width || !r.height) continue;
      if (getComputedStyle(el).position === "fixed") continue;
      out.push([r.left + sx, r.top + sy, r.right + sx, r.bottom + sy]);
    }
    return out;
  };
  const hits = (O, b) => O.some(o => o[0] < b[2] - 4 && o[2] > b[0] + 4 && o[1] < b[3] - 4 && o[3] > b[1] + 4);
  const KEY = "shurik";
  const OTH = () => { const r = window.__sfSitBoxes || {}, o = []; for (const k in r) if (k !== KEY && r[k]) o.push(r[k]); return o; };
  const REG = (b, fix, side) => { b.fix = !!fix; b.side = side; (window.__sfSitBoxes = window.__sfSitBoxes || {})[KEY] = b; };

  const place_ = () => {
    const L = targets(), vw = document.documentElement.clientWidth, sx = scrollX, sy = scrollY;
    const w = Math.round(Math.max(60, Math.min(92, vw * 0.17))); wrap.style.setProperty("--shw", w + "px"); wrap.style.setProperty("--shh", Math.round(w * RATIO) + "px");
    const h = Math.round(w * RATIO), right = (pick & 1) === 0;
    const fixed = () => { // запасной вариант — выглядывает снизу экрана
      wrap.className = "sh-sit peek fix"; wrap.style.position = "fixed"; const vis = Math.round(h * 0.55); clip.style.height = vis + "px";
      let rr = right; const o0 = OTH()[0]; if (o0 && o0.fix && o0.side === rr) rr = !rr;
      wrap.style.left = (rr ? vw - w - 70 : 70) + "px"; wrap.style.top = (innerHeight - vis) + "px"; wrap.style.display = "";
      REG([(rr ? vw - w - 70 : 70) + sx, innerHeight - vis + sy, (rr ? vw - 70 : 70 + w) + sx, innerHeight + sy], true, rr);
    };
    if (!L.length) return fixed();
    const O = obstacles();
    const box = (mode, el, side) => {
      const r = el.getBoundingClientRect(); const R = side ? r.right : r.left; let left, top, bw = w, bh = h;
      if (mode === "lean") { const room = side ? vw - r.right : r.left; if (room < w + 8) return null; left = side ? r.right + 4 : r.left - w - 4; top = r.top + Math.max(0, Math.min(r.height - h, 40)); }
      else if (mode === "perch") { left = side ? R - w - 22 : R + 22; top = r.top - Math.round(h * 0.7); }
      else if (mode === "sit") { left = side ? R - w - 16 : R + 16; top = r.top - h + 8; }
      else if (mode === "peek") { bh = Math.round(h * 0.5); left = side ? R - w - 28 : R + 28; top = r.top - bh + 2; }
      else if (mode === "lie") { bw = h; bh = w; left = side ? R - h - 16 : R + 16; top = r.top - w + 8; }
      else { left = side ? R - w - 30 : R + 30; top = r.bottom - 6; }
      left = Math.max(4, Math.min(vw - bw - 4, left)); top = Math.max(4, top);
      const b = [left + sx, top + sy, left + sx + bw, top + sy + bh];
      // верхний край блока сам по себе не мешает — проверяем, что не закрываем текст и картинки
      return (hits(O, b) || hits(OTH().map(o => [o[0] - 10, o[1] - 10, o[2] + 10, o[3] + 10]), b)) ? null : { mode, left: b[0], top: b[1], bh };
    };
    const start = 1 + (pick % Math.max(1, Math.min(L.length - 1, 4)));
    let order = [...L.slice(start), ...L.slice(0, start)];
    if (cyc) { const vh = innerHeight; const inV = el => { const r = el.getBoundingClientRect(); return r.top > 60 && r.top < vh - 60; }; order = [...order.filter(inV), ...order.filter(e => !inV(e))]; }
    const modes = [place, ...PLACES.filter(m => m !== place)];
    let best = null;
    for (const m of modes) {
      for (const el of (m === "hang" ? [L[L.length - 1], ...order] : order).slice(0, 10)) {
        best = box(m, el, right) || box(m, el, !right); if (best) break;
      }
      if (best) break;
    }
    if (!best) return fixed();
    wrap.style.position = ""; wrap.className = "sh-sit " + best.mode + (wrap.classList.contains("out") ? " out" : "");
    clip.style.height = best.mode === "peek" ? best.bh + "px" : "";
    wrap.style.left = Math.round(best.left) + "px"; wrap.style.top = Math.round(best.top) + "px"; wrap.style.display = ""; REG([best.left, best.top, best.left + (best.mode === "lie" ? h : w), best.top + (best.mode === "lie" ? w : best.mode === "peek" ? best.bh : h)], false, right);
  };

  let cyc = false, tm = 0, last = 0; const again = () => { if (tm) return; const wait = Math.max(150, 900 - (Date.now() - last)); tm = setTimeout(() => { tm = 0; last = Date.now(); try { place_(); } catch (e) {} }, wait); };
  const start = () => {
    document.body.append(wrap); place_();
    addEventListener("resize", again); addEventListener("load", again);
    new MutationObserver(m => { if (m.some(r => !wrap.contains(r.target))) again(); }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden"] });
    setTimeout(again, 600); setTimeout(again, 2500);
    // Иногда Шурик пересаживается: новая поза и новое место, ближе к тому, что ты сейчас читаешь
    const ROT = ["perch", "sit", "peek", "perch", "lie", "perch", "hang"];
    let k = 0, hov = false; wrap.addEventListener("pointerenter", () => hov = true); wrap.addEventListener("pointerleave", () => hov = false);
    setInterval(() => {
      if (document.hidden || hov || !wrap.isConnected || say.classList.contains("on")) return;
      wrap.classList.add("out");
      setTimeout(() => {
        k++; pick++; pose = POSES[(I + k) % POSES.length]; RATIO = RAT[pose]; img.src = "/nbn-zerkalo/img/shurik/" + pose + ".webp";
        place = ROT[k % ROT.length]; cyc = true; try { place_(); } catch (e) {}
        setTimeout(() => wrap.classList.remove("out"), 120);
      }, 480);
    }, 26000);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
// Рядом с Шуриком живёт его подружка Ляля
(() => { if (window.top !== window || /^\/(derevo|kameshki|memory-stones|pamyat)(\/|$)/.test(location.pathname) || document.querySelector('script[src^="/nbn-zerkalo/sf-lyalya-sit.js"]')) return; const s = document.createElement("script"); s.src = "/nbn-zerkalo/sf-lyalya-sit.js?v=3"; s.defer = true; document.head.append(s); })();
// Кнопки-инструкции слева
(() => { if (window.top !== window || document.querySelector('script[src^="/nbn-zerkalo/sf-help.js"]')) return; const s = document.createElement("script"); s.src = "/nbn-zerkalo/sf-help.js?v=17"; s.defer = true; document.head.append(s); })();
(() => { if (window.top !== window || document.querySelector('script[src^="/nbn-zerkalo/sf-audio.js"]')) return; const s = document.createElement("script"); s.src = "/nbn-zerkalo/sf-audio.js?v=1"; s.defer = true; document.head.append(s); })();
(() => { if (window.top !== window || document.querySelector('script[src^="/nbn-zerkalo/sf-shurik-chat.js"]')) return; const s = document.createElement("script"); s.src = "/nbn-zerkalo/sf-shurik-chat.js?v=6"; s.defer = true; document.head.append(s); })();
(() => { if (window.top !== window || document.querySelector('script[src^="/nbn-zerkalo/sf-share.js"]')) return; const s = document.createElement("script"); s.src = "/nbn-zerkalo/sf-share.js?v=3"; s.defer = true; document.head.append(s); })();

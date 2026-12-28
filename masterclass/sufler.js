// Шурик-суфлёр для экрана мастера (/nbn-zerkalo/masterclass/?role=m), задумка Жоры 22.12.2026.
// Слушает речь мастера (ту же, что идёт в субтитры), в своей панели (по умолчанию правая нижняя) показывает
// подсказки и материалы: заготовки мастера, картинки и страницы нашего сайта, картинки и справки из Википедии.
// Материал перетаскивается (или кнопкой ⬆) на главный экран — панель «Демонстрация» (левая верхняя).
// Зрители видят главный экран как видео: на время показа материала мастер отправляет им холст (материал + камера в углу),
// поэтому файлы мастера никуда не загружаются. Подсказки текстом — /api/mc-sufler (свой дневной предел).
(function () {
  "use strict";
  if (!/(?:^|[?&])role=m(?:&|$)/.test(location.search)) return;
  const L = {
    ru: { name: "🤖 Шурик-суфлёр", listen: "🎧 Слушаю", mute: "🔇 Не слушаю", own: "📁 Мои заготовки", add: "＋ Добавить файлы", srcOwn: "мои", srcSite: "сайт", srcWeb: "интернет", srcHint: "подсказки", empty: "Говорите — Шурик слушает и подберёт материалы. Перетащите карточку на главный экран или нажмите ⬆.", hintWait: "Подсказки появятся по ходу речи.", toMain: "⬆ На главный экран", open: "🔗", off: "✕ Убрать с экрана", drop: "Отпустите — покажу зрителям", ownEmpty: "Загрузите картинки и видео к занятию. Подпись — слова, по которым Шурик их узнает.", rename: "Слова для Шурика (по ним он узнаёт материал):", del: "Убрать", fromOwn: "заготовка", fromSite: "наш сайт", fromWeb: "Википедия", noAi: "Подсказки ИР сейчас недоступны — материалы подбираю сам.", search: "Найти…", onScreen: "на экране" },
    en: { name: "🤖 Shurik prompter", listen: "🎧 Listening", mute: "🔇 Not listening", own: "📁 My materials", add: "＋ Add files", srcOwn: "mine", srcSite: "site", srcWeb: "web", srcHint: "hints", empty: "Speak — Shurik listens and picks materials. Drag a card onto the main screen or press ⬆.", hintWait: "Hints will appear as you speak.", toMain: "⬆ To main screen", open: "🔗", off: "✕ Remove from screen", drop: "Drop — I'll show it to viewers", ownEmpty: "Upload pictures and videos for the class. The caption is the words Shurik will recognise them by.", rename: "Words for Shurik (he recognises the material by them):", del: "Remove", fromOwn: "my material", fromSite: "our site", fromWeb: "Wikipedia", noAi: "AI hints are unavailable now — I pick materials myself.", search: "Find…", onScreen: "on screen" },
    uk: { name: "🤖 Шурик-суфлер", listen: "🎧 Слухаю", mute: "🔇 Не слухаю", own: "📁 Мої заготовки", add: "＋ Додати файли", srcOwn: "мої", srcSite: "сайт", srcWeb: "інтернет", srcHint: "підказки", empty: "Говоріть — Шурик слухає й добере матеріали. Перетягніть картку на головний екран або натисніть ⬆.", hintWait: "Підказки з'являться по ходу мови.", toMain: "⬆ На головний екран", open: "🔗", off: "✕ Прибрати з екрана", drop: "Відпустіть — покажу глядачам", ownEmpty: "Завантажте картинки й відео до заняття. Підпис — слова, за якими Шурик їх упізнає.", rename: "Слова для Шурика (за ними він упізнає матеріал):", del: "Прибрати", fromOwn: "заготовка", fromSite: "наш сайт", fromWeb: "Вікіпедія", noAi: "Підказки ІР зараз недоступні — матеріали добираю сам.", search: "Знайти…", onScreen: "на екрані" },
    lt: { name: "🤖 Šurikas sufleris", listen: "🎧 Klausau", mute: "🔇 Neklausau", own: "📁 Mano medžiaga", add: "＋ Pridėti failų", srcOwn: "mano", srcSite: "svetainė", srcWeb: "internetas", srcHint: "patarimai", empty: "Kalbėkite — Šurikas klauso ir parinks medžiagą. Nutempkite kortelę į pagrindinį ekraną arba spauskite ⬆.", hintWait: "Patarimai atsiras kalbant.", toMain: "⬆ Į pagrindinį ekraną", open: "🔗", off: "✕ Nuimti nuo ekrano", drop: "Paleiskite — parodysiu žiūrovams", ownEmpty: "Įkelkite paveikslėlių ir vaizdo įrašų užsiėmimui. Prierašas — žodžiai, pagal kuriuos Šurikas juos atpažins.", rename: "Žodžiai Šurikui (pagal juos jis atpažįsta medžiagą):", del: "Pašalinti", fromOwn: "mano", fromSite: "mūsų svetainė", fromWeb: "Vikipedija", noAi: "DI patarimai dabar nepasiekiami — medžiagą renku pats.", search: "Rasti…", onScreen: "ekrane" },
  };
  const FALLBACK = "/nbn-zerkalo/img/shurik-ava.webp";
  const WIKI = { ru: "ru", en: "en", uk: "uk", lt: "lt", pl: "pl", de: "de", fr: "fr", it: "it", es: "es", lv: "lv", et: "et", he: "he" };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const $ = (id) => document.getElementById(id);
  const ls = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };

  function init() {
    const A = window.__mcAPI; if (!A || init.done) return; init.done = true;
    const T = L[A.ME] || L.en, WL = WIKI[A.ME] || "en";
    window.__shName = T.name; A.P.render();
    const PAID = { ru: "🔒 Шурик-суфлёр — платная услуга Studio Factura: слушает занятие, подсказывает и подбирает материалы для показа. Доступ оформляется на сайте.", en: "🔒 Shurik prompter is a paid Studio Factura service: he listens to the class, gives hints and picks materials to show. Access is available on the site.", uk: "🔒 Шурик-суфлер — платна послуга Studio Factura: слухає заняття, підказує й добирає матеріали для показу. Доступ оформлюється на сайті.", lt: "🔒 Šurikas sufleris — mokama Studio Factura paslauga: klauso užsiėmimo, pataria ir parenka medžiagą rodymui. Prieigą galima įsigyti svetainėje." };
    const BUY = { ru: "💳 Оформить доступ: €49 в месяц или €15 за занятие", en: "💳 Get access: €49 a month or €15 per class", uk: "💳 Оформити доступ: €49 на місяць або €15 за заняття", lt: "💳 Įsigyti prieigą: €49 per mėnesį arba €15 už užsiėmimą" };
    fetch("/api/mc-sufler", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ping: 1 }) }).then((r) => r.json().catch(() => ({}))).catch(() => ({})).then((j) => {
      if (j && j.ok && (j.owner || j.paid)) build(); else $("cSh").innerHTML = `<p class="note" style="font-size:1rem;line-height:1.45">${esc(PAID[A.ME] || PAID.en)}</p><p><a class="btn sm" href="/nbn-zerkalo/dostup-ir/" target="_blank" rel="noopener">${esc(BUY[A.ME] || BUY.en)}</a></p>`;
    });
  }
  function build() {
    const A = window.__mcAPI, T = L[A.ME] || L.en, WL = WIKI[A.ME] || "en";

    // ---------- стили ----------
    const css = document.createElement("style");
    css.textContent = `
#cSh{gap:8px}
.shbar{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.shbar .chk{font-size:.85rem}
.shhint{background:#2a2412;border:1px solid #6b5420;border-radius:12px;padding:8px 12px;font:800 1.05rem/1.35 var(--f-b);color:#ffe4a8;min-height:2.2em}
.shhint.old{background:transparent;border-color:var(--line);color:var(--muted);font-weight:600;font-size:.9rem;min-height:0}
.shfeed{flex:1;min-height:120px;overflow:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:6px;align-content:start}
.shc{background:var(--panel2);border:1px solid var(--line);border-radius:12px;overflow:hidden;display:grid;grid-template-columns:104px 1fr auto;align-items:center;cursor:grab;min-width:0}
.shc.fresh{border-color:var(--gold);box-shadow:0 0 0 2px #eaa63b55}
.shc.on{border-color:var(--ok)}
.shc .im{aspect-ratio:4/3;background:#000 center/cover no-repeat;position:relative;align-self:stretch}
.shc .im video{width:100%;height:100%;object-fit:cover}
.shc .tx{padding:6px 8px;display:grid;gap:2px;min-width:0}
.shc .tt{font:800 .88rem/1.25 var(--f-d);overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.shc .src{font-size:.72rem;color:var(--muted)}
.shc .row{display:flex;flex-direction:column;gap:4px;padding:6px}
.shc .row button{padding:5px 9px;font-size:.85rem}
.shown{display:flex;flex-direction:column;gap:6px}
.shown summary{cursor:pointer;font:800 .9rem var(--f-d);color:var(--gold2)}
.shownl{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:6px;max-height:200px;overflow:auto}
#shOver{position:absolute;inset:0;background:#000;display:flex;align-items:center;justify-content:center;z-index:3}
#shOver img,#shOver video{max-width:100%;max-height:100%;object-fit:contain}
#shOver .cap{position:absolute;left:10px;right:10px;bottom:10px;background:#000a;color:#fff;border-radius:10px;padding:6px 10px;font:800 1rem var(--f-d);opacity:1}
#shOver .x{position:absolute;top:8px;right:8px;z-index:4}
#shPip{position:absolute;right:10px;bottom:10px;width:24%;aspect-ratio:16/9;border-radius:10px;overflow:hidden;border:2px solid #fff8;z-index:4;background:#000}
#shPip video{width:100%;height:100%;object-fit:cover}
#cDemo.shdrop .vbox{outline:3px dashed var(--gold);outline-offset:-6px}
#cDemo.shdrop .vbox::after{content:attr(data-drop);position:absolute;inset:auto 0 40% 0;text-align:center;font:800 1.2rem var(--f-d);color:var(--gold2);z-index:5;text-shadow:0 2px 8px #000}
`;
    document.head.appendChild(css);

    // ---------- панель ----------
    const box = $("cSh");
    const SRC = JSON.parse(ls.get("sf-mc-sh-src") || "null") || { own: true, site: true, web: true, hint: true };
    box.innerHTML = `<div class="shbar"><button class="btn sm" id="shOn"></button>
      <label class="chk"><input type="checkbox" data-s="own"> ${T.srcOwn}</label><label class="chk"><input type="checkbox" data-s="site"> ${T.srcSite}</label>
      <label class="chk"><input type="checkbox" data-s="web"> ${T.srcWeb}</label><label class="chk"><input type="checkbox" data-s="hint"> ${T.srcHint}</label>
      <input id="shQ" placeholder="${esc(T.search)}" style="flex:1;min-width:110px;padding:6px 10px"></div>
      <div class="shhint" id="shH">${esc(T.hintWait)}</div><div id="shHo"></div>
      <div class="shfeed" id="shF"><p class="note" id="shE">${esc(T.empty)}</p></div>
      <details class="shown" id="shOwn"><summary>${esc(T.own)} (<span id="shN">0</span>)</summary>
        <div class="shbar"><label class="btn sm dim" style="cursor:pointer">${esc(T.add)}<input type="file" id="shFile" accept="image/*,video/*" multiple hidden></label><span class="note">${esc(T.ownEmpty)}</span></div>
        <div class="shownl" id="shOL"></div></details>`;
    box.querySelectorAll("[data-s]").forEach((c) => { c.checked = !!SRC[c.dataset.s]; c.onchange = () => { SRC[c.dataset.s] = c.checked; ls.set("sf-mc-sh-src", JSON.stringify(SRC)); }; });
    let listening = ls.get("sf-mc-sh-on") !== "0";
    const paintOn = () => { $("shOn").textContent = listening ? T.listen : T.mute; $("shOn").classList.toggle("on", listening); };
    $("shOn").onclick = () => { listening = !listening; ls.set("sf-mc-sh-on", listening ? "1" : "0"); paintOn(); }; paintOn();

    // ---------- материалы ----------
    const MATS = new Map(); let nid = 0;
    const own = [];          // заготовки мастера
    const seen = new Set();  // что уже предлагали (по ключу)
    function mk(o) { o.id = "m" + (++nid); MATS.set(o.id, o); return o; }
    function cardHTML(m, small) {
      const bg = m.type === "img" || m.type === "page" ? (m.img ? `style="background-image:url('${esc(m.img)}')"` : "") : "";
      const inner = m.type === "video" ? `<video src="${esc(m.src)}" muted playsinline preload="metadata"></video>` : "";
      const srcName = m.from === "own" ? T.fromOwn : m.from === "site" ? T.fromSite : T.fromWeb;
      return `<div class="im" ${bg}>${inner}</div><div class="tx"><div class="tt">${esc(m.title)}</div>${small ? "" : `<div class="src">${esc(srcName)}</div>`}</div>
        <div class="row"><button class="btn sm" data-a="main" title="${esc(T.toMain)}">⬆</button>${m.href ? `<button class="btn sm dim" data-a="open">${T.open}</button>` : ""}${small ? `<button class="btn sm dim" data-a="ren">✏</button><button class="btn sm dim" data-a="del">✕</button>` : ""}</div>`;
    }
    function wire(el, m) {
      el.className = "shc"; el.draggable = true; el.dataset.id = m.id;
      el.addEventListener("dragstart", (e) => { e.dataTransfer.setData("text/sf-mat", m.id); e.dataTransfer.effectAllowed = "copy"; });
      el.addEventListener("click", (e) => {
        const a = e.target.closest("[data-a]"); if (!a) return; e.stopPropagation();
        if (a.dataset.a === "main") showMain(m);
        else if (a.dataset.a === "open") window.open(m.href, "_blank", "noopener");
        else if (a.dataset.a === "ren") { const v = prompt(T.rename, m.title); if (v && v.trim()) { m.title = v.trim().slice(0, 90); m.words = stems(m.title); el.querySelector(".tt").textContent = m.title; } }
        else if (a.dataset.a === "del") { const i = own.indexOf(m); if (i >= 0) own.splice(i, 1); el.remove(); $("shN").textContent = own.length; if (cur === m) hideMain(); }
      });
      return el;
    }
    function suggest(m) {
      const key = m.key || m.id; if (seen.has(key)) { const old = $("shF").querySelector(`[data-key="${CSS.escape(key)}"]`); if (old) { $("shF").prepend(old); old.classList.add("fresh"); setTimeout(() => old.classList.remove("fresh"), 4000); } return; }
      seen.add(key);
      const e = $("shE"); if (e) e.remove();
      const el = wire(document.createElement("div"), m); el.dataset.key = key; el.innerHTML = cardHTML(m); el.classList.add("fresh"); setTimeout(() => el.classList.remove("fresh"), 4000);
      $("shF").prepend(el); while ($("shF").children.length > 40) $("shF").lastChild.remove();
    }
    $("shFile").onchange = () => {
      for (const f of $("shFile").files) {
        const isV = /^video\//.test(f.type); if (!isV && !/^image\//.test(f.type)) continue;
        const url = URL.createObjectURL(f), title = f.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").slice(0, 90);
        const m = mk({ from: "own", type: isV ? "video" : "img", src: url, img: isV ? "" : url, title, key: "own:" + f.name + f.size });
        m.words = stems(title); own.push(m);
        const el = wire(document.createElement("div"), m); el.innerHTML = cardHTML(m, true); $("shOL").appendChild(el);
      }
      $("shN").textContent = own.length; $("shFile").value = ""; $("shOwn").open = true;
    };

    // ---------- указатель сайта и простое совпадение слов ----------
    let SITE = [];
    fetch("/nbn-zerkalo/masterclass/sufler-index.json", { cache: "force-cache" }).then((r) => r.json()).then((d) => { SITE = d.map((x) => ({ ...x, w: stems(x.t), wd: stems(x.d) })); }).catch(() => {});
    function stems(s) {
      const out = new Set();
      for (const w of String(s || "").toLowerCase().replace(/ё/g, "е").split(/[^a-zа-яіїєґąčęėįšųūž0-9]+/i)) { if (w.length >= 4) out.add(w.slice(0, Math.max(4, Math.min(6, w.length - 2)))); }
      return out;
    }
    const hit = (ws, set) => { let n = 0; for (const w of ws) if (set.has(w)) n++; return n; };
    function localMatch(text) {
      const ws = stems(text); if (!ws.size) return;
      if (SRC.own) own.forEach((m) => { if (hit(ws, m.words) >= 1) suggest(m); });
      if (SRC.site) {
        const sc = SITE.map((x) => [x, hit(ws, x.w) * 2 + hit(ws, x.wd)]).filter((a) => a[1] >= 2).sort((a, b) => b[1] - a[1]).slice(0, 2);
        sc.forEach(([x]) => suggest(mk({ from: "site", type: "page", img: x.i || FALLBACK, src: x.i || FALLBACK, title: x.t, href: x.u, key: "site:" + x.u })));
      }
    }

    // ---------- Википедия: картинка и короткая справка ----------
    let wikiT = 0;
    async function wiki(q) {
      if (!q || !SRC.web) return;
      try {
        const u = `https://${WL}.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrsearch=${encodeURIComponent(q)}&gsrlimit=3&prop=pageimages|extracts|info&inprop=url&piprop=thumbnail&pithumbsize=960&exintro=1&explaintext=1&exsentences=2`;
        const j = await fetch(u).then((r) => r.json());
        const pages = Object.values((j.query && j.query.pages) || {}).sort((a, b) => (a.index || 0) - (b.index || 0));
        pages.filter((p) => p.thumbnail).slice(0, 2).forEach((p) => suggest(mk({ from: "web", type: "img", img: p.thumbnail.source, src: p.thumbnail.source, title: p.title + (p.extract ? " — " + p.extract.slice(0, 120) : ""), href: p.fullurl, key: "wiki:" + p.pageid })));
      } catch {}
    }
    $("shQ").addEventListener("keydown", (e) => { if (e.key === "Enter") { const v = $("shQ").value.trim(); if (v) { localMatch(v); wiki(v); } } });

    // ---------- слушание и подсказки ИР ----------
    let buf = [], fresh = 0, aiT = 0, aiBusy = false, aiOff = false; const hints = [];
    function setHint(h) {
      if (!h) return; hints.push(h); if (hints.length > 6) hints.shift();
      $("shH").textContent = h; $("shHo").innerHTML = hints.slice(-3, -1).reverse().map((x) => `<div class="shhint old">${esc(x)}</div>`).join("");
    }
    async function askAI() {
      if (aiBusy || aiOff || (!SRC.hint && !SRC.own && !SRC.web)) return;
      aiBusy = true; aiT = Date.now(); fresh = 0;
      try {
        const r = await fetch("/api/mc-sufler", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ text: buf.join(" "), lang: A.ME, prev: hints.slice(-5), mats: own.map((m) => m.title), topic: A.title() }) });
        const j = await r.json().catch(() => ({}));
        if (!r.ok || !j.ok) { if (r.status === 401 || r.status === 402 || r.status === 403 || j.error === "limit" || j.error === "off") { aiOff = true; $("shH").textContent = j.text || T.noAi; } return; }
        if (SRC.hint && j.hint) setHint(j.hint);
        if (SRC.own) (j.mats || []).forEach((i) => own[i] && suggest(own[i]));
        if (j.q) { $("shQ").placeholder = j.q; wiki(j.q); }
      } catch {} finally { aiBusy = false; }
    }
    window.__mcHeard = (text) => {
      if (!listening) return;
      buf.push(text); while (buf.join(" ").length > 1400) buf.shift(); fresh += text.length;
      localMatch(text);
      if (aiOff && SRC.web && Date.now() - wikiT > 20000) { const w = String(text).split(/\s+/).filter((x) => x.length > 5).sort((a, b) => b.length - a.length).slice(0, 2).join(" "); if (w) { wikiT = Date.now(); wiki(w); } }
      if (fresh >= 60 && Date.now() - aiT > 12000) askAI();
    };
    setInterval(() => { if (listening && fresh >= 25 && Date.now() - aiT > 25000) askAI(); }, 5000);

    // ---------- главный экран ----------
    const demoBox = $("cDemo"), vbox = demoBox.querySelector(".vbox"), mVid = $("mVid");
    vbox.dataset.drop = T.drop;
    let cur = null, curEl = null;
    const cv = document.createElement("canvas"); cv.width = 1280; cv.height = 720; const cx = cv.getContext("2d");
    let ctrack = null;
    function canvasTrack() { if (!ctrack || ctrack.readyState === "ended") ctrack = cv.captureStream(15).getVideoTracks()[0]; return ctrack; }
    window.__mcBoard = () => new MediaStream([canvasTrack()]);
    function fit(src, w, h, W, H, x0 = 0, y0 = 0, cover = false) { const k = cover ? Math.max(W / w, H / h) : Math.min(W / w, H / h), dw = w * k, dh = h * k; cx.drawImage(src, x0 + (W - dw) / 2, y0 + (H - dh) / 2, dw, dh); }
    function compose(c, W, H) {
      c.fillStyle = "#000"; c.fillRect(0, 0, W, H);
      const raw = A.demo(), camOn = raw && raw.getVideoTracks()[0] !== ctrack && mVid.videoWidth;
      if (cur && curEl) {
        const w = curEl.videoWidth || curEl.naturalWidth, h = curEl.videoHeight || curEl.naturalHeight;
        if (w) { try { const k = Math.min(W / w, H / h), dw = w * k, dh = h * k; c.drawImage(curEl, (W - dw) / 2, (H - dh) / 2, dw, dh); } catch {} }
        if (cur.type === "page" || cur.from === "web") {
          const t = cur.title.split(" — ")[0]; c.font = `800 ${Math.round(H / 22)}px Rubik, sans-serif`; const tw = Math.min(W - 40, c.measureText(t).width + 40);
          c.fillStyle = "#000b"; c.fillRect(20, H - H / 11 - 20, tw, H / 11); c.fillStyle = "#fff"; c.fillText(t, 40, H - 20 - H / 34, W - 80);
        }
        if (camOn) { const pw = W * 0.24, ph = pw * 9 / 16, x = W - pw - 16, y = H - ph - 16; c.fillStyle = "#000"; c.fillRect(x - 2, y - 2, pw + 4, ph + 4); try { const k = Math.max(pw / mVid.videoWidth, ph / mVid.videoHeight), dw = mVid.videoWidth * k, dh = mVid.videoHeight * k; c.save(); c.beginPath(); c.rect(x, y, pw, ph); c.clip(); c.drawImage(mVid, x + (pw - dw) / 2, y + (ph - dh) / 2, dw, dh); c.restore(); } catch {} }
        return true;
      }
      return false;
    }
    setInterval(() => { if (cur) compose(cx, 1280, 720); }, 66);
    window.__mcDraw = (c, W, H) => (cur ? compose(c, W, H) : false);
    // всем зрителям — холст, пока показан материал; потом снова камера/экран
    setInterval(() => {
      const raw = A.demo(); if (!raw) return;
      const rawV = raw.getVideoTracks()[0], want = cur ? canvasTrack() : rawV;
      A.pcs().forEach((e) => { try { e.pc.getSenders().forEach((s) => { if (s.track && s.track.kind === "video" && s.track !== want && want) s.replaceTrack(want).catch(() => {}); }); } catch {} });
    }, 700);

    async function showMain(m) {
      cur = m; let o = $("shOver"); if (o) o.remove();
      o = document.createElement("div"); o.id = "shOver";
      let el;
      if (m.type === "video") { el = Object.assign(document.createElement("video"), { muted: true, loop: true, playsInline: true, autoplay: true }); el.src = m.src; el.play().catch(() => {}); }
      else { el = new Image(); if (m.from === "web") el.crossOrigin = "anonymous"; el.src = m.img || m.src; }
      curEl = el; o.appendChild(el);
      if (m.type === "page" || m.from === "web") { const c = document.createElement("div"); c.className = "cap"; c.textContent = m.title.split(" — ")[0]; o.appendChild(c); }
      const x = document.createElement("button"); x.className = "btn sm x"; x.textContent = T.off; x.onclick = hideMain; o.appendChild(x);
      vbox.appendChild(o);
      document.querySelectorAll(".shc.on").forEach((e) => e.classList.remove("on")); document.querySelectorAll(`.shc[data-id="${m.id}"]`).forEach((e) => e.classList.add("on"));
      if (!A.demo()) await A.startBoard();
    }
    function hideMain() { cur = null; curEl = null; const o = $("shOver"); if (o) o.remove(); document.querySelectorAll(".shc.on").forEach((e) => e.classList.remove("on")); }
    // перетаскивание на главный экран
    demoBox.addEventListener("dragover", (e) => { if ([...e.dataTransfer.types].includes("text/sf-mat")) { e.preventDefault(); demoBox.classList.add("shdrop"); } });
    demoBox.addEventListener("dragleave", (e) => { if (!demoBox.contains(e.relatedTarget)) demoBox.classList.remove("shdrop"); });
    demoBox.addEventListener("drop", (e) => { demoBox.classList.remove("shdrop"); const id = e.dataTransfer.getData("text/sf-mat"); const m = MATS.get(id); if (m) { e.preventDefault(); showMain(m); } });
    window.__mcSuggest = (text) => { localMatch(text); };
  }
  if (window.__mcAPI) init(); else window.addEventListener("mc-master", init);
})();

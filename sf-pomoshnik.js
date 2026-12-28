// Платный помощник Шурик внутри программы (логистика, бухгалтерия, памятники, рисование, сольфеджио). Ответы с /api/pomoshnik.
// Работает только со своим ключом Anthropic или оплаченным кодом (окно «Свой ключ» из sf-ownkey.js) — на наш счёт бесплатно ничего не уходит.
(() => {
  if (window.__sfPom || window.top !== window || document.documentElement.classList.contains("in-win")) return; window.__sfPom = 1;
  if (!window.SFKEY && !document.querySelector('script[src^="/nbn-zerkalo/sf-ownkey.js"]')) { const k = document.createElement("script"); k.src = "/nbn-zerkalo/sf-ownkey.js?v=3"; document.head.append(k); }
  const P = location.pathname;
  const role = /^\/logistika/.test(P) ? "logistika" : /^\/ratiocinia/.test(P) ? "buh" : /^\/pamyatnik/.test(P) ? "pamyatniki" : /^\/(risovanie|stili-risovaniya)/.test(P) ? "risovanie" : /^\/solfedzhio/.test(P) ? "solfedzhio" : /^\/(vehiculorum|arbitrium|collectio|gestus|talentus|currus|dronum|kulinaria|call|nuntius|3d-simulators|tour360|3d-iz-kartinki)(\/|$)/.test(P) ? "program" : "";
  if (!role) return;
  const TITLE = { logistika: "Помощник логиста", buh: "Помощник по бухгалтерии", pamyatniki: "Помощник по памятникам", risovanie: "Учитель рисования", solfedzhio: "Учитель сольфеджио", program: "Помощник по программе" }[role];
  const HELLO = { logistika: "Привет! Я Шурик. Помогу с заказами, этапами, документами и сообщениями клиентам и водителям.", buh: "Привет! Я Шурик. Помогу разобраться со счетами, суммами, НДС и напоминаниями клиентам. Данные программы я не вижу: напиши то, о чём спрашиваешь.", pamyatniki: "Здравствуйте! Я Шурик. Подскажу по форме, камню, надписям и срокам. Спрашивайте спокойно, без спешки.", risovanie: "Привет! Я Шурик. Научу рисовать по шагам: построение, пропорции, свет и тень. Расскажи, что хочешь нарисовать.", solfedzhio: "Привет! Я Шурик. Помогу с нотами, ритмом, интервалами и слухом. Расскажи, что учишь или на чём играешь.", program: "Привет! Я Шурик. Подскажу, как пользоваться этой программой и что делать дальше. Спрашивай." }[role];
  const KS = "sf-pom-" + role; let H = []; try { H = JSON.parse(sessionStorage.getItem(KS) || "[]") || []; } catch {}
  const save = () => { try { sessionStorage.setItem(KS, JSON.stringify(H.slice(-20))); } catch {} };
  const css = document.createElement("style");
  css.textContent = `.pmh-b{position:fixed;left:calc(14px + env(safe-area-inset-left,0px));bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:2147482980;display:flex;align-items:center;gap:8px;border:2px solid #f6cb5c;background:#15130f;color:#f6cb5c;border-radius:999px;padding:6px 14px 6px 6px;font:800 15px system-ui,sans-serif;cursor:pointer;box-shadow:0 6px 20px #0008}
.pmh-b img{width:38px;height:38px;border-radius:50%;object-fit:cover;background:#f6cb5c33}
.pmh{position:fixed;left:calc(14px + env(safe-area-inset-left,0px));bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:2147482981;width:min(380px,calc(100vw - 28px));height:min(560px,calc(100vh - 28px));display:flex;flex-direction:column;background:#15130f;color:#f2ece0;border:2px solid #f6cb5c;border-radius:18px;overflow:hidden;font:15px/1.45 system-ui,sans-serif;box-shadow:0 20px 60px #000c}
.pmh[hidden],.pmh-b[hidden]{display:none!important}
.pmh header{display:flex;align-items:center;gap:10px;padding:10px 12px;background:#221e17;border-bottom:1px solid #f6cb5c44}.pmh header img{width:40px;height:40px;border-radius:50%;object-fit:cover}
.pmh header b{flex:1;color:#f6cb5c}.pmh header small{display:block;color:#bfb4a0;font-weight:400;font-size:12px}
.pmh header button{border:0;background:#ffffff1a;color:#fff;border-radius:50%;width:34px;height:34px;font:800 16px system-ui;cursor:pointer}
.pmh .ms{flex:1;overflow:auto;padding:12px;display:flex;flex-direction:column;gap:8px}
.pmh .m{max-width:88%;padding:8px 12px;border-radius:14px;white-space:pre-wrap;word-break:break-word}.pmh .m.u{align-self:flex-end;background:#f6cb5c;color:#1a1406;border-bottom-right-radius:4px}.pmh .m.a{align-self:flex-start;background:#2a251c;border-bottom-left-radius:4px}.pmh .m.t{opacity:.7;font-style:italic}
.pmh .nt{margin:0;padding:6px 12px;font-size:12px;color:#a89f8e;border-top:1px solid #ffffff12}
.pmh form{display:flex;gap:6px;padding:10px;border-top:1px solid #ffffff1a}.pmh textarea{flex:1;min-width:0;resize:none;height:44px;max-height:120px;background:#0d0c0a;color:#f2ece0;border:1px solid #3a3426;border-radius:12px;padding:10px;font:15px system-ui}
.pmh form button{border:0;border-radius:12px;background:#f6cb5c;color:#1a1406;font:800 15px system-ui;padding:0 14px;cursor:pointer}.pmh form button:disabled{opacity:.5}
.pmh .pk{padding:6px 12px;border-top:1px solid #ffffff12;font-size:13px;color:#bfb4a0}.pmh .pk select{background:#0d0c0a;color:#f2ece0;border:1px solid #3a3426;border-radius:8px;padding:4px 8px;font:14px system-ui}
@media print{.pmh,.pmh-b{display:none}}`;
  document.head.append(css);
  const ava = "/nbn-zerkalo/img/shurik/front.webp";
  const btn = document.createElement("button"); btn.type = "button"; btn.className = "pmh-b"; btn.setAttribute("aria-label", "Открыть помощника"); btn.innerHTML = `<img src="${ava}" alt=""><span>🤝 Помощник</span>`;
  const box = document.createElement("section"); box.className = "pmh"; box.hidden = true; box.setAttribute("aria-label", TITLE);
  box.innerHTML = `<header><img src="${ava}" alt=""><b>Шурик<small>${TITLE} · Иной Разум (ИИ) · платная функция</small></b><button type="button" data-k aria-label="Свой ключ или код" title="Свой ключ или код доступа">🔑</button><button type="button" data-x aria-label="Закрыть">✕</button></header><div class="ms" aria-live="polite"></div><p class="nt">Шурик — Иной Разум (ИИ), он может ошибаться и не заменяет специалиста. Не пишите сюда пароли и номера карт.</p><div class="pk"><label>Отвечает: <select aria-label="Кто отвечает"><option value="claude">Шурик (Claude)</option><option value="deepseek">Дина (DeepSeek)</option><option value="qwen">Цянь (Qwen)</option><option value="gemini">Джемма (Gemini)</option><option value="gpt">Чатик (ChatGPT)</option></select></label></div><form><textarea placeholder="Напишите вопрос…" aria-label="Ваш вопрос" maxlength="1500"></textarea><button type="submit">➤</button></form>`;
  const sel = box.querySelector(".pk select"); try { sel.value = localStorage.getItem("sf-pom-model") || "claude"; } catch {}
  const ms = box.querySelector(".ms"), ta = box.querySelector("textarea"), sb = box.querySelector("form button");
  const esc = (t) => String(t).replace(/[&<>"]/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[m]);
  const add = (r, text, cls = "") => { const d = document.createElement("div"); d.className = "m " + (r === "user" ? "u" : "a") + (cls ? " " + cls : ""); d.innerHTML = esc(text); ms.append(d); ms.scrollTop = ms.scrollHeight; return d; };
  const draw = () => { ms.innerHTML = ""; add("assistant", HELLO); H.forEach((m) => add(m.role, m.content)); };
  let busy = false;
  async function send(q) {
    if (busy || !q.trim()) return; busy = true; sb.disabled = true;
    H.push({ role: "user", content: q.trim() }); save(); add("user", q.trim()); ta.value = "";
    const t = add("assistant", "Шурик думает…", "t"); let text = "", ok = false;
    try {
      const r = await fetch("/api/pomoshnik", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ role, model: sel.value, messages: H, ...(role === "program" ? { title: (document.querySelector("h1") || document).textContent && (document.querySelector("h1")?.textContent || document.title).trim().slice(0, 90), desc: (document.querySelector('meta[name=description]')?.content || "").slice(0, 220) } : {}) }) });
      const d = await r.json().catch(() => ({})); text = d.text || ""; ok = r.ok;
      if (!ok && !text) text = "Не получилось ответить. Попробуйте позже или напишите: support@studiofactura.com";
      if (ok && d.who && d.who !== "Шурик") { const b = box.querySelector("header b"); b.firstChild.textContent = d.who; const sm = b.querySelector("small"); sm.textContent = TITLE + " · Иной Разум (ИИ) · отвечает " + d.who + " (" + d.alt + ")"; const nt = box.querySelector(".nt"); nt.textContent = d.who + " — Иной Разум (ИИ), модель " + d.alt + ": ваши вопросы обрабатываются у разработчика этой модели. Может ошибаться, не заменяет специалиста. Не пишите пароли и номера карт."; }
      if (ok) { H.push({ role: "assistant", content: text }); save(); } else { H.pop(); save(); }
    } catch { text = "Нет связи. Проверьте интернет и попробуйте ещё раз."; H.pop(); save(); }
    t.classList.remove("t"); t.textContent = text; ms.scrollTop = ms.scrollHeight; busy = false; sb.disabled = false; ta.focus();
  }
  sel.onchange = () => { try { localStorage.setItem("sf-pom-model", sel.value); } catch {} };
  box.querySelector("form").onsubmit = (e) => { e.preventDefault(); send(ta.value); };
  ta.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(ta.value); } });
  btn.onclick = () => { box.hidden = false; btn.hidden = true; if (!ms.children.length) draw(); setTimeout(() => ta.focus(), 50); };
  box.querySelector("[data-x]").onclick = () => { box.hidden = true; btn.hidden = false; };
  box.querySelector("[data-k]").onclick = () => window.SFKEY && window.SFKEY.open("need-paid");
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !box.hidden) { box.hidden = true; btn.hidden = false; } });
  const start = () => { document.body.append(box, btn); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();

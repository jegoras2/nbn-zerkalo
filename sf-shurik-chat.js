// «Спроси Шурика» — чат с Шуриком (ИР) в правом нижнем углу каждой страницы. Ответы приходят с /api/shurik.
(() => {
  if (!window.SFKEY && !document.querySelector('script[src^="/nbn-zerkalo/sf-ownkey.js"]')) { const k = document.createElement("script"); k.src = "/nbn-zerkalo/sf-ownkey.js?v=2"; document.head.append(k); }
  if (window.__sfChat || window.top !== window || document.documentElement.classList.contains("in-win")) return; window.__sfChat = 1;
  const KS = "sf-shurik-chat";
  let H = []; try { H = JSON.parse(sessionStorage.getItem(KS) || "[]") || []; } catch {}
  const save = () => { try { sessionStorage.setItem(KS, JSON.stringify(H.slice(-20))); } catch {} };
  const css = document.createElement("style");
  css.textContent = `.shc-b{position:fixed;right:calc(14px + env(safe-area-inset-right,0px));bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:2147482990;display:flex;align-items:center;gap:8px;border:2px solid #f6cb5c;background:#1d1a14;color:#f6e7c1;border-radius:999px;padding:5px 14px 5px 5px;font:800 14px/1 system-ui,sans-serif;cursor:pointer;box-shadow:0 6px 20px #0006}
.shc-b img{width:38px;height:38px;border-radius:50%;object-fit:cover;background:#f6cb5c33}
.shc{position:fixed;right:calc(14px + env(safe-area-inset-right,0px));bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:2147482991;width:min(380px,calc(100vw - 28px));height:min(560px,calc(100vh - 28px));display:flex;flex-direction:column;background:#15130f;color:#f2ece0;border:2px solid #f6cb5c;border-radius:20px;box-shadow:0 20px 60px #000c;font:15px/1.45 system-ui,sans-serif;overflow:hidden}
.shc[hidden],.shc-b[hidden]{display:none!important}
.shc header{display:flex;align-items:center;gap:10px;padding:10px 12px;background:#221e17;border-bottom:1px solid #f6cb5c44}.shc header img{width:40px;height:40px;border-radius:50%;object-fit:cover}
.shc header b{flex:1;color:#f6cb5c}.shc header small{display:block;color:#bfb4a0;font-weight:400;font-size:12px}
.shc header button{border:0;background:#ffffff1a;color:#fff;border-radius:50%;width:34px;height:34px;font:800 16px system-ui;cursor:pointer}
.shc .ms{flex:1;overflow:auto;padding:12px;display:flex;flex-direction:column;gap:8px}
.shc .m{max-width:85%;padding:8px 12px;border-radius:14px;white-space:pre-wrap;word-break:break-word}.shc .m.u{align-self:flex-end;background:#f6cb5c;color:#1a1406;border-bottom-right-radius:4px}.shc .m.a{align-self:flex-start;background:#2a251d;border-bottom-left-radius:4px}
.shc .m.a a{color:#f6cb5c}.shc .m.t{opacity:.7;font-style:italic}
.shc .bn{display:block;width:100%;height:150px;object-fit:cover;object-position:50% 45%;border-radius:12px;flex:none}
.shc .nt{margin:0;padding:6px 12px;font-size:12px;color:#a89f8e;border-top:1px solid #ffffff12}
.shc form{display:flex;gap:6px;padding:10px;border-top:1px solid #ffffff1a}.shc textarea{flex:1;min-width:0;resize:none;height:44px;max-height:120px;background:#0d0c0a;color:#f2ece0;border:1px solid #3a3426;border-radius:12px;padding:10px;font:15px/1.35 system-ui,sans-serif}
.shc form button{border:0;border-radius:12px;background:#f6cb5c;color:#1a1406;font:800 15px system-ui;padding:0 14px;cursor:pointer}.shc form button:disabled{opacity:.5}
@media print{.shc,.shc-b{display:none}}`;
  document.head.append(css);
  const ava = /^\/nuntius/.test(location.pathname) ? "/nbn-zerkalo/img/shurik-ir/ava.webp" : "/nbn-zerkalo/img/shurik/front.webp", EN = (document.documentElement.getAttribute("lang") || "ru").slice(0, 2) === "en";
  const btn = document.createElement("button"); btn.type = "button"; btn.className = "shc-b"; btn.setAttribute("aria-label", "Спросить Шурика"); btn.innerHTML = `<img src="${ava}" alt="">${EN ? "💬 Ask Shurik" : "💬 Спросить Шурика"}`;
  const box = document.createElement("section"); box.className = "shc"; box.hidden = true; box.setAttribute("aria-label", "Чат с Шуриком");
  box.innerHTML = `<header><img src="${ava}" alt=""><b>${EN ? "Shurik<small>site helper · Other Mind</small>" : "Шурик<small>помощник сайта · Иной Разум</small>"}</b><button type="button" data-k aria-label="Свой ключ или семейный код" title="Свой ключ или семейный код">🔑</button><button type="button" data-x aria-label="Закрыть">✕</button></header><div class="ms" aria-live="polite"></div><p class="nt">${EN ? "Shurik is an Other Mind and can make mistakes. Please don't share phone numbers, addresses or passwords. Tricky question? support@studiofactura.com" : "Шурик — это Иной Разум, он может ошибаться. Не пишите сюда телефоны, адреса и пароли. Сложный вопрос — support@studiofactura.com"}</p><form><textarea placeholder="${EN ? "Ask anything about the site…" : "Спросите что угодно о сайте…"}" aria-label="Ваш вопрос" maxlength="1200"></textarea><button type="submit">➤</button></form>`;
  const ms = box.querySelector(".ms"), ta = box.querySelector("textarea"), sb = box.querySelector("form button");
  const esc = (t) => String(t).replace(/[&<>"]/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[m]);
  const link = (t) => esc(t).replace(/(https?:\/\/[^\s<]+|(?<![\w@.])\/[a-z0-9-]+\/(?:#[a-z0-9-]+)?|[\w.+-]+@studiofactura\.com)/gi, (u) => u.includes("@") ? `<a href="mailto:${u}">${u}</a>` : `<a href="${u}"${u.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${u}</a>`);
  const add = (role, text, cls = "") => { const d = document.createElement("div"); d.className = "m " + (role === "user" ? "u" : "a") + (cls ? " " + cls : ""); d.innerHTML = role === "user" ? esc(text) : link(text); ms.append(d); ms.scrollTop = ms.scrollHeight; return d; };
  const draw = () => { ms.innerHTML = '<img class="bn" src="/nbn-zerkalo/img/shurik/chertezh-2.webp" alt="">'; add("assistant", EN ? "Hi! I'm Shurik 🤖 I can help you find your way around the site: memory stones for pets, pictures in Arena, songs in Suno. Ask me anything!" : "Привет! Я Шурик 🤖 Помогу разобраться с сайтом: как положить камешек питомцу, посадить деревце памяти, сделать картинку в Arena или песню в Suno. Спрашивайте!"); H.forEach((m) => add(m.role, m.content)); };
  let busy = false;
  async function send(q) {
    if (busy || !q.trim()) return; busy = true; sb.disabled = true;
    H.push({ role: "user", content: q.trim() }); save(); add("user", q.trim()); ta.value = "";
    const t = add("assistant", EN ? "Shurik is thinking…" : "Шурик думает…", "t");
    let text = "";
    try {
      const r = await fetch("/api/shurik", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ messages: H, page: location.pathname }) });
      const d = await r.json().catch(() => ({})); text = d.text || "";
      if (!r.ok && !text) text = "Не получилось ответить 🙈 Попробуйте позже или напишите: support@studiofactura.com";
      const LM = /⟦ЗАЯВКА:\s*(\{[\s\S]*?\})\s*⟧/; const lm = text.match(LM);
      if (lm) { text = text.replace(LM, "").trim(); if (/^\/nuntius/.test(location.pathname)) { try { const o = JSON.parse(lm[1]); fetch("/api/nuntius-lead", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...o, page: location.pathname }) }).catch(() => {}); } catch {} } }
      if (r.ok) { H.push({ role: "assistant", content: text }); save(); } else { H.pop(); save(); }
    } catch { text = "Нет связи с Шуриком. Проверьте интернет и попробуйте ещё раз."; H.pop(); save(); }
    t.classList.remove("t"); t.innerHTML = link(text); ms.scrollTop = ms.scrollHeight; busy = false; sb.disabled = false; ta.focus();
  }
  box.querySelector("form").onsubmit = (e) => { e.preventDefault(); send(ta.value); };
  ta.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(ta.value); } });
  const openBox = () => { box.hidden = false; btn.hidden = true; if (!ms.children.length) draw(); setTimeout(() => ta.focus(), 50); };
  // Кнопку можно перетащить пальцем или мышкой — место запоминается; внизу страницы оставляем место, чтобы кнопка не закрывала последние карточки
  const KP = "sf-shurik-btn-pos"; let moved = false;
  const place = (x, y) => { const r = btn.getBoundingClientRect(), W = innerWidth, Hh = innerHeight; x = Math.max(4, Math.min(W - r.width - 4, x)); y = Math.max(4, Math.min(Hh - r.height - 4, y)); btn.style.left = x + "px"; btn.style.top = y + "px"; btn.style.right = "auto"; btn.style.bottom = "auto"; return [x / W, y / Hh]; };
  const restore = () => { try { const p = JSON.parse(localStorage.getItem(KP) || "null"); if (p) place(p[0] * innerWidth, p[1] * innerHeight); } catch {} };
  btn.style.touchAction = "none"; btn.title = EN ? "Tap to ask · drag to move" : "Нажмите, чтобы спросить · потяните, чтобы передвинуть";
  btn.addEventListener("pointerdown", (e) => { const r = btn.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top, x0 = e.clientX, y0 = e.clientY; moved = false; btn.setPointerCapture(e.pointerId);
    const mv = (ev) => { if (!moved && Math.hypot(ev.clientX - x0, ev.clientY - y0) < 8) return; moved = true; btn.style.cursor = "grabbing"; const p = place(ev.clientX - dx, ev.clientY - dy); try { localStorage.setItem(KP, JSON.stringify(p)); } catch {} };
    const upf = () => { btn.removeEventListener("pointermove", mv); btn.removeEventListener("pointerup", upf); btn.removeEventListener("pointercancel", upf); btn.style.cursor = ""; };
    btn.addEventListener("pointermove", mv); btn.addEventListener("pointerup", upf); btn.addEventListener("pointercancel", upf); });
  addEventListener("resize", restore);
  btn.onclick = (e) => { if (moved) { moved = false; e.preventDefault(); return; } openBox(); }; box.querySelector("[data-k]").onclick = () => window.SFKEY && window.SFKEY.open("settings"); box.querySelector("[data-x]").onclick = () => { box.hidden = true; btn.hidden = false; };
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !box.hidden) { box.hidden = true; btn.hidden = false; } });
  window.sfShurikChat = openBox;
  // ✕ на кнопке: спрятать Шурика на неделю (вернуть — в «Помощь» или через 7 дней)
  const hx = document.createElement("span"); hx.textContent = "✕"; hx.title = "Спрятать"; hx.setAttribute("role", "button"); hx.setAttribute("aria-label", "Спрятать кнопку Шурика");
  hx.style.cssText = "margin-left:6px;width:22px;height:22px;border-radius:50%;background:#ffffff22;display:inline-grid;place-items:center;font-size:12px";
  hx.addEventListener("pointerdown", (e) => e.stopPropagation(), true);
  hx.addEventListener("click", (e) => { e.stopPropagation(); e.preventDefault(); try { localStorage.setItem("shc-hide", String(Date.now() + 7 * 864e5)); } catch {} btn.remove(); });
  btn.append(hx);
  window.SF_SHOW_SHURIK = () => { try { localStorage.removeItem("shc-hide"); } catch {} if (!btn.isConnected) document.body.append(btn); };
  const hidden = () => { try { return +(localStorage.getItem("shc-hide") || 0) > Date.now(); } catch { return false; } };
  const start = () => { document.body.append(box); if (!hidden()) document.body.append(btn); restore(); const pad = parseFloat(getComputedStyle(document.body).paddingBottom) || 0; if (pad < 90) document.body.style.paddingBottom = "90px"; };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();

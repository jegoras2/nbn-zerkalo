// «Свой ключ»: 3 бесплатных ответа в день, дальше посетитель может подключить свой ключ Anthropic и сам оплачивать свои беседы.
// Ключ хранится ТОЛЬКО в браузере посетителя (localStorage) и отправляется с запросом к нашему /api/shurik и /api/nastavnik,
// которые передают его в Anthropic и нигде не сохраняют.
(() => {
  if (window.SFKEY) return;
  const K = "sf-own-key", KF = "sf-family-code", RX = /^sk-ant-[A-Za-z0-9_\-]{20,200}$/;
  const get = () => { try { const v = localStorage.getItem(K) || ""; return RX.test(v) ? v : ""; } catch { return ""; } };
  const set = (v) => { try { v ? localStorage.setItem(K, v) : localStorage.removeItem(K); } catch {} };
  const getF = () => { try { return (localStorage.getItem(KF) || "").trim().toUpperCase(); } catch { return ""; } };
  const setF = (v) => { try { v ? localStorage.setItem(KF, v.trim().toUpperCase()) : localStorage.removeItem(KF); } catch {} };
  const API = /^\/api\/(shurik|nastavnik|pomoshnik)(\?|$)/;
  const isTts = (u) => { try { return new URL(u, location.href).pathname === "/api/tts"; } catch { return false; } };
  const isApi = (u) => { try { return API.test(new URL(u, location.href).pathname); } catch { return false; } };

  // 1) ко всем запросам к Шурику и наставникам добавляем свой ключ, если он есть
  const of = window.fetch.bind(window);
  window.fetch = async (input, init = {}) => {
    const url = typeof input === "string" ? input : input && input.url;
    if (url && isTts(url)) { const f = getF(); if (f) { const h = new Headers(init.headers || (typeof input !== "string" && input.headers) || {}); h.set("x-sf-family", encodeURIComponent(f)); init = { ...init, headers: h }; } return of(input, init); }
    if (!url || !isApi(url)) return of(input, init);
    const k = get(), f = getF();
    if (k || f) { const h = new Headers(init.headers || (typeof input !== "string" && input.headers) || {}); if (k) h.set("x-user-key", k); if (f) h.set("x-sf-family", encodeURIComponent(f)); init = { ...init, headers: h }; }
    const r = await of(input, init);
    // 2) если бесплатные ответы кончились или ключ не подошёл — показываем окно «Подключить свой ключ»
    if (r.status === 402 || r.status === 401) { r.clone().json().then((d) => { if (d && /^(need-key|bad-key|no-credit|bad-family|need-paid)$/.test(d.error)) open(d.error); }).catch(() => {}); }
    return r;
  };

  // окно с пошаговой инструкцией
  let box = null;
  function open(reason) {
    if (!box) build();
    const t = box.querySelector("[data-why]");
    t.textContent = reason === "need-paid" ? "Помощник — платная функция. Подключите свой ключ: вы платите Anthropic только за свои вопросы, мы ничего не берём сверху. Или введите код доступа (раздел «Я из семьи» ниже)." : reason === "bad-family" ? "Семейный код не подошёл. Проверьте его или спросите у Жоры." : reason === "bad-key" ? "Этот ключ не подошёл. Проверьте, что скопировали его целиком (он начинается с sk-ant-), или создайте новый."
      : reason === "no-credit" ? "На вашем счёте Anthropic закончились деньги. Пополните баланс в разделе Billing — и беседа продолжится."
      : reason === "settings" ? "Каждый день у вас 3 бесплатных ответа. Чтобы беседовать без ограничений, подключите свой ключ — вы сами оплачиваете только свои беседы, напрямую в Anthropic." : "Бесплатные ответы на сегодня закончились (их 3 в день). Чтобы беседовать дальше без ограничений, подключите свой ключ — тогда вы сами оплачиваете только свои беседы, напрямую в Anthropic.";
    box.querySelector("input").value = get();
    box.querySelector("[data-del]").hidden = !get();
    box.querySelector("[data-famdel]").hidden = !getF(); box.querySelector("[data-fam]").value = "";
    box.hidden = false; setTimeout(() => box.querySelector("input").focus(), 50);
  }
  function build() {
    const css = document.createElement("style");
    css.textContent = `.sfk{position:fixed;inset:0;z-index:2147483000;background:#000a;display:grid;place-items:center;padding:16px}.sfk[hidden]{display:none}
.sfk>div{background:#15130f;color:#f2ece0;border:2px solid #f6cb5c;border-radius:20px;max-width:520px;width:100%;max-height:92vh;overflow:auto;padding:20px;font:16px/1.5 system-ui,sans-serif;box-shadow:0 20px 60px #000c}
.sfk h2{margin:0 0 8px;color:#f6cb5c;font:800 21px/1.25 system-ui,sans-serif}.sfk p{margin:0 0 10px}.sfk ol{margin:0 0 12px;padding-left:22px}.sfk li{margin:4px 0}
.sfk a{color:#f6cb5c;font-weight:800}.sfk input{width:100%;box-sizing:border-box;background:#0d0c0a;color:#f2ece0;border:1px solid #3a3426;border-radius:12px;padding:12px;font:15px monospace}
.sfk .r{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}.sfk button{border:0;border-radius:12px;padding:12px 16px;font:800 16px system-ui;cursor:pointer;background:#ffffff1a;color:#fff}
.sfk button[data-ok]{background:#f6cb5c;color:#1a1406;flex:1}.sfk small{color:#a89f8e;display:block;margin-top:10px;font-size:13px}`;
    document.head.append(css);
    box = document.createElement("div"); box.className = "sfk"; box.hidden = true; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true");
    box.innerHTML = `<div><h2>🔑 Подключите свой ключ</h2><p data-why></p>
<ol><li>Откройте <a href="https://console.anthropic.com/" target="_blank" rel="noopener">console.anthropic.com</a> и зарегистрируйтесь (это компания Anthropic, создатель Claude).</li>
<li>В разделе <b>Billing</b> пополните баланс на небольшую сумму и поставьте месячный лимит — больше него не спишут никогда.</li>
<li>В разделе <b>API Keys</b> нажмите <b>Create Key</b> и скопируйте ключ.</li>
<li>Вставьте его сюда и нажмите «Сохранить».</li></ol>
<input type="password" placeholder="sk-ant-…" autocomplete="off" spellcheck="false" aria-label="Ваш ключ Anthropic">
<div class="r"><button type="button" data-ok>Сохранить</button><button type="button" data-x>Позже</button><button type="button" data-del hidden>Удалить мой ключ</button></div>
<details style="margin-top:14px"><summary style="cursor:pointer;font-weight:800;color:#f6cb5c">👨‍👩‍👧 Я из семьи — у меня есть семейный код</summary><p style="margin:8px 0">Семья беседует через общий ключ Studio Factura, без ограничений. Введите код один раз — он запомнится на этом устройстве.</p><input data-fam type="password" placeholder="Семейный код" autocomplete="off" aria-label="Семейный код"><div class="r"><button type="button" data-famok style="background:#f6cb5c;color:#1a1406;flex:1">Сохранить код</button><button type="button" data-famdel hidden>Удалить код</button></div></details>
<small>Ключ хранится только в вашем браузере на этом устройстве. Studio Factura его не сохраняет и не видит ваш счёт: ключ передаётся только в Anthropic вместе с вашим вопросом. Удалить его можно в любой момент этой же кнопкой.</small></div>`;
    document.body.append(box);
    const inp = box.querySelector("input");
    box.querySelector("[data-ok]").onclick = () => { const v = inp.value.trim(); if (!RX.test(v)) { inp.style.borderColor = "#d9412b"; inp.placeholder = "Ключ должен начинаться с sk-ant-"; inp.value = ""; return; } set(v); box.hidden = true; toast("✓ Ключ сохранён — задайте вопрос ещё раз"); };
    box.querySelector("[data-x]").onclick = () => { box.hidden = true; };
    box.querySelector("[data-del]").onclick = () => { set(""); box.hidden = true; toast("Ключ удалён с этого устройства"); };
    const fi = box.querySelector("[data-fam]");
    box.querySelector("[data-famok]").onclick = () => { const v = fi.value.trim(); if (v.length < 3) { fi.style.borderColor = "#d9412b"; return; } setF(v); box.hidden = true; toast("✓ Семейный код сохранён — задайте вопрос ещё раз"); };
    box.querySelector("[data-famdel]").onclick = () => { setF(""); box.hidden = true; toast("Семейный код удалён с этого устройства"); };
    box.addEventListener("click", (e) => { if (e.target === box) box.hidden = true; });
  }
  function toast(t) { const d = document.createElement("div"); d.textContent = t; d.style.cssText = "position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:#f6cb5c;color:#1a1406;padding:10px 16px;border-radius:12px;font:800 15px system-ui;z-index:2147483001"; document.body.append(d); setTimeout(() => d.remove(), 3000); }
  window.SFKEY = { get, set, open, getF, setF };
})();

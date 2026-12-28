// «Шины и диски» — склад б/у шин, дисков и датчиков TPMS для магазина с несколькими точками.
// Одна страница: склад, карточка с фото на весь экран, резерв, перемещения, скупка, хранение, услуги, отчёт, справка.
(() => {
"use strict";
const R = window.SHINY_REF, I18N = window.SHINY_I18N, HELP = window.SHINY_HELP, CTRY = window.SHINY_COUNTRY;
const LS = (() => { try { const k = "__t"; localStorage.setItem(k, "1"); localStorage.removeItem(k); return localStorage; } catch { const m = {}; return { getItem: (k) => m[k] ?? null, setItem: (k, v) => { m[k] = String(v); }, removeItem: (k) => { delete m[k]; } }; } })();
const SS = (() => { try { return sessionStorage; } catch { return LS; } })();
const LOCALE = { ru: "ru-RU", lt: "lt-LT", pl: "pl-PL", en: "en-GB" };
const LANGS = [["ru", "Русский"], ["lt", "Lietuvių"], ["pl", "Polski"], ["en", "English"]];

const S = {
  lang: LS.getItem("shiny-lang"), code: LS.getItem("shiny-code") || "", point: Number(LS.getItem("shiny-point")) || 0,
  pin: SS.getItem("shiny-pin") || "", data: null, ver: 0, f: JSON.parse(LS.getItem("shiny-f") || "null") || { kind: "all", status: "open", point: 0 },
  q: "", busy: false, lastSync: 0,
};
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
function t(key, vars, lang = S.lang || "ru") {
  let s = (I18N[lang] && I18N[lang][key]) ?? I18N.en[key] ?? I18N.ru[key] ?? key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replace("{" + k + "}", v);
  return s;
}
const country = (c) => (S.lang === "ru" || !CTRY[c] ? c : CTRY[c][S.lang] || c);
const fmtDate = (ms, withTime) => ms ? new Date(ms).toLocaleString(LOCALE[S.lang] || "ru-RU", withTime ? { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" } : { day: "numeric", month: "short", year: "numeric" }) : "";
const money = (n) => (n == null || n === "" ? "—" : (Math.round(Number(n) * 100) / 100).toLocaleString(LOCALE[S.lang] || "ru-RU") + " €");
const num = (v) => { if (v == null || v === "") return null; const n = Number(String(v).replace(",", ".")); return Number.isFinite(n) ? n : null; };
const photoUrl = (id) => `/api/shiny/photo/${encodeURIComponent(id)}?k=${encodeURIComponent(S.code)}`;
const pointName = (id) => (S.data?.points || []).find((p) => p.id === Number(id))?.name || "—";
const isOwner = () => !!(S.data && S.data.owner);

function toast(msg, bad) {
  const el = $("#toast"); el.textContent = msg; el.className = "toast on" + (bad ? " bad" : "");
  clearTimeout(el._t); el._t = setTimeout(() => (el.className = "toast"), 2800);
}

// ---------- сеть ----------
async function api(path, { method = "GET", body, pin } = {}) {
  const h = { "content-type": "application/json" };
  if (S.code) h["x-shop"] = S.code;
  const p = pin ?? S.pin; if (p) h["x-pin"] = p;
  let r;
  try { r = await fetch("/api/shiny/" + path, { method, headers: h, body: body ? JSON.stringify(body) : undefined }); }
  catch { throw { code: "net", message: t("e_net") }; }
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw { code: j.error || "generic", message: ({ shop: t("e_shop"), pin: t("e_pin"), photo: t("e_photo"), name: t("e_name"), busy: t("busy") })[j.error] || j.message || t("e_generic") };
  return j;
}
const fail = (e) => toast(e?.message || t("e_generic"), true);

async function sync(force) {
  if (!S.code) return;
  try {
    const j = await api("items" + (force || !S.ver ? "" : `?ver=${S.ver}&o=${S.pin ? 1 : 0}`));
    S.lastSync = Date.now();
    if (j.same) { stamp(); return; }
    S.data = j; S.ver = j.ver;
    if (S.pin && !j.owner) { S.pin = ""; SS.removeItem("shiny-pin"); }
    if (!S.point && j.points.length === 1) setPoint(j.points[0].id);
    const v = view();
    if (!["add", "edit", "storage-add", "storage-edit", "invoice", "seller", "settings"].includes(v.name) && !$(".modal")) render();
    else renderHead();
  } catch (e) {
    if (e.code === "shop") { S.code = ""; LS.removeItem("shiny-code"); render(); }
    stamp(true);
  }
}
function stamp(bad) { const el = $("#sync"); if (el) el.textContent = bad ? "⚠" : "●", el.title = t("upd", { t: new Date(S.lastSync || Date.now()).toLocaleTimeString(LOCALE[S.lang]) }), el.className = bad ? "sync bad" : "sync"; }
setInterval(() => { if (document.visibilityState === "visible") sync(); }, 10000);
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") sync(); });

function setPoint(id) { S.point = Number(id) || 0; LS.setItem("shiny-point", S.point); }

// ---------- PIN владельца ----------
function askPin() {
  return new Promise((resolve) => {
    if (S.pin) return resolve(true);
    modal(`<h3>${esc(t("pinAsk"))}</h3><input id="pinIn" type="password" inputmode="numeric" autocomplete="off" maxlength="8" class="big">
      <div class="row"><button class="btn ghost" data-x>${esc(t("cancel"))}</button><button class="btn" id="pinOk">${esc(t("enter"))}</button></div>`, () => resolve(false));
    const go = async () => {
      const pin = $("#pinIn").value.trim();
      try { await api("pin", { method: "POST", body: { pin }, pin }); S.pin = pin; SS.setItem("shiny-pin", pin); closeModal(); S.ver = 0; await sync(true); resolve(true); }
      catch { toast(t("pinBad"), true); }
    };
    $("#pinOk").onclick = go; $("#pinIn").onkeydown = (e) => { if (e.key === "Enter") go(); };
    setTimeout(() => $("#pinIn")?.focus(), 50);
  });
}

// ---------- модальные окна ----------
function modal(html, onClose) {
  closeModal();
  const m = document.createElement("div"); m.className = "modal"; m._onClose = onClose;
  m.innerHTML = `<div class="sheet" role="dialog" aria-modal="true">${html}</div>`;
  m.addEventListener("click", (e) => { if (e.target === m || e.target.closest("[data-x]")) closeModal(true); });
  document.body.append(m); return m;
}
function closeModal(cancelled) { const m = $(".modal"); if (!m) return; if (cancelled && m._onClose) m._onClose(); m.remove(); }

// ---------- представление товара ----------
function sizeOf(it, lang) {
  if (it.kind === "tire") return [it.width && it.profile ? `${it.width}/${it.profile}` : it.width || "", it.rim ? `R${it.rim}` : "", [it.li, it.si].filter(Boolean).join("")].filter(Boolean).join(" ");
  if (it.kind === "wheel") return [it.wj ? `${it.wj}J×${it.rim || "?"}` : it.rim ? `R${it.rim}` : "", it.pcd, it.et != null ? `ET${it.et}` : "", it.dia ? `DIA${it.dia}` : ""].filter(Boolean).join(" ");
  return [it.stype ? t("st_" + it.stype, null, lang) : "", it.freq && it.freq !== "other" ? it.freq + " MHz" : ""].filter(Boolean).join(" · ");
}
const kindIcon = (k) => ({ tire: "🛞", wheel: "⚙️", sensor: "📡" })[k] || "•";
const seasonIcon = (s) => ({ summer: "☀️", winter: "❄️", all: "🌤" })[s] || "";
const totalQty = (it) => Object.values(it.stock || {}).reduce((a, b) => a + b, 0);
function statusOf(it) { return it.status === "sold" ? "sold" : it.move_to ? "moving" : it.status; }
function badge(it) {
  if (it.status === "sold") return `<span class="badge sold">${esc(t("soldAt", { p: pointName(it.sold_point) }))}</span>`;
  let b = "";
  if (it.status === "reserved") b += `<span class="badge res">${esc(t("reservedAt", { p: pointName(it.res_point) }))}${it.res_until ? " · " + esc(t("until", { d: fmtDate(it.res_until, true) })) : ""}</span>`;
  if (it.move_to) b += `<span class="badge mov">${esc(t("movingTo", { a: pointName(it.move_from), b: pointName(it.move_to) }))}</span>`;
  return b;
}
function dotText(d) {
  const m = /^(\d{2})(\d{2})$/.exec(String(d || "").trim()); if (!m) return d || "";
  return `${d} (${m[1]}/20${m[2]})`;
}

// ---------- поиск: и по машине для датчиков («VW Golf 2018») ----------
const normTxt = (s) => String(s || "").toLowerCase().replace(/ё/g, "е").replace(/š/g, "s").replace(/ë/g, "e");
function aliasTok(tok) { return R.makeAlias[tok] || tok; }
function fitsMatch(fits, toks) {
  const lines = String(fits || "").split(/\n|;/).map((l) => normTxt(l)).filter(Boolean);
  return lines.some((line) => toks.every((tok) => {
    if (/^(19|20)\d{2}$/.test(tok)) {
      const y = Number(tok); let ok = false, any = false;
      for (const m of line.matchAll(/((?:19|20)\d{2})\s*(?:[-–—]\s*((?:19|20)\d{2})|(\+|\.\.\.|…))?/g)) {
        any = true; const a = Number(m[1]), b = m[2] ? Number(m[2]) : m[3] ? 9999 : a; if (y >= a && y <= b) ok = true;
      }
      return ok || !any;
    }
    const a = aliasTok(tok); return line.includes(a) || line.includes(tok);
  }));
}
function hay(it) {
  const parts = [it.sku, it.brand, it.model, sizeOf(it), it.place, it.oem_make, it.note, it.defects, it.color, it.pcd, it.dot, it.fits, it.tpms_note,
    it.width && it.profile ? `${it.width}/${it.profile} ${it.width} ${it.profile}` : "", it.rim ? `r${it.rim} ${it.rim}` : "", it.wj ? `${it.wj}j` : ""];
  return normTxt(parts.filter(Boolean).join(" ")).replace(/[×x]/g, "x");
}
function matchItem(it, q) {
  const toks = normTxt(q).replace(/[×]/g, "x").split(/[\s,]+/).filter(Boolean);
  if (!toks.length) return true;
  const h = hay(it);
  // внутренний номер можно вводить и латиницей, и без нулей: «T-2», «д12», «000012»
  if (toks.length === 1 && /^[a-zа-я]?-?0*\d{1,7}$/.test(toks[0]) && Number(toks[0].replace(/\D/g, "")) === it.id) return true;
  if (toks.every((tok) => h.includes(tok) || h.includes(aliasTok(tok)))) return true;
  return !!(it.fits && fitsMatch(it.fits, toks));
}

// ---------- маршруты ----------
function view() { const [name, a] = (location.hash.slice(1) || "stock").split("/"); return { name, a }; }
function go(h) { if (location.hash === "#" + h) render(); else location.hash = h; }
addEventListener("hashchange", () => { closeModal(); render(); window.scrollTo(0, 0); });

function renderHead() {
  const h = $("#head");
  if (!S.lang || !S.code || !S.data) { h.innerHTML = ""; return; }
  h.innerHTML = `<div class="hrow"><img class="hlogo" src="/nbn-zerkalo/shiny/rimal-logo.png?v=6" alt=""><span class="ttl">${esc(S.data.name || t("app"))}<small>${esc(t("subtitle"))}${S.data.phone ? " · " + esc(S.data.phone) : ""}</small></span>
    <span id="sync" class="sync" title="">●</span><span class="sp"></span>
    ${isOwner() ? `<span class="own" title="${esc(t("unlock"))}">🔑</span>` : ""}
    <button class="chip" id="ptBtn">📍 ${esc(S.point ? pointName(S.point) : t("choosePoint"))}</button>
    <button class="chip" id="lgBtn">${(S.lang || "ru").toUpperCase()}</button></div>`;
  $("#ptBtn").onclick = pickPoint; $("#lgBtn").onclick = pickLang; stamp();
}
function renderNav() {
  const n = $("#nav"), v = view().name;
  if (!S.lang || !S.code || !S.data) { n.innerHTML = ""; n.hidden = true; return; }
  n.hidden = false;
  const tab = (h, ic, k, on) => `<a href="#${h}" class="${on ? "on" : ""}"><span>${ic}</span>${esc(t(k))}</a>`;
  n.innerHTML = tab("stock", "📦", "tabStock", ["stock", "item", "add", "edit"].includes(v)) + tab("storage", "🗄", "tabStorage", v.startsWith("storage"))
    + tab("services", "🔧", "tabServices", v === "services") + tab("more", "☰", "tabMore", ["more", "points", "report", "help", "settings", "invoices", "inv", "invoice", "seller"].includes(v));
}
function pickLang() {
  modal(`<h3>${esc(t("langTitle"))}</h3><div class="grid2">${LANGS.map(([c, n]) => `<button class="btn ${c === S.lang ? "" : "ghost"} big" data-l="${c}">${n}</button>`).join("")}</div>`);
  $$("[data-l]").forEach((b) => (b.onclick = () => { S.lang = b.dataset.l; LS.setItem("shiny-lang", S.lang); document.documentElement.lang = S.lang; closeModal(); render(); }));
}
function pickPoint() {
  const pts = S.data?.points || [];
  modal(`<h3>${esc(t("myPoint"))}</h3>${pts.length ? `<div class="list">${pts.map((p) => `<button class="btn ${p.id === S.point ? "" : "ghost"} big left" data-p="${p.id}">📍 ${esc(p.name)}<small>${esc(p.address || "")}</small></button>`).join("")}</div>` : `<p class="muted">${esc(t("noPoints"))}</p>`}
    <div class="row"><button class="btn ghost" data-x>${esc(t("back"))}</button></div>`);
  $$("[data-p]").forEach((b) => (b.onclick = () => { setPoint(b.dataset.p); closeModal(); render(); }));
}

function render() {
  document.documentElement.lang = S.lang || "ru";
  document.title = t("app");
  const main = $("#main");
  if (!S.lang) { renderHead(); renderNav(); main.innerHTML = langScreen(); bindLang(); return; }
  if (!S.code) { renderHead(); renderNav(); main.innerHTML = loginScreen(); bindLogin(); return; }
  if (!S.data) { main.innerHTML = `<p class="center muted">…</p>`; sync(true); return; }
  renderHead(); renderNav();
  const v = view();
  const fn = { stock: viewStock, item: viewItem, add: viewForm, edit: viewForm, storage: viewStorage, "storage-add": viewStorageForm, "storage-edit": viewStorageForm,
    services: viewServices, more: viewMore, points: viewPoints, report: viewReport, help: viewHelp, settings: viewSettings,
    invoices: viewInvoices, invoice: viewInvoiceForm, inv: viewInvoice, seller: viewSeller }[v.name] || viewStock;
  fn(main, v.a);
}

// ---------- первый запуск ----------
function langScreen() {
  return `<div class="hero"><img class="xlogo" src="/nbn-zerkalo/shiny/rimal-logo.png?v=6" alt="RIMAL"><h1 class="brand">RIMAL</h1><p class="muted">Padangos · Ratlankiai · Шины · Диски · Opony · Felgi · Tyres · Wheels</p>
    <div class="grid2">${LANGS.map(([c, n]) => `<button class="btn big" data-l="${c}">${n}</button>`).join("")}</div></div>`;
}
function bindLang() { $$("[data-l]").forEach((b) => (b.onclick = () => { S.lang = b.dataset.l; LS.setItem("shiny-lang", S.lang); render(); })); }
function loginScreen() {
  return `<div class="hero"><img class="xlogo" src="/nbn-zerkalo/shiny/rimal-logo.png?v=6" alt="RIMAL"><h1 class="brand">RIMAL</h1><p class="muted">${esc(t("subtitle"))}</p><p class="muted">${esc(t("welcome"))}</p>
    <section class="card"><h3>${esc(t("haveCode"))}</h3><input id="lgCode" class="big code" placeholder="ABCD-EFGH" autocapitalize="characters" autocomplete="off">
      <button class="btn big" id="lgGo">${esc(t("enter"))}</button></section>
    <section class="card"><h3>${esc(t("createShop"))}</h3>
      <label>${esc(t("shopName"))}<input id="nsName" class="big"></label>
      <label>${esc(t("shopPhone"))}<input id="nsPhone" class="big" type="tel" placeholder="+370 665 60665"></label>
      <label>${esc(t("ownerPin"))}<input id="nsPin" class="big" type="password" inputmode="numeric" maxlength="8"></label>
      <p class="muted small">${esc(t("ownerPinHint"))}</p><button class="btn big ghost" id="nsGo">${esc(t("create"))}</button></section>
    <button class="chip" id="lgBtn2">🌐 ${(S.lang).toUpperCase()}</button></div>`;
}
function bindLogin() {
  $("#lgBtn2").onclick = pickLang;
  $("#lgGo").onclick = async () => {
    const c = $("#lgCode").value.trim().toUpperCase().replace(/\s+/g, ""); if (!c) return;
    S.code = c; try { await sync(true); if (!S.data) throw { message: t("e_shop") }; LS.setItem("shiny-code", c); render(); } catch (e) { S.code = ""; fail(e); }
  };
  $("#nsGo").onclick = async () => {
    const name = $("#nsName").value.trim(), pin = $("#nsPin").value.trim();
    try {
      const j = await api("shop", { method: "POST", body: { name, pin, phone: $("#nsPhone").value.trim() } });
      S.code = j.code; LS.setItem("shiny-code", j.code); S.pin = pin; SS.setItem("shiny-pin", pin);
      await sync(true);
      modal(`<h3>${esc(t("codeCreated"))}</h3><div class="bigcode">${esc(j.code)}</div><p class="muted">${esc(t("codeCreatedHint"))}</p>
        <div class="row"><button class="btn" data-x>OK</button></div>`);
      go("points");
    } catch (e) { fail(e); }
  };
}

// ---------- склад ----------
function viewStock(main) {
  const d = S.data, f = S.f;
  let items = d.items.filter((it) => {
    if (f.kind !== "all" && it.kind !== f.kind) return false;
    const st = statusOf(it);
    if (f.status === "open" && it.status === "sold") return false;
    if (["free", "reserved", "moving", "sold"].includes(f.status) && !(st === f.status || (f.status === "reserved" && it.status === "reserved"))) return false;
    if (f.point && !(it.stock[f.point] > 0 || it.move_to === f.point)) return false;
    if (f.width && it.width !== Number(f.width)) return false;
    if (f.profile && it.profile !== Number(f.profile)) return false;
    if (f.rim && it.rim !== Number(f.rim)) return false;
    if (f.season && it.season !== f.season) return false;
    if (f.wj && it.wj !== Number(f.wj)) return false;
    if (f.pcd && it.pcd !== f.pcd) return false;
    if (f.et && it.et !== Number(f.et)) return false;
    return matchItem(it, S.q);
  });
  const k = f.kind, opt = (arr, val, lab) => `<option value="">${esc(lab)}</option>` + arr.map((v) => `<option ${String(v) === String(val) ? "selected" : ""}>${v}</option>`).join("");
  const kinds = [["all", "all"], ["tire", "tires"], ["wheel", "wheels"], ["sensor", "sensors"]];
  const sts = [["open", "st_open"], ["free", "st_free"], ["reserved", "st_reserved"], ["moving", "st_moving"], ["sold", "st_sold"], ["all", "all"]];
  const nf = ["width", "profile", "rim", "season", "wj", "pcd", "et", "point"].filter((x) => f[x]).length + (f.status !== "open" ? 1 : 0);
  main.innerHTML = `
    <div class="searchbar"><input id="q" type="search" placeholder="${esc(t("search"))}" value="${esc(S.q)}" autocomplete="off">
      <button class="chip ${nf ? "on" : ""}" id="fBtn">⚙ ${esc(t("filters"))}${nf ? " " + nf : ""}</button></div>
    <div class="seg">${kinds.map(([v, l]) => `<button data-k="${v}" class="${f.kind === v ? "on" : ""}">${esc(t(l))}</button>`).join("")}</div>
    <div id="fbox" class="card fbox" ${S.fOpen ? "" : "hidden"}>
      <div class="grid3">
        ${k !== "wheel" && k !== "sensor" ? `<select data-f="width">${opt(R.widths, f.width, t("width"))}</select><select data-f="profile">${opt(R.profiles, f.profile, t("profile"))}</select>` : ""}
        ${k !== "sensor" ? `<select data-f="rim">${opt(k === "wheel" ? R.wheelRims : R.rims, f.rim, t("rim"))}</select>` : ""}
        ${k === "tire" || k === "all" ? `<select data-f="season"><option value="">${esc(t("season"))}</option>${["summer", "winter", "all"].map((s) => `<option value="${s}" ${f.season === s ? "selected" : ""}>${seasonIcon(s)} ${esc(t(s === "all" ? "allseason" : s))}</option>`).join("")}</select>` : ""}
        ${k === "wheel" ? `<select data-f="wj">${opt(R.wheelJ, f.wj, "J")}</select><select data-f="pcd">${opt(R.pcd, f.pcd, "PCD")}</select><select data-f="et">${opt(R.et, f.et, "ET")}</select>` : ""}
        <select data-f="point"><option value="">${esc(t("anyPoint"))}</option>${d.points.map((p) => `<option value="${p.id}" ${Number(f.point) === p.id ? "selected" : ""}>${esc(p.name)}</option>`).join("")}</select>
        <select data-f="status">${sts.map(([v, l]) => `<option value="${v}" ${f.status === v ? "selected" : ""}>${esc(t(l))}</option>`).join("")}</select>
      </div><button class="btn ghost small" id="fReset">${esc(t("reset"))}</button></div>
    <p class="muted small">${esc(t("found", { n: items.length }))}</p>
    <div class="items">${items.length ? items.map(card).join("") : `<p class="empty">${esc(d.items.length ? t("nothing") : t("emptyStock"))}</p>`}</div>
    <button class="fab" id="fab">📷 ${esc(t("add"))}</button>`;
  const saveF = () => LS.setItem("shiny-f", JSON.stringify(S.f));
  $("#q").oninput = (e) => { S.q = e.target.value; clearTimeout(S._qt); S._qt = setTimeout(() => { const pos = e.target.selectionStart; render(); const q = $("#q"); q.focus(); q.setSelectionRange(pos, pos); }, 250); };
  $("#fBtn").onclick = () => { S.fOpen = !S.fOpen; $("#fbox").hidden = !S.fOpen; };
  $$("[data-k]").forEach((b) => (b.onclick = () => { S.f.kind = b.dataset.k; saveF(); render(); }));
  $$("[data-f]").forEach((s) => (s.onchange = () => { S.f[s.dataset.f] = s.value; saveF(); render(); }));
  $("#fReset").onclick = () => { S.f = { kind: S.f.kind, status: "open", point: 0 }; saveF(); render(); };
  $$(".it").forEach((c) => (c.onclick = () => go("item/" + c.dataset.id)));
  $("#fab").onclick = addSheet;
}
function card(it) {
  const q = totalQty(it), ph = it.photos[0];
  const where = Object.entries(it.stock).filter(([, n]) => n > 0).map(([p, n]) => `${esc(pointName(p))}: ${n}`).join(" · ");
  const extra = it.kind === "tire" ? [seasonIcon(it.season), it.tread != null ? it.tread + " mm" : "", it.dot ? "DOT " + esc(it.dot) : "", it.studs ? "⚑" : ""].filter(Boolean).join(" · ")
    : it.kind === "wheel" ? [it.oem_make ? (it.oem_make === "replica" ? t("notOem") : "OEM " + it.oem_make) : "", it.material ? t("m_" + it.material) : "", it.tpms ? "TPMS" : ""].filter(Boolean).join(" · ")
    : [it.isnew ? t(it.isnew) : "", it.valve ? t("v_" + it.valve).split(" (")[0] : ""].filter(Boolean).join(" · ");
  return `<article class="it st-${statusOf(it)}" data-id="${it.id}">
    <div class="th">${ph ? `<img src="${photoUrl(ph)}" alt="" loading="lazy">` : `<span>${kindIcon(it.kind)}</span>`}</div>
    <div class="bd"><div class="sz">${esc(sizeOf(it) || t(it.kind))}</div>
      <div class="br">${esc([it.brand, it.model].filter(Boolean).join(" "))}${it.cond ? ` <span class="cond c-${it.cond}">${esc(t("c_" + it.cond))}</span>` : ""}</div>
      <div class="mt">${extra}</div>
      <div class="mt"><b class="pr">${money(it.price)}</b>${q ? ` · ${q} ${esc(t("pcs"))}` : ""}${it.setqty ? ` (${esc(t("setqty"))} ${it.setqty})` : ""}</div>
      ${where ? `<div class="mt small">📍 ${where}${it.place ? ` · 🗂 ${esc(it.place)}` : ""}</div>` : ""}
      ${badge(it)}<div class="sku">${esc(it.sku || "")}</div></div></article>`;
}
function addSheet() {
  modal(`<h3>${esc(t("add"))}</h3><p class="muted small">${esc(t("quickHint"))}</p>
    <div class="grid2">
      <button class="btn big tall" data-a="tire">🛞<br>${esc(t("tire"))}</button><button class="btn big tall" data-a="wheel">⚙️<br>${esc(t("wheel"))}</button>
      <button class="btn big tall" data-a="sensor">📡<br>${esc(t("sensor"))}</button><button class="btn big tall ghost" data-a="buy">💶<br>${esc(t("buyIn"))}<small>${esc(t("buyInHint"))}</small></button>
    </div><div class="row"><button class="btn ghost" data-x>${esc(t("cancel"))}</button></div>`);
  $$("[data-a]").forEach((b) => (b.onclick = async () => {
    const a = b.dataset.a;
    if (a === "buy") { modal(`<h3>💶 ${esc(t("buyIn"))}</h3><div class="grid3">${["tire", "wheel", "sensor"].map((k) => `<button class="btn big tall" data-b="${k}">${kindIcon(k)}<br>${esc(t(k))}</button>`).join("")}</div>`);
      $$("[data-b]").forEach((x) => (x.onclick = () => { closeModal(); S.pendingCam = true; go("add/" + x.dataset.b + "-buy"); })); return; }
    closeModal(); S.pendingCam = true; go("add/" + a);
  }));
}

// ---------- фото: сжатие и съёмка ----------
function compress(file, max = 1280) {
  return new Promise((res, rej) => {
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement("canvas");
      c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
      let q = 0.82, d = c.toDataURL("image/jpeg", q);
      while (d.length > 900000 && q > 0.4) { q -= 0.12; d = c.toDataURL("image/jpeg", q); }
      res(d);
    };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error("img")); };
    img.src = url;
  });
}
function photoPicker(container, pending, existing, itemId) {
  const draw = () => {
    container.innerHTML = `<div class="phs">${existing.map((id) => `<div class="ph"><img src="${photoUrl(id)}" alt="">${itemId ? `<button type="button" class="x" data-del="${esc(id)}">×</button>` : ""}</div>`).join("")}
      ${pending.map((d, i) => `<div class="ph"><img src="${d}" alt=""><button type="button" class="x" data-rm="${i}">×</button></div>`).join("")}
      <label class="ph add cam">📷<span>${esc(existing.length + pending.length ? t("addPhoto") : t("photoMain"))}</span><input type="file" accept="image/*" capture="environment" hidden></label>
      <label class="ph add">🖼<span>+</span><input type="file" accept="image/*" multiple hidden></label></div>
      <p class="muted small">${esc([t("photoMain"), t("photoTread"), t("photoDot"), t("photoDefect")].join(" · "))}</p>`;
    $$("input[type=file]", container).forEach((inp) => (inp.onchange = async () => {
      for (const f of inp.files) { try { pending.push(await compress(f)); } catch { toast(t("e_photo"), true); } }
      draw();
    }));
    $$("[data-rm]", container).forEach((b) => (b.onclick = () => { pending.splice(Number(b.dataset.rm), 1); draw(); }));
    $$("[data-del]", container).forEach((b) => (b.onclick = async () => {
      if (!b.dataset.sure) { b.dataset.sure = "1"; b.textContent = "?"; return; }
      try { await api(`items/${itemId}/photos/${b.dataset.del}`, { method: "DELETE" }); existing.splice(existing.indexOf(b.dataset.del), 1); draw(); } catch (e) { fail(e); }
    }));
  };
  draw();
  return { openCam: () => $(".cam input", container)?.click() };
}

// ---------- форма товара (быстрое добавление и правка) ----------
function viewForm(main, arg) {
  const edit = view().name === "edit";
  const it = edit ? S.data.items.find((x) => x.id === Number(arg)) : null;
  if (edit && !it) return go("stock");
  const [kind0, mode] = edit ? [it.kind, ""] : String(arg || "tire").split("-");
  const kind = ["tire", "wheel", "sensor"].includes(kind0) ? kind0 : "tire", buy = mode === "buy";
  const last = JSON.parse(LS.getItem("shiny-last-" + kind) || "{}");
  const v = it ? { ...it } : { kind, isnew: kind === "sensor" ? "new" : "used", ...last, stock: {} };
  const pending = [], existing = it ? [...it.photos] : [];
  const sel = (name, arr, val, ph, fmt = (x) => x) => `<select name="${name}" class="big"><option value="">${esc(ph)}</option>${arr.map((x) => `<option value="${x}" ${String(x) === String(val ?? "") ? "selected" : ""}>${esc(fmt(x))}</option>`).join("")}<option value="__m">${esc(t("manual"))}</option></select>`;
  const segb = (name, opts, val) => `<div class="seg pick" data-name="${name}">${opts.map(([o, l]) => `<button type="button" data-v="${o}" class="${String(val ?? "") === String(o) ? "on" : ""}">${esc(l)}</button>`).join("")}<input type="hidden" name="${name}" value="${esc(val ?? "")}"></div>`;
  const inp = (name, label, val, type = "text", extra = "") => `<label>${esc(label)}<input name="${name}" type="${type}" value="${esc(val ?? "")}" ${extra}></label>`;
  const brands = kind === "tire" ? R.tireBrands : kind === "wheel" ? R.wheelBrands : R.sensorBrands;
  const pts = S.data.points;
  const stockRows = pts.map((p) => `<label class="rowl">📍 ${esc(p.name)}<input name="stock_${p.id}" type="number" inputmode="numeric" min="0" value="${esc(it ? it.stock[p.id] || "" : p.id === S.point ? (v.setqty || (kind === "sensor" ? 1 : 4)) : "")}"></label>`).join("");
  let fields = "";
  if (kind === "tire") fields = `
    <div class="grid3">${sel("width", R.widths, v.width, t("width"))}${sel("profile", R.profiles, v.profile, t("profile"))}${sel("rim", R.rims, v.rim, "R", (x) => "R" + x)}</div>
    ${segb("season", [["summer", "☀️ " + t("summer")], ["winter", "❄️ " + t("winter")], ["all", "🌤 " + t("allseason")]], v.season)}
    <div class="grid2"><label>${esc(t("tread"))}<div class="step"><button type="button" data-st="-0.5">−</button><input name="tread" type="number" step="0.5" inputmode="decimal" value="${esc(v.tread ?? "")}"><button type="button" data-st="0.5">+</button></div></label>
      ${inp("dot", t("dot"), v.dot, "text", 'inputmode="numeric" maxlength="4" placeholder="2321"')}</div>
    <p class="muted small" id="dotHint"></p>`;
  if (kind === "wheel") fields = `
    <div class="grid3">${sel("rim", R.wheelRims, v.rim, "R", (x) => "R" + x)}${sel("wj", R.wheelJ, v.wj, "J", (x) => x + "J")}${sel("pcd", R.pcd, v.pcd, "PCD")}</div>
    <div class="grid2">${sel("et", R.et, v.et, "ET", (x) => "ET" + x)}${sel("dia", R.dia, v.dia, "DIA")}</div>
    ${segb("material", [["alloy", t("m_alloy")], ["steel", t("m_steel")], ["forged", t("m_forged")]], v.material)}
    <label>${esc(t("oemMake"))}<select name="oem_make" class="big"><option value="">—</option><option value="replica" ${v.oem_make === "replica" ? "selected" : ""}>${esc(t("notOem"))}</option>${R.carMakes.map((mk) => `<option ${v.oem_make === mk ? "selected" : ""}>${mk}</option>`).join("")}</select></label>`;
  if (kind === "sensor") fields = `
    ${segb("stype", [["oem", t("st_oem")], ["universal", t("st_universal")]], v.stype)}
    ${segb("freq", [["433", "433 MHz"], ["315", "315 MHz"], ["other", "—"]], v.freq)}
    ${segb("valve", [["rubber", t("v_rubber")], ["metal", t("v_metal")]], v.valve)}
    <label>${esc(t("fits"))}<textarea name="fits" rows="3" placeholder="Volkswagen Golf 2013-2020">${esc(v.fits || "")}</textarea></label>
    <p class="muted small">${esc(t("fitsHint"))}</p><datalist id="mk">${R.carMakes.map((m) => `<option value="${m}">`).join("")}</datalist>
    <label>+ <input id="fitsAdd" list="mk" placeholder="Volkswagen Golf 2013-2020"></label>`;
  main.innerHTML = `<form id="frm" class="form" autocomplete="off">
    <div class="ftop"><button type="button" class="chip" id="fBack">← ${esc(t("back"))}</button><h2>${kindIcon(kind)} ${esc(t(kind))}${buy ? " · 💶 " + esc(t("buyIn")) : ""}${it ? ` <small>${esc(it.sku)}</small>` : ""}</h2></div>
    <div id="phBox"></div>
    ${fields}
    <label>${esc(t("brand"))}<input name="brand" list="brl" value="${esc(v.brand || "")}" class="big"></label>
    <datalist id="brl">${brands.map(([b, c]) => `<option value="${esc(b)}">${esc(country(c))}</option>`).join("")}</datalist>
    ${kind !== "sensor" ? segb("cond", [["excellent", t("c_excellent")], ["good", t("c_good")], ["fair", t("c_fair")], ["repair", t("c_repair")]], v.cond) : segb("isnew", [["new", t("new")], ["used", t("used")]], v.isnew)}
    ${kind !== "sensor" ? `<div class="lbl">${esc(t("setqty"))}</div>${segb("setqty", [["1", "1"], ["2", "2"], ["4", "4"]], v.setqty)}` : ""}
    <label>${esc(t("place"))}<input name="place" value="${esc(v.place || "")}" placeholder="A-3-2"></label>
    <label class="pricel">${esc(t("price"))}<input name="price" type="number" inputmode="decimal" step="0.01" value="${esc(v.price ?? "")}" class="big"></label>
    ${buy || (it && isOwner()) ? `<fieldset class="own"><legend>🔑 ${esc(t("ownerOnly"))}</legend>
      <label>${esc(t("buyPrice"))}<input name="buy_price" type="number" inputmode="decimal" step="0.01" value="${esc(v.buy_price ?? "")}"></label>
      <div class="grid2">${inp("buy_from", t("buyFrom"), v.buy_from)}${inp("buy_phone", t("buyPhone"), v.buy_phone, "tel")}</div>
      ${it && v.status === "sold" ? `<label>${esc(t("soldPrice"))}<input name="sold_price" type="number" inputmode="decimal" step="0.01" value="${esc(v.sold_price ?? "")}"></label>` : ""}</fieldset>` : ""}
    <div class="lbl">${esc(t("qtyAt"))}</div><div class="stockl">${stockRows || `<p class="muted small">${esc(t("noPoints"))}</p>`}</div>
    <details ${it ? "open" : ""}><summary>${esc(t("details"))}</summary>
      ${inp("model", t("model"), v.model)}
      ${kind === "tire" ? `<div class="grid2">${inp("li", t("li"), v.li, "text", 'inputmode="numeric" maxlength="7" placeholder="91"')}${sel("si", Object.keys(R.si), v.si, t("si"), (x) => `${x} (${R.si[x]} km/h)`)}</div>
        <label class="rowl"><input type="checkbox" name="studs" ${v.studs ? "checked" : ""}> ${esc(t("studs"))}</label>` : ""}
      ${kind === "wheel" ? `${inp("color", t("color"), v.color)}<div class="grid2"><label class="rowl"><input type="checkbox" name="tpms" ${v.tpms ? "checked" : ""}> ${esc(t("tpms"))}</label><label class="rowl"><input type="checkbox" name="caps" ${v.caps ? "checked" : ""}> ${esc(t("caps"))}</label></div>
        ${segb("freq", [["433", "433 MHz"], ["315", "315 MHz"], ["other", "—"]], v.freq)}${inp("tpms_note", t("tpmsNote"), v.tpms_note)}` : ""}
      ${kind !== "sensor" ? `<label>${esc(t("defects"))}<textarea name="defects" rows="2" placeholder="${esc(kind === "tire" ? t("defectsTire") : t("defectsWheel"))}">${esc(v.defects || "")}</textarea></label>` : ""}
      <label>${esc(t("note"))}<textarea name="note" rows="2">${esc(v.note || "")}</textarea></label>
    </details>
    <div class="savebar">${it ? `<button type="button" class="btn ghost" id="fDel">🗑 ${esc(t("del"))}</button>` : ""}<button class="btn big" id="fSave">💾 ${esc(t("save"))}</button></div>
  </form>`;
  const pk = photoPicker($("#phBox"), pending, existing, it?.id);
  if (S.pendingCam && !it) { S.pendingCam = false; pk.openCam(); }
  $("#fBack").onclick = () => history.back();
  // «вручную…» в списках
  $$("select", main).forEach((s) => (s.onchange = () => {
    if (s.value !== "__m") return;
    const val = prompt(t("manual")) ?? ""; const o = document.createElement("option"); o.value = o.textContent = val; o.selected = true; s.insertBefore(o, s.lastElementChild);
  }));
  $$(".pick", main).forEach((g) => $$("button", g).forEach((b) => (b.onclick = () => {
    const h = $("input", g), on = b.classList.contains("on");
    $$("button", g).forEach((x) => x.classList.remove("on")); if (!on) b.classList.add("on"); h.value = on ? "" : b.dataset.v;
    if (g.dataset.name === "setqty" && !on && S.point) { const sp = $(`[name=stock_${S.point}]`, main); if (sp && !it) sp.value = b.dataset.v; }
  })));
  $$("[data-st]", main).forEach((b) => (b.onclick = () => { const i = $("[name=tread]", main); i.value = Math.max(0, (num(i.value) ?? 6) + Number(b.dataset.st)); }));
  const dotI = $("[name=dot]", main);
  if (dotI) { const upd = () => { const m = /^(\d{2})(\d{2})$/.exec(dotI.value); $("#dotHint").textContent = m ? `→ ${Number(m[1])} / 20${m[2]}` : ""; }; dotI.oninput = upd; upd(); }
  const fa = $("#fitsAdd");
  if (fa) fa.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); const ta = $("[name=fits]", main); ta.value = (ta.value.trim() ? ta.value.trim() + "\n" : "") + fa.value.trim(); fa.value = ""; } };
  if ($("#fDel")) $("#fDel").onclick = async (e) => {
    const b = e.currentTarget; if (!b.dataset.sure) { b.dataset.sure = "1"; b.textContent = t("confirmDel"); return; }
    if (!(await askPin())) return;
    try { await api("items/" + it.id, { method: "DELETE" }); S.ver = 0; await sync(true); go("stock"); } catch (er) { fail(er); }
  };
  $("#frm").onsubmit = async (e) => {
    e.preventDefault(); if (S.busy) return;
    const fd = new FormData(e.target), body = { kind };
    for (const [k2, val] of fd.entries()) if (!k2.startsWith("stock_") && val !== "__m") body[k2] = val;
    for (const c of ["studs", "tpms", "caps"]) if ($(`[name=${c}]`, main)) body[c] = $(`[name=${c}]`, main).checked;
    body.stock = {}; for (const p of pts) { const q = num(fd.get("stock_" + p.id)); if (q) body.stock[p.id] = q; }
    if (buy && !S.pin && body.buy_price) { if (!(await askPin())) return; }
    if (buy) { body.buy_point = S.point || null; body.buy_at = Date.now(); }
    if (!S.pin) for (const k2 of ["buy_price", "buy_from", "buy_phone", "buy_point", "buy_at", "sold_price"]) delete body[k2];
    S.busy = true; const btn = $("#fSave"); btn.disabled = true; btn.textContent = t("saving");
    try {
      let id = it?.id;
      if (it) await api("items/" + id, { method: "PUT", body }); else id = (await api("items", { method: "POST", body })).id;
      for (let i = 0; i < pending.length; i++) { btn.textContent = `${t("saving")} 📷 ${i + 1}/${pending.length}`; await api(`items/${id}/photos`, { method: "POST", body: { data: pending[i] } }); }
      if (!it) LS.setItem("shiny-last-" + kind, JSON.stringify(Object.fromEntries(["width", "profile", "rim", "season", "setqty", "wj", "pcd", "et", "dia", "material", "stype", "freq", "valve"].filter((k2) => body[k2]).map((k2) => [k2, body[k2]]))));
      toast(t("saved")); S.ver = 0; await sync(true); go(it ? "item/" + id : "stock");
    } catch (er) { fail(er); btn.disabled = false; btn.textContent = "💾 " + t("save"); }
    S.busy = false;
  };
}

// ---------- карточка ----------
function viewItem(main, arg) {
  const it = S.data.items.find((x) => x.id === Number(arg));
  if (!it) return go("stock");
  const st = statusOf(it);
  const rows = [];
  const r = (k, v2) => { if (v2 != null && v2 !== "" && v2 !== false) rows.push(`<tr><th>${esc(t(k))}</th><td>${v2 === true ? "✓" : esc(v2)}</td></tr>`); };
  r("brand", [it.brand, it.model].filter(Boolean).join(" "));
  if (it.kind === "tire") { r("season", it.season ? seasonIcon(it.season) + " " + t(it.season === "all" ? "allseason" : it.season) : ""); r("tread", it.tread != null ? it.tread + " mm" : ""); r("dot", dotText(it.dot)); r("li", it.li ? `${it.li}${R.li[it.li] ? ` (${R.li[it.li]} kg)` : ""}` : ""); r("si", it.si ? `${it.si}${R.si[it.si] ? ` (${R.si[it.si]} km/h)` : ""}` : ""); r("studs", it.studs ? true : ""); }
  if (it.kind === "wheel") { r("oemMake", it.oem_make ? (it.oem_make === "replica" ? t("notOem") : it.oem_make) : ""); r("material", it.material ? t("m_" + it.material) : ""); r("color", it.color); r("tpms", it.tpms ? `${t("has")}${it.freq && it.freq !== "other" ? " · " + it.freq + " MHz" : ""}${it.tpms_note ? " · " + it.tpms_note : ""}` : ""); r("caps", it.caps ? true : ""); }
  if (it.kind === "sensor") { r("isnew", it.isnew ? t(it.isnew) : ""); r("stype", it.stype ? t("st_" + it.stype) : ""); r("freq", it.freq && it.freq !== "other" ? it.freq + " MHz" : ""); r("valve", it.valve ? t("v_" + it.valve) : ""); }
  r("place", it.place); r("cond", it.cond ? t("c_" + it.cond) : ""); r("setqty", it.setqty ? it.setqty + " " + t("pcs") : ""); r("defects", it.defects); r("note", it.note);
  const stockHtml = S.data.points.map((p) => `<li class="${it.stock[p.id] ? "" : "zero"}">📍 <b>${esc(p.name)}</b> — ${it.stock[p.id] || 0} ${esc(t("pcs"))}${p.address ? ` <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.address)}" target="_blank" rel="noopener">${esc(t("map"))}</a>` : ""}</li>`).join("");
  const own = isOwner() && (it.buy_price != null || it.buy_from) ? `<fieldset class="own"><legend>🔑 ${esc(t("ownerOnly"))}</legend>
    <p>${esc(t("buyPrice"))}: <b>${money(it.buy_price)}</b>${it.buy_from ? ` · ${esc(t("buyFrom"))}: ${esc(it.buy_from)}` : ""}${it.buy_phone ? ` · <a href="tel:${esc(it.buy_phone)}">${esc(it.buy_phone)}</a>` : ""}${it.buy_point ? ` · 📍 ${esc(pointName(it.buy_point))}` : ""}</p>
    ${it.buy_price != null ? `<p>${esc(t("profit"))}: <b>${money((it.status === "sold" ? it.sold_price ?? it.price : it.price) - it.buy_price)}</b>${it.status === "sold" ? ` (${esc(t("soldPrice"))} ${money(it.sold_price ?? it.price)})` : ""}</p>` : ""}</fieldset>` : "";
  const resInfo = it.status === "reserved" ? `<div class="resbox">${it.res_name ? `👤 ${esc(it.res_name)} ` : ""}${it.res_phone ? `<a href="tel:${esc(it.res_phone)}">📞 ${esc(it.res_phone)}</a>` : ""}${it.res_note ? `<br>${esc(it.res_note)}` : ""}${svcList(it.res_services)}</div>` : "";
  main.innerHTML = `<div class="ftop"><button class="chip" id="iBack">← ${esc(t("back"))}</button><span class="sku big">${esc(it.sku || "")}</span></div>
    <div class="gal">${it.photos.length ? it.photos.map((p, i) => `<img src="${photoUrl(p)}" data-i="${i}" alt="">`).join("") : `<div class="nophoto">${kindIcon(it.kind)}</div>`}</div>
    <h2 class="isz">${kindIcon(it.kind)} ${esc(sizeOf(it) || t(it.kind))}</h2>
    <div class="iprice">${money(it.price)}</div>
    ${badge(it)}${resInfo}
    <div class="acts">
      ${it.status === "free" ? `<button class="btn big res" id="aRes">${esc(t("reserve"))}</button>` : ""}
      ${it.status === "reserved" ? `<button class="btn big ghost" id="aRel">${esc(t("release"))}</button>` : ""}
      ${it.status !== "sold" ? `<button class="btn big ok" id="aSold">${esc(t("sold"))}</button>` : `<button class="btn big ghost" id="aUnsold">${esc(t("unsold"))}</button>`}
      ${it.move_to ? `<button class="btn big" id="aAcc">${esc(t("accept"))} ${esc(pointName(it.move_to))}</button><button class="btn ghost" id="aCanMv">${esc(t("cancelMove"))}</button>`
        : it.status !== "sold" && S.data.points.length > 1 ? `<button class="btn ghost" id="aMove">${esc(t("move"))}</button>` : ""}
      <button class="btn ghost" id="aShare">${esc(t("share"))}</button><button class="btn ghost" id="aShow">${esc(t("showClient"))}</button>
      <button class="btn ghost" id="aEdit">✏️ ${esc(t("edit"))}</button>
      ${it.status !== "free" || true ? `<button class="btn ghost" id="aInv">${esc(t("invoice"))}</button>` : ""}
    </div>
    <table class="spec">${rows.join("")}</table>
    ${it.fits ? `<h3>${esc(t("fits"))}</h3><pre class="fits">${esc(it.fits)}</pre>` : ""}
    <h3>${esc(t("stock"))}</h3><ul class="stockv">${stockHtml}</ul>
    ${own}
    <details id="mvD"><summary>${esc(t("moves"))}</summary><div id="mvList" class="muted small">…</div></details>`;
  $("#iBack").onclick = () => (history.length > 1 ? history.back() : go("stock"));
  $$(".gal img").forEach((im) => (im.onclick = () => zoom(it.photos, Number(im.dataset.i))));
  const act = async (path, body) => { try { await api(`items/${it.id}/${path}`, { method: "POST", body: body || {} }); S.ver = 0; await sync(true); } catch (e) { fail(e); } };
  if ($("#aRes")) $("#aRes").onclick = () => reserveDlg(it);
  if ($("#aRel")) $("#aRel").onclick = () => act("release");
  if ($("#aSold")) $("#aSold").onclick = () => soldDlg(it);
  if ($("#aUnsold")) $("#aUnsold").onclick = () => act("unsold");
  if ($("#aAcc")) $("#aAcc").onclick = () => act("accept");
  if ($("#aCanMv")) $("#aCanMv").onclick = () => act("cancel-move");
  if ($("#aMove")) $("#aMove").onclick = () => moveDlg(it);
  $("#aShare").onclick = () => shareDlg(it);
  $("#aShow").onclick = () => zoom(it.photos, 0, `${sizeOf(it)} · ${money(it.price)}`);
  $("#aEdit").onclick = () => go("edit/" + it.id);
  $("#aInv").onclick = () => go("invoice/" + it.id);
  $("#mvD").ontoggle = async () => {
    if (!$("#mvD").open) return;
    try { const j = await api(`items/${it.id}/moves`); $("#mvList").innerHTML = j.moves.length ? j.moves.map((m) => `<div>🚚 ${esc(pointName(m.from_point))} → ${esc(pointName(m.to_point))} · ${m.qty} ${esc(t("pcs"))} · ${esc(t("sent"))} ${esc(fmtDate(m.sent_at, true))}${m.recv_at > 0 ? ` · ${esc(t("received"))} ${esc(fmtDate(m.recv_at, true))}` : m.recv_at === -1 ? ` · ${esc(t("cancelled"))}` : ""}${m.note ? " · " + esc(m.note) : ""}</div>`).join("") : "—"; } catch (e) { fail(e); }
  };
}
function svcList(js) { let a = []; try { a = JSON.parse(js || "[]"); } catch {} return a.length ? `<div class="small">🔧 ${a.map(esc).join(", ")}</div>` : ""; }
function svcChecks(it) {
  const sv = (S.data.services || []).filter((s) => { let p = []; try { p = JSON.parse(s.points || "[]") || []; } catch {} return !p.length || !S.point || p.includes(S.point); });
  if (!sv.length) return "";
  const def = (s) => (it.kind === "sensor" || (it.kind === "wheel" && it.tpms)) && /TPMS/i.test(s.name) && /прописк|программ/i.test(s.name);
  return `<div class="lbl">${esc(t("addServices"))}</div><div class="svcs">${sv.map((s) => `<label class="rowl"><input type="checkbox" value="${esc(s.name)}" ${def(s) ? "checked" : ""}> ${esc(s.name)}${svcPrice(s) != null ? ` · ${money(svcPrice(s))}` : ""}</label>`).join("")}</div>`;
}
function svcPrice(s) { let pr = {}; try { pr = JSON.parse(s.prices || "{}") || {}; } catch {} return pr[S.point] ?? s.price ?? null; }
const pickedSvcs = () => $$(".svcs input:checked").map((x) => x.value);
function reserveDlg(it) {
  if (!S.point) return pickPoint();
  modal(`<h3>${esc(t("reserve"))}</h3><p class="muted">📍 ${esc(pointName(S.point))}</p>
    <label>${esc(t("client"))}<input id="rN" class="big"></label><label>${esc(t("phone"))}<input id="rP" type="tel" class="big"></label>
    <div class="lbl">${esc(t("forHow"))}</div><div class="seg" id="rH">${[["24", "d1"], ["48", "d2"], ["168", "d7"], ["720", "d30"]].map(([h, k], i) => `<button type="button" data-h="${h}" class="${i === 1 ? "on" : ""}">${esc(t(k))}</button>`).join("")}</div>
    <label>${esc(t("note"))}<input id="rC"></label>${svcChecks(it)}
    <div class="row"><button class="btn ghost" data-x>${esc(t("cancel"))}</button><button class="btn big res" id="rOk">🔒 ${esc(t("st_reserved"))}</button></div>`);
  let hours = 48; $$("#rH button").forEach((b) => (b.onclick = () => { $$("#rH button").forEach((x) => x.classList.remove("on")); b.classList.add("on"); hours = Number(b.dataset.h); }));
  $("#rOk").onclick = async () => {
    try { await api(`items/${it.id}/reserve`, { method: "POST", body: { point: S.point, name: $("#rN").value, phone: $("#rP").value, note: $("#rC").value, hours, services: pickedSvcs() } }); closeModal(); S.ver = 0; await sync(true); }
    catch (e) { fail(e); }
  };
}
function soldDlg(it) {
  modal(`<h3>${esc(t("sold"))}</h3><p class="muted">📍 ${esc(pointName(S.point || it.res_point))}</p>
    <label>${esc(t("soldPrice"))}<input id="sP" type="number" inputmode="decimal" step="0.01" class="big" value="${esc(it.price ?? "")}"></label>${svcChecks(it)}
    <div class="row"><button class="btn ghost" data-x>${esc(t("cancel"))}</button><button class="btn big ok" id="sOk">✅ ${esc(t("st_sold"))}</button></div>`);
  if (it.res_services) { let a = []; try { a = JSON.parse(it.res_services); } catch {} $$(".svcs input").forEach((x) => (x.checked = a.includes(x.value) || x.checked)); }
  $("#sOk").onclick = async () => {
    try { await api(`items/${it.id}/sold`, { method: "POST", body: { point: S.point || it.res_point, price: num($("#sP").value), services: pickedSvcs() } }); closeModal(); S.ver = 0; await sync(true); }
    catch (e) { fail(e); }
  };
}
function moveDlg(it) {
  const pts = S.data.points, from0 = Object.keys(it.stock).map(Number).find((p) => it.stock[p] > 0) || S.point;
  const ops = (sel) => pts.map((p) => `<option value="${p.id}" ${p.id === sel ? "selected" : ""}>${esc(p.name)} (${it.stock[p.id] || 0})</option>`).join("");
  modal(`<h3>${esc(t("move"))}</h3><div class="grid2"><label>${esc(t("from"))}<select id="mF" class="big">${ops(from0)}</select></label>
    <label>${esc(t("to"))}<select id="mT" class="big">${ops(pts.find((p) => p.id !== from0)?.id)}</select></label></div>
    <label>${esc(t("qty"))}<input id="mQ" type="number" inputmode="numeric" class="big" value="${it.stock[from0] || 1}"></label><label>${esc(t("note"))}<input id="mN"></label>
    <div class="row"><button class="btn ghost" data-x>${esc(t("cancel"))}</button><button class="btn big" id="mOk">🚚 ${esc(t("st_moving"))}</button></div>`);
  $("#mOk").onclick = async () => {
    try { await api(`items/${it.id}/move`, { method: "POST", body: { from: Number($("#mF").value), to: Number($("#mT").value), qty: num($("#mQ").value), note: $("#mN").value } }); closeModal(); S.ver = 0; await sync(true); }
    catch (e) { fail(e); }
  };
}

// ---------- поделиться с клиентом (Viber, WhatsApp, Messenger) ----------
function shareTextFor(it, lang) {
  const L = (k) => t(k, null, lang);
  const p = S.data.points.find((x) => it.stock[x.id] > 0) || S.data.points.find((x) => x.id === S.point);
  const lines = [`${kindIcon(it.kind)} ${L(it.kind)}: ${[it.brand, it.model].filter(Boolean).join(" ")}`.trim(), sizeOf(it, lang)];
  if (it.kind === "tire") { if (it.season) lines.push(`${L("season")}: ${L(it.season === "all" ? "allseason" : it.season)}`); if (it.tread != null) lines.push(`${L("tread")}: ${it.tread}`); if (it.dot) lines.push(`DOT: ${dotText(it.dot)}`); }
  if (it.kind === "wheel") { if (it.oem_make) lines.push(it.oem_make === "replica" ? L("notOem") : `${L("oemMake")}: ${it.oem_make}`); if (it.material) lines.push(L("m_" + it.material)); if (it.tpms) lines.push(`${L("tpms")}: ${L("has")}`); }
  if (it.kind === "sensor") { if (it.fits) lines.push(`${L("fits")}: ${it.fits.split("\n").join("; ")}`); }
  if (it.cond) lines.push(`${L("cond")}: ${L("c_" + it.cond)}`);
  if (it.setqty) lines.push(`${L("setqty")}: ${it.setqty} ${L("pcs")}`);
  if (it.defects) lines.push(`${L("defects")}: ${it.defects}`);
  lines.push(`${L("price").replace(", €", "")}: ${money(it.price)}`);
  if (p) lines.push(`📍 ${p.name}${p.address ? ", " + p.address : ""}${p.phone ? " · ☎ " + p.phone : ""}`);
  if (it.sku) lines.push(`№ ${it.sku}`);
  return [`${S.data.name || "RIMAL"} — ${L("subtitle")}${S.data.phone ? " · ☎ " + S.data.phone : ""}`, ""].concat(lines.filter(Boolean)).join("\n");
}
function shareDlg(it) {
  modal(`<h3>${esc(t("share"))}</h3><div class="lbl">${esc(t("shareLang"))}</div>
    <div class="seg" id="shL">${LANGS.map(([c]) => `<button type="button" data-l="${c}" class="${c === S.lang ? "on" : ""}">${c.toUpperCase()}</button>`).join("")}</div>
    <label>${esc(t("shareText"))}<textarea id="shT" rows="9">${esc(shareTextFor(it, S.lang))}</textarea></label>
    <div class="row"><button class="btn ghost" data-x>${esc(t("cancel"))}</button><button class="btn big" id="shGo">📤 ${esc(t("sendShare"))}</button></div>`);
  $$("#shL button").forEach((b) => (b.onclick = () => { $$("#shL button").forEach((x) => x.classList.remove("on")); b.classList.add("on"); $("#shT").value = shareTextFor(it, b.dataset.l); }));
  $("#shGo").onclick = async () => {
    const text = $("#shT").value;
    let dataUrl = "";
    if (it.photos[0]) { try { const b = await (await fetch(photoUrl(it.photos[0]))).blob(); dataUrl = await new Promise((r) => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(b); }); } catch {} }
    // 1) в приложении Android — системное меню «Поделиться» с фото
    if (window.ShinyAndroid && ShinyAndroid.share) { ShinyAndroid.share(text, dataUrl); closeModal(); return; }
    // 2) в браузере телефона — Web Share с файлом
    try {
      if (dataUrl && navigator.canShare) {
        const blob = await (await fetch(dataUrl)).blob(), file = new File([blob], (it.sku || "photo") + ".jpg", { type: "image/jpeg" });
        if (navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], text }); closeModal(); return; }
      }
      if (navigator.share) { await navigator.share({ text }); closeModal(); return; }
    } catch (e) { if (e && e.name === "AbortError") return; }
    // 3) запасной путь — копировать текст
    try { await navigator.clipboard.writeText(text); toast(t("copied")); } catch { $("#shT").select(); document.execCommand("copy"); toast(t("copied")); }
  };
}

// ---------- просмотр фото на весь экран, увеличение пальцами ----------
function zoom(photos, start = 0, caption) {
  if (!photos.length) return;
  let i = start;
  const z = document.createElement("div"); z.className = "zoom";
  z.innerHTML = `<div class="zstage"><img alt=""></div><button class="zx" aria-label="close">✕</button>
    ${photos.length > 1 ? `<button class="zp" aria-label="prev">‹</button><button class="zn" aria-label="next">›</button>` : ""}
    ${caption ? `<div class="zcap">${esc(caption)}</div>` : ""}<div class="zcnt"></div>`;
  document.body.append(z);
  const img = $("img", z), stage = $(".zstage", z);
  let sc = 1, tx = 0, ty = 0; const ptrs = new Map(); let base = null, lastTap = 0, swipeX = null;
  const apply = () => (img.style.transform = `translate(${tx}px,${ty}px) scale(${sc})`);
  const show = () => { img.src = photoUrl(photos[i]); sc = 1; tx = ty = 0; apply(); $(".zcnt", z).textContent = photos.length > 1 ? `${i + 1} / ${photos.length}` : ""; };
  const step = (d) => { i = (i + d + photos.length) % photos.length; show(); };
  stage.addEventListener("pointerdown", (e) => {
    stage.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; base = { d: Math.hypot(a.x - b.x, a.y - b.y), sc, tx, ty, cx: (a.x + b.x) / 2, cy: (a.y + b.y) / 2 }; }
    else { base = { x: e.clientX, y: e.clientY, tx, ty }; swipeX = e.clientX;
      const now = Date.now(); if (now - lastTap < 300) { sc = sc > 1 ? 1 : 2.5; if (sc === 1) tx = ty = 0; apply(); } lastTap = now; }
  });
  stage.addEventListener("pointermove", (e) => {
    if (!ptrs.has(e.pointerId)) return; ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (ptrs.size === 2 && base?.d) { const [a, b] = [...ptrs.values()], d = Math.hypot(a.x - b.x, a.y - b.y); sc = Math.min(6, Math.max(1, base.sc * d / base.d)); const cx = (a.x + b.x) / 2, cy = (a.y + b.y) / 2; tx = base.tx + (cx - base.cx); ty = base.ty + (cy - base.cy); apply(); }
    else if (ptrs.size === 1 && base && sc > 1) { tx = base.tx + e.clientX - base.x; ty = base.ty + e.clientY - base.y; apply(); }
  });
  const up = (e) => {
    ptrs.delete(e.pointerId);
    if (ptrs.size === 0 && sc === 1 && swipeX != null && photos.length > 1) { const dx = e.clientX - swipeX; if (Math.abs(dx) > 60) step(dx < 0 ? 1 : -1); }
    if (ptrs.size === 1) { const [a] = [...ptrs.values()]; base = { x: a.x, y: a.y, tx, ty }; }
    if (sc <= 1.02) { sc = 1; tx = ty = 0; apply(); }
    swipeX = ptrs.size ? swipeX : null;
  };
  stage.addEventListener("pointerup", up); stage.addEventListener("pointercancel", up);
  stage.addEventListener("wheel", (e) => { e.preventDefault(); sc = Math.min(6, Math.max(1, sc * (e.deltaY < 0 ? 1.15 : 0.87))); if (sc === 1) tx = ty = 0; apply(); }, { passive: false });
  $(".zx", z).onclick = () => z.remove();
  if ($(".zp", z)) { $(".zp", z).onclick = () => step(-1); $(".zn", z).onclick = () => step(1); }
  show();
}

// ---------- сезонное хранение ----------
function stState(s) {
  if (s.out_at) return "out"; const now = Date.now();
  if (s.until_at && s.until_at < now) return "over"; if (s.until_at && s.until_at - now < 14 * 86400000) return "due"; return "active";
}
function viewStorage(main) {
  const list = S.data.storage || [], f = S.stF || "open";
  const shown = list.filter((s) => { const st = stState(s); if (f === "open") return st !== "out"; return st === f; })
    .filter((s) => !S.sq || normTxt([s.client, s.phone, s.car, s.plate, s.size, s.place].join(" ")).includes(normTxt(S.sq)));
  const cnt = (k) => list.filter((s) => stState(s) === k).length;
  main.innerHTML = `<h2>🗄 ${esc(t("storage"))}</h2>
    <div class="searchbar"><input id="sq" type="search" value="${esc(S.sq || "")}" placeholder="${esc(t("client"))} · ${esc(t("carPlate"))} · ${esc(t("phone"))}"></div>
    <div class="seg">${[["open", "s_active"], ["due", "s_due"], ["over", "s_over"], ["out", "s_out"]].map(([k, l]) => `<button data-s="${k}" class="${f === k ? "on" : ""}">${esc(t(l))}${k === "due" && cnt("due") ? ` <b class="dot y">${cnt("due")}</b>` : ""}${k === "over" && cnt("over") ? ` <b class="dot r">${cnt("over")}</b>` : ""}</button>`).join("")}</div>
    <div class="items">${shown.length ? shown.map((s) => { const st = stState(s); return `<article class="it sto st-${st}" data-id="${s.id}">
      <div class="th">${s.photos[0] ? `<img src="${photoUrl(s.photos[0])}" alt="" loading="lazy">` : "<span>🗄</span>"}</div>
      <div class="bd"><div class="sz">${esc(s.client || "—")}${s.plate ? ` · <span class="plate">${esc(s.plate)}</span>` : ""}</div>
      <div class="br">${esc([s.car, s.what ? t("w_" + s.what) : "", s.size, s.qty ? s.qty + " " + t("pcs") : ""].filter(Boolean).join(" · "))}</div>
      <div class="mt">📍 ${esc(pointName(s.point))}${s.place ? " · " + esc(s.place) : ""}</div>
      <div class="mt">${esc(fmtDate(s.in_at))} → ${esc(fmtDate(s.until_at))} · ${s.price != null ? money(s.price) + " · " : ""}${s.paid ? "✅ " + esc(t("paid")) : "⏳ " + esc(t("notPaid"))}</div>
      <span class="badge ${st === "over" ? "res" : st === "due" ? "mov" : st === "out" ? "sold" : "ok"}">${esc(t("s_" + (st === "active" ? "active" : st)))}${s.out_at ? " " + esc(fmtDate(s.out_at)) : ""}</span></div></article>`; }).join("") : `<p class="empty">${esc(t("noStorage"))}</p>`}</div>
    <button class="fab" id="sfab">➕ ${esc(t("storageAdd"))}</button>`;
  $("#sq").oninput = (e) => { S.sq = e.target.value; clearTimeout(S._st); S._st = setTimeout(() => { render(); const q = $("#sq"); q.focus(); q.setSelectionRange(q.value.length, q.value.length); }, 250); };
  $$("[data-s]").forEach((b) => (b.onclick = () => { S.stF = b.dataset.s; render(); }));
  $$(".sto").forEach((c) => (c.onclick = () => go("storage-edit/" + c.dataset.id)));
  $("#sfab").onclick = () => { S.pendingCam = true; go("storage-add"); };
}
function viewStorageForm(main, arg) {
  const s = view().name === "storage-edit" ? (S.data.storage || []).find((x) => x.id === Number(arg)) : null;
  const d = (ms) => (ms ? new Date(ms - new Date(ms).getTimezoneOffset() * 60000).toISOString().slice(0, 10) : "");
  const now = Date.now(), v = s || { in_at: now, until_at: now + 183 * 86400000, point: S.point, what: "tires", qty: 4 };
  const pending = [], existing = s ? [...s.photos] : [];
  main.innerHTML = `<form id="sfrm" class="form" autocomplete="off">
    <div class="ftop"><button type="button" class="chip" id="sBack">← ${esc(t("back"))}</button><h2>🗄 ${esc(s ? t("storage") : t("storageAdd"))}</h2></div>
    <div class="grid2"><label>${esc(t("client"))}<input name="client" class="big" value="${esc(v.client || "")}"></label><label>${esc(t("phone"))}<input name="phone" type="tel" class="big" value="${esc(v.phone || "")}"></label></div>
    <div class="grid2"><label>${esc(t("car"))}<input name="car" list="mk2" value="${esc(v.car || "")}"></label><label>${esc(t("carPlate"))}<input name="plate" value="${esc(v.plate || "")}" autocapitalize="characters"></label></div>
    <datalist id="mk2">${R.carMakes.map((m) => `<option value="${m}">`).join("")}</datalist>
    <div class="lbl">${esc(t("what"))}</div><div class="seg pick" data-name="what">${["tires", "wheels", "rims"].map((w) => `<button type="button" data-v="${w}" class="${v.what === w ? "on" : ""}">${esc(t("w_" + w))}</button>`).join("")}<input type="hidden" name="what" value="${esc(v.what || "")}"></div>
    <div class="grid2"><label>${esc(t("size"))}<input name="size" value="${esc(v.size || "")}" placeholder="205/55 R16"></label><label>${esc(t("qty"))}<input name="qty" type="number" inputmode="numeric" value="${esc(v.qty ?? "")}"></label></div>
    <div id="sph"></div>
    <div class="grid2"><label>📍 ${esc(t("point"))}<select name="point" class="big">${S.data.points.map((p) => `<option value="${p.id}" ${p.id === Number(v.point) ? "selected" : ""}>${esc(p.name)}</option>`).join("")}</select></label>
      <label>${esc(t("place"))}<input name="place" value="${esc(v.place || "")}" placeholder="A-3"></label></div>
    <div class="grid2"><label>${esc(t("inDate"))}<input name="in_at" type="date" value="${d(v.in_at)}"></label><label>${esc(t("untilDate"))}<input name="until_at" type="date" value="${d(v.until_at)}"></label></div>
    <div class="grid2"><label>${esc(t("sum"))}<input name="price" type="number" inputmode="decimal" step="0.01" value="${esc(v.price ?? "")}"></label><label class="rowl"><input type="checkbox" name="paid" ${v.paid ? "checked" : ""}> ${esc(t("paid"))}</label></div>
    <label>${esc(t("note"))}<textarea name="note" rows="2">${esc(v.note || "")}</textarea></label>
    ${s && s.phone ? `<a class="btn ghost" href="tel:${esc(s.phone)}">${esc(t("call"))}</a>` : ""}
    <div class="savebar">${s ? (s.out_at ? `<span class="badge sold">${esc(t("given"))} ${esc(fmtDate(s.out_at))}</span>` : `<button type="button" class="btn ok" id="sOut">${esc(t("giveBack"))}</button>`) : ""}
      ${s ? `<button type="button" class="btn ghost" id="sDel">🗑</button>` : ""}<button class="btn big" id="sSave">💾 ${esc(t("save"))}</button></div></form>`;
  // фото хранения грузятся отдельно: адрес storage/<id>/photos
  const pk = photoPicker($("#sph"), pending, existing, null);
  if (S.pendingCam && !s) { S.pendingCam = false; pk.openCam(); }
  $("#sBack").onclick = () => history.back();
  $$(".pick", main).forEach((g) => $$("button", g).forEach((b) => (b.onclick = () => { $$("button", g).forEach((x) => x.classList.remove("on")); b.classList.add("on"); $("input", g).value = b.dataset.v; })));
  if ($("#sOut")) $("#sOut").onclick = async () => { try { await api("storage/" + s.id, { method: "PUT", body: { out_at: Date.now() } }); S.ver = 0; await sync(true); go("storage"); } catch (e) { fail(e); } };
  if ($("#sDel")) $("#sDel").onclick = async (e) => {
    const b = e.currentTarget; if (!b.dataset.sure) { b.dataset.sure = "1"; b.textContent = t("confirmDel"); return; }
    if (!(await askPin())) return; try { await api("storage/" + s.id, { method: "DELETE" }); S.ver = 0; await sync(true); go("storage"); } catch (er) { fail(er); }
  };
  $("#sfrm").onsubmit = async (e) => {
    e.preventDefault(); if (S.busy) return;
    const fd = new FormData(e.target), body = {};
    for (const [k, val] of fd.entries()) body[k] = val;
    body.paid = $("[name=paid]", main).checked;
    for (const k of ["in_at", "until_at"]) body[k] = body[k] ? new Date(body[k] + "T12:00:00").getTime() : null;
    S.busy = true; const btn = $("#sSave"); btn.disabled = true; btn.textContent = t("saving");
    try {
      let id = s?.id;
      if (s) await api("storage/" + id, { method: "PUT", body }); else id = (await api("storage", { method: "POST", body })).id;
      for (const p of pending) await api(`storage/${id}/photos`, { method: "POST", body: { data: p } });
      toast(t("saved")); S.ver = 0; await sync(true); go("storage");
    } catch (er) { fail(er); btn.disabled = false; btn.textContent = "💾 " + t("save"); }
    S.busy = false;
  };
}

// ---------- услуги ----------
function viewServices(main) {
  const sv = S.data.services || [], pts = S.data.points, own = isOwner();
  const pp = (s) => { try { return JSON.parse(s.points || "[]") || []; } catch { return []; } };
  const pr = (s) => { try { return JSON.parse(s.prices || "{}") || {}; } catch { return {}; } };
  main.innerHTML = `<h2>🔧 ${esc(t("services"))}</h2>
    <div class="items">${sv.map((s) => `<article class="card svc" data-id="${s.id}"><div class="row sb"><b>${esc(s.name)}</b><span class="pr">${s.price != null ? money(s.price) : `<span class="muted small">${esc(t("priceEmpty"))}</span>`}</span></div>
      <div class="small muted">📍 ${pp(s).length ? pp(s).map((p) => esc(pointName(p)) + (pr(s)[p] != null ? " " + money(pr(s)[p]) : "")).join(" · ") : esc(t("svcAllPoints"))}</div>
      ${s.note ? `<div class="small">${esc(s.note)}</div>` : ""}${own ? `<button class="btn ghost small" data-e="${s.id}">✏️ ${esc(t("edit"))}</button>` : ""}</article>`).join("")}</div>
    ${own ? `<button class="btn" id="svAdd">➕ ${esc(t("svcAdd"))}</button>` : `<button class="btn ghost" id="svUnlock">${esc(t("unlock"))}</button>`}
    <section class="card help"><h3>📡 ${esc(HELP[S.lang].tpmsT)}</h3><p>${HELP[S.lang].tpms}</p></section>`;
  const editDlg = (s) => {
    const ps = s ? pp(s) : [], prs = s ? pr(s) : {};
    modal(`<h3>${esc(s ? t("edit") : t("svcAdd"))}</h3><label>${esc(t("svcName"))}<input id="svN" class="big" value="${esc(s?.name || "")}"></label>
      <label>${esc(t("svcPrice"))}<input id="svP" type="number" inputmode="decimal" step="0.01" value="${esc(s?.price ?? "")}"></label>
      <div class="lbl">${esc(t("svcPoints"))} <span class="muted small">(${esc(t("svcAllPoints"))} — ${esc(t("all"))} ☐)</span></div>
      ${pts.map((p) => `<div class="grid2"><label class="rowl"><input type="checkbox" data-sp="${p.id}" ${ps.includes(p.id) ? "checked" : ""}> ${esc(p.name)}</label><input data-spp="${p.id}" type="number" inputmode="decimal" step="0.01" placeholder="${esc(t("svcPointPrice"))}" value="${esc(prs[p.id] ?? "")}"></div>`).join("")}
      <label>${esc(t("note"))}<input id="svC" value="${esc(s?.note || "")}"></label>
      <div class="row">${s ? `<button class="btn ghost" id="svDel">🗑</button>` : ""}<button class="btn ghost" data-x>${esc(t("cancel"))}</button><button class="btn" id="svOk">${esc(t("save"))}</button></div>`);
    $("#svOk").onclick = async () => {
      const points = $$("[data-sp]").filter((x) => x.checked).map((x) => Number(x.dataset.sp));
      const prices = {}; $$("[data-spp]").forEach((x) => { const n = num(x.value); if (n != null) prices[x.dataset.spp] = n; });
      const body = { name: $("#svN").value, price: num($("#svP").value), points, prices, note: $("#svC").value };
      try { await api("services" + (s ? "/" + s.id : ""), { method: s ? "PUT" : "POST", body }); closeModal(); S.ver = 0; await sync(true); } catch (e) { fail(e); }
    };
    if ($("#svDel")) $("#svDel").onclick = async () => { try { await api("services/" + s.id, { method: "DELETE" }); closeModal(); S.ver = 0; await sync(true); } catch (e) { fail(e); } };
  };
  $$("[data-e]").forEach((b) => (b.onclick = (e) => { e.stopPropagation(); editDlg(sv.find((x) => x.id === Number(b.dataset.e))); }));
  if ($("#svAdd")) $("#svAdd").onclick = () => editDlg(null);
  if ($("#svUnlock")) $("#svUnlock").onclick = async () => { if (await askPin()) render(); };
}

// ---------- ещё ----------
function viewMore(main) {
  const b = (h, ic, k) => `<a class="btn ghost big left" href="#${h}">${ic} ${esc(t(k))}</a>`;
  main.innerHTML = `<h2>☰ ${esc(t("tabMore"))}</h2><div class="list">${b("points", "📍", "points")}${b("invoices", "🧾", "invoices")}${b("seller", "🏢", "sellerReq")}${b("report", "📈", "report")}${b("help", "📖", "help")}${b("settings", "⚙", "settings")}${/StudioFacturaShiny/.test(navigator.userAgent) ? "" : `<a class="btn ghost big left" href="/nbn-zerkalo/shiny/app/">📲 ${esc(t("appLink"))}</a>`}</div>`;
}
function viewPoints(main) {
  const pts = S.data.points, own = isOwner();
  main.innerHTML = `<h2>📍 ${esc(t("points"))}</h2>
    <div class="items">${pts.length ? pts.map((p) => `<article class="card"><div class="row sb"><b>📍 ${esc(p.name)}</b>${own ? `<button class="btn ghost small" data-e="${p.id}">✏️</button>` : ""}</div>
      ${p.address ? `<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.address)}" target="_blank" rel="noopener">🗺 ${esc(p.address)}</a>` : ""}
      ${p.phone ? `<div><a href="tel:${esc(p.phone)}">☎ ${esc(p.phone)}</a></div>` : ""}</article>`).join("") : `<p class="empty">${esc(t("noPoints"))}</p>`}</div>
    ${own ? `<button class="btn big" id="pAdd">➕ ${esc(t("pointAdd"))}</button>` : `<button class="btn ghost" id="pUnlock">${esc(t("unlock"))}</button>`}`;
  const dlg = (p) => {
    modal(`<h3>${esc(p ? t("edit") : t("pointAdd"))}</h3><label>${esc(t("pointName"))}<input id="pN" class="big" value="${esc(p?.name || "")}"></label>
      <label>${esc(t("address"))}<input id="pA" value="${esc(p?.address || "")}"></label><label>${esc(t("phone"))}<input id="pP" type="tel" value="${esc(p?.phone || "")}"></label>
      <div class="row">${p ? `<button class="btn ghost" id="pDel">🗑</button>` : ""}<button class="btn ghost" data-x>${esc(t("cancel"))}</button><button class="btn" id="pOk">${esc(t("save"))}</button></div>`);
    $("#pOk").onclick = async () => {
      try { const j = await api("points" + (p ? "/" + p.id : ""), { method: p ? "PUT" : "POST", body: { name: $("#pN").value, address: $("#pA").value, phone: $("#pP").value, sort: p?.sort ?? pts.length } });
        if (!p && !S.point) setPoint(j.id); closeModal(); S.ver = 0; await sync(true); } catch (e) { fail(e); }
    };
    if ($("#pDel")) $("#pDel").onclick = async (e) => { const b = e.currentTarget; if (!b.dataset.sure) { b.dataset.sure = "1"; b.textContent = t("confirmDel"); return; } try { await api("points/" + p.id, { method: "DELETE" }); if (S.point === p.id) setPoint(0); closeModal(); S.ver = 0; await sync(true); } catch (er) { fail(er); } };
  };
  $$("[data-e]").forEach((b) => (b.onclick = () => dlg(pts.find((x) => x.id === Number(b.dataset.e)))));
  if ($("#pAdd")) $("#pAdd").onclick = () => dlg(null);
  if ($("#pUnlock")) $("#pUnlock").onclick = async () => { if (await askPin()) render(); };
}
async function viewReport(main) {
  if (!isOwner()) { main.innerHTML = `<h2>📈 ${esc(t("report"))}</h2><button class="btn big" id="rU">${esc(t("unlock"))}</button>`; $("#rU").onclick = async () => { if (await askPin()) render(); }; return; }
  const per = S.rp || "thisMonth", now = new Date();
  const range = { thisMonth: [new Date(now.getFullYear(), now.getMonth(), 1), null], lastMonth: [new Date(now.getFullYear(), now.getMonth() - 1, 1), new Date(now.getFullYear(), now.getMonth(), 1)],
    thisYear: [new Date(now.getFullYear(), 0, 1), null], allTime: [new Date(0), null] }[per];
  main.innerHTML = `<h2>📈 ${esc(t("report"))}</h2><div class="seg">${["thisMonth", "lastMonth", "thisYear", "allTime"].map((k) => `<button data-r="${k}" class="${k === per ? "on" : ""}">${esc(t(k))}</button>`).join("")}</div><div id="rep">…</div>`;
  $$("[data-r]").forEach((b) => (b.onclick = () => { S.rp = b.dataset.r; render(); }));
  try {
    const j = await api(`report?from=${range[0].getTime()}${range[1] ? "&to=" + range[1].getTime() : ""}`);
    $("#rep").innerHTML = `<div class="kpis"><div><small>${esc(t("sales"))}</small><b>${money(j.sales)}</b></div><div><small>${esc(t("cost"))}</small><b>${money(j.cost)}</b></div><div class="hl"><small>${esc(t("profit"))}</small><b>${money(j.profit)}</b></div></div>
      ${j.unknown ? `<p class="muted small">${esc(t("unknownCost", { n: j.unknown }))}</p>` : ""}
      <table class="spec">${j.rows.map((r) => `<tr><th>${esc(r.sku || "")}<br><small>${esc(fmtDate(r.sold_at))}</small></th><td>${esc(sizeOf(r))} ${esc(r.brand || "")}<br>${money(r.sold_price ?? r.price)}${r.buy_price != null ? ` − ${money(r.buy_price)} = <b>${money((r.sold_price ?? r.price ?? 0) - r.buy_price)}</b>` : ""}</td></tr>`).join("")}</table>`;
  } catch (e) { $("#rep").textContent = e.message; }
}
function viewHelp(main) {
  const H = HELP[S.lang] || HELP.ru;
  const brandList = (arr) => arr.map(([b, c]) => `<span class="tag">${esc(b)} <small>${esc(country(c))}</small></span>`).join("");
  main.innerHTML = `<h2>📖 ${esc(t("help"))}</h2>
    ${[["tireT", "tire"], ["dotT", "dot"], ["treadT", "tread"], ["wheelT", "wheel"], ["tpmsT", "tpms"]].map(([a, b]) => `<details class="card help" ${a === "tireT" ? "open" : ""}><summary>${esc(H[a])}</summary><p>${H[b]}</p></details>`).join("")}
    <details class="card help"><summary>${esc(H.liT)}</summary><div class="tbl">${Object.entries(R.li).map(([k, v]) => `<span><b>${k}</b> ${v}</span>`).join("")}</div></details>
    <details class="card help"><summary>${esc(H.siT)}</summary><div class="tbl">${Object.entries(R.si).map(([k, v]) => `<span><b>${k}</b> ${v}</span>`).join("")}</div></details>
    <details class="card help"><summary>${esc(H.brandsT)}: ${esc(t("tires"))}</summary><div class="tags">${brandList(R.tireBrands)}</div></details>
    <details class="card help"><summary>${esc(H.brandsT)}: ${esc(t("wheels"))}</summary><div class="tags">${brandList(R.wheelBrands)}</div></details>
    <details class="card help"><summary>${esc(H.brandsT)}: ${esc(t("sensors"))}</summary><div class="tags">${brandList(R.sensorBrands)}</div></details>
    <section class="card help about"><img src="/nbn-zerkalo/shiny/rimal-logo.png?v=6" alt="" style="height:90px;float:left;margin-right:10px"><p>${esc(t("aboutSnake"))}</p></section>
    <section class="card help"><h3>${esc(H.src)}</h3><ul>${HELP.sources.map(([n, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${esc(n)}</a></li>`).join("")}</ul></section>`;
}
function viewSettings(main) {
  const own = isOwner();
  main.innerHTML = `<h2>⚙ ${esc(t("settings"))}</h2>
    <section class="card"><div class="lbl">${esc(t("shop"))}</div><b>${esc(S.data.name)}</b>
      <div class="lbl">${esc(t("codeForStaff"))}</div><div class="bigcode">${esc(S.code)}</div><button class="btn ghost small" id="cpy">${esc(t("copy"))}</button></section>
    <section class="card"><div class="lbl">${esc(t("language"))}</div><div class="seg">${LANGS.map(([c, n]) => `<button data-l="${c}" class="${c === S.lang ? "on" : ""}">${n}</button>`).join("")}</div></section>
    <section class="card">${own ? `<label>${esc(t("shopName"))}<input id="stN" value="${esc(S.data.name)}"></label><label>${esc(t("shopPhone"))}<input id="stPh" type="tel" value="${esc(S.data.phone || "")}"></label><label>${esc(t("changePin"))}<input id="stP" type="password" inputmode="numeric" maxlength="8"></label>
      <button class="btn" id="stSave">${esc(t("save"))}</button> <button class="btn ghost" id="stLock">${esc(t("lock"))}</button>` : `<button class="btn" id="stUnlock">${esc(t("unlock"))}</button>`}</section>
    <button class="btn ghost" id="stOut">${esc(t("logout"))}</button>`;
  $("#cpy").onclick = async () => { try { await navigator.clipboard.writeText(S.code); toast(t("copied")); } catch {} };
  $$("[data-l]").forEach((b) => (b.onclick = () => { S.lang = b.dataset.l; LS.setItem("shiny-lang", S.lang); render(); }));
  if ($("#stUnlock")) $("#stUnlock").onclick = async () => { if (await askPin()) render(); };
  if ($("#stLock")) $("#stLock").onclick = async () => { S.pin = ""; SS.removeItem("shiny-pin"); S.ver = 0; await sync(true); render(); };
  if ($("#stSave")) $("#stSave").onclick = async () => {
    try { const np = $("#stP").value.trim(); await api("shop", { method: "PUT", body: { name: $("#stN").value, phone: $("#stPh").value, newPin: np || undefined } });
      if (np) { S.pin = np; SS.setItem("shiny-pin", np); } toast(t("saved")); S.ver = 0; await sync(true); } catch (e) { fail(e); }
  };
  $("#stOut").onclick = (e) => { const b = e.currentTarget; if (!b.dataset.sure) { b.dataset.sure = "1"; b.textContent = t("confirmDel").split("?")[0] + "?"; return; }
    S.code = ""; S.data = null; S.ver = 0; S.pin = ""; LS.removeItem("shiny-code"); SS.removeItem("shiny-pin"); go("stock"); render(); };
}


// ---------- фактуры ----------
const r2 = (x) => Math.round(x * 100) / 100;
const isApp = () => !!(window.ShinyAndroid && ShinyAndroid.share);
function blobDownload(blob, name) { const u = URL.createObjectURL(blob), a = document.createElement("a"); a.href = u; a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); }
function b64ToBlob(b64, mime) { const bin = atob(b64), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return new Blob([u], { type: mime }); }
async function invoicePdf(inv) {
  if (!window.ShinyInvoice || !window.jspdf) { toast(t("e_generic"), true); throw new Error("pdf"); }
  const doc = await ShinyInvoice.build(inv, S.data.name);
  const uri = doc.output("datauristring"); return { b64: uri.slice(uri.indexOf("base64,") + 7), name: `${inv.number}.pdf` };
}
const DOCL = (lang, k) => ShinyInvoice.DOC[lang][k];
function mailText(inv, lang) {
  const L = { lt: ["Laba diena", "siunčiame sąskaitą faktūrą", "Pagarbiai"], ru: ["Здравствуйте", "отправляем счёт-фактуру", "С уважением"], pl: ["Dzień dobry", "przesyłamy fakturę", "Z poważaniem"], en: ["Hello", "please find attached invoice", "Kind regards"] }[lang] || [];
  const sel = JSON.parse(inv.seller || "{}");
  return `${L[0]},\n\n${L[1]} ${inv.number} (${money(inv.total)}).\n\n${L[2]},\n${sel.firm || S.data.name}${sel.phone ? "\n" + sel.phone : S.data.phone ? "\n" + S.data.phone : ""}`;
}
async function pdfAction(kind, inv) {
  let p; try { p = await invoicePdf(inv); } catch { return; }
  const buyer = JSON.parse(inv.buyer || "{}"), lang = inv.lang || "lt";
  const subject = `${DOCL("lt", inv.mode)} ${inv.number} — ${S.data.name || "RIMAL"}`;
  if (kind === "email") {
    if (!buyer.email) { toast(t("e_email"), true); return; }
    try { await api(`invoices/${inv.id}/emailed`, { method: "POST", body: { to: buyer.email } }); } catch {}
    if (isApp() && ShinyAndroid.emailPdf) { ShinyAndroid.emailPdf(buyer.email, subject, mailText(inv, lang), p.b64, p.name); return; }
  }
  if (kind === "print" && isApp() && ShinyAndroid.printPdf) { ShinyAndroid.printPdf(p.b64, p.name); return; }
  if ((kind === "share" || kind === "email") && isApp() && ShinyAndroid.sharePdf) { ShinyAndroid.sharePdf(p.b64, p.name, mailText(inv, lang)); return; }
  const blob = b64ToBlob(p.b64, "application/pdf");
  if (kind !== "pdf" && kind !== "print") {
    try { const f = new File([blob], p.name, { type: "application/pdf" }); if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: subject, text: mailText(inv, lang) }); return; } } catch (e) { if (e && e.name === "AbortError") return; }
    if (kind === "email") { blobDownload(blob, p.name); location.href = `mailto:${encodeURIComponent(buyer.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailText(inv, lang))}`; return; }
  }
  if (kind === "print") { const w = window.open(URL.createObjectURL(blob)); if (w) return; }
  blobDownload(blob, p.name);
}

async function viewSeller(main) {
  main.innerHTML = `<p class="muted">…</p>`;
  let sel; try { sel = (await api("seller")).seller; } catch (e) { return fail(e); }
  const own = isOwner(), f = (k, lab, type = "text", ph = "") => `<label>${esc(t(lab))}<input id="sl_${k}" type="${type}" value="${esc(sel[k] ?? "")}" placeholder="${esc(ph)}" ${own ? "" : "disabled"}></label>`;
  main.innerHTML = `<h2>🏢 ${esc(t("sellerReq"))}</h2><p class="note-warn">${esc(t("invDisclaimer"))}</p>
    <section class="card">${f("firm", "firm", "text", "UAB „…“")}<div class="grid2">${f("code", "firmCode", "text", "123456789")}${f("vat_code", "vatCode", "text", "LT123456789")}</div>
      ${f("address", "address")}<div class="grid2">${f("bank", "bank")}${f("iban", "iban", "text", "LT00 0000 0000 0000 0000")}</div>
      <div class="grid2">${f("phone", "phone", "tel", "+370 665 60665")}${f("email", "email", "email")}</div>
      <div class="grid2">${f("series", "series", "text", "RIM")}${f("vat_rate", "vatRate", "number", "21")}</div>
      ${f("issuer", "issuer")}${f("note", "invNote")}</section>
    ${own ? `<button class="btn big" id="slSave">💾 ${esc(t("save"))}</button>` : `<button class="btn big" id="slU">${esc(t("unlock"))}</button>`}`;
  if ($("#slU")) $("#slU").onclick = async () => { if (await askPin()) render(); };
  if ($("#slSave")) $("#slSave").onclick = async () => {
    const body = {}; for (const k of ["firm", "code", "vat_code", "address", "bank", "iban", "phone", "email", "series", "vat_rate", "issuer", "note"]) body[k] = $("#sl_" + k).value;
    if (body.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(body.email)) return toast(t("e_email"), true);
    try { await api("seller", { method: "PUT", body }); toast(t("saved")); } catch (e) { fail(e); }
  };
}

function itemLine(it, lang) {
  const L = (k) => t(k, null, lang);
  const name = [L(it.kind), [it.brand, it.model].filter(Boolean).join(" "), sizeOf(it, lang), it.kind === "tire" && it.dot ? "DOT " + it.dot : "", it.sku ? "(" + it.sku + ")" : ""].filter(Boolean).join(" ");
  const set = it.setqty && it.setqty > 1;
  return { name: set ? `${name}, ${L("setqty").toLowerCase()} ${it.setqty} ${L("pcs")}` : name, qty: 1, unit: set ? (lang === "lt" ? "kompl." : lang === "pl" ? "kpl." : lang === "ru" ? "компл." : "set") : (lang === "lt" ? "vnt." : lang === "pl" ? "szt." : lang === "ru" ? "шт." : "pcs"), price: it.sold_price ?? it.price ?? 0 };
}
async function viewInvoiceForm(main, arg) {
  main.innerHTML = `<p class="muted">…</p>`;
  let sel; try { sel = (await api("seller")).seller; } catch (e) { return fail(e); }
  if (!sel.firm || !sel.code) { main.innerHTML = `<h2>${esc(t("invNew"))}</h2><p class="note-warn">${esc(t("e_seller"))}</p><a class="btn big" href="#seller">🏢 ${esc(t("sellerReq"))}</a>`; return; }
  const it = S.data.items.find((x) => x.id === Number(arg));
  const st = { lang: "lt", bilingual: false, mode: sel.vat_code ? "pvm" : "simple", rate: sel.vat_rate ?? 21, pay: "cash", btype: "person", lines: [] };
  if (it) {
    st.lines.push(itemLine(it, st.lang));
    let sv = []; try { sv = JSON.parse(it.sold_services || it.res_services || "[]"); } catch {}
    for (const n of sv) { const s2 = (S.data.services || []).find((x) => x.name === n); st.lines.push({ name: n, qty: it.kind === "sensor" ? (totalQty(it) || 1) : 1, unit: "vnt.", price: s2 ? svcPrice(s2) ?? 0 : 0 }); }
  }
  if (!st.lines.length) st.lines.push({ name: "", qty: 1, unit: "vnt.", price: 0 });
  const today = new Date().toISOString().slice(0, 10);
  const pre = it && it.status === "reserved" ? { first: (it.res_name || "").split(" ")[0], last: (it.res_name || "").split(" ").slice(1).join(" "), phone: it.res_phone } : {};
  const draw = () => {
    const pv = st.mode === "pvm", k = pv ? 1 + st.rate / 100 : 1;
    const total = r2(st.lines.reduce((a, l) => a + r2((num(l.qty) || 0) * (num(l.price) || 0)), 0)), net = r2(total / k);
    main.innerHTML = `<form id="ivf" class="form" autocomplete="off"><div class="ftop"><button type="button" class="chip" id="ivBack">← ${esc(t("back"))}</button><h2>🧾 ${esc(t("invNew"))}</h2></div>
      <div class="lbl">${esc(t("mode"))}</div><div class="seg" id="ivMode">${[["pvm", "mode_pvm"], ["simple", "mode_simple"], ["margin", "mode_margin"]].filter(([m]) => m !== "pvm" || sel.vat_code).map(([m, l]) => `<button type="button" data-m="${m}" class="${st.mode === m ? "on" : ""}">${esc(t(l))}</button>`).join("")}</div>
      ${st.mode === "margin" ? `<p class="note-warn">${esc(t("marginHint"))}</p>` : ""}
      ${pv ? `<label>${esc(t("vatRate"))}<input id="ivRate" type="number" step="0.1" value="${esc(st.rate)}"></label>` : ""}
      <div class="lbl">${esc(t("docLang"))}</div><div class="seg" id="ivLang">${LANGS.map(([c]) => `<button type="button" data-l="${c}" class="${st.lang === c ? "on" : ""}">${c.toUpperCase()}</button>`).join("")}</div>
      ${st.lang !== "lt" ? `<label class="rowl"><input type="checkbox" id="ivBi" ${st.bilingual ? "checked" : ""}> ${esc(t("bilingual"))}</label>` : ""}
      <h3>${esc(t("buyer"))}</h3><div class="seg" id="ivBt"><button type="button" data-b="person" class="${st.btype === "person" ? "on" : ""}">${esc(t("buyerPerson"))}</button><button type="button" data-b="company" class="${st.btype === "company" ? "on" : ""}">${esc(t("buyerCompany"))}</button></div>
      ${st.btype === "company" ? `<label>${esc(t("company"))} *<input id="b_company" required></label><div class="grid2"><label>${esc(t("companyCode"))} *<input id="b_code" required inputmode="numeric"></label><label>${esc(t("vatCode"))}<input id="b_vat_code"></label></div>` : ""}
      <div class="grid2"><label>${esc(t("firstName"))}${st.btype === "person" ? " *" : ""}<input id="b_first" ${st.btype === "person" ? "required" : ""}></label><label>${esc(t("lastName"))}${st.btype === "person" ? " *" : ""}<input id="b_last" ${st.btype === "person" ? "required" : ""}></label></div>
      <label>${esc(t("address"))} *<input id="b_address" required></label>
      <div class="grid2"><label>${esc(t("phone"))} *<input id="b_phone" type="tel" required></label><label>${esc(t("email"))} *<input id="b_email" type="email" required></label></div>
      <button type="button" class="btn ghost small" id="ivFind">🔎 ${esc(t("client"))}</button>
      <h3>${esc(t("lines"))}</h3><div id="ivLines">${st.lines.map((l, i) => `<div class="invl" data-i="${i}"><label>${esc(t("lineName"))}<input data-k="name" value="${esc(l.name)}"></label><label>${esc(t("lineQty"))}<input data-k="qty" type="number" step="any" inputmode="decimal" value="${esc(l.qty)}"></label><label>${esc(pv ? t("linePrice") : t("linePriceNoVat"))}<input data-k="price" type="number" step="0.01" inputmode="decimal" value="${esc(l.price)}"></label><button type="button" data-rm="${i}" aria-label="${esc(t("del"))}">✕</button></div>`).join("")}</div>
      <div class="row"><button type="button" class="btn ghost small" id="ivAdd">➕ ${esc(t("addLine"))}</button>${(S.data.services || []).length ? `<select id="ivSvc" class="small"><option value="">+ ${esc(t("services"))}</option>${S.data.services.map((x) => `<option value="${x.id}">${esc(x.name)}</option>`).join("")}</select>` : ""}</div>
      <div class="invtot">${pv ? `<span>${esc(t("net"))}: ${money(net)}</span><span>${esc(t("vat"))} ${esc(st.rate)}%: ${money(r2(total - net))}</span>` : ""}<b>${esc(t("total"))}: ${money(total)}</b><small class="muted">${esc(window.ShinyInvoice ? ShinyInvoice.ltWords(total) : "")}</small></div>
      <div class="lbl">${esc(t("pay"))}</div><div class="seg" id="ivPay">${["cash", "card", "transfer"].map((p) => `<button type="button" data-p="${p}" class="${st.pay === p ? "on" : ""}">${esc(t("pay_" + p))}</button>`).join("")}</div>
      <div class="grid2"><label>${esc(t("date"))}<input id="ivDate" type="date" value="${esc(st.date || today)}"></label><label>${esc(t("due"))}<input id="ivDue" type="date" value="${esc(st.due || "")}"></label></div>
      <label>${esc(t("invNote"))}<input id="ivNote" value="${esc(st.note ?? sel.note ?? "")}"></label>
      <label>${esc(t("issuer"))}<input id="ivIss" value="${esc(st.issuer ?? sel.issuer ?? "")}"></label>
      <p class="note-warn">${esc(t("invDisclaimer"))}</p>
      <div class="savebar"><button class="btn big" id="ivSave">🧾 ${esc(t("save"))}</button></div></form>`;
    for (const [k2, v2] of Object.entries(st.b || pre)) { const el = $("#b_" + k2); if (el && v2) el.value = v2; }
    const keep = () => { st.b = {}; for (const k2 of ["company", "code", "vat_code", "first", "last", "address", "phone", "email"]) { const el = $("#b_" + k2); if (el) st.b[k2] = el.value; }
      st.date = $("#ivDate").value; st.due = $("#ivDue").value; st.note = $("#ivNote").value; st.issuer = $("#ivIss").value; if ($("#ivRate")) st.rate = num($("#ivRate").value) ?? 21; if ($("#ivBi")) st.bilingual = $("#ivBi").checked;
      $$(".invl").forEach((row) => { const l = st.lines[Number(row.dataset.i)]; $$("input", row).forEach((x) => (l[x.dataset.k] = x.dataset.k === "name" ? x.value : x.value)); }); };
    $("#ivBack").onclick = () => history.back();
    $$("#ivMode button").forEach((b) => (b.onclick = () => { keep(); st.mode = b.dataset.m; draw(); }));
    $$("#ivLang button").forEach((b) => (b.onclick = () => { keep(); const old = st.lang; st.lang = b.dataset.l; if (it && st.lines[0] && st.lines[0].name === itemLine(it, old).name) { const nl = itemLine(it, st.lang); st.lines[0].name = nl.name; st.lines[0].unit = nl.unit; } draw(); }));
    $$("#ivBt button").forEach((b) => (b.onclick = () => { keep(); st.btype = b.dataset.b; draw(); }));
    $$("#ivPay button").forEach((b) => (b.onclick = () => { keep(); st.pay = b.dataset.p; draw(); }));
    $$("[data-rm]").forEach((b) => (b.onclick = () => { keep(); st.lines.splice(Number(b.dataset.rm), 1); if (!st.lines.length) st.lines.push({ name: "", qty: 1, unit: "vnt.", price: 0 }); draw(); }));
    $("#ivAdd").onclick = () => { keep(); st.lines.push({ name: "", qty: 1, unit: "vnt.", price: 0 }); draw(); };
    if ($("#ivSvc")) $("#ivSvc").onchange = (e) => { const x = S.data.services.find((y) => y.id === Number(e.target.value)); if (!x) return; keep(); st.lines.push({ name: x.name, qty: 1, unit: "vnt.", price: svcPrice(x) ?? 0 }); draw(); };
    // итог пересчитывается на лету, без перерисовки формы (иначе теряется нажатие «Сохранить»)
    const retotal = () => { keep(); const pv2 = st.mode === "pvm", k2 = pv2 ? 1 + st.rate / 100 : 1;
      const tot = r2(st.lines.reduce((a2, l) => a2 + r2((num(l.qty) || 0) * (num(l.price) || 0)), 0)), nt = r2(tot / k2);
      $(".invtot").innerHTML = `${pv2 ? `<span>${esc(t("net"))}: ${money(nt)}</span><span>${esc(t("vat"))} ${esc(st.rate)}%: ${money(r2(tot - nt))}</span>` : ""}<b>${esc(t("total"))}: ${money(tot)}</b><small class="muted">${esc(ShinyInvoice.ltWords(tot))}</small>`; };
    $$(".invl input[data-k=qty], .invl input[data-k=price], #ivRate").forEach((x) => (x.oninput = retotal));
    const fill = (c) => { if (!c) return; keep(); st.btype = c.type === "company" ? "company" : "person"; st.b = { company: c.company, code: c.code, vat_code: c.vat_code, first: c.first, last: c.last, address: c.address, phone: c.phone, email: c.email }; draw(); toast(t("found2")); };
    $("#ivFind").onclick = async () => {
      keep(); const q = (st.b.phone || st.b.last || st.b.company || "").trim();
      try { const j = await api("customers?q=" + encodeURIComponent(q)); if (!j.customers.length) return toast(t("nothing"));
        if (j.customers.length === 1) return fill(j.customers[0]);
        modal(`<h3>🔎 ${esc(t("client"))}</h3><div class="list">${j.customers.map((c, i) => `<button class="btn ghost left" data-c="${i}">${esc(c.company || [c.first, c.last].filter(Boolean).join(" "))}<small>${esc([c.phone, c.email, c.address].filter(Boolean).join(" · "))}</small></button>`).join("")}</div>`);
        $$("[data-c]").forEach((b) => (b.onclick = () => { closeModal(); fill(j.customers[Number(b.dataset.c)]); }));
      } catch (e) { fail(e); }
    };
    $("#b_phone").onblur = async () => { if (st.b && st.b.address) return; const ph = $("#b_phone").value.trim(); if (ph.length < 6) return; try { const j = await api("customers?q=" + encodeURIComponent(ph)); const c = j.customers.find((x) => x.phone === ph); if (c && !$("#b_last").value && !$("#b_address").value) fill(c); } catch {} };
    $("#ivf").onsubmit = async (e) => {
      e.preventDefault(); keep(); if (S.busy) return;
      const b = { type: st.btype, ...st.b };
      if (b.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(b.email)) { toast(t("e_email"), true); $("#b_email").focus(); return; }
      const lines = st.lines.map((l) => ({ name: l.name, qty: num(l.qty) ?? 1, unit: l.unit || "vnt.", price: num(l.price) ?? 0 })).filter((l) => l.name.trim());
      if (!lines.length) return toast(t("required"), true);
      S.busy = true; $("#ivSave").disabled = true;
      try {
        const j = await api("invoices", { method: "POST", body: { mode: st.mode, vat_rate: st.rate, lang: st.lang, bilingual: st.lang !== "lt" && st.bilingual, buyer: b, lines, pay: st.pay,
          date: st.date ? new Date(st.date + "T12:00:00").getTime() : Date.now(), due: st.due ? new Date(st.due + "T12:00:00").getTime() : null, note: st.note, issuer: st.issuer, item: it?.id, point: S.point || null } });
        toast(j.number); go("inv/" + j.id);
      } catch (er) { fail(er); $("#ivSave").disabled = false; }
      S.busy = false;
    };
  };
  draw();
}
async function viewInvoice(main, arg) {
  main.innerHTML = `<p class="muted">…</p>`;
  let inv; try { inv = (await api("invoices/" + arg)).invoice; } catch (e) { return fail(e); }
  const b = JSON.parse(inv.buyer || "{}"), lines = JSON.parse(inv.lines || "[]"), em = JSON.parse(inv.emailed || "[]");
  main.innerHTML = `<div class="ftop"><button class="chip" id="vBack">← ${esc(t("back"))}</button><h2>🧾 ${esc(inv.number)}</h2></div>
    ${inv.cancelled_at ? `<span class="badge res">${esc(t("cancelled"))} ${esc(fmtDate(inv.cancelled_at))}</span>` : ""}
    <section class="card"><b>${esc(t("mode_" + inv.mode))}</b> · ${esc(fmtDate(inv.date))} · ${esc((inv.lang || "lt").toUpperCase())}${inv.bilingual ? "+LT" : ""}
      <p>${esc(b.company || [b.first, b.last].filter(Boolean).join(" "))}<br><span class="small muted">${esc([b.code, b.vat_code, b.address, b.phone, b.email].filter(Boolean).join(" · "))}</span></p>
      <table class="spec">${lines.map((l) => `<tr><th>${esc(l.name)}</th><td>${esc(l.qty)} × ${money(l.price)} = ${money(l.qty * l.price)}</td></tr>`).join("")}</table>
      <div class="invtot">${inv.mode === "pvm" ? `<span>${esc(t("net"))}: ${money(inv.net)}</span><span>${esc(t("vat"))} ${esc(inv.vat_rate)}%: ${money(inv.vat)}</span>` : ""}<b>${esc(t("total"))}: ${money(inv.total)}</b></div>
      ${em.length ? `<p class="small muted">${em.map((x) => "✉ " + esc(t("emailedTo", { e: x.to })) + " · " + esc(fmtDate(x.at, true))).join("<br>")}</p>` : ""}</section>
    <div class="acts"><button class="btn big" id="pEmail">${esc(t("sendEmail"))}</button><button class="btn ghost" id="pShare">${esc(t("sharePdf"))}</button><button class="btn ghost" id="pPrint">${esc(t("print"))}</button><button class="btn ghost" id="pPdf">${esc(t("makePdf"))}</button>
      ${inv.cancelled_at ? "" : `<button class="btn ghost" id="pCancel">✕ ${esc(t("cancelInv"))}</button>`}</div>`;
  $("#vBack").onclick = () => go("invoices");
  $("#pEmail").onclick = async () => { await pdfAction("email", inv); render(); };
  $("#pShare").onclick = () => pdfAction("share", inv);
  $("#pPrint").onclick = () => pdfAction("print", inv);
  $("#pPdf").onclick = () => pdfAction("pdf", inv);
  if ($("#pCancel")) $("#pCancel").onclick = async (e) => { const bt = e.currentTarget; if (!bt.dataset.sure) { bt.dataset.sure = "1"; bt.textContent = "✕ " + t("cancelInv") + "?"; return; }
    try { await api(`invoices/${inv.id}/cancel`, { method: "POST", body: {} }); render(); } catch (er) { fail(er); } };
}
async function viewInvoices(main) {
  const m0 = S.invM || new Date().toISOString().slice(0, 7);
  const [y, mo] = m0.split("-").map(Number), from = new Date(y, mo - 1, 1).getTime(), to = new Date(y, mo, 1).getTime();
  main.innerHTML = `<h2>🧾 ${esc(t("invoices"))}</h2><div class="grid2"><label>${esc(t("month"))}<input id="ivM" type="month" value="${esc(m0)}"></label><label>&nbsp;<input id="ivQ" type="search" placeholder="🔎" value="${esc(S.invQ || "")}"></label></div>
    <div class="row"><a class="btn" href="#invoice/0">➕ ${esc(t("invNew"))}</a><button class="btn ghost" id="ivCsv">${esc(t("csv"))}</button></div><div id="ivL" class="items">…</div><p class="note-warn">${esc(t("invDisclaimer"))}</p>`;
  $("#ivM").onchange = (e) => { S.invM = e.target.value; render(); };
  let list = [];
  const draw = () => {
    const q = normTxt(S.invQ || ""), rows = list.filter((i) => !q || normTxt(i.number + " " + i.buyer).includes(q));
    $("#ivL").innerHTML = rows.length ? rows.map((i) => { const b = JSON.parse(i.buyer || "{}"); return `<a class="card ${i.cancelled_at ? "inv-c" : ""}" href="#inv/${i.id}" style="display:block;text-decoration:none;color:inherit">
      <div class="row sb"><b>${esc(i.number)}</b><b>${money(i.total)}</b></div><div class="small muted">${esc(fmtDate(i.date))} · ${esc(b.company || [b.first, b.last].filter(Boolean).join(" "))} · ${esc(t("mode_" + i.mode))}${i.emailed ? " · ✉" : ""}</div></a>`; }).join("") : `<p class="empty">${esc(t("noInvoices"))}</p>`;
  };
  $("#ivQ").oninput = (e) => { S.invQ = e.target.value; draw(); };
  try { list = (await api(`invoices?from=${from}&to=${to}`)).invoices; draw(); } catch (e) { fail(e); }
  $("#ivCsv").onclick = () => {
    const q = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const head = ["Serija Nr.", "Data", "Rūšis", "Pirkėjas", "Įmonės kodas", "PVM kodas", "Adresas", "El. paštas", "Suma be PVM", "PVM %", "PVM", "Iš viso", "Apmokėjimas", "Anuliuota"];
    const rows = list.slice().reverse().map((i) => { const b = JSON.parse(i.buyer || "{}"); return [i.number, ShinyInvoice.fmtD(i.date), i.mode, b.company || [b.first, b.last].filter(Boolean).join(" "), b.code, b.vat_code, b.address, b.email,
      String(i.net).replace(".", ","), i.vat_rate ?? "", String(i.vat ?? 0).replace(".", ","), String(i.total).replace(".", ","), i.pay, i.cancelled_at ? ShinyInvoice.fmtD(i.cancelled_at) : ""]; });
    const csv = "﻿" + [head, ...rows].map((r) => r.map(q).join(";")).join("\r\n"), name = `saskaitos-${m0}.csv`;
    if (isApp() && ShinyAndroid.shareFile) { ShinyAndroid.shareFile(btoa(unescape(encodeURIComponent(csv))), "text/csv", name); return; }
    blobDownload(new Blob([csv], { type: "text/csv;charset=utf-8" }), name);
  };
}

render();
})();

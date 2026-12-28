/* 🧹 Порядок окошек на телефоне (11.12.2026).
   На узком экране плашки налезали друг на друга — семь внизу и две на весь экран,
   и казалось, что страница мигает. Этот скрипт ничего не удаляет: он просто
   придерживает лишние, пока на экране есть главное, и возвращает их, когда свободно.
   Правила: 1) пока спрашиваем про cookie — внизу ничего другого;
            2) пока открыто окно на весь экран — внизу ничего;
            3) больше двух плашек внизу одновременно не показываем. */
(function () {
  if (window.__sfOkna) return; window.__sfOkna = 1;
  var NARROW = "(max-width:560px)";
  if (!window.matchMedia || !matchMedia(NARROW).matches) return;
  var COOKIE = ".ck";
  var FULL = ["#sf-splash", ".sfs-bg", ".sfs-win"];
  // внизу — по важности: тост живёт секунды, чат с Шуриком нужнее кнопок
  var BOTTOM = [".toast", ".shc-b", ".pf-dock", ".sffb", "#sf-mix", ".ph-fab"];
  var TOP = [".sfl-note"]; // плашка «открыть на другом языке» — ждёт, пока уйдут окна на весь экран
  var MAX_BOTTOM = 2;
  var st = document.createElement("style");
  // плашка языка висела внахлёст на кнопку «Войти» — опускаем её под кнопку
  st.textContent = ".sfq-wait{display:none!important}";
  (document.head || document.documentElement).appendChild(st);
  var seen = [];
  function pick(sel) { try { return [].slice.call(document.querySelectorAll(sel)); } catch (e) { return []; } }
  function shown(el) {
    if (!el || el.hidden) return false;
    if (el.classList.contains("sfq-wait")) return true; // придержан нами — считаем, что он хочет быть видимым
    var s = getComputedStyle(el);
    if (s.display === "none" || s.visibility === "hidden" || +s.opacity === 0) return false;
    return el.offsetWidth > 20 && el.offsetHeight > 10;
  }
  function hold(el, on) {
    if (!el) return;
    if (on) el.classList.add("sfq-wait"); else el.classList.remove("sfq-wait");
  }
  function tidy() {
    if (!matchMedia(NARROW).matches) { seen.forEach(function (e) { hold(e, false); }); seen = []; return; }
    var all = [];
    BOTTOM.forEach(function (sel) { pick(sel).forEach(function (e) { all.push(e); }); });
    seen = all;
    var cookie = pick(COOKIE).filter(shown)[0];
    var full = [];
    FULL.forEach(function (sel) { pick(sel).forEach(function (e) { if (shown(e)) full.push(e); }); });
    // два окна на весь экран сразу — придерживаем все, кроме первого
    full.slice(1).forEach(function (e) { hold(e, true); });
    full.slice(0, 1).forEach(function (e) { hold(e, false); });
    TOP.forEach(function (sel) { pick(sel).forEach(function (e) {
      hold(e, full.length > 0);
      // плашка языка висела внахлёст на кнопку «Войти» — опускаем её под кнопку
      try { e.style.setProperty("top", "54px", "important"); e.style.setProperty("max-width", "min(320px, calc(100vw - 60px))", "important"); } catch (err) {}
    }); });
    var busy = !!cookie || full.length > 0;
    var left = busy ? 0 : MAX_BOTTOM;
    BOTTOM.forEach(function (sel) {
      pick(sel).forEach(function (e) {
        if (!shown(e)) { hold(e, false); return; }
        if (left > 0) { hold(e, false); left--; } else hold(e, true);
      });
    });
  }
  function start() {
    tidy();
    try { new MutationObserver(function () { clearTimeout(window.__sfOknaT); window.__sfOknaT = setTimeout(tidy, 120); }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "style", "hidden"] }); } catch (e) {}
    var n = 0, t = setInterval(function () { tidy(); if (++n > 40) clearInterval(t); }, 500); // первые 20 секунд — чаще
    addEventListener("resize", tidy);
  }
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", start); else start();
})();

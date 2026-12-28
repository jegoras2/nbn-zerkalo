// Cloudflare Turnstile («капча-невидимка») для Стены и песен людей.
// Пока ключ сайта (KEY) пуст, ничего не происходит: страницы работают как раньше.
// Когда ключ вписан, перед отправкой браузер получает одноразовый токен; человеку обычно ничего нажимать не нужно.
(function () {
  if (window.sfTs) return; // уже подключён на этой странице
  var KEY = "0x4AAAAAAGjx15U0wDdYvOWZ"; // публичный ключ сайта (Site key) из Cloudflare → Turnstile
  var loading = null, wid = null, host = null;
  function load() {
    if (loading) return loading;
    loading = new Promise(function (ok, fail) {
      var s = document.createElement("script");
      s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      s.async = true; s.onload = function () { ok(window.turnstile); }; s.onerror = function () { fail(new Error("ts load")); };
      document.head.appendChild(s);
    });
    return loading;
  }
  window.sfTs = function () {
    if (!KEY) return Promise.resolve("");
    return load().then(function (t) {
      return new Promise(function (ok) {
        var done = false, fin = function (v) { if (!done) { done = true; ok(v || ""); } };
        if (!host) { host = document.createElement("div"); host.style.cssText = "position:fixed;right:12px;bottom:12px;z-index:99999"; document.body.appendChild(host); }
        try { if (wid !== null) t.remove(wid); } catch (e) {}
        wid = t.render(host, { sitekey: KEY, appearance: "interaction-only", callback: fin, "error-callback": function () { fin(""); }, "timeout-callback": function () { fin(""); } });
        setTimeout(function () { fin(""); }, 20000);
      });
    }).catch(function () { return ""; });
  };

  // 🦝 Ловец (28.12.2026): на открытых формах браузер сам добавляет токен «я не робот» в заголовок x-sf-ts.
  // Пока строгий режим выключен, сайт только наблюдает и пишет провалы в журнал Ловца — формы работают как раньше.
  var FORMS = /^\/api\/(vocatio|praedium|mare|perekrestok|porta|opros|ring31|kamery|volonter|investor|nuntius-biz|mk-zayavki|memoirs|sovet)$/;
  var of = window.fetch;
  if (of && !window.__sfLovec) {
    window.__sfLovec = 1;
    window.fetch = function (input, init) {
      try {
        var u = new URL(typeof input === "string" ? input : (input && input.url) || String(input), location.href);
        var m = String((init && init.method) || (input && input.method) || "GET").toUpperCase();
        if (m === "POST" && u.origin === location.origin && FORMS.test(u.pathname)) {
          var args = arguments;
          return Promise.race([window.sfTs(), new Promise(function (r) { setTimeout(function () { r(""); }, 4000); })]).then(function (t) {
            if (!t) return of.apply(window, args);
            var i2 = Object.assign({}, init || {});
            var h = new Headers(i2.headers || (input && input.headers) || undefined); h.set("x-sf-ts", t); i2.headers = h;
            return of.call(window, input, i2);
          }, function () { return of.apply(window, args); });
        }
      } catch (e) {}
      return of.apply(window, arguments);
    };
  }
})();

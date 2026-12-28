// Видео с песней на разных языках: над роликом список «🌍 Язык песни» — все языки сайта, как на главной.
// Разметка: <video data-langs='{"ru":"","lt":"/nbn-zerkalo/media/x-lt.m4a"}'> — первый язык = звук самого видео (путь ""),
// у остальных путь к аудиодорожке той же длины. Языки без дорожки показаны в списке как «скоро».
// Новый язык: положить файл и вписать "код":"путь" в data-langs.
(() => {
  const ALL = [["ru","Русский"],["rom","Romani · цыганский"],["lt","Lietuvių"],["en","English"],["uk","Українська"],["pl","Polski"],["es","Español"],["pt","Português"],["fr","Français"],["de","Deutsch"],["it","Italiano"],["tr","Türkçe"],["ar","العربية · арабский"],["hi","हिन्दी · хинди"],["zh","中文 · китайский"],["ja","日本語 · японский"],["ko","한국어 · корейский"],["kk","Қазақша"],["be","Беларуская"],["ka","ქართული · грузинский"],["hy","Հայերեն · армянский"],["az","Azərbaycan"],["uz","Oʻzbek"],["he","עברית · иврит"],["nl","Nederlands"],["sv","Svenska"],["no","Norsk"],["da","Dansk"],["fi","Suomi"],["cs","Čeština"],["sk","Slovenčina"],["ro","Română"],["hu","Magyar"],["el","Ελληνικά"],["bg","Български"],["sr","Srpski"],["hr","Hrvatski"],["lv","Latviešu"],["et","Eesti"],["id","Bahasa Indonesia"],["vi","Tiếng Việt"],["th","ไทย · тайский"],["fa","فارسی · персидский"],["sw","Kiswahili"],["tl","Filipino"]];
  const NAME = Object.fromEntries(ALL);
  const css = document.createElement("style");
  css.textContent = ".lv-bar{display:flex;align-items:center;gap:8px;padding:8px 10px;font:700 14px system-ui,sans-serif}.lv-bar select{font:inherit;flex:1;min-width:0;border-radius:10px;border:1px solid #ffffff33;background:#0b1220;color:inherit;padding:6px 8px}";
  document.head.append(css);
  document.querySelectorAll("video[data-langs]").forEach((v) => {
    let langs; try { langs = JSON.parse(v.dataset.langs); } catch { return; }
    const keys = Object.keys(langs); if (!keys.length) return;
    const own = keys[0]; let au = null;
    const bar = document.createElement("label"); bar.className = "lv-bar"; bar.textContent = "🌍 Язык песни:";
    const sel = document.createElement("select"); sel.setAttribute("aria-label", "Язык песни");
    const ready = (k) => k === own || !!langs[k];
    const order = [...keys.filter(ready), ...ALL.map((l) => l[0]).filter((k) => !ready(k))];
    order.forEach((k) => {
      const o = document.createElement("option"); o.value = k;
      o.textContent = (NAME[k] || k.toUpperCase()) + (ready(k) ? "" : " — скоро");
      o.disabled = !ready(k); sel.append(o);
    });
    const sync = () => { if (au && Math.abs(au.currentTime - v.currentTime) > 0.25) au.currentTime = v.currentTime; };
    sel.onchange = () => {
      const k = sel.value;
      if (au) { au.pause(); au = null; }
      if (k === own) { v.muted = false; return; }
      au = new Audio(langs[k]); au.preload = "auto"; au.volume = v.volume; v.muted = true;
      au.currentTime = v.currentTime; if (!v.paused) au.play().catch(() => {});
    };
    v.addEventListener("play", () => { if (au) { sync(); au.play().catch(() => {}); } });
    v.addEventListener("pause", () => au && au.pause());
    v.addEventListener("seeked", () => au && (au.currentTime = v.currentTime));
    v.addEventListener("ratechange", () => au && (au.playbackRate = v.playbackRate));
    v.addEventListener("volumechange", () => { if (au) { au.volume = v.volume; if (!v.muted) v.muted = true; } });
    v.addEventListener("ended", () => au && au.pause());
    setInterval(() => { if (au && !v.paused) sync(); }, 1000);
    bar.append(sel); v.before(bar);
  });
})();

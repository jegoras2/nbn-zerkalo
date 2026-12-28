/* Заголовок страницы как картинка-надпись на языке сайта. h1[data-art] = «папка/префикс», картинки /nbn-zerkalo/img/nadpisi/<префикс>-<язык>.webp.
   Нет картинки для языка — остаётся обычный текст. */
(() => {
  const h = document.querySelector("h1[data-art]"); if (!h) return;
  const pre = h.dataset.art, have = (h.dataset.langs || "ru").split(",");
  const text = h.innerHTML, label = h.textContent.trim();
  let cur = "";
  const lang = () => { try { return localStorage.getItem("sf-site-lang") || "ru"; } catch { return "ru"; } };
  const paint = () => {
    const l = lang(); if (l === cur) return; cur = l;
    if (have.includes(l)) h.innerHTML = '<img src="/nbn-zerkalo/img/nadpisi/' + pre + '-' + l + '.webp?v=2" alt="' + label.replace(/"/g, "&quot;") + '" style="width:100%;max-width:900px;height:auto;display:block;margin:0 auto">';
    else h.innerHTML = text;
  };
  paint(); setInterval(paint, 700);
})();

// Studio Factura: под каждой картинкой страницы друга кнопка «🖨 Распечатать».
// Печатается только сама картинка, крупно, на весь лист. Блок «Нас много» не трогаем.
(() => {
  if (window.__sfPrint) return; window.__sfPrint = 1;
  const css = '.gal>a[style*="flex"]>img{aspect-ratio:auto!important;height:auto!important;max-height:none!important;width:100%!important;object-fit:contain!important}.sf-pr{display:inline-block;margin:6px 0 2px;padding:5px 12px;border:1px solid rgba(255,255,255,.25);border-radius:999px;background:rgba(255,255,255,.06);color:inherit;font:inherit;font-size:13px;cursor:pointer}.sf-pr:hover{background:rgba(255,255,255,.14)}';
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  function printImg(src, title) {
    const w = window.open('', '_blank');
    if (!w) { location.href = src; return; }
    w.document.write('<!doctype html><html><head><meta charset="utf-8"><title>' + (title || 'Studio Factura') +
      '</title><style>@page{margin:10mm}html,body{margin:0;height:100%}body{display:flex;align-items:center;justify-content:center}img{max-width:100%;max-height:100vh;object-fit:contain}</style></head><body><img src="' +
      src + '" onload="setTimeout(function(){print()},300)"></body></html>');
    w.document.close();
  }
  // Правило Жоры: в одном ряду картинки одной высоты — ширину берём по настоящим пропорциям картинки.
  function eq() {
    document.querySelectorAll('.gal>a[style*="flex"]>img').forEach(img => {
      const set = () => { if (img.naturalWidth && img.naturalHeight) img.parentElement.style.flex = (img.naturalWidth / img.naturalHeight).toFixed(3) + ' 1 0'; };
      if (img.complete) set(); img.addEventListener('load', set);
    });
  }
  function add() {
    eq();
    document.querySelectorAll('.box img').forEach(img => {
      if (img.closest('#komanda') || img.closest('.team') || img.closest('.sld') || img.dataset.sfPr) return;
      img.dataset.sfPr = 1;
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'sf-pr'; b.textContent = '🖨 Распечатать';
      b.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); printImg(img.currentSrc || img.src, img.alt); });
      const wrap = document.createElement('div'); wrap.appendChild(b);
      const fig = img.closest('figure'), a = img.closest('a');
      if (fig) fig.appendChild(wrap);
      else if (a && a.parentElement && a.parentElement.classList.contains('gal')) { a.style.display = 'block'; a.appendChild(wrap); }
      else (a || img).insertAdjacentElement('afterend', wrap);
    });
  }
  // Карусель «рассказывает о себе»: картинка видна целиком, а вместо чёрных полос —
  // размытое продолжение самой картинки (правило Жоры: без чёрных полос).
  function fill() {
    const st2 = document.createElement('style');
    st2.textContent = '.sld .fr img{background:transparent!important;z-index:1}.sld .fr .sf-bg{position:absolute;inset:-24px;background-size:cover;background-position:center;filter:blur(22px) brightness(.8) saturate(1.1);z-index:0;transition:background-image .5s ease}';
    document.head.appendChild(st2);
    document.querySelectorAll('.sld .fr').forEach(fr => {
      if (fr.querySelector('.sf-bg')) return;
      const bg = document.createElement('div'); bg.className = 'sf-bg'; fr.insertBefore(bg, fr.firstChild);
      const upd = () => { const on = fr.querySelector('img.on') || fr.querySelector('img'); if (on) bg.style.backgroundImage = 'url("' + (on.currentSrc || on.src) + '")'; };
      upd();
      new MutationObserver(upd).observe(fr, { attributes: true, subtree: true, attributeFilter: ['class'] });
    });
  }
  const start = () => { add(); fill(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

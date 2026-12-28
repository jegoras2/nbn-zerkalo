/* «Важно для безопасности вашей семьи»: окно при входе — Ляля-защитница для детей и Жорик с Лялей для взрослых.
   Показывается один раз за визит; закрыть — крестиком, кнопкой «Позже» или клавишей Esc. */
(function () {
  if (window.__sfSafety) return; window.__sfSafety = 1;
  var KEY = 'sf-safety-seen';
  try { if (sessionStorage.getItem(KEY)) return; } catch (e) {}
  function show() {
    var css = document.createElement('style');
    css.textContent =
      '.sfs-bg{position:fixed;inset:0;z-index:2147483600;background:#0009;display:grid;place-items:center;padding:16px;padding-top:max(16px,env(safe-area-inset-top));animation:sfsIn .25s ease}' +
      '@keyframes sfsIn{from{opacity:0}to{opacity:1}}' +
      '.sfs{position:relative;width:min(760px,100%);max-height:calc(100vh - 32px);overflow:auto;background:linear-gradient(160deg,#2a1622,#14121c);color:#fff3f6;border:1px solid #ff9cc6;border-radius:22px;padding:22px 20px 18px;box-shadow:0 20px 60px #000a;font:16px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif}' +
      '.sfs h2{margin:0 0 4px;font:800 clamp(1.3rem,4.6vw,1.9rem)/1.15 system-ui,sans-serif;color:#ffd0e3;text-wrap:balance}' +
      '.sfs .sfs-k{margin:0;letter-spacing:2px;font-weight:800;font-size:12px;color:#ff9cc6;text-transform:uppercase}' +
      '.sfs .sfs-lead{margin:6px 0 14px;color:#f1d9e3}' +
      '.sfs .sfs-g{display:grid;grid-template-columns:1fr 1fr;gap:12px}' +
      '.sfs .sfs-c{background:#ffffff10;border:1px solid #ffffff22;border-radius:16px;overflow:hidden;display:flex;flex-direction:column;min-width:0}' +
      '.sfs .sfs-c img{width:100%;aspect-ratio:16/10;object-fit:cover;display:block}' +
      '.sfs .sfs-cb{padding:12px 14px 14px;display:flex;flex-direction:column;gap:8px;flex:1}' +
      '.sfs .sfs-cb b{font-size:17px;color:#fff}' +
      '.sfs .sfs-cb ul{margin:0;padding-left:18px;color:#f1d9e3;font-size:14.5px}' +
      '.sfs .sfs-cb li{margin:2px 0}' +
      '.sfs .sfs-go{margin-top:auto;display:inline-block;text-align:center;text-decoration:none;border-radius:999px;padding:10px 14px;font-weight:800;background:#ff8fbf;color:#2a0d1a}' +
      '.sfs .sfs-go.sfs-b{background:#8fd0ff;color:#06202e}' +
      '.sfs .sfs-x{position:absolute;top:10px;right:10px;width:38px;height:38px;border-radius:50%;border:1px solid #ffffff44;background:#0006;color:#fff;font-size:20px;cursor:pointer}' +
      '.sfs .sfs-later{display:block;margin:14px auto 0;background:none;border:0;color:#d9bccb;text-decoration:underline;cursor:pointer;font:inherit;font-size:14px}' +
      '@media (max-width:620px){.sfs .sfs-g{grid-template-columns:1fr}.sfs .sfs-c img{aspect-ratio:16/9}}';
    document.head.appendChild(css);
    var bg = document.createElement('div');
    bg.className = 'sfs-bg';
    bg.setAttribute('role', 'dialog');
    bg.setAttribute('aria-modal', 'true');
    bg.setAttribute('aria-label', 'Важно для безопасности вашей семьи');
    bg.innerHTML =
      '<div class="sfs">' +
      '<button class="sfs-x" type="button" aria-label="Закрыть">×</button>' +
      '<p class="sfs-k">Studio Factura · Amice Care</p>' +
      '<h2>Важно для безопасности вашей семьи</h2>' +
      '<p class="sfs-lead">Два помощника, которые берегут близких: для детей — Ляля-защитница, для взрослых — Жорик вместе с Лялей.</p>' +
      '<div class="sfs-g">' +
      '<div class="sfs-c"><img src="/nbn-zerkalo/img/geroi/lyalya-zashchita.webp" alt="Ляля-защитница обнимает девочку под защитным куполом">' +
      '<div class="sfs-cb"><b>Ляля-защитница — для детей</b><ul>' +
      '<li>SOS голосом, тайной фразой — родители сразу получают, где ребёнок</li>' +
      '<li>Замечает крик и падение телефона, включает громкую сирену</li>' +
      '<li>Говорит с ребёнком просто, ласково и спокойно</li></ul>' +
      '<a class="sfs-go" href="/nbn-zerkalo/zhorik/roditelyam/">Защитить ребёнка</a></div></div>' +
      '<div class="sfs-c"><img src="/nbn-zerkalo/img/geroi/lyalya-s-devochkoy.webp" alt="Ляля идёт рядом с девочкой">' +
      '<div class="sfs-cb"><b>Жорик с Лялей — для взрослых</b><ul>' +
      '<li>В машине всё голосом: не нужно тыкать кнопки и отвлекаться от дороги</li>' +
      '<li>Сказал задание — Жорик сам звонит, ищет, ведёт маршрут</li>' +
      '<li>3–4 окна сразу: навигатор, музыка, разговор</li>' +
      '<li>При опасности — SOS и связь с семьёй</li></ul>' +
      '<a class="sfs-go sfs-b" href="/nbn-zerkalo/zhorik/">Узнать про Жорика</a></div></div>' +
      '</div>' +
      '<button class="sfs-later" type="button">Посмотрю позже</button>' +
      '</div>';
    function close() { try { sessionStorage.setItem(KEY, '1'); } catch (e) {} bg.remove(); document.removeEventListener('keydown', esc); }
    function esc(e) { if (e.key === 'Escape') close(); }
    bg.addEventListener('click', function (e) { if (e.target === bg) close(); });
    bg.querySelector('.sfs-x').addEventListener('click', close);
    bg.querySelector('.sfs-later').addEventListener('click', close);
    bg.querySelectorAll('.sfs-go').forEach(function (a) { a.addEventListener('click', function () { try { sessionStorage.setItem(KEY, '1'); } catch (e) {} }); });
    document.addEventListener('keydown', esc);
    document.body.appendChild(bg);
    // Окно появляется позже остальной страницы, поэтому переводим его сами — тем же переводчиком сайта.
    try {
      var L = (localStorage.getItem('sf-site-lang') || document.documentElement.lang || 'ru').slice(0, 2);
      if (L && L !== 'ru') {
        var tn = [], w = document.createTreeWalker(bg, NodeFilter.SHOW_TEXT, null);
        for (var n = w.nextNode(); n; n = w.nextNode()) if (/[\u0410-\u044f\u0401\u0451]/.test(n.data)) tn.push(n);
        if (tn.length) fetch('/api/perevod', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ to: L, items: tn.map(function (x) { return x.data; }) }) })
          .then(function (r) { return r.json(); })
          .then(function (j) { if (j && j.ok && j.items) tn.forEach(function (x, i) { if (j.items[i]) x.data = j.items[i]; }); })
          .catch(function () {});
      }
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(show, 600); });
  else setTimeout(show, 600);
})();

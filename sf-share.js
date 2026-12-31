// «Поделиться с друзьями»: соцсети и мессенджеры внизу каждой страницы.
(() => {
  if (window.__sfShare || window.top !== window || document.documentElement.classList.contains("in-win")) return; window.__sfShare = 1;
  // Делиться можно с любой страницы (кроме служебных).
  if (/^\/(kabinet|admin|login|parol|password|video-perevod)(\/|$)/.test(location.pathname)) return;
  const css = document.createElement("style");
  css.textContent = `.sfsh{max-width:900px;margin:28px auto 90px;padding:18px max(16px,env(safe-area-inset-left,0px)) 18px max(16px,env(safe-area-inset-right,0px));display:grid;gap:12px;text-align:center;font:15px/1.4 system-ui,sans-serif}
.sfsh h2{margin:0;font-size:1.3rem;color:#f6cb5c}.sfsh p{margin:0;opacity:.8}
.sfsh .r{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.sfsh a,.sfsh button{display:inline-flex;align-items:center;gap:7px;border:0;border-radius:999px;padding:10px 15px;font:800 14px/1 system-ui,sans-serif;color:#fff;text-decoration:none;cursor:pointer;box-shadow:0 4px 12px #0004}
.sfsh .nat{background:#f6cb5c;color:#1a1406;font-size:16px;padding:12px 22px}
.sfsh .cp{background:#3a3426}
@media print{.sfsh{display:none}}`;
  document.head.append(css);
  const LG = (document.documentElement.getAttribute("lang") || "ru").slice(0, 2), TX = { ru: ["📤 Поделиться с друзьями", "Отправьте эту страницу родным и друзьям — в мессенджер или в свою соцсеть.", "📤 Поделиться (Instagram, TikTok и все приложения)", "🔗 Скопировать ссылку", "✓ Ссылка скопирована", "Поделиться"], en: ["📤 Share with friends", "Send this page to your family and friends — in a messenger or on your social network.", "📤 Share (Instagram, TikTok and all apps)", "🔗 Copy link", "✓ Link copied", "Share"], lt: ["📤 Pasidalykite su draugais", "Nusiųskite šį puslapį artimiesiems ir draugams — per žinutes ar socialinį tinklą.", "📤 Dalintis (Instagram, TikTok ir visos programėlės)", "🔗 Kopijuoti nuorodą", "✓ Nuoroda nukopijuota", "Dalintis"], pl: ["📤 Udostępnij znajomym", "Wyślij tę stronę rodzinie i znajomym — w komunikatorze lub w swojej sieci społecznościowej.", "📤 Udostępnij (Instagram, TikTok i wszystkie aplikacje)", "🔗 Kopiuj link", "✓ Link skopiowany", "Udostępnij"] }, W = TX[LG] || TX.en;
  const url = location.origin + location.pathname, title = (document.title || "Studio Factura").replace(/\s+—\s+Studio Factura$/, "") + " — Studio Factura";
  const u = encodeURIComponent(url), t = encodeURIComponent(title), ut = encodeURIComponent(title + " " + url);
  const N = [
    ["WhatsApp", "#25d366", "💬", `https://wa.me/?text=${ut}`],
    ["Telegram", "#229ed9", "✈️", `https://t.me/share/url?url=${u}&text=${t}`],
    ["Viber", "#7360f2", "📞", `viber://forward?text=${ut}`],
    ["Messenger", "#0084ff", "💭", `fb-messenger://share/?link=${u}`],
    ["Facebook", "#1877f2", "f", `https://www.facebook.com/sharer/sharer.php?u=${u}`],
    ["X", "#111", "𝕏", `https://twitter.com/intent/tweet?url=${u}&text=${t}`],
    ["Pinterest", "#e60023", "📌", `https://pinterest.com/pin/create/button/?url=${u}&description=${t}`],
    ["LinkedIn", "#0a66c2", "in", `https://www.linkedin.com/sharing/share-offsite/?url=${u}`],
    ["E-mail", "#6b5d45", "✉️", `mailto:?subject=${t}&body=${ut}`],
  ];
  const sec = document.createElement("section"); sec.className = "sfsh"; sec.setAttribute("aria-label", W[5]);
  sec.innerHTML = `<h2>${W[0]}</h2><p>${W[1]}</p>
<div class="r">${navigator.share ? `<button type="button" class="nat">${W[2]}</button>` : ""}</div>
<div class="r">${N.map(([n, c, i, h]) => `<a href="${h}" ${h.startsWith("http") ? 'target="_blank" rel="noopener"' : ""} style="background:${c}" aria-label="${W[5]}: ${n}"><span aria-hidden="true">${i}</span>${n}</a>`).join("")}<button type="button" class="cp">${W[3]}</button></div>`;
  const nat = sec.querySelector(".nat"); if (nat) nat.onclick = () => navigator.share({ title, url }).catch(() => {});
  const cp = sec.querySelector(".cp"); cp.onclick = async () => { try { await navigator.clipboard.writeText(url); cp.textContent = W[4]; } catch { prompt("Скопируйте ссылку:", url); } setTimeout(() => cp.textContent = W[3], 2000); };
  const start = () => { const f = document.querySelector("body > footer, footer.site, footer"); if (f && f.parentNode === document.body) f.before(sec); else document.body.append(sec); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();

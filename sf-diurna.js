// Acta Diurna на главной: листок дня. Можно читать целиком, свернуть или закрыть (закрытый номер больше не показываем, новый номер — покажем).
(() => {
  if (window.__sfDiurna) return; window.__sfDiurna = 1;
  const SRC = "/nbn-zerkalo/acta/diurna/";
  const lang = () => { try { return localStorage.getItem("sf-site-lang") || "ru"; } catch (e) { return "ru"; } };
  const get = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const put = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const css = `#sfd{max-width:1100px;margin:18px auto;padding:0 max(16px,env(safe-area-inset-left,0px));font-family:"Old Standard TT",Georgia,"Times New Roman",serif}
@font-face{font-family:"Cinzel";src:url(/nbn-zerkalo/fonts/cinzel-700.woff2) format("woff2");font-weight:700;font-display:swap}#sfd .body::before{content:'';display:block;aspect-ratio:1200/816;background:url(/nbn-zerkalo/acta/img/list-verh.webp) center/100% 100% no-repeat;margin:-3.5% -16px 4px}#sfd .body::after{content:'';display:block;aspect-ratio:1200/202;background:url(/nbn-zerkalo/acta/img/list-niz.webp) center/100% 100% no-repeat;-webkit-mask-image:linear-gradient(transparent,#000 45%);mask-image:linear-gradient(transparent,#000 45%);margin:18px -16px -16px}#sfd .card{background:#d6bb94 url(/nbn-zerkalo/acta/img/list-seredina.webp) center top/100% auto repeat-y;color:#2a2118;border:1px solid #b9a27c;border-radius:14px;box-shadow:0 8px 30px #0004;overflow:hidden}
#sfd .sfd-top{position:relative;z-index:1;display:flex;align-items:center;gap:8px;padding:10px 12px;background:none;border-bottom:0;flex-wrap:nowrap}
#sfd .sfd-nm{flex:1 1 0!important;background:none;border:0;box-shadow:none;padding:0;color:#2a2118;flex:1 1 200px;min-width:0;font:700 1.05rem/1.2 "Cinzel",Georgia,serif;letter-spacing:.06em}
#sfd .sfd-nm{display:flex;align-items:center;gap:12px}#sfd .sfd-ava{flex:0 0 102px;width:102px;height:102px;border-radius:22%;box-shadow:0 2px 8px rgba(0,0,0,.35)}#sfd .sfd-tx{min-width:0}@media(max-width:480px){#sfd .sfd-ava{flex-basis:84px;width:84px;height:84px}}
#sfd .sfd-nm small{display:block;font:italic 400 .85rem Georgia,serif;color:#6b5a44;letter-spacing:0}
#sfd .sfd-top button{flex:none;white-space:nowrap;font:700 .9rem Georgia,serif;background:#2a2118;color:#f3ead8;border:0;border-radius:8px;padding:8px 12px;cursor:pointer}
#sfd .sfd-top button.ghost{background:transparent;color:#2a2118;border:1px solid #8a7556}
#sfd .body{padding:0 16px 16px;font-size:17px;line-height:1.6}
#sfd .body p{margin:0 0 10px}#sfd .body ul{margin:0 0 10px;padding-left:1.1em}#sfd .body li{margin:0 0 6px}
#sfd .body img{max-width:100%;display:block;margin:0 auto;mix-blend-mode:multiply}
#sfd .body .rub img{width:min(220px,60%)}#sfd .body .rub h2,#sfd .body .salut{font:400 1.25rem Georgia,serif;letter-spacing:.06em;text-align:center;margin:4px 0}
#sfd .body .docs{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:8px 0 12px}#sfd .body .docs figure{margin:0;text-align:center}#sfd .body .docs img{height:120px;width:auto;border-radius:6px;mix-blend-mode:normal;box-shadow:0 2px 8px #0003}#sfd .body .docs figcaption{font-size:.75rem}#sfd .body h3{text-align:center;margin:4px 0 6px;font:700 1.15rem/1.25 Georgia,serif}
#sfd .body .check{border:1px solid #b9a27c;padding:12px 14px;margin:6px 0}
#sfd .body .last{text-align:center;font-weight:700;color:#8c2f1e}#sfd .body .sign,#sfd .body .motto{text-align:center;font-style:italic}
#sfd .body .meta{display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px 14px;border-top:3px double #8a7556;border-bottom:3px double #8a7556;padding:5px 0;margin:8px 0;font-size:.9rem}#sfd .body .title{font:400 clamp(1.8rem,7vw,3rem)/1 Georgia,serif;letter-spacing:.06em;text-align:center}#sfd .body .sub{text-align:center;font-style:italic;color:#6b5a44}#sfd .body .end img{width:100%}#sfd .body a{color:#8c2f1e}#sfd .teaser{padding:12px 16px 14px;font-size:17px;line-height:1.55}
#sfd .teaser b{display:block;margin-top:6px}#sfd .more{text-align:center;padding:4px 0 14px}
#sfd .pill{display:inline-block;margin:0 auto;font:700 .9rem Georgia,serif;background:#ebdfc6;color:#2a2118;border:1px solid #b9a27c;border-radius:999px;padding:6px 14px;cursor:pointer}`;
  async function run() {
    const at = document.getElementById("vitrinaTop"); if (!at) return;
    let html; try { const r = await fetch(SRC, { cache: "no-cache" }); if (!r.ok) return; html = await r.text(); } catch (e) { return; }
    const doc = new DOMParser().parseFromString(html, "text/html");
    const sheet = doc.querySelector("main.sheet"); if (!sheet) return;
    const L = lang() === "en" ? "en" : "ru";
    if (L === "en") sheet.querySelectorAll("[data-en]").forEach((e) => { e.textContent = e.getAttribute("data-en"); });
    const num = (sheet.querySelector(".meta span") || {}).textContent || "";
    const date = (sheet.querySelectorAll(".meta span")[1] || {}).textContent || "";
    const issue = "sfd-closed-" + num.replace(/\D/g, "");
    const salut = sheet.querySelector(".salut"), lead = salut && salut.nextElementSibling;
    const chiefH = sheet.querySelector("section h3");
    ["lang", "foot", "note", "mast", "title", "sub", "niz"].forEach((c) => sheet.querySelectorAll("." + c).forEach((e) => e.remove()));
    const T = L === "en" ? { read: "Read", fold: "Fold", close: "Close", sub: "The deeds of the day", show: "📜 Show the daily leaf", whole: "Read the whole issue ▾", page: "Open as a page" }
                         : { read: "Читать", fold: "Свернуть", close: "Закрыть", sub: "Дела дня · ежедневный листок", show: "📜 Показать листок дня", whole: "Читать весь номер ▾", page: "Открыть отдельной страницей" };
    const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    const box = document.createElement("section"); box.id = "sfd"; box.setAttribute("aria-label", "Acta Diurna");
    box.innerHTML = `<div class="card"><div class="sfd-top"><div class="sfd-nm"><img class="sfd-ava" src="/nbn-zerkalo/img/emblemy/acta-diurna.webp" alt="" width="102" height="102"><div class="sfd-tx">ACTA DIURNA · ${num}<small>${T.sub} · ${date}</small></div></div><button type="button" class="rd">${T.read}</button><button type="button" class="ghost cl" aria-label="${T.close}" title="${T.close}">✕</button></div>
<div class="teaser"></div><div class="more"><button type="button" class="pill rd2">${T.whole}</button> <a class="pill" href="${SRC}" style="text-decoration:none">${T.page}</a></div><div class="body" hidden></div></div>
<div class="reopen" style="text-align:center" hidden><button type="button" class="pill op">${T.show}</button></div>`;
    at.insertAdjacentElement("afterend", box);
    const card = box.querySelector(".card"), teaser = box.querySelector(".teaser"), more = box.querySelector(".more"), body = box.querySelector(".body"), reopen = box.querySelector(".reopen"), rd = box.querySelector(".rd");
    teaser.innerHTML = (salut ? `<i>${salut.textContent}</i> ` : "") + (lead ? lead.textContent : "") + (chiefH ? `<b>${chiefH.textContent}</b>` : "");
    body.innerHTML = sheet.innerHTML;
    let open = false;
    const show = (o) => { open = o; body.hidden = !o; teaser.hidden = o; more.hidden = o; rd.textContent = o ? T.fold : T.read; if (!o) box.scrollIntoView({ block: "nearest" }); };
    rd.onclick = () => show(!open); box.querySelector(".rd2").onclick = () => show(true);
    const shut = (c) => { card.hidden = c; reopen.hidden = !c; put(issue, c ? "1" : ""); };
    box.querySelector(".cl").onclick = () => shut(true); box.querySelector(".op").onclick = () => { shut(false); show(false); };
    if (get(issue) === "1") shut(true);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();

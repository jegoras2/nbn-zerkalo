// Кнопки под картинками ряда .gal: «Распечатать», «Обои на телефон» (1080×2340, сверху ночное небо под часы, ёлка целиком) и «Обои на компьютер» (1920×1080).
// Подключение: <script src="/nbn-zerkalo/sf-oboi.js" defer></script>. Картинка, которую на телефоне нельзя резать по бокам: data-celikom на <img>.
(() => {
  if (window.__sfOboi) return; window.__sfOboi = 1;
  const st = document.createElement("style");
  st.textContent = ".obk{min-width:0;display:flex;flex-direction:column;gap:7px}.gal .obk img{width:100%;flex:none!important}.obk>div{display:flex;flex-wrap:wrap;gap:6px}.obk button{min-height:42px;padding:6px 13px;border-radius:999px;border:1px solid #e8c36a88;background:#0000;color:#e8c36a;font:600 14px system-ui;cursor:pointer}.obk button:hover{background:#e8c36a22}.obk button:focus-visible{outline:3px solid #e8c36a;outline-offset:2px}.obk button:disabled{opacity:.6}@media(max-width:640px){.gal .obk{flex-basis:100%!important}}";
  document.head.append(st);
  const load = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
  const save = (c, name) => new Promise((ok) => c.toBlob((b) => { const u = URL.createObjectURL(b), a = document.createElement("a"); a.href = u; a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 20000); ok(); }, "image/jpeg", .93));
  const cover = (x, i, W, H) => { const k = Math.max(W / i.width, H / i.height); x.drawImage(i, (W - i.width * k) / 2, (H - i.height * k) / 2, i.width * k, i.height * k); };
  const mk = (W, H) => { const c = document.createElement("canvas"); c.width = W; c.height = H; return [c, c.getContext("2d")]; };
  async function phone(img) {
    const i = await load(img.currentSrc || img.src), W = 1080, H = 2340, all = img.hasAttribute("data-celikom"), [c, x] = mk(W, H);
    const [t, tx] = mk(1, 1); tx.drawImage(i, 2, 2, 6, 6, 0, 0, 1, 1); const p = tx.getImageData(0, 0, 1, 1).data, light = p[0] + p[1] + p[2] > 660;
    const k = all ? W / i.width : W / (i.width * .56), w = i.width * k, h = i.height * k, y = Math.round(all ? 1000 : H - h - 190);
    if (light) { x.fillStyle = `rgb(${p[0]},${p[1]},${p[2]})`; x.fillRect(0, 0, W, H); }
    else {
      // размытое продолжение картинки (уменьшили и растянули — работает и там, где нет ctx.filter)
      const [s, sx] = mk(20, 12); sx.drawImage(i, 0, 0, 20, 12); const [s2, s2x] = mk(200, 432); s2x.imageSmoothingQuality = "high"; s2x.drawImage(s, 5, 0, 10, 12, 0, 0, 200, 432); x.imageSmoothingQuality = "high"; x.drawImage(s2, 0, 0, W, H);
      const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#0a1430"); g.addColorStop(y / H * .7, "#13224aee"); g.addColorStop(y / H + .02, "#0d101c88"); g.addColorStop(1, "#05070fcc"); x.fillStyle = g; x.fillRect(0, 0, W, H);
      let z = 77; const r = () => (z = (z * 16807) % 2147483647) / 2147483647;
      for (let n = 0; n < 190; n++) { const a = r() * W, b = Math.pow(r(), 1.2) * (y + 60), q = .8 + r() * 2.2; x.globalAlpha = (.25 + r() * .7) * (1 - b / (y + 120)); x.fillStyle = r() < .2 ? "#ffe2a8" : "#fff"; x.beginPath(); x.arc(a, b, q, 0, 7); x.fill(); } x.globalAlpha = 1;
    }
    const [m, mx] = mk(W, Math.round(h)); mx.imageSmoothingQuality = "high"; mx.drawImage(i, (W - w) / 2, 0, w, h);
    if (!light) { mx.globalCompositeOperation = "destination-in"; const f = mx.createLinearGradient(0, 0, 0, h); f.addColorStop(0, "#0000"); f.addColorStop(all ? .16 : .07, "#000"); f.addColorStop(.84, "#000"); f.addColorStop(1, "#0000"); mx.fillStyle = f; mx.fillRect(0, 0, W, h);
      if (!all) { mx.globalCompositeOperation = "source-over"; } }
    x.drawImage(m, 0, y); return c;
  }
  async function komp(img) { const i = await load(img.currentSrc || img.src), W = Math.max(1920, Math.min(2560, i.width)), [c, x] = mk(W, Math.round(W * 9 / 16)); x.imageSmoothingQuality = "high"; cover(x, i, c.width, c.height); return c; }
  function pr(img) {
    const f = document.createElement("iframe"); f.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0"; document.body.append(f); const d = f.contentDocument;
    d.open(); d.write('<!doctype html><title>Note by Note</title><style>@page{size:landscape;margin:8mm}html,body{margin:0;height:100%}body{display:flex;align-items:center;justify-content:center}img{max-width:100%;max-height:96vh}</style><img>'); d.close();
    const g = d.querySelector("img"); g.onload = () => setTimeout(() => { f.contentWindow.focus(); f.contentWindow.print(); setTimeout(() => f.remove(), 60000); }, 200); g.src = img.src;
  }
  window.SF_OBOI = { phone, komp };
  const run = () => document.querySelectorAll(".gal > img").forEach((img) => {
    const w = document.createElement("div"); w.className = "obk"; w.style.flex = img.style.flex || "1.778 1 0"; img.before(w); w.append(img);
    const n = (img.src.split("/").pop() || "oboi").replace(/\.\w+(\?.*)?$/, ""), bar = document.createElement("div"); w.append(bar);
    for (const [t, f] of [["Распечатать", () => pr(img)], ["Обои на телефон", async () => save(await phone(img), n + "-telefon.jpg")], ["Обои на компьютер", async () => save(await komp(img), n + "-kompyuter.jpg")]]) {
      const b = document.createElement("button"); b.type = "button"; b.textContent = t; b.setAttribute("aria-label", t + ": " + (img.alt || n)); bar.append(b);
      b.onclick = async (e) => { e.stopPropagation(); b.disabled = true; try { await f(); if (t[0] === "О") { b.textContent = "Скачано"; setTimeout(() => b.textContent = t, 2500); } } catch { b.textContent = "Не вышло, ещё раз"; setTimeout(() => b.textContent = t, 2500); } b.disabled = false; };
    }
  });
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", run) : run();
})();

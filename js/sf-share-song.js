/* 📤 Поделиться песней или клипом одной кнопкой.
   Под каждым плеером (audio / video с controls) — кнопка «Поделиться песней»: телефон открывает своё меню
   (WhatsApp, Telegram, Viber, почта…) и отправляет сам файл песни. Если телефон или браузер файлы не умеет —
   отправляется ссылка, которая открывает страницу прямо на этой песне. */
(() => {
  const css = `.sfs{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:8px 0 2px}
.sfs button{width:auto!important;display:inline-block!important;flex:0 0 auto;margin:0!important;border:2px solid #f6cf63;background:#f6cf63;color:#1a1206;border-radius:999px;padding:8px 12px;font:800 15px Nunito,system-ui,sans-serif;cursor:pointer;min-height:44px}
.sfs button.l{background:transparent;color:#f6cf63}
.sfs span{font-size:14px;color:#e8d9b8}
.sfs-hl{outline:3px solid #f6cf63;outline-offset:6px;border-radius:14px;transition:outline-color 2s}`;
  const st = document.createElement("style"); st.textContent = css; document.head.append(st);

  const clean = t => (t || "").replace(/\s+/g, " ").trim();
  function titleOf(m) {
    const fig = m.closest("figure"); if (fig && fig.querySelector("figcaption")) return clean(fig.querySelector("figcaption").textContent);
    const card = m.closest(".vc1,.vh,.vi"); if (card && card.querySelector(".t b")) return clean(card.querySelector(".t b").textContent);
    let p = m.previousElementSibling;
    while (p && (p.tagName === "VIDEO" || p.tagName === "AUDIO")) p = p.previousElementSibling;
    const box = m.closest("[id]");
    const head = box && box.querySelector("b,h2,h3");
    const ht = head ? clean(head.textContent) : "";
    if (p && p.tagName === "SPAN") return clean((ht ? ht + " — " : "") + p.textContent);
    if (m.getAttribute("aria-label")) return clean(m.getAttribute("aria-label")).slice(0, 90);
    return ht || document.title;
  }
  const page = document.title.split("—")[0].trim();

  function add(m) {
    const src = m.currentSrc || m.getAttribute("src"); if (!src) return;
    const name = src.split("/").pop().split("?")[0];
    if (/pamyatnik|-turn|prevrashchenie|flag|obrashchenie/.test(name) || m.dataset.noshare != null) return;
    const id = "song-" + name.replace(/\.[^.]+$/, "");
    if (!document.getElementById(id)) m.id = id;
    const link = location.origin + location.pathname + "#" + id;
    const title = titleOf(m);
    const row = document.createElement("div"); row.className = "sfs";
    const b = document.createElement("button"); b.type = "button"; b.textContent = m.tagName === "VIDEO" ? "📤 Поделиться клипом" : "📤 Поделиться песней"; b.style.fontSize = "14px";
    const l = document.createElement("button"); l.type = "button"; l.className = "l"; l.textContent = "🔗 Ссылка"; l.style.fontSize = "14px";
    const say = document.createElement("span");
    row.append(b, l, say);
    const fig = m.closest("figure");
    if (fig) fig.append(row); else m.after(row);
    const text = `🎶 ${title}\nStudio Factura · ${page}`;

    async function shareLink() {
      if (navigator.share) { try { await navigator.share({ title, text, url: link }); return; } catch (e) { if (e && e.name === "AbortError") return; } }
      try { await navigator.clipboard.writeText(text + "\n" + link); say.textContent = "Ссылка скопирована — вставьте её в сообщение ✓"; }
      catch { prompt("Скопируйте ссылку:", link); }
    }
    l.onclick = shareLink;
    b.onclick = async () => {
      if (!navigator.share || !navigator.canShare) return shareLink();
      say.textContent = "Готовлю песню…";
      try {
        const r = await fetch(src); if (!r.ok) throw 0;
        const blob = await r.blob();
        const type = blob.type && blob.type !== "application/octet-stream" ? blob.type : (m.tagName === "VIDEO" ? "video/mp4" : "audio/mpeg");
        const file = new File([blob], name, { type });
        if (!navigator.canShare({ files: [file] })) { say.textContent = ""; return shareLink(); }
        say.textContent = "";
        await navigator.share({ files: [file], title, text: text + "\n" + link });
      } catch (e) {
        if (e && e.name === "AbortError") { say.textContent = ""; return; }
        say.textContent = ""; shareLink();
      }
    };
  }

  function init() {
    document.querySelectorAll("audio[controls],video[controls]").forEach(add);
    const h = decodeURIComponent(location.hash.slice(1));
    if (h.startsWith("song-")) {
      const el = document.getElementById(h); if (!el) return;
      const box = el.closest("figure") || el;
      const det = el.closest("details"); if (det) det.open = true;
      setTimeout(() => { box.scrollIntoView({ behavior: "smooth", block: "center" }); box.classList.add("sfs-hl"); setTimeout(() => box.classList.remove("sfs-hl"), 4000); }, 400);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();

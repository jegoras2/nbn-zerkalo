/* Музыка Стены признаний. Два виджета на странице: светлая сторона (живым, песни о любви
   и поздравления) и тёмная (память об ушедших). Маленький значок разворачивается в панель:
   выбор языка с числом песен, список названий, проигрывание по кругу, своя песня. */
(() => {
  "use strict";
  const LN = {ru:["🇷🇺","русском"],uk:["🇺🇦","украинском"],en:["🇬🇧","английском"],lt:["🇱🇹","литовском"],pl:["🇵🇱","польском"],
    it:["🇮🇹","итальянском"],fr:["🇫🇷","французском"],de:["🇩🇪","немецком"],es:["🇪🇸","испанском"],pt:["🇵🇹","португальском"],
    tr:["🇹🇷","турецком"],ro:["🇷🇴","румынском"],hu:["🇭🇺","венгерском"],cs:["🇨🇿","чешском"],sk:["🇸🇰","словацком"],
    bg:["🇧🇬","болгарском"],sr:["🇷🇸","сербском"],hr:["🇭🇷","хорватском"],el:["🇬🇷","греческом"],he:["🇮🇱","иврите"],
    ar:["🇸🇦","арабском"],fa:["🇮🇷","фарси"],hi:["🇮🇳","хинди"],zh:["🇨🇳","китайском"],ja:["🇯🇵","японском"],
    ko:["🇰🇷","корейском"],vi:["🇻🇳","вьетнамском"],th:["🇹🇭","тайском"],id:["🇮🇩","индонезийском"],ka:["🇬🇪","грузинском"],
    hy:["🇦🇲","армянском"],az:["🇦🇿","азербайджанском"],kk:["🇰🇿","казахском"],uz:["🇺🇿","узбекском"],rom:["🔥","романи"],
    other:["🌍","другом языке"],none:["🎸","без слов (музыка)"]};
  const TOP = ["ru","uk","en","lt","pl","it","es","fr","de","zh","ja","vi"];
  const T = {
    light: {ico:"🎵", name:"Музыка о любви", sub:"песни живым: о любви, о близких, поздравления",
            add:"➕ Добавить свою песню о любви", empty:"На этом языке песен ещё нет. Спой первым — и здесь зазвучит твой голос."},
    dark:  {ico:"🕯", name:"Песни памяти", sub:"тем, кого с нами больше нет: тихие песни и слова",
            add:"➕ Добавить свою песню памяти", empty:"На этом языке песен памяти ещё нет. Ты можешь спеть первым."}
  };
  const CSS = `
.muz{display:inline-block}
.muz-ico{display:inline-flex;align-items:center;gap:10px;padding:10px 16px;border-radius:999px;border:1px solid #d9b25a;
  background:rgba(217,178,90,.12);color:#f6cf63;font:700 16px/1.2 inherit;cursor:pointer}
.muz-ico .em{font-size:22px}
.muz[data-side=dark] .muz-ico{border-color:#8fa6c8;background:rgba(143,166,200,.12);color:#cfe0f5}
.muz-box{position:fixed;z-index:60;left:max(10px,env(safe-area-inset-left,0px));right:max(10px,env(safe-area-inset-right,0px));
  bottom:max(10px,env(safe-area-inset-bottom,0px));width:auto;max-width:640px;margin:0 auto;max-height:72svh;overflow:auto;
  border:1px solid #3a352c;border-radius:16px;background:#1b1a16;padding:14px;box-shadow:0 12px 44px #000c}
.muz[data-side=dark] .muz-box{border-color:#2e3747;background:#141821}
.muz-hd{display:flex;align-items:flex-start;gap:10px}
.muz-box h3{margin:0 0 2px;font-size:18px;color:#f6cf63;flex:1 1 auto}
.muz-x{flex:0 0 auto;width:34px;height:34px;border-radius:50%;border:1px solid #4a463c;background:#24231f;color:#ece9e2;
  font:700 16px/1 inherit;cursor:pointer}
.muz[data-side=dark] .muz-box h3{color:#cfe0f5}
.muz-sub{margin:0 0 10px;color:#b9b3a6;font-size:14px;line-height:1.45}
.muz-langs{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}
.muz-lang{padding:6px 11px;border-radius:999px;border:1px solid #4a463c;background:#24231f;color:#ece9e2;
  font:600 14px/1.2 inherit;cursor:pointer}
.muz-lang.on{border-color:#d9b25a;background:#d9b25a;color:#1a1510}
.muz[data-side=dark] .muz-lang.on{border-color:#8fa6c8;background:#8fa6c8;color:#10151d}
.muz-lang .n{opacity:.7;font-weight:400}
.muz-lang.zero{opacity:.55}
.muz-more{background:none;border:none;color:#d9b25a;font:600 14px/1.2 inherit;cursor:pointer;padding:6px 2px;text-decoration:underline}
.muz-list{list-style:none;margin:0 0 10px;padding:0;max-height:320px;overflow:auto}
.muz-tr{display:flex;align-items:center;gap:10px;padding:9px 8px;border-radius:10px;cursor:pointer}
.muz-tr+.muz-tr{border-top:1px solid #2e2b24}
.muz-tr:hover{background:#24231f}
.muz-tr.on{background:#2e2a1f}
.muz[data-side=dark] .muz-tr.on{background:#1d2535}
.muz-tr .p{flex:0 0 auto;width:26px;text-align:center;font-size:16px;color:#d9b25a}
.muz[data-side=dark] .muz-tr .p{color:#8fa6c8}
.muz-tr .tt{flex:1 1 auto;min-width:0}
.muz-tr .tt b{display:block;font-weight:600;font-size:15px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.muz-tr .tt span{display:block;color:#b9b3a6;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.muz-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:10px}
.muz-bar button{padding:9px 14px;border-radius:999px;border:1px solid #4a463c;background:#24231f;color:#ece9e2;
  font:600 15px/1.2 inherit;cursor:pointer}
.muz-bar button.go{border-color:#d9b25a;background:#d9b25a;color:#1a1510}
.muz[data-side=dark] .muz-bar button.go{border-color:#8fa6c8;background:#8fa6c8;color:#10151d}
.muz-note{color:#b9b3a6;font-size:13px;line-height:1.45;margin:8px 0 0}
.muz-add{display:inline-block;margin-top:8px;padding:9px 15px;border-radius:999px;border:1px solid #d9b25a;color:#f6cf63;
  text-decoration:none;font-weight:700}
.muz[data-side=dark] .muz-add{border-color:#8fa6c8;color:#cfe0f5}
.muz audio{width:100%;margin-top:8px}
@media(max-width:430px){.muz-box{padding:12px}.muz-ico{width:100%;justify-content:center}}`;

  function css() {
    if (document.getElementById("muzCSS")) return;
    const st = document.createElement("style"); st.id = "muzCSS"; st.textContent = CSS; document.head.appendChild(st);
  }
  const el = (tag, cls, txt) => { const n = document.createElement(tag); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n; };

  function build(host) {
    const side = host.dataset.side === "dark" ? "dark" : "light", t = T[side];
    let studio = [], people = [], lang = "ru", open = false, idx = -1, showAll = false;
    const au = new Audio(); au.preload = "none";

    const ico = el("button", "muz-ico"); ico.type = "button";
    ico.append(el("span", "em", t.ico), el("span", null, t.name));
    const box = el("div", "muz-box"); box.hidden = true;
    const h = el("h3", null, t.ico + " " + t.name);
    const x = el("button", "muz-x", "✕"); x.type = "button"; x.setAttribute("aria-label", "Закрыть");
    const hd = el("div", "muz-hd"); hd.append(h, x);
    const sub = el("p", "muz-sub", t.sub);
    const langs = el("div", "muz-langs");
    const more = el("button", "muz-more", "Показать все языки"); more.type = "button";
    const list = el("ul", "muz-list");
    const bar = el("div", "muz-bar");
    const bPlay = el("button", "go", "▶ Играть подряд"); bPlay.type = "button";
    const bNext = el("button", null, "⏭ Следующая"); bNext.type = "button";
    const loop = el("span", "muz-note", "🔁 играет по кругу");
    bar.append(bPlay, bNext, loop);
    const note = el("p", "muz-note", side === "light"
      ? "Только о любви, о близких и поздравления — с Новым годом, с днём рождения. Ни политики, ни споров: Стена для тёплых слов."
      : "Тихие песни памяти о тех, кого с нами больше нет. Без политики и без споров — только память и благодарность.");
    const add = el("a", "muz-add", t.add);
    add.href = "/nbn-zerkalo/stena/pesni-lyudi/?side=" + side;
    const addNote = el("p", "muz-note", "Сначала оставь своё признание или поздравление на Стене, потом загрузи песню. Мы её послушаем, и она встанет в плейлист своего языка.");
    box.append(hd, sub, langs, more, list, bar, au, note, add, addNote);
    host.append(ico, box);

    const all = () => studio.concat(people);
    const byLang = (l) => all().filter((s) => s.l === l);
    const counts = () => { const m = {}; all().forEach((s) => { m[s.l] = (m[s.l] || 0) + 1; }); return m; };

    function drawLangs() {
      const c = counts();
      const have = Object.keys(c).sort((a, b) => c[b] - c[a]);
      const rest = (showAll ? Object.keys(LN) : TOP).filter((l) => !have.includes(l));
      langs.textContent = "";
      have.concat(rest).forEach((l) => {
        const nm = LN[l] || ["🌍", l];
        const b = el("button", "muz-lang" + (l === lang ? " on" : "") + ((c[l] || 0) ? "" : " zero"));
        b.type = "button";
        b.append(document.createTextNode(nm[0] + (l === "none" ? " " : " на ") + nm[1] + " "), el("span", "n", String(c[l] || 0)));
        b.onclick = () => { lang = l; drawLangs(); drawList(); };
        langs.appendChild(b);
      });
      more.textContent = showAll ? "Показать меньше языков" : "Показать все языки";
    }

    function drawList() {
      const rows = byLang(lang);
      list.textContent = "";
      if (!rows.length) { const li = el("li", "muz-note", t.empty); list.appendChild(li); bPlay.disabled = true; bNext.disabled = true; return; }
      bPlay.disabled = false; bNext.disabled = false;
      rows.forEach((s, i) => {
        const li = el("li", "muz-tr" + (i === idx ? " on" : ""));
        li.append(el("span", "p", i === idx && !au.paused ? "❚❚" : "▶"));
        const tt = el("span", "tt"); tt.append(el("b", null, s.t), el("span", null, s.au || ""));
        li.appendChild(tt);
        li.onclick = () => { if (i === idx && !au.paused) { au.pause(); drawList(); } else play(i); };
        list.appendChild(li);
      });
    }

    function play(i) {
      const rows = byLang(lang); if (!rows.length) return;
      idx = ((i % rows.length) + rows.length) % rows.length;
      au.src = rows[idx].a; au.play().catch(() => {});
      drawList();
    }
    au.onended = () => play(idx + 1);          // по кругу
    au.onplay = drawList; au.onpause = drawList;
    bPlay.onclick = () => { if (!au.paused) { au.pause(); return; } play(idx < 0 ? 0 : idx); };
    bNext.onclick = () => play(idx + 1);
    more.onclick = () => { showAll = !showAll; drawLangs(); };

    x.onclick = () => { open = false; box.hidden = true; au.pause(); };
    ico.onclick = async () => {
      open = !open; box.hidden = !open;
      if (open) document.querySelectorAll(".muz-box").forEach((o) => { if (o !== box) o.hidden = true; });
      if (!open || studio.length || people.length) return;
      try { const j = await (await fetch("/nbn-zerkalo/stena/muzyka.json")).json(); studio = (j[side] || []).map((s) => ({...s})); } catch (e) { studio = []; }
      try {
        const j = await (await fetch("/api/pesni-lyudi?side=" + side)).json();
        people = (j.songs || []).map((s) => ({ id: s.id, t: s.title, au: s.author, l: s.lang, a: "/api/pesni-lyudi?audio=" + s.id }));
      } catch (e) { people = []; }
      const c = counts(); if (!c[lang]) { const first = Object.keys(c)[0]; if (first) lang = first; }
      drawLangs(); drawList();
    };
  }

  function init() { css(); document.querySelectorAll(".muz").forEach((h) => { if (!h.dataset.ready) { h.dataset.ready = "1"; build(h); } }); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();

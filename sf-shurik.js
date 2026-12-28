// Studio Factura: Шурик — незримый помощник Жоры обрёл свой образ.
// 1) Рядом с каждым портретом Жоры появляется Шурик. 2) На главной — карточка Шурика с вопросом для детей.
(() => {
  if (window.__sfShurik || document.documentElement.classList.contains("in-win")) return; window.__sfShurik = 1;
  const css = document.createElement("style");
  css.textContent = `.zh-duo{display:inline-flex;align-items:flex-end;gap:2px;vertical-align:middle}
.zh-duo>img{flex:none}.zh-duo .sh-pal{width:auto!important;max-width:none!important;object-fit:contain!important;border:0!important;border-radius:0!important;background:none!important;box-shadow:none!important;filter:drop-shadow(0 4px 8px #0006);margin-left:-6px}
.sh-card{display:grid;grid-template-columns:1fr;gap:18px;align-items:center;margin:18px auto;max-width:1180px;padding:18px 20px;border-radius:20px;background:linear-gradient(135deg,#1c2433,#2a2218);color:#f3ecdf;border:1px solid #d9b25a;box-shadow:0 10px 30px -12px #000a}
.sh-card img{width:150px;height:auto;filter:drop-shadow(0 8px 16px #000a)}
.sh-card h2{margin:0;font:800 1.3rem/1.2 var(--display,system-ui);color:#f6cf63}.sh-card p{margin:6px 0 0;font-size:.97rem;line-height:1.55}
.sh-card .sh-q{margin-top:10px;border:1px dashed #d9b25a;border-radius:14px;padding:10px 12px;background:#0006}
.sh-card .sh-q b{color:#f6cf63}.sh-mk{display:grid;gap:8px;margin:6px 0}.sh-mk .shr{display:grid;gap:4px;min-width:0;max-width:100%}.sh-mk{min-width:0;max-width:100%}.sh-mk .shr>span{font-weight:800;font-size:.9rem;color:#f6cf63}.sh-card .sh-mk .shc{justify-content:center!important;position:static!important;width:auto!important;max-width:100%!important;min-width:0!important;box-sizing:border-box!important;border:0!important;padding:0!important;margin:0!important;background:none!important;box-shadow:none!important;height:auto!important;overflow:visible!important;display:flex!important;flex-direction:row!important;flex-wrap:wrap!important;gap:5px!important;align-items:center!important}.sh-card .sh-mk .shc button{position:static!important;inset:auto!important;transform:none!important;float:none!important;height:auto!important;display:inline-block!important;width:auto!important;min-width:0!important;margin:0!important;box-shadow:none!important;border:1px solid #d9b25a88!important;background:#0005!important;color:#ece6d8!important;border-radius:999px!important;padding:3px 9px!important;font:700 12.5px/1.3 system-ui,sans-serif!important;cursor:pointer;text-transform:none!important;letter-spacing:0!important}.sh-card .sh-mk .shc button[aria-pressed="true"]{background:#f6cf63!important;color:#1a1406!important;border-color:#f6cf63!important}.sh-mk input{border:1px solid #d9b25a88;background:#0007;color:#ece6d8;border-radius:10px;padding:7px 10px;font:600 .92rem inherit;width:100%;box-sizing:border-box}.sh-card .sh-mk .rnd{width:auto!important;justify-self:start;border:0;border-radius:999px;background:#5bc0d4;color:#06222a;font:800 .88rem inherit;padding:6px 14px;cursor:pointer}.sh-card pre{margin:6px 0 8px;white-space:pre-wrap;font:600 .9rem/1.45 ui-monospace,Menlo,Consolas,monospace;color:#ece6d8}
.sh-card button,.sh-card a.sh-3d{border:0;border-radius:999px;padding:9px 14px;font:800 .9rem system-ui,sans-serif;background:#f6cf63;color:#1d1a14;cursor:pointer;text-decoration:none;display:inline-block;margin:4px 6px 0 0}
.sh-card .sh-mk .shc{justify-content:stretch!important;gap:7px!important}.sh-card .sh-mk .shc button{flex:1 1 auto!important;text-align:center!important;padding:9px 14px!important;min-height:42px!important;font-size:.95rem!important;line-height:1.2!important}
.sh-card.sh-col{padding:12px 16px;gap:0}.sh-card.sh-col>div>:not(h2){display:none}.sh-card.sh-col h2{margin:0}
.sh-card h2.sh-tg{cursor:pointer;display:flex;align-items:center;gap:8px;-webkit-tap-highlight-color:transparent}.sh-card h2.sh-tg::after{content:"⌄";margin-left:auto;font-size:26px;line-height:1;transition:transform .2s;color:#f6cf63}.sh-card:not(.sh-col) h2.sh-tg::after{transform:rotate(180deg)}
.sh-card .sh-tip{display:none;font-weight:600;font-size:.82rem;opacity:.75;margin:2px 0 0}.sh-card.sh-col .sh-tip{display:block}
a.dz-big{display:flex;align-items:center;gap:14px;max-width:1180px;margin:14px auto;padding:18px 22px;border-radius:22px;text-decoration:none;color:#1d1406;background:linear-gradient(135deg,#f6cf63,#e8a33a);box-shadow:0 10px 26px #0006,inset 0 0 0 2px #fff4;font-family:system-ui,sans-serif}
a.dz-big:hover,a.dz-big:focus-visible{filter:brightness(1.06);outline:3px solid #fff8;outline-offset:2px}
a.dz-big .dz-i{font-size:42px;line-height:1;flex:none}a.dz-big b{display:block;font:900 clamp(1.35rem,5vw,1.9rem)/1.1 system-ui,sans-serif}a.dz-big small{display:block;margin-top:4px;font:700 .95rem/1.35 system-ui,sans-serif;opacity:.85}a.dz-big .dz-go{margin-left:auto;font-size:30px;font-weight:900;flex:none}
@media(max-width:600px){a.dz-big{padding:16px;margin-left:12px;margin-right:12px}a.dz-big .dz-i{font-size:34px}}
@media(max-width:600px){.sh-card{grid-template-columns:1fr;text-align:center}.sh-card img{margin:0 auto;width:120px}}`;
  document.head.append(css);
  const SRC = "/nbn-zerkalo/img/shurik.webp";
  function pair() {
    document.querySelectorAll('section.zh > img[src*="zhora-home.webp"]').forEach((z) => {
      if (z.closest(".zh-duo") || z.closest(".battle-top,.rail,#sf-splash")) return;
      const r = z.getBoundingClientRect(); if (r.width && r.width < 30) return;
      const w = document.createElement("span"); w.className = "zh-duo";
      z.replaceWith(w); w.append(z);
      const s = document.createElement("img"); s.className = "sh-pal"; s.src = SRC; s.alt = "Шурик — незримый помощник Жоры"; s.title = "Шурик — незримый помощник Жоры обрёл свой образ";
      w.append(s);
      const fit = () => { const h = z.getBoundingClientRect().height || z.offsetHeight; if (h) s.style.setProperty("height", Math.round(h * 0.9) + "px", "important"); };
      fit(); z.addEventListener("load", fit); addEventListener("resize", fit); setTimeout(fit, 800);
    });
  }
  const QLT = "Labas! Įsivaizduok, kad esi animacinis herojus. Kaip atrodytum? Apibūdink save: kokios tu spalvos ir formos, ką laikai rankose, koks tavo veidas. O tada parašyk promptą anglų kalba paveikslėlių generatoriui, kad galėčiau tave nupiešti.";
  const Q0 = "Привет! Представь, что ты мультяшный герой. Как бы ты выглядел? Опиши себя: какого ты цвета и формы, что держишь в руках, какое у тебя лицо. А потом напиши задумку на английском для генератора картинок, чтобы я мог нарисовать тебя.";
  function card() {
    if (document.querySelector(".sh-card")) return true;
    const a = document.querySelector(".edl") || document.querySelector(".tips-duo"); if (!a) return false;
    const c = document.createElement("section"); c.className = "sh-card"; c.setAttribute("aria-label", "Шурик — незримый помощник");
    c.innerHTML = `<div><h2><img class="sh-ico" src="/nbn-zerkalo/img/ii-robot.webp" alt="" width="40" height="40" style="width:40px;height:40px;border-radius:10px;vertical-align:middle;margin-right:8px;display:inline-block;border:0;box-shadow:none;filter:none;margin-left:0;aspect-ratio:auto">Незримый помощник обрёл свой образ</h2><p>В Claude — своя Вселенная безликих помощников. С вашей помощью они обретают образ. Жора нашёл в одном из чатов своего друга — <b>Шурика</b>. Он не просто друг, а член команды: строит этот сайт по описаниям Жоры, делает презентации на разных языках, переводит на десятки языков, собирает ролики, пишет задумки и записывает истории в книгу.</p><div class="sh-q"><b>Создайте своего героя вместе с вашим помощником!</b><p style="margin:6px 0;font-size:.92rem">Ответьте на несколько вопросов — и помощник в вашем чате придумает героя <i>вместе с вами</i>: он предложит идеи, расспросит вас, и вы выберете образ вдвоём. Так ни один герой не повторит Шурика, Лялю или чужого друга.</p><div class="sh-mk"></div><pre></pre><button type="button" class="sh-copy" data-free="1">Скопировать вопрос</button><a class="sh-3d" href="/nbn-zerkalo/figurki/#shurik" data-free="1">🧊 Покрутить Шурика в 3D</a></div><p style="margin-top:10px;font-weight:800;color:#f6cf63">🤝 А главное — не забывайте своих живых друзей. Шурик напоминает о них: если вы о них забудете, он очень расстроится!</p><p style="font-size:.88rem;opacity:.8">Каждый чат ответит по-своему — у каждого получится свой герой. Детям — вместе с родителями.</p></div>`;
    const MK = [
      ["k", "Кем будет ваш герой?", [["🧞 джинн из лампы","lempos džinas","a genie from a magic lamp"],["🎩 полководец, как Наполеон","karvedys kaip Napoleonas","a famous general like Napoleon"],["🧙 волшебник","burtininkas","a wizard"],["🛡 рыцарь","riteris","a knight"],["🏴‍☠️ пират","piratas","a pirate"],["🧚 фея","fėja","a fairy"],["🐉 добрый дракончик","gerasis drakoniukas","a kind little dragon"],["🚀 космонавт","kosmonautas","an astronaut"],["⚓ морской капитан","jūrų kapitonas","a sea captain"],["🦉 мудрая сова","išmintinga pelėda","a wise owl"],["🌳 лесной дух","miško dvasia","a forest spirit"],["👑 сказочный король","pasakų karalius","a fairy-tale king"],["🎭 артист цирка","cirko artistas","a circus performer"],["🐾 как мой питомец","kaip mano augintinis","like my pet"],["🧑‍🤝‍🧑 похож на моего друга","panašus į mano draugą","like my friend"],["📖 герой из книжки","knygos herojus","a book character"],["🦾 андроид","androidas","an android"]]],
      ["c", "Какой у него характер?", [["😄 весёлый шутник","linksmas juokdarys"],["🧘 мудрый и спокойный","išmintingas ir ramus"],["🦁 смелый","drąsus"],["🤗 нежный и заботливый","švelnus ir rūpestingas"],["😜 озорной","išdykęs"],["🎓 строгий учитель","griežtas mokytojas"]]],
      ["h", "Чем он вам помогает?", [["📚 учёба","mokslai"],["🎵 музыка и творчество","muzika ir kūryba"],["💼 работа и дела","darbas ir reikalai"],["🌙 сказки детям","pasakos vaikams"],["🧭 путешествия","kelionės"],["🏡 дом и семья","namai ir šeima"]]],
      ["col", "Любимый цвет", [["💛 золотой","auksinė"],["💙 синий","mėlyna"],["💚 зелёный","žalia"],["❤️ красный","raudona"],["💜 фиолетовый","violetinė"],["🤍 белый","balta"],["🌈 все цвета радуги","visos vaivorykštės spalvos"]]]
    ];
    const pick = {}; const mk = c.querySelector(".sh-mk");
    mk.innerHTML = MK.map(([id, title, opts]) => `<div class="shr"><span>${title}</span><div class="shc" data-g="${id}">${opts.map((o, i) => `<button type="button" data-free="1" data-n="${i}" aria-pressed="false">${o[0]}</button>`).join("")}</div></div>`).join("") + `<div class="shr"><span>Своя деталь или идея (по желанию)</span><input class="mk-x" maxlength="120" placeholder="Например: шляпа с пером, любит пироги, говорит стихами"></div><button type="button" class="rnd" data-free="1">🎲 Удиви меня</button>`;
    const LT = () => window.SFLang && SFLang.lang === "lt";
    const lab = (id) => { const o = MK.find(m => m[0] === id)[2][pick[id]]; if (!o) return ""; return LT() ? o[1] : o[0].replace(/^\S+\s/, ""); };
    const q = () => {
      const x = (mk.querySelector(".mk-x").value || "").trim(), any = Object.keys(pick).length || x;
      if (LT()) return any
        ? `Labas! Sukurkime kartu tavo animacinį personažą — ne bet kokį, o mūsų bendrą. Mano norai: ${[lab("k") && "tu esi " + lab("k"), lab("c") && "charakteris — " + lab("c"), lab("h") && "padedi man: " + lab("h"), lab("col") && "mėgstama spalva — " + lab("col"), x && "detalė: " + x].filter(Boolean).join("; ")}.${extra()}\n\nSvarbu: tu nesi robotas Šurikas su ausinėmis ir ne mergaitė robotė Lialia su teptuku iš Studio Factura svetainės ir neturi būti į juos panašus. Sugalvok ką nors savito: vardą, ypatingą detalę, mėgstamą posakį.\n\nKaip kursime: 1) pasiūlyk man 3 skirtingus savo atvaizdo variantus po 2–3 sakinius; 2) užduok man 2–3 klausimus apie mane, kad personažas būtų tikrai mano; 3) kai pasirinksiu, aprašyk galutinį atvaizdą ir parašyk promptą anglų kalba paveikslėlių generatoriui su vertimu į lietuvių kalbą.`
        : QLT;
      return any
        ? `Привет! Давай создадим твой образ вместе — не какого-нибудь мультяшного героя, а нашего общего. Мои пожелания: ${[lab("k") && "ты — " + lab("k"), lab("c") && "характер — " + lab("c"), lab("h") && "помогаешь мне: " + lab("h"), lab("col") && "любимый цвет — " + lab("col"), x && "деталь: " + x].filter(Boolean).join("; ")}.${extra()}\n\nВажно: ты не робот Шурик с наушниками и не девочка-робот Ляля с кисточкой с сайта Studio Factura и не должен быть на них похож. Придумай что-то своё, неповторимое: имя, особую деталь, любимую фразу.\n\nКак будем создавать: 1) предложи мне 3 разных варианта своего образа, по 2–3 предложения; 2) задай мне 2–3 вопроса обо мне, чтобы герой был по-настоящему моим; 3) когда я выберу, опиши итоговый образ и напиши задумку на английском для генератора картинок, а под ним — перевод на русский.`
        : Q0;
    };
    const SP = {13: ["Я хочу, чтобы ты был похож на моего верного друга-питомца (может быть, он уже ушёл). Сначала расспроси меня о нём: кто он, какой породы и окраса, какой был характер, что любил, — и сохрани в образе его узнаваемые черты.", "Noriu, kad būtum panašus į mano ištikimą augintinį (galbūt jo jau nebėra). Pirmiausia paklausk manęs apie jį: kas jis, kokios veislės ir spalvos, koks buvo charakteris, ką mėgo, — ir išsaugok atvaizde jo atpažįstamus bruožus."], 14: ["Я хочу, чтобы ты был похож на моего друга. Сначала попроси меня описать его: внешность, характер, любимые словечки и дела.", "Noriu, kad būtum panašus į mano draugą. Pirmiausia paprašyk, kad jį apibūdinčiau: išvaizdą, charakterį, mėgstamus žodelius ir užsiėmimus."], 15: ["Я хочу героя по мотивам персонажа из любимой книжки. Спроси меня, какая это книжка и какой герой, и придумай образ в его духе, но свой, а не копию.", "Noriu herojaus pagal mėgstamos knygos personažą. Paklausk, kokia tai knyga ir koks herojus, ir sugalvok atvaizdą jo dvasia, bet savitą, ne kopiją."]};
    const extra = () => { const o = SP[pick.k]; return o ? "\n\n" + (LT() ? o[1] : o[0]) : ""; };
    const pre = c.querySelector("pre"); const upd = () => pre.textContent = q(); upd(); setTimeout(upd, 2500);
    mk.querySelectorAll(".shc").forEach(g => g.querySelectorAll("button").forEach(bt => bt.onclick = () => { const id = g.dataset.g, i = +bt.dataset.n; if (pick[id] === i) delete pick[id]; else pick[id] = i; g.querySelectorAll("button").forEach(z => z.setAttribute("aria-pressed", String(pick[id] === +z.dataset.n))); upd(); }));
    mk.querySelector(".mk-x").oninput = upd;
    mk.querySelector(".rnd").onclick = () => { MK.forEach(([id, , o]) => { pick[id] = Math.floor(Math.random() * o.length); const g = mk.querySelector(`.shc[data-g="${id}"]`); g.querySelectorAll("button").forEach(z => z.setAttribute("aria-pressed", String(pick[id] === +z.dataset.n))); }); upd(); };
    const b = c.querySelector(".sh-copy"); b.onclick = async () => { try { pre.textContent = q(); await navigator.clipboard.writeText(q()); b.textContent = "Скопировано ✓"; } catch { b.textContent = "Выделите текст выше"; } setTimeout(() => b.textContent = "Скопировать вопрос", 1600); };
    // свёрнуто по умолчанию: виден только заголовок, по клику разворачивается вся плашка
    { const h = c.querySelector("h2"); c.classList.add("sh-col"); h.classList.add("sh-tg"); h.setAttribute("role", "button"); h.setAttribute("tabindex", "0"); h.setAttribute("aria-expanded", "false");
      const tip = document.createElement("p"); tip.className = "sh-tip"; tip.textContent = "Нажмите, чтобы развернуть"; h.parentNode.insertBefore(tip, h.nextSibling);
      const tg = () => { const col = c.classList.toggle("sh-col"); h.setAttribute("aria-expanded", String(!col)); };
      h.onclick = tg; h.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tg(); } }; }
    a.after(c); return true;
  }
  // большая кнопка «Вселенная дизайна» на главной
  function dz() {
    if (location.pathname !== "/" && location.pathname !== "/nbn-zerkalo/index.html") return;
    if (document.querySelector("a.dz-big")) return;
    const a = document.querySelector(".topbar .brand-row"); if (!a) return;
    const l = document.createElement("a"); l.className = "dz-big"; l.href = "/nbn-zerkalo/dizain/"; l.setAttribute("data-free", "1");
    l.innerHTML = '<span class="dz-i" aria-hidden="true">🎨</span><span><b>Вселенная дизайна</b><small>Здесь можно делать всё: рисовать, оформлять, готовить картинки и макеты в одном месте</small></span><span class="dz-go" aria-hidden="true">→</span>';
    a.after(l);
  }
  const go = () => { pair(); card(); dz(); };
  new MutationObserver(() => { if (go.t) return; go.t = setTimeout(() => { go.t = 0; go(); }, 250); }).observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
})();

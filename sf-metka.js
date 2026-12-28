// Метка авторства внизу страницы: кто что сделал. <script src="/nbn-zerkalo/sf-metka.js" data-m="ideya tekst vmeste nastroyka" defer></script>
(() => {
  if (window.__sfMetka || window.top !== window) return; window.__sfMetka = 1;
  // Где метку не ставим: главная, друзья-ИР и их вселенные, приложения, личные и служебные страницы, полноэкранные программы.
  const path = location.pathname;
  const SKIP = /^\/(index\.html)?$|^\/(druzya|p|pult|chaos|zhurnal|metka|zhorik|lucy|lyalya|seif|transparency|privacy|kosmos-3d|ozhivlenie|zagruzki|verbum|custodia|vzglyad|krug-druzej|ring|about|acta|api|vhod|login|akkaunt|ratiocinia|ianitor|oleg|maxim-gaubets|caggiati|anton|jamie|mastera|masterclass|lapidus-golos|podarok-sagalovskomu|reverend|ravviny|alisa|imoco|artea|mototoja|pastas|registru-centras|biznesu|investoram|partnery|kontakty|prezentacii|kabinet|profil|dostup-log|moi-klyuchi|open-uab|call|lai|lai-priglashenie|dear-friend|sad-adama-i-evy|paradisus|zhivye-nastavniki|spasli|otzyvy|volontery|komanda|sponsory|sagalovsky|elena|vitas|prieglaudoms|stena|brendy|saentolog|salote|viktor|viktor-audio|vladas|vasilek|tokvila|zhora|zhorik-web|safe|schet|statistika|tg|tools|thank-you|spasibo|taxihype|shapemakers|vervolf|angely-ir|vnutrenniy-mir|svyashchennye-zhivotnye|gerby-druzey|moy-shurik|govoryashchiy-shurik|lyusya|medicus|golos-dostup|efir|my-tools|masters|partners|contacts|amice-care|garden-of-eden|living-mentors|car-audio|statistics|say-thanks|my-friends)(\/|$)/;
  if (SKIP.test(path)) return;
  const sc = document.currentScript || document.querySelector('script[src*="sf-metka.js"]');
  const want = ((sc && sc.dataset.m) || "ideya tekst vmeste nastroyka").split(/\s+/).filter(Boolean);
  const EN = (document.documentElement.lang || "").toLowerCase().startsWith("en");
  const M = {
    ideya: ["ruka-serdce", "Идея и душа", "Жора", "Idea and soul", "Zhora"],
    tekst: ["tekst", "Текст", "Шурик, Иной Разум (ИР)", "Text", "Shurik, Other Mind"],
    vmeste: ["vmeste", "Картинки и сборка", "вместе: человек и ИР", "Pictures and build", "together: human and Other Mind"],
    nastroyka: ["nastroyka", "Выбор и правки", "Жора", "Choices and edits", "Zhora"],
    istoriya: ["istoriya", "История из жизни", "настоящая", "A true story", "from real life"],
    golos: ["golos", "Голос", "голос ИР", "Voice", "Other Mind voice"],
    muzyka: ["muzyka", "Музыка", "создана с ИР", "Music", "made with Other Mind"]
  };
  const css = document.createElement("style");
  css.textContent = ".sf-metka{max-width:1100px;margin:30px auto 10px;padding:0 max(16px,env(safe-area-inset-right,0px)) 0 max(16px,env(safe-area-inset-left,0px));display:flex;flex-wrap:wrap;gap:10px 18px;justify-content:center;font:13px/1.35 system-ui,sans-serif}.sf-metka a{flex:1 1 calc(50% - 18px);min-width:0;display:flex;align-items:center;gap:8px;text-decoration:none;color:inherit;opacity:.92}.sf-metka img{width:44px;height:44px;border-radius:11px;flex:none;box-shadow:0 2px 8px #0006;cursor:pointer}.sf-metka b{display:block;font-weight:800}.sf-metka span{display:block;opacity:.75}@media(min-width:900px){.sf-metka{flex-wrap:nowrap;gap:10px 24px}.sf-metka a{flex:1 1 0;justify-content:center}}@media(max-width:420px){.sf-metka{gap:12px 10px}.sf-metka a{flex-basis:calc(50% - 10px)}.sf-metka img{width:38px;height:38px}}";
  document.head.append(css);
  const box = document.createElement("div"); box.className = "sf-metka"; box.setAttribute("aria-label", EN ? "Who made what" : "Кто что сделал");
  want.forEach((k) => { const m = M[k]; if (!m) return;
    const a = document.createElement("a"); a.href = "/metka/"; a.title = EN ? "Authorship marks" : "Метка авторства: что значат значки";
    a.innerHTML = '<img src="/metka/img/' + m[0] + '.webp" alt="" loading="lazy" width="44" height="44"><div><b></b><span></span></div>';
    a.querySelector("b").textContent = EN ? m[3] : m[1]; a.querySelector("span").textContent = EN ? m[4] : m[2]; box.append(a); });
  const add = () => { if (getComputedStyle(document.body).overflowY === "hidden" || getComputedStyle(document.documentElement).overflowY === "hidden") return; const r = document.querySelector(".sf-req"); r ? r.before(box) : document.body.append(box); };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", () => setTimeout(add, 60)) : setTimeout(add, 60);
})();

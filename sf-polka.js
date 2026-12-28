// «Полочка»: все питомцы в 3D рядом, в настоящем размере. Размер ➖➕, перетаскивание меняет местами.
(()=>{const at=document.getElementById("letopis");if(!at)return;const KO="sf-polka-order";
const sec=document.createElement("section");sec.id="polka";sec.setAttribute("aria-label","Полочка: все питомцы вместе");
sec.innerHTML=`<h2>🏛 Полочка — все вместе</h2><p class="phint">Все наши друзья рядом, в настоящем размере. <b>➖ ➕</b> — сделать меньше или больше, <b>✋</b> — потяни за фигурку и поставь на другое место (или стрелками ◀ ▶). Запоминается на этом устройстве.</p><div class="pl" role="list"></div><div class="pbar"><button type="button" data-rs>↺ Размеры как было</button><button type="button" data-ro>↺ Порядок как было</button></div>`;
const css=document.createElement("style");css.textContent=`#polka{margin:28px auto;max-width:1200px;display:grid;gap:10px}#polka h2{margin:0;text-align:center}#polka .phint{margin:0 auto;max-width:70ch;text-align:center;color:var(--muted,#bbb);font-size:.95rem}
#polka .pl{display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-end;gap:12px;padding:14px 10px;border-radius:18px;background:#0e0c0b;border-bottom:10px solid #5a3e24;box-shadow:inset 0 -6px 12px #0008}
#polka .it{width:150px;display:grid;justify-items:center;gap:4px;padding:0 0 8px;border-radius:14px;background:radial-gradient(ellipse at 50% 40%,#2c2622,#141110 75%);border:1px solid #f6cb5c2e;box-shadow:0 4px 10px #0007;overflow:hidden;touch-action:none;cursor:grab;user-select:none;position:relative}#polka .it.drag{opacity:.5;outline:2px dashed #f6cb5c}#polka .it.ov{outline:2px solid #f6cb5c}
#polka model-viewer{width:150px;height:180px;--poster-color:transparent;background:transparent;pointer-events:none}
#polka .nm{font-weight:800;color:#f6cb5c;font-size:14px}#polka .ct{display:grid;grid-template-columns:repeat(3,auto);gap:3px 4px;align-items:center;justify-items:center}#polka .ct [data-m="l"]{grid-column:1;grid-row:2}#polka .ct [data-m="r"]{grid-column:3;grid-row:2}#polka .ct button,#polka .pbar button{border:1px solid #f6cb5c77;background:#0006;color:#f6cb5c;border-radius:999px;min-width:28px;height:28px;font:800 13px inherit;cursor:pointer;padding:0 6px}#polka .ct span{font-size:12px;opacity:.8;min-width:38px;text-align:center}
#polka .pbar{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}@media(max-width:420px){#polka .it{width:44vw}#polka model-viewer{width:44vw;height:56vw}}`;
document.head.append(css);at.before(sec);const pl=sec.querySelector(".pl");
const nm=x=>x.dataset.n;const items=()=>[...pl.children];
function save(){const o=items().map(nm);try{localStorage.setItem(KO,JSON.stringify(o))}catch{}
 // тот же порядок и для карточек вверху (они хранят свой порядок в sf-kam-order)
 const g=document.getElementById("g0");if(!g)return;let co=[];try{co=JSON.parse(localStorage.getItem("sf-kam-order")||"[]")||[]}catch{}
 const cards=[...g.querySelectorAll(":scope>article.pb")],cn=a=>(a.querySelector("b")||{}).textContent?.trim()||"";if(!co.length)co=cards.map(cn);
 const set=new Set(o);const slots=co.map((n,i)=>set.has(n)?i:-1).filter(i=>i>=0);const no=co.slice();slots.forEach((pos,k)=>no[pos]=o[k]);
 try{localStorage.setItem("sf-kam-order",JSON.stringify(no))}catch{}const m=new Map(cards.map(a=>[cn(a),a]));no.forEach(n=>{const a=m.get(n);if(a){g.append(a);m.delete(n)}});m.forEach(a=>g.append(a));
 g.querySelectorAll(".onum").forEach((x,i)=>x.textContent=i+1)}
function lab(it){const f=(window.sf3dOwn&&window.sf3dOwn()[it.dataset.k])||1;it.querySelector(".ct span").textContent=Math.round(f*100)+"%"}
const KEY={"Вася":"vasya","Веня":"venya"};
fetch("/nbn-zerkalo/data/pitomcy.json?v=16").then(r=>r.json()).then(async d=>{const all=d.p||[];for(const q of all){if(!q.glb&&window.sfKam3d){try{const b=await window.sfKam3d(q.n);if(b){q._blob=URL.createObjectURL(b);q.glb=KEY[q.n]||q.img||"x"}}catch{}}}const L=all.filter(p=>p.glb);let ord=[];try{ord=JSON.parse(localStorage.getItem(KO)||"null")||JSON.parse(localStorage.getItem("sf-kam-order")||"[]")||[]}catch{}
 L.sort((a,b)=>{const i=ord.indexOf(a.n),j=ord.indexOf(b.n);return (i<0?99:i)-(j<0?99:j)});
 L.forEach(p=>{const k=(p.glb.match(/([a-z0-9-]+)(\.glb)?$/)||[])[1];if(!k)return;const it=document.createElement("div");it.className="it";it.setAttribute("role","listitem");it.dataset.n=p.n;it.dataset.k=k;
  it.innerHTML=`<model-viewer src="${p._blob||`/nbn-zerkalo/img/kameshki/3d/mini/${k}.glb?v=4`}" data-k="${k}" data-true loading="lazy" auto-rotate rotation-per-second="25deg" interaction-prompt="none" disable-zoom disable-pan disable-tap environment-image="neutral" exposure="1.15" shadow-intensity="0.7" camera-orbit="0deg 75deg auto" alt="${p.n} — 3D"></model-viewer><span class="nm">✋ ${p.n}</span><div class="ct"><button type="button" data-m="-" aria-label="Меньше">➖</button><span></span><button type="button" data-m="+" aria-label="Больше">➕</button><button type="button" data-m="l" aria-label="Левее">◀</button><button type="button" data-m="r" aria-label="Правее">▶</button></div>`;
  pl.append(it);lab(it)})});
pl.addEventListener("click",ev=>{const b=ev.target.closest("button");if(!b)return;const it=b.closest(".it"),k=it.dataset.k,m=b.dataset.m;
 if(m==="+"||m==="-"){let f=(window.sf3dOwn&&window.sf3dOwn()[k])||1;f=Math.max(.3,Math.min(3,Math.round((f+(m==="+"?.1:-.1))*10)/10));window.sf3dSet&&window.sf3dSet(k,f);lab(it)}
 if(m==="l"&&it.previousElementSibling){it.previousElementSibling.before(it);save()}if(m==="r"&&it.nextElementSibling){it.nextElementSibling.after(it);save()}});
let dr=null,ov=null,moved=false,sx=0,sy=0;
pl.addEventListener("pointerdown",ev=>{if(ev.target.closest("button"))return;const it=ev.target.closest(".it");if(!it)return;dr=it;moved=false;sx=ev.clientX;sy=ev.clientY;try{it.setPointerCapture(ev.pointerId)}catch{}});
pl.addEventListener("pointermove",ev=>{if(!dr)return;if(!moved&&Math.hypot(ev.clientX-sx,ev.clientY-sy)<8)return;moved=true;dr.classList.add("drag");ev.preventDefault();
 const t=document.elementsFromPoint(ev.clientX,ev.clientY).map(e=>e.closest&&e.closest("#polka .it")).find(e=>e&&e!==dr)||null;if(ov&&ov!==t)ov.classList.remove("ov");ov=t;if(t)t.classList.add("ov")});
const end=()=>{if(!dr)return;if(moved&&ov){const t=document.createElement("i");dr.before(t);ov.before(dr);t.replaceWith(ov);save()}
 dr.classList.remove("drag");ov&&ov.classList.remove("ov");dr=ov=null};
pl.addEventListener("pointerup",end);pl.addEventListener("pointercancel",end);
sec.querySelector("[data-rs]").onclick=()=>{try{localStorage.removeItem("sf-3d-size")}catch{}items().forEach(it=>{window.sf3dSet&&window.sf3dSet(it.dataset.k,1);lab(it)})};
sec.querySelector("[data-ro]").onclick=()=>{try{localStorage.removeItem(KO);localStorage.removeItem("sf-kam-order")}catch{}location.reload()};})();

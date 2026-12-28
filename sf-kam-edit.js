(()=>{const K="sf-kam-edit";const get=()=>{try{const o=JSON.parse(localStorage.getItem(K)||"{}");return o&&typeof o==="object"?o:{}}catch{return{}}};
const put=o=>{try{localStorage.setItem(K,JSON.stringify(o));return true}catch{alert&&0;return false}};
window.sfKamEdits=get;
const DB=()=>new Promise((ok,no)=>{try{const r=indexedDB.open("sf-kam-3d",1);r.onupgradeneeded=()=>r.result.createObjectStore("m");r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}catch(e){no(e)}});
const g3=async n=>{try{const d=await DB();return await new Promise(ok=>{const q=d.transaction("m").objectStore("m").get(n);q.onsuccess=()=>ok(q.result||null);q.onerror=()=>ok(null)})}catch{return null}};
const p3=async(n,b)=>{const d=await DB();return new Promise((ok,no)=>{const t=d.transaction("m","readwrite");b?t.objectStore("m").put(b,n):t.objectStore("m").delete(n);t.oncomplete=()=>ok(true);t.onerror=()=>no(t.error)})};
window.sfKam3d=n=>g3(n);
async function show3(a,n){const b=await g3(n);let mv=a.querySelector(".k3u");if(!b){if(mv)mv.remove();return}
 if(!window.customElements||!customElements.get("model-viewer")){if(!document.querySelector('script[src*="model-viewer"]')){const sc=document.createElement("script");sc.type="module";sc.src="https://cdn.jsdelivr.net/npm/@google/model-viewer@3.5.0/dist/model-viewer.min.js";document.head.append(sc)}}
 if(!mv){mv=document.createElement("model-viewer");mv.className="k3u";mv.setAttribute("disable-zoom","");mv.setAttribute("disable-pan","");mv.setAttribute("camera-orbit","0deg 75deg auto");mv.style.cursor="zoom-in";mv.title="Увеличить";mv.addEventListener("click",()=>{const z=document.getElementById("z3"),m=document.getElementById("z3m");if(!z||!m||!mv._u)return;const t=document.getElementById("z3t");if(t)t.textContent=n;m.innerHTML=`<model-viewer src="${mv._u}" camera-controls auto-rotate rotation-per-second="15deg" shadow-intensity="1" environment-image="neutral" exposure="1.1" ar alt="${n} в 3D"></model-viewer>`;z.hidden=false});mv.setAttribute("auto-rotate","");mv.setAttribute("ar","");mv.setAttribute("shadow-intensity","0.6");mv.setAttribute("environment-image","neutral");mv.setAttribute("exposure","1.15");mv.setAttribute("interaction-prompt","none");mv.setAttribute("rotation-per-second","25deg");{const NK={"Чикита":"chikita","Розита":"rozita","Банджи":"bandzhi","Вуди":"vudi","Балу":"balu","Долли":"dolli","Тинка":"tinka","Шурик":"shurik","Котя":"kotya","Вася":"vasya","Кузя":"kuzya","Арчи":"archi","Веня":"venya","Чика":"chika","Нафаня":"nafanya"};if(NK[n])mv.dataset.k=NK[n]}
  const duo=a.querySelector(".duo");
  if(duo){const st=duo.querySelector(".stone");mv.style.cssText="width:100%;aspect-ratio:4/5;height:auto;background:radial-gradient(#2a2420,#0d0b0a);border-radius:14px";if(st){st.style.display="none";st.after(mv)}else duo.append(mv)}
  else{mv.style.cssText="width:100%;height:180px;background:radial-gradient(#2a2420,#0d0b0a);border-radius:14px";const at=a.querySelector(".kph2")||a.querySelector(".stone");[a.querySelector(".kph2"),a.querySelector(".stone")].forEach(x=>x&&(x.style.display="none"));if(at)at.after(mv);else a.prepend(mv)}}
 if(mv._u)URL.revokeObjectURL(mv._u);mv._u=URL.createObjectURL(b);mv.src=mv._u;mv.alt=n+" — 3D"}
const css=document.createElement("style");css.textContent=`.keb{border:1px solid #f6cb5c77;background:#0005;color:#f6cb5c;border-radius:999px;padding:4px 12px;font:800 12.5px inherit;cursor:pointer;margin-top:6px}
.kem{position:fixed;inset:0;z-index:9999;background:#000b;display:flex;align-items:center;justify-content:center;padding:16px}
.kem .kb>*{flex-shrink:0}.kem .kb{background:#1a2620;border:1px solid #f6cb5c55;border-radius:18px;max-width:440px;width:100%;max-height:92vh;overflow:auto;padding:18px;color:#ece9e2;display:flex;flex-direction:column;gap:10px}
.kem h3{margin:0;color:#f6cb5c}.kem label{font-weight:700;font-size:14px;display:flex;flex-direction:column;gap:4px}
.kem input[type=text],.kem textarea{background:#0d1310;border:1px solid #3a4a40;border-radius:10px;color:#ece9e2;padding:8px 10px;font:15px inherit}
.kem textarea{min-height:90px}.kem .row{display:flex;gap:8px;flex-wrap:wrap}.kem .row>*{flex:1}
.kem button{border:0;border-radius:999px;padding:9px 16px;font:800 14px inherit;cursor:pointer}.kem .ok{background:#f6cb5c;color:#1a1406}.kem .no{background:#0005;color:#f6cb5c;border:1px solid #f6cb5c77}
.kem .pv{flex-shrink:0;display:flex;justify-content:center;background:#ffffff0d;border-radius:12px;min-height:120px;align-items:center}.kem .pv img{max-height:200px;max-width:100%}
.kem small{color:#a8a49b}.kph2{max-width:100%;max-height:150px;object-fit:contain;cursor:pointer;filter:drop-shadow(0 6px 14px #000a)}`;document.head.append(css);
function apply(a){const b=a.querySelector("b");if(!b)return;const n=b.textContent.trim(),e=get()[n];if(!e)return;
 const sm=a.querySelector("small"),p=a.querySelector("p");if(e.who&&sm)sm.textContent=e.who;if(e.life&&p)p.textContent=e.life;
 if(e.ph){const di=a.querySelector(".duo .im2");if(di){di.src=e.ph;di.style.objectFit="contain";return}let im=a.querySelector(".kph2");if(!im){const st=a.querySelector(".stone");im=document.createElement("img");im.className="kph2";im.alt=n;if(st){st.style.display="none";st.after(im)}else a.prepend(im)}im.src=e.ph}}
function load(f){return new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=r.result};r.onerror=no;r.readAsDataURL(f)})}
function small(c){const k=Math.min(1,420/Math.max(c.width,c.height)),o=document.createElement("canvas");o.width=Math.round(c.width*k);o.height=Math.round(c.height*k);o.getContext("2d").drawImage(c,0,0,o.width,o.height);let u=o.toDataURL("image/webp",.82);if(!u.startsWith("data:image/webp"))u=o.toDataURL("image/png");return u}
function edit(a){const n=a.querySelector("b").textContent.trim(),all=get(),e=all[n]||{};const sm=a.querySelector("small"),p=a.querySelector("p");
 const m=document.createElement("div");m.className="kem";m.innerHTML=`<div class="kb" role="dialog" aria-label="Изменить карточку"><h3>✏️ ${n}</h3>
 <label>📷 Фото питомца<input type="file" accept="image/*" data-f></label>
 <div class="row"><button class="no" type="button" data-card>🖼 Взять картинку с карточки</button></div>
 <label style="flex-direction:row;align-items:center;gap:8px;font-weight:600"><input type="checkbox" data-cut checked> Убрать фон (делается прямо в браузере)</label>
 <div class="pv" data-pv>${e.ph?`<img src="${e.ph}" alt="">`:"<small>Фото ещё нет</small>"}</div><small data-s></small>
 <div data-tools hidden style="display:flex;flex-direction:column;gap:8px">
  <label>Сколько фона убрать <input type="range" min="20" max="85" value="55" data-thr></label>
  <div class="row"><button class="no" type="button" data-m="erase">🧽 Стереть лишнее</button><button class="no" type="button" data-m="restore">🖌 Вернуть кусочек</button></div>
  <label data-bs hidden>Размер кисти <input type="range" min="4" max="60" value="18" data-bsz></label>
  <small data-bh hidden>Води пальцем или мышкой по картинке. Бледное — это то, что сейчас убрано.</small>
  <div class="row"><button class="no" type="button" data-orig>↩ Вернуть исходное фото</button><button class="no" type="button" data-redo>✨ Обрезать заново</button></div>
  <button class="no" type="button" data-tripo>⬜ Скачать картинку для Tripo (белый фон)</button>
 </div>
 <label>🧊 Готовая 3D-модель (GLB из Tripo)<input type="file" accept=".glb,model/gltf-binary" data-g></label><small data-gs></small>
 <label>Порода, какой он<input type="text" data-w></label>
 <div class="row"><label>Год рождения<input type="text" data-y1 inputmode="numeric"></label><label>Год ухода<input type="text" data-y2 inputmode="numeric"></label></div>
 <label>История жизни<textarea data-l></textarea></label>
 <small>Исходное фото хранится, поэтому обрезку можно поправить в любой момент. Всё сохраняется на этом устройстве. Чтобы фото и текст увидели все — пришли их Шурику.</small>
 <div class="row"><button class="ok" data-ok>Сохранить</button><button class="no" data-x>Отмена</button></div><button class="no" data-r>Вернуть карточку как было</button></div>`;
 document.body.append(m);const q=s=>m.querySelector(s);q("[data-w]").value=e.who||(sm?sm.textContent:"");q("[data-l]").value=e.life||(p?p.textContent:"");q("[data-y1]").value=e.y1||"";q("[data-y2]").value=e.y2||"";
 let ph=e.ph||"",glb=null,img=null,mc=null,ed=null,mode=null,origBlob=null,origNew=false;const st=q("[data-s]"),pv=q("[data-pv]"),tools=q("[data-tools]");
 g3(n).then(b=>{if(b)q("[data-gs]").textContent="✅ 3D уже загружена — можно заменить"});
 const thr=()=>q("[data-thr]").value/100;
 function plain(){const c=document.createElement("canvas");c.width=img.naturalWidth;c.height=img.naturalHeight;c.getContext("2d").drawImage(img,0,0);return c}
 function draw(){if(!img)return;if(mode&&mc){drawBrush();return}
  if(q("[data-cut]").checked&&mc){ph=small(SFPetCut.compose(img,mc,{thr:thr(),max:420,edits:ed}))}else ph=small(plain());pv.innerHTML=`<img src="${ph}" alt="">`}
 let bc=null;function drawBrush(){if(!bc){bc=document.createElement("canvas");bc.style.cssText="max-width:100%;max-height:300px;touch-action:none;cursor:crosshair;border-radius:10px";pv.innerHTML="";pv.append(bc);hook(bc)}
  const o=SFPetCut.compose(img,mc,{thr:thr(),max:ed.W,edits:ed,noCrop:true});bc.width=o.width;bc.height=o.height;const x=bc.getContext("2d");
  x.fillStyle="#ffffff";x.fillRect(0,0,bc.width,bc.height);x.globalAlpha=.28;x.drawImage(img,0,0,bc.width,bc.height);x.globalAlpha=1;x.drawImage(o,0,0)}
 function hook(c){let down=false;const pt=ev=>{const r=c.getBoundingClientRect();return[(ev.clientX-r.left)/r.width*ed.W,(ev.clientY-r.top)/r.height*ed.H]};
  const paint=ev=>{if(!down||!mode)return;ev.preventDefault();const[x0,y0]=pt(ev),k=ed.W/Math.max(1,c.getBoundingClientRect().width),R=q("[data-bsz]").value*k;
   const other=mode==="erase"?ed.restore:ed.erase;const g=ed[mode].getContext("2d");g.fillStyle="#000";g.beginPath();g.arc(x0,y0,R,0,7);g.fill();
   const h=other.getContext("2d");h.save();h.globalCompositeOperation="destination-out";h.beginPath();h.arc(x0,y0,R,0,7);h.fill();h.restore();
   if(!c._t){c._t=requestAnimationFrame(()=>{c._t=0;drawBrush()})}};
  c.addEventListener("pointerdown",ev=>{down=true;try{c.setPointerCapture(ev.pointerId)}catch{}paint(ev)});c.addEventListener("pointermove",paint);
  const up=()=>{down=false};c.addEventListener("pointerup",up);c.addEventListener("pointercancel",up)}
 function setMode(v){mode=mode===v?null:v;m.querySelectorAll("[data-m]").forEach(b=>{b.style.background=b.dataset.m===mode?"#f6cb5c":"";b.style.color=b.dataset.m===mode?"#1a1406":""});
  q("[data-bs]").hidden=q("[data-bh]").hidden=!mode;if(!mode){bc=null}draw()}
 m.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{if(!mc){st.textContent="Сначала включи «Убрать фон».";return}setMode(b.dataset.m)});
 async function cut(){if(!img)return;if(!q("[data-cut]").checked||!window.SFPetCut){mc=null;draw();st.textContent="✅ Фото без обрезки";return}
  st.textContent="✨ Убираю фон…";try{mc=await SFPetCut.mask(img,{mode:"fast"});ed=SFPetCut.newEdits(img);draw();st.textContent="✅ Готово. Если обрезало плохо — поправь ниже."}catch{mc=null;draw();st.textContent="Фон убрать не получилось — оставил фото как есть."}}
 async function useBlob(b,isNew){origBlob=b;origNew=isNew;st.textContent="Загружаю…";try{img=await load(b);tools.hidden=false;mode=null;bc=null;await cut()}catch{st.textContent="Не получилось открыть фото."}}
 q("[data-f]").onchange=ev=>{const f=ev.target.files[0];if(f)useBlob(f,true)};
 q("[data-card]").onclick=async()=>{const im=[...a.querySelectorAll("img")].find(x=>x.src&&!x.src.startsWith("data:")&&!x.classList.contains("kph2"))||a.querySelector("img");
  if(!im){st.textContent="На карточке нет картинки.";return}try{const r=await fetch(im.src);useBlob(await r.blob(),true)}catch{st.textContent="Не получилось взять картинку."}};
 q("[data-cut]").onchange=()=>{if(img){mode=null;bc=null;setMode(null);cut()}};
 q("[data-thr]").oninput=()=>{if(!q("[data-thr]")._t)q("[data-thr]")._t=setTimeout(()=>{q("[data-thr]")._t=0;draw()},120)};
 q("[data-orig]").onclick=()=>{if(!img)return;mode=null;bc=null;setMode(null);q("[data-cut]").checked=false;mc=null;draw();st.textContent="↩ Вернул исходное фото. Можно снова нажать «Обрезать заново»."};
 q("[data-redo]").onclick=()=>{if(!img)return;q("[data-cut]").checked=true;q("[data-thr]").value=55;mode=null;bc=null;setMode(null);cut()};
 q("[data-tripo]").onclick=()=>{if(!img)return;const o=mc?SFPetCut.compose(img,mc,{thr:thr(),max:1024,edits:ed}):plain();const S=1024,c=document.createElement("canvas");c.width=c.height=S;const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,S,S);
  const k=Math.min(S*.88/o.width,S*.88/o.height);const w=o.width*k,h=o.height*k;x.drawImage(o,(S-w)/2,(S-h)/2,w,h);c.toBlob(b=>{if(!b)return;const u=URL.createObjectURL(b),l=document.createElement("a");l.href=u;l.download=n+"-tripo.png";document.body.append(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)},"image/png")};
 g3(n+"#orig").then(b=>{if(b&&!img){useBlob(b,false).then(()=>{if(e.ph){ph=e.ph;pv.innerHTML=`<img src="${ph}" alt="">`;st.textContent="Исходное фото на месте — можно поправить обрезку."}})}});
 const close=()=>m.remove();q("[data-x]").onclick=close;m.onclick=ev=>{if(ev.target===m)close()};
 q("[data-g]").onchange=ev=>{const f=ev.target.files[0];if(!f)return;if(!/\.glb$/i.test(f.name)){q("[data-gs]").textContent="Нужен файл .glb — в Tripo выбери при скачивании формат GLB.";return}glb=f;q("[data-gs]").textContent="✅ "+f.name+" ("+Math.round(f.size/1048576*10)/10+" МБ) — нажми «Сохранить»"};
 q("[data-ok]").onclick=async()=>{if(mode){mode=null;bc=null;setMode(null)}if(glb){try{await p3(n,glb)}catch{q("[data-gs]").textContent="Не получилось сохранить 3D в этом браузере.";return}}
  if(origBlob&&origNew){try{await p3(n+"#orig",origBlob)}catch{}}
  const o=get();o[n]={ph,who:q("[data-w]").value.trim(),life:q("[data-l]").value.trim(),y1:q("[data-y1]").value.trim(),y2:q("[data-y2]").value.trim()};
  if(!put(o)){st.textContent="Не хватило места в браузере — попробуй фото поменьше.";return}apply(a);show3(a,n);if(window.sfLet)window.sfLet();close()};
 q("[data-r]").onclick=()=>{const o=get();delete o[n];put(o);Promise.all([p3(n,null),p3(n+"#orig",null)]).catch(()=>{}).finally(()=>location.reload())}}
function add(){document.querySelectorAll("article.pb").forEach(a=>{if(a.querySelector(".keb"))return;const b=a.querySelector("b");if(!b)return;const nm=b.textContent.trim();const tl=a.querySelector(".tools");if(tl&&!tl.querySelector(".k3b")){const site=!!tl.querySelector('[data-a="3"]');const u=document.createElement("button");u.type="button";u.className="k3b";u.textContent=site?"🧊 Загрузить свою 3D":"🧊 Загрузить 3D";const fi=document.createElement("input");fi.type="file";fi.accept=".glb,model/gltf-binary";fi.hidden=true;u.onclick=ev=>{ev.stopPropagation();fi.click()};fi.onchange=async()=>{const f=fi.files[0];if(!f)return;if(!/\.glb$/i.test(f.name)){u.textContent="Нужен файл .glb";setTimeout(()=>u.textContent="🧊 Загрузить 3D",2500);return}u.textContent="⏳ Загружаю…";try{await p3(nm,f);await show3(a,nm);u.textContent="✅ 3D загружена";(a._k3x||[]).forEach(x=>x.hidden=false)}catch{u.textContent="Не получилось сохранить"}setTimeout(()=>u.textContent="🧊 Заменить 3D",2500)};tl.append(u,fi);if(!site){const b3=document.createElement("button");b3.type="button";b3.className="k3x";b3.textContent="🧊 3D";b3.hidden=true;const bv=document.createElement("button");bv.type="button";bv.className="k3x";bv.textContent="🥽 VR";bv.hidden=true;
 const big=(ar)=>{const mv=a.querySelector(".k3u");if(!mv||!mv._u)return;mv.click();if(ar)setTimeout(()=>{const m=document.querySelector("#z3m model-viewer");if(m&&m.canActivateAR)m.activateAR();else{const h=document.querySelector("#z3 .zh");if(h)h.textContent="VR/AR работает на телефоне: открой эту страницу на смартфоне и нажми «🥽 VR» — фигурка появится у тебя в комнате"}},1200)};
 b3.onclick=ev=>{ev.stopPropagation();big(false)};bv.onclick=ev=>{ev.stopPropagation();big(true)};u.before(b3,bv);g3(nm).then(x=>{if(x){b3.hidden=bv.hidden=false;u.textContent="🧊 Заменить 3D"}});a._k3x=[b3,bv]}}const btn=document.createElement("button");btn.type="button";btn.className="keb oa2";btn.textContent="✏️ Фото и текст";btn.onclick=ev=>{ev.stopPropagation();edit(a)};a.append(btn);apply(a);show3(a,b.textContent.trim())})}
add();new MutationObserver(()=>add()).observe(document.body,{childList:true,subtree:true});})();

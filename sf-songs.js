/* Studio Factura: у каждой песни — «Скачать», «Поделиться», «В плейлист». Свой плейлист хранится на этом устройстве;
   плейлистом можно поделиться ссылкой (#pl=…), а друг сохранит его себе. */
(()=>{if(window.__sfSongs)return;window.__sfSongs=1;
const KEY="sf-playlist",$=(t,p,c)=>{const e=document.createElement(t);if(p)Object.assign(e,p);if(c)e.className=c;return e};
const css=$("style");css.textContent=`.sfsg{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 8px}
.sfsg button,.sfsg a{border:1px solid #f6cb5c66;background:#0005;color:#f6cb5c;border-radius:999px;height:36px;padding:0 12px;font:700 13px system-ui,sans-serif;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;gap:5px;touch-action:manipulation}
.sfsg .on{background:#f6cb5c;color:#241a08}
#sfpl-b{position:fixed;left:max(12px,env(safe-area-inset-left,0px));bottom:max(12px,env(safe-area-inset-bottom,0px));z-index:9000;border:0;border-radius:999px;padding:12px 16px;background:#f6cb5c;color:#241a08;font:800 14px system-ui,sans-serif;box-shadow:0 4px 18px #0008;cursor:pointer}
#sfpl{position:fixed;inset:auto 0 0 0;max-height:80vh;overflow:auto;z-index:9001;background:#16120d;color:#f2ece0;border-top:2px solid #f6cb5c;border-radius:18px 18px 0 0;padding:14px max(16px,env(safe-area-inset-left,0px)) 24px;font:14px/1.4 system-ui,sans-serif;display:none;box-shadow:0 -8px 30px #000a}
#sfpl.o{display:block}#sfpl h3{margin:0 0 8px;color:#f6cb5c;font-size:1.1rem}#sfpl .i{display:flex;gap:8px;align-items:center;padding:8px 0;border-bottom:1px solid #fff2}
#sfpl .i span{flex:1;min-width:0;overflow-wrap:anywhere}#sfpl .i.cur span{color:#f6cb5c;font-weight:800}
#sfpl button,#sfpl a.d{border:1px solid #f6cb5c66;background:#0005;color:#f6cb5c;border-radius:999px;min-height:34px;padding:0 12px;font:700 13px system-ui,sans-serif;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center}
#sfpl .bar{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}#sfpl .msg{color:#9fd69f;min-height:1.2em}`;document.head.append(css);
let list=[];const load=()=>{try{const v=JSON.parse(localStorage.getItem(KEY)||"[]");list=Array.isArray(v)?v.filter(x=>x&&typeof x.src==="string"):[]}catch{list=[]}};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(list))}catch{}};load();
const norm=s=>{try{const u=new URL(s,location.href);return u.origin===location.origin||/(^|\.)(studiofactura\.com|notetonote\.world)$/.test(u.hostname)?u.pathname:u.href}catch{return s}};
const okSrc=s=>typeof s==="string"&&/^\/[^/].*\.mp3$/i.test(s.split("?")[0]);
const fname=s=>decodeURIComponent((s.split("?")[0].split("/").pop()||"song.mp3"));
function titleOf(a){const f=a.closest("figure");let t=f&&f.querySelector("figcaption");if(t)return t.textContent.trim();
 let n=a.closest("[data-title]");if(n)return n.dataset.title;
 let e=a;for(let i=0;i<6&&e;i++){e=e.parentElement;const h=e&&e.querySelector&&e.querySelector("h2,h3,h4,b,strong");if(h&&h.textContent.trim())return h.textContent.trim().slice(0,90)}
 return fname(a.currentSrc||a.src).replace(/\.mp3$/i,"").replace(/[-_]/g," ")}
const has=s=>list.some(x=>x.src===s);
function dl(src,title){const a=$("a",{href:src,download:fname(src)});document.body.append(a);a.click();a.remove()}
function share(src,title,btn){const fileUrl=/^https?:/.test(src)?src:location.origin+src,pageUrl=location.origin+location.pathname+"#s="+encodeURIComponent(fname(src));
 const w=$("div");w.style.cssText="position:fixed;inset:0;z-index:9100;background:#000a;display:flex;align-items:center;justify-content:center;padding:16px";
 const bx=$("div");bx.style.cssText="background:#16120d;color:#f2ece0;border:2px solid #f6cb5c;border-radius:16px;padding:16px;max-width:420px;width:100%;font:15px system-ui,sans-serif;display:grid;gap:10px";
 const h=$("div",{textContent:"Поделиться: "+title});h.style.cssText="font-weight:800;color:#f6cb5c";
 const inp=$("input",{value:pageUrl,readOnly:true});inp.style.cssText="width:100%;box-sizing:border-box;padding:10px;border-radius:10px;border:1px solid #f6cb5c66;background:#0006;color:#fff;font-size:14px";
 const mb=t=>{const x=$("button",{type:"button",textContent:t});x.style.cssText="min-height:42px;border-radius:999px;border:1px solid #f6cb5c66;background:#0005;color:#f6cb5c;font:700 14px system-ui,sans-serif;cursor:pointer;padding:0 14px";return x};
 const info=$("div");info.style.cssText="min-height:1.3em;color:#9fd69f;font-size:14px";
 const copy=(u,ok)=>{inp.value=u;inp.focus();inp.select();let p;try{p=navigator.clipboard.writeText(u)}catch{p=null}
  if(p)p.then(()=>info.textContent=ok,()=>info.textContent="Ссылка выделена: нажми «Копировать» в меню телефона");else{try{document.execCommand("copy");info.textContent=ok}catch{info.textContent="Ссылка выделена: нажми «Копировать» в меню телефона"}}};
 const b1=mb("📋 Скопировать ссылку: откроется страница с песней"),b2=mb("📋 Только файл песни (mp3)"),b3=mb("📤 Отправить…"),b4=mb("Закрыть");
 b1.onclick=()=>copy(pageUrl,"Ссылка на страницу с песней скопирована ✓");b2.onclick=()=>copy(fileUrl,"Ссылка на файл mp3 скопирована ✓");
 b3.onclick=()=>{if(navigator.share)navigator.share({title:title,text:"Послушай песню: "+title,url:pageUrl}).catch(()=>{});else copy(pageUrl,"Ссылка на страницу с песней скопирована ✓")};
 b4.onclick=()=>w.remove();w.onclick=e=>{if(e.target===w)w.remove()};
 bx.append(h,inp,b1,b2);if(navigator.share)bx.append(b3);bx.append(info,b4);w.append(bx);document.body.append(w)}
const OKEY="sf-oblako-key",getK=()=>{try{return localStorage.getItem(OKEY)||""}catch{return ""}};
function askKey(then){const w=$("div");w.style.cssText="position:fixed;inset:0;z-index:9100;background:#000a;display:flex;align-items:center;justify-content:center;padding:16px";
 const b=$("div");b.style.cssText="background:#16120d;color:#f2ece0;border:2px solid #f6cb5c;border-radius:16px;padding:16px;max-width:380px;width:100%;font:15px system-ui,sans-serif";
 const t=$("div");t.style.cssText="margin:0 0 10px;line-height:1.5";t.innerHTML="<b>Как войти в облако песен</b><ol style='margin:6px 0 0;padding-left:20px'><li>Открой приложение <b>Жорик</b> на телефоне.</li><li>Зайди в <b>Настройки</b> и выбери «☁ Моё облако песен».</li><li>Там написан твой код: скопируй его.</li><li>Вставь код сюда и нажми «Сохранить».</li></ol><div style='margin-top:6px;color:#b9ad9b'>Это делается один раз на этом устройстве. Потом песни уходят в Жорик одной кнопкой «📲 В Жорик».</div>";
 const i=$("input",{placeholder:"Код облака",autocomplete:"off"});i.style.cssText="width:100%;box-sizing:border-box;padding:10px;border-radius:10px;border:1px solid #f6cb5c66;background:#0006;color:#fff;font-size:16px";
 const r=$("div");r.style.cssText="display:flex;gap:8px;margin-top:10px";const ok=$("button",{type:"button",textContent:"Сохранить"}),no=$("button",{type:"button",textContent:"Отмена"});
 for(const x of[ok,no])x.style.cssText="flex:1;height:40px;border-radius:999px;border:1px solid #f6cb5c66;background:#f6cb5c;color:#241a08;font:700 14px system-ui,sans-serif;cursor:pointer";no.style.background="#0005";no.style.color="#f6cb5c";
 ok.onclick=()=>{const v=i.value.trim();if(!v)return;try{localStorage.setItem(OKEY,v)}catch{}w.remove();then()};no.onclick=()=>w.remove();
 r.append(ok,no);b.append(t,i,r);w.append(b);document.body.append(w);i.focus()}
function toZhorik(src,title,btn){const k=getK();if(!k){askKey(()=>toZhorik(src,title,btn));return}
 const o=btn.textContent,done=m=>{btn.textContent=m;setTimeout(()=>btn.textContent=o,2600)};btn.textContent="Отправляю…";
 fetch("/api/pesni-oblako?act=import",{method:"POST",headers:{"content-type":"application/json","x-sf-cloud":k,"x-sf-family":k},body:JSON.stringify({url:location.origin+src,name:title})})
  .then(r=>r.json().then(j=>({r,j}))).then(({r,j})=>{if(r.ok&&j.ok)done("✓ В облаке: Жорик заберёт сам");else{if(r.status===403){try{localStorage.removeItem(OKEY)}catch{}}done("⚠ "+(j.text||"не получилось").slice(0,60))}}).catch(()=>done("⚠ нет связи"))}
function wire(a){if(a._sfsg||a.closest("[data-nosfsg]"))return;const raw=a.getAttribute("src")||(a.querySelector("source")||{}).src;if(!raw||!/\.mp3/i.test(raw))return;a._sfsg=1;
 const src=norm(raw),title=titleOf(a);const bar=$("div",0,"sfsg");
 const bd=$("button",{type:"button",textContent:"⬇ Скачать"}),bs=$("button",{type:"button",textContent:"🔗 Поделиться"}),bp=$("button",{type:"button"});
 const upd=()=>{bp.textContent=has(src)?"✓ В плейлисте":"➕ В плейлист";bp.classList.toggle("on",has(src))};upd();bp._u=upd;
 bd.onclick=()=>dl(raw,title);bs.onclick=()=>share(src,title,bs);
 bp.onclick=()=>{if(has(src))list=list.filter(x=>x.src!==src);else if(okSrc(src))list.push({src,title});else{bp.textContent="Эту песню нельзя добавить";return}save();refresh()};
 bar.append(bd,bs,bp);if(okSrc(src)){const bz=$("button",{type:"button",textContent:"📲 В Жорик"});bz.onclick=()=>toZhorik(src,title,bz);bar.append(bz)}const after=a.nextElementSibling&&a.nextElementSibling.classList.contains("sfa")?a.nextElementSibling:a;after.insertAdjacentElement("afterend",bar)}
function scan(){document.querySelectorAll("audio").forEach(wire)}
// Панель плейлиста
const btn=$("button",{id:"sfpl-b",type:"button"}),pan=$("div",{id:"sfpl"});document.body.append(btn,pan);
const player=new Audio();player.preload="none";let cur=-1;
function playAt(i){if(i<0||i>=list.length){cur=-1;render();return}cur=i;document.querySelectorAll("audio").forEach(x=>{try{x.pause()}catch{}});player.src=list[i].src;player.play().catch(()=>{});render()}
player.onended=()=>playAt(cur+1);
function refresh(){btn.textContent="🎶 Мой плейлист"+(list.length?" ("+list.length+")":"");document.querySelectorAll(".sfsg button").forEach(b=>b._u&&b._u());render()}
let msg="";
function render(){pan.textContent="";const h=$("h3",{textContent:"🎶 Мой плейлист"}),m=$("div",{textContent:msg},"msg");pan.append(h);
 if(!list.length)pan.append($("p",{textContent:"Пока пусто. Под каждой песней нажми «➕ В плейлист» — и она появится здесь."}));
 list.forEach((x,i)=>{const r=$("div",0,"i"+(i===cur?" cur":""));const p=$("button",{type:"button",textContent:i===cur&&!player.paused?"⏸":"▶"});p.onclick=()=>{if(i===cur&&!player.paused){player.pause();render()}else if(i===cur){player.play();render()}else playAt(i)};
  const d=$("a",{href:x.src,download:fname(x.src),textContent:"⬇"},"d"),rm=$("button",{type:"button",textContent:"✖"});rm.onclick=()=>{list.splice(i,1);if(cur>=i)cur--;save();refresh()};
  r.append(p,$("span",{textContent:x.title||fname(x.src)}),d,rm);pan.append(r)});
 const bar=$("div",0,"bar");
 const mk=(t,f)=>{const b=$("button",{type:"button",textContent:t});b.onclick=f;bar.append(b)};
 if(list.length){mk("▶ Играть всё",()=>playAt(0));mk("⬇ Скачать все",()=>{list.forEach((x,i)=>setTimeout(()=>dl(x.src,x.title),i*700));msg="Скачиваю… если браузер спросит разрешение на несколько файлов — разреши."; render()});
  mk("🔗 Поделиться плейлистом",()=>{const code=btoa(unescape(encodeURIComponent(JSON.stringify(list.map(x=>[x.src,x.title])))));const url=location.origin+location.pathname+"#pl="+code;
   if(navigator.share)navigator.share({title:"Мой плейлист Studio Factura",url}).catch(()=>{});else{try{navigator.clipboard.writeText(url).then(()=>{msg="Ссылка на плейлист скопирована ✓";render()},()=>prompt("Ссылка:",url))}catch{prompt("Ссылка:",url)}}});
  mk("🗑 Очистить",()=>{player.pause();list=[];cur=-1;save();refresh()})}
 mk("Закрыть",()=>pan.classList.remove("o"));pan.append(bar,m)}
btn.onclick=()=>{pan.classList.toggle("o");render()};
// Открыли чужую ссылку: #pl=… (плейлист друга) или #s=… (одна песня)
function fromHash(){const h=location.hash;
 if(/^#pl=/.test(h)){try{const arr=JSON.parse(decodeURIComponent(escape(atob(h.slice(4)))));const got=arr.filter(x=>Array.isArray(x)&&okSrc(x[0])).slice(0,60).map(x=>({src:x[0],title:String(x[1]||"").slice(0,120)}));
  if(got.length){pan.classList.add("o");pan.textContent="";pan.append($("h3",{textContent:"🎶 Плейлист от друга"}));got.forEach(x=>pan.append($("div",{textContent:"• "+x.title},"i")));
   const bar=$("div",0,"bar"),sv=$("button",{type:"button",textContent:"➕ Сохранить себе"});sv.onclick=()=>{got.forEach(x=>{if(!has(x.src))list.push(x)});save();refresh();pan.classList.add("o");history.replaceState(null,"",location.pathname)};
   const cl=$("button",{type:"button",textContent:"Закрыть"});cl.onclick=()=>{pan.classList.remove("o");render()};bar.append(sv,cl);pan.append(bar)}}catch{}return}
 const m=/^#s=(.+)$/.exec(h);if(m){const f=decodeURIComponent(m[1]);const a=[...document.querySelectorAll("audio")].find(x=>fname(x.getAttribute("src")||"")===f);if(a){const t=a.closest("figure")||a;t.scrollIntoView({block:"center"});t.style.outline="2px solid #f6cb5c";t.style.outlineOffset="4px"}}}
scan();refresh();new MutationObserver(scan).observe(document.body,{childList:true,subtree:true});[600,1800,3500].forEach(t=>setTimeout(fromHash,t));addEventListener("hashchange",fromHash);
})();

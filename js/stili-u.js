/* Гости добавляют своё по стилям: музыка (s*) или рисунок (r*) — только с картинкой; появляется после одобрения; можно отметить участие в конкурсе. */
(()=>{
const E=(t,a,...c)=>{const e=document.createElement(t);for(const k in a||{})k==="text"?e.textContent=a[k]:e.setAttribute(k,a[k]);c.forEach(x=>e.append(x));return e};
const api="/api/muzyka-u",F=id=>api+"?f=muzyka-u/"+id;
const shrink=f=>new Promise(ok=>{if(f.size<=1400*1024&&/webp|jpeg/.test(f.type))return ok(f);const i=new Image();i.onload=()=>{const k=Math.min(1,1400/Math.max(i.width,i.height)),c=document.createElement("canvas");c.width=i.width*k;c.height=i.height*k;c.getContext("2d").drawImage(i,0,0,c.width,c.height);c.toBlob(b=>ok(b?new File([b],"i.webp",{type:"image/webp"}):f),"image/webp",.84)};i.onerror=()=>ok(f);i.src=URL.createObjectURL(f)});
document.querySelectorAll(".u-box[data-sty]").forEach(box=>{
 const sty=box.dataset.sty,music=sty[0]==="s",list=E("div",{class:"u-list"}),det=E("details",{class:"why"}),msg=E("p",{class:"note"});
 const mk=(t,ph)=>{const i=E("input",{type:"text",placeholder:ph,maxlength:80,style:"width:100%;padding:9px;border-radius:10px;border:1px solid var(--line);background:var(--panel2);color:var(--ink)"});return i};
 const ti=mk(0,music?"Название песни":sty[0]==="p"?"Кличка питомца":"Название работы"),au=mk(0,"Твоё имя (необязательно)");
 const im=E("input",{type:"file",accept:"image/jpeg,image/png,image/webp"}),ad=E("input",{type:"file",accept:"audio/*"});
 const rg=E("input",{type:"checkbox"}),ct=E("input",{type:"checkbox"});const hp=E("input",{type:"text",tabindex:-1,autocomplete:"off",style:"position:absolute;left:-9999px"});if(sty[0]==="p")ct.checked=true;
 const go=E("button",{type:"button",text:"Отправить",style:"padding:10px 18px;border-radius:12px;border:0;background:var(--gold);color:#241a05;font-weight:800;cursor:pointer"});
 det.append(E("summary",{text:music?"➕ Добавить свою музыку в этот стиль":sty[0]==="p"?"➕ Показать своего питомца":"➕ Показать свой рисунок в этом стиле"}),
  E("div",{style:"display:grid;gap:10px;padding:10px 0"},ti,au,E("label",{class:"note"},"🖼 Картинка (обязательно): ",im),E("label",{class:"note"},music?"🎵 Музыка (mp3, m4a, до 8 МБ): ":"🎵 Песенка или музыка под фото (необязательно, до 8 МБ): ",ad),
  E("label",{class:"note"},rg," Это моё (или у меня есть право показывать). Согласен(на), что работа будет видна на сайте после проверки."),
  E("label",{class:"note"},ct," 🏆 Участвую в конкурсе"),hp,go,msg));
 box.append(list,det);
 const load=()=>fetch(api+"?sty="+sty).then(r=>r.json()).then(d=>{list.textContent="";(d.items||[]).forEach(it=>{
  const c=E("div",{class:"tile",style:"margin:10px 0"});c.append(E("img",{src:F(it.sty+"/"+it.id+"/"+it.img),alt:it.title,loading:"lazy",style:"width:100%;max-width:420px;border-radius:14px;display:block;margin-bottom:8px;cursor:zoom-in"}),E("b",{text:it.title+(it.contest?" 🏆":"")}),E("span",{class:"note",text:it.author?"  · "+it.author:""}));
  if(it.au)c.append(E("audio",{controls:"",preload:"none",src:F(it.sty+"/"+it.id+"/"+it.au),style:"width:100%;margin-top:6px"}));
  if(d.owner)c.append(E("button",{type:"button",text:"🗑 Удалить",style:"margin-top:6px",onclick:()=>fetch(api,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({act:"del",sty:it.sty,id:it.id})}).then(load)}));
  list.append(c)});
  if(d.owner)fetch(api+"?pending=1").then(r=>r.json()).then(p=>(p.items||[]).filter(x=>x.sty===sty).forEach(it=>{const c=E("div",{class:"tile",style:"border-style:dashed;margin:10px 0"});c.append(E("img",{src:F(it.sty+"/"+it.id+"/"+it.img),style:"width:100%;max-width:300px;border-radius:12px;display:block"}),E("b",{text:"На проверке: "+it.title+(it.contest?" 🏆":"")}));
   if(it.au)c.append(E("audio",{controls:"",preload:"none",src:F(it.sty+"/"+it.id+"/"+it.au),style:"width:100%"}));
   const act=a=>()=>fetch(api,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({act:a,sty:it.sty,id:it.id})}).then(load);
   c.append(E("button",{type:"button",text:"✅ Одобрить",onclick:act("ok")}),E("button",{type:"button",text:"🗑 Отклонить",onclick:act("del")}));list.append(c)}))}).catch(()=>{});
 list.addEventListener("click",e=>{if(e.target.tagName==="IMG"&&e.target.src){const o=E("div",{style:"position:fixed;inset:0;background:#000d;z-index:99;display:grid;place-items:center;cursor:zoom-out"},E("img",{src:e.target.src,style:"max-width:96vw;max-height:96vh"}));o.onclick=()=>o.remove();document.body.append(o)}});
 go.onclick=async()=>{msg.textContent="";if(!ti.value.trim())return msg.textContent="Напиши название.";if(!im.files[0])return msg.textContent="Картинка обязательна.";if(music&&!ad.files[0])return msg.textContent="Выбери музыкальный файл.";if(!rg.checked)return msg.textContent="Отметь, что работа твоя.";
  go.disabled=true;msg.textContent="Отправляю…";const fd=new FormData();fd.set("sty",sty);fd.set("title",ti.value);fd.set("author",au.value);fd.set("rights","1");fd.set("hp",hp?hp.value:"");if(ct.checked)fd.set("contest","1");fd.set("img",await shrink(im.files[0]));if(ad.files[0])fd.set("audio",ad.files[0]);
  try{const r=await fetch(api,{method:"POST",body:fd}),d=await r.json();msg.textContent=d.ok?(d.approved?"Готово — работа на странице.":"Спасибо! Работа появится после проверки."):(d.text||"Не получилось.");if(d.ok){ti.value="";im.value="";ad.value="";load()}}catch{msg.textContent="Не получилось отправить."}go.disabled=false};
 load()});
})();

// «Вселенная логистики» — мультимодальные перевозки: одна отправка из нескольких плеч (авто, море, авиа, ж/д).
// Каждое плечо — обычный заказ в приложении своего вида транспорта; здесь — общая картина и создание отправки.
const $=id=>document.getElementById(id),app=$("app"),esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
const ls={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const M={auto:["🚚","Авто","/nbn-zerkalo/logistika/app/"],sea:["🚢","Море","/nbn-zerkalo/logistika/more/"],air:["✈️","Авиа","/nbn-zerkalo/logistika/avia/"],rail:["🚂","Ж/д","/nbn-zerkalo/logistika/zhd/"]};
const ST={open:"ждёт цены",assigned:"ждёт подтверждения",confirmed:"подтверждён",departed:"выехал",at_load:"на погрузке",loaded:"проверка документов",on_way:"в пути",at_unload:"на выгрузке",unloaded:"разгружен",delivered:"доставлен",cancelled:"отменён",container_pickup:"контейнер забран",gate_in:"на терминале",on_vessel:"на судне",sailed:"в море",transship:"перевалка",arrived_port:"в порту назначения",customs_done:"таможня пройдена",screening_ok:"досмотр пройден",on_flight:"на рейсе",departed_flight:"в полёте",arrived_airport:"в аэропорту назначения",wagon_ready:"вагон подан",departed_station:"в пути по ж/д",at_border:"на границе",border_done:"граница пройдена",arrived_station:"на станции назначения"};
let OP=ls.get("logi-op")||"";
async function api(a,q="",body){const h={"x-logi-op":OP};const o=body!==undefined?{method:"POST",headers:Object.assign(h,{"content-type":"application/json"}),body:JSON.stringify(body)}:{headers:h,cache:"no-store"};
  const r=await fetch("/api/logi?a="+a+q,o);const j=await r.json().catch(()=>({}));if(!r.ok)throw Object.assign(j,{status:r.status});return j}
async function home(){
  let st={};try{st=await api("op_status")}catch(e){}
  if(!st.ok){app.innerHTML=`<div class="card" style="max-width:440px;margin:30px auto"><h2 style="margin-top:0">🔐 Вход оператора</h2><p class="muted">${st.has_pin?"PIN оператора — тот же, что в остальных программах.":"Сначала задайте PIN оператора в программе автоперевозок."}</p><input type="password" id="pin"><p><button class="btn" type="button" id="go">Войти</button></p><p class="alert" id="er"></p></div>`;
    $("go").onclick=async()=>{OP=$("pin").value.trim();const s=await api("op_status").catch(()=>({}));if(s.ok){ls.set("logi-op",OP);home()}else $("er").textContent="PIN не подошёл"};return}
  const d=await api("op_ships");
  app.innerHTML=`<div class="card"><p style="margin:0">🔀 <b>Мультимодальная перевозка</b> — один груз едет разными видами транспорта: например, фура до порта → судно через Каспий → поезд до Астаны. Каждое плечо сразу появляется в приложении своего вида транспорта: там перевозчики предлагают цену, ведут этапы, присылают фото. Когда одно плечо доставило груз, следующее получает сигнал «начинаем».</p></div>
  <div class="row" style="justify-content:space-between"><h2 style="margin:0">Отправки</h2><button class="btn" type="button" id="new">➕ Новая мультимодальная отправка</button></div><div id="form" hidden class="card"></div>
  ${d.ships.map(s=>{const legs=s.legs,done=legs.filter(l=>l.status==="delivered").length,cur=legs.find(l=>l.status!=="delivered"),sum=legs.reduce((a,l)=>a+(l.price||0),0);
    return `<div class="card"><h3 style="margin:0">№${s.id} · ${esc(s.from_place)} → ${esc(s.to_place)} <span class="st ${done===legs.length?"delivered":"open"}">${done===legs.length?"доставлено":`плечо ${done+1} из ${legs.length}`}</span></h3>
    <p class="muted" style="margin:4px 0">${esc(s.cargo||"")} ${s.weight_t?"· "+s.weight_t+" т":""} ${sum?`· сумма по выбранным перевозчикам: ${sum} €`:""}</p>
    <div class="chain">${legs.map((l,i)=>`${i?'<span class="arr">→</span>':""}<a class="${l.status==="delivered"?"done":l===cur?"now":""}" href="${M[l.mode][2]}#o=${l.id}">${M[l.mode][0]} ${i+1}. ${esc(l.from_place)} → ${esc(l.to_place)}<br><small class="muted">${ST[l.status]||l.status}${l.dname?" · "+esc(l.dname):l.status==="open"?` · предложений: ${l.nbids}`:""}${l.price?" · "+l.price+" €":""}</small></a>`).join("")}</div></div>`}).join("")||`<p class="muted">Пока нет отправок.</p>`}`;
  $("new").onclick=()=>{const f=$("form");f.hidden=!f.hidden;if(!f.hidden)form(f)};
}
function legRow(i,l={}){return `<div class="lg" data-leg="${i}"><div><label>Плечо ${i+1}</label><select class="m">${Object.entries(M).map(([k,v])=>`<option value="${k}"${l.mode===k?" selected":""}>${v[0]} ${v[1]}</option>`).join("")}</select></div>
  <div><label>Откуда</label><input class="f" value="${esc(l.from_place||"")}"></div><div><label>Куда</label><input class="t" value="${esc(l.to_place||"")}"></div>
  <div><label>Начало</label><input class="la" type="datetime-local"></div><div><label>Конец</label><input class="da" type="datetime-local"></div>
  <button class="btn alt" type="button" data-del="${i}" style="padding:8px 10px" title="Убрать плечо">✕</button><div style="grid-column:1/-1"><input class="x" placeholder="Для этого плеча: тип контейнера / вагона, порт, аэропорт, рейс…"></div></div>`}
function form(f){
  let legs=[{mode:"auto",from_place:"",to_place:""},{mode:"sea"},{mode:"rail"}];
  const read=()=>[...f.querySelectorAll(".lg")].map(r=>({mode:r.querySelector(".m").value,from_place:r.querySelector(".f").value,to_place:r.querySelector(".t").value,load_at:r.querySelector(".la").value,deliver_at:r.querySelector(".da").value,extra:r.querySelector(".x").value}));
  const draw=()=>{f.innerHTML=`<div class="grid"><div><label>Груз</label><input id="c" placeholder="Строительные материалы, 20 паллет"></div><div><label>Вес, т</label><input id="w" type="number" step="0.01"></div><div><label>Оплата (без цены)</label><input id="pay"></div></div>
    <label>Маршрут по плечам (куда приходит одно — оттуда начинается следующее)</label><div class="legs">${legs.map((l,i)=>legRow(i,l)).join("")}</div>
    <p><button class="btn alt" type="button" id="add">➕ Добавить плечо</button></p><label>Требования ко всей перевозке</label><textarea id="n"></textarea>
    <p class="row"><button class="btn" type="button" id="go">Опубликовать во всех нужных программах</button><span class="alert" id="er"></span></p>`;
    f.querySelectorAll(".lg .t").forEach((inp,i)=>inp.oninput=()=>{const nx=f.querySelector(`[data-leg="${i+1}"] .f`);if(nx&&(!nx.value||nx.dataset.auto)){nx.value=inp.value;nx.dataset.auto=1}});
    f.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{legs=read();if(legs.length>2){legs.splice(+b.dataset.del,1);draw()}});
    $("add").onclick=()=>{legs=read();const last=legs[legs.length-1]||{};legs.push({mode:"auto",from_place:last.to_place||""});draw()};
    $("go").onclick=async()=>{const L=read();try{await api("op_ship_add","",{legs:L,cargo:$("c").value,weight_t:$("w").value,payment:$("pay").value,notes:$("n").value,op_lang:"ru"});home()}catch(e){$("er").textContent=e.error==="legs"?"Нужно минимум 2 плеча с «Откуда» и «Куда»":"Не получилось"}}};
  draw()}
home();setInterval(()=>{if(!document.hidden&&$("form")&&$("form").hidden)home()},30000);

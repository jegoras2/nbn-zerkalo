// Меню поверх неба: на телефоне и планшете наверху остаются главные кнопки и «Меню», остальное открывается столбиком справа. Жора, 27.12.2026: «эти меню мешают экрану, поставить справа».
(function(){"use strict";
var me=document.currentScript,keep=(me.dataset.keep||"").split(","),d=document.querySelector("#stage .dock"),st=document.getElementById("stage");if(!d||!st)return;
var l=(new URLSearchParams(location.search).get("lang")||document.documentElement.lang||"ru").slice(0,2),T={ru:["Меню","Закрыть"],en:["Menu","Close"],lt:["Meniu","Uždaryti"]}[l]||["Меню","Закрыть"];
var c=document.createElement("style");c.textContent=".mn-t,.mn-l{display:contents}#b-menu{display:none}@media(max-width:"+(me.dataset.pod?1440:1100)+"px),(max-height:520px){#stage .dock{top:10px;right:10px;bottom:auto;left:auto;max-width:calc(100% - 20px);max-height:calc(100% - 20px);display:flex;flex-direction:column;flex-wrap:nowrap;align-items:flex-end;justify-content:flex-start;gap:7px;padding:0;overflow:visible;background:none;z-index:6;pointer-events:none}#stage .dock .btn{pointer-events:auto}#stage .mn-t{display:flex;gap:6px;flex:none}#b-menu{display:inline-flex;align-items:center;gap:6px}#stage .mn-l{display:none;flex-direction:column;align-items:stretch;gap:6px;overflow-y:auto;overscroll-behavior:contain;pointer-events:auto;padding:7px;border-radius:16px;background:#060a1cd9;min-height:0;scrollbar-width:thin}#stage.mo .mn-l{display:flex}#stage .mn-l .btn{flex:none;text-align:left;min-height:42px}#stage.show .mn-l{display:flex;background:none;padding:0}#stage.show #b-menu{display:none}}@media(max-width:700px){#stage.pod .dock{top:62px;max-height:calc(100% - 72px)}#stage.pod #msg{top:112px}}";document.head.append(c);
if(me.dataset.pod)st.classList.add("pod");
var t=document.createElement("div"),r=document.createElement("div"),b=document.createElement("button");t.className="mn-t";r.className="mn-l";r.id="mn-l";b.type="button";b.id="b-menu";b.className="btn";b.setAttribute("aria-controls","mn-l");
[].slice.call(d.children).forEach(function(e){(keep.indexOf(e.id)>=0?t:r).append(e)});t.append(b);d.append(t,r);
function set(o){st.classList.toggle("mo",o);b.setAttribute("aria-expanded",o);b.textContent=o?"✕ "+T[1]:"☰ "+T[0]}set(false);
b.onclick=function(){set(!st.classList.contains("mo"))};
// переключатель оставляем открытым, остальное закрывает меню
r.addEventListener("click",function(e){var q=e.target.closest(".btn");if(q&&!q.hasAttribute("aria-pressed"))set(false)});
st.addEventListener("pointerdown",function(e){if(!e.target.closest(".dock"))set(false)},true);
addEventListener("keydown",function(e){if(e.key==="Escape")set(false)})})();

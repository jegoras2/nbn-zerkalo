// Лента времени: год из текста + ползунок по датам. window.SFTime.year(item), SFTime.bar(el,items,onPick)
(()=>{const R={I:1,V:5,X:10,L:50,C:100,D:500,M:1000};
const rom=s=>{let n=0;for(let i=0;i<s.length;i++){const a=R[s[i]],b=R[s[i+1]]||0;n+=a<b?-a:a}return n};
function year(x){const txt=[x.t,x.s,x.h].filter(Boolean).join(" ");
 let m=txt.match(/(\d[\d\s]{0,5}\d|\d{1,4})\s*(?:–|-)?\s*(?:\d+\s*)?(?:тыс(?:яч)?\.?\s*)?(?:год[а-я]*\s*)?до\s+н(?:ашей)?\.?\s*э/i);
 if(m){let n=+m[1].replace(/\s/g,"");if(/тыс/.test(m[0]))n*=1000;return -n}
 m=String(x.t).match(/\b(1[0-9]{3}|20[0-2][0-9]|[1-9][0-9]{2})\b/)||String(x.s||"").match(/\b(1[0-9]{3}|20[0-2][0-9])\b/);if(m)return +m[1];
 m=txt.match(/\b([IVXLC]+)\s*(?:–\s*[IVXLC]+\s*)?век/);if(m)return rom(m[1])*100-50;
 m=(x.h||"").match(/\b(1[0-9]{3}|20[0-2][0-9])\b/);return m?+m[1]:null}
const fmt=y=>y<0?`${-y} до н. э.`:`${y} г.`;
function bar(host,items,onPick){const L=items.map(x=>({x,y:year(x)})).filter(o=>o.y!==null).sort((a,b)=>a.y-b.y);if(L.length<2){host.hidden=true;return null}
 host.hidden=false;host.innerHTML=`<div class="tl"><div class="tl-h"><b>📅 Лента времени</b><span class="tl-y"></span><button type="button" class="tl-p">▶ Путешествие во времени</button><button type="button" class="tl-s" hidden>⏹ Стоп</button></div><input type="range" min="0" max="${L.length-1}" step="1" value="0" aria-label="Двигай по датам"><div class="tl-e"><span>${fmt(L[0].y)}</span><span>${fmt(L[L.length-1].y)}</span></div></div>`;
 const r=host.querySelector("input"),yl=host.querySelector(".tl-y"),pb=host.querySelector(".tl-p");let t=0;
 const go=i=>{const o=L[i];yl.textContent=`${fmt(o.y)} · ${o.x.t}`;onPick(o.x,o.y)};
 const sb=host.querySelector(".tl-s");let live=0;
 const stop=(lab)=>{if(t){clearInterval(t);t=0}pb.textContent=lab||"▶ Путешествие во времени";sb.hidden=true};
 const start=()=>{if(+r.value>=L.length-1){r.value=0;go(0)}live=1;pb.textContent="⏸ Пауза · нажми на экран";sb.hidden=false;t=setInterval(()=>{if(+r.value>=L.length-1){stop("▶ Ещё раз");live=0;return}r.value=+r.value+1;go(+r.value)},2200)};
 r.oninput=()=>{if(t)stop("▶ Продолжить");go(+r.value)};sb.onclick=()=>{stop("▶ Продолжить")};
 pb.onclick=()=>{if(t)stop("▶ Продолжить");else start()};
 host.addEventListener("click",e=>{if(e.target.closest(".tl"))live=live;});
 document.addEventListener("click",e=>{if(!live||!host.isConnected)return;if(e.target.closest(".tl,a,button,summary,input,textarea,select,details,video,audio"))return;if(t)stop("▶ Продолжить");else start()});
 yl.textContent=`${fmt(L[0].y)} — ${fmt(L[L.length-1].y)} · двигай ползунок`;return L}
if(!document.getElementById("sf-tl-css")){const s=document.createElement("style");s.id="sf-tl-css";s.textContent=`.tl{position:sticky;top:env(safe-area-inset-top,0px);z-index:20;border:1px solid #ffffff22;border-radius:16px;background:#0d1220ee;backdrop-filter:blur(6px);padding:10px 14px;display:grid;gap:6px}.tl-h{display:flex;gap:10px;flex-wrap:wrap;align-items:center}.tl-y{flex:1;min-width:140px;font-weight:800;color:#f6cb5c}.tl-s,.tl-p{border:2px solid #f6cb5c88;background:transparent;color:inherit;border-radius:999px;padding:5px 12px;font:800 14px inherit;cursor:pointer}.tl input{width:100%;accent-color:#f6cb5c}.tl-e{display:flex;justify-content:space-between;font-size:13px;opacity:.75}.tl-hit{outline:3px solid #f6cb5c;outline-offset:2px;transition:outline .2s}`;document.head.append(s)}
window.SFTime={year,bar,fmt}})();

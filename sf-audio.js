/* Studio Factura: большие кнопки для каждого <audio> — ▶/⏸, тише, громче, стоп. Громкость через Web Audio, чтобы работало и на iPhone. */
(()=>{if(window.__sfAudio)return;window.__sfAudio=1;
const css=document.createElement("style");css.textContent=`.sfa{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:6px 0 4px}
.sfa button{border:1px solid #f6cb5c88;background:#0006;color:#f6cb5c;border-radius:999px;min-width:48px;height:44px;padding:0 14px;font:800 16px system-ui,sans-serif;cursor:pointer;touch-action:manipulation}
.sfa button:active{transform:scale(.96)}.sfa .lv{color:#f2ece0;font:700 14px system-ui,sans-serif;min-width:52px;text-align:center}`;document.head.append(css);
let AC=null;const KEY="sf-audio-vol";let V=1;try{const v=parseFloat(localStorage.getItem(KEY));if(v>=0&&v<=1.5)V=v}catch{}
function graph(a){if(a._g)return a._g;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const src=AC.createMediaElementSource(a),g=AC.createGain();src.connect(g).connect(AC.destination);a._g=g;g.gain.value=V;return g}catch{a._g=null;return null}}
function setV(a,v){V=Math.max(0,Math.min(1.5,Math.round(v*10)/10));try{localStorage.setItem(KEY,V)}catch{}
 const g=graph(a);if(g){g.gain.value=V}else{a.volume=Math.min(1,V)}document.querySelectorAll(".sfa .lv").forEach(l=>l.textContent=Math.round(V*100)+"%")}
function wire(a){if(a._sfa||a.closest("[data-nosfa]"))return;a._sfa=1;
 const bar=document.createElement("div");bar.className="sfa";bar.innerHTML=`<button type="button" data-p aria-label="Играть или пауза">▶ Играть</button><button type="button" data-d aria-label="Тише">🔉 Тише</button><span class="lv" aria-live="polite">${Math.round(V*100)}%</span><button type="button" data-u aria-label="Громче">🔊 Громче</button><button type="button" data-s aria-label="Стоп">⏹ Стоп</button>`;
 a.after(bar);const P=bar.querySelector("[data-p]");const sync=()=>P.textContent=a.paused?"▶ Играть":"⏸ Пауза";
 a.addEventListener("play",()=>{graph(a);if(AC&&AC.state==="suspended")AC.resume();if(a._g)a._g.gain.value=V;sync();document.querySelectorAll("audio").forEach(o=>{if(o!==a&&!o.paused)o.pause()})});a.addEventListener("pause",sync);a.addEventListener("ended",sync);
 P.onclick=()=>{graph(a);if(AC&&AC.state==="suspended")AC.resume();a.paused?a.play().catch(()=>{}):a.pause()};
 bar.querySelector("[data-d]").onclick=()=>setV(a,V-0.1);bar.querySelector("[data-u]").onclick=()=>setV(a,V+0.1);
 bar.querySelector("[data-s]").onclick=()=>{a.pause();try{a.currentTime=0}catch{}}}
const scan=()=>document.querySelectorAll("audio").forEach(wire);scan();new MutationObserver(scan).observe(document.documentElement,{childList:true,subtree:true});})();

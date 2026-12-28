// Общий «Голос на выбор» для страниц с озвучкой (автошкола, ПДД, знаки).
// Живые голоса — через /api/tts (есть дневные пределы, при отказе — голос телефона). Выбор помнится в браузере.
(()=>{
  if(window.SFSpeak)return;
  const V=[["muzh-molodoy","👨 Молодой мужской"],["muzh-sredniy","👨 Уверенный"],["muzh-starshe","👴 Спокойный, старше"],["muzh-nizkiy","🎙 Низкий"],["zhen-molodaya","👧 Молодой женский"],["zhen-srednyaya","👩 Тёплый женский"],["zhen-starshe","👵 Мягкий, старше"],["phone","📱 Голос телефона"]];
  const ls={g:k=>{try{return localStorage.getItem(k)}catch{return null}},s:(k,v)=>{try{localStorage.setItem(k,v)}catch{}}};
  let cur=ls.g("sf-speak-voice");if(!V.some(v=>v[0]===cur))cur="muzh-molodoy";
  let au=null,busy=0;const cache=new Map();
  function stop(){busy++;try{speechSynthesis.cancel()}catch{}if(au){au.pause();au=null}}
  function phone(t,cb){if(!window.speechSynthesis){cb&&cb.onend&&cb.onend();return}const u=new SpeechSynthesisUtterance(t);u.lang="ru-RU";u.rate=.98;
    const vs=speechSynthesis.getVoices().filter(v=>/^ru/i.test(v.lang));if(vs.length)u.voice=vs.find(v=>/google|natural|online/i.test(v.name))||vs[0];
    u.onstart=()=>cb&&cb.onstart&&cb.onstart();u.onend=u.onerror=()=>cb&&cb.onend&&cb.onend();speechSynthesis.speak(u)}
  async function say(text,cb){
    stop();const my=busy;text=String(text||"").replace(/\s+/g," ").trim();if(!text)return;
    if(cur==="phone"){phone(text,cb);return}
    try{
      const key=cur+"|"+text;let url=cache.get(key);
      if(!url){const r=await fetch("/api/tts",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({text:text.slice(0,900),preset:cur,speed:.95})});
        if(!r.ok||!/audio/.test(r.headers.get("content-type")||""))throw new Error("tts");url=URL.createObjectURL(await r.blob());cache.set(key,url)}
      if(my!==busy)return;au=new Audio(url);au.onplay=()=>cb&&cb.onstart&&cb.onstart();au.onended=au.onerror=()=>cb&&cb.onend&&cb.onend();await au.play()
    }catch(e){if(my===busy)phone(text,cb)}
  }
  function mount(el){
    if(!el)return;el.innerHTML='<label style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;font-weight:700;font-size:.9rem">🎧 Голос: <select style="min-height:40px;border-radius:10px;border:1px solid #556;background:#14161f;color:#fff;padding:6px 10px;font:inherit">'+V.map(v=>`<option value="${v[0]}"${v[0]===cur?" selected":""}>${v[1]}</option>`).join("")+'</select></label>';
    el.querySelector("select").onchange=e=>{cur=e.target.value;ls.s("sf-speak-voice",cur);stop()};
  }
  window.SFSpeak={say,stop,mount};
})();

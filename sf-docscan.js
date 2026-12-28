/* Общий сканер документов Studio Factura: края листа → выравнивание → убрать тени → проверка резкости.
   SFScan.run(file, lang) → Promise<Blob (jpeg) | null (отмена) | "retake"> */
(()=>{
const TX={ru:{edge:"Края листа",hint:"Потяните углы, если рамка легла неточно.",doc:"Документ",col:"Цвет",gray:"Серый",go:"Выровнять",cancel:"Отмена",ready:"Готово — проверьте, всё ли читается",send:"✅ Отправить",retake:"📷 Переснять",blur:"⚠️ Снимок размытый. Переснимите: держите телефон ровно, подождите, пока наведётся резкость.",edge_w:"⚠️ Лист не поместился в кадр. Отодвиньтесь, чтобы были видны все 4 угла.",dark:"⚠️ Слишком темно. Включите свет или вспышку."},
 en:{edge:"Page edges",hint:"Drag the corners if the frame is off.",doc:"Document",col:"Colour",gray:"Grey",go:"Straighten",cancel:"Cancel",ready:"Done — check that everything is readable",send:"✅ Send",retake:"📷 Retake",blur:"⚠️ The photo is blurry. Retake it: hold the phone steady and wait for focus.",edge_w:"⚠️ The page does not fit in the frame. Move back so all 4 corners are visible.",dark:"⚠️ Too dark. Turn on a light or the flash."},
 lt:{edge:"Lapo kraštai",hint:"Patempkite kampus, jei rėmelis netikslus.",doc:"Dokumentas",col:"Spalvotas",gray:"Pilkas",go:"Ištiesinti",cancel:"Atšaukti",ready:"Paruošta — patikrinkite, ar viskas įskaitoma",send:"✅ Siųsti",retake:"📷 Fotografuoti iš naujo",blur:"⚠️ Nuotrauka neryški. Fotografuokite iš naujo: laikykite telefoną ramiai, palaukite fokusavimo.",edge_w:"⚠️ Lapas netilpo į kadrą. Atsitraukite, kad matytųsi visi 4 kampai.",dark:"⚠️ Per tamsu. Įjunkite šviesą ar blykstę."},
 uk:{edge:"Краї аркуша",hint:"Потягніть кути, якщо рамка лягла неточно.",doc:"Документ",col:"Колір",gray:"Сірий",go:"Вирівняти",cancel:"Скасувати",ready:"Готово — перевірте, чи все читається",send:"✅ Надіслати",retake:"📷 Перезняти",blur:"⚠️ Знімок розмитий. Перезніміть: тримайте телефон рівно, зачекайте на різкість.",edge_w:"⚠️ Аркуш не вмістився в кадр. Відійдіть, щоб було видно всі 4 кути.",dark:"⚠️ Занадто темно. Увімкніть світло або спалах."},

 hi:{edge:"📄 पन्ने के किनारे",hint:"फ्रेम गलत हो तो कोनों को खींचें।",doc:"दस्तावेज़",col:"रंग",gray:"ग्रे",go:"सीधा करें",cancel:"रद्द",ready:"तैयार — देखें कि सब पढ़ा जा रहा है",send:"✅ भेजें",retake:"📷 दोबारा खींचें",blur:"⚠️ फोटो धुंधली है। फोन स्थिर रखें और दोबारा खींचें।",edge_w:"⚠️ पूरा पन्ना फ्रेम में नहीं है। थोड़ा पीछे हटें, चारों कोने दिखें।",dark:"⚠️ बहुत अंधेरा है। रोशनी या फ्लैश चालू करें।"},
 az:{edge:"📄 Vərəqin kənarları",hint:"Çərçivə yanlışdırsa, küncləri dartın.",doc:"Sənəd",col:"Rəngli",gray:"Boz",go:"Düzəlt",cancel:"Ləğv et",ready:"Hazırdır — hər şeyin oxunduğunu yoxlayın",send:"✅ Göndər",retake:"📷 Yenidən çək",blur:"⚠️ Şəkil bulanıqdır. Telefonu sabit tutub yenidən çəkin.",edge_w:"⚠️ Vərəq kadra sığmadı. Geri çəkilin, 4 künc görünsün.",dark:"⚠️ Çox qaranlıqdır. İşığı və ya flaşı yandırın."},
 tl:{edge:"📄 Gilid ng papel",hint:"I-drag ang mga sulok kung mali ang frame.",doc:"Dokumento",col:"Kulay",gray:"Gray",go:"Ayusin",cancel:"Kanselahin",ready:"Tapos na — tingnan kung nababasa lahat",send:"✅ Ipadala",retake:"📷 Kunan ulit",blur:"⚠️ Malabo ang litrato. Hawakan nang steady ang phone at kunan ulit.",edge_w:"⚠️ Hindi kasya ang papel. Lumayo para makita ang lahat ng 4 na sulok.",dark:"⚠️ Masyadong madilim. Buksan ang ilaw o flash."},
 ur:{edge:"📄 صفحے کے کنارے",hint:"اگر فریم غلط ہو تو کونوں کو کھینچیں۔",doc:"دستاویز",col:"رنگین",gray:"گرے",go:"سیدھا کریں",cancel:"منسوخ",ready:"تیار — دیکھیں کہ سب پڑھا جا رہا ہے",send:"✅ بھیجیں",retake:"📷 دوبارہ کھینچیں",blur:"⚠️ تصویر دھندلی ہے۔ فون سیدھا رکھ کر دوبارہ کھینچیں۔",edge_w:"⚠️ صفحہ فریم میں پورا نہیں ہے۔ پیچھے ہٹیں، چاروں کونے نظر آئیں۔",dark:"⚠️ بہت اندھیرا ہے۔ روشنی یا فلیش آن کریں۔"},
 pa:{edge:"📄 ਪੰਨੇ ਦੇ ਕਿਨਾਰੇ",hint:"ਫ੍ਰੇਮ ਗਲਤ ਹੋਵੇ ਤਾਂ ਕੋਨੇ ਖਿੱਚੋ।",doc:"ਦਸਤਾਵੇਜ਼",col:"ਰੰਗ",gray:"ਸਲੇਟੀ",go:"ਸਿੱਧਾ ਕਰੋ",cancel:"ਰੱਦ",ready:"ਤਿਆਰ — ਵੇਖੋ ਕਿ ਸਭ ਪੜ੍ਹਿਆ ਜਾ ਰਿਹਾ ਹੈ",send:"✅ ਭੇਜੋ",retake:"📷 ਦੁਬਾਰਾ ਖਿੱਚੋ",blur:"⚠️ ਫੋਟੋ ਧੁੰਦਲੀ ਹੈ। ਫ਼ੋਨ ਸਥਿਰ ਰੱਖ ਕੇ ਦੁਬਾਰਾ ਖਿੱਚੋ।",edge_w:"⚠️ ਪੂਰਾ ਪੰਨਾ ਫ੍ਰੇਮ ਵਿੱਚ ਨਹੀਂ। ਪਿੱਛੇ ਹਟੋ, ਚਾਰੇ ਕੋਨੇ ਦਿਸਣ।",dark:"⚠️ ਬਹੁਤ ਹਨੇਰਾ ਹੈ। ਰੋਸ਼ਨੀ ਜਾਂ ਫਲੈਸ਼ ਚਾਲੂ ਕਰੋ।"},
 pl:{edge:"Krawędzie kartki",hint:"Przeciągnij rogi, jeśli ramka jest nietrafiona.",doc:"Dokument",col:"Kolor",gray:"Szary",go:"Wyprostuj",cancel:"Anuluj",ready:"Gotowe — sprawdź, czy wszystko jest czytelne",send:"✅ Wyślij",retake:"📷 Zrób ponownie",blur:"⚠️ Zdjęcie jest nieostre. Zrób nowe: trzymaj telefon nieruchomo i poczekaj na ostrość.",edge_w:"⚠️ Kartka nie mieści się w kadrze. Odsuń się, aby widać było 4 rogi.",dark:"⚠️ Za ciemno. Włącz światło lub lampę błyskową."}};
const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const css=document.createElement("style");css.textContent=`#sfsc{position:fixed;inset:0;background:#000e;z-index:99999;display:grid;place-items:center;padding:12px;overflow:auto;font:16px/1.4 system-ui,sans-serif;color:#eef2f8}#sfsc .b{background:#161b24;border:1px solid #2a3242;border-radius:16px;padding:12px;max-width:min(96vw,760px);display:grid;gap:8px}#sfsc canvas,#sfsc img{max-width:100%;max-height:60vh;touch-action:none;border-radius:8px;justify-self:center}#sfsc button{border:0;border-radius:999px;background:#f2cf6b;color:#1a1406;font:800 15px system-ui;padding:10px 16px;cursor:pointer}#sfsc button.l{background:transparent;color:#eef2f8;border:2px solid #f2cf6b88}#sfsc .r{display:flex;gap:8px;flex-wrap:wrap}#sfsc .w{color:#ffb86b;font-weight:700}`;document.head.appendChild(css);
/* поиск листа: светлая область (Оцу) → самая большая связная → 4 крайних угла */
function detect(src){const w=Math.min(320,src.width),h=Math.round(src.height*w/src.width),t=document.createElement("canvas");t.width=w;t.height=h;const c=t.getContext("2d");c.filter="blur(2px)";c.drawImage(src,0,0,w,h);const d=c.getImageData(0,0,w,h).data,g=new Uint8Array(w*h),hs=new Array(256).fill(0);
 for(let i=0;i<w*h;i++){const v=(d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11)|0;g[i]=v;hs[v]++}
 let tot=w*h,sum=0;hs.forEach((n,v)=>sum+=v*n);let sb=0,wb=0,mx=0,th=128;for(let v=0;v<256;v++){wb+=hs[v];if(!wb)continue;const wf=tot-wb;if(!wf)break;sb+=v*hs[v];const mb=sb/wb,mf=(sum-sb)/wf,bt=wb*wf*(mb-mf)**2;if(bt>mx){mx=bt;th=v}}
 const m=new Uint8Array(w*h);for(let i=0;i<w*h;i++)m[i]=g[i]>th?1:0;
 const lab=new Int32Array(w*h);let best=0,bl=0,L=0;const st=[];
 for(let i=0;i<w*h;i++){if(!m[i]||lab[i])continue;L++;let n=0;st.push(i);lab[i]=L;while(st.length){const p=st.pop();n++;const x=p%w,y=(p/w)|0;for(const q of[x>0?p-1:-1,x<w-1?p+1:-1,y>0?p-w:-1,y<h-1?p+w:-1])if(q>=0&&m[q]&&!lab[q]){lab[q]=L;st.push(q)}}if(n>best){best=n;bl=L}}
 const sc=src.width/w,fb=[[.06,.06],[.94,.06],[.94,.94],[.06,.94]].map(p=>[p[0]*src.width,p[1]*src.height]);
 if(best<w*h*.15||best>w*h*.97)return fb;
 let a=[1e9,0,0],bq=[-1e9,0,0],cq=[1e9,0,0],dq=[-1e9,0,0];
 for(let i=0;i<w*h;i++)if(lab[i]===bl){const x=i%w,y=(i/w)|0,s=x+y,df=x-y;if(s<a[0])a=[s,x,y];if(s>bq[0])bq=[s,x,y];if(df<cq[0])cq=[df,x,y];if(df>dq[0])dq=[df,x,y]}
 return[[a[1],a[2]],[dq[1],dq[2]],[bq[1],bq[2]],[cq[1],cq[2]]].map(p=>[p[0]*sc,p[1]*sc])}
/* выравнивание: обратная перспектива + убираем тень делением на размытый фон */
function warp(src,Q,mode){const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);let ow=Math.max(dist(Q[0],Q[1]),dist(Q[3],Q[2])),oh=Math.max(dist(Q[0],Q[3]),dist(Q[1],Q[2]));const f=Math.min(1,1600/Math.max(ow,oh));ow=Math.max(50,Math.round(ow*f));oh=Math.max(50,Math.round(oh*f));
 const sd=src.getContext("2d").getImageData(0,0,src.width,src.height),SW=src.width,SH=src.height,out=document.createElement("canvas");out.width=ow;out.height=oh;const oc=out.getContext("2d"),od=oc.createImageData(ow,oh),o=od.data;
 const[p0,p1,p2,p3]=Q;
 for(let y=0;y<oh;y++){const v=y/(oh-1);for(let x=0;x<ow;x++){const u=x/(ow-1);
  /* билинейное отображение угла в угол (достаточно для листа) */
  const sx=(1-u)*(1-v)*p0[0]+u*(1-v)*p1[0]+u*v*p2[0]+(1-u)*v*p3[0],sy=(1-u)*(1-v)*p0[1]+u*(1-v)*p1[1]+u*v*p2[1]+(1-u)*v*p3[1];
  const x0=Math.max(0,Math.min(SW-2,sx|0)),y0=Math.max(0,Math.min(SH-2,sy|0)),fx=sx-x0,fy=sy-y0,i=(y0*SW+x0)*4,j=i+SW*4,k=(y*ow+x)*4;
  for(let c=0;c<3;c++)o[k+c]=(sd.data[i+c]*(1-fx)+sd.data[i+4+c]*fx)*(1-fy)+(sd.data[j+c]*(1-fx)+sd.data[j+4+c]*fx)*fy;o[k+3]=255}}
 /* фон: сильно уменьшенная копия, растянутая обратно */
 const sm=document.createElement("canvas");sm.width=Math.max(8,ow>>4);sm.height=Math.max(8,oh>>4);const sx=sm.getContext("2d");oc.putImageData(od,0,0);sx.drawImage(out,0,0,sm.width,sm.height);
 const bg=document.createElement("canvas");bg.width=ow;bg.height=oh;const bx=bg.getContext("2d");bx.filter="blur(6px)";bx.drawImage(sm,0,0,ow,oh);const bd=bx.getImageData(0,0,ow,oh).data;
 for(let k=0;k<o.length;k+=4){const L=o[k]*.3+o[k+1]*.59+o[k+2]*.11,B=Math.max(60,bd[k]*.3+bd[k+1]*.59+bd[k+2]*.11),r=Math.min(1.4,L/B);
  if(mode==="col"){const g=255/B;for(let c=0;c<3;c++)o[k+c]=Math.min(255,Math.max(0,(o[k+c]*(255/Math.max(60,bd[k+c]))*.96-20)*1.15))}
  else{let v=Math.min(255,r*255);v=mode==="bw"?(v>205?255:Math.max(0,(v-110)*2.2)):Math.min(255,Math.max(0,(v-40)*1.25));o[k]=o[k+1]=o[k+2]=v}}
 oc.putImageData(od,0,0);return out}

/* оценка резкости (дисперсия лапласиана) и яркости на уменьшенной копии результата */
function quality(c){const w=Math.min(500,c.width),h=Math.round(c.height*w/c.width),t=document.createElement("canvas");t.width=w;t.height=h;const x=t.getContext("2d");x.drawImage(c,0,0,w,h);const d=x.getImageData(0,0,w,h).data,g=new Float32Array(w*h);let m=0;for(let i=0;i<w*h;i++){g[i]=d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11;m+=g[i]}m/=w*h;let s=0,n=0;for(let y=1;y<h-1;y++)for(let X=1;X<w-1;X++){const i=y*w+X,l=4*g[i]-g[i-1]-g[i+1]-g[i-w]-g[i+w];s+=l*l;n++}return{sharp:s/n,mean:m}}
function touches(Q,W,H){const e=Math.max(4,Math.min(W,H)*.012);return Q.filter(p=>p[0]<e||p[1]<e||p[0]>W-e||p[1]>H-e).length}
function run(file,lang){const T=TX[lang]||TX[(navigator.language||"en").slice(0,2)]||TX.en;
 return new Promise(async res=>{
  const url=await new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(file)});
  const im=await new Promise(ok=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>ok(null);i.src=url});if(!im)return res(null);
  const S=Math.min(1,1600/Math.max(im.width,im.height)),W=Math.round(im.width*S),H=Math.round(im.height*S);
  const src=document.createElement("canvas");src.width=W;src.height=H;src.getContext("2d").drawImage(im,0,0,W,H);
  const ov=document.createElement("div");ov.id="sfsc";document.body.appendChild(ov);const done=v=>{ov.remove();res(v)};
  let Q=detect(src),mode="bw";const edgeBad=touches(Q,W,H)>=2;
  ov.innerHTML=`<div class="b"><b>${T.edge}</b><span style="color:#a7b1c2">${T.hint}</span>${edgeBad?`<span class="w">${T.edge_w}</span>`:""}<canvas id="sfc"></canvas><div class="r"><button data-m="bw" type="button">${T.doc}</button><button class="l" data-m="col" type="button">${T.col}</button><button class="l" data-m="gray" type="button">${T.gray}</button></div><div class="r"><button id="sfgo" type="button">${T.go}</button>${edgeBad?`<button class="l" id="sfre0" type="button">${T.retake}</button>`:""}<button class="l" id="sfx" type="button">${T.cancel}</button></div></div>`;
  const cv=ov.querySelector("#sfc"),cx=cv.getContext("2d"),k=Math.min(1,700/W);cv.width=Math.round(W*k);cv.height=Math.round(H*k);let drag=-1;
  const draw=()=>{cx.drawImage(src,0,0,cv.width,cv.height);cx.lineWidth=3;cx.strokeStyle="#f2cf6b";cx.fillStyle="#f2cf6b";cx.beginPath();Q.forEach((p,i)=>cx[i?"lineTo":"moveTo"](p[0]*k,p[1]*k));cx.closePath();cx.stroke();Q.forEach(p=>{cx.beginPath();cx.arc(p[0]*k,p[1]*k,12,0,7);cx.fill()})};draw();
  const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*cv.width/r.width/k,(e.clientY-r.top)*cv.height/r.height/k]};
  cv.onpointerdown=e=>{const p=pos(e);let bd=1e9;Q.forEach((q,i)=>{const d=Math.hypot(q[0]-p[0],q[1]-p[1]);if(d<bd){bd=d;drag=i}});cv.setPointerCapture(e.pointerId)};
  cv.onpointermove=e=>{if(drag<0)return;const p=pos(e);Q[drag]=[Math.max(0,Math.min(W,p[0])),Math.max(0,Math.min(H,p[1]))];draw()};cv.onpointerup=()=>drag=-1;
  ov.querySelectorAll("[data-m]").forEach(x=>x.onclick=()=>{mode=x.dataset.m;ov.querySelectorAll("[data-m]").forEach(y=>y.classList.toggle("l",y!==x))});
  ov.querySelector("#sfx").onclick=()=>done(null);const r0=ov.querySelector("#sfre0");if(r0)r0.onclick=()=>done("retake");
  ov.querySelector("#sfgo").onclick=()=>{const out=warp(src,Q,mode),q=quality(out),bad=q.sharp<(mode==="bw"?900:60)&&q.sharp<200?true:false;
   const warn=[];if(q.sharp<(mode==="bw"?500:25))warn.push(T.blur);if(q.mean<70&&mode!=="bw")warn.push(T.dark);
   out.toBlob(bl=>{const u=URL.createObjectURL(bl);ov.innerHTML=`<div class="b"><b>${T.ready}</b>${warn.map(w=>`<span class="w">${w}</span>`).join("")}<img src="${u}" alt=""><div class="r"><button id="sfok" type="button">${T.send}</button><button class="l" id="sfre" type="button">${T.retake}</button><button class="l" id="sfx2" type="button">${T.cancel}</button></div></div>`;
    ov.querySelector("#sfok").onclick=()=>done(bl);ov.querySelector("#sfre").onclick=()=>done("retake");ov.querySelector("#sfx2").onclick=()=>done(null)},"image/jpeg",.82)}})}
window.SFScan={run,detect,warp,quality};
})();

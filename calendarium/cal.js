(function(){
var C=window.CAL,IMG=C.IMG,FY=C.FY,cover=C.cover;
var LANGS=[["ru","Русский"],["uk","Українська"],["en","English"],["lt","Lietuvių"],["lv","Latviešu"],["et","Eesti"],["pl","Polski"],["cs","Čeština"],["sk","Slovenčina"],["de","Deutsch"],["fr","Français"],["es","Español"],["it","Italiano"],["pt","Português"],["ro","Română"],["nl","Nederlands"],["sv","Svenska"],["no","Norsk"],["da","Dansk"],["fi","Suomi"],["hu","Magyar"],["bg","Български"],["sr","Српски"],["hr","Hrvatski"],["el","Ελληνικά"],["tr","Türkçe"],["ka","ქართული"],["hy","Հայերեն"],["he","עברית"],["yi","ייִדיש"],["ar","العربية"],["fa","فارسی"],["hi","हिन्दी"],["zh","中文"],["ja","日本語"],["ko","한국어"],["th","ไทย"],["vi","Tiếng Việt"],["id","Bahasa Indonesia"],["la","Latina"]];
// формат: [название, ширина мм, высота мм] ; 0 в мм = экран в пикселях
var FMTS=[["Настенный A3 · 297×420 мм",297,420],["A4 · 210×297 мм",210,297],["A5 · 148×210 мм",148,210],["A6 открытка · 105×148 мм",105,148],["Карманный · 70×100 мм",70,100],["Мини-карточка · 54×86 мм",54,86],["Экран телефона · 1080×1920",0,0]];
var RTL={he:1,yi:1,ar:1,fa:1},SUN={en:1,he:1,ja:1,ko:1,hi:1,th:1,pt:1,ar:1,yi:1};
var LA={M:["Ianuarius","Februarius","Martius","Aprilis","Maius","Iunius","Iulius","Augustus","September","October","November","December"],D:["Lun","Mar","Mer","Iov","Ven","Sab","Sol"]};
var YI={M:["ינואַר","פֿעברואַר","מערץ","אַפּריל","מײַ","יוני","יולי","אויגוסט","סעפּטעמבער","אָקטאבער","נאָוועמבער","דעצעמבער"],D:["מאָ","די","מי","דאָ","פר","שב","זו"]};
var Z={"Козерог":"♑","Водолей":"♒","Рыбы":"♓","Овен":"♈","Телец":"♉","Близнецы":"♊","Рак":"♋","Лев":"♌","Дева":"♍","Весы":"♎","Скорпион":"♏","Стрелец":"♐"};
var ZS={"Козерог":"kozerog","Водолей":"vodolej","Рыбы":"ryby","Овен":"oven","Телец":"telec","Близнецы":"bliznecy","Рак":"rak","Лев":"lev","Дева":"deva","Весы":"vesy","Скорпион":"skorpion","Стрелец":"strelec"};
var ZM=[["Козерог","Водолей"],["Водолей","Рыбы"],["Рыбы","Овен"],["Овен","Телец"],["Телец","Близнецы"],["Близнецы","Рак"],["Рак","Лев"],["Лев","Дева"],["Дева","Весы"],["Весы","Скорпион"],["Скорпион","Стрелец"],["Стрелец","Козерог"]];
var lang="ru",fmt=1;
try{var sl=localStorage.getItem("cal-lang");if(sl&&LANGS.some(function(a){return a[0]===sl}))lang=sl;var sf=localStorage.getItem("cal-fmt");if(sf!==null&&FMTS[+sf])fmt=+sf}catch(e){}
function names(l){
 if(l==="la")return LA;if(l==="yi")return YI;
 var cap=function(s){try{return s.charAt(0).toLocaleUpperCase(l)+s.slice(1)}catch(e){return s}};
 try{var loc=l+"-u-ca-gregory-nu-latn",fm=new Intl.DateTimeFormat(loc,{month:"long"}),fd=new Intl.DateTimeFormat(loc,{weekday:"short"});
  var M=[],D=[];for(var i=0;i<12;i++)M.push(cap(fm.format(new Date(2027,i,15))));for(i=0;i<7;i++)D.push(cap(fd.format(new Date(2027,0,4+i))).replace(/\.$/,""));return{M:M,D:D}}catch(e){return null}
}
function load(s){return new Promise(function(r){var i=new Image();i.onload=function(){r(i)};i.onerror=function(){r(null)};i.src=s})}
async function render(cv,m,O){
 O=O||{};var W=O.W||1200,H=O.H||1600,k=W/1200,bl=O.bleed||0;cv.width=W;cv.height=H;
 var x=cv.getContext("2d");x.scale(k,k);var Wb=1200,Hb=H/k,bx=bl/k,L=60+bx,R=Wb-60-bx;
 var N=names(lang)||names("en"),rtl=!!RTL[lang],sun=!!SUN[lang];
 x.fillStyle="#0f1113";x.fillRect(0,0,Wb,Hb);
 var ph=Math.round(Hb-bx-352);
 var im=(m<0||IMG[m])?await load(m<0?cover:IMG[m]):null;
 if(!im&&m>=0){x.fillStyle="#1d1c18";x.fillRect(0,0,Wb,ph);x.fillStyle="#6f6b62";x.textAlign="center";x.font="600 44px Georgia,serif";x.fillText("в разработке",Wb/2,ph/2)}
 if(im){var r=Math.max(Wb/im.width,ph/im.height),w=im.width*r,h=im.height*r;x.save();x.beginPath();x.rect(0,0,Wb,ph);x.clip();x.drawImage(im,(Wb-w)/2,(ph-h)*(FY[m]!=null?FY[m]:0.5),w,h);x.restore()}
 x.direction=rtl?"rtl":"ltr";
 if(m<0){x.textAlign="center";x.fillStyle="#ffd27a";x.font="700 110px Georgia,serif";x.fillText("2027",Wb/2,ph+150);x.font="34px Georgia,serif";x.fillStyle="#c9c5bc";x.fillText("CALENDARIUM · STUDIO FACTURA",Wb/2,ph+215);return}
 var z0=ZM[m][0],z1=ZM[m][1];
 x.textAlign=rtl?"right":"left";x.fillStyle="#ffd27a";x.font="700 46px Georgia,serif";x.fillText(N.M[m]+" 2027",rtl?R:L,ph+62);
 x.font="600 30px system-ui,sans-serif";x.fillStyle="#d9c9a8";
 var zs=[z0,z1],zi=await Promise.all(zs.map(function(q){return load("/nbn-zerkalo/img/zodiak/ico/"+ZS[q]+".webp")})),zr=24,gp=14,sep=36,items=[],tot=0;
 zs.forEach(function(q,j){var t=lang==="ru"?q:"";var tw=t?x.measureText(t).width:0,iw=zi[j]?zr*2:x.measureText(Z[q]).width;items.push({q:q,t:t,tw:tw,iw:iw,im:zi[j]});tot+=iw+(t?gp+tw:0)});tot+=sep;
 var cx=rtl?L:R-tot,cy=ph+48;
 items.forEach(function(it,j){
  if(j===1){x.textAlign="center";x.fillStyle="#d9c9a8";x.fillText("\u00b7",cx+sep/2,cy+12);cx+=sep}
  if(it.im){x.save();x.beginPath();x.arc(cx+zr,cy,zr,0,Math.PI*2);x.clip();var q2=Math.max(zr*2/it.im.width,zr*2/it.im.height);x.drawImage(it.im,cx+zr-it.im.width*q2/2,cy-it.im.height*q2/2,it.im.width*q2,it.im.height*q2);x.restore();x.strokeStyle="#d9b25a";x.lineWidth=2;x.beginPath();x.arc(cx+zr,cy,zr,0,Math.PI*2);x.stroke()}
  else{x.textAlign="left";x.fillStyle="#d9c9a8";x.fillText(Z[it.q],cx,cy+12)}
  cx+=it.iw;
  if(it.t){x.textAlign="left";x.fillStyle="#d9c9a8";x.fillText(it.t,cx+gp,cy+12);cx+=gp+it.tw}
 });
 var cw=(R-L)/7,first=sun?new Date(2027,m,1).getDay():(new Date(2027,m,1).getDay()+6)%7,n=new Date(2027,m+1,0).getDate();
 var col=function(c){return L+cw*(rtl?6-c:c)+cw/2};
 x.textAlign="center";x.font="600 26px system-ui,sans-serif";x.fillStyle="#9c988f";
 for(var i=0;i<7;i++){var di=sun?(i+6)%7:i;x.fillText(N.D[di],col(i),ph+104)}
 x.font="30px system-ui,sans-serif";
 for(var d=1;d<=n;d++){var p=first+d-1,c=p%7,row=Math.floor(p/7),we=sun?(c===0||c===6):c>4;x.fillStyle=we?"#ffd27a":"#ece9e2";x.fillText(String(d),col(c),ph+148+row*37)}
}
function size(withBleed){var f=FMTS[fmt];if(!f[1])return{W:1080,H:1920,bleed:0,mm:0,dpi:0};var px=function(mm){return Math.round(mm/25.4*300)},b=withBleed?35:0;return{W:px(f[1])+2*b,H:px(f[2])+2*b,bleed:b,dpi:300}}
function pngDpi(blob,dpi){if(!dpi)return Promise.resolve(blob);return blob.arrayBuffer().then(function(buf){var u=new Uint8Array(buf),pm=Math.round(dpi/0.0254),c=new Uint8Array(21),dv=new DataView(c.buffer);dv.setUint32(0,9);c.set([112,72,89,115],4);dv.setUint32(8,pm);dv.setUint32(12,pm);c[16]=1;
 var t=new Uint32Array(256);for(var n=0;n<256;n++){var v=n;for(var q=0;q<8;q++)v=v&1?0xEDB88320^(v>>>1):v>>>1;t[n]=v>>>0}var crc=-1;for(var i=4;i<17;i++)crc=t[(crc^c[i])&255]^(crc>>>8);dv.setUint32(17,(crc^-1)>>>0);
 var o=new Uint8Array(u.length+21);o.set(u.subarray(0,33));o.set(c,33);o.set(u.subarray(33),54);return new Blob([o],{type:"image/png"})})}
function save(b,name){var a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=name;a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},4000)}
var sleep=function(ms){return new Promise(function(r){setTimeout(r,ms)})};
var toB=function(c){return new Promise(function(r){c.toBlob(r,"image/png")})};
var fname=function(m){var f=FMTS[fmt],tag=f[1]?f[1]+"x"+f[2]+"mm":"phone-1080x1920";return"calendarium-2027-"+(m<0?"cover":String(m+1).padStart(2,"0"))+"-"+lang+"-"+tag};
// панель выбора
var ctl=document.getElementById("ctl");
if(ctl){ctl.innerHTML='<label>Язык <select id="cl"></select></label><label>Формат <select id="cf"></select></label>';
 var sL=document.getElementById("cl"),sF=document.getElementById("cf");
 LANGS.forEach(function(a){var o=document.createElement("option");o.value=a[0];o.textContent=a[1];sL.appendChild(o)});sL.value=lang;
 FMTS.forEach(function(a,i){var o=document.createElement("option");o.value=i;o.textContent=a[0];sF.appendChild(o)});sF.value=fmt;
 sL.onchange=function(){lang=sL.value;try{localStorage.setItem("cal-lang",lang)}catch(e){}redraw()};
 sF.onchange=function(){fmt=+sF.value;try{localStorage.setItem("cal-fmt",fmt)}catch(e){}redraw()};}

// ── живой режим: движение картинки + частицы по сезону; запись живых обоев ──
var PT=function(m){return m<0?3:[0,0,1,1,1,2,2,2,3,3,3,0][m]};/* 0 снег 1 лепестки 2 светлячки 3 листья */
function mkParts(m,Wb,ph){var t=PT(m),a=[];for(var i=0;i<46;i++)a.push({x:Math.random()*Wb,y:Math.random()*ph,r:2+Math.random()*5,v:18+Math.random()*40,s:Math.random()*6.28,w:0.4+Math.random()*0.9,t:t});return a}
function drawParts(x,P,tm,Wb,ph){P.forEach(function(q){
 var y,px;
 if(q.t===2){y=(q.y-q.v*tm*0.5)%ph;if(y<0)y+=ph;px=q.x+Math.sin(tm*q.w+q.s)*30;x.fillStyle="rgba(255,226,150,"+(0.35+0.35*Math.sin(tm*2*q.w+q.s))+")"}
 else{y=(q.y+q.v*tm)%ph;px=q.x+Math.sin(tm*q.w+q.s)*(q.t===0?18:44);
  x.fillStyle=q.t===0?"rgba(255,255,255,.8)":q.t===1?"rgba(255,235,240,.75)":"rgba(222,140,60,.8)"}
 x.beginPath();if(q.t===3||q.t===1){x.ellipse(px,y,q.r*1.5,q.r*.8,tm*q.w+q.s,0,6.28)}else{x.arc(px,y,q.r*(q.t===2?1.2:.8),0,6.28)}x.fill()})}
async function startLive(cv,m,W,H){
 var k=W/1200,Hb=H/k,ph=Math.round(Hb-352);
 var st=document.createElement("canvas");await render(st,m,{W:W,H:H});
 var im=(m<0||IMG[m])?await load(m<0?cover:IMG[m]):null;
 var P=mkParts(m,1200,ph),t0=performance.now(),run={on:true};
 cv.width=W;cv.height=H;var x=cv.getContext("2d");
 function frame(now){if(!run.on)return;var tm=(now-t0)/1000,z=1+0.05*(0.5-0.5*Math.cos(tm*0.8)),pan=Math.sin(tm*0.5);
  x.setTransform(1,0,0,1,0,0);x.drawImage(st,0,0);
  x.save();x.scale(k,k);x.beginPath();x.rect(0,0,1200,ph);x.clip();x.fillStyle="#0f1113";x.fillRect(0,0,1200,ph);
  if(im){var r=Math.max(1200/im.width,ph/im.height)*z,w=im.width*r,h=im.height*r;x.drawImage(im,(1200-w)/2+pan*10,(ph-h)*(FY[m]!=null?FY[m]:0.5),w,h)}
  drawParts(x,P,tm,1200,ph);x.restore();
  x.setTransform(1,0,0,1,0,0);x.drawImage(st,0,ph*k,W,H-ph*k,0,ph*k,W,H-ph*k);
  run.raf=requestAnimationFrame(frame)}
 run.raf=requestAnimationFrame(frame);run.stop=function(){run.on=false;cancelAnimationFrame(run.raf)};return run}
async function recordLive(m,b,tx){
 if(!window.MediaRecorder){b.textContent="Браузер не умеет записывать";setTimeout(function(){b.textContent=tx},2500);return}
 b.disabled=true;var c=document.createElement("canvas");c.style.cssText="position:fixed;left:-9999px";document.body.appendChild(c);
 var run=await startLive(c,m,1080,1920),st=c.captureStream(30),mt=["video/mp4;codecs=avc1","video/webm;codecs=vp9","video/webm"].filter(function(q){return MediaRecorder.isTypeSupported(q)})[0]||"",
 rec=new MediaRecorder(st,mt?{mimeType:mt,videoBitsPerSecond:6000000}:{}),ch=[];rec.ondataavailable=function(e){if(e.data.size)ch.push(e.data)};
 rec.onstop=function(){run.stop();var bl=new Blob(ch,{type:rec.mimeType||"video/webm"});save(bl,fname(m).replace(/-\d+x\d+mm|-phone-1080x1920/,"")+"-live."+(/mp4/.test(bl.type)?"mp4":"webm"));c.remove();b.disabled=false;b.textContent=tx};
 rec.start();var sec=9,i=0;b.textContent="Записываю… "+sec;var tm=setInterval(function(){i++;b.textContent="Записываю… "+(sec-i);if(i>=sec){clearInterval(tm);rec.stop()}},1000)}
var g=document.getElementById("g"),pages=[];
function pv(){var f=FMTS[fmt],r=f[1]?f[2]/f[1]:1920/1080;return{W:1200,H:Math.round(1200*r)}}
function redraw(){var s=pv();pages.forEach(function(p){render(p.cv,p.m,s)})}
for(var m=-1;m<12;m++)(function(m){
 var d=document.createElement("div");d.className="pg";
 var MN0=names("ru");
 d.innerHTML="<h2>"+(m<0?"Обложка":MN0.M[m])+"</h2><canvas></canvas><button type=\"button\">Скачать на экран</button><button type=\"button\" class=\"lv\">✨ Оживить</button><button type=\"button\" class=\"lw\">🎞 Живые обои (видео)</button><button type=\"button\" class=\"pr\">🖨 Для принтера (выбранный формат)</button><button type=\"button\" class=\"tp\">🏭 Для типографии (RGB, вылеты 3 мм)</button>";
 g.appendChild(d);var cv=d.querySelector("canvas");pages.push({cv:cv,m:m});
 if(m>=0&&!IMG[m]){d.querySelectorAll("button").forEach(function(b){b.disabled=true;b.style.opacity=".4";b.style.cursor="default";b.textContent="В разработке"});return}

 var lvb=d.querySelector(".lv"),lwb=d.querySelector(".lw"),lrun=null;
 if(lvb)lvb.onclick=async function(){if(lrun){lrun.stop();lrun=null;lvb.textContent="✨ Оживить";render(cv,m,pv());return}lvb.textContent="⏸ Остановить";var s2=pv();lrun=await startLive(cv,m,s2.W,s2.H)};
 if(lwb)lwb.onclick=function(){recordLive(m,lwb,"🎞 Живые обои (видео)")};
 d.querySelector("button").onclick=async function(){var c=document.createElement("canvas");await render(c,m,{W:1200,H:1600});save(await toB(c),fname(m).replace(/-\d+x\d+mm|-phone-1080x1920/,"")+"-screen.png")};
 d.querySelector(".pr").onclick=async function(e){var b=e.target,t=b.textContent;b.textContent="Готовлю…";var s=size(false),c=document.createElement("canvas");await render(c,m,{W:s.W,H:s.H});save(await pngDpi(await toB(c),s.dpi),fname(m)+"-print"+(s.dpi?"-300dpi":"")+".png");b.textContent=t};
 d.querySelector(".tp").onclick=async function(e){var b=e.target,t=b.textContent;b.textContent="Готовлю…";var s=size(true),c=document.createElement("canvas");await render(c,m,{W:s.W,H:s.H,bleed:s.bleed});save(await pngDpi(await toB(c),s.dpi),fname(m)+"-bleed3mm-RGB-300dpi.png");
  var x=c.getContext("2d"),id=x.getImageData(0,0,c.width,c.height),P=id.data;for(var ch=0;ch<3;ch++){var o=document.createElement("canvas");o.width=c.width;o.height=c.height;var ox=o.getContext("2d"),od=ox.createImageData(c.width,c.height),Q=od.data;for(var i=0;i<P.length;i+=4){Q[i]=Q[i+1]=Q[i+2]=P[i+ch];Q[i+3]=255}ox.putImageData(od,0,0);await sleep(500);save(await pngDpi(await toB(o),s.dpi),fname(m)+"-channel-"+"RGB"[ch]+".png")}b.textContent=t};
})(m);
redraw();
})();

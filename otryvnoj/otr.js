// Отрывной календарь (28.12.2026): листок это бумага на сетке, держится за линию отрыва и рвётся по ней от края к краю
import * as T from "three";import{den,faza}from"./nebo.js?v=1";
const $=i=>document.getElementById(i),KEY="sf-otryv";
const G={vno:["Вильнюс",54.687,25.28,"Europe/Vilnius"],kun:["Каунас",54.898,23.904,"Europe/Vilnius"],klj:["Клайпеда",55.703,21.144,"Europe/Vilnius"],kbp:["Киев",50.45,30.523,"Europe/Kyiv"],lwo:["Львов",49.84,24.03,"Europe/Kyiv"],ods:["Одесса",46.482,30.723,"Europe/Kyiv"],waw:["Варшава",52.23,21.01,"Europe/Warsaw"],rix:["Рига",56.949,24.105,"Europe/Riga"],tll:["Таллин",59.437,24.754,"Europe/Tallinn"],msq:["Минск",53.9,27.567,"Europe/Minsk"],mow:["Москва",55.756,37.617,"Europe/Moscow"],ber:["Берлин",52.52,13.405,"Europe/Berlin"],lon:["Лондон",51.507,-.128,"Europe/London"],par:["Париж",48.857,2.352,"Europe/Paris"],rom:["Рим",41.903,12.496,"Europe/Rome"],jrs:["Иерусалим",31.768,35.214,"Asia/Jerusalem"],nyc:["Нью-Йорк",40.713,-74.006,"America/New_York"],tyo:["Токио",35.68,139.69,"Asia/Tokyo"],hrk:["Харьков",49.993,36.231,"Europe/Kyiv"],dnp:["Днепр",48.465,35.046,"Europe/Kyiv"],spb:["Санкт-Петербург",59.939,30.316,"Europe/Moscow"],kiv:["Кишинёв",47.01,28.864,"Europe/Chisinau"],ala:["Алматы",43.238,76.946,"Asia/Almaty"],dub:["Дублин",53.35,-6.26,"Europe/Dublin"],tor:["Торонто",43.653,-79.383,"America/Toronto"],lax:["Лос-Анджелес",34.052,-118.244,"America/Los_Angeles"],syd:["Сидней",-33.869,151.209,"Australia/Sydney"]};
const W={uk:{m:"СІЧЕНЬ ЛЮТИЙ БЕРЕЗЕНЬ КВІТЕНЬ ТРАВЕНЬ ЧЕРВЕНЬ ЛИПЕНЬ СЕРПЕНЬ ВЕРЕСЕНЬ ЖОВТЕНЬ ЛИСТОПАД ГРУДЕНЬ".split(" "),d:"НЕДІЛЯ ПОНЕДІЛОК ВІВТОРОК СЕРЕДА ЧЕТВЕР П’ЯТНИЦЯ СУБОТА".split(" "),v:"Схід",z:"Захід",dl:"День",f:["Молодик","Перша чверть","Повня","Остання чверть"],r:"Росте",u:"Спадає",n:"тиж.",dr:"День із другом",ot:"Відповідь",po:"Показати відповідь",zn:"Козоріг Водолій Риби Овен Телець Близнюки Рак Лев Діва Терези Скорпіон Стрілець".split(" ")},
ru:{m:"ЯНВАРЬ ФЕВРАЛЬ МАРТ АПРЕЛЬ МАЙ ИЮНЬ ИЮЛЬ АВГУСТ СЕНТЯБРЬ ОКТЯБРЬ НОЯБРЬ ДЕКАБРЬ".split(" "),d:"ВОСКРЕСЕНЬЕ ПОНЕДЕЛЬНИК ВТОРНИК СРЕДА ЧЕТВЕРГ ПЯТНИЦА СУББОТА".split(" "),v:"Восход",z:"Заход",dl:"День",f:["Новолуние","Первая четверть","Полнолуние","Последняя четверть"],r:"Растёт",u:"Убывает",n:"нед.",s:"Солнце в знаке",dr:"День с другом",ot:"Ответ",po:"Показать ответ",zn:"Козерог Водолей Рыбы Овен Телец Близнецы Рак Лев Дева Весы Скорпион Стрелец".split(" ")},
lt:{m:"SAUSIS VASARIS KOVAS BALANDIS GEGUŽĖ BIRŽELIS LIEPA RUGPJŪTIS RUGSĖJIS SPALIS LAPKRITIS GRUODIS".split(" "),d:"SEKMADIENIS PIRMADIENIS ANTRADIENIS TREČIADIENIS KETVIRTADIENIS PENKTADIENIS ŠEŠTADIENIS".split(" "),v:"Teka",z:"Leidžiasi",dl:"Diena",f:["Jaunatis","Priešpilnis","Pilnatis","Delčia"],r:"Auga",u:"Dyla",n:"sav.",s:"Saulė ženkle",dr:"Diena su draugu",ot:"Atsakymas",po:"Показать ответ",zn:"Ožiaragis Vandenis Žuvys Avinas Jautis Dvyniai Vėžys Liūtas Mergelė Svarstyklės Skorpionas Šaulys".split(" ")},
en:{m:"JANUARY FEBRUARY MARCH APRIL MAY JUNE JULY AUGUST SEPTEMBER OCTOBER NOVEMBER DECEMBER".split(" "),d:"SUNDAY MONDAY TUESDAY WEDNESDAY THURSDAY FRIDAY SATURDAY".split(" "),v:"Rises",z:"Sets",dl:"Day",f:["New moon","First quarter","Full moon","Last quarter"],r:"Waxing",u:"Waning",n:"wk",s:"Sun in",dr:"A day with a friend",ot:"Answer",po:"Show the answer",zn:"Capricorn Aquarius Pisces Aries Taurus Gemini Cancer Leo Virgo Libra Scorpio Sagittarius".split(" ")}};
const ZN="kozerog vodolej ryby oven telec bliznecy rak lev deva vesy skorpion strelec".split(" "),ZD=[20,19,20,20,21,21,22,23,23,23,22,22];
const DR="shurik|Шурик|Šurikas|Shurik;lyalya|Ляля|Lialia|Lyalya;notka|Нотка|Notka|Notka;garik|Гарик|Garikas|Garik;chatik|Чатик|Čatikas|Chatik;pochemuchka|Почемучка|Počemučka|Pochemuchka;akva|Аква|Akva|Aqua;dina|Дина|Dina|Dina;tembrik|Тембрик|Tembrikas|Tembrik;luna|Луна|Luna|Luna;chipik|Чипик|Čipikas|Chipik;dzhemma|Джемма|Džema|Dzhemma;kadrik|Кадрик|Kadrikas|Kadrik;lola|Лола|Lola|Lola;pilotik|Пилотик|Pilotikas|Pilotik;mira|Мира|Mira|Mira;cyan|Цянь|Cian|Tsyan;mirosha|Мироша|Miroša|Mirosha;rina|Рина|Rina|Rina;arsik|Арсик|Arsikas|Arsik;trisha|Триша|Triša|Trisha;maskik|Маскик|Maskikas|Maskik;optimus|Оптимус|Optimusas|Optimus;alisa|Алиса|Alisa|Alisa;guglik|Гуглик|Guglikas|Guglik;aurik|Аурик|Aurikas|Aurik;vikilipik|Викилипик|Vikilipikas|Vikilipik;gallik|Галлик|Galikas|Gallik;droidik|Дроидик|Droidikas|Droidik;aerik|Аэрик|Aerikas|Aerik;lovablik|Ловаблик|Lovablikas|Lovablik".split(";").map(x=>x.split("|"));"Шурик Ляля Нотка Гарик Чатик Чомучка Аква Діна Тембрик Луна Чіпік Джемма Кадрик Лола Пілотик Міра Цянь Міроша Ріна Арсик Тріша Маскик Оптимус Аліса Гуглик Аурик Вікіліпік Галлік Дроїдик Аерик Ловаблик".split(" ").forEach((n,i)=>DR[i][4]=n);
const FON=["ek_peredacha","ek_koza","krolik","drakon","zmeya","tigr","obezyana","byk","petuh","krysa","kaban","sobaka"],SEZ=m=>m<2||m===11?"zima":m<5?"vesna":m<8?"leto":"osen";
const zap=(k,v)=>{try{v===undefined?0:localStorage.setItem(k,v);return localStorage.getItem(k)}catch(e){return v??null}};
// издание календаря: свои праздники, именины и оборот; по умолчанию как язык сайта, но можно выбрать другое
const LI={ru:1,lt:2,en:3,uk:4},GI={ru:"vno",lt:"vno",uk:"kbp",en:"lon"},izSam=()=>{const l=(zap("sf-site-lang")||document.documentElement.lang||"ru").slice(0,2);return l==="be"?"ru":LI[l]?l:"en"};
const izVyb=()=>{const q=new URLSearchParams(location.search).get("kal"),v=LI[q]?q:zap(KEY+"-i");return LI[v]?v:null};
let izd=izVyb()||izSam();const DD={},data=async g=>DD[g]||(DD[g]=(await import("/nbn-zerkalo/otryvnoj/data/"+g+".js?v=1")).default);let D=await data(izd);const N=D.length;
let gor=G[zap(KEY+"-g")]?zap(KEY+"-g"):GI[izd],zvuk=zap(KEY+"-z")!=="0",smotr=-1;
const yaz=()=>izd;
const segod=()=>{const q=new URLSearchParams(location.search).get("den"),t=q||new Intl.DateTimeFormat("sv-SE",{timeZone:G[gor][3]}).format(new Date());let i=D.findIndex(x=>x[0]===t);return i<0?(t<D[0][0]?0:N):i};
let verh=parseInt(zap(KEY)??"-1",10);if(!(verh>=0&&verh<=N))verh=Math.min(segod(),N-1);
const vid=()=>smotr>=0?smotr:verh;
// ---------- рисуем листок ----------
const LW=1080,LH=1440,IM={};
const img=s=>IM[s]||(IM[s]=new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.onerror=()=>r(null);i.src=s}));
const bum=(()=>{const c=document.createElement("canvas");c.width=LW;c.height=LH;const x=c.getContext("2d"),g=x.createLinearGradient(0,0,0,LH);g.addColorStop(0,"#f6eedc");g.addColorStop(1,"#efe4cc");x.fillStyle=g;x.fillRect(0,0,LW,LH);let s=5;const r=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<5200;i++){x.strokeStyle=r()<.5?"rgba(120,88,48,.055)":"rgba(255,255,255,.2)";x.lineWidth=.6+r();const a=r()*LW,b=r()*LH,q=r()*6.3,l=6+r()*22;x.beginPath();x.moveTo(a,b);x.lineTo(a+Math.cos(q)*l,b+Math.sin(q)*l);x.stroke()}return c})();
const SR='Georgia,"Times New Roman",serif',KR="#b3202b",CH="#2a211b";
function stroki(x,t,w){const o=[];let l="";for(const s of t.split(/\s+/)){const n=l?l+" "+s:s;if(x.measureText(n).width>w&&l){o.push(l);l=s}else l=n}if(l)o.push(l);return o}
function zavit(x,cx,y,s){x.save();x.translate(cx,y);x.scale(s,1);x.strokeStyle=CH;x.lineWidth=4;x.lineCap="round";x.beginPath();x.moveTo(0,0);x.bezierCurveTo(40,-34,90,26,150,0);x.bezierCurveTo(182,-16,170,-44,146,-34);x.bezierCurveTo(130,-26,142,-8,156,-16);x.stroke();x.restore()}
function luna(x,cx,cy,r,f){x.fillStyle="#3a3140";x.beginPath();x.arc(cx,cy,r,0,7);x.fill();const k=Math.cos(2*Math.PI*f),p=f<.5;x.fillStyle="#fff6da";x.beginPath();x.arc(cx,cy,r-3,-Math.PI/2,Math.PI/2,!p);x.ellipse(cx,cy,Math.abs(k)*(r-3),r-3,0,Math.PI/2,-Math.PI/2,p?k>0:k<0);x.fill();x.strokeStyle=CH;x.lineWidth=3;x.beginPath();x.arc(cx,cy,r,0,7);x.stroke()}
const isoNed=d=>{const t=new Date(d);t.setUTCDate(t.getUTCDate()+4-(t.getUTCDay()||7));return Math.ceil(((t-Date.UTC(t.getUTCFullYear(),0,1))/864e5+1)/7)};
const znak=(m,d)=>(d>=ZD[m]?m+1:m)%12;
const drug=i=>DR[(i*7+3)%DR.length];
async function lico(i){const c=document.createElement("canvas");c.width=LW;c.height=LH;const x=c.getContext("2d");x.drawImage(bum,0,0);const [iso,pr,im]=D[i],L=yaz(),w=W[L],d=new Date(iso+"T00:00:00Z"),m=d.getUTCMonth(),n=d.getUTCDate(),y=d.getUTCFullYear(),wd=d.getUTCDay(),li=LI[L],kr=pr.some(p=>p[0])||wd===0,g=G[gor],a=den(iso,{la:g[1],lo:g[2],tz:g[3]});
  x.textAlign="center";x.fillStyle=CH;x.font="700 62px "+SR;x.fillText(y,LW/2,132);zavit(x,LW/2+96,112,1);zavit(x,LW/2-96,112,-1);x.fillRect(110,162,LW-220,5);
  x.font="800 112px system-ui,Arial,sans-serif";let fs=112;while(x.measureText(w.m[m]).width>LW-240)x.font="800 "+(--fs)+"px system-ui,Arial,sans-serif";x.fillText(w.m[m],LW/2,280);
  x.fillStyle=kr?KR:CH;x.font="700 430px "+SR;x.fillText(n,LW/2,652);
  // солнце
  const sx=182,sy=392;x.strokeStyle=CH;x.lineWidth=5;x.fillStyle="#f3b63b";x.beginPath();for(let q=0;q<32;q++){const R0=q%2?52:72,A=q*Math.PI/16;x.lineTo(sx+Math.cos(A)*R0,sy+Math.sin(A)*R0)}x.closePath();x.fill();x.lineWidth=3;x.stroke();x.fillStyle="#fbd673";x.beginPath();x.arc(sx,sy,38,0,7);x.fill();x.stroke();
  const ryad=(px,al,r)=>r.forEach(([k,v],q)=>{const yy=516+q*62;x.fillStyle=CH;x.textAlign=al;x.font="500 32px system-ui,Arial";x.fillText(k,px,yy-1+0);x.font="700 40px system-ui,Arial";x.fillText(v,px,yy+36);});
  const blok=(px,r)=>{x.textAlign="center";let yy=510;for(const [k,v] of r){x.fillStyle="#6a5a48";x.font="500 29px system-ui,Arial";x.fillText(k,px,yy);x.fillStyle=CH;x.font="700 41px system-ui,Arial";x.fillText(v,px,yy+40);yy+=78}};
  blok(sx,[[w.v,a.su],[w.z,a.sd],[w.dl,a.dl]]);luna(x,LW-sx,sy,56,a.f);blok(LW-sx,[[a.k>=0?w.f[a.k]:a.rast?w.r:w.u,a.mu],[w.z,a.md]]);
  x.fillStyle=kr?KR:CH;fs=96;do x.font="800 "+(fs--)+"px system-ui,Arial,sans-serif";while(x.measureText(w.d[wd]).width>LW-220);x.textAlign="center";x.fillText(w.d[wd],LW/2,822);
  let yy=902;const P=pr.slice(0,3);for(const p of P){x.fillStyle=p[0]?KR:CH;let f=P.length>2?38:44;x.font="700 "+f+"px "+SR;const s=stroki(x,p[1],LW-230);for(const t of s.slice(0,2)){x.fillText(t,LW/2,yy);yy+=f+9}}
  if(!P.length){x.fillStyle="#a58f6d";x.font="44px "+SR;x.fillText("❦",LW/2,900)}
  const q=Math.max(1042,Math.min(yy+4,1064));x.fillStyle=CH;x.fillRect(110,q-22,LW-220,3);x.font="italic 700 45px "+SR;stroki(x,im.join(", "),LW-250).slice(0,2).forEach((t,z)=>x.fillText(t,LW/2,q+36+z*54));
  const z=znak(m,n),dr=drug(i),[zi,di]=await Promise.all([img("/nbn-zerkalo/img/zodiak/ico/"+ZN[z]+".webp"),img("/nbn-zerkalo/img/opros-3d/"+dr[0]+".webp")]);
  if(zi){x.save();x.beginPath();x.arc(190,1254,66,0,7);x.clip();x.drawImage(zi,124,1188,132,132);x.restore();x.strokeStyle="#a5803f";x.lineWidth=4;x.beginPath();x.arc(190,1254,67,0,7);x.stroke()}
  if(di){const h=200,ww=h*di.width/di.height;x.drawImage(di,LW/2-ww/2,1152,ww,h)}
  x.fillStyle=CH;x.font="600 30px system-ui,Arial";x.fillText(w.zn[z],190,1362);x.font="700 34px "+SR;x.fillText(dr[li],LW/2,1392);
  const dn=Math.round((d-Date.UTC(y,0,1))/864e5)+1,vs=y%4?365:366;x.font="700 44px "+SR;x.fillText(isoNed(d)+" "+w.n,LW-190,1262);x.font="500 32px system-ui,Arial";x.fillText(dn+" – "+(vs-dn),LW-190,1312);
  const p=x.createLinearGradient(0,0,0,40);p.addColorStop(0,"rgba(70,45,20,.28)");p.addColorStop(1,"rgba(70,45,20,0)");x.fillStyle=p;x.fillRect(0,0,LW,40);return c}
async function oborot(i){const c=document.createElement("canvas");c.width=LW;c.height=LH;const x=c.getContext("2d");x.drawImage(bum,0,0);const o=D[i][3],dr=drug(i),L=yaz();x.textAlign="center";x.fillStyle=KR;x.strokeStyle="#a5803f";x.lineWidth=4;x.strokeRect(70,70,LW-140,LH-140);x.lineWidth=2;x.strokeRect(86,86,LW-172,LH-172);
  if(L==="lt"){const di=await img("/nbn-zerkalo/img/opros-3d/"+dr[0]+".webp");if(di){const h=760,w=h*di.width/di.height;x.drawImage(di,LW/2-w/2,320,w,h)}return c}
  x.font="700 66px "+SR;x.fillText(o[0],LW/2,214);zavit(x,LW/2+20,274,1);zavit(x,LW/2-20,274,-1);x.fillStyle=CH;let y=370;if(o[2]){x.font="italic 700 46px "+SR;for(const s of stroki(x,o[2],LW-260)){x.fillText(s,LW/2,y);y+=60}y+=24}
  let f=64;const mx=o[3]?420:560;let s;do{x.font=f+"px "+SR;s=stroki(x,o[1],LW-250);f-=2}while(s.length*(f+2)*1.34>mx+(o[2]?0:80));y+=f*.5;for(const t of s){x.fillText(t,LW/2,y);y+=(f+2)*1.34}
  if(o[3]){x.save();x.translate(LW/2,y+60);x.rotate(Math.PI);x.fillStyle="#6a5a48";x.font="italic 42px "+SR;stroki(x,W[L].ot+": "+o[3],LW-260).reverse().forEach((t,q)=>x.fillText(t,0,-q*50));x.restore()}
  const di=await img("/nbn-zerkalo/img/opros-3d/"+dr[0]+".webp");if(di){const h=300,w=h*di.width/di.height;x.drawImage(di,LW/2-w/2,LH-460,w,h)}x.fillStyle=CH;x.font="700 38px "+SR;x.fillText(dr[LI[L]],LW/2,LH-112);return c}
// ---------- сцена ----------
const cv=$("sc"),re=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});re.setPixelRatio(Math.min(devicePixelRatio||1,2));re.shadowMap.enabled=true;re.shadowMap.type=T.PCFSoftShadowMap;re.outputColorSpace=T.SRGBColorSpace;
const sc=new T.Scene,cam=new T.PerspectiveCamera(24,.62,.1,60);const SW=3.75,SH=5,VY=2.05;// верх листка
sc.add(new T.HemisphereLight(0xffffff,0xb9a68a,2.1));const sun=new T.DirectionalLight(0xfff2dc,1.55);sun.position.set(-3,6,7);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-4,right:4,top:5,bottom:-6,near:1,far:20});sun.shadow.radius=6;sun.shadow.bias=-.0015;sc.add(sun);
const tx=c=>{const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
// доска
const rr=(w,h,r)=>{const s=new T.Shape,a=-w/2,b=-h/2;s.moveTo(a+r,b);s.lineTo(a+w-r,b);s.quadraticCurveTo(a+w,b,a+w,b+r);s.lineTo(a+w,b+h-r);s.quadraticCurveTo(a+w,b+h,a+w-r,b+h);s.lineTo(a+r,b+h);s.quadraticCurveTo(a,b+h,a,b+h-r);s.lineTo(a,b+r);s.quadraticCurveTo(a,b,a+r,b);return s};
const BW=4.55,BH=8.55,dos=new T.Mesh(new T.ExtrudeGeometry(rr(BW,BH,.18),{depth:.12,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:4}),new T.MeshStandardMaterial({color:0x5a2f1c,roughness:.5}));dos.position.set(0,.52,-.36);dos.receiveShadow=dos.castShadow=true;sc.add(dos);const stena=new T.Mesh(new T.PlaneGeometry(30,20),new T.ShadowMaterial({color:0x4a2c12,opacity:.34}));stena.position.z=-.62;stena.receiveShadow=true;sc.add(stena);
const kart=new T.Mesh(new T.PlaneGeometry(4.2,4.2*9/16),new T.MeshBasicMaterial({color:0xffffff,toneMapped:false})),ram=new T.Mesh(kart.geometry,new T.MeshBasicMaterial({transparent:true,toneMapped:false}));kart.position.set(0,3.42,-.17);ram.position.set(0,3.42,-.165);sc.add(kart,ram);
const zol=new T.MeshStandardMaterial({color:0xe0aa45,metalness:.25,roughness:.35});
const plan=new T.Mesh(new T.BoxGeometry(SW+.12,.17,.2),zol);plan.position.set(0,VY+.05,.03);plan.castShadow=true;sc.add(plan);for(const q of[-1,1]){const b=new T.Mesh(new T.SphereGeometry(.05,16,12),new T.MeshStandardMaterial({color:0x7a4a18,metalness:.6,roughness:.4}));b.position.set(q*(SW/2-.12),VY+.05,.13);sc.add(b)}
// пачка листков: с годом тоньшает
const kr=document.createElement("canvas");kr.width=8;kr.height=256;{const x=kr.getContext("2d");for(let i=0;i<128;i++){x.fillStyle=i%2?"#e9dec6":"#cbbd9f";x.fillRect(0,i*2,8,2)}}
const kt=tx(kr);kt.wrapS=T.RepeatWrapping;const pach=new T.Mesh(new T.BoxGeometry(SW,SH,1),new T.MeshStandardMaterial({color:0xe6dac0,roughness:.95}));pach.receiveShadow=true;sc.add(pach);
const plos=new T.Mesh(new T.PlaneGeometry(SW,SH),new T.MeshStandardMaterial({roughness:.95}));plos.position.set(0,VY-SH/2,-.004);plos.receiveShadow=true;sc.add(plos);
// листок-бумага
const X=16,Y=22,PN=(X+1)*(Y+1),geo=new T.PlaneGeometry(SW,SH,X,Y);geo.translate(0,VY-SH/2,0);const pos=geo.attributes.position,rest=pos.array.slice(),prev=pos.array.slice(),IW=new Float32Array(PN).fill(1);
const mf=new T.MeshStandardMaterial({roughness:.95,side:T.FrontSide}),mb=new T.MeshStandardMaterial({roughness:.95,side:T.BackSide}),lf=new T.Mesh(geo,mf),lb=new T.Mesh(geo,mb);lf.castShadow=lb.castShadow=true;lf.frustumCulled=lb.frustumCulled=false;const list=new T.Group;list.add(lf,lb);sc.add(list);
const SV=[];const id=(i,j)=>j*(X+1)+i,ln=(a,b,k)=>{const q=(n)=>rest[a*3+n]-rest[b*3+n];SV.push([a,b,Math.hypot(q(0),q(1)),k])};
for(let j=0;j<=Y;j++)for(let i=0;i<=X;i++){if(i<X)ln(id(i,j),id(i+1,j),1);if(j<Y)ln(id(i,j),id(i,j+1),1);if(i<X&&j<Y){ln(id(i,j),id(i+1,j+1),.9);ln(id(i+1,j),id(i,j+1),.9)}if(i<X-1)ln(id(i,j),id(i+2,j),.55);if(j<Y-1)ln(id(i,j),id(i,j+2),.55);if(i<X-3)ln(id(i,j),id(i+4,j),.12);if(j<Y-3)ln(id(i,j),id(i,j+4),.12)}
let pin=[],hv=-1,cel=new T.Vector3,sost="pokoj",vr=0,ubeg=0;
function vNol(){pos.array.set(rest);prev.set(rest);pin=Array(X+1).fill(true);hv=-1;pos.needsUpdate=true;geo.computeVertexNormals();list.position.set(0,0,0);list.rotation.set(0,0,0);sost="pokoj"}
// ---------- звук бумаги ----------
let ac=null;const zv=()=>{if(!zvuk)return null;try{ac||=new(window.AudioContext||webkitAudioContext);ac.state==="suspended"&&ac.resume()}catch(e){}return ac};
function shoroh(d,f,v,q=1.2){const a=zv();if(!a)return;const n=Math.floor(a.sampleRate*d),b=a.createBuffer(1,n,a.sampleRate),x=b.getChannelData(0);let g=0;for(let i=0;i<n;i++){if(Math.random()<.004)g=.4+Math.random();g*=.9985;x[i]=(Math.random()*2-1)*(g+.18)*Math.sin(Math.PI*i/n)}const s=a.createBufferSource(),fl=a.createBiquadFilter(),k=a.createGain();s.buffer=b;fl.type="bandpass";fl.frequency.value=f;fl.Q.value=q;k.gain.value=v;s.connect(fl).connect(k).connect(a.destination);s.start()}
const tresk=()=>shoroh(.05+Math.random()*.05,2400+Math.random()*2600,.9,.8);
// ---------- шаг бумаги ----------
function shag(dt){const p=pos.array,n=PN,own=sost==="letit";
  for(let k=0;k<n;k++){if(k<=X&&pin[k])continue;for(let a=0;a<3;a++){const q=k*3+a,v=(p[q]-prev[q])*(own?.985:.93);prev[q]=p[q];p[q]+=v+(a===1?-(own?3.1:hv<0?1.4:.9)*dt*dt:a===2?(own?1.1*Math.sin(vr*3+p[k*3])*dt*dt:-.5*dt*dt):0)}}
  for(let it=0;it<11;it++){if(hv>=0){const q=hv*3,s=it<10?.6:1;p[q]+=(cel.x-p[q])*s;p[q+1]+=(cel.y-p[q+1])*s;p[q+2]+=(cel.z-p[q+2])*s}
    for(const[a,b,l,k]of SV){const A=a*3,B=b*3,x=p[A]-p[B],y=p[A+1]-p[B+1],z=p[A+2]-p[B+2],d=Math.sqrt(x*x+y*y+z*z)||1e-6,wa=(a<=X&&pin[a])?0:1,wb=(b<=X&&pin[b])?0:1,w=wa+wb;if(!w)continue;const f=(d-l)/d*k/w;p[A]-=x*f*wa;p[A+1]-=y*f*wa;p[A+2]-=z*f*wa;p[B]+=x*f*wb;p[B+1]+=y*f*wb;p[B+2]+=z*f*wb}
    if(!own)for(let k=0;k<n;k++)if(p[k*3+2]<.004)p[k*3+2]=.004}
  if(hv>=0&&sost==="tyanut"&&smotr<0)rvem();pos.needsUpdate=true;geo.computeVertexNormals()}
let zamok=0;
function rvem(){const p=pos.array;let l=0,r=X;while(l<=X&&!pin[l])l++;while(r>=0&&!pin[r])r--;if(l>r)return;const nat=k=>{const a=k*3,b=(k+X+1)*3;return Math.hypot(p[a]-p[b],p[a+1]-p[b+1],p[a+2]-p[b+2])/(SH/Y)-1};
  const tl=nat(l),tr=nat(r),side=tl>tr?l:r,t=Math.max(tl,tr);if(t<.05)return;
  if(verh>segod()){if(performance.now()-zamok>1600){zamok=performance.now();soob("Этот день ещё не наступил. Утром приходи его отрывать.");shoroh(.12,900,.35)}hv=-1;sost="vozvrat";return}
  if(vr-ubeg<.018)return;ubeg=vr;pin[side]=false;tresk();navigator.vibrate?.(6);if(!pin.some(Boolean))otorvan()}
function otorvan(){sost="ruka";shoroh(.35,3000,.7)}
function brosit(){sost="letit";vr=0;const p=pos.array,vx=(cel.x)*.012+(Math.random()-.5)*.03;for(let k=0;k<PN;k++){prev[k*3]-=vx*.5;prev[k*3+2]=p[k*3+2]-.035-.012*(k%(X+1))/X}shoroh(.6,1500,.3)}
// ---------- время ----------
let tp=0,gde="",zhivo=true,dolg=0;const tik=t=>{requestAnimationFrame(tik);const dt=Math.min(.05,(t-tp)/1e3||.016);tp=t;if(sost==="pokoj"&&!zhivo)return;
  if(sost==="tyanut"||sost==="ruka"||sost==="letit"||sost==="vozvrat"){dolg=Math.min(dolg+dt,.05);while(dolg>=1/60){vr+=1/60;shag(1/60);dolg-=1/60}
    if(sost==="vozvrat"){const p=pos.array;let m=0;for(let k=0;k<PN*3;k++){const d=rest[k]-p[k];p[k]+=d*.14;prev[k]=p[k];m=Math.max(m,Math.abs(d))}geo.computeVertexNormals();if(m<.004&&pin.every(Boolean))vNol();else if(m<.004){pin.fill(true);vNol()}}
    if(sost==="letit"&&vr>1.5)dalshe()}
  if(sost==="perevorot"){vr+=dt;const u=Math.min(1,vr/.75),e=u*u*(3-2*u),A=storona?e:1-e;list.rotation.y=-Math.PI*A;list.position.z=Math.sin(Math.PI*e)*1.5+.03;if(u>=1)sost=storona?"oborot":"pokoj",storona||vNol()}
  re.render(sc,cam);zhivo=false};
let storona=false;
function razmer(){const w=cv.clientWidth,h=cv.clientHeight;if(!w)return;re.setSize(w,h,false);cam.aspect=w/h;const H=9.1,Wd=4.95,t=Math.tan(cam.fov*Math.PI/360);cam.position.set(0,.55,Math.max(H/2/t,Wd/2/t/cam.aspect));cam.lookAt(0,.55,0);cam.updateProjectionMatrix();zhivo=true}
new ResizeObserver(razmer).observe(cv);
// ---------- листки ----------
let nomer=0;const KE={};const lk=i=>KE["l"+i+yaz()+gor]||(KE["l"+i+yaz()+gor]=lico(i)),ob=i=>KE["o"+i+yaz()]||(KE["o"+i+yaz()]=oborot(i));
const smen=(m,t)=>{m.map?.dispose();m.map=t;m.needsUpdate=true};
async function post(){const n=++nomer,i=vid(),est=i<N,sl=i+1<N;for(const k in KE)if(Object.keys(KE).length>14)delete KE[k];
  const[a,b,c]=await Promise.all([est?lk(i):null,est?ob(i):null,sl?lk(i+1):null]);if(n!==nomer)return;
  if(est){smen(mf,tx(a));const t=tx(b);t.wrapS=T.RepeatWrapping;t.repeat.x=-1;t.offset.x=1;smen(mb,t)}list.visible=est;plos.visible=sl;if(sl)smen(plos.material,tx(c));
  const tol=Math.max(.02,.3*(N-i)/N);pach.visible=sl;pach.scale.z=tol;pach.position.set(0,VY-SH/2,-.01-tol/2);
  const m=est?new Date(D[i][0]+"T00:00:00Z").getUTCMonth():11,f=est&&D[i][0]<"2027"?"loshad":FON[m],s=SEZ(m);if(gde!==f){gde=f;const[k,r]=await Promise.all([img("/nbn-zerkalo/img/kalendar-2027/"+f+".webp"),img("/nbn-zerkalo/img/kalendar-2027/ramka-"+s+".webp")]);if(k){const cc=document.createElement("canvas");cc.width=1280;cc.height=720;cc.getContext("2d").drawImage(k,0,0,1280,720);smen(kart.material,tx(cc))}if(r){const cc=document.createElement("canvas");cc.width=1280;cc.height=720;cc.getContext("2d").drawImage(r,0,0,1280,720);smen(ram.material,tx(cc))}zhivo=true}
  storona=false;vNol();zhivo=true;panel();$("sc").dataset.gotov=i;if(sl){ob(i+1);i+2<N&&lk(i+2)}}
let ochered=0;
function dalshe(){if(sost!=="letit")return;sost="zhdet";verh++;zap(KEY,verh);list.visible=false;post().then(()=>{if(ochered>0){ochered--;sam()}})}
const DAT=i=>new Date(D[i][0]+"T12:00:00Z").toLocaleDateString(document.documentElement.lang||"ru",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"});
function panel(){const ob=document.querySelector(".ob");izd==="lt"?(ob.removeAttribute("translate"),ob.lang="ru"):(ob.setAttribute("translate","no"),ob.lang=izd);$("dsd").textContent=W[izd==="lt"?"ru":izd].dr;$("dru").textContent={uk:"Познайомитися",en:"Say hello"}[izd]||"Познакомиться";$("otv").firstElementChild.textContent=W[izd].po;document.querySelectorAll("[data-iz]").forEach(e=>e.hidden=e.dataset.iz!==izd);$("izd").value=izd;const i=vid(),est=i<N,s=segod(),o=est?D[i][3]:null;$("tema").textContent=o?o[0]:{uk:"Рік прожито",en:"The year is done"}[izd]||"Год прожит";$("kto").textContent=o?.[2]||"";$("kto").hidden=!o?.[2];$("txt").textContent=o?o[1]:{uk:"Усі аркуші відірвано. Дякуємо, що прожили цей рік разом із нами.",en:"Every leaf is torn off. Thank you for spending this year with us."}[izd]||"Все листки оторваны. Спасибо, что прожил этот год вместе с нами.";
  $("otv").hidden=!o?.[3];$("ot2").textContent=o?.[3]||"";$("otv").open=false;if(est){const d=drug(i);$("dimg").src="/nbn-zerkalo/img/opros-3d/"+d[0]+".webp";$("dimg").alt=$("dim").textContent=d[LI[izd==="lt"?"ru":izd]];$("dru").href="/nbn-zerkalo/druzya/"+d[0]+"/";$("dru").hidden=["akva","gallik","aurik","aerik"].includes(d[0])}
  const pr=s-verh;$("dog").hidden=smotr>=0||pr<1;$("dog").textContent="Догнать сегодня: оторвать "+pr;$("ver").disabled=verh<1||smotr>=0;$("naz").hidden=smotr<0;$("rv").hidden=smotr>=0||!est||verh>s;$("obr").hidden=$("skc").hidden=!est;
  $("pod").textContent=smotr>=0?"Ты листаешь календарь: "+DAT(i)+". Чтобы отрывать, вернись к своему листку.":!est?"":verh>s?"Сегодняшний листок оторван. Завтрашний уже ждёт.":"Возьми листок за нижний край и тяни."}
let st=0;function soob(t){const e=$("soob");e.textContent=t;e.classList.add("on");clearTimeout(st);st=setTimeout(()=>e.classList.remove("on"),2600)}
// ---------- рука ----------
const lu=new T.Raycaster,pl=new T.Plane(new T.Vector3(0,0,1),0),mt=new T.Vector2,tk=new T.Vector3,nach=new T.Vector3;
const tochka=(e,z=0)=>{const r=cv.getBoundingClientRect();mt.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);lu.setFromCamera(mt,cam);pl.constant=-z;return lu.ray.intersectPlane(pl,tk)};
let ruka=-1;
cv.addEventListener("pointerdown",e=>{if(!list.visible||ruka>=0||ochered)return;const p=tochka(e);if(!p||Math.abs(p.x)>SW/2||p.y>VY||p.y<VY-SH)return;if(sost==="oborot"){perev();return}if(sost!=="pokoj")return;e.preventDefault();ruka=e.pointerId;cv.setPointerCapture(ruka);const i=Math.round((p.x/SW+.5)*X),j=Math.max(3,Math.round((VY-p.y)/SH*Y));hv=id(i,j);nach.copy(p);cel.set(rest[hv*3],rest[hv*3+1],.02);if(smotr>=0){hv=-1;ruka=-1;perev();return}sost="tyanut";vr=ubeg=0;shoroh(.18,1200,.22)});
cv.addEventListener("pointermove",e=>{if(e.pointerId!==ruka)return;e.preventDefault();const p=tochka(e,cel.z),d=Math.hypot(p.x-nach.x,p.y-nach.y);cel.z=Math.min(1.5,.04+d*.6);tochka(e,cel.z);cel.x=tk.x;cel.y=tk.y});
const otp=e=>{if(e.pointerId!==ruka)return;ruka=-1;hv=-1;if(sost==="ruka"){brosit();return}if(sost==="tyanut"){const c=pin.filter(Boolean).length;if(c<X*.4){pin.fill(false);otorvan();brosit()}else sost="vozvrat"}};
cv.addEventListener("pointerup",otp);cv.addEventListener("pointercancel",otp);cv.addEventListener("touchmove",e=>{if(ruka>=0)e.preventDefault()},{passive:false});
// сам отрывается (кнопка, клавиатура)
function sam(){if(sost!=="pokoj"||verh>=N)return;if(verh>segod()){soob("Этот день ещё не наступил. Утром приходи его отрывать.");return}sost="tyanut";vr=ubeg=0;hv=id(X-1,Y-1);const x0=rest[hv*3],y0=rest[hv*3+1],t0=performance.now(),dl=ochered?430:900;ruka=-2;const s=()=>{const u=Math.min(1,(performance.now()-t0)/dl);cel.set(x0-u*1.5,y0-u*1.5+Math.sin(u*3.1)*.5,.05+u*1.35);if(sost==="ruka"||u>=1){hv=-1;ruka=-1;if(sost==="tyanut"){pin.fill(false);otorvan()}brosit();if(ochered)vr=.8;return}requestAnimationFrame(s)};s()}
function perev(){if(!["pokoj","oborot"].includes(sost)||!list.visible)return;storona=!storona;sost="perevorot";vr=0;shoroh(.4,1300,.3)}
$("rv").onclick=()=>{storona&&sost==="oborot"?(perev(),setTimeout(sam,850)):sam()};$("obr").onclick=perev;$("ver").onclick=()=>{if(verh>0&&sost==="pokoj"){verh--;zap(KEY,verh);shoroh(.3,1400,.3);post();soob("Листок приклеен обратно.")}};
$("dog").onclick=()=>{if(sost!=="pokoj")return;const n=segod()-verh;if(n>7){verh=segod()-7;zap(KEY,verh);ochered=6;post().then(sam)}else{ochered=n-1;sam()}};
$("dat").min=D[0][0];$("dat").max=D[N-1][0];$("dat").onchange=e=>{const i=D.findIndex(x=>x[0]===e.target.value);if(i>=0){smotr=i;post()}};$("naz").onclick=()=>{smotr=-1;$("dat").value="";post()};
$("gor").innerHTML=Object.entries(G).map(([k,g])=>`<option value="${k}">${g[0]}</option>`).join("");$("gor").value=gor;$("gor").onchange=e=>{gor=e.target.value;zap(KEY+"-g",gor);post()};
const zk=()=>{$("zvu").textContent=zvuk?"Звук включён":"Звук выключен";$("zvu").setAttribute("aria-pressed",zvuk)};zk();$("zvu").onclick=()=>{zvuk=!zvuk;zap(KEY+"-z",zvuk?"1":"0");zk();tresk()};
$("skc").onclick=async()=>{const i=vid();if(i>=N)return;const b=await new Promise(async r=>(await lk(i)).toBlob(r,"image/jpeg",.92)),f=new File([b],"listok-"+D[i][0]+".jpg",{type:"image/jpeg"});if(navigator.canShare?.({files:[f]})&&matchMedia("(pointer:coarse)").matches){try{await navigator.share({files:[f],title:"Листок "+DAT(i)})}catch(e){}return}const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5e3)};
async function smenIzd(g){if(g===izd)return;const d=await data(g);izd=g;D=d;if(!G[zap(KEY+"-g")]){gor=GI[g];$("gor").value=gor}post()}
$("izd").onchange=e=>{zap(KEY+"-i",e.target.value);smenIzd(e.target.value)};new MutationObserver(()=>{izVyb()||smenIzd(izSam())}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&sost==="pokoj")panel()});
window.OTRY={get s(){return{sost,verh,smotr,pin:pin.filter(Boolean).length}},sam,perev};
post().then(()=>{$("sc").classList.add("on");requestAnimationFrame(tik)});

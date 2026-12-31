// Колесо QUAESTIO: снаружи семь нот (какой вопрос), внутри шесть огней друзей (кто отвечает). Без ставок и денег.
(()=>{
const T=[["ДО","DO",261.63,"#d8323c"],["РЕ","RE",293.66,"#ee7d22"],["МИ","MI",329.63,"#f0c22e"],["ФА","FA",349.23,"#35a852"],["СОЛЬ","SOL",392,"#22a6c9"],["ЛЯ","LA",440,"#2f62d9"],["СИ","SI",493.88,"#8a3fc7"]];
const F=[["Гарик","garik","#ff4a4a"],["Чатик","chatik","#37d67a"],["Джемма","dzhemma","#4aa3ff"],["Шурик","shurik","#ffb02e"],["Дина","dina","#c26bff"],["Цянь","cyan","#ffe14a"]];
const cv=document.getElementById("wh"),g=cv.getContext("2d"),TAU=Math.PI*2,$=i=>document.getElementById(i);
const S=1200;let a=0,b=0,run=false,won=-1,who=-1,glow=0,sw=0,nt=0;cv.width=cv.height=S;
const hub=new Image();hub.onload=()=>draw();hub.src="/nbn-zerkalo/quaestio/notka.webp";
const face=F.map(f=>{const i=new Image();i.onload=()=>draw();i.src="/nbn-zerkalo/img/opros-3d/"+f[1]+".webp";return i});
const gold=(x0,y0,x1,y1)=>{const q=g.createLinearGradient(x0,y0,x1,y1);[["0","#7a5316"],[".2","#e9c46a"],[".38","#fff3c4"],[".55","#c9973b"],[".78","#8a5f1c"],["1","#f0d080"]].forEach(([p,c])=>q.addColorStop(+p,c));return q};
const ring=(r0,r1,fill)=>{g.beginPath();g.arc(0,0,r1,0,TAU);g.arc(0,0,r0,0,TAU,true);g.fillStyle=fill;g.fill()};
function note(x,y,s,c){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=c;g.beginPath();g.ellipse(0,0,13,9.5,-.35,0,TAU);g.fill();g.fillRect(9.6,-52,3.6,50);g.beginPath();g.moveTo(13,-52);g.bezierCurveTo(15,-38,32,-34,25,-14);g.bezierCurveTo(27,-28,16,-32,13,-34);g.fill();g.restore()}
function draw(){
 g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,S,S);g.translate(S/2,S/2+18);
 const R=560;
 // синее сияние, как на аватаре
 g.save();g.shadowColor="#2b8cff";g.shadowBlur=36;g.lineWidth=5;g.strokeStyle="#9fd0ff";g.beginPath();g.arc(0,0,R+4,0,TAU);g.stroke();g.restore();
 ring(R-46,R-6,gold(-R,-R,R,R));
 for(let i=0;i<84;i++){const q=i/84*TAU;g.fillStyle=i%12?"#fff0b8":"#fffdf2";g.beginPath();g.arc(Math.cos(q)*(R-26),Math.sin(q)*(R-26),i%12?4:8,0,TAU);g.fill()}
 // семь нот
 const s=TAU/7,r1=R-46,r0=330;
 for(let i=0;i<7;i++){const q=a+i*s-Math.PI/2;g.save();g.rotate(q);
  g.beginPath();g.arc(0,0,r1,-s/2,s/2);g.arc(0,0,r0,s/2,-s/2,true);g.closePath();
  const hit=won===i,k=g.createRadialGradient(0,0,r0,0,0,r1);k.addColorStop(0,"#120d18");k.addColorStop(.12,T[i][3]);k.addColorStop(.8,T[i][3]);k.addColorStop(1,"#1a1020");g.fillStyle=k;g.fill();
  g.save();g.clip();g.fillStyle="rgba(255,255,255,.13)";g.beginPath();g.ellipse(r1-30,-60,60,150,.25,0,TAU);g.fill();if(hit){g.fillStyle=`rgba(255,255,255,${.12+.22*glow})`;g.fillRect(-R,-R,2*R,2*R)}g.restore();
  g.beginPath();g.arc(0,0,r1,-s/2,s/2);g.arc(0,0,r0,s/2,-s/2,true);g.closePath();g.lineWidth=7;g.strokeStyle=gold(r0,-80,r1,80);g.stroke();
  g.rotate(Math.PI/2);g.translate(0,-(r0+r1)/2);
  g.strokeStyle="rgba(255,255,255,.5)";g.lineWidth=2.4;for(let l=0;l<5;l++){g.beginPath();g.moveTo(-78,-50+l*14);g.lineTo(78,-50+l*14);g.stroke()}
  const ny=20-i*7;if(i===0){g.strokeStyle="#fff";g.lineWidth=3;g.beginPath();g.moveTo(-26,20);g.lineTo(26,20);g.stroke()}
  g.save();g.shadowColor="rgba(0,0,0,.6)";g.shadowBlur=8;note(-3,ny,1.12,"#fffbe9");
  g.fillStyle="#fffbe9";g.textAlign="center";g.font="800 44px Rubik,system-ui,sans-serif";g.fillText(document.documentElement.lang.startsWith("ru")||document.documentElement.lang.startsWith("uk")?T[i][0]:T[i][1],0,76);g.restore();
  g.restore()}
 ring(r0-16,r0+4,gold(-r0,r0,r0,-r0));
 // шесть огней друзей
 const s6=TAU/6,f1=r0-16,f0=200;ring(f0,f1,"#2a1c0c");ring(f0+4,f1-4,gold(-f1,-f1,f1,f1));g.fillStyle="rgba(40,24,4,.35)";ring(f0+4,f1-4,"rgba(60,36,6,.38)");
 for(let i=0;i<6;i++){const q=b+i*s6-Math.PI/2;g.save();g.rotate(q+s6/2);g.fillStyle="#5d3d10";g.fillRect(f0+4,-2,f1-f0-8,4);g.restore();
  const m=(f0+f1)/2,x=Math.cos(q)*m,y=Math.sin(q)*m,hit=who===i,rr=48;
  g.save();g.translate(x,y);g.shadowColor=F[i][2];g.shadowBlur=hit?30+40*glow:16;g.fillStyle=F[i][2];g.beginPath();g.arc(0,0,rr,0,TAU);g.fill();g.shadowBlur=0;
  const k=g.createRadialGradient(-12,-16,4,0,0,rr);k.addColorStop(0,"#fff");k.addColorStop(.25,F[i][2]);k.addColorStop(1,"rgba(10,6,20,.85)");g.fillStyle=k;g.beginPath();g.arc(0,0,rr-5,0,TAU);g.fill();
  const im=face[i];if(im.complete&&im.naturalWidth){g.beginPath();g.arc(0,0,rr-6,0,TAU);g.clip();const w=im.naturalWidth,h=im.naturalHeight,c=Math.min(w,h)*.62;g.drawImage(im,(w-c)/2,h*.02,c,c,-rr+4,-rr+8,2*rr-8,2*rr-8)}
  g.restore();g.lineWidth=5;g.strokeStyle=hit?"#fff":"#f3d78a";g.beginPath();g.arc(x,y,rr,0,TAU);g.stroke()}
 // середина стоит на месте
 g.save();g.beginPath();g.arc(0,0,f0-10,0,TAU);g.fillStyle="#fff6df";g.fill();g.clip();{const h=g.createRadialGradient(0,-20,10,0,0,f0);h.addColorStop(0,"#fffdf4");h.addColorStop(.55,"#ffefc2");h.addColorStop(1,"#f0bd55");g.fillStyle=h;g.fillRect(-f0,-f0,2*f0,2*f0);
  // Нотка: пока колесо крутится, танцует; остановилось — подпрыгивает от радости
  g.globalCompositeOperation="multiply";g.save();g.translate(0,f0*.7);g.rotate(sw);g.translate(0,-f0*.7-nt);const q=f0*.86;if(hub.complete&&hub.naturalWidth)g.drawImage(hub,-q,-q+6,2*q,2*q);g.restore();g.globalCompositeOperation="source-over"}g.restore();ring(f0-16,f0+4,gold(f0,-f0,-f0,f0));
 // стрелка
 g.save();g.translate(0,-R+4);g.shadowColor="rgba(0,0,0,.6)";g.shadowBlur=14;g.beginPath();g.moveTo(0,66);g.lineTo(-34,-14);g.quadraticCurveTo(0,-34,34,-14);g.closePath();g.fillStyle=gold(-34,-20,34,60);g.fill();g.lineWidth=3;g.strokeStyle="#5d3d10";g.stroke();g.shadowBlur=0;g.fillStyle="#e23b46";g.beginPath();g.arc(0,2,10,0,TAU);g.fill();g.restore();
}
let ac;const tone=(f,v,d)=>{if(!ac)return;const t=ac.currentTime;[[1,1],[2,.35],[3,.12]].forEach(([m,k])=>{const o=ac.createOscillator(),n=ac.createGain();o.type="sine";o.frequency.value=f*m;n.gain.setValueAtTime(0,t);n.gain.linearRampToValueAtTime(v*k,t+.008);n.gain.exponentialRampToValueAtTime(.0001,t+d/m**.4);o.connect(n).connect(ac.destination);o.start(t);o.stop(t+d+.05)})};
const mod=(x,n)=>((x%n)+n)%n,at=(ang,n)=>mod(Math.round(-ang/(TAU/n)),n);
let gu=-1,pts=[0,0];try{pts=JSON.parse(localStorage.getItem("quaestio-ug")||"[0,0]")}catch{}
const score=()=>{$("sc").textContent=pts[1]?`Угадано ${pts[0]} из ${pts[1]}`:""};score();
$("ug").append(...T.map((t,i)=>{const x=document.createElement("button");x.type="button";x.textContent=t[0];x.style.setProperty("--c",t[3]);x.setAttribute("aria-pressed","false");x.onclick=()=>{if(run)return;gu=gu===i?-1:i;[...$("ug").children].forEach((e,j)=>e.setAttribute("aria-pressed",j===gu));};return x}));
function spin(){if(run)return;run=true;won=who=-1;$("go").disabled=true;$("go").textContent="Крутится…";$("rez").hidden=true;
 try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch{}
 const rnd=n=>{const u=new Uint32Array(1);crypto.getRandomValues(u);return u[0]%n},w=rnd(7),h=rnd(6),j=(Math.random()-.5)*.6;
 const a0=a,b0=b,a1=a0+TAU*6+mod(-(w+j)*TAU/7-a0,TAU),b1=b0-TAU*4-mod(b0+(h)*TAU/6,TAU),D=matchMedia("(prefers-reduced-motion:reduce)").matches?1200:8200,t0=performance.now();let last=at(a,7),lt=0;
 const step=t=>{const p=Math.min(1,Math.max(0,(t-t0)/D)),e=1-Math.pow(1-p,3.4);a=a0+(a1-a0)*e;b=b0+(b1-b0)*e;{const k=Math.min(1,(1-p)*4)*Math.min(1,p*12);sw=.13*k*Math.sin((t-t0)/190);nt=9*k*Math.abs(Math.sin((t-t0)/190))}const n=at(a,7);if(n!==last){last=n;if(t-lt>70){lt=t;tone(T[n][2]*2,.10,.35)}}draw();
  if(p<1)return requestAnimationFrame(step);won=w;who=h;end()};requestAnimationFrame(step)}
function end(){const t=T[won],f=F[who];tone(t[2],.3,2.6);setTimeout(()=>tone(t[2]*1.25,.2,2.2),170);setTimeout(()=>tone(t[2]*1.5,.2,2.2),340);
 let m="";if(gu>=0){const ok=gu===won;pts[1]++;if(ok)pts[0]++;try{localStorage.setItem("quaestio-ug",JSON.stringify(pts))}catch{}score();m=ok?"Вы угадали ноту! ⭐":"В этот раз не та нота. Попробуйте ещё."}
 $("rn").textContent=t[0];$("rn").style.color=t[3];$("rf").src="/nbn-zerkalo/img/opros-3d/"+f[1]+".webp";$("rf").alt=f[0];$("rt").textContent=`Звучит нота ${t[0]}. Вопрос с этой ноты берёт ${f[0]}.`;$("rm").textContent=m;$("rez").hidden=false;
 $("go").disabled=false;$("go").textContent="Крутить ещё раз";run=false;const s=performance.now();const pul=n=>{if(run)return;glow=.5+.5*Math.sin((n-s)/180);{const u=(n-s)/1000,k=Math.max(0,1-u/2.6);nt=22*k*Math.abs(Math.sin(u*5));sw=.09*k*Math.sin(u*10)}draw();if(n-s<4000)requestAnimationFrame(pul);else{glow=.6;draw()}};requestAnimationFrame(pul)}
$("go").onclick=spin;cv.onclick=spin;draw();document.fonts&&document.fonts.ready.then(draw);
window.QKOLESO={spin,get state(){return{won,who,run}}};
})();

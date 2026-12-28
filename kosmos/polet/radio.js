// Радиотелескоп: источники стоят на своих настоящих местах неба. Периоды пульсаров измерены обсерваториями; звук строится по ним.
import {dir} from "/nbn-zerkalo/kosmos/polet/nebo.js?v=2";
export const IST=[
 ["vela","Пульсар в Парусах",128.836,-45.176,"psr",.0893,"Нейтронная звезда вертится 11 раз в секунду, 960 световых лет"],
 ["krab","Пульсар в Крабе",83.633,22.014,"psr",.0334,"Остаток сверхновой 1054 года, 30 оборотов в секунду"],
 ["b0329","Пульсар B0329+54",53.247,54.579,"psr",.7145,"Самый яркий пульсар северного неба"],
 ["cp1919","Пульсар B1919+21",290.437,21.884,"psr",1.3373,"Первый открытый пульсар: Джоселин Белл, 1967 год"],
 ["b0950","Пульсар B0950+08",148.289,7.927,"psr",.2531,"Один из ближайших, около 850 световых лет"],
 ["b1133","Пульсар B1133+16",174.013,15.851,"psr",1.1879,"Двойной удар: луч задевает нас двумя краями"],
 ["b1937","Миллисекундный пульсар B1937+21",294.910,21.583,"psr",.0015578,"642 оборота в секунду: уже не стук, а нота"],
 ["j0437","Миллисекундный пульсар J0437−4715",69.316,-47.253,"psr",.0057575,"174 оборота в секунду, ближайший из миллисекундных"],
 ["sgra","Стрелец A*, центр Галактики",266.417,-29.008,"shum",.9,"Чёрная дыра в 4 миллиона Солнц"],
 ["casa","Кассиопея A",350.85,58.815,"shum",1,"Остаток сверхновой, один из ярчайших радиоисточников неба"],
 ["cyga","Лебедь A",299.868,40.734,"shum",.8,"Радиогалактика, сигнал шёл 760 миллионов лет"],
 ["m87","Дева A, чёрная дыра M87",187.706,12.391,"shum",.6,"Та самая чёрная дыра с первой фотографии"],
 ["v1","Вояджер-1",258.3,12.4,"nes",0,"Самый далёкий аппарат людей: слабая несущая волна"]
].map(([id,n,ra,de,ty,p,o])=>({id,n,v:dir(ra,de),ty,p,o}));
export const TELA={solnce:["sol","Солнце шипит и вспыхивает"],yupiter:["yup","Юпитер: шорохи, как волны прибоя, их рождает спутник Ио"],saturn:["sat","Сатурн: сияния поют скользящими тонами"],zemlya:["zem","Земля: молнии щёлкают и свистят в магнитном поле"]};
export function radio(){let A=null,out,an,bed;const G={};
 const mk=(len,fn)=>{const sr=A.sampleRate,b=A.createBuffer(1,Math.round(len*sr),sr),d=b.getChannelData(0);fn(d,sr,b.length);return b};
 const nz=()=>Math.random()*2-1;
 function buf(s){
  if(s.ty==="psr"){const n=Math.max(4,Math.round((s.p<.05?2:6)/s.p));return mk(n*s.p,(d,sr,L)=>{const w=s.p<.01?.12:s.p<.05?.07:.03;const am=[];for(let i=0;i<n;i++)am.push(.55+.45*Math.random());let lp=0;for(let i=0;i<L;i++){const f=i/sr/s.p,k=Math.floor(f),u=f-k;let e=Math.exp(-(((u-.3)/w)**2));if(s.id==="krab")e+=.45*Math.exp(-(((u-.7)/.06)**2));if(s.id==="b1133")e=.8*Math.exp(-(((u-.28)/.018)**2))+.8*Math.exp(-(((u-.34)/.018)**2));if(s.p<.01){const t=i/sr;d[i]=e*.75*Math.sin(2*Math.PI*t*Math.round(1/s.p)*1)+e*.08*nz()}else{lp+=.35*(nz()-lp);d[i]=e*am[k%n]*(lp*1.9)}}})}
  if(s.ty==="shum")return mk(6,(d,sr,L)=>{let a=0,b=0;for(let i=0;i<L;i++){a+=.06*(nz()-a);b+=.4*(nz()-b);const e=.8+.2*Math.sin(2*Math.PI*i/L*(s.id==="sgra"?3:2));d[i]=(a*2.2+b*.35)*e}});
  if(s.ty==="nes")return mk(8,(d,sr,L)=>{for(let i=0;i<L;i++){const t=i/sr;d[i]=.16*Math.sin(2*Math.PI*(880*t))*(1+.3*Math.sin(2*Math.PI*t/4))+.02*nz()}});
  if(s.ty==="sol")return mk(12,(d,sr,L)=>{let a=0;const B=[1.2,4.1,4.9,8.4,10].map(t=>[t,.3+Math.random()*.8]);for(let i=0;i<L;i++){const t=i/sr;a+=.25*(nz()-a);let e=.25;for(const [b,k] of B)if(t>b)e+=k*Math.exp(-(t-b)*2.4)*Math.min(1,(t-b)*12);d[i]=a*e*1.5*(1-Math.max(0,(t-11.6)/.4)*.5)}});
  if(s.ty==="yup")return mk(12,(d,sr,L)=>{let a=0;for(let i=0;i<L;i++){const t=i/sr;a+=.12*(nz()-a);d[i]=a*(.3+1.1*Math.pow(.5+.5*Math.sin(2*Math.PI*t/4),3))}for(let k=0;k<70;k++){const s0=Math.random()*(L-sr*.2)|0,f=1800+Math.random()*2400,n=sr*.05|0;let ph=0;for(let i=0;i<n;i++){ph+=2*Math.PI*(f-f*.6*i/n)/sr;d[s0+i]+=.22*Math.sin(ph)*Math.sin(Math.PI*i/n)}}});
  if(s.ty==="sat")return mk(16,(d,sr,L)=>{for(let q=0;q<6;q++){let ph=0,f0=300+q*170,k=1+q%3;for(let i=0;i<L;i++){const u=i/L;const f=f0*(1+.45*Math.sin(2*Math.PI*(u*k+q*.17))+.12*Math.sin(2*Math.PI*u*(5+q)));ph+=2*Math.PI*f/sr;d[i]+=.12*Math.sin(ph)*Math.pow(.5+.5*Math.sin(2*Math.PI*(u*(k+1)+q*.3)),2)}}let a=0;for(let i=0;i<L;i++){a+=.1*(nz()-a);d[i]+=a*.25}});
  return mk(14,(d,sr,L)=>{for(let i=0;i<L;i++)d[i]=.015*nz();for(let k=0;k<260;k++){const s0=Math.random()*(L-2000)|0,a=Math.pow(Math.random(),3)*.8;for(let i=0;i<500;i++)d[s0+i]+=a*nz()*Math.exp(-i/60)}for(let k=0;k<5;k++){const s0=(k*2.6+.4)*sr|0,n=sr*1.7|0;let ph=0;for(let i=0;i<n&&s0+i<L;i++){const t=i/sr;ph+=2*Math.PI*(700+4600/(1+t*4.5))/sr;d[s0+i]+=.16*Math.sin(ph)*Math.min(1,t*20)*Math.exp(-t*1.7)}}})}
 function start(){if(A){A.resume();return}A=new (window.AudioContext||window.webkitAudioContext)();out=A.createGain();out.gain.value=0;const c=A.createDynamicsCompressor();an=A.createAnalyser();an.fftSize=1024;an.smoothingTimeConstant=.35;out.connect(c);c.connect(an);an.connect(A.destination);
  bed=A.createGain();bed.gain.value=.05;const b=A.createBufferSource();b.buffer=mk(5,(d,sr,L)=>{let a=0;for(let i=0;i<L;i++){a+=.5*(nz()-a);d[i]=a*.6}});b.loop=true;b.connect(bed);bed.connect(out);b.start()}
 return {start,on(v){if(!A)return;out.gain.setTargetAtTime(v?.9:0,A.currentTime,.15)},get ready(){return !!A},
  mix(list){if(!A)return;const seen={};for(const [s,k] of list){if(k<.02)continue;seen[s.id]=1;let g=G[s.id];if(!g){g=G[s.id]=A.createGain();g.gain.value=0;g.connect(out);const b=A.createBufferSource();b.buffer=buf(s);b.loop=true;b.connect(g);b.start()}g.gain.setTargetAtTime(k*.8,A.currentTime,.12)}for(const id in G)if(!seen[id])G[id].gain.setTargetAtTime(0,A.currentTime,.12);const m=Math.max(0,...list.map(x=>x[1]));bed.gain.setTargetAtTime(.10*(1-.75*m),A.currentTime,.2)},
  spec(a){if(an)an.getByteFrequencyData(a);return !!an}}}

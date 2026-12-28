// «Вид»: ближе или дальше весь экран и угол наклона взгляда. Регуляторы Жоры: вертикальные треугольники, остриём вниз.
export function vid(X,L,ot){const $=i=>document.getElementById(i),b=$("b-vid"),p=$("vid"),G=Math.PI/180,cl=(v,a,c)=>v<a?a:v>c?c:v;
const Z0=Math.log(.62),Z1=Math.log(2.4),R=[
 {n:["Ближе","Zoom","Artumas"],get:()=>(Math.log(X.fz||1)-Z0)/(Z1-Z0),set:u=>X.fz=Math.exp(Z0+(Z1-Z0)*u),t:()=>Math.round((X.fz||1)*100)+"%",u0:-Z0/(Z1-Z0)},
 {n:["Наклон","Tilt","Posvyris"],get:()=>((X.nk||0)/G+60)/120,set:u=>X.nk=Math.abs(u-.5)<.025?0:(u*120-60)*G,t:()=>{const g=Math.round((X.nk||0)/G);return (g>0?"+":g<0?"−":"")+Math.abs(g)+"°"},u0:.5}];
try{const s=JSON.parse(localStorage.getItem("navis-vid")||"null");if(s){X.fz=cl(+s[0]||1,.62,2.4);X.nk=cl(+s[1]||0,-1.05,1.05)}}catch(e){}
const save=()=>{try{localStorage.setItem("navis-vid",JSON.stringify([X.fz||1,X.nk||0]))}catch(e){}};
p.innerHTML=`<div class="vr">${R.map((r,i)=>`<div class="vk"><b>${L(r.n)}</b><button type="button" data-i="${i}" data-d="1" aria-label="${L(r.n)} +">+</button><div class="vt" data-i="${i}" tabindex="0" role="slider" aria-orientation="vertical" aria-valuemin="0" aria-valuemax="100" aria-label="${L(r.n)}"><i></i><u></u></div><button type="button" data-i="${i}" data-d="-1" aria-label="${L(r.n)} −">−</button><span></span></div>`).join("")}</div><button type="button" class="vz">${L(["Как было","Reset","Kaip buvo"])}</button>`;
const T=[...p.querySelectorAll(".vt")],S=[...p.querySelectorAll(".vk>span")];
function ris(){R.forEach((r,i)=>{const u=cl(r.get(),0,1);T[i].firstChild.style.clipPath=`polygon(${50-50*u}% ${100-100*u}%,${50+50*u}% ${100-100*u}%,50% 100%)`;T[i].lastChild.style.bottom=`calc(${u*100}% - 2px)`;T[i].setAttribute("aria-valuenow",Math.round(u*100));T[i].setAttribute("aria-valuetext",r.t());S[i].textContent=r.t()})}
const st=(i,u)=>{R[i].set(cl(u,0,1));X.lastT=performance.now();ris();save()};
T.forEach((t,i)=>{const f=e=>{const q=t.getBoundingClientRect();st(i,1-(e.clientY-q.top)/q.height)};t.addEventListener("pointerdown",e=>{e.preventDefault();t.focus({preventScroll:true});t.setPointerCapture(e.pointerId);t.d=1;f(e)});t.addEventListener("pointermove",e=>t.d&&f(e));for(const k of ["pointerup","pointercancel"])t.addEventListener(k,()=>t.d=0);t.addEventListener("keydown",e=>{const d={ArrowUp:.04,ArrowRight:.04,ArrowDown:-.04,ArrowLeft:-.04}[e.key];if(d){e.preventDefault();e.stopPropagation();st(i,R[i].get()+d)}})});
p.addEventListener("click",e=>{const q=e.target.closest("button");if(!q)return;if(q.dataset.d)st(+q.dataset.i,R[+q.dataset.i].get()+.08*q.dataset.d);else{X.fz=1;X.nk=0;ris();save()}});
b.onclick=()=>{const o=p.hidden;ot&&o&&ot();p.hidden=!o;b.classList.toggle("on",o);b.setAttribute("aria-expanded",o);if(o)ris()};
const zakryt=()=>{p.hidden=true;b.classList.remove("on");b.setAttribute("aria-expanded",false)};for(const i of ["b-kuda","b-svz","b-menu"])$(i)&&$(i).addEventListener("click",zakryt);return {ris,zakryt}}

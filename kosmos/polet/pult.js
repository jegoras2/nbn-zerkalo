// Пульт: настоящий джойстик (ручка, поворот, рычаг газа, шляпка) и окно «Пульт» с живой проверкой и настройкой.
// Chrome кладёт оси по HID-номерам: 0 X, 1 Y, 5 поворот, 6 рычаг, 9 шляпка. Firefox складывает подряд: 2 поворот, 3 рычаг.
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),dz=v=>{const a=Math.abs(v);if(a<.09)return 0;const q=Math.min(1,(a-.09)/.89);return Math.sign(v)*q*(.45+.55*q)};
export const isJoy=p=>p.mapping!=="standard";
export function pult({say,act,st,mode}){
 const $=id=>document.getElementById(id);let cur=null,cfg=null,key="",hatOk=false,t0=null,arm=false,md="",acc=0,tp=null,old=[],cal=null,box=null,live={x:0,y:0,r:0,t:null,b:[],hat:-1};
 const def=p=>p.axes.length>=10?{r:5,t:6,h:9,ti:0,yi:0}:{r:p.axes.length>2?2:-1,t:p.axes.length>3?3:-1,h:-1,ti:0,yi:0};
 const save=()=>{try{localStorage.setItem(key,JSON.stringify(cfg))}catch(e){}};
 function take(p){cur=p.id;key="navis-pult:"+p.id;cfg=def(p);try{const s=JSON.parse(localStorage.getItem(key)||"null");if(s)cfg={...cfg,...s}}catch(e){}hatOk=false;t0=null;arm=false;old=p.buttons.map(b=>b.pressed);draw()}
 function pick(l){let p=l.find(q=>q.id===cur);const n=l.find(q=>q.id!==cur&&q.buttons.some(b=>b.pressed));if(n&&(!p||!p.buttons.some(b=>b.pressed)))p=n;return p||l.find(q=>q.mapping==="standard")||l[0]}
 function read(p,I,dt){if(cur!==p.id)take(p);if(mode()!==md){md=mode();t0=null;arm=false;acc=0;tp=null}
  if(cal){const q=p.axes.map((v,i)=>[Math.abs(v-cal.a[i]),i]).filter(e=>e[1]>1&&e[1]!==cfg.h&&Math.abs(p.axes[e[1]])<=1.01).sort((a,b)=>b[0]-a[0])[0];if(q&&q[0]>.55){cfg[cal.k]=q[1];const o=cal.k==="t"?"r":"t";if(cfg[o]===q[1])cfg[o]=-1;if(cal.k==="t")cfg.ti=p.axes[q[1]]>cal.a[q[1]]?1:0;save();cal=null;t0=null;arm=false;say("Запомнил",2000);draw()}else if(performance.now()>cal.end){cal=null;say("Движения не заметил, попробуй ещё раз",3500);draw()}}
  const ax=i=>i>=0&&i<p.axes.length?p.axes[i]:0;const x=dz(p.axes[0]),y=-dz(p.axes[1])*(cfg.yi?-1:1),r=dz(ax(cfg.r)*.95);let t=null;
  if(cfg.t>=0){const v=cl((1+ax(cfg.t)*(cfg.ti?1:-1))/2);live.t=v;if(t0===null)t0=v;if(!arm&&Math.abs(v-t0)>.05){arm=true;tp=t0}if(arm)t=v<.04?0:v>.97?1:v}else live.t=null;
  let h=-1;if(cfg.h>=0){const v=ax(cfg.h);if(v>1.05||v<-1.05)hatOk=true;else if(hatOk)h=Math.round((v+1)*3.5)%8}
  live.x=x;live.y=y;live.r=r;live.b=p.buttons.map(b=>b.pressed);live.hat=h;
  if(cal)return;I.x+=x;I.y+=md==="orbit"?-y:y;I.r+=r;if(h>=0){const a=h*Math.PI/4;I.hx=Math.sin(a);I.hy=-Math.cos(a)}
  if(md==="free"||md==="ground"||md==="zem")I.t=t;else if(t!==null){if(tp!==null)acc=cl(acc+(t-tp)*3.2,-3.2,3.2);tp=t;if(Math.abs(acc)>.02){const q=Math.sign(acc);I[q>0?"a":"b"]+=1;acc=Math.abs(acc)<=dt?0:acc-q*dt}}
  const ed=i=>live.b[i]&&!old[i];if(ed(0))act.leti();if(ed(1))act.sam();if(ed(2))act.sest();if(live.b[3]){I.b+=1;I.t=null}if(ed(4))act.cab();if(ed(5))act.soz();if(ed(6))act.cel(-1);if(ed(7))act.cel(1);if(ed(8))act.pri();old=live.b}
 // ——— окно «Пульт»
 const el=(t,s,c)=>{const e=document.createElement(t);if(s!=null)e.textContent=s;if(c)e.className=c;return e};let cv=null,name="",std=false;
 function draw(){if(!box||!box.isConnected||box.hidden||box.dataset.k!=="pult")return;box.replaceChildren();const l=pads(),p=l.length?pick(l):null;name=p?p.id:"";std=!!p&&!isJoy(p);const h=t=>box.append(el("h3",t)),tx=t=>box.append(el("p",t,"pt")),bt=(a,b,f,on)=>{const e=el("button");e.type="button";e.append(el("b",a),el("small",b));if(on)e.classList.add("on");e.onclick=f;box.append(e)};
  h("Пульт управления");cv=null;
  if(!p){tx("Подключи джойстик или пульт к компьютеру и нажми на нём любую кнопку. Браузер показывает его странице только после нажатия.");tx("Пульта нет? Нажми «Сам»: ручка и газ появятся прямо на экране. Или рули стрелками, W газ, S тормоз.")}
  else{box.append(el("p",p.id.replace(/\s*\((STANDARD|Vendor).*$/i,""),"pn"));cv=el("canvas");cv.width=580;cv.height=250;cv.setAttribute("aria-hidden","true");box.append(cv);tx(std?"Качни стик и нажми кнопки: здесь видно, что корабль их слышит.":"Качни ручку, поверни её, двинь рычаг и нажми кнопки: здесь видно, что корабль их слышит.")}
  bt(mode()==="free"?"Облёт":"Взять штурвал",mode()==="free"?"корабль сам встанет на круг":"дальше ведёшь ты",()=>{act.sam();draw()});
  if(p&&!std){h("Что делает джойстик");const d=el("dl");for(const [a,b] of [["Ручка","нос вверх, вниз и повороты"],["Поворот ручки","крен"],["Рычаг газа","скорость, а в облёте ближе и дальше"],["Шляпка","смотреть вокруг"],["Курок","лететь к цели"],["Кнопка 2","штурвал и облёт"],["Кнопка 3","сесть и взлететь"],["Кнопка 4","тормоз и задний ход"],["Кнопка 5","кабина"],["Кнопка 6","созвездия"],["Кнопки 7 и 8","выбрать цель"]])d.append(el("dt",a),el("dd",b));box.append(d);
   h("Если что-то не так");const c=(k,s)=>()=>{cal={k,a:[...pads().find(q=>q.id===cur).axes],end:performance.now()+9000};say(s,8000)};
   bt("Показать рычаг газа","нажми и двинь рычаг вперёд до упора",c("t","Двинь рычаг газа вперёд до упора"));bt("Показать поворот ручки","нажми и поверни ручку вправо",c("r","Поверни ручку вправо до упора"));
   bt("Газ наоборот","",()=>{cfg.ti=cfg.ti?0:1;t0=null;arm=false;save();draw()},cfg.ti);bt("Нос наоборот","ручку от себя: нос вверх",()=>{cfg.yi=cfg.yi?0:1;save();draw()},cfg.yi);bt("Вернуть как было","",()=>{cfg=def(p);save();draw()})}
  else if(std){h("Что делает пульт");tx("Левый стик рулит, правый смотрит вокруг. RT газ, LT тормоз. A лететь к цели, X сесть и взлететь, B штурвал и облёт, Y кабина. Крестовина выбирает цель и прибор.")}}
 const pads=()=>navigator.getGamepads?[...navigator.getGamepads()].filter(p=>p&&p.connected&&p.axes.length>=2):[];
 function open(){box=$("pop");if(!box.hidden&&box.dataset.k==="pult"){box.hidden=true;return}box.dataset.k="pult";box.hidden=false;draw();box.scrollTop=0}
 function tick(){if(!box||box.hidden||box.dataset.k!=="pult"||!cv)return;const p=pads().find(q=>q.id===name);if(!p)return draw();const g=cv.getContext("2d"),L=std?{x:p.axes[0],y:-p.axes[1],r:0,t:p.buttons[7]?p.buttons[7].value:null,b:p.buttons.map(b=>b.pressed)}:live;g.clearRect(0,0,580,250);g.lineWidth=2;g.strokeStyle="#7fe9ff88";g.fillStyle="#0b3a5a66";g.beginPath();g.arc(120,120,96,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(24,120);g.lineTo(216,120);g.moveTo(120,24);g.lineTo(120,216);g.stroke();
  g.save();g.translate(120+L.x*78,120-L.y*78);g.rotate(L.r*.9);g.fillStyle="#ffd27a";g.beginPath();g.arc(0,0,26,0,7);g.fill();g.fillStyle="#04202c";g.fillRect(-4,-24,8,20);g.restore();
  if(L.t!=null){g.strokeRect(258,24,44,192);g.fillStyle="#7fe9ff";g.fillRect(262,212-L.t*184,36,L.t*184)}
  L.b.slice(0,16).forEach((v,i)=>{const x=362+(i%4)*56,y=48+(i>>2)*52;g.fillStyle=v?"#ffd27a":"#0b3a5a88";g.beginPath();g.arc(x,y,20,0,7);g.fill();g.stroke();g.fillStyle=v?"#04202c":"#dff6ff";g.font="700 18px system-ui";g.textAlign="center";g.fillText(i+1,x,y+6)})}
 addEventListener("gamepaddisconnected",()=>setTimeout(draw,60));
 return {read,open,draw,tick,pads,pick,joy:()=>{const l=pads();return !!l.length&&isJoy(pick(l))}}}

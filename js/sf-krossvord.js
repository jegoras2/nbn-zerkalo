/* Studio Factura — движок кроссвордов и сканвордов.
   SFK.layout(words,{scan}) раскладывает слова на сетке; SFK.mount(el,puzzle,{scan,onWin}) — играть. */
(function(){
const norm=s=>String(s).toUpperCase().replace(/Ё/g,"Е").replace(/[^А-ЯA-Z]/g,"");
const sh=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};

function tryLayout(list,scan,lim){
  const G=new Map(),R=new Map(),placed=[];let bx0=0,by0=0,bx1=0,by1=0;const k=(x,y)=>x+","+y;
  const at=(x,y)=>G.get(k(x,y));
  // R: клетки-вопросы (сканворд) или «запрещённые» клетки до/после слова; значение — набор направлений
  function can(w,x,y,d){const dx=d?0:1,dy=d?1:0;let cross=0;
    const bx=x-dx,by=y-dy,ax=x+dx*w.length,ay=y+dy*w.length;
    if(at(bx,by)||at(ax,ay))return -1;
    if(scan){const r=R.get(k(bx,by));if(r&&r.has(d))return -1;if(at(bx,by))return -1}
    {const sx=scan?bx:x,sy=scan?by:y,nx0=Math.min(bx0,sx),ny0=Math.min(by0,sy),nx1=Math.max(bx1,x+dx*(w.length-1)),ny1=Math.max(by1,y+dy*(w.length-1));if(nx1-nx0+1>lim||ny1-ny0+1>lim)return -1}
    for(let i=0;i<w.length;i++){const cx=x+dx*i,cy=y+dy*i,c=at(cx,cy);
      if(scan&&R.has(k(cx,cy)))return -1;
      if(c){if(c.ch!==w[i]||c.d.has(d))return -1;cross++}
      else{ // соседи сбоку не должны быть буквами
        if(at(cx+dy,cy+dx)||at(cx-dy,cy-dx))return -1}}
    return cross}
  function put(item,x,y,d){const w=item.w,dx=d?0:1,dy=d?1:0;
    for(let i=0;i<w.length;i++){const kk=k(x+dx*i,y+dy*i);let c=G.get(kk);if(!c){c={ch:w[i],d:new Set()};G.set(kk,c)}c.d.add(d)}
    const bk=k(x-dx,y-dy);if(!R.has(bk))R.set(bk,new Set());R.get(bk).add(d);
    bx0=Math.min(bx0,scan?x-dx:x);by0=Math.min(by0,scan?y-dy:y);bx1=Math.max(bx1,x+dx*(w.length-1));by1=Math.max(by1,y+dy*(w.length-1));
    placed.push({w,c:item.c,x,y,d})}
  const first=list[0];put(first,0,0,0);
  const rest=list.slice(1);let fails=0;
  for(const it of rest){const w=it.w;let best=null;
    for(const p of placed)for(let i=0;i<p.w.length;i++)for(let j=0;j<w.length;j++){if(p.w[i]!==w[j])continue;
      const d=1-p.d,px=p.x+(p.d?0:i),py=p.y+(p.d?i:0),x=d?px:px-j,y=d?py-j:py;
      const cr=can(w,x,y,d);if(cr>0){const sc=cr*10+Math.random()*3;if(!best||sc>best.sc)best={x,y,d,sc}}}
    if(best)put(it,best.x,best.y,best.d);else fails++}
  let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
  const ext=(x,y)=>{x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y)};
  G.forEach((v,kk)=>{const [x,y]=kk.split(",").map(Number);ext(x,y)});
  if(scan)placed.forEach(p=>ext(p.x-(p.d?0:1),p.y-(p.d?1:0)));
  const W=x1-x0+1,H=y1-y0+1;
  return{placed:placed.map(p=>({...p,x:p.x-x0,y:p.y-y0})),W,H,score:placed.length*100-(W*H)/(scan?2:3)-Math.abs(W-H)*2}}

function layout(raw,opt={}){const scan=!!opt.scan,max=opt.max||(scan?14:16);
  let words=raw.map(([w,c])=>({w:norm(w),c})).filter(x=>x.w.length>=3&&x.w.length<=(scan?10:13));
  const seen=new Set();words=words.filter(x=>!seen.has(x.w)&&seen.add(x.w));
  let best=null;for(let t=0;t<(opt.tries||80);t++){const pick=sh(words.slice()).slice(0,max+4).sort((a,b)=>b.w.length-a.w.length+(Math.random()-.5)*3);
    const L=tryLayout(pick,scan,opt.lim||(scan?13:15));if(L.placed.length>max){L.placed=L.placed.slice(0,max)}
    if(!best||L.score>best.score)best=L}
  // перестроить по итоговому набору (обрезка могла оставить лишние клетки)
  const P=best.placed;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;P.forEach(p=>{const ex=p.x+(p.d?0:p.w.length-1),ey=p.y+(p.d?p.w.length-1:0);x0=Math.min(x0,p.x,scan?p.x-(p.d?0:1):p.x);y0=Math.min(y0,p.y,scan?p.y-(p.d?1:0):p.y);x1=Math.max(x1,ex);y1=Math.max(y1,ey)});
  P.forEach(p=>{p.x-=x0;p.y-=y0});const W=x1-x0+1,H=y1-y0+1;
  // нумерация (для кроссворда)
  const starts=new Map();P.forEach(p=>{const kk=p.y*W+p.x;if(!starts.has(kk))starts.set(kk,0)});
  let n=0;[...starts.keys()].sort((a,b)=>a-b).forEach(kk=>starts.set(kk,++n));P.forEach(p=>p.n=starts.get(p.y*W+p.x));
  return{W,H,words:P}}

function mount(root,pz,opt={}){const scan=!!opt.scan,{W,H,words}=pz;
  const cells=Array.from({length:W*H},()=>null),clue=Array.from({length:W*H},()=>null);
  words.forEach((p,wi)=>{for(let i=0;i<p.w.length;i++){const x=p.x+(p.d?0:i),y=p.y+(p.d?i:0),kk=y*W+x;if(!cells[kk])cells[kk]={ch:p.w[i],v:"",ws:[]};cells[kk].ws.push(wi)}
    if(scan){const kk=(p.y-(p.d?1:0))*W+(p.x-(p.d?0:1));(clue[kk]=clue[kk]||[]).push(wi)}});
  root.innerHTML="";root.classList.add("sfk");
  const grid=document.createElement("div");grid.className="sfk-grid"+(scan?" scan":"");grid.style.gridTemplateColumns=`repeat(${W},var(--cs))`;
  const inp=document.createElement("input");inp.className="sfk-inp";inp.setAttribute("autocapitalize","characters");inp.setAttribute("autocomplete","off");inp.setAttribute("aria-label","Ввод буквы");
  const els=[];
  for(let i=0;i<W*H;i++){const d=document.createElement("div");d.className="sfk-c";
    if(cells[i]){d.classList.add("let");d.dataset.i=i;const s=document.createElement("span");s.className="v";d.append(s)}
    else if(clue[i]){d.classList.add("q");clue[i].sort((a,b)=>words[a].d-words[b].d).forEach(wi=>{const q=document.createElement("div");q.className="qq";q.dataset.w=wi;q.innerHTML=`<span>${words[wi].c}</span><b>${words[wi].d?"▼":"▶"}</b>`;d.append(q)})}
    else d.classList.add("x");
    if(!scan&&cells[i]){const st=words.find(p=>p.y*W+p.x===i);if(st){const nn=document.createElement("i");nn.textContent=st.n;d.append(nn)}}
    els.push(d);grid.append(d)}
  const wrap=document.createElement("div");wrap.className="sfk-scroll";wrap.append(grid);root.append(wrap,inp);
  let cur=-1,dir=0,cw=-1;
  const wordAt=(i,d)=>{const c=cells[i];if(!c)return-1;const a=c.ws.find(w=>words[w].d===d);return a!==undefined?a:c.ws[0]};
  function paint(){els.forEach((e,i)=>{e.classList.remove("hl","sel");const c=cells[i];if(!c)return;e.querySelector(".v").textContent=c.v;e.classList.toggle("bad",!!c.bad&&!!c.v);e.classList.toggle("good",!!c.good)});
    if(cw>=0){const p=words[cw];for(let i=0;i<p.w.length;i++)els[(p.y+(p.d?i:0))*W+p.x+(p.d?0:i)].classList.add("hl")}
    if(cur>=0)els[cur].classList.add("sel");
    root.querySelectorAll(".sfk-cl li,.qq").forEach(li=>li.classList.toggle("on",+li.dataset.w===cw));
    if(opt.onSel&&cw>=0)opt.onSel(words[cw])}
  function select(i,d){if(!cells[i])return;if(i===cur&&d===undefined){const other=cells[i].ws.find(w=>words[w].d!==dir);if(other!==undefined)dir=words[other].d}else if(d!==undefined)dir=d;
    cur=i;cw=wordAt(i,dir);if(cw>=0)dir=words[cw].d;paint();inp.focus({preventScroll:true})}
  function selWord(wi){const p=words[wi];dir=p.d;let i=p.y*W+p.x;for(let k=0;k<p.w.length;k++){const j=(p.y+(p.d?k:0))*W+p.x+(p.d?0:k);if(!cells[j].v){i=j;break}}cur=i;cw=wi;paint();inp.focus({preventScroll:true})}
  function step(s){if(cw<0)return;const p=words[cw];const idx=p.d?(Math.floor(cur/W)-p.y):(cur%W-p.x);const n=idx+s;if(n<0||n>=p.w.length)return;cur=(p.y+(p.d?n:0))*W+p.x+(p.d?0:n)}
  function type(ch){if(cur<0)return;ch=norm(ch);if(!ch)return;const c=cells[cur];c.v=ch[0];c.bad=false;step(1);paint();check(false)}
  function check(mark){let all=true;cells.forEach(c=>{if(!c)return;if(c.v!==c.ch)all=false;if(mark)c.bad=c.v&&c.v!==c.ch});paint();if(all){root.classList.add("won");opt.onWin&&opt.onWin()}return all}
  grid.addEventListener("click",e=>{const d=e.target.closest(".let");if(d){select(+d.dataset.i);return}const q=e.target.closest(".qq");if(q)selWord(+q.dataset.w)});
  inp.addEventListener("input",()=>{const v=inp.value;inp.value="";for(const ch of v)type(ch)});
  inp.addEventListener("keydown",e=>{if(e.key==="Backspace"){e.preventDefault();if(cur<0)return;if(cells[cur].v){cells[cur].v=""}else{step(-1);cells[cur].v=""}paint()}
    else if(e.key.startsWith("Arrow")){e.preventDefault();const m={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowDown:[0,1],ArrowUp:[0,-1]}[e.key];let x=cur%W,y=Math.floor(cur/W);for(let t=0;t<Math.max(W,H);t++){x+=m[0];y+=m[1];if(x<0||y<0||x>=W||y>=H)return;if(cells[y*W+x]){select(y*W+x,m[0]?0:1);return}}}
    else if(e.key==="Tab"){e.preventDefault();selWord((cw+(e.shiftKey?-1:1)+words.length)%words.length)}});
  // список вопросов (кроссворд)
  if(!scan){const cl=document.createElement("div");cl.className="sfk-cl";[[0,"По горизонтали"],[1,"По вертикали"]].forEach(([d,t])=>{const b=document.createElement("div");b.innerHTML=`<h3>${t}</h3>`;const ol=document.createElement("ol");words.map((p,wi)=>[p,wi]).filter(([p])=>p.d===d).sort((a,b)=>a[0].n-b[0].n).forEach(([p,wi])=>{const li=document.createElement("li");li.dataset.w=wi;li.innerHTML=`<b>${p.n}.</b> ${p.c} <small>(${p.w.length})</small>`;li.onclick=()=>selWord(wi);ol.append(li)});b.append(ol);cl.append(b)});root.append(cl)}
  paint();
  return{check:()=>check(true),
    revealLetter(){if(cur<0)return;cells[cur].v=cells[cur].ch;cells[cur].good=true;step(1);paint();check(false)},
    revealWord(){if(cw<0)return;const p=words[cw];for(let i=0;i<p.w.length;i++){const c=cells[(p.y+(p.d?i:0))*W+p.x+(p.d?0:i)];c.v=c.ch;c.good=true}paint();check(false)},
    revealAll(){cells.forEach(c=>{if(c){c.v=c.ch}});paint()},
    state:()=>cells.map(c=>c?c.v:null),load(st){if(!st)return;st.forEach((v,i)=>{if(cells[i]&&v)cells[i].v=v});paint()}}}
window.SFK={layout,mount,norm};
})();

// Вырезание питомца из фото прямо в браузере. Ничего не отправляется на сервер.
// Быстрый режим: U²-Net-p (4,6 МБ). Точный режим: IS-Net general-use (DIS, Apache-2.0), веса fp16, 90 МБ — загружается один раз и кэшируется.
(()=>{const S1=320,S2=1024,sess={};
async function ortReady(){if(!window.ort){await new Promise((ok,no)=>{const s=document.createElement("script");s.src="/nbn-zerkalo/lib/ort/ort.min.js";s.onload=ok;s.onerror=no;document.head.append(s)})}ort.env.wasm.wasmPaths="/nbn-zerkalo/lib/ort/";ort.env.wasm.numThreads=1}
async function bigModel(onp){const C="sf-isnet-v1",parts=[0,1,2,3,4].map(i=>`/nbn-zerkalo/models/isnet/part${i}`);let cache=null;try{cache=await caches.open(C)}catch{}
 const bufs=[];let done=0;const total=90642714;
 for(const u of parts){let r=cache&&await cache.match(u).catch(()=>null);if(!r){r=await fetch(u);if(!r.ok)throw new Error("model");if(cache){try{await cache.put(u,r.clone())}catch{}}}
  const reader=r.body.getReader();const ch=[];for(;;){const {done:d,value}=await reader.read();if(d)break;ch.push(value);done+=value.length;onp&&onp(done/total)}
  const n=ch.reduce((a,b)=>a+b.length,0),b=new Uint8Array(n);let o=0;for(const c of ch){b.set(c,o);o+=c.length}bufs.push(b)}
 const n=bufs.reduce((a,b)=>a+b.length,0),all=new Uint8Array(n);let o=0;for(const b of bufs){all.set(b,o);o+=b.length}return all}
async function load(mode,onp){if(sess[mode])return sess[mode];await ortReady();
 sess[mode]=mode==="precise"?await ort.InferenceSession.create(await bigModel(onp),{executionProviders:["wasm"]}):await ort.InferenceSession.create("/nbn-zerkalo/models/u2netp.onnx",{executionProviders:["wasm"]});return sess[mode]}
function clean(v,S){const lab=new Int32Array(S*S).fill(-1),q=new Int32Array(S*S);let best=-1,bs=0,L=0;
 for(let s0=0;s0<S*S;s0++){if(v[s0]<.5||lab[s0]>=0)continue;let h=0,t=0,n=0;q[t++]=s0;lab[s0]=L;while(h<t){const c=q[h++];n++;const x=c%S,y=(c/S)|0;if(x>0&&lab[c-1]<0&&v[c-1]>=.5){lab[c-1]=L;q[t++]=c-1}if(x<S-1&&lab[c+1]<0&&v[c+1]>=.5){lab[c+1]=L;q[t++]=c+1}if(y>0&&lab[c-S]<0&&v[c-S]>=.5){lab[c-S]=L;q[t++]=c-S}if(y<S-1&&lab[c+S]<0&&v[c+S]>=.5){lab[c+S]=L;q[t++]=c+S}}if(n>bs){bs=n;best=L}L++}
 if(best<0)return;const R=Math.max(2,Math.round(S/110));const near=new Uint8Array(S*S);for(let i=0;i<S*S;i++)if(lab[i]===best)near[i]=1;
 // расширяем на R пикселей (две проходки по осям)
 const tmp=new Uint8Array(S*S);for(let y=0;y<S;y++){let last=-1e9;for(let x=0;x<S;x++){if(near[y*S+x])last=x;if(x-last<=R)tmp[y*S+x]=1}last=1e9;for(let x=S-1;x>=0;x--){if(near[y*S+x])last=x;if(last-x<=R)tmp[y*S+x]=1}}
 const grow=new Uint8Array(S*S);for(let x=0;x<S;x++){let last=-1e9;for(let y=0;y<S;y++){if(tmp[y*S+x])last=y;if(y-last<=R)grow[y*S+x]=1}last=1e9;for(let y=S-1;y>=0;y--){if(tmp[y*S+x])last=y;if(last-y<=R)grow[y*S+x]=1}}
 for(let i=0;i<S*S;i++)if(!grow[i])v[i]=0;
 const out=new Uint8Array(S*S);let h=0,t=0;const push=c=>{if(!out[c]&&v[c]<.5){out[c]=1;q[t++]=c}};for(let i=0;i<S;i++){push(i);push((S-1)*S+i);push(i*S);push(i*S+S-1)}
 while(h<t){const c=q[h++],x=c%S,y=(c/S)|0;if(x>0)push(c-1);if(x<S-1)push(c+1);if(y>0)push(c-S);if(y<S-1)push(c+S)}
 for(let i=0;i<S*S;i++)if(!out[i]&&v[i]<.5)v[i]=1}
async function mask(img,{mode="fast",onp}={}){const S=mode==="precise"?S2:S1,c=document.createElement("canvas");c.width=S;c.height=S;const x=c.getContext("2d");x.drawImage(img,0,0,S,S);const d=x.getImageData(0,0,S,S).data;
 const f=new Float32Array(3*S*S),m=[.485,.456,.406],sd=mode==="precise"?[1,1,1]:[.229,.224,.225];let mx=0;for(let i=0;i<S*S;i++){mx=Math.max(mx,d[i*4],d[i*4+1],d[i*4+2])}mx=mx||255;
 for(let i=0;i<S*S;i++){f[i]=(d[i*4]/mx-m[0])/sd[0];f[S*S+i]=(d[i*4+1]/mx-m[1])/sd[1];f[2*S*S+i]=(d[i*4+2]/mx-m[2])/sd[2]}
 const s=await load(mode,onp);const out=await s.run({[s.inputNames[0]]:new ort.Tensor("float32",f,[1,3,S,S])});const o=out[s.outputNames[0]].data;let lo=Infinity,hi=-Infinity;for(let i=0;i<S*S;i++){const v=o[i];if(v<lo)lo=v;if(v>hi)hi=v}
 const v=new Float32Array(S*S);for(let i=0;i<S*S;i++)v[i]=(o[i]-lo)/(hi-lo||1);clean(v,S);
 const mc=document.createElement("canvas");mc.width=S;mc.height=S;const mx2=mc.getContext("2d"),id=mx2.createImageData(S,S);for(let i=0;i<S*S;i++){id.data[i*4+3]=255;id.data[i*4]=id.data[i*4+1]=id.data[i*4+2]=Math.round(v[i]*255)}mx2.putImageData(id,0,0);mc.mode=mode;return mc}
// work(): рабочий холст фото (до 1400 px) — в этих же координатах рисует кисть
function work(img){const W0=img.naturalWidth||img.width,H0=img.naturalHeight||img.height,k=Math.min(1,1400/Math.max(W0,H0));const c=document.createElement("canvas");c.width=Math.round(W0*k);c.height=Math.round(H0*k);c.getContext("2d").drawImage(img,0,0,c.width,c.height);return c}
function alphaCanvas(img,mc,{thr=.5,soft=.08,keepBg=false,edits=null}={}){const base=work(img),W=base.width,H=base.height,x=base.getContext("2d");
 if(!keepBg&&mc){const m=document.createElement("canvas");m.width=W;m.height=H;const mx=m.getContext("2d");mx.imageSmoothingEnabled=true;mx.drawImage(mc,0,0,W,H);const md=mx.getImageData(0,0,W,H).data,id=x.getImageData(0,0,W,H);
  const a0=thr-soft,a1=thr+soft;for(let i=0;i<W*H;i++){const v=md[i*4]/255;id.data[i*4+3]=v<=a0?0:v>=a1?255:Math.round((v-a0)/(a1-a0)*255)}
  if(edits){const e=edits.erase.getContext("2d").getImageData(0,0,W,H).data,r=edits.restore.getContext("2d").getImageData(0,0,W,H).data;for(let i=0;i<W*H;i++){let a=id.data[i*4+3];a=a*(1-e[i*4+3]/255);a=Math.max(a,r[i*4+3]);id.data[i*4+3]=a}}
  x.putImageData(id,0,0)}
 return base}
function compose(img,mc,{thr=.5,soft=.08,rot=0,keepBg=false,max=520,edits=null,noCrop=false}={}){const c=alphaCanvas(img,mc,{thr,soft,keepBg,edits}),W=c.width,H=c.height,x=c.getContext("2d");
 let x0=W,y0=H,x1=0,y1=0;if(!noCrop&&!keepBg){const dd=x.getImageData(0,0,W,H).data;for(let y=0;y<H;y+=2)for(let X=0;X<W;X+=2)if(dd[(y*W+X)*4+3]>40){if(X<x0)x0=X;if(X>x1)x1=X;if(y<y0)y0=y;if(y>y1)y1=y}}
 if(x1<=x0){x0=0;y0=0;x1=W;y1=H}else{const pd=Math.round(Math.max(x1-x0,y1-y0)*.05);x0=Math.max(0,x0-pd);y0=Math.max(0,y0-pd);x1=Math.min(W,x1+pd);y1=Math.min(H,y1+pd)}
 const cw=x1-x0,ch=y1-y0,sz=Math.max(cw,ch),sc=Math.min(1,max/sz),o=document.createElement("canvas");const R=rot%180!==0;o.width=Math.round((R?ch:cw)*sc);o.height=Math.round((R?cw:ch)*sc);
 const ox=o.getContext("2d");ox.translate(o.width/2,o.height/2);ox.rotate(rot*Math.PI/180);ox.drawImage(c,x0,y0,cw,ch,-cw*sc/2,-ch*sc/2,cw*sc,ch*sc);return o}
function newEdits(img){const b=work(img),mk=()=>{const c=document.createElement("canvas");c.width=b.width;c.height=b.height;return c};return {erase:mk(),restore:mk(),W:b.width,H:b.height}}
const lowNet=()=>{const c=navigator.connection;return !!(c&&(c.saveData||/(^|-)2g|3g/.test(c.effectiveType||"")))};
window.SFPetCut={load,mask,compose,newEdits,lowNet}})();
